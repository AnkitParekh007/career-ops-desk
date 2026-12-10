
export const meta = {"title": "I tuoi file · career-ops desk docs", "description": "Dove career-ops desk conserva il tuo CV, il tracker, i report e i PDF, e come spostare, salvare o riutilizzare quella cartella."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Come usarlo</p>
    <h1>I tuoi file</h1>
    <p className="lede">Tutto ciò che è tuo vive in un'unica cartella che scegli tu. Gli aggiornamenti dell'app e di career-ops non la toccano mai.</p>
    <h2 id="two-kinds-of-files">Due tipi di file<a className="anchor" href="#two-kinds-of-files" aria-label="Link a questa sezione">#</a></h2>
    <p>{"career-ops separa "}<strong>i tuoi dati</strong>{" dal "}<strong>proprio codice</strong>{" (il suo "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">contratto dei dati</a>). L'app li tiene separati su disco:</p>
    <table>
      <thead>
        <tr>
          <th>La tua cartella</th>
          <th>Cartella dell'app</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>cv.md</code>{", "}<code>config/</code>{", "}<code>data/</code>{", "}<code>reports/</code>{", "}<code>output/</code>{", "}<code>.env</code>{" …"}</td>
          <td>{"Node.js, il checkout di career-ops e i suoi pacchetti, "}<code>settings.json</code></td>
        </tr>
        <tr>
          <td>Fanne un backup</td>
          <td>Può essere eliminata e reinstallata in qualsiasi momento</td>
        </tr>
      </tbody>
    </table>
    <h2 id="how-it-works">Come funziona<a className="anchor" href="#how-it-works" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Ogni processo career-ops avviato dall'app riceve "}<code>CAREER_OPS_ROOT</code>{" impostata sulla tua cartella, l'interruttore che career-ops offre per questo scopo. L'app scrive anche il file marcatore di career-ops nel checkout, così una sessione di una CLI di IA avviata lì usa la stessa cartella."}</p>
    <h2 id="already-using-career-ops">Usi già career-ops?<a className="anchor" href="#already-using-career-ops" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Nel passaggio "}<strong>Your files</strong>{" (I tuoi file) fai clic su "}<strong>Choose another folder…</strong>{" e scegli la cartella che usi già. Tutto ciò che contiene compare nell'app."}</p>
    <div className="callout">
      <p>{"Scegli una cartella "}<em>fuori</em>{" dalla copia di career-ops dell'app. L'app rifiuta quella posizione, così gli aggiornamenti non possono mai sovrascrivere i tuoi dati."}</p>
    </div>
    <h2 id="back-up-sync">{"Backup e sincronizzazione"}<a className="anchor" href="#back-up-sync" aria-label="Link a questa sezione">#</a></h2>
    <p>È una normale cartella, quindi funzionano Time Machine, File History, iCloud Drive, OneDrive o git. Se la sincronizzi tra più computer, evita di eseguire career-ops su due computer contemporaneamente.</p>
    <h2 id="the-env-file">{"Il file "}<code>.env</code><a className="anchor" href="#the-env-file" aria-label="Link a questa sezione">#</a></h2>
    <p>{"L'app scrive nel file "}<code>.env</code>{" della tua cartella solo le impostazioni di career-ops:"}</p>
    <ul>
      <li><code>CAREER_OPS_CLI</code>{": l'assistente IA che hai scelto (scritta da "}<code>remember-cli.mjs</code>).</li>
      <li><code>CAREER_OPS_BROWSER_AUTODETECT=1</code>: solo se hai scelto il tuo browser per i PDF.</li>
    </ul>
    </>
  );
}
