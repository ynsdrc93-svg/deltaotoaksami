import { randomUUID } from "node:crypto";
import express, { Router } from "express";
import { pool } from "@workspace/db";
import { mediaAdmin } from "../lib/media-auth";

const route = Router();
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const idPattern = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const legacySlugs = new Set(["opar-ege-bolge-bayiligi", "dubai-o2o-tedarikci-gunleri"]);
const imageLimit = 8 * 1024 ** 2;
const videoLimit = 40 * 1024 ** 2;
const maxAssets = 12;
const assetTypes = new Set(["image/jpeg", "image/png", "image/webp", "video/mp4", "video/webm"]);

function hasExpectedSignature(bytes: Buffer, mime: string) {
  switch (mime) {
    case "image/jpeg": return bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255]));
    case "image/png": return bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    case "image/webp": return bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
    case "video/mp4": return bytes.toString("ascii", 4, 8) === "ftyp";
    case "video/webm": return bytes.subarray(0, 4).equals(Buffer.from([26, 69, 223, 163]));
    default: return false;
  }
}

function bilingual(value: unknown, maxLength: number) {
  if (typeof value !== "object" || value === null) return undefined;
  const { tr, en } = value as Record<string, unknown>;
  if (typeof tr !== "string" || typeof en !== "string") return undefined;
  if (!tr.trim() || !en.trim() || tr.length > maxLength || en.length > maxLength) return undefined;
  return { tr: tr.trim(), en: en.trim() };
}

const postColumns = `slug, content, published_at AS "publishedAt", updated_at AS "updatedAt"`;
const assetColumns = `id, mime, alt_tr AS "altTr", alt_en AS "altEn"`;

route.get("/posts", async (_req, res) => {
  res.set("Cache-Control", "no-store");
  const { rows } = await pool.query(`SELECT slug, content - 'body' AS content, published_at AS "publishedAt"
    FROM media_posts WHERE published_at IS NOT NULL ORDER BY published_at DESC, slug`);
  res.json(rows);
});

route.get("/posts/:slug", async (req, res) => {
  res.set("Cache-Control", "no-store");
  const { rows: [post] } = await pool.query(`SELECT ${postColumns},
      (SELECT COALESCE(jsonb_agg(jsonb_build_object('id', id, 'mime', mime,
        'altTr', alt_tr, 'altEn', alt_en) ORDER BY created_at, id), '[]')
       FROM media_assets WHERE post_slug = media_posts.slug) AS assets
    FROM media_posts WHERE slug = $1 AND published_at IS NOT NULL`, [req.params.slug]);
  if (!post) { res.sendStatus(404); return; }
  res.json(post);
});

