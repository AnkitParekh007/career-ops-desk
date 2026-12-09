// Renders <pre class="mermaid"> diagrams with career-ops desk colours,
// and re-renders them when the theme changes.
(async () => {
  const blocks = [...document.querySelectorAll("pre.mermaid")];
  if (!blocks.length) return;
  blocks.forEach((b) => { b.dataset.src = b.textContent; });
  let mermaid;
  try {
    ({ default: mermaid } = await import("https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs"));
  } catch {
    return; // Offline: the diagram source stays visible as text.
  }
  const render = async () => {
    const dark = document.documentElement.dataset.theme === "dark";
    mermaid.initialize({
      startOnLoad: false,
      theme: "base",
      fontFamily: "Bricolage Grotesque, sans-serif",
      themeVariables: dark ? {
        background: "#1f1a15", primaryColor: "#2a221b", primaryTextColor: "#f3ebe0", primaryBorderColor: "#dd7627",
        lineColor: "#dd7627", secondaryColor: "#251f19", tertiaryColor: "#1b1713", clusterBkg: "#1b1713", clusterBorder: "#5a4a3c", edgeLabelBackground: "#1f1a15",
      } : {
        background: "#fffaf3", primaryColor: "#fbe9da", primaryTextColor: "#1d1712", primaryBorderColor: "#dd7627",
        lineColor: "#a4501a", secondaryColor: "#fffaf3", tertiaryColor: "#f6f1e9", clusterBkg: "#f6f1e9", clusterBorder: "#cbbba6", edgeLabelBackground: "#fffaf3",
      },
    });
    for (const [i, b] of blocks.entries()) {
      try {
        const { svg } = await mermaid.render(`mmd-${i}-${Date.now()}`, b.dataset.src);
        b.innerHTML = svg;
      } catch { b.textContent = b.dataset.src; }
    }
  };
  await render();
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();
