"use client";
// ⌘K / Ctrl+K site search over out/search-index[-<locale>].json (written by scripts/build-search.mjs).
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { BASE } from "@/lib/site";

const indexes = {};
const loadIndex = (locale) => (indexes[locale] ??= fetch(`${BASE}/search-index${locale === "en" ? "" : "-" + locale}.json`).then((r) => {
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}).catch((e) => { delete indexes[locale]; throw e; }));

const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function search(index, q) {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const hits = [];
  for (const e of index) {
    const title = norm(e.t), head = norm(e.h || ""), text = norm(e.x);
    let score = 0;
    for (const term of terms) {
      // Tolerate word endings (desinstalar ~ desinstalación, installing ~ install).
      const stem = term.length >= 6 ? term.slice(0, -2) : term;
      const has = (s) => s.includes(term) || s.includes(stem);
      const s = (title.includes(term) ? 10 : has(title) ? 8 : 0) + (head.includes(term) ? 6 : has(head) ? 5 : 0) + (has(text) ? 1 : 0);
      if (!s) { score = 0; break; }
      score += s;
    }
    if (score) { const t0 = terms[0], at = text.indexOf(t0); hits.push({ e, score, at: at >= 0 || t0.length < 6 ? at : text.indexOf(t0.slice(0, -2)) }); }
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 8).map(({ e, at }) => {
    const from = Math.max(0, at - 50);
    const snip = at < 0 ? e.x.slice(0, 140) : (from ? "…" : "") + e.x.slice(from, from + 150);
    return { ...e, snip: snip + (e.x.length > from + 150 ? "…" : "") };
  });
}

function Mark({ text, q }) {
  const terms = q.trim().split(/\s+/).filter(Boolean).map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!terms.length) return text;
  const parts = text.split(new RegExp(`(${terms.join("|")})`, "gi"));
  return parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p));
}

export default function Search({ t, locale }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [index, setIndex] = useState(null);
  const [state, setState] = useState("idle");
  const [sel, setSel] = useState(0);
  const [mac, setMac] = useState(true);
  const input = useRef(null);
  const opener = useRef(null);

  useEffect(() => { setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)); }, []);

  useEffect(() => {
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      else if (e.key === "/" && !open && !/input|textarea|select/i.test(document.activeElement?.tagName) && !document.activeElement?.isContentEditable) { e.preventDefault(); setOpen(true); }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [open]);

  useEffect(() => {
    if (!open) { document.documentElement.classList.remove("search-open"); return; }
    opener.current = document.activeElement;
    document.documentElement.classList.add("search-open");
    requestAnimationFrame(() => input.current?.focus());
    if (!index || index.locale !== locale) {
      setState("loading");
      loadIndex(locale).then((d) => { setIndex({ locale, d }); setState("ready"); }).catch(() => setState("error"));
    }
    return () => { document.documentElement.classList.remove("search-open"); opener.current?.focus?.(); };
  }, [open, index, locale]);

  const results = useMemo(() => (index ? search(index.d, q) : []), [index, q]);
  useEffect(() => setSel(0), [q]);

  const go = (r) => { setOpen(false); setQ(""); router.push(r.u + (r.a ? `#${r.a}` : "")); };

  const onKey = (e) => {
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === "Enter" && results[sel]) { e.preventDefault(); go(results[sel]); }
    else if (e.key === "Tab") e.preventDefault();
  };

  useEffect(() => { document.getElementById(`sr-${sel}`)?.scrollIntoView({ block: "nearest" }); }, [sel]);

  return (
    <>
      <button type="button" className="pill-btn search-btn" onClick={() => setOpen(true)} aria-label={t("search")} aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
        <span className="search-label">{t("search")}</span>
        <span className="kbd-group" aria-hidden="true"><kbd>{mac ? "⌘" : "Ctrl"}</kbd><kbd>K</kbd></span>
      </button>
      {open && (
        <div className="search-overlay" onPointerDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="search-dialog" role="dialog" aria-modal="true" aria-label={t("search")}>
            <div className="search-field">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
              <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
                placeholder={t("searchPlaceholder")} aria-label={t("searchPlaceholder")} role="combobox" aria-expanded={results.length > 0}
                aria-controls="search-results" aria-activedescendant={results.length ? `sr-${sel}` : undefined} autoComplete="off" spellCheck="false" />
              <kbd className="esc" onClick={() => setOpen(false)}>Esc</kbd>
            </div>
            <div className="search-body">
              {state === "loading" && <p className="search-msg">{t("searchLoading")}</p>}
              {state === "error" && <p className="search-msg">{t("searchError")}</p>}
              {state === "ready" && q.trim() && !results.length && <p className="search-msg">{t("noResults")} “{q}”</p>}
              {results.length > 0 && (
                <ul id="search-results" role="listbox" aria-label={t("search")}>
                  {results.map((r, i) => (
                    <li key={r.u + (r.a || "")} id={`sr-${i}`} role="option" aria-selected={i === sel}
                      onPointerMove={() => setSel(i)} onClick={() => go(r)}>
                      <span className="sr-path">{r.t}{r.h ? <> <span aria-hidden="true">›</span> {r.h}</> : null}</span>
                      <span className="sr-snip"><Mark text={r.snip} q={q} /></span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="search-foot" aria-hidden="true">
              <span><kbd>↑</kbd><kbd>↓</kbd> {t("toNavigate")}</span>
              <span><kbd>↵</kbd> {t("toOpen")}</span>
              <span><kbd>Esc</kbd> {t("toClose")}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
