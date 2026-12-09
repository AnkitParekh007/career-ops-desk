"use client";
// A code block with a copy button. Leading "$ " prompts are not copied.
import { useRef, useState } from "react";

export default function Pre({ children, ...props }) {
  const ref = useRef(null);
  const [label, setLabel] = useState("Copy");
  const copy = async () => {
    const pre = ref.current;
    const codes = [...pre.querySelectorAll("code")];
    const text = codes.length ? codes.map((c) => c.innerText).join("\n") : pre.firstChild?.textContent || "";
    try { await navigator.clipboard.writeText(text.replace(/^\$ /gm, "")); setLabel("Copied"); }
    catch { setLabel("Select & copy"); }
    setTimeout(() => setLabel("Copy"), 1600);
  };
  return (
    <pre ref={ref} {...props}>
      {children}
      <button type="button" className={`copy${label === "Copied" ? " done" : ""}`} onClick={copy}>{label}</button>
    </pre>
  );
}
