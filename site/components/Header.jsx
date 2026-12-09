"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { BASE, REPO } from "@/lib/site";

const NAV = [
  ["/#features", "Features", null],
  ["/docs/", "Docs", "/docs/"],
  ["/roadmap/", "Roadmap", "/roadmap/"],
  ["/about/", "About", "/about/"],
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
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
          {NAV.map(([href, label, match]) => (
            <Link key={href} href={href} aria-current={isActive(match) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <a className="nav-gh" href={REPO} rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <Link className="btn btn-sm btn-brand magnetic" href="/download/" aria-current={isActive("/download/") ? "page" : undefined}>Download</Link>
          <button className="icon-btn menu-btn" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span />
          </button>
        </div>
      </div>
      <div className="scroll-progress" aria-hidden="true"><span data-progress /></div>
    </header>
  );
}
