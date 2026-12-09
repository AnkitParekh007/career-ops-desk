// Drives career-ops desk's setup wizard like a user would, through the
// WebView2 DevTools protocol (the app is launched with
// WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS=--remote-debugging-port=9222).
// Welcome -> Install everything -> Your files -> AI (skip) -> Health -> Open career-ops.
// Saves a screenshot per step plus wizard.log into the output folder.
// Usage: node win-wizard-e2e.mjs <outDir>
import { mkdirSync, writeFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";

const PORT = 9222;
const OUT = process.argv[2] || "shots";
mkdirSync(OUT, { recursive: true });
const LOG = join(OUT, "wizard.log");
const t0 = Date.now();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => {
  const line = `[${String(Math.round((Date.now() - t0) / 1000)).padStart(4)}s] ${a.join(" ")}`;
  console.log(line);
  appendFileSync(LOG, line + "\n");
};

async function pageTarget() {
  for (let i = 0; i < 90; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      // The app's own page (tauri.localhost), not the about:blank that exists first.
      const t = list.find((x) => x.type === "page" && x.webSocketDebuggerUrl && /tauri\.localhost/.test(x.url));
      if (t) return t;
    } catch {}
    await sleep(1000);
  }
  throw new Error("No WebView2 DevTools target on port " + PORT);
}

class Cdp {
  static async connect(url) {
    const c = new Cdp();
    c.ws = new WebSocket(url);
    c.id = 0;
    c.pending = new Map();
    c.ws.onmessage = (m) => {
      const msg = JSON.parse(m.data);
      const p = msg.id && c.pending.get(msg.id);
      if (p) {
        c.pending.delete(msg.id);
        msg.error ? p.reject(new Error(msg.error.message)) : p.resolve(msg.result);
      }
    };
    await new Promise((res, rej) => { c.ws.onopen = res; c.ws.onerror = rej; });
    return c;
  }
  send(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      setTimeout(() => this.pending.has(id) && (this.pending.delete(id), reject(new Error(method + " timed out"))), 30000);
    });
  }
}

let cdp;
async function ev(expr) {
  try {
    const r = await cdp.send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
    return r.exceptionDetails ? undefined : r.result.value;
  } catch {
    return undefined; // page navigating
  }
}
async function waitFor(expr, ms, label) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await ev(expr)) return true;
    await sleep(1000);
  }
  throw new Error(`Timed out after ${ms / 1000}s waiting for: ${label}`);
}
const click = (sel) => ev(`(() => { const b = document.querySelector(${JSON.stringify(sel)}); if (!b || b.disabled) return false; b.click(); return true; })()`);
const text = (sel) => ev(`(document.querySelector(${JSON.stringify(sel)})?.innerText || "").trim()`);
let n = 0;
async function shot(name) {
  try {
    const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
    const f = `${String(++n).padStart(2, "0")}-${name}.png`;
    writeFileSync(join(OUT, f), Buffer.from(data, "base64"));
    log("screenshot", f);
  } catch (e) {
    log("screenshot failed:", e.message);
  }
}
const visible = (sel) => `(() => { const e = document.querySelector(${JSON.stringify(sel)}); return !!e && !e.classList.contains("hidden") && e.innerText.trim().length > 0; })()`;

async function main() {
  const t = await pageTarget();
  log("devtools target:", t.url);
  cdp = await Cdp.connect(t.webSocketDebuggerUrl);
  await cdp.send("Page.enable");

  // 1. Welcome
  await waitFor(`(() => { const w = document.querySelector("#wizard"); return !!w && !w.classList.contains("hidden"); })()`, 60000, "setup wizard");
  await shot("welcome");
  await click('section[data-page="welcome"] [data-go="install"]');

  // 2. Install everything
  await waitFor(`document.querySelectorAll("#install-rows .row").length > 0`, 60000, "install rows");
  await sleep(1500);
  log("install rows before:\n" + (await text("#install-rows")));
  await shot("install-before");
  if (await click("#install-all")) log("clicked Install everything");
  else log("Install everything was disabled (already installed?)");
  let last = "";
  const end = Date.now() + 30 * 60000;
  for (;;) {
    await sleep(5000);
    const rows = (await text("#install-rows")) || "";
    const summary = rows.replace(/\s+/g, " ");
    if (summary !== last) { log("install:", summary); last = summary; }
    if (await ev(`!document.querySelector("#install-next").disabled`)) break;
    if ((await ev(visible("#install-err"))) && (await ev(`!document.querySelector("#install-all").disabled`))) {
      await shot("install-FAILED");
      log("INSTALL ERROR:", await text("#install-err"));
      log("details log:\n" + (await text("#log")));
      throw new Error("Install step failed");
    }
    if (Date.now() > end) { await shot("install-TIMEOUT"); log("details log:\n" + (await text("#log"))); throw new Error("Install step timed out"); }
  }
  log("install rows after:\n" + (await text("#install-rows")));
  const note = await text("#git-note");
  if (note) log("git note:", note);
  await shot("install-done");
  await click("#install-next");

  // 3. Your files
  await waitFor(`(document.querySelector("#data-path")?.innerText || "").trim().length > 0`, 30000, "data folder");
  log("data folder:", await text("#data-path"));
  await click("#files-use");
  await waitFor(`!document.querySelector("#files-next").disabled`, 60000, "files Continue enabled");
  if (await ev(visible("#files-err"))) log("files error:", await text("#files-err"));
  await shot("files");
  await click("#files-next");

  // 4. AI assistant: no CLI is signed in on a CI machine, so skip like a user could.
  await waitFor(`!(document.querySelector("#cli-list")?.innerText || "").includes("Looking")`, 90000, "AI CLI scan");
  log("AI CLIs:\n" + (await text("#cli-list")));
  await shot("ai-assistant");
  await click("#ai-skip");

  // 5. Health check (career-ops' own doctor.mjs)
  await waitFor(`!(document.querySelector("#health")?.innerText || "Checking").includes("Checking")`, 240000, "health check");
  log("health:\n" + (await text("#health")));
  if (await ev(visible("#health-err"))) log("health error:", await text("#health-err"));
  await shot("health");
  if (!(await click("#health-open"))) throw new Error("'Open career-ops' is disabled");
  log("clicked Open career-ops");

  // 6. career-ops' own web UI, served from 127.0.0.1 inside the window
  const end2 = Date.now() + 5 * 60000;
  for (;;) {
    await sleep(2000);
    const href = await ev("location.href");
    if (href && href.startsWith("http://127.0.0.1")) {
      await sleep(4000);
      log("career-ops web UI:", href, "title:", await ev("document.title"));
      await shot("career-ops");
      break;
    }
    if (await ev(visible("#boot-err"))) {
      await shot("boot-FAILED");
      log("BOOT ERROR:", await text("#boot-err"));
      log("details log:\n" + (await text("#log")));
      throw new Error("career-ops failed to start");
    }
    if (Date.now() > end2) { await shot("boot-TIMEOUT"); throw new Error("career-ops did not open within 5 minutes"); }
  }
  log("PASS: full setup completed in", Math.round((Date.now() - t0) / 1000), "s");
}

main().then(() => process.exit(0), (e) => { log("FAIL:", e.message); process.exit(1); });
