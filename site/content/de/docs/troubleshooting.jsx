import Link from "@/components/LocaleLink";

export const meta = {"title": "Fehlerbehebung · career-ops desk docs", "description": "Lösungen für häufige Probleme mit career-ops desk: fehlgeschlagene Installation, Server startet nicht, Anmeldung und PDFs."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Nutzung</p>
    <h1>Fehlerbehebung</h1>
    <p className="lede">Die meisten Probleme zeigen sich im Protokoll. Fang dort an und such dann unten dein Symptom.</p>
    <h2 id="find-the-logs">Protokolle finden<a className="anchor" href="#find-the-logs" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <ul>
      <li><strong>In der App:</strong>{" Help → Show Logs Folder (macOS) oder App-Menü → Show Logs Folder (Windows)."}</li>
      <li><strong>In der Einrichtung:</strong>{" öffne "}<strong>Details</strong>{" unter einem beliebigen Schritt, um das Live-Protokoll zu sehen."}</li>
      <li><strong>Auf der Festplatte:</strong>{" "}<code>engine.log</code>{" in "}<code>~/Library/Logs/app.careerdesk.desktop/</code>{" (macOS) oder "}<code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code>{" (Windows)."}</li>
    </ul>
    <h2 id="install-step">Installationsschritt<a className="anchor" href="#install-step" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <h3 id="node-js-download-fails-or-checksum-mismatch">Node.js-Download schlägt fehl oder „checksum mismatch“<a className="anchor" href="#node-js-download-fails-or-checksum-mismatch" aria-label="Link zu diesem Abschnitt">#</a></h3>
    <p>{"Der Download wurde unterbrochen oder unterwegs verändert. Klicke noch einmal auf "}<strong>Install everything</strong>{". Wenn du hinter einem Firmen-Proxy sitzt, probiere ein anderes Netzwerk."}</p>
    <h3 id="git-isn-t-found-after-installing-it">git wird nach der Installation nicht gefunden<a className="anchor" href="#git-isn-t-found-after-installing-it" aria-label="Link zu diesem Abschnitt">#</a></h3>
    <p>{"Klicke auf "}<strong>Check again</strong>{". Wird es unter Windows weiterhin nicht gefunden, beende die App und öffne sie neu, damit sie den neuen "}<code>PATH</code>{" übernimmt."}</p>
    <h3 id="career-ops-install-fails-during-npm">{"Die career-ops-Installation schlägt bei "}<code>npm</code>{" fehl"}<a className="anchor" href="#career-ops-install-fails-during-npm" aria-label="Link zu diesem Abschnitt">#</a></h3>
    <p>{"Meist ein Netzwerkaussetzer. Klicke noch einmal auf "}<strong>Install everything</strong>{": Abgeschlossene Schritte werden übersprungen. Prüfe, dass etwa 1.6 GB frei sind."}</p>
    <h3 id="chromium-download-is-slow-or-fails">Der Chromium-Download ist langsam oder schlägt fehl<a className="anchor" href="#chromium-download-is-slow-or-fails" aria-label="Link zu diesem Abschnitt">#</a></h3>
    <p>{"Nutze stattdessen deinen eigenen Browser (siehe "}<Link href="/docs/pdfs/">{"PDFs & Browser"}</Link>).</p>
    <h2 id="opening-career-ops">career-ops öffnen<a className="anchor" href="#opening-career-ops" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <h3 id="the-web-server-exited-before-it-was-ready">„The web server exited before it was ready“<a className="anchor" href="#the-web-server-exited-before-it-was-ready" aria-label="Link zu diesem Abschnitt">#</a></h3>
    <p>{"Öffne die Protokolle und sieh dir die letzten Zeilen an. Häufige Ursachen sind eine unvollständige Installation (führe "}<strong>Install everything</strong>{" noch einmal aus) oder fehlender Speicherplatz."}</p>
    <h3 id="the-web-server-did-not-become-ready-within-2-minutes">„The web server did not become ready within 2 minutes“<a className="anchor" href="#the-web-server-did-not-become-ready-within-2-minutes" aria-label="Link zu diesem Abschnitt">#</a></h3>
    <p>{"Der erste Start nach einer Installation kann auf älteren Rechnern langsam sein. Klicke noch einmal auf "}<strong>Open career-ops</strong>{". Passiert es weiterhin, hänge das Protokoll an ein Issue an."}</p>
    <h3 id="the-window-is-blank">Das Fenster ist leer<a className="anchor" href="#the-window-is-blank" aria-label="Link zu diesem Abschnitt">#</a></h3>
    <p>{"Drücke "}<kbd>⌘</kbd>{" "}<kbd>R</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>R</kbd>{" zum Neuladen. Stelle unter Windows sicher, dass WebView2 installiert ist (siehe "}<Link href="/docs/install-windows/">Installation unter Windows</Link>).</p>
    <h2 id="sign-in">Anmeldung<a className="anchor" href="#sign-in" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <h3 id="not-signed-in-even-though-i-signed-in">„Not signed in“, obwohl ich angemeldet bin<a className="anchor" href="#not-signed-in-even-though-i-signed-in" aria-label="Link zu diesem Abschnitt">#</a></h3>
    <p>{"Klicke auf "}<strong>Check again</strong>{". Manche CLIs speichern Zugangsdaten erst, wenn ihr Login-Befehl beendet ist. Wenn du dich über den Browser angemeldet hast, achte darauf, dass das Terminalfeld "}<strong>Finished</strong>{" anzeigt."}</p>
    <h3 id="my-cli-isn-t-listed-as-installed">Meine CLI wird nicht als installiert angezeigt<a className="anchor" href="#my-cli-isn-t-listed-as-installed" aria-label="Link zu diesem Abschnitt">#</a></h3>
    <p>{"Die App durchsucht dieselben Ordner wie career-ops. Wenn du die CLI an einem ungewöhnlichen Ort installiert hast, installiere sie mit ihrem offiziellen Installer neu und klicke dann auf "}<strong>Check again</strong>.</p>
    <h2 id="start-fresh">Neu anfangen<a className="anchor" href="#start-fresh" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Beende die App und lösche ihren App-Datenordner (<code>~/Library/Application Support/app.careerdesk.desktop</code>{" oder "}<code>%APPDATA%\app.careerdesk.desktop</code>). Beim nächsten Mal läuft die Einrichtung erneut. Dein Dateiordner bleibt unangetastet.</p>
    <h2 id="still-stuck">Immer noch Probleme?<a className="anchor" href="#still-stuck" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p><a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">Eröffne ein Issue</a>{" mit deinem Betriebssystem, deinen Klicks und den letzten 30 Zeilen von "}<code>engine.log</code>. Entferne vorher alles Persönliche.</p>
    </>
  );
}
