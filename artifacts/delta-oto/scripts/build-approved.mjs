// Reproducible static production build of the approved Delta release.
// The live news API and other service routes are handled by the separate server.
import { readFileSync, mkdirSync, copyFileSync, cpSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const shared = JSON.parse(readFileSync(new URL('./public-v18.json', import.meta.url),'utf8'));
const out = resolve(root, 'dist/public');
const issues = [];
for (const [file, expected] of Object.entries(shared)) {
  try {
    const sha = createHash('sha256').update(readFileSync(resolve(root,'public',file))).digest('hex');
    if (sha !== expected) issues.push('changed '+file);
  } catch { issues.push('missing '+file); }
}
if (issues.length) {
  console.error(issues.join('\n'));
  throw Error('Public assets do not match the approved release: '+issues.length);
}
rmSync(out, {recursive:true,force:true});
cpSync(resolve(root, 'release'), out, {recursive:true});
for (const file of Object.keys(shared)) {
  mkdirSync(dirname(resolve(out,file)), {recursive:true});
  copyFileSync(resolve(root,'public',file),resolve(out,file));
}
console.log('Delta v18 built with '+Object.keys(shared).length+' verified shared files.');
