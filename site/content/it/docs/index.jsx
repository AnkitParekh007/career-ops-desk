import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "Guida rapida · career-ops desk docs", "description": "Installa career-ops desk, completa la configurazione e apri career-ops in circa dieci minuti."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Per iniziare</p>
    <h1>Guida rapida</h1>
    <p className="lede">Da un download appena fatto a career-ops in esecuzione, in circa dieci minuti. Per la maggior parte è tempo di download.</p>
    <h2 id="before-you-begin">Prima di iniziare<a className="anchor" href="#before-you-begin" aria-label="Link a questa sezione">#</a></h2>
    <ul>
      <li><strong>Un Mac</strong>{" con macOS 12 o successivo, oppure "}<strong>un PC Windows</strong>{" con Windows 10 o 11 (64 bit)."}</li>
      <li><strong>Circa 1,6 GB di spazio libero</strong>{" (circa 1 GB se usi il tuo Chrome o Edge per i PDF)."}</li>
      <li><strong>Una CLI di IA</strong>{" come "}<a href="https://claude.ai/code" rel="noopener">Claude Code</a>, Codex o Gemini CLI. Puoi anche aggiungerla in seguito: la ricerca sulle bacheche di lavoro e il tracker funzionano senza.</li>
    </ul>
    <h2 id="five-steps">Cinque passaggi<a className="anchor" href="#five-steps" aria-label="Link a questa sezione">#</a></h2>
    <ol className="step-list">
      <li><strong>Scarica e installa l'app.</strong>{" Ottienila dalla "}<Link href="/download/">pagina di download</Link>{", poi segui la guida per "}<Link href="/docs/install-macos/">macOS</Link>{" o "}<Link href="/docs/install-windows/">Windows</Link>.</li>
      <li><strong>Fai clic su "Install everything".</strong>{" L'app scarica Node.js, career-ops e un browser per i PDF nella propria cartella. Nient'altro sul tuo computer viene modificato."}</li>
      <li><strong>Scegli una cartella per i tuoi file.</strong>{" Qui finiscono il tuo CV, il tracker, i report e i PDF. Quella predefinita è "}<code>Documents/career-ops desk</code>.</li>
      <li><strong>Scegli il tuo assistente IA</strong>{" e, se serve, accedi, tutto dentro l'app."}</li>
      <li><strong>Esegui il controllo di integrità, poi apri career-ops.</strong>{" Incolla o trascina il tuo CV e sei pronto."}</li>
    </ol>
    <img src={`${BASE}/assets/img/setup-install.jpg`} alt="Il passaggio Install con ogni elemento contrassegnato come Ready" loading="lazy" width="1400" height="841" />
    <h2 id="after-setup">Dopo la configurazione<a className="anchor" href="#after-setup" aria-label="Link a questa sezione">#</a></h2>
    <p>{"La prossima volta che apri l'app, va direttamente a career-ops. Per cambiare qualcosa in seguito, apri "}<strong>{"Setup & Health…"}</strong>{":"}</p>
    <table>
      <thead>
        <tr>
          <th>Azione</th>
          <th>macOS</th>
          <th>Windows</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{"Setup & Health"}</td>
          <td><kbd>⌘</kbd>{" "}<kbd>,</kbd>{" o menu career-ops desk"}</td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{" o il menu dell'app"}</td>
        </tr>
        <tr>
          <td>Ricarica career-ops</td>
          <td><kbd>⌘</kbd>{" "}<kbd>R</kbd></td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>R</kbd></td>
        </tr>
        <tr>
          <td>Mostra i log</td>
          <td>Help → Show Logs Folder</td>
          <td>Menu dell'app → Show Logs Folder</td>
        </tr>
      </tbody>
    </table>
    <div className="callout note">
      <p>{"Sei nuovo di career-ops? La sua "}<a href="https://career-ops.org/docs" rel="noopener">documentazione</a>{" spiega modalità, portali, valutazione e tracker. Tutto ciò che c'è scritto funziona allo stesso modo dentro l'app."}</p>
    </div>
    </>
  );
}
