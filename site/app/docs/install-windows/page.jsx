import Link from "next/link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"Install on Windows · career-ops desk docs","description":"Install career-ops desk on Windows 10 or 11, with no admin rights needed.","path":"/docs/install-windows/","docs":true});

export default function Page() {
  return (
    <>
    <p className="eyebrow">Get started</p>
    <h1>Install on Windows</h1>
    <p className="lede">A 3.3 MB installer for 64-bit Windows 10 and 11. It installs just for your user account, so no administrator password is needed.</p>
    <div className="callout note">
      <p><strong>Windows status:</strong>{" the installer is built and tested automatically on GitHub's Windows machines: install, launch and clean exit. A full hands-on test of setup, sign-in and PDFs on a real PC is still to come. If something goes wrong, please "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">open an issue</a>.</p>
    </div>
    <h2 id="install">Install<a className="anchor" href="#install" aria-label="Link to this section">#</a></h2>
    <ol className="step-list">
      <li><strong>Download</strong>{" "}<code>career-ops-desk-windows-x64-setup.exe</code>{" from the "}<Link href="/download/">download page</Link>.</li>
      <li><strong>Run it.</strong>{" If SmartScreen says \"Windows protected your PC\", click "}<strong>More info</strong>{", then "}<strong>Run anyway</strong>. This appears because the installer isn't code-signed yet.</li>
      <li><strong>Finish the installer.</strong>{" It installs into your user folder and adds a Start menu entry."}</li>
      <li><strong>Open career-ops desk</strong>{" from the Start menu and follow the "}<Link href="/docs/setup-wizard/">setup wizard</Link>.</li>
    </ol>
    <h2 id="webview2">WebView2<a className="anchor" href="#webview2" aria-label="Link to this section">#</a></h2>
    <p>The app draws its window with Microsoft Edge WebView2, which is already part of Windows 11 and most up-to-date Windows 10 PCs. If it's missing, the installer downloads it from Microsoft automatically.</p>
    <h2 id="git-on-windows">git on Windows<a className="anchor" href="#git-on-windows" aria-label="Link to this section">#</a></h2>
    <p>{"If git isn't installed, the Install step opens "}<a href="https://git-scm.com/download/win" rel="noopener">git-scm.com</a>{". Install git with the default options, then click "}<strong>Check again</strong>{" in the app."}</p>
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
          <td><code>%LOCALAPPDATA%\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Node.js and career-ops</td>
          <td><code>%APPDATA%\app.careerdesk.desktop\</code></td>
        </tr>
        <tr>
          <td>Your files (default)</td>
          <td><code>Documents\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Logs</td>
          <td><code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Uninstall<a className="anchor" href="#uninstall" aria-label="Link to this section">#</a></h2>
    <p>{"Use "}<strong>Settings → Apps → Installed apps → career-ops desk → Uninstall</strong>{". To remove the downloaded Node.js and career-ops as well, delete "}<code>%APPDATA%\app.careerdesk.desktop</code>. Your files folder is left alone.</p>
    </>
  );
}
