
export const meta = {"title": "Datenschutz · career-ops desk", "description": "Was career-ops desk und diese Website mit deinen Daten tun und was nicht."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Datenschutz</p>
        <h1 className="split"><span className="split-line"><span>Kurz, denn</span></span><span className="split-line"><span><em>es gibt wenig zu sagen.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <h2>Die App</h2>
        <ul>
          <li><strong>Keine Konten, keine Analyse-Tools, keine Telemetrie.</strong>{" Die App hat keine eigenen Server."}</li>
          <li><strong>Deine Dateien bleiben in dem Ordner, den du wählst</strong>, auf deinem Computer.</li>
          <li>
            <strong>Netzwerknutzung</strong>
{" beschränkt sich auf die Einrichtung und auf das, was career-ops selbst tut: "}            <ul>
              <li>bei der Einrichtung: Node.js herunterladen (nodejs.org), career-ops klonen (GitHub), Pakete installieren (npm) und optional Chromium (Playwrights CDN);</li>
              <li>während der Nutzung: alles, was career-ops tut, etwa Stellenanzeigen abrufen, und alles, was deine KI-CLI an ihren Anbieter sendet.</li>
            </ul>
          </li>
          <li><strong>Zugangsdaten.</strong>{" Die KI-Anmeldung läuft über den eigenen Ablauf deiner CLI. Die App liest, speichert oder protokolliert deine Zugangsdaten nie. Um „Signed in“ anzuzeigen, prüft sie nur, ob der Statusbefehl der CLI erfolgreich ist."}</li>
          <li><strong>Protokolle</strong>{" bleiben auf deinem Computer (Help → Show Logs Folder)."}</li>
        </ul>
        <h2>Diese Website</h2>
        <ul>
          <li>{"Sie wird auf GitHub Pages gehostet, daher verarbeitet GitHub deinen Besuch gemäß "}<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">der eigenen Datenschutzerklärung</a>.</li>
          <li>Schriften und alle Skripte werden von dieser Website ausgeliefert. Von Google oder anderen Dritten wird nichts geladen.</li>
          <li>Es gibt keine Cookies, keine Analyse-Tools und keine Tracker. Deine Wahl zwischen hellem und dunklem Design wird nur im lokalen Speicher deines Browsers abgelegt.</li>
        </ul>
      </div>
    </section>
    </>
  );
}
