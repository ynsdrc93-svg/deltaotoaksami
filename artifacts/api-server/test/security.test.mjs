import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import net from "node:net";
import { setTimeout as wait } from "node:timers/promises";
import { test } from "node:test";
import sharp from "sharp";

const { Client } = createRequire(new URL("../../../lib/db/package.json", import.meta.url))("pg");
const migrationDir = new URL("../../../lib/db/migrations/", import.meta.url);
const origin = "https://delta.example.test";
const admin = "/api/media/admin";
const dbUrl = new URL(process.env.TEST_DATABASE_URL);
assert.ok(dbUrl.pathname.endsWith("_test"), "Use a dedicated *_test database.");

test("Delta admin and publication boundaries", async t => {
  const db = new Client({ connectionString: dbUrl.href });
  await db.connect();
  const schema = "audit_" + randomBytes(8).toString("hex");
  await db.query(`CREATE SCHEMA "${schema}"`);
  let child;
  async function stop() {
    if (child && child.exitCode === null && child.signalCode === null) {
      const exited = once(child, "exit");
      child.kill();
      await exited;
    }
  }
  t.after(async () => {
    await stop();
    await db.query(`DROP SCHEMA "${schema}" CASCADE`);
    await db.end();
  });
  await db.query(`SET search_path TO "${schema}"`);
  for (const file of ["0001_media.sql", "0002_site_content.sql", "0003_admin_rate_limit.sql"]) {
    await db.query(await readFile(new URL(file, migrationDir), "utf8"));
  }
  const url = new URL(dbUrl);
  url.searchParams.set("options", "-c search_path=" + schema);
  const listener = net.createServer();
  listener.listen(0, "127.0.0.1");
  await once(listener, "listening");
  const port = listener.address().port;
  await new Promise(resolve => listener.close(resolve));
  const password = randomBytes(32).toString("hex");
  const base = "http://127.0.0.1:" + port;
  let cookie = "";
  async function start(secret, allowedOrigin = origin) {
    await stop();
    child = spawn(process.execPath, ["dist/index.mjs"], {
      cwd: new URL("../", import.meta.url),
      env: { ...process.env, NODE_ENV: "production", PORT: String(port), DATABASE_URL: url.href,
        MEDIA_ADMIN_PASSWORD: secret, MEDIA_ADMIN_ORIGIN: allowedOrigin },
      stdio: "ignore",
    });
    for (let i = 0; i < 100; i++) {
      if (child.exitCode !== null) throw new Error("Test server exited during startup");
      const r = await fetch(base + "/api/healthz").catch(() => null);
      if (r?.ok) return;
      await wait(50);
    }
    throw new Error("Test server did not become ready");
  }
  const get = path => fetch(base + path);
  const write = (path, method, data, extra = {}) => fetch(base + path, {
    method, headers: { Origin: origin, Cookie: cookie, "Content-Type": "application/json", ...extra },
    body: JSON.stringify(data),
  });
  const upload = (path, bytes, mime, alt = {}) => fetch(base + path, {
    method: "POST", headers: { Origin: origin, Cookie: cookie, "Content-Type": mime, ...alt }, body: bytes,
  });
  async function logIn(secret) {
    const res = await write(admin + "/login", "POST", { password: secret });
    assert.equal(res.status, 204);
    const header = res.headers.get("set-cookie");
    for (const flag of ["HttpOnly", "Secure", "SameSite=Strict", "Path=/api/media/admin"]) assert.ok(header.includes(flag));
    cookie = header.split(";")[0];
  }

  await start(password);
  await t.test("public contact collects no data and admin reads require a session", async () => {
    const health = await get("/api/healthz");
    assert.equal(health.headers.get("x-powered-by"), null);
    assert.equal(health.headers.get("x-content-type-options"), "nosniff");
    assert.equal((await write("/api/contact", "POST", {})).status, 410);
    for (const path of ["/session", "/posts", "/site/company"]) {
      assert.equal((await get(admin + path)).status, 401);
    }
    assert.equal((await write(admin + "/login", "POST", { password }, { Origin: "https://other.example.test" })).status, 403);
    await logIn(password);
  });

  const photo = await sharp({ create: { width: 8, height: 6, channels: 3, background: "blue" } }).png().withMetadata().toBuffer();
  await t.test("draft, visible and hidden records enforce the same rules for photos and JSON", async () => {
    const r = await upload(admin + "/images", photo, "image/png");
    assert.equal(r.status, 201);
    const { url } = await r.json();
    assert.equal((await get(url)).status, 404);
    const draft = { "new.sample.record": true, "new.sample.name": "Sample", "new.sample.email": "qa@example.test",
      "new.sample.phone": "05550000000", "new.sample.general": true, "new.sample.photoUrl": url };
    const save = (draft, revision, publish) => write(admin + "/site/representatives", "PUT", { draft, revision, publish });
    let rev = await save(draft, 0, false);
    assert.equal(rev.status, 200);
    const baseline = (await (await get("/api/site/content")).json()).representatives;
    assert.ok(Object.keys(baseline).length > 0);
    assert.equal(baseline["new.sample.email"], undefined);
    const seedId = Object.keys(baseline).find(k => k.endsWith(".name")).split(".")[0];
    const portrait = "/api/site/portraits/" + seedId + ".webp";
    assert.equal((await get(portrait)).status, 200);
    assert.equal((await get(url)).status, 404);
    let { revision } = await rev.json();
    const published = await save(draft, revision, true);
    assert.equal(published.status, 200);
    assert.equal((await save(draft, revision, true)).status, 409);
    ({ revision } = await published.json());
    const visible = await (await get("/api/site/content")).json();
    assert.equal(visible.representatives["new.sample.email"], "qa@example.test");
    const image = await get(url);
    assert.equal(image.status, 200);
    const metadata = await sharp(Buffer.from(await image.arrayBuffer())).metadata();
    assert.equal(metadata.width, 8);
    assert.equal(metadata.exif, undefined);
    assert.equal((await save({ ...draft, "new.sample.visible": false, [seedId + ".visible"]: false, [seedId + ".email"]: "old@example.test" }, revision, true)).status, 200);
    const after = (await (await get("/api/site/content")).json()).representatives;
    assert.ok(Object.keys(after).every(key => !key.startsWith(seedId + ".") && !key.startsWith("new.sample.")));
    assert.equal((await get(portrait)).status, 404);
    const editor = await fetch(base + admin + "/site/representatives", { headers: { Cookie: cookie } });
    assert.ok((await editor.json()).defaults[seedId].name);
    assert.equal((await get(url)).status, 404);
    assert.equal((await upload(admin + "/images", photo, "image/jpeg")).status, 415);
  });

  await t.test("unpublished news and media are private; published files support byte ranges", async () => {
    const slug = "test-news";
    const content = { tr: "Haber", en: "News" };
    const news = { title: content, summary: content, body: content, create: true, published: false };
    assert.equal((await write(admin + "/posts/" + slug, "PUT", news)).status, 200);
    const r = await upload(admin + "/posts/" + slug + "/assets", photo, "image/png", { "X-Media-Alt-Tr": "Resim", "X-Media-Alt-En": "Photo" });
    assert.equal(r.status, 201);
    const asset = "/api/media/assets/" + (await r.json()).id;
    assert.equal((await get(asset)).status, 404);
    assert.equal((await get("/api/media/posts/" + slug)).status, 404);
    assert.equal((await write(admin + "/posts/" + slug, "PUT", { ...news, create: false, published: true })).status, 200);
    const range = await fetch(base + asset, { headers: { Range: "bytes=0-3" } });
    assert.equal(range.status, 206);
    assert.equal((await range.arrayBuffer()).byteLength, 4);
    assert.equal((await write(admin + "/posts/" + slug, "PUT", { ...news, create: false })).status, 200);
    assert.equal((await get(asset)).status, 404);
  });

  await t.test("MP4 and WebM upload and playback ranges", async () => {
    const title = { tr: "Film", en: "Film" };
    const post = { title, summary: title, body: title, create: true, published: true };
    assert.equal((await write(admin + "/posts/video", "PUT", post)).status, 200);
    for (const format of ["mp4", "webm"]) {
      const mime = "video/" + format;
      const bytes = await readFile(new URL("./fixtures/frame." + format, import.meta.url));
      const result = await upload(admin + "/posts/video/assets", bytes, mime, { "X-Media-Alt-Tr": "Film", "X-Media-Alt-En": "Film" });
      assert.equal(result.status, 201);
      const asset = base + "/api/media/assets/" + (await result.json()).id;
      const tail = await fetch(asset, { headers: { Range: "bytes=-8" } });
      assert.equal(tail.status, 206);
      assert.equal(tail.headers.get("content-type"), mime);
      assert.deepEqual(Buffer.from(await tail.arrayBuffer()), bytes.subarray(-8));
    }
  });

  await t.test("login throttle is enforced at its configured boundary", async () => {
    await db.query(`UPDATE rate_limit_hits SET request_count = 20 WHERE identifier_hash = 'media-admin-login'`);
    const blocked = await write(admin + "/login", "POST", { password });
    assert.equal(blocked.status, 429);
    assert.ok(Number(blocked.headers.get("retry-after")) > 0);
    await db.query("DELETE FROM rate_limit_hits WHERE identifier_hash = 'media-admin-login'");
  });

  await t.test("password rotation, logout, expiry, and production HTTPS", async () => {
    const next = randomBytes(32).toString("hex");
    const session = () => fetch(base + admin + "/session", { headers: { Cookie: cookie } });
    assert.equal((await session()).status, 204);
    await start(next);
    assert.equal((await session()).status, 401);
    await logIn(next);
    assert.equal((await write(admin + "/logout", "POST", {})).status, 204);
    assert.equal((await session()).status, 401);
    await logIn(next);
    await db.query("UPDATE media_admin_sessions SET expires_at = now() - interval '1 minute'");
    assert.equal((await session()).status, 401);
    await start(next, "http://localhost:8080");
    assert.equal((await session()).status, 503);
  });
});
