// After `next build`: fail if any internal link or asset in out/ is broken.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out/", import.meta.url));
const BASE = "/career-ops-desk";
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const bad = new Set();
let n = 0;
for (const f of walk(OUT).filter((p) => p.endsWith(".html"))) {
  const html = readFileSync(f, "utf8");
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!url.startsWith(BASE + "/") && url !== BASE) continue;
    n++;
    const path = decodeURIComponent(url.slice(BASE.length).split("#")[0].split("?")[0]);
    const target = join(OUT, path);
    const ok = path.endsWith("/") ? existsSync(join(target, "index.html")) : existsSync(target);
    if (!ok) bad.add(`${relative(OUT, f)} → ${url}`);
  }
}
if (bad.size) { console.error(`Broken links:\n  ${[...bad].join("\n  ")}`); process.exit(1); }
console.log(`Link check: ${n} internal links OK`);
