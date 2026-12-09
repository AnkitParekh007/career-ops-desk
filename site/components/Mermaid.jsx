"use client";
// Renders a Mermaid diagram in career-ops desk colours, and re-renders it when
// the theme changes. Mermaid is bundled with the site (no CDN) and only loads
// on pages that have a diagram. Until it loads, the diagram source shows as text.
import { useEffect, useId, useRef, useState } from "react";

const THEMES = {
  dark: {
    background: "#1f1a15", primaryColor: "#2a221b", primaryTextColor: "#f3ebe0", primaryBorderColor: "#dd7627",
    lineColor: "#dd7627", secondaryColor: "#251f19", tertiaryColor: "#1b1713", clusterBkg: "#1b1713", clusterBorder: "#5a4a3c", edgeLabelBackground: "#1f1a15",
  },
  light: {
    background: "#fffaf3", primaryColor: "#fbe9da", primaryTextColor: "#1d1712", primaryBorderColor: "#dd7627",
    lineColor: "#a4501a", secondaryColor: "#fffaf3", tertiaryColor: "#f6f1e9", clusterBkg: "#f6f1e9", clusterBorder: "#cbbba6", edgeLabelBackground: "#fffaf3",
  },
};

let queue = Promise.resolve(); // mermaid.initialize is global: render one at a time

export default function Mermaid({ chart }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ref = useRef(null);
  const [svg, setSvg] = useState(null);

  useEffect(() => {
    let alive = true, n = 0;
    const render = () => {
      queue = queue.then(async () => {
        try {
          const { default: mermaid } = await import("mermaid");
          const dark = document.documentElement.dataset.theme === "dark";
          mermaid.initialize({ startOnLoad: false, theme: "base", fontFamily: "var(--sans), sans-serif", themeVariables: dark ? THEMES.dark : THEMES.light });
          const out = await mermaid.render(`mmd-${id}-${n++}`, chart);
          if (alive) setSvg(out.svg);
        } catch { /* keep the source text */ }
      });
    };
    render();
    const mo = new MutationObserver(render);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { alive = false; mo.disconnect(); };
  }, [chart, id]);

  return svg
    ? <pre ref={ref} className="mermaid" role="img" aria-label="Diagram" dangerouslySetInnerHTML={{ __html: svg }} />
    : <pre ref={ref} className="mermaid">{chart}</pre>;
}
