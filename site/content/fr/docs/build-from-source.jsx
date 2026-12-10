import Pre from "@/components/Pre";

export const meta = {"title": "Compiler depuis les sources · career-ops desk docs", "description": "Compilez career-ops desk vous-même, lancez-le en développement et produisez des installateurs signés avec GitHub Actions."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Sous le capot</p>
    <h1>Compiler depuis les sources</h1>
    <p className="lede">Il vous faut Rust (stable) et Node 22.13 ou version ultérieure. Une première compilation prend quelques minutes, le temps que Rust compile les dépendances.</p>
    <h2 id="get-the-code">Récupérer le code<a className="anchor" href="#get-the-code" aria-label="Lien vers cette section">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"git clone {{repo}}.git"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"cd career-ops-desk/app"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"npm install"}</code></Pre>
    <h2 id="run-in-development">Lancer en développement<a className="anchor" href="#run-in-development" aria-label="Lien vers cette section">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"npx tauri dev"}</code></Pre>
    <p>Deux réglages facultatifs aident pendant le développement :</p>
    <ul>
      <li><code>CAREER_DESK_ENGINE_DIR</code> : utilise une copie existante de career-ops au lieu de celle de l'application.</li>
      <li><code>CAREER_DESK_NODE</code> : utilise un binaire Node précis.</li>
    </ul>
    <h2 id="build-an-installer">Compiler un installateur<a className="anchor" href="#build-an-installer" aria-label="Lien vers cette section">#</a></h2>
    <h3 id="macos">macOS<a className="anchor" href="#macos" aria-label="Lien vers cette section">#</a></h3>
    <Pre><code><span className="ps">{"$ "}</span>{"CI=true npx tauri build --bundles dmg"}</code></Pre>
    <p><code>CI=true</code>{" saute l'étape de mise en forme du Finder, qui attendrait sinon une autorisation d'Automatisation. Le DMG est écrit dans "}<code>app/src-tauri/target/release/bundle/dmg/</code>.</p>
    <h3 id="windows">Windows<a className="anchor" href="#windows" aria-label="Lien vers cette section">#</a></h3>
    <Pre><code><span className="ps">{"> "}</span>{"npx tauri build --bundles nsis"}</code></Pre>
    <p>{"Il vous faut les Visual Studio C++ Build Tools. L'installateur est écrit dans "}<code>app\src-tauri\target\release\bundle\nsis\</code>.</p>
    <h2 id="build-with-github-actions">Compiler avec GitHub Actions<a className="anchor" href="#build-with-github-actions" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Le workflow "}<code>desktop-build</code>{" compile les DMG macOS (Apple silicon et Intel) et l'installateur Windows sur les machines de GitHub. Il installe ensuite la version Windows en mode silencieux, la lance et vérifie que rien ne reste en cours d'exécution une fois qu'elle est arrêtée de force."}</p>
    <ol className="step-list">
      <li>Forkez le dépôt.</li>
      <li>{"Ouvrez "}<strong>Actions → desktop-build → Run workflow</strong>{", et choisissez "}<code>all</code>{", "}<code>windows</code>{" ou "}<code>macos</code>.</li>
      <li>{"Téléchargez les installateurs depuis les "}<strong>Artifacts</strong>{" de l'exécution terminée."}</li>
    </ol>
    <p>{"Pousser un tag commençant par "}<code>desk-v</code>{" lance le même workflow."}</p>
    <h2 id="signing">Signature<a className="anchor" href="#signing" aria-label="Lien vers cette section">#</a></h2>
    <p>Ajoutez ces secrets de dépôt et le même workflow produit des installateurs signés. Sans eux, il produit des installateurs non signés.</p>
    <table>
      <thead>
        <tr>
          <th>Plateforme</th>
          <th>Secrets</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>macOS</td>
          <td><code>APPLE_CERTIFICATE</code>{", "}<code>APPLE_CERTIFICATE_PASSWORD</code>{", "}<code>APPLE_SIGNING_IDENTITY</code>{", et pour la notarisation "}<code>APPLE_ID</code>{", "}<code>APPLE_PASSWORD</code>{", "}<code>APPLE_TEAM_ID</code></td>
        </tr>
        <tr>
          <td>Windows</td>
          <td><code>WINDOWS_CERTIFICATE</code>{" (.pfx en base64), "}<code>WINDOWS_CERTIFICATE_PASSWORD</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="project-layout">Organisation du projet<a className="anchor" href="#project-layout" aria-label="Lien vers cette section">#</a></h2>
    <Pre><code>{"app/ui/index.html          "}<span className="cm">{"# setup wizard (vanilla JS)"}</span></code>{"\n"}<code>{"app/ui/vendor/xterm/       "}<span className="cm">{"# xterm.js, bundled for offline use"}</span></code>{"\n"}<code>{"app/src-tauri/src/         "}<span className="cm">{"# lib · provision · engine · pty · proc · settings"}</span></code>{"\n"}<code>{".github/workflows/         "}<span className="cm">{"# installers + this website"}</span></code>{"\n"}<code>{"site/                      "}<span className="cm">{"# this website (zero-dependency build)"}</span></code></Pre>
    </>
  );
}
