
export const meta = {"title": "Über das Projekt · career-ops desk", "description": "Warum es career-ops desk gibt, wie es zu career-ops steht und welche Regeln es befolgt."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Über das Projekt</p>
        <h1 className="split"><span className="split-line"><span>Ein Schreibtisch für ein Tool,</span></span><span className="split-line"><span><em>das mehr Menschen verdient.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <p className="lede">career-ops ist eines der durchdachtesten Tools für die Jobsuche. Es arbeitet lokal, hält den Menschen im Prozess und ist kostenlos. Aber um es zu nutzen, musst du dich im Terminal wohlfühlen, und das tun die meisten Jobsuchenden nicht.</p>
        <p>career-ops desk schließt diese Lücke. Es ist eine kleine native App, die career-ops installiert, am Laufen hält und dir dann aus dem Weg geht. Alles, was du tatsächlich tust, etwa Scannen, Bewerten, Anpassen und Verfolgen, passiert in der eigenen Oberfläche von career-ops.</p>
        <h2>Wie es zu career-ops steht</h2>
        <p>{"career-ops desk ist ein "}<strong>unabhängiges Community-Projekt</strong>. Es ist kein offizielles career-ops-Produkt und wird von dessen Maintainern nicht unterstützt. Es forkt oder patcht career-ops nicht. Es lädt eine veröffentlichte Version herunter und führt sie unverändert aus.</p>
        <p>{"Eine Desktop-App hat der career-ops-Maintainer als "}<em>echte Richtung</em>{" bezeichnet, und es gibt einen offenen RFC zu einer stabilen Schnittstelle dafür ("}<a href="https://github.com/career-ops-hq/career-ops/issues/1029" rel="noopener">#1029</a>{"). Diese App wurde in "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>{" vorgeschlagen, mit der Frage, wo sie angesiedelt werden soll."}</p>
        <h2>Die Regeln, die es befolgt</h2>
        <ol className="step-list">
          <li><strong>career-ops nie verändern.</strong>{" Keine Patches und keine neuen Datenformate. Es respektiert den "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">User/System-Schicht-Vertrag</a>{" von career-ops."}</li>
          <li><strong>Die eigenen Schalter von career-ops nutzen</strong>{", etwa "}<code>CAREER_OPS_ROOT</code>{", "}<code>CAREER_OPS_BROWSER_AUTODETECT</code>{", "}<code>remember-cli.mjs</code>{" und "}<code>doctor.mjs --json</code>.</li>
          <li><strong>Lokal bleiben.</strong>{" Nichts wird gehostet, und der Server lauscht nur auf "}<code>127.0.0.1</code>.</li>
          <li><strong>Nichts zurücklassen.</strong>{" Jeder Prozess, den die App startet, endet, wenn sie endet."}</li>
          <li><strong>Aussehen wie career-ops.</strong>{" Seine Design-Tokens, sein Orange und keine andere Akzentfarbe."}</li>
        </ol>
        <h2>{"Name & Marke"}</h2>
        <p>{"Der Name „career-ops“ und seine visuelle Identität gehören dem career-ops-Maintainer, gemäß dessen "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/TRADEMARK.md" rel="noopener">Markenrichtlinie</a>{". Die schriftliche Erlaubnis, „career-ops desk“ und das Orange zu verwenden, wurde angefragt. Wird sie nicht erteilt, wird die App umbenannt und umgefärbt."}</p>
        <h2>Danksagungen</h2>
        <ul>
          <li><a href="https://github.com/career-ops-hq/career-ops" rel="noopener">career-ops</a>{" von Santiago Fernández de Valderrama und seinen Mitwirkenden (MIT)"}</li>
          <li><a href="https://tauri.app" rel="noopener">Tauri</a>{", "}<a href="https://xtermjs.org" rel="noopener">xterm.js</a>{" und "}<a href="https://github.com/wez/wezterm/tree/main/pty" rel="noopener">portable-pty</a></li>
          <li>Entwickelt von Ankit Parekh mit Hilfe von Claude Code. Unter MIT-Lizenz.</li>
        </ul>
        <p><a className="btn btn-brand" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">Quellcode auf GitHub ansehen</a></p>
      </div>
    </section>
    </>
  );
}
