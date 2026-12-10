"use client";
import Link from "./LocaleLink";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import LangMenu from "./LangMenu";
import Search from "./Search";
import { BASE, REPO } from "@/lib/site";
import { useI18n } from "@/lib/i18n";
import { HTML_LANG } from "@/i18n/config";

const NAV = [
  ["/#features", "features", null],
  ["/docs/", "docs", "/docs/"],
  ["/roadmap/", "roadmap", "/roadmap/"],
  ["/about/", "about", "/about/"],
];

export default function Header() {
  const { locale, t, path: pathname } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { document.documentElement.lang = HTML_LANG[locale] ?? locale; }, [locale]);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 8);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  const isActive = (match) => match && (pathname === match || pathname.startsWith(match));

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}${open ? " menu-open" : ""}`} data-header>
      <div className="wrap header-inner">
        <Link className="brand" href="/" aria-label="career-ops desk home">
          <img src={`${BASE}/assets/img/icon.svg`} alt="" width="30" height="30" />
          <span className="brand-name">career-ops <em>desk</em></span>
        </Link>
        <nav className="main-nav" aria-label="Main">
          {NAV.map(([href, key, match]) => (
            <Link key={href} href={href} aria-current={isActive(match) ? "page" : undefined} onClick={() => setOpen(false)}>{t(key)}</Link>
          ))}
          <Link className="nav-m nav-dl" href="/download/" onClick={() => setOpen(false)}>{t("download")}</Link>
          <a className="nav-m" href={REPO} rel="noopener">GitHub ↗</a>
        </nav>
        <div className="header-actions">
          <Search t={t} locale={locale} />
          <ThemeToggle t={t} />
          <LangMenu locale={locale} path={pathname} t={t} />
          <a className="icon-btn gh-btn" href={REPO} rel="noopener" aria-label={t("github")} title={t("github")}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /></svg>
          </a>
          <Link className="btn btn-sm btn-brand magnetic" href="/download/" aria-current={isActive("/download/") ? "page" : undefined}>{t("download")}</Link>
          <button className="icon-btn menu-btn" type="button" aria-label={open ? t("closeMenu") : t("openMenu")} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span />
          </button>
        </div>
      </div>
      <div className="scroll-progress" aria-hidden="true"><span data-progress /></div>
    </header>
  );
}
