import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "Der Einrichtungsassistent · career-ops desk docs", "description": "Jeder Schritt des Einrichtungsassistenten von career-ops desk: was er tut, was er herunterlädt und was er verändert."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Loslegen</p>
    <h1>Der Einrichtungsassistent</h1>
    <p className="lede">Fünf Schritte. Jeder lädt entweder eine festgelegte, verifizierte Datei herunter oder führt einen der eigenen Befehle von career-ops aus, sodass du genau siehst, was passiert.</p>
    <h2 id="1-welcome">1. Willkommen<a className="anchor" href="#1-welcome" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Eine kurze Einführung. Nichts wird heruntergeladen, bis du im nächsten Schritt auf "}<strong>Install everything</strong>{" klickst."}</p>
    <h2 id="2-install">2. Installation<a className="anchor" href="#2-install" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Komponente</th>
          <th>Was passiert</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Node.js</td>
          <td>Lädt Node v26.15.0 von nodejs.org in den eigenen Ordner der App herunter und prüft es gegen eine in die App eingebaute SHA-256. Dein System-Node, falls vorhanden, wird nie verwendet oder verändert.</td>
        </tr>
        <tr>
          <td>git</td>
          <td>Erkennt git. Fehlt es, öffnet sich der Installer der Command Line Tools von Apple (macOS) oder git-scm.com (Windows).</td>
        </tr>
        <tr>
          <td>career-ops</td>
          <td>{"Führt "}<code>git clone --branch career-ops-v1.41.0</code>{", dann "}<code>npm install</code>{", "}<code>npm --prefix web ci</code>{" und "}<code>npm --prefix web run build</code>{" aus."}</td>
        </tr>
        <tr>
          <td>PDF-Browser</td>
          <td>{"Führt "}<code>playwright install chromium</code>{" mit Fortschrittsbalken aus oder bietet "}<strong>Use Google Chrome</strong>{" an (oder Edge, Brave, Chromium), falls einer installiert ist. Siehe "}<Link href="/docs/pdfs/">{"PDFs & Browser"}</Link>.</td>
        </tr>
      </tbody>
    </table>
    <p>{"Öffne "}<strong>Details</strong>{" unter der Liste, um das Live-Protokoll zu verfolgen."}</p>
    <h2 id="3-your-files">3. Deine Dateien<a className="anchor" href="#3-your-files" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Wähle, wo career-ops deine Daten ablegt. Die App legt dort die Standardordner von career-ops an und schreibt die eigene Markierung "}<code>.career-ops-data</code>{" von career-ops, damit Sitzungen der KI-CLI denselben Ordner nutzen. Mehr dazu unter "}<Link href="/docs/your-files/">Deine Dateien</Link>.</p>
    <h2 id="4-ai-assistant">4. KI-Assistent<a className="anchor" href="#4-ai-assistant" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Listet die von career-ops unterstützten KI-CLIs mit ihren Versionen auf und markiert, welche gerade verwendet wird. Claude Code und Codex zeigen außerdem "}<strong>Signed in</strong>{" oder "}<strong>Not signed in</strong>{" an. Wähle eine aus und melde dich bei Bedarf gleich dort an. Siehe "}<Link href="/docs/ai-assistants/">{"KI-Assistenten & Anmeldung"}</Link>.</p>
    <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Der Schritt KI-Assistent mit Claude Code in Verwendung und angemeldet" loading="lazy" width="1400" height="841" />
    <h2 id="5-health-check">5. Gesundheitscheck<a className="anchor" href="#5-health-check" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Führt das eigene "}<code>node doctor.mjs --json</code>{" von career-ops aus und zeigt das Ergebnis als Checkliste. Einträge mit "}<strong>To do</strong>{", etwa das Hinzufügen deines Lebenslaufs, sind Dinge, bei denen dir career-ops hilft, sobald es geöffnet ist. Klicke auf "}<strong>Open career-ops</strong>{", wenn du bereit bist."}</p>
    <h2 id="coming-back-later">Später wiederkommen<a className="anchor" href="#coming-back-later" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Öffne jederzeit "}<strong>{"Setup & Health…"}</strong>{" ("}<kbd>⌘</kbd>{" "}<kbd>,</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{"), um erneut zu prüfen, deinen Ordner zu ändern oder den KI-Assistenten zu wechseln. "}<strong>Back to career-ops</strong>{" bringt dich dorthin zurück, wo du warst."}</p>
    </>
  );
}
