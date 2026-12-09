// Shared behaviour for every page. No dependencies.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  /* Theme */
  $$("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => { root.dataset.theme = next; localStorage.setItem("cod-theme", next); };
    if (document.startViewTransition && !reduce) document.startViewTransition(apply); else apply();
  }));

  /* Active nav link */
  const nav = document.body.dataset.nav;
  if (nav) $$(`[data-nav-link="${nav}"]`).forEach((a) => a.setAttribute("aria-current", "page"));

  /* Mobile menu */
  const header = $("[data-header]");
  const menuBtn = $("[data-menu-toggle]");
  menuBtn?.addEventListener("click", () => {
    const open = header.classList.toggle("menu-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("[data-menu] a").forEach((a) => a.addEventListener("click", () => { header.classList.remove("menu-open"); menuBtn?.setAttribute("aria-expanded", "false"); }));

  /* Header state + reading progress + footer word parallax */
  const bar = $("[data-progress]");
  const fword = $(".footer-word");
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    header?.classList.toggle("scrolled", y > 8);
    bar?.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
    if (fword && !reduce) {
      const r = fword.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * .4)));
      fword.style.setProperty("--fy", `${(1 - t) * 40}%`);
    }
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Reveal on scroll (auto-stagger siblings marked with data-stagger) */
  $$("[data-stagger]").forEach((g) => [...g.children].forEach((c, i) => { c.setAttribute("data-reveal", c.getAttribute("data-reveal") || ""); c.style.setProperty("--i", i); }));
  $$(".split").forEach((el) => $$(".split-line", el).forEach((l, i) => l.style.setProperty("--i", i)));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -10% 0px", threshold: .12 });
  $$("[data-reveal], .split, .arch").forEach((el) => io.observe(el));
  // Anything already on screen at load reveals at once, even if the observer
  // is slow to report (embedded views, odd viewports).
  const revealVisible = () => $$("[data-reveal]:not(.in), .split:not(.in), .arch:not(.in)").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) { el.classList.add("in"); io.unobserve(el); }
  });
  requestAnimationFrame(revealVisible);
  addEventListener("load", revealVisible);

  /* Count-up numbers */
  const cio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target, end = parseFloat(el.dataset.count), dec = (el.dataset.count.split(".")[1] || "").length;
    const pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
    if (reduce) { el.textContent = pre + end.toFixed(dec) + suf; return; }
    const t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - k, 4));
      el.textContent = pre + v.toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$("[data-count]").forEach((el) => cio.observe(el));

  /* Magnetic buttons + card spotlight/tilt (pointer devices only) */
  if (!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    $$(".magnetic").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
    $$(".card").forEach((c) => {
      c.addEventListener("pointermove", (e) => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--mx", `${x * 100}%`);
        c.style.setProperty("--my", `${y * 100}%`);
        if (c.hasAttribute("data-tilt")) c.style.transform = `perspective(900px) rotateX(${(.5 - y) * 5}deg) rotateY(${(x - .5) * 6}deg)`;
      });
      c.addEventListener("pointerleave", () => { c.style.transform = ""; });
    });
  }

  /* Download buttons: point at the visitor's OS */
  const ua = navigator.userAgent;
  const os = /Windows/i.test(ua) ? "windows" : /Mac/i.test(ua) ? "mac" : null;
  if (os) {
    $$("[data-os-label]").forEach((el) => { el.textContent = os === "windows" ? "for Windows" : "for macOS"; });
    $$(`[data-os-card="${os}"]`).forEach((el) => el.classList.add("me"));
  }

  /* Docs: TOC, heading anchors, copy buttons, sidebar toggle */
  const body = $("[data-docs-body]");
  if (body) {
    const toc = $("[data-toc]");
    const heads = $$("h2, h3", body).filter((h) => !h.closest(".pager"));
    heads.forEach((h) => {
      if (!h.id) h.id = h.textContent.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const a = document.createElement("a"); a.href = "#" + h.id; a.className = "anchor"; a.textContent = "#"; a.setAttribute("aria-label", "Link to this section");
      h.append(a);
      if (toc) {
        const t = document.createElement("a"); t.href = "#" + h.id; t.textContent = h.firstChild.textContent;
        if (h.tagName === "H3") t.className = "sub";
        toc.append(t);
      }
    });
    if (toc && heads.length) {
      const links = $$("a", toc);
      const tio = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
      }), { rootMargin: "-20% 0px -70% 0px" });
      heads.forEach((h) => tio.observe(h));
    } else if (toc) toc.parentElement.hidden = true;
    const side = $(".docs-side");
    $("[data-docs-toggle]")?.addEventListener("click", (e) => {
      const open = side.classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", String(open));
    });
  }
  $$("pre").forEach((pre) => {
    if (pre.classList.contains("mermaid")) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "copy"; b.textContent = "Copy";
    b.addEventListener("click", async () => {
      const text = [...pre.querySelectorAll("code")].map((c) => c.innerText).join("\n") || pre.innerText;
      try { await navigator.clipboard.writeText(text.replace(/^\$ /gm, "")); b.textContent = "Copied"; b.classList.add("done"); }
      catch { b.textContent = "Select & copy"; }
      setTimeout(() => { b.textContent = "Copy"; b.classList.remove("done"); }, 1600);
    });
    pre.append(b);
  });
})();
