// Home page motion: halftone wave field, the terminal → app "fold",
// horizontal chores track, step timeline, screenshot fan, architecture draw.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const desktop = () => innerWidth > 980 && !reduce;

  /* ---------- Halftone wave field (canvas) ---------- */
  const cv = $("[data-field]");
  if (cv) {
    const ctx = cv.getContext("2d");
    let w, h, dpr, cols, rows, gap = 22, mouse = { x: -1e4, y: -1e4 }, running = true, t0 = performance.now();
    const brand = [221, 118, 39];
    const size = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = w < 700 ? 18 : 22; cols = Math.ceil(w / gap) + 1; rows = Math.ceil(h / gap) + 1;
    };
    const draw = (now) => {
      const t = reduce ? 4 : (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      const dark = document.documentElement.dataset.theme === "dark";
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * gap, y = j * gap;
          // Two travelling waves, strongest toward the right edge.
          const nx = x / w, ny = y / h;
          let v = Math.sin(nx * 7 - t * .6 + Math.sin(ny * 3 + t * .3) * 1.4) * .5 + .5;
          v *= Math.sin(ny * 5 + t * .45 + nx * 2) * .35 + .65;
          v *= clamp((nx - .25) * 1.6, 0, 1) ** 1.4;
          const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy);
          v += clamp(1 - d / 170) * .9;
          const r = v * gap * .36;
          if (r < .35) continue;
          ctx.fillStyle = `rgba(${brand[0]},${brand[1]},${brand[2]},${(dark ? .5 : .42) * clamp(v + .15)})`;
          ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
        }
      }
      if (running && !reduce) requestAnimationFrame(draw);
    };
    size(); addEventListener("resize", size);
    cv.parentElement.addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
    cv.parentElement.addEventListener("pointerleave", () => { mouse = { x: -1e4, y: -1e4 }; });
    new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was && !reduce) requestAnimationFrame(draw); }).observe(cv);
    requestAnimationFrame(draw);
  }

  /* ---------- The fold: terminal types, then folds into the app ---------- */
  const fold = $("[data-fold]");
  const heroTrack = $("[data-hero-track]");
  if (fold) {
    const lines = $$(".tl", fold);
    const steps = $$(".app-step", fold);
    const rows = $$(".app-row", fold);
    const cue = $(".scroll-cue");
    // 1) Type the terminal lines on load.
    let typed = 0;
    const typeNext = () => {
      if (typed >= lines.length) return;
      lines[typed].classList.add("on");
      typed++;
      setTimeout(typeNext, reduce ? 0 : lines[typed - 1].classList.contains("out") ? 140 : 420);
    };
    setTimeout(typeNext, reduce ? 0 : 700);

    // 2) Map progress → app state.
    const setP = (p) => {
      fold.style.setProperty("--p", p.toFixed(4));
      const a = clamp((p - .55) / .4); // app progress
      steps.forEach((s, i) => {
        s.classList.toggle("done", a > (i + 1) / (steps.length + 1));
        s.classList.toggle("cur", a > i / (steps.length + 1) && a <= (i + 1) / (steps.length + 1));
      });
      rows.forEach((r, i) => {
        const k = clamp(a * rows.length * 1.15 - i);
        r.querySelector(".bar b")?.style.setProperty("--w", `${Math.round(k * 100)}%`);
        const pill = r.querySelector(".pill");
        const ready = k >= 1;
        pill.classList.toggle("ready", ready);
        pill.textContent = ready ? "Ready" : k > 0 ? `${Math.round(k * 100)}%` : "Waiting";
      });
      fold.style.setProperty("--pop", a >= .98 ? 1 : 0);
      if (cue) cue.style.opacity = String(1 - clamp(p * 4));
    };

    if (desktop() && heroTrack) {
      let raf = 0;
      const onScroll = () => {
        raf = 0;
        const r = heroTrack.getBoundingClientRect();
        const total = r.height - innerHeight;
        setP(clamp(-r.top / (total * .85)));
      };
      addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });
      onScroll();
    } else if (reduce) {
      setP(1);
    } else {
      // Small screens: play the fold on a loop while visible.
      let p = 0, dir = 1, vis = false, hold = 0;
      new IntersectionObserver(([e]) => { vis = e.isIntersecting; }).observe(fold);
      const loop = () => {
        if (vis) {
          if (hold > 0) hold--; else { p += dir * .0045; if (p >= 1 || p <= 0) { p = clamp(p); dir *= -1; hold = 150; } }
          setP(p);
        }
        requestAnimationFrame(loop);
      };
      setTimeout(loop, 2600);
    }
  }

  /* ---------- Horizontal chores track ---------- */
  const ctrack = $("[data-chores-track]");
  const crow = $("[data-chores-row]");
  if (ctrack && crow) {
    const cards = $$(".chore", crow);
    let raf = 0;
    const onScroll = () => {
      raf = 0;
      if (!desktop()) { crow.style.removeProperty("--x"); return; }
      const r = ctrack.getBoundingClientRect();
      const total = r.height - innerHeight;
      const p = clamp(-r.top / total);
      const dist = crow.scrollWidth - innerWidth + 48;
      crow.style.setProperty("--x", `${-p * dist}px`);
      cards.forEach((c, i) => c.classList.toggle("struck", !c.classList.contains("chore-final") && p > (i + .6) / cards.length));
    };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();
    if (!desktop()) cards.forEach((c) => c.classList.add("struck"));
  }

  /* ---------- Steps timeline fill ---------- */
  const steps = $("[data-steps]");
  if (steps) {
    const fill = $(".steps-line b", steps);
    const items = $$(".step", steps);
    let raf = 0;
    const onScroll = () => {
      raf = 0;
      const r = steps.getBoundingClientRect();
      const p = clamp((innerHeight * .6 - r.top) / r.height);
      fill.style.setProperty("--fill", p.toFixed(3));
      items.forEach((it) => {
        const ir = it.getBoundingClientRect();
        it.classList.toggle("lit", ir.top + 30 < innerHeight * .6);
      });
    };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });
    onScroll();
  }

  /* ---------- Screenshot fan ---------- */
  const gal = $("[data-gallery]");
  if (gal) {
    const figs = $$("figure", gal);
    let raf = 0;
    const onScroll = () => {
      raf = 0;
      const r = gal.getBoundingClientRect();
      const f = reduce ? 1 : clamp((innerHeight - r.top) / (innerHeight * .9));
      figs.forEach((g) => g.style.setProperty("--f", (f * f * (3 - 2 * f)).toFixed(3)));
    };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });
    onScroll();
  }

  /* ---------- Architecture: measure paths for the draw-on effect ---------- */
  $$(".arch [data-draw]").forEach((p) => p.style.setProperty("--len", Math.ceil(p.getTotalLength())));
  $$(".arch .node").forEach((n, i) => n.style.setProperty("--i", i));
})();
