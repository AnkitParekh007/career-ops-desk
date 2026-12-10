"use client";
// Shared motion for every page: scroll reveals, reading progress, footer
// parallax, count-up numbers, magnetic buttons, card spotlight/tilt and
// OS-aware download labels. Re-runs on each client-side navigation.
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useI18n } from "@/lib/i18n";

const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export default function SiteEffects() {
  const pathname = usePathname();
  const { t } = useI18n();

  useEffect(() => {
    const ac = new AbortController();
    const { signal } = ac;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observers = [];
    const rafs = new Set();
    const raf = (fn) => { const id = requestAnimationFrame((t) => { rafs.delete(id); fn(t); }); rafs.add(id); };

    /* Reading progress + footer word parallax */
    const bar = document.querySelector("[data-progress]");
    const fword = document.querySelector(".footer-word");
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar?.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
      if (fword && !reduce) {
        const r = fword.getBoundingClientRect();
        const t = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * 0.4)));
        fword.style.setProperty("--fy", `${(1 - t) * 40}%`);
      }
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; raf(onScroll); } }, { passive: true, signal });
    onScroll();

    /* Reveal on scroll (auto-stagger children of [data-stagger]) */
    $$("[data-stagger]").forEach((g) => [...g.children].forEach((c, i) => {
      if (!c.hasAttribute("data-reveal")) c.setAttribute("data-reveal", "");
      c.style.setProperty("--i", i);
    }));
    $$(".split").forEach((el) => $$(".split-line", el).forEach((l, i) => l.style.setProperty("--i", i)));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    observers.push(io);
    $$("[data-reveal]:not(.in), .split:not(.in), .arch:not(.in)").forEach((el) => io.observe(el));
    // Anything already on screen reveals at once, even if the observer is slow.
    raf(() => $$("[data-reveal]:not(.in), .split:not(.in), .arch:not(.in)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) { el.classList.add("in"); io.unobserve(el); }
    }));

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
        if (k < 1) raf(step);
      };
      raf(step);
    }), { threshold: 0.6 });
    observers.push(cio);
    $$("[data-count]").forEach((el) => cio.observe(el));

    /* Magnetic buttons + card spotlight/tilt (fine pointers only) */
    if (!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
      $$(".magnetic").forEach((b) => {
        b.addEventListener("pointermove", (e) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
        }, { signal });
        b.addEventListener("pointerleave", () => { b.style.transform = ""; }, { signal });
      });
      $$(".card").forEach((c) => {
        c.addEventListener("pointermove", (e) => {
          const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          c.style.setProperty("--mx", `${x * 100}%`);
          c.style.setProperty("--my", `${y * 100}%`);
          if (c.hasAttribute("data-tilt")) c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg)`;
        }, { signal });
        c.addEventListener("pointerleave", () => { c.style.transform = ""; }, { signal });
      });
    }

    /* Download buttons: point at the visitor's OS */
    const ua = navigator.userAgent;
    const os = /Windows/i.test(ua) ? "windows" : /Mac/i.test(ua) ? "mac" : null;
    if (os) {
      $$("[data-os-label]").forEach((el) => { el.textContent = t(os === "windows" ? "forWindows" : "forMac"); });
      $$(`[data-os-card="${os}"]`).forEach((el) => el.classList.add("me"));
    }

    return () => {
      ac.abort();
      observers.forEach((o) => o.disconnect());
      rafs.forEach((id) => cancelAnimationFrame(id));
    };
  }, [pathname, t]);

  return null;
}
