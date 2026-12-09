"use client";
// "On this page": built from the article's h2/h3 headings, highlights the
// section in view.
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Toc() {
  const pathname = usePathname();
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const body = document.querySelector("[data-docs-body]");
    if (!body) return;
    const heads = [...body.querySelectorAll("h2[id], h3[id]")].filter((h) => !h.closest(".pager"));
    setItems(heads.map((h) => ({ id: h.id, text: h.firstChild?.textContent || h.textContent, sub: h.tagName === "H3" })));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: "-20% 0px -70% 0px" });
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <aside className="docs-toc" aria-label="On this page" hidden={!items.length}>
      <p className="docs-group-title">On this page</p>
      <nav>
        {items.map((t) => (
          <a key={t.id} href={`#${t.id}`} className={[t.sub && "sub", active === t.id && "active"].filter(Boolean).join(" ") || undefined}>{t.text}</a>
        ))}
      </nav>
    </aside>
  );
}
