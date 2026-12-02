import sharp from "sharp";

function hasExpectedSignature(bytes: Buffer, mime: string) {
  switch (mime) {
    case "image/jpeg": return bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255]));
    case "image/png": return bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    case "image/webp": return bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
    case "video/mp4": return bytes.length >= 16 && bytes.toString("ascii", 4, 8) === "ftyp" &&
      bytes.readUInt32BE(0) >= 16 && bytes.readUInt32BE(0) <= bytes.length;
    case "video/webm": return hasWebmHeader(bytes);
    default: return false;
  }
}

function readEbmlSize(bytes: Buffer, offset: number) {
  if (!bytes[offset]) return undefined;
  let mask = 128;
  let length = 1;
  while ((bytes[offset] & mask) === 0) { mask >>= 1; length++; }
  if (offset + length > bytes.length) return undefined;
  let size = bytes[offset] & (mask - 1);
  for (let i = 1; i < length; i++) size = size * 256 + bytes[offset + i];
  return Number.isSafeInteger(size) ? { size, next: offset + length } : undefined;
}

function hasWebmHeader(bytes: Buffer) {
  if (!bytes.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3]))) return false;
  const header = readEbmlSize(bytes, 4);
  if (!header || header.size > 4096 || header.next + header.size > bytes.length) return false;
  const end = header.next + header.size;
  for (let offset = header.next; offset < end;) {
    const id = readEbmlSize(bytes, offset);
    if (!id) return false;
    const field = readEbmlSize(bytes, id.next);
    if (!field || field.next + field.size > end) return false;
    if (id.next - offset === 2 && bytes.readUInt16BE(offset) === 0x4282) {
      return bytes.subarray(field.next, field.next + field.size).equals(Buffer.from("webm"));
    }
    offset = field.next + field.size;
  }
  return false;
}

// Decode and re-encode photos before storing them. Input and output have independent bounds.
export async function prepareMedia(bytes: Buffer, mime: string): Promise<Buffer | undefined> {
  if (!hasExpectedSignature(bytes, mime)) return undefined;
  if (mime.startsWith("video/")) return bytes;
  const format = mime.slice("image/".length);
  if (format !== "jpeg" && format !== "png" && format !== "webp") return undefined;
  try {
    const photo = sharp(bytes, { animated: true, limitInputPixels: 40_000_000, failOn: "warning" });
    const meta = await photo.metadata();
    if (meta.format !== format) return undefined;
    if ((meta.pages ?? 1) === 1) photo.autoOrient();
    const output = await photo.timeout({ seconds: 10 }).toFormat(format).toBuffer();
    return output.length <= 8 * 1024 ** 2 ? output : undefined;
  } catch {
    return undefined;
  }
}
