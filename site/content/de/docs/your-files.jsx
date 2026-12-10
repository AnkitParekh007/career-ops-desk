
export const meta = {"title": "Deine Dateien · career-ops desk docs", "description": "Wo career-ops desk deinen Lebenslauf, Tracker, Berichte und PDFs ablegt und wie du diesen Ordner verschiebst, sicherst oder wiederverwendest."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Nutzung</p>
    <h1>Deine Dateien</h1>
    <p className="lede">Alles, was dir gehört, liegt in einem Ordner, den du wählst. Die App und Updates von career-ops fassen ihn nie an.</p>
    <h2 id="two-kinds-of-files">Zwei Arten von Dateien<a className="anchor" href="#two-kinds-of-files" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"career-ops trennt "}<strong>deine Daten</strong>{" vom "}<strong>eigenen Code</strong>{" (dem "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">Datenvertrag</a>{"). Die App hält beides auf der Festplatte getrennt:"}</p>
    <table>
      <thead>
        <tr>
          <th>Dein Ordner</th>
          <th>App-Ordner</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>cv.md</code>{", "}<code>config/</code>{", "}<code>data/</code>{", "}<code>reports/</code>{", "}<code>output/</code>{", "}<code>.env</code>{" …"}</td>
          <td>{"Node.js, der career-ops-Checkout und seine Pakete, "}<code>settings.json</code></td>
        </tr>
        <tr>
          <td>Hiervon ein Backup anlegen</td>
          <td>Kann jederzeit gelöscht und neu installiert werden</td>
        </tr>
      </tbody>
    </table>
    <h2 id="how-it-works">So funktioniert es<a className="anchor" href="#how-it-works" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Jeder career-ops-Prozess, den die App startet, erhält "}<code>CAREER_OPS_ROOT</code>{" auf deinen Ordner gesetzt, den Schalter, den career-ops dafür bereitstellt. Die App schreibt außerdem die Markerdatei von career-ops in den Checkout, sodass eine dort gestartete Sitzung der KI-CLI denselben Ordner nutzt."}</p>
    <h2 id="already-using-career-ops">Du nutzt career-ops schon?<a className="anchor" href="#already-using-career-ops" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Klicke im Schritt "}<strong>Your files</strong>{" auf "}<strong>Choose another folder…</strong>{" und wähle den Ordner, den du bereits nutzt. Alles darin erscheint in der App."}</p>
    <div className="callout">
      <p>{"Wähle einen Ordner "}<em>außerhalb</em>{" der eigenen career-ops-Kopie der App. Die App lehnt diesen Ort ab, damit Updates deine Daten nie überschreiben können."}</p>
    </div>
    <h2 id="back-up-sync">{"Sichern & synchronisieren"}<a className="anchor" href="#back-up-sync" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Es ist ein normaler Ordner, daher funktionieren Time Machine, Dateiversionsverlauf, iCloud Drive, OneDrive oder git. Wenn du ihn zwischen Rechnern synchronisierst, führe career-ops nicht gleichzeitig auf zwei Rechnern aus.</p>
    <h2 id="the-env-file">{"Die Datei "}<code>.env</code><a className="anchor" href="#the-env-file" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Die App schreibt nur die eigenen Einstellungen von career-ops in die "}<code>.env</code>{" deines Ordners:"}</p>
    <ul>
      <li><code>CAREER_OPS_CLI</code>{": dein gewählter KI-Assistent (geschrieben von "}<code>remember-cli.mjs</code>{")."}</li>
      <li><code>CAREER_OPS_BROWSER_AUTODETECT=1</code>: nur, wenn du für PDFs deinen eigenen Browser gewählt hast.</li>
    </ul>
    </>
  );
}
