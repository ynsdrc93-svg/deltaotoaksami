import { Router } from "express";
import { serveMedia } from "../lib/serve-media";
import { pool } from "../lib/database";

const archive = Router();
archive.get("/:name", async (req, res) => {
  const { name } = req.params;
  if (!/^[a-z0-9-]{1,90}\.(?:webp|mp4)$/.test(name)) { res.sendStatus(404); return; }
  const { rows: [asset] } = await pool.query(
    "SELECT mime, octet_length(bytes) AS size FROM news_archive_assets WHERE name = $1", [name]);
  if (!asset) { res.sendStatus(404); return; }
  await serveMedia(req, res, asset, async (offset, length) => {
    const { rows: [chunk] } = await pool.query(
      "SELECT substring(bytes FROM $2 FOR $3) AS bytes FROM news_archive_assets WHERE name = $1",
      [name, offset + 1, length]);
    return chunk?.bytes;
  }, "public, max-age=3600");
});
export default archive;
