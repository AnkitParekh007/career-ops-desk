
export const meta = {"title": "Sicherheits- und Datenschutzmodell · career-ops desk docs", "description": "Wie career-ops desk einschränkt, was Webinhalte dürfen, wie es mit Zugangsdaten umgeht und Downloads verifiziert."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Unter der Haube</p>
    <h1>{"Sicherheits- und Datenschutzmodell"}</h1>
    <p className="lede">Die App betreibt einen lokalen Webserver und zeigt Webinhalte an, daher zieht sie eine harte Grenze zwischen ihrer eigenen Einrichtungsseite und allem anderen.</p>
    <h2 id="only-the-setup-page-can-call-rust">Nur die Einrichtungsseite kann Rust aufrufen<a className="anchor" href="#only-the-setup-page-can-call-rust" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Die IPC-Berechtigungen von Tauri gelten nur für die mitgelieferte "}<code>index.html</code>{" und sind auf "}<code>core</code>{", "}<code>dialog:allow-open</code>{" und "}<code>opener:default</code>{" beschränkt. Die Seite von career-ops, ausgeliefert von "}<code>127.0.0.1</code>{", erhält "}<strong>keinen</strong>{" Zugriff auf die Befehle der App."}</p>
    <h2 id="navigation-guard">Navigationsschutz<a className="anchor" href="#navigation-guard" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Das Fenster darf nur die eigenen Seiten der App und den Loopback-Server anzeigen. Jeder andere Link, auch "}<code>target="_blank"</code>{" und "}<code>window.open</code>{", öffnet sich stattdessen in deinem Standardbrowser."}</p>
    <h2 id="local-only">Nur lokal<a className="anchor" href="#local-only" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Der Server bindet sich an "}<code>127.0.0.1</code>{" auf einem zufälligen freien Port. In deinem Netzwerk lauscht nichts, und nichts wird gehostet."}</p>
    <h2 id="credentials">Zugangsdaten<a className="anchor" href="#credentials" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <ul>
      <li>Die Anmeldung läuft über den eigenen Ablauf deiner CLI, in einem echten Terminal. Die App liest, speichert oder leitet nicht weiter, was du eingibst.</li>
      <li>Prüfungen auf Angemeldetsein nutzen nur den Exit-Code und das geparste Ergebnis. Ihre Ausgabe wird nie protokolliert.</li>
      <li>Die App fragt nie nach Passwörtern, API-Schlüsseln oder Tokens.</li>
    </ul>
    <h2 id="verified-pinned-downloads">Verifizierte, festgelegte Downloads<a className="anchor" href="#verified-pinned-downloads" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <ul>
      <li>Node.js-Archive werden vor dem Entpacken gegen in die App eingebaute SHA-256-Werte geprüft.</li>
      <li>career-ops wird bei einem festen Release-Tag geklont, nicht bei einem beweglichen Branch.</li>
    </ul>
    <h2 id="builds">Builds<a className="anchor" href="#builds" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Installer werden von GitHub Actions aus diesem öffentlichen Repository gebaut, sodass jeder den Workflow lesen kann. Code-Signierung (Apple-Notarisierung und Windows Authenticode) ist bereits eingebunden und wird aktiv, sobald Zertifikate hinzugefügt werden.</p>
    <h2 id="reporting-a-problem">Ein Problem melden<a className="anchor" href="#reporting-a-problem" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Sicherheitslücke gefunden? Nutze bitte die "}<a href="https://github.com/AnkitParekh007/career-ops-desk/security/advisories/new" rel="noopener">private Schwachstellenmeldung</a>{" von GitHub statt eines öffentlichen Issues."}</p>
    </>
  );
}
