"use client";
// Language picker: moves to the same page in the chosen language (/es/docs/ ...).
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LOCALES, LOCALE_NAMES, localizePath } from "@/i18n/config";

export default function LangMenu({ locale, path, t }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const [name, short] = LOCALE_NAMES[locale];

  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") { setOpen(false); ref.current?.querySelector("button")?.focus(); } };
    addEventListener("pointerdown", away);
    addEventListener("keydown", esc);
    ref.current?.querySelector('[aria-checked="true"]')?.focus();
    return () => { removeEventListener("pointerdown", away); removeEventListener("keydown", esc); };
  }, [open]);

  const move = (e) => {
    if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const items = [...ref.current.querySelectorAll('[role="menuitemradio"]')];
    const i = items.indexOf(document.activeElement);
    items[(i + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length].focus();
  };

  const choose = (code) => {
    setOpen(false);
    try { localStorage.setItem("cod-lang", code); } catch {}
    if (code !== locale) router.push(localizePath(path, code) + location.hash);
  };

  return (
    <div className="lang" ref={ref}>
      <button type="button" className="pill-btn lang-btn" aria-haspopup="menu" aria-expanded={open} aria-label={`${t("language")}: ${name}`} onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.5 3.8 5.5 3.8 9s-1.2 6.5-3.8 9c-2.6-2.5-3.8-5.5-3.8-9S9.4 5.5 12 3Z" /></svg>
        <span>{short}</span>
        <svg className="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>
      </button>
      {open && (
        <div className="lang-menu" role="menu" aria-label={t("language")} onKeyDown={move}>
          {LOCALES.map((code) => (
            <button key={code} type="button" role="menuitemradio" aria-checked={code === locale} lang={code} onClick={() => choose(code)}>
              <span>{LOCALE_NAMES[code][0]}</span><span className="lang-code">{LOCALE_NAMES[code][1]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
