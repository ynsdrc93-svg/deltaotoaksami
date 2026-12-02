import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";
import express, { Router } from "express";
import { prepareMedia } from "../lib/media-file";
import { pool } from "../lib/database";

const sections = new Set([
  "home", "about", "partners", "operations", "careers", "contact", "news", "newsArchive",
  "privacy", "cookies", "kvkk", "navigation", "footer", "company", "representatives",
  "brands", "productGroups", "announcement", "visuals",
]);
export const siteContent = Router();
export const siteEditor = Router();

// Both the public JSON and the binary image route use the same publication rules.
const publicFields = `
  SELECT section, field.key, field.value
  FROM (
    SELECT section, published FROM site_content WHERE section NOT IN ('representatives', 'spart')
    UNION ALL
    SELECT 'representatives', COALESCE((
      SELECT jsonb_object_agg(r.id || '.' || f.key, f.value)
      FROM representative_defaults r CROSS JOIN LATERAL jsonb_each(r.fields) AS f
    ), '{}'::jsonb) || COALESCE(
      (SELECT published FROM site_content WHERE section = 'representatives'), '{}'::jsonb)
  ) AS sections CROSS JOIN LATERAL jsonb_each(published) AS field
  WHERE (section <> 'newsArchive' OR field.key NOT LIKE '%.sourceUrl')
    AND (section <> 'representatives' OR field.key NOT LIKE '%.channel')
    AND (section NOT IN ('representatives', 'brands') OR (
    (field.key NOT LIKE 'new.%' OR published -> (split_part(field.key, '.', 1) || '.' ||
       split_part(field.key, '.', 2) || '.record') = 'true'::jsonb)
    AND (published -> (regexp_replace(field.key, '[^.]+$', '') || 'visible') IS DISTINCT FROM 'false'::jsonb
       OR (section = 'brands' AND field.key NOT LIKE 'new.%' AND field.key LIKE '%.visible'))
  ))`;

siteContent.get("/", async (_req, res) => {
  res.set("Cache-Control", "no-store");
  const { rows } = await pool.query(`SELECT section, jsonb_object_agg(key, value) AS published FROM (${publicFields}) AS fields GROUP BY section`);
  res.json(Object.fromEntries(rows.map(({ section, published }) => [section, published])));
});

siteEditor.get("/:section", async (req, res) => {
  const { section } = req.params;
  if (!sections.has(section)) { res.sendStatus(404); return; }
  const { rows: [record] } = await pool.query("SELECT draft, published, revision FROM site_content WHERE section = $1", [section]);
  const defaults = section === "representatives"
    ? (await pool.query("SELECT COALESCE(jsonb_object_agg(id, fields), '{}'::jsonb) AS value FROM representative_defaults")).rows[0].value
    : undefined;
  res.json({ ...(record ?? { draft: {}, published: {}, revision: 0 }),
    ...(defaults ? { defaults } : {}) });
});

