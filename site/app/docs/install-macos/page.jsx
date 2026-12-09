import Link from "next/link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"Install on macOS · career-ops desk docs","description":"Install career-ops desk on a Mac and open it the first time, even though it isn't signed yet.","path":"/docs/install-macos/","docs":true});

export default function Page() {
  return (
    <>
    <p className="eyebrow">Get started</p>
    <h1>Install on macOS</h1>
    <p className="lede">Works on macOS 12 Monterey and later, on Apple silicon and Intel Macs.</p>
    <h2 id="install">Install<a className="anchor" href="#install" aria-label="Link to this section">#</a></h2>
    <ol className="step-list">
      <li><strong>Download the DMG</strong>{" for your Mac from the "}<Link href="/download/">download page</Link>{". Apple silicon Macs (M1 and later) use "}<code>career-ops-desk-macos-apple-silicon.dmg</code>{"; Intel Macs use "}<code>career-ops-desk-macos-intel.dmg</code>.</li>
      <li><strong>Open the DMG</strong>{" and drag "}<strong>career-ops desk</strong>{" into "}<strong>Applications</strong>.</li>
      <li><strong>Open it from Applications.</strong>{" The first time, see the next section."}</li>
    </ol>
    <h2 id="opening-an-unsigned-app">Opening an unsigned app<a className="anchor" href="#opening-an-unsigned-app" aria-label="Link to this section">#</a></h2>
    <p>The app isn't signed with an Apple Developer certificate yet, so macOS blocks it on first launch with a message that it "cannot be opened" or "could not verify" it.</p>
    <ol className="step-list">
      <li>Try to open the app once, and close the warning.</li>
      <li>{"Open "}<strong>{"System Settings → Privacy & Security"}</strong>.</li>
      <li>{"Scroll down to the message about career-ops desk and click "}<strong>Open Anyway</strong>, then confirm.</li>
    </ol>
    <p>{"You only need to do this once. On older macOS versions you can also Control-click the app and choose "}<strong>Open</strong>.</p>
    <div className="callout">
      <p>{"Only do this for a copy you downloaded from this project's "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases" rel="noopener">GitHub Releases</a>{" or built yourself."}</p>
    </div>
    <h2 id="git-on-macos">git on macOS<a className="anchor" href="#git-on-macos" aria-label="Link to this section">#</a></h2>
    <p>{"career-ops is downloaded with git. If git isn't installed, the Install step offers to install Apple's "}<strong>Command Line Tools</strong>{", which include it. A system window opens; click "}<strong>Install</strong>{" and wait a few minutes, then click "}<strong>Check again</strong>.</p>
    <p>{"The app never runs the placeholder "}<code>/usr/bin/git</code>{" before the tools are installed, so the system pop-up only appears when you ask for it."}</p>
    <h2 id="where-things-go">Where things go<a className="anchor" href="#where-things-go" aria-label="Link to this section">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>What</th>
          <th>Location</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>The app</td>
          <td><code>/Applications/career-ops desk.app</code></td>
        </tr>
        <tr>
          <td>Node.js and career-ops</td>
          <td><code>~/Library/Application Support/app.careerdesk.desktop/</code></td>
        </tr>
        <tr>
          <td>Your files (default)</td>
          <td><code>~/Documents/career-ops desk/</code></td>
        </tr>
        <tr>
          <td>Logs</td>
          <td><code>~/Library/Logs/app.careerdesk.desktop/</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Uninstall<a className="anchor" href="#uninstall" aria-label="Link to this section">#</a></h2>
    <p>{"Quit the app, then drag it from Applications to the Trash. To remove the downloaded Node.js and career-ops, delete "}<code>~/Library/Application Support/app.careerdesk.desktop</code>. Keep your files folder unless you want to delete your data too.</p>
    </>
  );
}
