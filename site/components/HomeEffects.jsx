"use client";
// Home page motion: halftone wave field, the terminal → app "fold",
// horizontal chores track, step timeline, screenshot fan, architecture draw.
import { useEffect } from "react";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function HomeEffects() {
  useEffect(() => {
    const ac = new AbortController();
    const { signal } = ac;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = () => innerWidth > 980 && !reduce;
    const timers = [];
    const rafs = new Set();
    const raf = (fn) => { const id = requestAnimationFrame((t) => { rafs.delete(id); fn(t); }); rafs.add(id); return id; };
    const observers = [];
    const onScrollRaf = (fn) => { let pending = false; addEventListener("scroll", () => { if (!pending) { pending = true; raf(() => { pending = false; fn(); }); } }, { passive: true, signal }); };

    /* ---------- Halftone wave field (canvas) ---------- */
    const cv = $("[data-field]");
    if (cv) {
      const ctx = cv.getContext("2d");
      let w, h, dpr, cols, rows, gap = 22, mouse = { x: -1e4, y: -1e4 }, running = true;
      const t0 = performance.now();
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
            const nx = x / w, ny = y / h;
            let v = Math.sin(nx * 7 - t * 0.6 + Math.sin(ny * 3 + t * 0.3) * 1.4) * 0.5 + 0.5;
            v *= Math.sin(ny * 5 + t * 0.45 + nx * 2) * 0.35 + 0.65;
            v *= clamp((nx - 0.25) * 1.6, 0, 1) ** 1.4;
            const d = Math.hypot(x - mouse.x, y - mouse.y);
            v += clamp(1 - d / 170) * 0.9;
            const r = v * gap * 0.36;
            if (r < 0.35) continue;
            ctx.fillStyle = `rgba(${brand[0]},${brand[1]},${brand[2]},${(dark ? 0.5 : 0.42) * clamp(v + 0.15)})`;
            ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
          }
        }
        if (running && !reduce) raf(draw);
      };
      size();
      addEventListener("resize", size, { signal });
      cv.parentElement.addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; }, { signal });
      cv.parentElement.addEventListener("pointerleave", () => { mouse = { x: -1e4, y: -1e4 }; }, { signal });
      const vio = new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was && !reduce) raf(draw); });
      vio.observe(cv); observers.push(vio);
      raf(draw);
    }

    /* ---------- The fold: terminal types, then folds into the app ---------- */
    const fold = $("[data-fold]");
    const heroTrack = $("[data-hero-track]");
    if (fold) {
      const lines = $$(".tl", fold);
      const steps = $$(".app-step", fold);
      const rows = $$(".app-row", fold);
      const cue = $(".scroll-cue");
      let typed = 0;
      const typeNext = () => {
        if (typed >= lines.length) return;
        lines[typed].classList.add("on");
        typed++;
        timers.push(setTimeout(typeNext, reduce ? 0 : lines[typed - 1].classList.contains("out") ? 140 : 420));
      };
      timers.push(setTimeout(typeNext, reduce ? 0 : 700));

      const setP = (p) => {
        fold.style.setProperty("--p", p.toFixed(4));
        const a = clamp((p - 0.55) / 0.4);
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
        fold.style.setProperty("--pop", a >= 0.98 ? 1 : 0);
        if (cue) cue.style.opacity = String(1 - clamp(p * 4));
      };

      if (desktop() && heroTrack) {
        const onScroll = () => {
          const r = heroTrack.getBoundingClientRect();
          setP(clamp(-r.top / ((r.height - innerHeight) * 0.85)));
        };
        onScrollRaf(onScroll);
        onScroll();
      } else if (reduce) {
        setP(1);
      } else {
        // Small screens: play the fold on a loop while visible.
        let p = 0, dir = 1, vis = false, hold = 0;
        const fio = new IntersectionObserver(([e]) => { vis = e.isIntersecting; });
        fio.observe(fold); observers.push(fio);
        const loop = () => {
          if (vis) {
            if (hold > 0) hold--; else { p += dir * 0.0045; if (p >= 1 || p <= 0) { p = clamp(p); dir *= -1; hold = 150; } }
            setP(p);
          }
          raf(loop);
        };
        timers.push(setTimeout(loop, 2600));
      }
    }

    /* ---------- Horizontal chores track ---------- */
    const ctrack = $("[data-chores-track]");
    const crow = $("[data-chores-row]");
    if (ctrack && crow) {
      const cards = $$(".chore", crow);
      const onScroll = () => {
        if (!desktop()) { crow.style.removeProperty("--x"); return; }
        const r = ctrack.getBoundingClientRect();
        const p = clamp(-r.top / (r.height - innerHeight));
        crow.style.setProperty("--x", `${-p * (crow.scrollWidth - innerWidth + 48)}px`);
        cards.forEach((c, i) => c.classList.toggle("struck", !c.classList.contains("chore-final") && p > (i + 0.6) / cards.length));
      };
      onScrollRaf(onScroll);
      addEventListener("resize", onScroll, { signal });
      onScroll();
      if (!desktop()) cards.forEach((c) => c.classList.add("struck"));
    }

    /* ---------- Steps timeline fill ---------- */
    const stepsEl = $("[data-steps]");
    if (stepsEl) {
      const fill = $(".steps-line b", stepsEl);
      const items = $$(".step", stepsEl);
      const onScroll = () => {
        const r = stepsEl.getBoundingClientRect();
        fill?.style.setProperty("--fill", clamp((innerHeight * 0.6 - r.top) / r.height).toFixed(3));
        items.forEach((it) => it.classList.toggle("lit", it.getBoundingClientRect().top + 30 < innerHeight * 0.6));
      };
      onScrollRaf(onScroll);
      onScroll();
    }

    /* ---------- Screenshot fan ---------- */
    const gal = $("[data-gallery]");
    if (gal) {
      const figs = $$("figure", gal);
      const onScroll = () => {
        const r = gal.getBoundingClientRect();
        const f = reduce ? 1 : clamp((innerHeight - r.top) / (innerHeight * 0.9));
        figs.forEach((g) => g.style.setProperty("--f", (f * f * (3 - 2 * f)).toFixed(3)));
      };
      onScrollRaf(onScroll);
      onScroll();
    }

    /* ---------- Architecture: measure paths for the draw-on effect ---------- */
    $$(".arch [data-draw]").forEach((p) => p.style.setProperty("--len", Math.ceil(p.getTotalLength())));
    $$(".arch .node").forEach((n, i) => n.style.setProperty("--i", i));

    return () => {
      ac.abort();
      timers.forEach(clearTimeout);
      rafs.forEach((id) => cancelAnimationFrame(id));
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return null;
}
