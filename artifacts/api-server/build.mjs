import { cp, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const dist = new URL("./dist/", import.meta.url);
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await build({
  entryPoints: [fileURLToPath(new URL("./src/index.ts", import.meta.url))],
  outfile: fileURLToPath(new URL("./index.mjs", dist)),
  platform: "node", target: "node24", format: "esm", bundle: true, packages: "external",
});
await cp(new URL("./representative-photos/", import.meta.url), new URL("./representative-photos/", dist), { recursive: true });