route.get("/assets/:id", async (req, res) => {
  if (!idPattern.test(req.params.id)) { res.sendStatus(404); return; }
  const visible = "FROM media_assets JOIN media_posts ON slug = post_slug WHERE id = $1 AND published_at IS NOT NULL";
  const { rows: [asset] } = await pool.query(`SELECT mime, octet_length(bytes) AS size ${visible}`, [req.params.id]);
  if (!asset || !assetTypes.has(asset.mime)) { res.sendStatus(404); return; }
  const size: number = asset.size;
  const rangeHeader = req.get("range");
  let start = 0;
  let end = size - 1;
  if (rangeHeader) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
    if (match?.[1]) {
      start = Number(match[1]);
      end = match[2] ? Math.min(end, Number(match[2])) : end;
    } else if (match?.[2]) {
      start = Math.max(0, size - Number(match[2]));
    }
    if (!match || (!match[1] && !match[2]) || start >= size || end < start) {
      res.status(416).set("Content-Range", `bytes */${size}`).end();
      return;
    }
  }
  const length = end - start + 1;
  let bytes: Buffer | undefined;
  if (req.method !== "HEAD") {
    const { rows: [chunk] } = await pool.query(`SELECT substring(bytes FROM $2 FOR $3) AS bytes ${visible}`, [req.params.id, start + 1, length]);
    if (!chunk) { res.sendStatus(404); return; }
    bytes = chunk.bytes;
  }
  res.status(rangeHeader ? 206 : 200).set({
    "Content-Type": asset.mime,
    "Content-Length": String(length),
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  if (rangeHeader) res.set("Content-Range", `bytes ${start}-${end}/${size}`);
  res.end(bytes);
});

mediaAdmin.get("/posts", async (_req, res) => {
  const { rows } = await pool.query(`SELECT ${postColumns} FROM media_posts ORDER BY updated_at DESC, slug`);
  res.json(rows);
});

mediaAdmin.put("/posts/:slug", async (req, res) => {
  const { slug } = req.params;
  const title = bilingual(req.body?.title, 160);
  const summary = bilingual(req.body?.summary, 400);
  const body = bilingual(req.body?.body, 12000);
  const { published, create } = req.body ?? {};
  if (!slugPattern.test(slug) || slug.length > 100 || legacySlugs.has(slug) ||
    !title || !summary || !body || typeof published !== "boolean" || typeof create !== "boolean") {
    res.status(400).json({ error: "Geçerli bir adres ve her iki dilde başlık, özet ve metin gerekli." });
    return;
  }
  const content = { title, summary, body };
  const { rows: [post] } = create
    ? await pool.query(`INSERT INTO media_posts (slug, content, published_at)
        VALUES ($1, $2, CASE WHEN $3 THEN now() END) ON CONFLICT DO NOTHING RETURNING ${postColumns}`, [slug, content, published])
    : await pool.query(`UPDATE media_posts SET content = $2,
        published_at = CASE WHEN $3 THEN COALESCE(published_at, now()) END, updated_at = now()
        WHERE slug = $1 RETURNING ${postColumns}`, [slug, content, published]);
  if (!post) {
    res.status(create ? 409 : 404).json({ error: create ? "Bu adres zaten kullanılıyor." : "İçerik bulunamadı." });
    return;
  }
  res.json(post);
});

mediaAdmin.get("/posts/:slug/assets", async (req, res) => {
  const { rows } = await pool.query(`SELECT ${assetColumns} FROM media_assets WHERE post_slug = $1 ORDER BY created_at, id`, [req.params.slug]);
  res.json(rows);
});

mediaAdmin.post("/posts/:slug/assets", (req, res, next) => {
  const mime = req.get("content-type") ?? "";
  if (!assetTypes.has(mime)) {
    res.status(415).json({ error: "JPEG, PNG, WebP, MP4 veya WebM dosyası seçin." });
    return;
  }
  express.raw({ type: () => true, limit: mime.startsWith("video/") ? videoLimit : imageLimit, inflate: false })(req, res, next);
}, async (req, res) => {
  const { slug } = req.params;
  const mime = req.get("content-type")!;
  const bytes: unknown = req.body;
  let alt: ReturnType<typeof bilingual>;
  try {
    alt = bilingual({ tr: decodeURIComponent(req.get("x-media-alt-tr") ?? ""),
      en: decodeURIComponent(req.get("x-media-alt-en") ?? "") }, 160);
  } catch {
    alt = undefined;
  }
  if (!alt || !Buffer.isBuffer(bytes) || !hasExpectedSignature(bytes, mime)) {
    res.status(400).json({ error: "Dosya türünü ve iki dildeki açıklamayı kontrol edin." });
    return;
  }
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const locked = await client.query("SELECT 1 FROM media_posts WHERE slug = $1 FOR UPDATE", [slug]);
    if (!locked.rowCount) {
      await client.query("ROLLBACK");
      res.status(404).json({ error: "Önce içeriği kaydedin." });
      return;
    }
    const { rows: [total] } = await client.query("SELECT count(*)::int AS count FROM media_assets WHERE post_slug = $1", [slug]);
    if (total.count >= maxAssets) {
      await client.query("ROLLBACK");
      res.status(409).json({ error: `Bir içeriğe en fazla ${maxAssets} dosya eklenebilir.` });
      return;
    }
    const { rows: [asset] } = await client.query(`INSERT INTO media_assets (id, post_slug, mime, alt_tr, alt_en, bytes)
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING ${assetColumns}`, [randomUUID(), slug, mime, alt.tr, alt.en, bytes]);
    await client.query("COMMIT");
    res.status(201).json(asset);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
});

mediaAdmin.delete("/assets/:id", async (req, res) => {
  if (!idPattern.test(req.params.id)) { res.sendStatus(404); return; }
  const { rowCount } = await pool.query("DELETE FROM media_assets WHERE id = $1", [req.params.id]);
  res.sendStatus(rowCount ? 204 : 404);
});

route.use("/admin", mediaAdmin);
export default route;
