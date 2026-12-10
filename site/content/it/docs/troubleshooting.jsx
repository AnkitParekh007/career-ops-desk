import Link from "@/components/LocaleLink";

export const meta = {"title": "Risoluzione dei problemi · career-ops desk docs", "description": "Soluzioni ai problemi più comuni di career-ops desk: installazioni che falliscono, server che non parte, accesso e PDF."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Come usarlo</p>
    <h1>Risoluzione dei problemi</h1>
    <p className="lede">La maggior parte dei problemi compare nel log. Parti da lì, poi cerca il tuo sintomo qui sotto.</p>
    <h2 id="find-the-logs">Trovare i log<a className="anchor" href="#find-the-logs" aria-label="Link a questa sezione">#</a></h2>
    <ul>
      <li><strong>Nell'app:</strong>{" Help → Show Logs Folder (macOS) oppure menu dell'app → Show Logs Folder (Windows)."}</li>
      <li><strong>Nella configurazione:</strong>{" apri "}<strong>Details</strong>{" sotto qualsiasi passaggio per vedere il log in tempo reale."}</li>
      <li><strong>Su disco:</strong>{" "}<code>engine.log</code>{" in "}<code>~/Library/Logs/app.careerdesk.desktop/</code>{" (macOS) o "}<code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code>{" (Windows)."}</li>
    </ul>
    <h2 id="install-step">Passaggio di installazione<a className="anchor" href="#install-step" aria-label="Link a questa sezione">#</a></h2>
    <h3 id="node-js-download-fails-or-checksum-mismatch">Il download di Node.js fallisce o compare "checksum mismatch"<a className="anchor" href="#node-js-download-fails-or-checksum-mismatch" aria-label="Link a questa sezione">#</a></h3>
    <p>{"Il download è stato interrotto o alterato lungo il percorso. Fai di nuovo clic su "}<strong>Install everything</strong>{". Se sei dietro un proxy aziendale, prova un'altra rete."}</p>
    <h3 id="git-isn-t-found-after-installing-it">git non viene trovato dopo l'installazione<a className="anchor" href="#git-isn-t-found-after-installing-it" aria-label="Link a questa sezione">#</a></h3>
    <p>{"Fai clic su "}<strong>Check again</strong>{". Su Windows, se ancora non viene trovato, chiudi e riapri l'app in modo che rilevi il nuovo "}<code>PATH</code>.</p>
    <h3 id="career-ops-install-fails-during-npm">{"L'installazione di career-ops fallisce durante "}<code>npm</code><a className="anchor" href="#career-ops-install-fails-during-npm" aria-label="Link a questa sezione">#</a></h3>
    <p>{"Di solito è un problema di rete passeggero. Fai di nuovo clic su "}<strong>Install everything</strong>{": i passaggi già completati vengono saltati. Controlla di avere circa 1,6 GB liberi."}</p>
    <h3 id="chromium-download-is-slow-or-fails">Il download di Chromium è lento o fallisce<a className="anchor" href="#chromium-download-is-slow-or-fails" aria-label="Link a questa sezione">#</a></h3>
    <p>{"Usa invece il tuo browser (vedi "}<Link href="/docs/pdfs/">{"PDF e browser"}</Link>).</p>
    <h2 id="opening-career-ops">Aprire career-ops<a className="anchor" href="#opening-career-ops" aria-label="Link a questa sezione">#</a></h2>
    <h3 id="the-web-server-exited-before-it-was-ready">"The web server exited before it was ready"<a className="anchor" href="#the-web-server-exited-before-it-was-ready" aria-label="Link a questa sezione">#</a></h3>
    <p>{"Apri i log e guarda le ultime righe. Le cause più comuni sono un'installazione incompleta (esegui di nuovo "}<strong>Install everything</strong>{") o lo spazio su disco esaurito."}</p>
    <h3 id="the-web-server-did-not-become-ready-within-2-minutes">"The web server did not become ready within 2 minutes"<a className="anchor" href="#the-web-server-did-not-become-ready-within-2-minutes" aria-label="Link a questa sezione">#</a></h3>
    <p>{"Il primo avvio dopo un'installazione può essere lento sui computer meno recenti. Fai di nuovo clic su "}<strong>Open career-ops</strong>{". Se continua a succedere, allega il log a una issue."}</p>
    <h3 id="the-window-is-blank">La finestra è vuota<a className="anchor" href="#the-window-is-blank" aria-label="Link a questa sezione">#</a></h3>
    <p>{"Premi "}<kbd>⌘</kbd>{" "}<kbd>R</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>R</kbd>{" per ricaricare. Su Windows, assicurati che WebView2 sia installato (vedi "}<Link href="/docs/install-windows/">Installazione su Windows</Link>).</p>
    <h2 id="sign-in">Accesso<a className="anchor" href="#sign-in" aria-label="Link a questa sezione">#</a></h2>
    <h3 id="not-signed-in-even-though-i-signed-in">"Not signed in" anche se ho effettuato l'accesso<a className="anchor" href="#not-signed-in-even-though-i-signed-in" aria-label="Link a questa sezione">#</a></h3>
    <p>{"Fai clic su "}<strong>Check again</strong>{". Alcune CLI salvano le credenziali solo quando il loro comando di login termina. Se hai effettuato l'accesso tramite il browser, assicurati che il pannello del terminale mostri "}<strong>Finished</strong>.</p>
    <h3 id="my-cli-isn-t-listed-as-installed">La mia CLI non risulta installata<a className="anchor" href="#my-cli-isn-t-listed-as-installed" aria-label="Link a questa sezione">#</a></h3>
    <p>{"L'app cerca nelle stesse cartelle di career-ops. Se hai installato la CLI in un posto insolito, reinstallala con il suo installer ufficiale, poi fai clic su "}<strong>Check again</strong>.</p>
    <h2 id="start-fresh">Ricominciare da capo<a className="anchor" href="#start-fresh" aria-label="Link a questa sezione">#</a></h2>
    <p>Chiudi l'app ed elimina la sua cartella dei dati (<code>~/Library/Application Support/app.careerdesk.desktop</code>{" o "}<code>%APPDATA%\app.careerdesk.desktop</code>). La configurazione verrà eseguita di nuovo la prossima volta. La cartella dei tuoi file non viene toccata.</p>
    <h2 id="still-stuck">Sei ancora bloccato?<a className="anchor" href="#still-stuck" aria-label="Link a questa sezione">#</a></h2>
    <p><a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">Apri una issue</a>{" indicando il tuo sistema operativo, cosa hai cliccato e le ultime 30 righe di "}<code>engine.log</code>. Rimuovi prima qualsiasi dato personale.</p>
    </>
  );
}
