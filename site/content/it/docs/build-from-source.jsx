import Pre from "@/components/Pre";

export const meta = {"title": "Compilare dai sorgenti · career-ops desk docs", "description": "Compila career-ops desk da solo, eseguilo in sviluppo e produci installer firmati con GitHub Actions."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Sotto il cofano</p>
    <h1>Compilare dai sorgenti</h1>
    <p className="lede">Ti servono Rust (stable) e Node 22.13 o successivo. La prima compilazione richiede qualche minuto, mentre Rust compila le dipendenze.</p>
    <h2 id="get-the-code">Ottenere il codice<a className="anchor" href="#get-the-code" aria-label="Link a questa sezione">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"git clone {{repo}}.git"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"cd career-ops-desk/app"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"npm install"}</code></Pre>
    <h2 id="run-in-development">Eseguire in sviluppo<a className="anchor" href="#run-in-development" aria-label="Link a questa sezione">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"npx tauri dev"}</code></Pre>
    <p>Due override facoltativi aiutano durante lo sviluppo:</p>
    <ul>
      <li><code>CAREER_DESK_ENGINE_DIR</code>: usa un checkout di career-ops già esistente al posto di quello dell'app.</li>
      <li><code>CAREER_DESK_NODE</code>: usa un binario Node specifico.</li>
    </ul>
    <h2 id="build-an-installer">Creare un installer<a className="anchor" href="#build-an-installer" aria-label="Link a questa sezione">#</a></h2>
    <h3 id="macos">macOS<a className="anchor" href="#macos" aria-label="Link a questa sezione">#</a></h3>
    <Pre><code><span className="ps">{"$ "}</span>{"CI=true npx tauri build --bundles dmg"}</code></Pre>
    <p><code>CI=true</code>{" salta il passaggio di stilizzazione del Finder, che altrimenti resta in attesa di una richiesta di permesso per l'Automazione. Il DMG viene scritto in "}<code>app/src-tauri/target/release/bundle/dmg/</code>.</p>
    <h3 id="windows">Windows<a className="anchor" href="#windows" aria-label="Link a questa sezione">#</a></h3>
    <Pre><code><span className="ps">{"> "}</span>{"npx tauri build --bundles nsis"}</code></Pre>
    <p>{"Ti servono i Visual Studio C++ Build Tools. L'installer viene scritto in "}<code>app\src-tauri\target\release\bundle\nsis\</code>.</p>
    <h2 id="build-with-github-actions">Compilare con GitHub Actions<a className="anchor" href="#build-with-github-actions" aria-label="Link a questa sezione">#</a></h2>
    <p>{"Il workflow "}<code>desktop-build</code>{" compila i DMG per macOS (Apple silicon e Intel) e l'installer per Windows sulle macchine di GitHub. Poi installa la build Windows in modalità silenziosa, la avvia e verifica che non resti nulla in esecuzione dopo che è stata terminata."}</p>
    <ol className="step-list">
      <li>Fai il fork del repository.</li>
      <li>{"Apri "}<strong>Actions → desktop-build → Run workflow</strong>{" e scegli "}<code>all</code>{", "}<code>windows</code>{" o "}<code>macos</code>.</li>
      <li>{"Scarica gli installer da "}<strong>Artifacts</strong>{" nell'esecuzione terminata."}</li>
    </ol>
    <p>{"Anche il push di un tag che inizia con "}<code>desk-v</code>{" avvia lo stesso workflow."}</p>
    <h2 id="signing">Firma<a className="anchor" href="#signing" aria-label="Link a questa sezione">#</a></h2>
    <p>Aggiungi questi secret al repository e lo stesso workflow produce installer firmati. Senza di essi crea installer non firmati.</p>
    <table>
      <thead>
        <tr>
          <th>Piattaforma</th>
          <th>Secret</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>macOS</td>
          <td><code>APPLE_CERTIFICATE</code>{", "}<code>APPLE_CERTIFICATE_PASSWORD</code>{", "}<code>APPLE_SIGNING_IDENTITY</code>{" e, per la notarizzazione, "}<code>APPLE_ID</code>{", "}<code>APPLE_PASSWORD</code>{", "}<code>APPLE_TEAM_ID</code></td>
        </tr>
        <tr>
          <td>Windows</td>
          <td><code>WINDOWS_CERTIFICATE</code>{" (.pfx in base64), "}<code>WINDOWS_CERTIFICATE_PASSWORD</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="project-layout">Struttura del progetto<a className="anchor" href="#project-layout" aria-label="Link a questa sezione">#</a></h2>
    <Pre><code>{"app/ui/index.html          "}<span className="cm">{"# procedura guidata (JS puro)"}</span></code>{"\n"}<code>{"app/ui/vendor/xterm/       "}<span className="cm">{"# xterm.js, incluso per l'uso offline"}</span></code>{"\n"}<code>{"app/src-tauri/src/         "}<span className="cm">{"# lib · provision · engine · pty · proc · settings"}</span></code>{"\n"}<code>{".github/workflows/         "}<span className="cm">{"# installer + questo sito"}</span></code>{"\n"}<code>{"site/                      "}<span className="cm">{"# questo sito (build senza dipendenze)"}</span></code></Pre>
    </>
  );
}
