// After `next build`: write out/search-index.json (English) and out/search-index-<locale>.json,
// one entry per page section (split at <h2 id>).
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES, localeFromPath } from "../i18n/config.js";

const OUT = fileURLToPath(new URL("../out/", import.meta.url));
const SKIP = /^(404|_not-found|_next)(\/|$)/;
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#39": "'", "#x27": "'" };
const text = (html) => html
  .replace(/<(script|style|svg|noscript|template)[\s\S]*?<\/\1>/gi, " ")
  .replace(/<[^>]+aria-hidden="true"[^>]*>[^<]*<\/[^>]+>/gi, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => ENT[e.toLowerCase()] ?? (e[0] === "#" ? String.fromCodePoint(e[1] === "x" ? parseInt(e.slice(2), 16) : +e.slice(1)) : m))
  .replace(/\s+/g, " ").trim();

const byLocale = Object.fromEntries(LOCALES.map((l) => [l, []]));
for (const f of walk(OUT).filter((p) => p.endsWith(`${sep}index.html`) || p === join(OUT, "index.html"))) {
  const rel = relative(OUT, f).split(sep).slice(0, -1).join("/");
  if (SKIP.test(rel)) continue;
  const html = readFileSync(f, "utf8");
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
  const title = text(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? rel)
    .replace(/ · career-ops desk( docs)?$/, "").replace(/^career-ops desk: /, "Home: ");
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  // Drop the docs sidebar/TOC navs so every docs page isn't indexed with the whole menu.
  const body = main.replace(/<nav[\s\S]*?<\/nav>/gi, " ").replace(/<aside[\s\S]*?<\/aside>/gi, " ").replace(/<div class="docs-meta">[\s\S]*?<\/div>/g, " ");
  const u = rel ? `/${rel}/` : "/";
  const entries = byLocale[localeFromPath(u)];
  const parts = body.split(/(?=<h2[^>]*\bid=")/);
  parts.forEach((part, i) => {
    const m = part.match(/^<h2[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/);
    const x = text(m ? part.slice(m[0].length) : part).slice(0, 1200);
    if (!x && !m) return;
    entries.push(m ? { u, t: title, h: text(m[2]).replace(/\s*#$/, ""), a: m[1], x } : { u, t: title, x });
  });
}
for (const [l, entries] of Object.entries(byLocale)) writeFileSync(join(OUT, `search-index${l === "en" ? "" : "-" + l}.json`), JSON.stringify(entries));
console.log(`Search index: ${Object.entries(byLocale).map(([l, e]) => `${l} ${e.length}`).join(", ")} sections`);
