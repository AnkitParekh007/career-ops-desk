// Check translated content files keep the English structure: same hrefs, ids, classNames,
// code blocks (<code>, <Pre>, <Mermaid>) and component tags. node scripts/i18n-parity.mjs
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { OTHER_LOCALES } from "../i18n/config.js";

const C = fileURLToPath(new URL("../content/", import.meta.url));
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const grab = (s, re) => [...s.matchAll(re)].map((m) => m[1] ?? m[0]);
const facets = (s) => ({
  href: grab(s, /href=(?:"([^"]*)"|\{([^}]*)\})/g).join("|"),
  id: grab(s, /\bid="([^"]*)"/g).join("|"),
  className: grab(s, /className="([^"]*)"/g).join("|"),
  code: grab(s, /<code>([\s\S]*?)<\/code>/g).join("|"),
  pre: grab(s, /<(?:Pre|Mermaid)[^>]*>([\s\S]*?)<\/(?:Pre|Mermaid)>/g).join("|"),
  tags: grab(s, /<([A-Z][A-Za-z]*)\b/g).join("|"),
});
let bad = 0;
for (const f of walk(join(C, "en")).filter((p) => p.endsWith(".jsx"))) {
  const rel = relative(join(C, "en"), f);
  const en = facets(readFileSync(f, "utf8"));
  for (const l of OTHER_LOCALES) {
    const tf = join(C, l, rel);
    if (!existsSync(tf)) { bad++; console.error(`${l}/${rel}: missing`); continue; }
    const tr = facets(readFileSync(tf, "utf8"));
    for (const k of Object.keys(en)) if (en[k] !== tr[k]) {
      bad++;
      const a = en[k].split("|"), b = tr[k].split("|");
      const i = a.findIndex((x, j) => x !== b[j]);
      console.error(`${l}/${rel}: ${k} differs at #${i}: en=${JSON.stringify(a[i])?.slice(0, 80)} ${l}=${JSON.stringify(b[i])?.slice(0, 80)} (${a.length} vs ${b.length})`);
    }
  }
}
console.log(bad ? `${bad} difference(s)` : "i18n parity OK");
process.exit(bad ? 1 : 0);
