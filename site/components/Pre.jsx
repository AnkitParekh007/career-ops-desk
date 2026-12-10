"use client";
// A code block with a copy button. Leading "$ " prompts are not copied.
import { useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";

export default function Pre({ children, ...props }) {
  const ref = useRef(null);
  const { t } = useI18n();
  const [label, setLabel] = useState(null);
  const copy = async () => {
    const pre = ref.current;
    const codes = [...pre.querySelectorAll("code")];
    const text = codes.length ? codes.map((c) => c.innerText).join("\n") : pre.firstChild?.textContent || "";
    try { await navigator.clipboard.writeText(text.replace(/^\$ /gm, "")); setLabel("copied"); }
    catch { setLabel("copyFailed"); }
    setTimeout(() => setLabel(null), 1600);
  };
  return (
    <pre ref={ref} {...props}>
      {children}
      <button type="button" className={`copy${label === "copied" ? " done" : ""}`} onClick={copy}>{t(label || "copy")}</button>
    </pre>
  );
}
