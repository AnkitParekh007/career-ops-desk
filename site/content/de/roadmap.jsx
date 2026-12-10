
export const meta = {"title": "Roadmap & Changelog · career-ops desk", "description": "Was gebaut ist, was als Nächstes kommt und was sich in career-ops desk geändert hat."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">{"Roadmap & Changelog"}</p>
        <h1 className="split"><span className="split-line"><span>Offen entwickelt,</span></span><span className="split-line"><span><em>Meilenstein für Meilenstein.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>{"Hier siehst du, wo das Projekt heute steht und was als Nächstes kommt. Das ausführliche Protokoll und die Testnachweise findest du im "}<a href="https://github.com/AnkitParekh007/career-ops-desk/blob/main/docs/status/LEAN-CHECKPOINT.md" rel="noopener">Checkpoint auf GitHub</a>.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap" style={{"maxWidth":"860px"}}>
        <div className="timeline" data-stagger="">
          <article className="tl-item next">
            <span className="tl-tag">Als Nächstes · M3</span>
            <h3>Updates direkt in der App</h3>
            <p>{"career-ops-Updates mit einem Klick über das eigene "}<code>update-system.mjs</code> von career-ops, plus eine Update-Prüfung für die App selbst.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">In Arbeit</span>
            <h3>Windows, durchgängig</h3>
            <p>Der Windows-Installer wird auf den Servern von GitHub gebaut und besteht einen automatisierten Test aus Installation, Start und Aufräumen. Als Nächstes folgt ein vollständiger manueller Durchlauf von Einrichtung, Anmeldung und PDFs auf einem echten Windows-PC.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">Wartet</span>
            <h3>Signierte Installer</h3>
            <p>Das Signieren ist bereits in den Build eingebunden. Es braucht Signaturzertifikate von Apple und Windows, damit macOS und Windows beim ersten Start nicht mehr warnen.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">Wartet</span>
            <h3>Ein Zuhause und ein Name</h3>
            <p>{"Den career-ops-Maintainern vorgeschlagen in "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>: Soll das in career-ops leben, als Plugin oder als eigenes Projekt? Die Erlaubnis, den Namen zu verwenden, wurde angefragt.</p>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Veröffentlicht · 0.1.0</span>
            <h3>Erstes Preview-Release</h3>
            <ul>
              <li>{"Installer für macOS (Apple Silicon und Intel) und Windows auf "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">GitHub Releases</a>, mit SHA-256-Prüfsummen</li>
              <li>{"Gebaut und veröffentlicht per CI aus einem "}<code>desk-v*</code>{"-Tag"}</li>
              <li>Vorerst unsigniert: Die Installationsanleitungen zeigen, wie du die App beim ersten Mal öffnest</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Erledigt · M2</span>
            <h3>Anmeldung, PDFs, Aufräumen, Installer</h3>
            <ul>
              <li>Integriertes Terminal für die Anmeldung bei KI-CLIs (xterm.js + PTY, ConPTY unter Windows)</li>
              <li>„Signed in / Not signed in“ für Claude Code und Codex</li>
              <li>Eigenen Chrome, Edge oder Brave für PDFs nutzen, statt Chromium herunterzuladen</li>
              <li>Windows Job Object, damit ein Absturz nie den Server weiterlaufen lässt</li>
              <li>DMG- und NSIS-Installer aus einem GitHub-Actions-Workflow, mit optionaler Signierung</li>
              <li>Umbenannt in career-ops desk, mit den orangen Design-Tokens von career-ops</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Erledigt · M1</span>
            <h3>Der Einrichtungsassistent</h3>
            <ul>
              <li>Node.js-Download mit SHA-256-Prüfung, git-Erkennung, career-ops-Klon bei einem festgelegten Tag</li>
              <li>Datenordner wählen, mit der eigenen Ordnerstruktur und Markierung von career-ops</li>
              <li>{"Die von career-ops unterstützten KI-CLIs erkennen und deine Wahl mit "}<code>remember-cli.mjs</code> speichern</li>
              <li>{"Gesundheitscheck über "}<code>doctor.mjs --json</code></li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Erledigt · M0</span>
            <h3>Ein Spike, der bewiesen hat, dass es funktioniert</h3>
            <p>{"Ein Tauri-Fenster startet den eigenen Webserver von career-ops auf einem freien lokalen Port, zeigt ihn an und fährt ihn sauber herunter, auch nach einem "}<code>kill -9</code>.</p>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
