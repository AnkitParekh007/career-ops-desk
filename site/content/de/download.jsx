import Link from "@/components/LocaleLink";

export const meta = {"title": "career-ops desk für macOS und Windows herunterladen", "description": "career-ops desk herunterladen: ein DMG für Macs mit Apple Silicon und Intel sowie ein 3.3 MB großer Installer pro Benutzer für Windows 10 und 11."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Download</p>
        <h1 className="split"><span className="split-line"><span>Hol dir die App.</span></span><span className="split-line"><span><em>Spar dir die Einrichtung.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>Kostenlos und Open Source. Der Installer ist klein, und die App lädt alles Weitere, was sie braucht, bei der Einrichtung herunter.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap">
        <div className="dl-grid" data-stagger="">
          <article className="dl-card" data-os-card="mac">
            <span className="badge-me">Dein System</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.4-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
              </svg>
              <h2>macOS</h2>
            </div>
            <ul>
              <li>macOS 12 Monterey oder neuer</li>
              <li>Builds für Apple Silicon (M-Serie) und Intel</li>
              <li>DMG zum Ziehen in den Programme-Ordner</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-apple-silicon.dmg">Apple Silicon (M1+)</a>{" "}<a className="btn btn-ghost" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-intel.dmg">Intel-Mac</a>{" "}<Link className="btn btn-ghost" href="/docs/install-macos/">Installationsanleitung</Link></div>
          </article>
          <article className="dl-card" data-os-card="windows">
            <span className="badge-me">Dein System</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 5.1 10.4 4v7.1H3zm0 13.8 7.4 1.1v-7H3zM11.3 3.9 21 2.5v8.6h-9.7zm0 16.2 9.7 1.4v-8.6h-9.7z" />
              </svg>
              <h2>Windows</h2>
            </div>
            <ul>
              <li>Windows 10 oder 11, 64-Bit</li>
              <li>3.3 MB großer Installer, installiert nur für dich, keine Administratorrechte nötig</li>
              <li>Lädt die WebView2-Runtime von Microsoft nach, falls sie fehlt</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-windows-x64-setup.exe">Für Windows herunterladen</a>{" "}<Link className="btn btn-ghost" href="/docs/install-windows/">Installationsanleitung</Link></div>
          </article>
        </div>
        <div className="callout" data-reveal="">
          <div>
            <p><strong>Frühe Vorschau.</strong>{" Die Installer sind noch nicht codesigniert, daher zeigen macOS und Windows beim ersten Öffnen der App eine Warnung. Die Installationsanleitungen zeigen, wie du sie umgehst."}</p>
            <p>{"Du weißt nicht, welchen Mac du hast? Öffne das Apple-Menü → "}<strong>About This Mac</strong>{": „Chip: Apple M…“ bedeutet Apple Silicon. Jede Datei und ihre SHA-256-Prüfsumme findest du auf der "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">Release-Seite</a>{", oder du kannst die App "}<Link href="/docs/build-from-source/">selbst bauen</Link>.</p>
          </div>
        </div>
        <div className="section-head" style={{"marginTop":"96px"}}>
          <p className="eyebrow" data-reveal="">Nach der Installation</p>
          <h2 className="split"><span className="split-line"><span>Was die Einrichtung herunterlädt</span></span></h2>
        </div>
        <div className="prose" data-reveal="">
          <table>
            <thead>
              <tr>
                <th>Komponente</th>
                <th>Größe</th>
                <th>Woher sie kommt</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Node.js v26.15.0</td>
                <td>~222 MB</td>
                <td>nodejs.org, geprüft gegen eine in die App eingebaute SHA-256</td>
              </tr>
              <tr>
                <td>career-ops v1.41.0 + Pakete</td>
                <td>~800 MB</td>
                <td>GitHub (git clone bei einem festgelegten Tag) und npm</td>
              </tr>
              <tr>
                <td>Chromium für PDFs</td>
                <td>~586 MB</td>
                <td>Playwright, oder übersprungen, wenn du deinen eigenen Chrome, Edge oder Brave nutzt</td>
              </tr>
              <tr>
                <td>git</td>
                <td>variiert</td>
                <td>Nur falls es fehlt: Apples Command Line Tools unter macOS, git-scm.com unter Windows</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    </>
  );
}
