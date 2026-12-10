import { DatabaseSync } from "node:sqlite";
import { readFile } from "node:fs/promises";

export async function buildNewsArchive(target) {
  const archive = new DatabaseSync(target);
  try {
    archive.function("decode", (value, encoding) => {
      if (encoding !== "base64") throw new Error("Unsupported archive encoding");
      return Buffer.from(value, "base64");
    });
    archive.exec("BEGIN");
    for (const name of ["schema.sql", "photos.sql", "video.sql", "izmir-ziyaret.sql"]) {
      archive.exec(await readFile(new URL(name, import.meta.url), "utf8"));
    }
    archive.exec("COMMIT");
  } finally {
    archive.close();
  }
}
