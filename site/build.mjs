#!/usr/bin/env node
// Zero-dependency static site builder for the career-ops desk website.
// Each page in src/pages starts with <!--meta {...json...} -->, then its body.
// Output goes to dist/ with relative links, so it works under any base path
// (GitHub Pages serves it at /career-ops-desk/).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, cpSync, rmSync, existsSync } from "node:fs";
import { join, dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "src");
const OUT = join(HERE, "dist");
const SITE_URL = "https://ankitparekh007.github.io/career-ops-desk";
const REPO = "https://github.com/AnkitParekh007/career-ops-desk";

export const DOCS_NAV = [
  ["Get started", [
    ["docs/index.html", "Quick start"],
    ["docs/install-macos.html", "Install on macOS"],
    ["docs/install-windows.html", "Install on Windows"],
    ["docs/setup-wizard.html", "The setup wizard"],
  ]],
  ["Using it", [
    ["docs/ai-assistants.html", "AI assistants & sign-in"],
    ["docs/your-files.html", "Your files"],
    ["docs/pdfs.html", "PDFs & browsers"],
    ["docs/troubleshooting.html", "Troubleshooting"],
    ["docs/faq.html", "FAQ"],
  ]],
  ["Under the hood", [
    ["docs/architecture.html", "Architecture"],
    ["docs/security.html", "Security & privacy model"],
    ["docs/build-from-source.html", "Build from source"],
  ]],
];

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const partial = (name) => readFileSync(join(SRC, "partials", name + ".html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function docsSidebar(current) {
  return DOCS_NAV.map(([group, items]) => `
      <div class="docs-group"><p class="docs-group-title">${group}</p><ul>${items.map(([href, label]) =>
        `<li><a href="{{root}}${href}"${href === current ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}</ul></div>`).join("");
}

function docsPager(current) {
  const flat = DOCS_NAV.flatMap(([, items]) => items);
  const i = flat.findIndex(([h]) => h === current);
  if (i < 0) return "";
  const prev = flat[i - 1], next = flat[i + 1];
  return `<nav class="pager" aria-label="Previous and next page">
      ${prev ? `<a class="pager-prev" href="{{root}}${prev[0]}"><span>Previous</span>${prev[1]}</a>` : "<span></span>"}
      ${next ? `<a class="pager-next" href="{{root}}${next[0]}"><span>Next</span>${next[1]}</a>` : "<span></span>"}
    </nav>`;
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(SRC, "assets"), join(OUT, "assets"), { recursive: true });

const pages = walk(join(SRC, "pages")).filter((p) => p.endsWith(".html"));
const sitemap = [];
for (const file of pages) {
  const rel = relative(join(SRC, "pages"), file).split(sep).join("/");
  const raw = readFileSync(file, "utf8");
  const m = raw.match(/^<!--meta\s+([\s\S]*?)-->\s*/);
  if (!m) throw new Error(`${rel}: missing <!--meta {...} --> header`);
  const meta = JSON.parse(m[1]);
  let body = raw.slice(m[0].length);
  const depth = rel.split("/").length - 1;
  const root = meta.absolute ? "/career-ops-desk/" : depth ? "../".repeat(depth) : "./";

  if (meta.layout === "docs") {
    body = partial("docs").replace("{{sidebar}}", docsSidebar(rel)).replace("{{content}}", body).replace("{{pager}}", docsPager(rel))
      .replace("{{editUrl}}", `${REPO}/edit/main/site/src/pages/${rel}`);
  }
  const html = partial("layout")
    .replace("{{header}}", partial("header"))
    .replace("{{footer}}", partial("footer"))
    .replace("{{body}}", body)
    .replaceAll("{{title}}", esc(meta.title))
    .replaceAll("{{description}}", esc(meta.description))
    .replaceAll("{{bodyClass}}", meta.bodyClass || meta.layout || "page")
    .replaceAll("{{nav}}", meta.nav || "")
    .replaceAll("{{canonical}}", `${SITE_URL}/${rel === "index.html" ? "" : rel}`)
    .replaceAll("{{scripts}}", (meta.scripts || []).map((s) => `<script src="{{root}}assets/js/${s}" defer></script>`).join("\n  "))
    .replaceAll("{{repo}}", REPO)
    .replaceAll("{{root}}", root);
  const out = join(OUT, rel);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  if (!meta.noindex) sitemap.push(`${SITE_URL}/${rel === "index.html" ? "" : rel}`);
}

writeFileSync(join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.sort().map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`);
writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
writeFileSync(join(OUT, ".nojekyll"), "");

// Fail the build on broken internal links.
const bad = [];
for (const f of walk(OUT).filter((p) => p.endsWith(".html"))) {
  const html = readFileSync(f, "utf8");
  for (const [, href] of html.matchAll(/(?:href|src)="([^"#?]+)[^"]*"/g)) {
    if (/^(https?:|mailto:|data:|\/)/.test(href)) continue;
    const target = join(dirname(f), href);
    if (!existsSync(target) || (statSync(target).isDirectory() && !existsSync(join(target, "index.html")))) {
      bad.push(`${relative(OUT, f)} → ${href}`);
    }
  }
}
if (bad.length) {
  console.error("Broken links:\n  " + [...new Set(bad)].join("\n  "));
  process.exit(1);
}
console.log(`Built ${pages.length} pages into ${relative(process.cwd(), OUT) || "."}`);
