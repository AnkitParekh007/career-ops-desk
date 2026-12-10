# Site translations

The site uses [next-intl](https://next-intl.dev). English is at the root; other languages at `/<code>/`
(`es fr de pt it zh tr`, listed in `i18n/config.js`).

- **Short UI strings** (header, footer, search, docs nav, buttons): `messages/<code>.json`, read with `t("key")`.
- **Page content**: one file per page per language, `content/<code>/<slug>.jsx`. English originals are in `content/en/`.
  The page routes in `app/` and `app/[locale]/` are thin wrappers made by `lib/page.jsx`; don't put content there.
- `scripts/i18n-registry.mjs` (runs before every build) maps the files that exist. A missing translation falls back to English.

## Translating a content file

Copy `content/en/<slug>.jsx` to `content/<code>/<slug>.jsx` and translate the human-readable text only.

Translate:
- Text between tags and inside `{"..."}` string literals that are shown to readers.
- `meta.title` and `meta.description`. Keep "career-ops desk" / "career-ops" untranslated, and keep the ` · career-ops desk` / ` · career-ops desk docs` suffix.
- Visible strings in data arrays (e.g. FAQ questions/answers, card text) and `alt`, `title`, `aria-label` attributes.
- Text inside JSON-LD objects that describes the product (`description`, FAQ `name`/`text`).

Keep exactly as is:
- All JSX structure, imports, component names, `className`, `style`, `data-*` attributes, `key`s, element order.
- Every `href`, `src`, URL, and every `id` (heading ids/anchors stay English so links work across languages).
- Code: anything in `<code>`, `<pre>`, `<kbd>`, `<Pre>`, `<Mermaid>`, terminal mockups (`className` containing `term`, `tl`, `mini-term`, `cli-chips`, `appwin`), commands, file paths, env vars, version numbers, file sizes.
- Product, brand and UI names that appear in the real app or OS: career-ops, career-ops desk, Tauri, Node.js, Chromium, Playwright, Claude Code, Codex, Gemini CLI, macOS, Windows, SmartScreen, Gatekeeper, GitHub; and quoted English button labels from the app or OS (e.g. **More info**, **Run anyway**, **Open**). You may add a translation in parentheses after a quoted OS label.
- The anchor link `#` inside headings.

Style: natural, concise, friendly product-docs tone for that language; informal "you" where the language's tech docs usually use it (es: tú, fr: vous, de: du, pt: você (Brazilian), it: tu, tr: sen, zh: 你). Don't add or drop information.

The file must stay valid JSX: escape `{`/`}` in text, keep quotes balanced inside `{"..."}`, use `&apos;`-free plain apostrophes inside JS strings only when the string uses double quotes.

After translating, `npm run build` must pass.
