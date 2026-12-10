
export const meta = {"title": "Chi siamo · career-ops desk", "description": "Perché esiste career-ops desk, come si rapporta a career-ops e le regole che segue."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Chi siamo</p>
        <h1 className="split"><span className="split-line"><span>Una scrivania per uno strumento</span></span><span className="split-line"><span><em>che merita più persone.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <p className="lede">career-ops è uno degli strumenti per la ricerca del lavoro più curati in circolazione. È local-first, tiene una persona nel ciclo ed è gratuito. Ma per usarlo bisogna sentirsi a proprio agio in un terminale, e la maggior parte di chi cerca lavoro non lo è.</p>
        <p>career-ops desk esiste per colmare questo divario. È una piccola app nativa che installa career-ops, lo tiene in esecuzione e si fa da parte. Tutto quello che fai davvero, come cercare, valutare, personalizzare e tenere traccia, avviene nell'interfaccia di career-ops.</p>
        <h2>Il rapporto con career-ops</h2>
        <p>{"career-ops desk è un "}<strong>progetto indipendente della community</strong>. Non è un prodotto ufficiale di career-ops e non è approvato dai suoi maintainer. Non fa fork né patch di career-ops: scarica una versione rilasciata e la esegue così com'è.</p>
        <p>{"Un'app desktop è qualcosa che il maintainer di career-ops ha definito una "}<em>direzione concreta</em>, ed esiste una RFC aperta su un'interfaccia stabile per realizzarla (<a href="https://github.com/career-ops-hq/career-ops/issues/1029" rel="noopener">#1029</a>{"). Questa app è stata proposta nella "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>, chiedendo dove dovrebbe vivere.</p>
        <h2>Le regole che segue</h2>
        <ol className="step-list">
          <li><strong>Non modificare mai career-ops.</strong>{" Nessuna patch e nessun nuovo formato di dati. Rispetta il "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">contratto dei livelli User/System</a> di career-ops.</li>
          <li><strong>Usare gli interruttori di career-ops</strong>{", come "}<code>CAREER_OPS_ROOT</code>{", "}<code>CAREER_OPS_BROWSER_AUTODETECT</code>{", "}<code>remember-cli.mjs</code>{" e "}<code>doctor.mjs --json</code>.</li>
          <li><strong>Restare in locale.</strong>{" Niente è ospitato online e il server ascolta solo su "}<code>127.0.0.1</code>.</li>
          <li><strong>Non lasciare tracce.</strong>{" Ogni processo avviato dall'app si ferma quando si ferma l'app."}</li>
          <li><strong>Assomigliare a career-ops.</strong>{" Stessi design token, stesso arancione e nessun altro colore d'accento."}</li>
        </ol>
        <h2>{"Nome e marchio"}</h2>
        <p>{"Il nome \"career-ops\" e la sua identità visiva appartengono al maintainer di career-ops, secondo la sua "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/TRADEMARK.md" rel="noopener">politica sul marchio</a>. È stata richiesta l'autorizzazione scritta a usare "career-ops desk" e l'arancione. Se non verrà concessa, l'app verrà rinominata e ricolorata.</p>
        <h2>Crediti</h2>
        <ul>
          <li><a href="https://github.com/career-ops-hq/career-ops" rel="noopener">career-ops</a>{" di Santiago Fernández de Valderrama e dei suoi contributori (MIT)"}</li>
          <li><a href="https://tauri.app" rel="noopener">Tauri</a>{", "}<a href="https://xtermjs.org" rel="noopener">xterm.js</a>{" e "}<a href="https://github.com/wez/wezterm/tree/main/pty" rel="noopener">portable-pty</a></li>
          <li>Creato da Ankit Parekh con l'aiuto di Claude Code. Licenza MIT.</li>
        </ul>
        <p><a className="btn btn-brand" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">Vedi il codice sorgente su GitHub</a></p>
      </div>
    </section>
    </>
  );
}
