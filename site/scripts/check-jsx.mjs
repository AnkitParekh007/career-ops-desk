// Parse-check JSX files without a full build: node scripts/check-jsx.mjs <files...>
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { transform, loadBindings } = require("next/dist/build/swc/index.js");
await loadBindings();
let bad = 0;
for (const f of process.argv.slice(2)) {
  try {
    await transform(readFileSync(f, "utf8"), { filename: f, jsc: { parser: { syntax: "ecmascript", jsx: true }, transform: { react: { runtime: "automatic" } } } });
  } catch (e) { bad++; console.error(`✗ ${f}\n${String(e.message || e).slice(0, 600)}`); }
}
console.log(bad ? `${bad} file(s) failed` : `OK: ${process.argv.length - 2} file(s) parse`);
process.exit(bad ? 1 : 0);
