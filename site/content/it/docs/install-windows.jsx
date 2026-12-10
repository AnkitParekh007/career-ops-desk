import Link from "@/components/LocaleLink";

export const meta = {"title": "Installazione su Windows · career-ops desk docs", "description": "Installa career-ops desk su Windows 10 o 11, senza bisogno di diritti di amministratore."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Per iniziare</p>
    <h1>Installazione su Windows</h1>
    <p className="lede">Un installer da 3,3 MB per Windows 10 e 11 a 64 bit. Si installa solo per il tuo account utente, quindi non serve la password di amministratore.</p>
    <div className="callout note">
      <p><strong>Stato di Windows:</strong>{" l'installer viene compilato e testato automaticamente sulle macchine Windows di GitHub: installazione, avvio e uscita pulita. Manca ancora una prova completa a mano di configurazione, accesso e PDF su un vero PC. Se qualcosa non funziona, "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">apri una issue</a>.</p>
    </div>
    <h2 id="install">Installazione<a className="anchor" href="#install" aria-label="Link a questa sezione">#</a></h2>
    <ol className="step-list">
      <li><strong>Scarica</strong>{" "}<code>career-ops-desk-windows-x64-setup.exe</code>{" dalla "}<Link href="/download/">pagina di download</Link>.</li>
      <li><strong>Eseguilo.</strong>{" Se SmartScreen mostra \"Windows protected your PC\", fai clic su "}<strong>More info</strong>{", poi su "}<strong>Run anyway</strong>. Succede perché l'installer non è ancora firmato.</li>
      <li><strong>Completa l'installer.</strong>{" Si installa nella tua cartella utente e aggiunge una voce al menu Start."}</li>
      <li><strong>Apri career-ops desk</strong>{" dal menu Start e segui la "}<Link href="/docs/setup-wizard/">procedura guidata di configurazione</Link>.</li>
    </ol>
    <h2 id="webview2">WebView2<a className="anchor" href="#webview2" aria-label="Link a questa sezione">#</a></h2>
    <p>L'app disegna la propria finestra con Microsoft Edge WebView2, che fa già parte di Windows 11 e della maggior parte dei PC con Windows 10 aggiornato. Se manca, l'installer lo scarica automaticamente da Microsoft.</p>
    <h2 id="git-on-windows">git su Windows<a className="anchor" href="#git-on-windows" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Se git non è installato, il passaggio Install apre "}<a href="https://git-scm.com/download/win" rel="noopener">git-scm.com</a>{". Installa git con le opzioni predefinite, poi fai clic su "}<strong>Check again</strong>{" (Ricontrolla) nell'app."}</p>
    <h2 id="where-things-go">Dove finiscono le cose<a className="anchor" href="#where-things-go" aria-label="Link a questa sezione">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Cosa</th>
          <th>Posizione</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>L'app</td>
          <td><code>%LOCALAPPDATA%\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Node.js e career-ops</td>
          <td><code>%APPDATA%\app.careerdesk.desktop\</code></td>
        </tr>
        <tr>
          <td>I tuoi file (predefinito)</td>
          <td><code>Documents\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Log</td>
          <td><code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Disinstallazione<a className="anchor" href="#uninstall" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Usa "}<strong>Impostazioni → App → App installate → career-ops desk → Disinstalla</strong>{". Per rimuovere anche Node.js e career-ops scaricati, elimina "}<code>%APPDATA%\app.careerdesk.desktop</code>. La cartella dei tuoi file non viene toccata.</p>
    </>
  );
}
