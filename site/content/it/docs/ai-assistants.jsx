import { BASE } from "@/lib/site";

export const meta = {"title": "Assistenti IA e accesso · career-ops desk docs", "description": "Quali CLI di IA rileva career-ops desk, come funziona lo stato di accesso e come il terminale di accesso integrato lascia le tue credenziali alla CLI."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Come usarlo</p>
    <h1>{"Assistenti IA e accesso"}</h1>
    <p className="lede">career-ops usa una CLI di IA per valutare le offerte, personalizzare i CV e preparare le risposte. L'app trova quelle che hai, mostra se hai effettuato l'accesso e ti permette di accedere senza aprire un terminale.</p>
    <h2 id="supported-clis">CLI supportate<a className="anchor" href="#supported-clis" aria-label="Link a questa sezione">#</a></h2>
    <p>L'app rileva le CLI presenti nel registro di career-ops, usando le stesse cartelle di ricerca dell'interfaccia web di career-ops. Tra queste:</p>
    <p>Claude Code · Codex · Gemini CLI · Kimi Code CLI · OpenCode · Pi · GitHub Copilot CLI · Qwen CLI · Antigravity CLI · Grok Build CLI.</p>
    <p>{"Una CLI non installata mostra un link "}<strong>Get it</strong>{" (Scaricala) alla sua pagina ufficiale. Installala, poi fai clic su "}<strong>Check again</strong>{" (Ricontrolla)."}</p>
    <h2 id="signed-in-status">Stato di accesso<a className="anchor" href="#signed-in-status" aria-label="Link a questa sezione">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>CLI</th>
          <th>Come controlla l'app</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Claude Code</td>
          <td><code>claude auth status</code></td>
        </tr>
        <tr>
          <td>Codex</td>
          <td><code>codex login status</code></td>
        </tr>
        <tr>
          <td>Altre</td>
          <td>Ancora nessun badge. L'accesso funziona comunque tramite il terminale qui sotto.</td>
        </tr>
      </tbody>
    </table>
    <p>Viene usato solo il risultato (accesso effettuato o no). L'output del comando non viene mai mostrato né registrato.</p>
    <h2 id="signing-in">Accedere<a className="anchor" href="#signing-in" aria-label="Link a questa sezione">#</a></h2>
    <ol className="step-list">
      <li>{"Fai clic su "}<strong>Sign in…</strong>{" (Accedi…) accanto alla CLI."}</li>
      <li>{"Un pannello terminale si apre dentro l'app ed esegue il flusso di accesso della CLI, per esempio "}<code>claude auth login</code>{" o "}<code>codex login</code>. Le altre CLI si avviano normalmente e mostrano il proprio prompt di login.</li>
      <li>{"Se si apre il browser, completa l'accesso lì e poi torna indietro. Quando la CLI termina, il pannello mostra "}<strong>Finished</strong>{" (Terminato) e l'elenco si aggiorna."}</li>
    </ol>
    <img src={`${BASE}/assets/img/signin-terminal.jpg`} alt="Il terminale di accesso integrato in esecuzione nella pagina di configurazione" loading="lazy" width="640" height="382" />
    <div className="callout note">
      <p><strong>Le tue credenziali restano alla CLI.</strong>{" Il terminale è uno pseudo-terminale reale (ConPTY su Windows) collegato direttamente alla CLI. career-ops desk non legge, non salva e non inoltra ciò che digiti."}</p>
    </div>
    <h2 id="choosing-one">Sceglierne una<a className="anchor" href="#choosing-one" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Seleziona una CLI e fai clic su "}<strong>Use this assistant</strong>{" (Usa questo assistente). La scelta viene salvata con il comando di career-ops "}<code>{"node remember-cli.mjs <id>"}</code>{", quindi è la stessa impostazione che career-ops usa ovunque. Puoi anche scegliere "}<strong>Skip for now</strong>{" (Salta per ora): la ricerca sulle bacheche di lavoro e il tracker funzionano senza IA."}</p>
    </>
  );
}
