
export const meta = {"title": "Privacy · career-ops desk", "description": "Cosa fanno, e cosa non fanno, career-ops desk e questo sito con i tuoi dati."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Privacy</p>
        <h1 className="split"><span className="split-line"><span>Breve, perché</span></span><span className="split-line"><span><em>c'è poco da dire.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <h2>L'app</h2>
        <ul>
          <li><strong>Nessun account, nessuna analytics, nessuna telemetria.</strong>{" L'app non ha server propri."}</li>
          <li><strong>I tuoi file restano nella cartella che scegli</strong>, sul tuo computer.</li>
          <li>
            <strong>L'uso della rete</strong>
{" è limitato alla configurazione e a ciò che fa career-ops stesso: "}            <ul>
              <li>durante la configurazione: download di Node.js (nodejs.org), clone di career-ops (GitHub), installazione dei pacchetti (npm) e, facoltativamente, di Chromium (CDN di Playwright);</li>
              <li>mentre la usi: tutto ciò che fa career-ops, come scaricare le offerte di lavoro, e tutto ciò che la tua CLI di IA invia al suo provider.</li>
            </ul>
          </li>
          <li><strong>Credenziali.</strong>{" L'accesso all'IA avviene con il flusso della tua CLI. L'app non legge, non memorizza e non registra mai le tue credenziali. Per mostrare \"Signed in\", controlla soltanto se il comando di stato della CLI ha esito positivo."}</li>
          <li><strong>I log</strong>{" restano sul tuo computer (Help → Show Logs Folder)."}</li>
        </ul>
        <h2>Questo sito</h2>
        <ul>
          <li>{"È ospitato su GitHub Pages, quindi GitHub tratta la tua visita secondo "}<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">la propria informativa sulla privacy</a>.</li>
          <li>I font e ogni script sono serviti da questo sito. Nulla viene caricato da Google o da altre terze parti.</li>
          <li>Non ci sono cookie, analytics né tracker. La tua scelta tra tema chiaro e scuro è salvata solo nel local storage del tuo browser.</li>
        </ul>
      </div>
    </section>
    </>
  );
}
