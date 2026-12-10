"use client";
// Light/dark segmented switch. Uses a View Transition when the browser supports it.
import { useEffect, useState } from "react";

export default function ThemeToggle({ t }) {
  const [theme, setTheme] = useState(null);
  useEffect(() => { setTheme(document.documentElement.dataset.theme); }, []);

  const pick = (next) => {
    const root = document.documentElement;
    if (root.dataset.theme === next) return;
    const apply = () => { root.dataset.theme = next; try { localStorage.setItem("cod-theme", next); } catch {} };
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduce) document.startViewTransition(apply); else apply();
    setTheme(next);
  };

  return (
    <div className="seg theme-seg" role="group" aria-label={t("theme")}>
      <button type="button" data-v="light" aria-label={t("light")} title={t("light")} aria-pressed={theme === "light"} onClick={() => pick("light")}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></svg>
      </button>
      <button type="button" data-v="dark" aria-label={t("dark")} title={t("dark")} aria-pressed={theme === "dark"} onClick={() => pick("dark")}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
      </button>
    </div>
  );
}
