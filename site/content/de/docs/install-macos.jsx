import Link from "@/components/LocaleLink";

export const meta = {"title": "Unter macOS installieren · career-ops desk docs", "description": "career-ops desk auf einem Mac installieren und beim ersten Mal öffnen, auch wenn es noch nicht signiert ist."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Loslegen</p>
    <h1>Unter macOS installieren</h1>
    <p className="lede">Läuft ab macOS 12 Monterey, auf Macs mit Apple Silicon und Intel.</p>
    <h2 id="install">Installieren<a className="anchor" href="#install" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <ol className="step-list">
      <li><strong>Lade das DMG</strong>{" für deinen Mac von der "}<Link href="/download/">Download-Seite</Link>{" herunter. Macs mit Apple Silicon (M1 und neuer) nutzen "}<code>career-ops-desk-macos-apple-silicon.dmg</code>{"; Intel-Macs nutzen "}<code>career-ops-desk-macos-intel.dmg</code>.</li>
      <li><strong>Öffne das DMG</strong>{" und ziehe "}<strong>career-ops desk</strong>{" in "}<strong>Applications</strong>{" (Programme)."}</li>
      <li><strong>Öffne die App aus dem Programme-Ordner.</strong>{" Beim ersten Mal siehe den nächsten Abschnitt."}</li>
    </ol>
    <h2 id="opening-an-unsigned-app">Eine unsignierte App öffnen<a className="anchor" href="#opening-an-unsigned-app" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Die App ist noch nicht mit einem Apple-Developer-Zertifikat signiert, daher blockiert macOS sie beim ersten Start mit einer Meldung, dass sie „nicht geöffnet werden kann“ oder nicht „überprüft werden konnte“.</p>
    <ol className="step-list">
      <li>Versuche einmal, die App zu öffnen, und schließe die Warnung.</li>
      <li>{"Öffne "}<strong>{"System Settings → Privacy & Security"}</strong>{" (Systemeinstellungen → Datenschutz & Sicherheit)."}</li>
      <li>{"Scrolle zur Meldung über career-ops desk, klicke auf "}<strong>Open Anyway</strong>{" und bestätige."}</li>
    </ol>
    <p>{"Das musst du nur einmal tun. Bei älteren macOS-Versionen kannst du die App auch mit gedrückter Control-Taste anklicken und "}<strong>Open</strong>{" (Öffnen) wählen."}</p>
    <div className="callout">
      <p>{"Tu das nur für eine Kopie, die du von den "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases" rel="noopener">GitHub Releases</a>{" dieses Projekts heruntergeladen oder selbst gebaut hast."}</p>
    </div>
    <h2 id="git-on-macos">git unter macOS<a className="anchor" href="#git-on-macos" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"career-ops wird mit git heruntergeladen. Ist git nicht installiert, bietet der Installationsschritt an, die "}<strong>Command Line Tools</strong>{" von Apple zu installieren, die es enthalten. Ein Systemfenster öffnet sich; klicke auf "}<strong>Install</strong>{", warte ein paar Minuten und klicke dann auf "}<strong>Check again</strong>{"."}</p>
    <p>{"Die App führt den Platzhalter "}<code>/usr/bin/git</code>{" nie aus, bevor die Tools installiert sind, daher erscheint das System-Pop-up nur, wenn du es anforderst."}</p>
    <h2 id="where-things-go">Wo was landet<a className="anchor" href="#where-things-go" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Was</th>
          <th>Ort</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Die App</td>
          <td><code>/Applications/career-ops desk.app</code></td>
        </tr>
        <tr>
          <td>Node.js und career-ops</td>
          <td><code>~/Library/Application Support/app.careerdesk.desktop/</code></td>
        </tr>
        <tr>
          <td>Deine Dateien (Standard)</td>
          <td><code>~/Documents/career-ops desk/</code></td>
        </tr>
        <tr>
          <td>Protokolle</td>
          <td><code>~/Library/Logs/app.careerdesk.desktop/</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Deinstallieren<a className="anchor" href="#uninstall" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Beende die App und ziehe sie dann aus dem Programme-Ordner in den Papierkorb. Um das heruntergeladene Node.js und career-ops zu entfernen, lösche "}<code>~/Library/Application Support/app.careerdesk.desktop</code>. Behalte deinen Dateiordner, es sei denn, du willst auch deine Daten löschen.</p>
    </>
  );
}
