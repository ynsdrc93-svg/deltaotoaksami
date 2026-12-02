import { Router } from "express";
import { serveMedia } from "../lib/serve-media";
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(new URL("./news-archive.sqlite", import.meta.url), { readOnly: true });
const metadata = db.prepare("SELECT mime, length(bytes) AS size FROM news_archive_assets WHERE name = ?");
const content = db.prepare("SELECT substr(bytes, ?, ?) AS bytes FROM news_archive_assets WHERE name = ?");

const archive = Router();
archive.get("/:name", async (req, res) => {
  const { name } = req.params;
  if (!/^[a-z0-9-]{1,90}\.(?:webp|mp4)$/.test(name)) { res.sendStatus(404); return; }
  const asset = metadata.get(name) as { mime: string; size: number } | undefined;
  if (!asset) { res.sendStatus(404); return; }
  await serveMedia(req, res, asset, async (offset, length) =>
    content.get(offset + 1, length, name)?.bytes as Uint8Array | undefined, "public, max-age=3600");
});
export default archive;
