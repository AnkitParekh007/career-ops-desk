import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "La procedura guidata di configurazione · career-ops desk docs", "description": "Ogni passaggio della procedura guidata di career-ops desk: cosa fa, cosa scarica e cosa modifica."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Per iniziare</p>
    <h1>La procedura guidata di configurazione</h1>
    <p className="lede">Cinque passaggi. Ognuno scarica un file fissato e verificato oppure esegue uno dei comandi di career-ops, così puoi vedere esattamente cosa succede.</p>
    <h2 id="1-welcome">1. Benvenuto<a className="anchor" href="#1-welcome" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Una breve introduzione. Nulla viene scaricato finché non fai clic su "}<strong>Install everything</strong>{" nel passaggio successivo."}</p>
    <h2 id="2-install">2. Installazione<a className="anchor" href="#2-install" aria-label="Link a questa sezione">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Elemento</th>
          <th>Cosa succede</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Node.js</td>
          <td>Scarica Node v26.15.0 da nodejs.org nella cartella dell'app e lo verifica con uno SHA-256 incorporato nell'app. Il Node di sistema, se presente, non viene mai usato né modificato.</td>
        </tr>
        <tr>
          <td>git</td>
          <td>Rileva git. Se manca, apre l'installer dei Command Line Tools di Apple (macOS) o git-scm.com (Windows).</td>
        </tr>
        <tr>
          <td>career-ops</td>
          <td>{"Esegue "}<code>git clone --branch career-ops-v1.41.0</code>{", poi "}<code>npm install</code>{", "}<code>npm --prefix web ci</code>{" e "}<code>npm --prefix web run build</code>.</td>
        </tr>
        <tr>
          <td>Browser per i PDF</td>
          <td>{"Esegue "}<code>playwright install chromium</code>{" con una barra di avanzamento, oppure propone "}<strong>Use Google Chrome</strong>{" (o Edge, Brave, Chromium) se ne è installato uno. Vedi "}<Link href="/docs/pdfs/">{"PDF e browser"}</Link>.</td>
        </tr>
      </tbody>
    </table>
    <p>{"Apri "}<strong>Details</strong>{" (Dettagli) sotto l'elenco per vedere il log in tempo reale."}</p>
    <h2 id="3-your-files">3. I tuoi file<a className="anchor" href="#3-your-files" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Scegli dove career-ops conserva i tuoi dati. L'app crea lì le cartelle standard di career-ops e scrive il marcatore "}<code>.career-ops-data</code>{" di career-ops, così le sessioni delle CLI di IA usano la stessa cartella. Approfondisci in "}<Link href="/docs/your-files/">I tuoi file</Link>.</p>
    <h2 id="4-ai-assistant">4. Assistente IA<a className="anchor" href="#4-ai-assistant" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Elenca le CLI di IA supportate da career-ops, con le loro versioni, e indica quale è in uso. Claude Code e Codex mostrano anche "}<strong>Signed in</strong>{" o "}<strong>Not signed in</strong>{". Scegline una e, se serve, accedi direttamente da lì. Vedi "}<Link href="/docs/ai-assistants/">{"Assistenti IA e accesso"}</Link>.</p>
    <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Il passaggio dell'assistente IA con Claude Code in uso e con l'accesso effettuato" loading="lazy" width="1400" height="841" />
    <h2 id="5-health-check">5. Controllo di integrità<a className="anchor" href="#5-health-check" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Esegue "}<code>node doctor.mjs --json</code>{" di career-ops e mostra il risultato come elenco di controllo. Le voci contrassegnate "}<strong>To do</strong>{" (Da fare), come aggiungere il tuo CV, sono cose con cui career-ops ti aiuterà una volta aperto. Fai clic su "}<strong>Open career-ops</strong>{" quando sei pronto."}</p>
    <h2 id="coming-back-later">Tornare più tardi<a className="anchor" href="#coming-back-later" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Apri "}<strong>{"Setup & Health…"}</strong>{" ("}<kbd>⌘</kbd>{" "}<kbd>,</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{") in qualsiasi momento per ricontrollare, cambiare cartella o passare a un altro assistente IA. "}<strong>Back to career-ops</strong>{" ti riporta dove eri."}</p>
    </>
  );
}
