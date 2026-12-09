import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"Security & privacy model · career-ops desk docs","description":"How career-ops desk limits what web content can do, handles credentials, and verifies downloads.","path":"/docs/security/","docs":true});

export default function Page() {
  return (
    <>
    <p className="eyebrow">Under the hood</p>
    <h1>{"Security & privacy model"}</h1>
    <p className="lede">The app runs a local web server and shows web content, so it draws a hard line between its own setup page and everything else.</p>
    <h2 id="only-the-setup-page-can-call-rust">Only the setup page can call Rust<a className="anchor" href="#only-the-setup-page-can-call-rust" aria-label="Link to this section">#</a></h2>
    <p>{"Tauri's IPC permissions apply only to the bundled "}<code>index.html</code>{", and are limited to "}<code>core</code>{", "}<code>dialog:allow-open</code>{" and "}<code>opener:default</code>{". career-ops' page, served from "}<code>127.0.0.1</code>{", gets "}<strong>no</strong>{" access to the app's commands."}</p>
    <h2 id="navigation-guard">Navigation guard<a className="anchor" href="#navigation-guard" aria-label="Link to this section">#</a></h2>
    <p>{"The window may show only the app's own pages and the loopback server. Any other link, including "}<code>target="_blank"</code>{" and "}<code>window.open</code>, opens in your default browser instead.</p>
    <h2 id="local-only">Local only<a className="anchor" href="#local-only" aria-label="Link to this section">#</a></h2>
    <p>{"The server binds to "}<code>127.0.0.1</code>{" on a random free port. Nothing listens on your network, and nothing is hosted."}</p>
    <h2 id="credentials">Credentials<a className="anchor" href="#credentials" aria-label="Link to this section">#</a></h2>
    <ul>
      <li>Sign-in is your CLI's own flow, in a real terminal. The app doesn't read, store or forward what you type.</li>
      <li>Signed-in checks use only the exit code and parsed result. Their output is never logged.</li>
      <li>The app never asks for passwords, API keys or tokens.</li>
    </ul>
    <h2 id="verified-pinned-downloads">Verified, pinned downloads<a className="anchor" href="#verified-pinned-downloads" aria-label="Link to this section">#</a></h2>
    <ul>
      <li>Node.js archives are checked against SHA-256 values built into the app before they're unpacked.</li>
      <li>career-ops is cloned at a fixed release tag, not a moving branch.</li>
    </ul>
    <h2 id="builds">Builds<a className="anchor" href="#builds" aria-label="Link to this section">#</a></h2>
    <p>Installers are built from this public repository by GitHub Actions, so anyone can read the workflow. Code signing (Apple notarisation and Windows Authenticode) is already wired in and will switch on once certificates are added.</p>
    <h2 id="reporting-a-problem">Reporting a problem<a className="anchor" href="#reporting-a-problem" aria-label="Link to this section">#</a></h2>
    <p>{"Found a security issue? Please use GitHub's "}<a href="https://github.com/AnkitParekh007/career-ops-desk/security/advisories/new" rel="noopener">private vulnerability report</a>{" rather than a public issue."}</p>
    </>
  );
}
