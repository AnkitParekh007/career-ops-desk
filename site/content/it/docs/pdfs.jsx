
export const meta = {"title": "PDF e browser · career-ops desk docs", "description": "Come career-ops desk configura la generazione dei PDF e come usare il tuo Chrome, Edge o Brave invece di scaricare Chromium."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Come usarlo</p>
    <h1>{"PDF e browser"}</h1>
    <p className="lede">career-ops stampa in PDF i CV e le lettere di presentazione personalizzati con un browser headless. Puoi scaricarne uno oppure usare il browser che hai già.</p>
    <h2 id="option-a-download-chromium">Opzione A: scaricare Chromium<a className="anchor" href="#option-a-download-chromium" aria-label="Link a questa sezione">#</a></h2>
    <p>{"È l'impostazione predefinita. L'app esegue "}<code>playwright install chromium</code>{" nella consueta cache per utente di Playwright, con una barra di avanzamento. Chromium, la sua shell headless e ffmpeg arrivano a circa 586 MB."}</p>
    <h2 id="option-b-use-your-browser">Opzione B: usare il tuo browser<a className="anchor" href="#option-b-use-your-browser" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Se sono installati Brave, Google Chrome, Microsoft Edge o Chromium, la riga del browser per i PDF mostra "}<strong>{"Use <browser>"}</strong>{". Facendo clic:"}</p>
    <ul>
      <li>{"scrive "}<code>CAREER_OPS_BROWSER_AUTODETECT=1</code>{" nel file "}<code>.env</code>{" della tua cartella, l'impostazione di career-ops per questo scopo;"}</li>
      <li>segna la riga come pronta, senza scaricare nulla.</li>
    </ul>
    <p>{"career-ops trova poi il browser da solo, controllando Brave, Chrome, Edge e Chromium in questo ordine. "}<strong>Download instead</strong>{" (Scarica invece) rimuove la riga e torna all'opzione A."}</p>
    <h2 id="job-sites-open-in-your-chrome">I siti di lavoro si aprono nel tuo Chrome<a className="anchor" href="#job-sites-open-in-your-chrome" aria-label="Link a questa sezione">#</a></h2>
    <p>{"career-ops apre le pagine di lavoro di terze parti nel tuo Google Chrome installato e aggiornato automaticamente. L'app non imposta volutamente "}<code>PLAYWRIGHT_BROWSERS_PATH</code>{", perché impostarla disattiverebbe questo comportamento."}</p>
    <h2 id="the-pdf-helper-process">Il processo di supporto per i PDF<a className="anchor" href="#the-pdf-helper-process" aria-label="Link a questa sezione">#</a></h2>
    <p>career-ops avvia un piccolo processo PDF in background (<code>generate-pdf.mjs --pdf-server</code>) per rendere veloci i PDF ripetuti. Termina da solo dopo 30 minuti di inattività. È una scelta di progetto di career-ops, quindi su macOS potresti vederlo per un breve momento dopo aver chiuso l'app.</p>
    </>
  );
}
