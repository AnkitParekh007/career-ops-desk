import { BASE } from "@/lib/site";

export const meta = {"title": "KI-Assistenten & Anmeldung · career-ops desk docs", "description": "Welche KI-CLIs career-ops desk erkennt, wie der Anmeldestatus funktioniert und wie das integrierte Anmeldeterminal deine Zugangsdaten bei der CLI belässt."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Nutzung</p>
    <h1>{"KI-Assistenten & Anmeldung"}</h1>
    <p className="lede">career-ops nutzt eine KI-CLI, um Jobs zu bewerten, Lebensläufe anzupassen und Antworten zu entwerfen. Die App findet die, die du hast, zeigt, ob du angemeldet bist, und lässt dich dich anmelden, ohne ein Terminal zu öffnen.</p>
    <h2 id="supported-clis">Unterstützte CLIs<a className="anchor" href="#supported-clis" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Die App erkennt die CLIs aus der eigenen Registry von career-ops und durchsucht dieselben Ordner wie die Web-Oberfläche von career-ops. Dazu gehören:</p>
    <p>Claude Code · Codex · Gemini CLI · Kimi Code CLI · OpenCode · Pi · GitHub Copilot CLI · Qwen CLI · Antigravity CLI · Grok Build CLI.</p>
    <p>{"Eine CLI, die nicht installiert ist, zeigt einen Link "}<strong>Get it</strong>{" zu ihrer offiziellen Seite. Installiere sie und klicke dann auf "}<strong>Check again</strong>.</p>
    <h2 id="signed-in-status">Anmeldestatus<a className="anchor" href="#signed-in-status" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>CLI</th>
          <th>Wie die App prüft</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Claude Code</td>
          <td><code>claude auth status</code></td>
        </tr>
        <tr>
          <td>Codex</td>
          <td><code>codex login status</code></td>
        </tr>
        <tr>
          <td>Andere</td>
          <td>Noch kein Badge. Die Anmeldung funktioniert trotzdem über das Terminal unten.</td>
        </tr>
      </tbody>
    </table>
    <p>Verwendet wird nur das Ergebnis (angemeldet oder nicht). Die Ausgabe des Befehls wird nie angezeigt oder protokolliert.</p>
    <h2 id="signing-in">Anmelden<a className="anchor" href="#signing-in" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <ol className="step-list">
      <li>{"Klicke neben der CLI auf "}<strong>Sign in…</strong>{"."}</li>
      <li>{"In der App öffnet sich ein Terminalfeld, das die eigene Anmeldung der CLI ausführt, zum Beispiel "}<code>claude auth login</code>{" oder "}<code>codex login</code>{". Andere CLIs starten normal und zeigen ihre eigene Login-Abfrage."}</li>
      <li>{"Öffnet sich dein Browser, schließe die Anmeldung dort ab und komm zurück. Wenn die CLI beendet ist, zeigt das Feld "}<strong>Finished</strong>{" und die Liste wird aktualisiert."}</li>
    </ol>
    <img src={`${BASE}/assets/img/signin-terminal.jpg`} alt="Das integrierte Anmeldeterminal, das innerhalb der Einrichtungsseite läuft" loading="lazy" width="640" height="382" />
    <div className="callout note">
      <p><strong>Deine Zugangsdaten bleiben bei der CLI.</strong>{" Das Terminal ist ein echtes Pseudo-Terminal (ConPTY unter Windows), direkt mit der CLI verbunden. career-ops desk liest, speichert oder leitet nicht weiter, was du eingibst."}</p>
    </div>
    <h2 id="choosing-one">Eine auswählen<a className="anchor" href="#choosing-one" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Wähle eine CLI aus und klicke auf "}<strong>Use this assistant</strong>{". Die Auswahl wird mit dem eigenen "}<code>{"node remember-cli.mjs <id>"}</code>{" von career-ops gespeichert, also in derselben Einstellung, die career-ops überall nutzt. Du kannst auch "}<strong>Skip for now</strong>{" wählen: Das Scannen von Jobbörsen und der Tracker funktionieren ohne KI."}</p>
    </>
  );
}