siteEditor.put("/:section", async (req, res) => {
  const { section } = req.params;
  const { draft, revision, publish } = req.body ?? {};
  if (!sections.has(section)) { res.sendStatus(404); return; }
  if (!draft || typeof draft !== "object" || Array.isArray(draft) ||
      !Number.isSafeInteger(revision) || revision < 0 || typeof publish !== "boolean") {
    res.status(400).json({ error: "Geçersiz içerik." });
    return;
  }
  const entries = Object.entries(draft);
  if (entries.length > 800 || (section === "representatives" && entries.some(([key]) => key.endsWith(".channel"))) || entries.some(([key, value]) =>
    !/^[\p{L}\d_-]+(\.[\p{L}\d_-]+)*$/u.test(key) || key.length > 180 ||
    typeof value !== "boolean" && (typeof value !== "string" || value.length > 12000))) {
    res.status(400).json({ error: "İçerik alanlarını ve uzunluklarını kontrol edin." });
    return;
  }
  if (publish && section === "announcement" && draft.enabled === true) {
    const start = typeof draft.startsAt === "string" ? Date.parse(draft.startsAt) : NaN;
    const end = typeof draft.endsAt === "string" ? Date.parse(draft.endsAt) : NaN;
    if (!(end > start) || !["text.tr.title", "text.tr.message", "text.en.title", "text.en.message"].every(key =>
      typeof draft[key] === "string" && draft[key].trim())) {
      res.status(400).json({ error: "Etkin duyuru için tarih aralığı ve iki dilde başlık ile mesaj gerekli." });
      return;
    }
  }
  if (section === "company" && typeof draft.email === "string" && !/^[^\s@?&:#]+@[^\s@?&:#]+\.[a-z]{2,}$/i.test(draft.email)) {
    res.status(400).json({ error: "Geçerli bir şirket e-posta adresi girin." });
    return;
  }
  if (publish && (section === "representatives" || section === "brands")) {
    for (const [key, value] of entries) {
      if (!/^new\.[a-z0-9-]+\.record$/.test(key) || value !== true) continue;
      const prefix = key.slice(0, -"record".length);
      if (draft[prefix + "visible"] === false) continue;
      const required = section === "representatives" ? ["name", "phone", "email", "photoUrl"] : ["name"];
      if (!required.every(field => typeof draft[prefix + field] === "string" && draft[prefix + field].trim()) ||
          (section === "representatives" && draft[prefix + "general"] !== true &&
            !String(draft[prefix + "provinces"] ?? "").split(",").some(plate => Number(plate) >= 1 && Number(plate) <= 81))) {
        res.status(400).json({ error: "Yeni kayıtta zorunlu alanları doldurun. Temsilciler için fotoğraf ve il ataması veya genel satış seçimi gerekir." });
        return;
      }
    }
  }
  const { rows: [record] } = revision === 0
    ? await pool.query(`INSERT INTO site_content (section, draft, published)
        VALUES ($1, $2, CASE WHEN $3 THEN $2 ELSE '{}'::jsonb END)
        ON CONFLICT DO NOTHING RETURNING draft, published, revision`, [section, draft, publish])
    : await pool.query(`UPDATE site_content SET draft = $2,
        published = CASE WHEN $3 THEN $2 ELSE published END, revision = revision + 1
        WHERE section = $1 AND revision = $4 RETURNING draft, published, revision`, [section, draft, publish, revision]);
  if (!record) {
    res.status(409).json({ error: "Bu bölüm başka bir oturumda değişti. Güncel kaydı açıp tekrar deneyin." });
    return;
  }
  res.json(record);
});

const siteImageTypes = ["image/jpeg", "image/png", "image/webp"];
const imageId = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
export const siteImageEditor = Router();
export const siteImages = Router();

siteImageEditor.post("/", express.raw({ type: siteImageTypes, limit: "8mb", inflate: false }), async (req, res) => {
  const mime = req.get("content-type") ?? "";
  const bytes = siteImageTypes.includes(mime) && Buffer.isBuffer(req.body) ? await prepareMedia(req.body, mime) : undefined;
  if (!bytes) {
    res.status(415).json({ error: "JPEG, PNG veya WebP görseli seçin." });
    return;
  }
  const id = randomUUID();
  await pool.query("INSERT INTO site_images (id, mime, bytes) VALUES ($1, $2, $3)", [id, mime, bytes]);
  res.status(201).json({ url: `/api/site/images/${id}` });
});

siteImages.get("/:id", async (req, res) => {
  if (!imageId.test(req.params.id)) { res.sendStatus(404); return; }
  const { rows: [image] } = await pool.query(`
    SELECT mime, bytes FROM site_images WHERE id = $1
    AND EXISTS (
      SELECT 1 FROM (${publicFields}) AS fields WHERE fields.value = to_jsonb($2::text)
    )`, [req.params.id, `/api/site/images/${req.params.id}`]);
  if (!image || !siteImageTypes.includes(image.mime)) { res.sendStatus(404); return; }
  res.set({ "Cache-Control": "no-store", "Content-Type": image.mime, "X-Content-Type-Options": "nosniff" }).send(image.bytes);
});


export const sitePortraits = Router();
sitePortraits.get("/:id.webp", async (req, res) => {
  res.set("Cache-Control", "no-store");
  const { id } = req.params;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) { res.sendStatus(404); return; }
  const { rowCount } = await pool.query(`
    SELECT 1 FROM representative_defaults r
    LEFT JOIN site_content s ON s.section = 'representatives'
    WHERE r.id = $1 AND (s.published -> (r.id || '.visible')) IS DISTINCT FROM 'false'::jsonb
      AND COALESCE(s.published ->> (r.id || '.photoUrl'), '') = ''`, [id]);
  if (!rowCount) { res.sendStatus(404); return; }
  res.sendFile(fileURLToPath(new URL("./representative-photos/" + id + ".webp", import.meta.url)));
});
