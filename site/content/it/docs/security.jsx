
export const meta = {"title": "Modello di sicurezza e privacy · career-ops desk docs", "description": "Come career-ops desk limita ciò che i contenuti web possono fare, gestisce le credenziali e verifica i download."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Sotto il cofano</p>
    <h1>{"Modello di sicurezza e privacy"}</h1>
    <p className="lede">L'app esegue un server web locale e mostra contenuti web, quindi traccia una linea netta tra la propria pagina di configurazione e tutto il resto.</p>
    <h2 id="only-the-setup-page-can-call-rust">Solo la pagina di configurazione può chiamare Rust<a className="anchor" href="#only-the-setup-page-can-call-rust" aria-label="Link a questa sezione">#</a></h2>
    <p>{"I permessi IPC di Tauri si applicano solo all'"}<code>index.html</code>{" incluso nell'app e sono limitati a "}<code>core</code>{", "}<code>dialog:allow-open</code>{" e "}<code>opener:default</code>{". La pagina di career-ops, servita da "}<code>127.0.0.1</code>{", "}<strong>non</strong>{" ha accesso ai comandi dell'app."}</p>
    <h2 id="navigation-guard">Guardia di navigazione<a className="anchor" href="#navigation-guard" aria-label="Link a questa sezione">#</a></h2>
    <p>{"La finestra può mostrare solo le pagine dell'app e il server loopback. Qualsiasi altro link, compresi "}<code>target="_blank"</code>{" e "}<code>window.open</code>{", si apre invece nel tuo browser predefinito."}</p>
    <h2 id="local-only">Solo in locale<a className="anchor" href="#local-only" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Il server si lega a "}<code>127.0.0.1</code>{" su una porta libera casuale. Nulla è in ascolto sulla tua rete e nulla è ospitato online."}</p>
    <h2 id="credentials">Credenziali<a className="anchor" href="#credentials" aria-label="Link a questa sezione">#</a></h2>
    <ul>
      <li>L'accesso avviene con il flusso della tua CLI, in un vero terminale. L'app non legge, non memorizza e non inoltra ciò che digiti.</li>
      <li>I controlli dello stato di accesso usano solo il codice di uscita e il risultato analizzato. Il loro output non viene mai registrato.</li>
      <li>L'app non chiede mai password, chiavi API o token.</li>
    </ul>
    <h2 id="verified-pinned-downloads">Download verificati e fissati<a className="anchor" href="#verified-pinned-downloads" aria-label="Link a questa sezione">#</a></h2>
    <ul>
      <li>Gli archivi di Node.js vengono controllati con valori SHA-256 incorporati nell'app prima di essere decompressi.</li>
      <li>career-ops viene clonato a un tag di release fisso, non a un branch in movimento.</li>
    </ul>
    <h2 id="builds">Build<a className="anchor" href="#builds" aria-label="Link a questa sezione">#</a></h2>
    <p>Gli installer vengono compilati da questo repository pubblico con GitHub Actions, quindi chiunque può leggere il workflow. La firma del codice (notarizzazione Apple e Authenticode di Windows) è già integrata e si attiverà quando verranno aggiunti i certificati.</p>
    <h2 id="reporting-a-problem">Segnalare un problema<a className="anchor" href="#reporting-a-problem" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Hai trovato un problema di sicurezza? Usa la "}<a href="https://github.com/AnkitParekh007/career-ops-desk/security/advisories/new" rel="noopener">segnalazione privata delle vulnerabilità</a>{" di GitHub invece di una issue pubblica."}</p>
    </>
  );
}
