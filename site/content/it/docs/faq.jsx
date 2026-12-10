import Link from "@/components/LocaleLink";

export const meta = {"title": "FAQ · career-ops desk docs", "description": "Risposte alle domande più comuni su career-ops desk."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Come usarlo</p>
    <h1>FAQ</h1>
    <p className="lede">{"Risposte rapide. Se non trovi la tua, "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues" rel="noopener">chiedi su GitHub</a>.</p>
    <h2 id="is-this-official-career-ops">È il career-ops ufficiale?<a className="anchor" href="#is-this-official-career-ops" aria-label="Link a questa sezione">#</a></h2>
    <p>{"No. È un progetto indipendente, con licenza MIT, che esegue career-ops senza modificarlo. È stato "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">proposto ai maintainer di career-ops</a>.</p>
    <h2 id="does-it-change-how-career-ops-works">Cambia il modo in cui funziona career-ops?<a className="anchor" href="#does-it-change-how-career-ops-works" aria-label="Link a questa sezione">#</a></h2>
    <p>No. Ottieni l'interfaccia web di career-ops, con le stesse funzioni e gli stessi file. L'app si limita a installarlo, avviarlo e fermarlo.</p>
    <h2 id="which-career-ops-version-does-it-use">Quale versione di career-ops usa?<a className="anchor" href="#which-career-ops-version-does-it-use" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Una release fissata, attualmente "}<code>career-ops-v1.41.0</code>. Fissarla significa che ogni installazione riceve una versione testata con l'app. Gli aggiornamenti dall'interno dell'app sono la prossima tappa.</p>
    <h2 id="can-i-use-my-existing-career-ops-folder">Posso usare la mia cartella career-ops esistente?<a className="anchor" href="#can-i-use-my-existing-career-ops-folder" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Sì. Sceglila nel passaggio "}<strong>Your files</strong>{" (I tuoi file). Vedi "}<Link href="/docs/your-files/">I tuoi file</Link>.</p>
    <h2 id="do-i-need-an-ai-subscription">Mi serve un abbonamento a un'IA?<a className="anchor" href="#do-i-need-an-ai-subscription" aria-label="Link a questa sezione">#</a></h2>
    <p>Ti serve una CLI di IA per la valutazione e la personalizzazione. Molte hanno piani gratuiti e career-ops supporta anche i modelli locali. La ricerca e il tracker funzionano senza.</p>
    <h2 id="is-my-data-sent-anywhere">I miei dati vengono inviati da qualche parte?<a className="anchor" href="#is-my-data-sent-anywhere" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Non dall'app. career-ops scarica le offerte di lavoro e la tua CLI di IA comunica con il suo provider, esattamente come farebbero senza l'app. Vedi "}<Link href="/privacy/">Privacy</Link>.</p>
    <h2 id="why-the-security-warning-when-i-open-it">Perché compare un avviso di sicurezza quando la apro?<a className="anchor" href="#why-the-security-warning-when-i-open-it" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Le build non sono ancora firmate. Segui la guida per "}<Link href="/docs/install-macos/">macOS</Link>{" o per "}<Link href="/docs/install-windows/">Windows</Link>{"."}</p>
    <h2 id="does-it-work-on-linux">Funziona su Linux?<a className="anchor" href="#does-it-work-on-linux" aria-label="Link a questa sezione">#</a></h2>
    <p>Non ancora. Tauri supporta Linux, quindi è possibile, ma non è stata compilata né testata.</p>
    <h2 id="why-is-it-1-6-gb-after-setup">Perché occupa 1,6 GB dopo la configurazione?<a className="anchor" href="#why-is-it-1-6-gb-after-setup" aria-label="Link a questa sezione">#</a></h2>
    <p>Node.js (~222 MB), career-ops con i suoi pacchetti e l'interfaccia web compilata (~800 MB) e Chromium (~586 MB). Usando il tuo browser per i PDF risparmi circa 586 MB.</p>
    <h2 id="how-do-i-uninstall">Come si disinstalla?<a className="anchor" href="#how-do-i-uninstall" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Vedi la sezione di disinstallazione per "}<Link href="/docs/install-macos/#uninstall">macOS</Link>{" o "}<Link href="/docs/install-windows/#uninstall">Windows</Link>.</p>
    </>
  );
}
