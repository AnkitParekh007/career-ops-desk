import Link from "@/components/LocaleLink";

export const meta = {"title": "FAQ · career-ops desk docs", "description": "Antworten auf häufige Fragen zu career-ops desk."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Nutzung</p>
    <h1>FAQ</h1>
    <p className="lede">{"Kurze Antworten. Wenn deine Frage nicht dabei ist, "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues" rel="noopener">frag auf GitHub nach</a>.</p>
    <h2 id="is-this-official-career-ops">Ist das das offizielle career-ops?<a className="anchor" href="#is-this-official-career-ops" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Nein. Es ist ein unabhängiges Projekt unter MIT-Lizenz, das career-ops unverändert ausführt. Es wurde "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">den career-ops-Maintainern vorgeschlagen</a>.</p>
    <h2 id="does-it-change-how-career-ops-works">Verändert es, wie career-ops funktioniert?<a className="anchor" href="#does-it-change-how-career-ops-works" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Nein. Du bekommst die eigene Weboberfläche von career-ops, mit denselben Funktionen und denselben Dateien. Die App installiert, startet und stoppt es nur.</p>
    <h2 id="which-career-ops-version-does-it-use">Welche career-ops-Version nutzt es?<a className="anchor" href="#which-career-ops-version-does-it-use" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Ein festgelegtes Release, derzeit "}<code>career-ops-v1.41.0</code>. Festlegen bedeutet, dass jede Installation eine Version erhält, die mit der App getestet wurde. Updates in der App sind der nächste Meilenstein.</p>
    <h2 id="can-i-use-my-existing-career-ops-folder">Kann ich meinen vorhandenen career-ops-Ordner nutzen?<a className="anchor" href="#can-i-use-my-existing-career-ops-folder" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Ja. Wähle ihn im Schritt "}<strong>Your files</strong>{" aus. Siehe "}<Link href="/docs/your-files/">Deine Dateien</Link>.</p>
    <h2 id="do-i-need-an-ai-subscription">Brauche ich ein KI-Abo?<a className="anchor" href="#do-i-need-an-ai-subscription" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Für Bewertung und Anpassung brauchst du irgendeine KI-CLI. Viele haben kostenlose Tarife, und career-ops unterstützt auch lokale Modelle. Scannen und der Tracker funktionieren ohne.</p>
    <h2 id="is-my-data-sent-anywhere">Werden meine Daten irgendwohin gesendet?<a className="anchor" href="#is-my-data-sent-anywhere" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Nicht von der App. career-ops ruft Stellenanzeigen ab, und deine KI-CLI spricht mit ihrem Anbieter, genau wie ohne die App. Siehe "}<Link href="/privacy/">Datenschutz</Link>.</p>
    <h2 id="why-the-security-warning-when-i-open-it">Warum erscheint beim Öffnen eine Sicherheitswarnung?<a className="anchor" href="#why-the-security-warning-when-i-open-it" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Die Builds sind noch nicht codesigniert. Folge der Anleitung für "}<Link href="/docs/install-macos/">macOS</Link>{" oder "}<Link href="/docs/install-windows/">Windows</Link>{"."}</p>
    <h2 id="does-it-work-on-linux">Läuft es unter Linux?<a className="anchor" href="#does-it-work-on-linux" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Noch nicht. Tauri unterstützt Linux, es ist also möglich, aber es wurde weder gebaut noch getestet.</p>
    <h2 id="why-is-it-1-6-gb-after-setup">Warum belegt es nach der Einrichtung 1.6 GB?<a className="anchor" href="#why-is-it-1-6-gb-after-setup" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Node.js (~222 MB), career-ops mit seinen Paketen und der gebauten Web-Oberfläche (~800 MB) und Chromium (~586 MB). Wenn du für PDFs deinen eigenen Browser nutzt, sparst du etwa 586 MB.</p>
    <h2 id="how-do-i-uninstall">Wie deinstalliere ich es?<a className="anchor" href="#how-do-i-uninstall" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Siehe den Abschnitt zur Deinstallation für "}<Link href="/docs/install-macos/#uninstall">macOS</Link>{" oder "}<Link href="/docs/install-windows/#uninstall">Windows</Link>.</p>
    </>
  );
}
