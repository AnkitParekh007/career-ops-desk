import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "Schnellstart · career-ops desk docs", "description": "career-ops desk installieren, die Einrichtung durchklicken und career-ops in etwa zehn Minuten öffnen."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Loslegen</p>
    <h1>Schnellstart</h1>
    <p className="lede">Vom frischen Download bis zum laufenden career-ops in etwa zehn Minuten. Das meiste davon ist Downloadzeit.</p>
    <h2 id="before-you-begin">Bevor du anfängst<a className="anchor" href="#before-you-begin" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <ul>
      <li><strong>Ein Mac</strong>{" mit macOS 12 oder neuer, oder "}<strong>ein Windows-PC</strong>{" mit Windows 10 oder 11 (64-Bit)."}</li>
      <li><strong>Etwa 1.6 GB freier Speicherplatz</strong>{" (etwa 1 GB, wenn du für PDFs deinen eigenen Chrome oder Edge nutzt)."}</li>
      <li><strong>Eine KI-CLI</strong>{" wie "}<a href="https://claude.ai/code" rel="noopener">Claude Code</a>, Codex oder Gemini CLI. Du kannst auch später eine hinzufügen: Das Scannen von Jobbörsen und der Tracker funktionieren ohne.</li>
    </ul>
    <h2 id="five-steps">Fünf Schritte<a className="anchor" href="#five-steps" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <ol className="step-list">
      <li><strong>Lade die App herunter und installiere sie.</strong>{" Hol sie dir von der "}<Link href="/download/">Download-Seite</Link>{" und folge dann der Anleitung für "}<Link href="/docs/install-macos/">macOS</Link>{" oder "}<Link href="/docs/install-windows/">Windows</Link>{"."}</li>
      <li><strong>Klicke auf „Install everything“.</strong>{" Die App lädt Node.js, career-ops und einen PDF-Browser in ihren eigenen Ordner herunter. Sonst ändert sich auf deinem Computer nichts."}</li>
      <li><strong>Wähle einen Ordner für deine Dateien.</strong>{" Hier landen dein Lebenslauf, Tracker, Berichte und PDFs. Standard ist "}<code>Documents/career-ops desk</code>{"."}</li>
      <li><strong>Wähle deinen KI-Assistenten</strong>{" und melde dich bei Bedarf an, alles in der App."}</li>
      <li><strong>Starte den Gesundheitscheck und öffne dann career-ops.</strong>{" Füge deinen Lebenslauf ein oder zieh ihn hinein, und schon geht es los."}</li>
    </ol>
    <img src={`${BASE}/assets/img/setup-install.jpg`} alt="Der Installationsschritt, bei dem jeder Eintrag als Ready markiert ist" loading="lazy" width="1400" height="841" />
    <h2 id="after-setup">Nach der Einrichtung<a className="anchor" href="#after-setup" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Beim nächsten Öffnen der App geht es direkt zu career-ops. Um später etwas zu ändern, öffne "}<strong>{"Setup & Health…"}</strong>{":"}</p>
    <table>
      <thead>
        <tr>
          <th>Aktion</th>
          <th>macOS</th>
          <th>Windows</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{"Setup & Health"}</td>
          <td><kbd>⌘</kbd>{" "}<kbd>,</kbd>{" oder Menü career-ops desk"}</td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{" oder das App-Menü"}</td>
        </tr>
        <tr>
          <td>career-ops neu laden</td>
          <td><kbd>⌘</kbd>{" "}<kbd>R</kbd></td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>R</kbd></td>
        </tr>
        <tr>
          <td>Protokolle anzeigen</td>
          <td>Help → Show Logs Folder</td>
          <td>App menu → Show Logs Folder</td>
        </tr>
      </tbody>
    </table>
    <div className="callout note">
      <p>{"Neu bei career-ops selbst? Die eigene "}<a href="https://career-ops.org/docs" rel="noopener">Dokumentation</a>{" erklärt Modi, Portale, Bewertung und den Tracker. Alles dort funktioniert in der App genauso."}</p>
    </div>
    </>
  );
}
