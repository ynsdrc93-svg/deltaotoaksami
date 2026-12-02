import type { Request, Response } from "express";

export async function serveMedia(
  req: Request,
  res: Response,
  asset: { mime: string; size: number },
  read: (offset: number, length: number) => Promise<Uint8Array | undefined>,
  cacheControl = "no-store",
) {
  const { mime, size } = asset;
  const range = req.get("range");
  let start = 0;
  let end = size - 1;
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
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
  const bytes = req.method === "HEAD" ? undefined : await read(start, length);
  if (req.method !== "HEAD" && !bytes) { res.sendStatus(404); return; }
  res.status(range ? 206 : 200).set({
    "Content-Type": mime, "Content-Length": String(length), "Accept-Ranges": "bytes",
    "Cache-Control": cacheControl, "X-Content-Type-Options": "nosniff",
  });
  if (range) res.set("Content-Range", `bytes ${start}-${end}/${size}`);
  res.end(bytes);
}
