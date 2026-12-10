import Link from "@/components/LocaleLink";

export const meta = {"title": "Unter Windows installieren · career-ops desk docs", "description": "career-ops desk unter Windows 10 oder 11 installieren, ohne Administratorrechte."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Loslegen</p>
    <h1>Unter Windows installieren</h1>
    <p className="lede">Ein 3.3 MB großer Installer für 64-Bit-Windows 10 und 11. Er installiert nur für dein Benutzerkonto, daher ist kein Administratorpasswort nötig.</p>
    <div className="callout note">
      <p><strong>Windows-Status:</strong>{" Der Installer wird automatisch auf den Windows-Maschinen von GitHub gebaut und getestet: Installation, Start und sauberes Beenden. Ein vollständiger manueller Test von Einrichtung, Anmeldung und PDFs auf einem echten PC steht noch aus. Wenn etwas schiefgeht, "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">eröffne bitte ein Issue</a>{"."}</p>
    </div>
    <h2 id="install">Installieren<a className="anchor" href="#install" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <ol className="step-list">
      <li><strong>Lade</strong>{" "}<code>career-ops-desk-windows-x64-setup.exe</code>{" von der "}<Link href="/download/">Download-Seite</Link>{" herunter."}</li>
      <li><strong>Führe sie aus.</strong>{" Wenn SmartScreen „Windows protected your PC“ meldet, klicke auf "}<strong>More info</strong>{" und dann auf "}<strong>Run anyway</strong>{". Das erscheint, weil der Installer noch nicht codesigniert ist."}</li>
      <li><strong>Schließe den Installer ab.</strong>{" Er installiert in deinen Benutzerordner und legt einen Startmenü-Eintrag an."}</li>
      <li><strong>Öffne career-ops desk</strong>{" über das Startmenü und folge dem "}<Link href="/docs/setup-wizard/">Einrichtungsassistenten</Link>{"."}</li>
    </ol>
    <h2 id="webview2">WebView2<a className="anchor" href="#webview2" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Die App zeichnet ihr Fenster mit Microsoft Edge WebView2, das bereits Teil von Windows 11 und der meisten aktuellen Windows-10-PCs ist. Fehlt es, lädt der Installer es automatisch von Microsoft herunter.</p>
    <h2 id="git-on-windows">git unter Windows<a className="anchor" href="#git-on-windows" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Ist git nicht installiert, öffnet der Installationsschritt "}<a href="https://git-scm.com/download/win" rel="noopener">git-scm.com</a>{". Installiere git mit den Standardoptionen und klicke dann in der App auf "}<strong>Check again</strong>{"."}</p>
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
          <td><code>%LOCALAPPDATA%\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Node.js und career-ops</td>
          <td><code>%APPDATA%\app.careerdesk.desktop\</code></td>
        </tr>
        <tr>
          <td>Deine Dateien (Standard)</td>
          <td><code>Documents\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Protokolle</td>
          <td><code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Deinstallieren<a className="anchor" href="#uninstall" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Nutze "}<strong>Settings → Apps → Installed apps → career-ops desk → Uninstall</strong>{". Um auch das heruntergeladene Node.js und career-ops zu entfernen, lösche "}<code>%APPDATA%\app.careerdesk.desktop</code>. Dein Dateiordner bleibt unangetastet.</p>
    </>
  );
}
