import Pre from "@/components/Pre";

export const meta = {"title": "Aus dem Quellcode bauen · career-ops desk docs", "description": "career-ops desk selbst bauen, in der Entwicklung ausführen und signierte Installer mit GitHub Actions erzeugen."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Unter der Haube</p>
    <h1>Aus dem Quellcode bauen</h1>
    <p className="lede">Du brauchst Rust (stable) und Node 22.13 oder neuer. Der erste Build dauert ein paar Minuten, während Rust die Abhängigkeiten kompiliert.</p>
    <h2 id="get-the-code">Den Code holen<a className="anchor" href="#get-the-code" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"git clone {{repo}}.git"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"cd career-ops-desk/app"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"npm install"}</code></Pre>
    <h2 id="run-in-development">In der Entwicklung ausführen<a className="anchor" href="#run-in-development" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"npx tauri dev"}</code></Pre>
    <p>Zwei optionale Überschreibungen helfen bei der Entwicklung:</p>
    <ul>
      <li><code>CAREER_DESK_ENGINE_DIR</code>: einen vorhandenen career-ops-Checkout statt dem der App nutzen.</li>
      <li><code>CAREER_DESK_NODE</code>: ein bestimmtes Node-Binary nutzen.</li>
    </ul>
    <h2 id="build-an-installer">Einen Installer bauen<a className="anchor" href="#build-an-installer" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <h3 id="macos">macOS<a className="anchor" href="#macos" aria-label="Link zu diesem Abschnitt">#</a></h3>
    <Pre><code><span className="ps">{"$ "}</span>{"CI=true npx tauri build --bundles dmg"}</code></Pre>
    <p><code>CI=true</code>{" überspringt den Finder-Gestaltungsschritt, der sonst auf eine Automation-Berechtigungsabfrage wartet. Das DMG wird nach "}<code>app/src-tauri/target/release/bundle/dmg/</code>{" geschrieben."}</p>
    <h3 id="windows">Windows<a className="anchor" href="#windows" aria-label="Link zu diesem Abschnitt">#</a></h3>
    <Pre><code><span className="ps">{"> "}</span>{"npx tauri build --bundles nsis"}</code></Pre>
    <p>{"Du brauchst die Visual Studio C++ Build Tools. Der Installer wird nach "}<code>app\src-tauri\target\release\bundle\nsis\</code>{" geschrieben."}</p>
    <h2 id="build-with-github-actions">Mit GitHub Actions bauen<a className="anchor" href="#build-with-github-actions" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Der Workflow "}<code>desktop-build</code>{" baut die macOS-DMGs (Apple Silicon und Intel) und den Windows-Installer auf den Maschinen von GitHub. Danach installiert er den Windows-Build unbeaufsichtigt, startet ihn und prüft, dass nach dem Beenden nichts mehr läuft."}</p>
    <ol className="step-list">
      <li>Forke das Repository.</li>
      <li>{"Öffne "}<strong>Actions → desktop-build → Run workflow</strong>{" und wähle "}<code>all</code>{", "}<code>windows</code>{" oder "}<code>macos</code>{"."}</li>
      <li>{"Lade die Installer unter "}<strong>Artifacts</strong>{" des abgeschlossenen Laufs herunter."}</li>
    </ol>
    <p>{"Das Pushen eines Tags, der mit "}<code>desk-v</code>{" beginnt, startet denselben Workflow."}</p>
    <h2 id="signing">Signierung<a className="anchor" href="#signing" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Füge diese Repository-Secrets hinzu, und derselbe Workflow erzeugt signierte Installer. Ohne sie baut er unsignierte.</p>
    <table>
      <thead>
        <tr>
          <th>Plattform</th>
          <th>Secrets</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>macOS</td>
          <td><code>APPLE_CERTIFICATE</code>{", "}<code>APPLE_CERTIFICATE_PASSWORD</code>{", "}<code>APPLE_SIGNING_IDENTITY</code>{" und für die Notarisierung "}<code>APPLE_ID</code>{", "}<code>APPLE_PASSWORD</code>{", "}<code>APPLE_TEAM_ID</code></td>
        </tr>
        <tr>
          <td>Windows</td>
          <td><code>WINDOWS_CERTIFICATE</code>{" (base64 .pfx), "}<code>WINDOWS_CERTIFICATE_PASSWORD</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="project-layout">Projektstruktur<a className="anchor" href="#project-layout" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <Pre><code>{"app/ui/index.html          "}<span className="cm">{"# setup wizard (vanilla JS)"}</span></code>{"\n"}<code>{"app/ui/vendor/xterm/       "}<span className="cm">{"# xterm.js, bundled for offline use"}</span></code>{"\n"}<code>{"app/src-tauri/src/         "}<span className="cm">{"# lib · provision · engine · pty · proc · settings"}</span></code>{"\n"}<code>{".github/workflows/         "}<span className="cm">{"# installers + this website"}</span></code>{"\n"}<code>{"site/                      "}<span className="cm">{"# this website (zero-dependency build)"}</span></code></Pre>
    </>
  );
}
