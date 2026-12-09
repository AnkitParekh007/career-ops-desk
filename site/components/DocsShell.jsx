"use client";
// Three-column docs layout: sidebar, article, and "On this page".
// Also emits BreadcrumbList + TechArticle structured data for each docs page.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Toc from "./Toc";
import JsonLd from "./JsonLd";
import { DOCS_NAV, REPO, SITE_URL, SITE_NAME } from "@/lib/site";

const FLAT = DOCS_NAV.flatMap(([, items]) => items);

export default function DocsShell({ children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const i = FLAT.findIndex(([h]) => h === pathname);
  const prev = FLAT[i - 1], next = FLAT[i + 1];
  const label = FLAT[i]?.[1] || "Docs";
  const slug = pathname.replace(/^\/docs\/?/, "").replace(/\/$/, "");
  const editUrl = `${REPO}/edit/main/site/app/docs/${slug ? slug + "/" : ""}page.jsx`;

  const crumbs = [["/", "Home"], ["/docs/", "Docs"], ...(pathname !== "/docs/" ? [[pathname, label]] : [])];
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([href, name], k) => ({ "@type": "ListItem", position: k + 1, name, item: SITE_URL + href })),
    },
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: label,
      url: SITE_URL + pathname,
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL + "/" },
      author: { "@type": "Person", name: "Ankit Parekh", url: "https://github.com/AnkitParekh007" },
    },
  ];

  return (
    <div className="docs-shell wrap">
      <JsonLd data={ld} />
      <aside className={`docs-side${open ? " open" : ""}`} aria-label="Documentation">
        <button className="docs-side-toggle" type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>Docs menu</button>
        <nav className="docs-nav">
          {DOCS_NAV.map(([group, items]) => (
            <div className="docs-group" key={group}>
              <p className="docs-group-title">{group}</p>
              <ul>
                {items.map(([href, text]) => (
                  <li key={href}><Link href={href} aria-current={href === pathname ? "page" : undefined}>{text}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
      <article className="docs-body prose" data-docs-body>
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            {crumbs.map(([href, name], k) => (
              <li key={href}>{k < crumbs.length - 1 ? <Link href={href}>{name}</Link> : <span aria-current="page">{name}</span>}</li>
            ))}
          </ol>
        </nav>
        {children}
        <div className="docs-meta">
          <a href={editUrl} rel="noopener">Edit this page on GitHub ↗</a>
        </div>
        <nav className="pager" aria-label="Previous and next page">
          {prev ? <Link className="pager-prev" href={prev[0]}><span>Previous</span>{prev[1]}</Link> : <span />}
          {next ? <Link className="pager-next" href={next[0]}><span>Next</span>{next[1]}</Link> : <span />}
        </nav>
      </article>
      <Toc />
    </div>
  );
}
