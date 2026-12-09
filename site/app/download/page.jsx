import Link from "next/link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"Download career-ops desk for macOS and Windows","description":"Download career-ops desk: a DMG for Apple silicon and Intel Macs, and a 3.3 MB per-user installer for Windows 10 and 11.","path":"/download/"});

export default function Page() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Download</p>
        <h1 className="split"><span className="split-line"><span>Get the app.</span></span><span className="split-line"><span><em>Skip the setup.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>Free and open source. The installer is small, and the app downloads everything else it needs during setup.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap">
        <div className="dl-grid" data-stagger="">
          <article className="dl-card" data-os-card="mac">
            <span className="badge-me">Your system</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.4-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
              </svg>
              <h2>macOS</h2>
            </div>
            <ul>
              <li>macOS 12 Monterey or later</li>
              <li>Apple silicon (M-series) and Intel builds</li>
              <li>Drag-to-Applications DMG</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-apple-silicon.dmg">Apple silicon (M1+)</a>{" "}<a className="btn btn-ghost" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-intel.dmg">Intel Mac</a>{" "}<Link className="btn btn-ghost" href="/docs/install-macos/">Install guide</Link></div>
          </article>
          <article className="dl-card" data-os-card="windows">
            <span className="badge-me">Your system</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 5.1 10.4 4v7.1H3zm0 13.8 7.4 1.1v-7H3zM11.3 3.9 21 2.5v8.6h-9.7zm0 16.2 9.7 1.4v-8.6h-9.7z" />
              </svg>
              <h2>Windows</h2>
            </div>
            <ul>
              <li>Windows 10 or 11, 64-bit</li>
              <li>3.3 MB installer, installs just for you, no admin rights needed</li>
              <li>Fetches Microsoft's WebView2 runtime if it's missing</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-windows-x64-setup.exe">Download for Windows</a>{" "}<Link className="btn btn-ghost" href="/docs/install-windows/">Install guide</Link></div>
          </article>
        </div>
        <div className="callout" data-reveal="">
          <div>
            <p><strong>Early preview.</strong>{" The installers aren't code-signed yet, so macOS and Windows show a warning the first time you open the app. The install guides show how to get past it."}</p>
            <p>{"Not sure which Mac you have? Open the Apple menu → "}<strong>About This Mac</strong>{": \"Chip: Apple M…\" means Apple silicon. Every file and its SHA-256 checksum is on the "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">release page</a>{", or you can "}<Link href="/docs/build-from-source/">build it yourself</Link>.</p>
          </div>
        </div>
        <div className="section-head" style={{"marginTop":"96px"}}>
          <p className="eyebrow" data-reveal="">After you install</p>
          <h2 className="split"><span className="split-line"><span>What setup downloads</span></span></h2>
        </div>
        <div className="prose" data-reveal="">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Size</th>
                <th>Where it comes from</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Node.js v26.15.0</td>
                <td>~222 MB</td>
                <td>nodejs.org, checked against a SHA-256 built into the app</td>
              </tr>
              <tr>
                <td>career-ops v1.41.0 + packages</td>
                <td>~800 MB</td>
                <td>GitHub (git clone at a pinned tag) and npm</td>
              </tr>
              <tr>
                <td>Chromium for PDFs</td>
                <td>~586 MB</td>
                <td>Playwright, or skipped if you use your own Chrome, Edge or Brave</td>
              </tr>
              <tr>
                <td>git</td>
                <td>varies</td>
                <td>Only if missing: Apple's Command Line Tools on macOS, git-scm.com on Windows</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    </>
  );
}
