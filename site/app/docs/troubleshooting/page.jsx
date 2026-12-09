import Link from "next/link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"Troubleshooting · career-ops desk docs","description":"Fixes for common career-ops desk problems: install failures, the server not starting, sign-in and PDFs.","path":"/docs/troubleshooting/","docs":true});

export default function Page() {
  return (
    <>
    <p className="eyebrow">Using it</p>
    <h1>Troubleshooting</h1>
    <p className="lede">Most problems show up in the log. Start there, then find your symptom below.</p>
    <h2 id="find-the-logs">Find the logs<a className="anchor" href="#find-the-logs" aria-label="Link to this section">#</a></h2>
    <ul>
      <li><strong>In the app:</strong>{" Help → Show Logs Folder (macOS) or the app menu → Show Logs Folder (Windows)."}</li>
      <li><strong>In setup:</strong>{" open "}<strong>Details</strong>{" under any step to see the live log."}</li>
      <li><strong>On disk:</strong>{" "}<code>engine.log</code>{" in "}<code>~/Library/Logs/app.careerdesk.desktop/</code>{" (macOS) or "}<code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code>{" (Windows)."}</li>
    </ul>
    <h2 id="install-step">Install step<a className="anchor" href="#install-step" aria-label="Link to this section">#</a></h2>
    <h3 id="node-js-download-fails-or-checksum-mismatch">Node.js download fails or "checksum mismatch"<a className="anchor" href="#node-js-download-fails-or-checksum-mismatch" aria-label="Link to this section">#</a></h3>
    <p>{"The download was interrupted or altered on the way. Click "}<strong>Install everything</strong>{" again. If you're behind a corporate proxy, try another network."}</p>
    <h3 id="git-isn-t-found-after-installing-it">git isn't found after installing it<a className="anchor" href="#git-isn-t-found-after-installing-it" aria-label="Link to this section">#</a></h3>
    <p>{"Click "}<strong>Check again</strong>{". On Windows, if it still isn't found, quit and reopen the app so it picks up the new "}<code>PATH</code>.</p>
    <h3 id="career-ops-install-fails-during-npm">{"career-ops install fails during "}<code>npm</code><a className="anchor" href="#career-ops-install-fails-during-npm" aria-label="Link to this section">#</a></h3>
    <p>{"Usually a network hiccup. Click "}<strong>Install everything</strong>{" again: finished steps are skipped. Check that you have about 1.6 GB free."}</p>
    <h3 id="chromium-download-is-slow-or-fails">Chromium download is slow or fails<a className="anchor" href="#chromium-download-is-slow-or-fails" aria-label="Link to this section">#</a></h3>
    <p>{"Use your own browser instead (see "}<Link href="/docs/pdfs/">{"PDFs & browsers"}</Link>).</p>
    <h2 id="opening-career-ops">Opening career-ops<a className="anchor" href="#opening-career-ops" aria-label="Link to this section">#</a></h2>
    <h3 id="the-web-server-exited-before-it-was-ready">"The web server exited before it was ready"<a className="anchor" href="#the-web-server-exited-before-it-was-ready" aria-label="Link to this section">#</a></h3>
    <p>{"Open the logs and look at the last lines. Common causes are an incomplete install (run "}<strong>Install everything</strong>{" again) or missing disk space."}</p>
    <h3 id="the-web-server-did-not-become-ready-within-2-minutes">"The web server did not become ready within 2 minutes"<a className="anchor" href="#the-web-server-did-not-become-ready-within-2-minutes" aria-label="Link to this section">#</a></h3>
    <p>{"The first start after an install can be slow on older machines. Click "}<strong>Open career-ops</strong>{" again. If it keeps happening, attach the log to an issue."}</p>
    <h3 id="the-window-is-blank">The window is blank<a className="anchor" href="#the-window-is-blank" aria-label="Link to this section">#</a></h3>
    <p>{"Press "}<kbd>⌘</kbd>{" "}<kbd>R</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>R</kbd>{" to reload. On Windows, make sure WebView2 is installed (see "}<Link href="/docs/install-windows/">Install on Windows</Link>).</p>
    <h2 id="sign-in">Sign-in<a className="anchor" href="#sign-in" aria-label="Link to this section">#</a></h2>
    <h3 id="not-signed-in-even-though-i-signed-in">"Not signed in" even though I signed in<a className="anchor" href="#not-signed-in-even-though-i-signed-in" aria-label="Link to this section">#</a></h3>
    <p>{"Click "}<strong>Check again</strong>{". Some CLIs save credentials only when their login command exits. If you signed in through your browser, make sure the terminal panel shows "}<strong>Finished</strong>.</p>
    <h3 id="my-cli-isn-t-listed-as-installed">My CLI isn't listed as installed<a className="anchor" href="#my-cli-isn-t-listed-as-installed" aria-label="Link to this section">#</a></h3>
    <p>{"The app searches the same folders career-ops does. If you installed the CLI somewhere unusual, reinstall it with its official installer, then click "}<strong>Check again</strong>.</p>
    <h2 id="start-fresh">Start fresh<a className="anchor" href="#start-fresh" aria-label="Link to this section">#</a></h2>
    <p>Quit the app and delete its app-data folder (<code>~/Library/Application Support/app.careerdesk.desktop</code>{" or "}<code>%APPDATA%\app.careerdesk.desktop</code>). Setup runs again next time. Your files folder isn't touched.</p>
    <h2 id="still-stuck">Still stuck?<a className="anchor" href="#still-stuck" aria-label="Link to this section">#</a></h2>
    <p><a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">Open an issue</a>{" with your OS, what you clicked, and the last 30 lines of "}<code>engine.log</code>. Remove anything personal first.</p>
    </>
  );
}
