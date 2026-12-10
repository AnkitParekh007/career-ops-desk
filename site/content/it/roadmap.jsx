
export const meta = {"title": "Roadmap e changelog · career-ops desk", "description": "Cosa è stato costruito, cosa viene dopo e cosa è cambiato in career-ops desk."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">{"Roadmap e changelog"}</p>
        <h1 className="split"><span className="split-line"><span>Costruito allo scoperto,</span></span><span className="split-line"><span><em>una tappa alla volta.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>{"Ecco a che punto è il progetto oggi e cosa arriva dopo. Per il registro dettagliato e le prove dei test, consulta il "}<a href="https://github.com/AnkitParekh007/career-ops-desk/blob/main/docs/status/LEAN-CHECKPOINT.md" rel="noopener">checkpoint su GitHub</a>.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap" style={{"maxWidth":"860px"}}>
        <div className="timeline" data-stagger="">
          <article className="tl-item next">
            <span className="tl-tag">Prossimo · M3</span>
            <h3>Aggiornamenti dall'interno dell'app</h3>
            <p>{"Aggiornamenti di career-ops con un clic tramite "}<code>update-system.mjs</code>, più un controllo degli aggiornamenti per l'app stessa.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">In corso</span>
            <h3>Windows, fino in fondo</h3>
            <p>L'installer per Windows viene compilato sui server di GitHub e supera un test automatico di installazione, avvio e pulizia. Il prossimo passo è una prova completa a mano di configurazione, accesso e PDF su un vero PC Windows.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">In attesa</span>
            <h3>Installer firmati</h3>
            <p>La firma è già integrata nella build. Servono i certificati di firma di Apple e Windows, così che macOS e Windows smettano di mostrare avvisi al primo avvio.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">In attesa</span>
            <h3>Una casa e un nome</h3>
            <p>{"Proposto ai maintainer di career-ops nella "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>: dovrebbe vivere dentro career-ops, come plugin o come progetto a sé? È stata richiesta l'autorizzazione a usare il nome.</p>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Rilasciato · 0.1.0</span>
            <h3>Prima versione di anteprima</h3>
            <ul>
              <li>{"Installer per macOS (Apple silicon e Intel) e Windows su "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">GitHub Releases</a>, con checksum SHA-256</li>
              <li>{"Compilato e pubblicato dalla CI a partire da un tag "}<code>desk-v*</code></li>
              <li>Per ora non firmato: le guide all'installazione mostrano come aprirlo la prima volta</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Fatto · M2</span>
            <h3>Accesso, PDF, pulizia, installer</h3>
            <ul>
              <li>Terminale integrato per l'accesso alle CLI di IA (xterm.js + PTY, ConPTY su Windows)</li>
              <li>"Signed in / Not signed in" per Claude Code e Codex</li>
              <li>Usa il tuo Chrome, Edge o Brave per i PDF invece di scaricare Chromium</li>
              <li>Windows Job Object, così un crash non lascia mai il server in esecuzione</li>
              <li>Installer DMG e NSIS da un unico workflow di GitHub Actions, con firma facoltativa</li>
              <li>Rinominato career-ops desk, con i design token arancioni di career-ops</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Fatto · M1</span>
            <h3>La procedura guidata di configurazione</h3>
            <ul>
              <li>Download di Node.js con verifica SHA-256, rilevamento di git, clone di career-ops a un tag fissato</li>
              <li>Scelta della cartella dei dati, con la struttura di cartelle e il marcatore di career-ops</li>
              <li>{"Rilevamento delle CLI di IA supportate da career-ops e salvataggio della tua scelta con "}<code>remember-cli.mjs</code></li>
              <li>{"Controllo di integrità tramite "}<code>doctor.mjs --json</code></li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Fatto · M0</span>
            <h3>Uno spike che ha dimostrato che funziona</h3>
            <p>{"Una finestra Tauri avvia il web server di career-ops su una porta locale libera, lo mostra e lo chiude in modo pulito, anche dopo un "}<code>kill -9</code>.</p>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
