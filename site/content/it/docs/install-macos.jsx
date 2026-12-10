import Link from "@/components/LocaleLink";

export const meta = {"title": "Installazione su macOS · career-ops desk docs", "description": "Installa career-ops desk su un Mac e aprilo la prima volta, anche se non è ancora firmato."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Per iniziare</p>
    <h1>Installazione su macOS</h1>
    <p className="lede">Funziona su macOS 12 Monterey e successivi, sui Mac Apple silicon e Intel.</p>
    <h2 id="install">Installazione<a className="anchor" href="#install" aria-label="Link a questa sezione">#</a></h2>
    <ol className="step-list">
      <li><strong>Scarica il DMG</strong>{" per il tuo Mac dalla "}<Link href="/download/">pagina di download</Link>{". I Mac Apple silicon (M1 e successivi) usano "}<code>career-ops-desk-macos-apple-silicon.dmg</code>{"; i Mac Intel usano "}<code>career-ops-desk-macos-intel.dmg</code>.</li>
      <li><strong>Apri il DMG</strong>{" e trascina "}<strong>career-ops desk</strong>{" in "}<strong>Applicazioni</strong>.</li>
      <li><strong>Aprilo da Applicazioni.</strong>{" La prima volta, vedi la sezione successiva."}</li>
    </ol>
    <h2 id="opening-an-unsigned-app">Aprire un'app non firmata<a className="anchor" href="#opening-an-unsigned-app" aria-label="Link a questa sezione">#</a></h2>
    <p>L'app non è ancora firmata con un certificato Apple Developer, quindi macOS la blocca al primo avvio con un messaggio che dice che "non può essere aperta" o che "non è stato possibile verificarla".</p>
    <ol className="step-list">
      <li>Prova ad aprire l'app una volta e chiudi l'avviso.</li>
      <li>{"Apri "}<strong>{"Impostazioni di Sistema → Privacy e sicurezza"}</strong> (System Settings → Privacy &amp; Security).</li>
      <li>{"Scorri fino al messaggio su career-ops desk e fai clic su "}<strong>Open Anyway</strong> (Apri comunque), poi conferma.</li>
    </ol>
    <p>{"Devi farlo una sola volta. Nelle versioni meno recenti di macOS puoi anche fare clic sull'app tenendo premuto Control e scegliere "}<strong>Open</strong> (Apri).</p>
    <div className="callout">
      <p>{"Fallo solo per una copia scaricata da "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases" rel="noopener">GitHub Releases</a>{" di questo progetto o compilata da te."}</p>
    </div>
    <h2 id="git-on-macos">git su macOS<a className="anchor" href="#git-on-macos" aria-label="Link a questa sezione">#</a></h2>
    <p>{"career-ops viene scaricato con git. Se git non è installato, il passaggio Install propone di installare i "}<strong>Command Line Tools</strong>{" di Apple, che lo includono. Si apre una finestra di sistema: fai clic su "}<strong>Install</strong>{" (Installa) e attendi qualche minuto, poi fai clic su "}<strong>Check again</strong>{" (Ricontrolla)."}</p>
    <p>{"L'app non esegue mai il segnaposto "}<code>/usr/bin/git</code>{" prima che gli strumenti siano installati, quindi il pop-up di sistema compare solo quando lo richiedi."}</p>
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
          <td><code>/Applications/career-ops desk.app</code></td>
        </tr>
        <tr>
          <td>Node.js e career-ops</td>
          <td><code>~/Library/Application Support/app.careerdesk.desktop/</code></td>
        </tr>
        <tr>
          <td>I tuoi file (predefinito)</td>
          <td><code>~/Documents/career-ops desk/</code></td>
        </tr>
        <tr>
          <td>Log</td>
          <td><code>~/Library/Logs/app.careerdesk.desktop/</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Disinstallazione<a className="anchor" href="#uninstall" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Chiudi l'app, poi trascinala da Applicazioni al Cestino. Per rimuovere Node.js e career-ops scaricati, elimina "}<code>~/Library/Application Support/app.careerdesk.desktop</code>. Conserva la cartella dei tuoi file, a meno che tu non voglia eliminare anche i tuoi dati.</p>
    </>
  );
}
