import Pre from "@/components/Pre";

export const meta = {"title": "Compilar a partir do código-fonte · career-ops desk docs", "description": "Compile o career-ops desk por conta própria, execute-o em desenvolvimento e gere instaladores assinados com o GitHub Actions."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Por dentro</p>
    <h1>Compilar a partir do código-fonte</h1>
    <p className="lede">Você precisa do Rust (stable) e do Node 22.13 ou mais recente. A primeira compilação leva alguns minutos enquanto o Rust compila as dependências.</p>
    <h2 id="get-the-code">Obtenha o código<a className="anchor" href="#get-the-code" aria-label="Link para esta seção">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"git clone {{repo}}.git"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"cd career-ops-desk/app"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"npm install"}</code></Pre>
    <h2 id="run-in-development">Execute em desenvolvimento<a className="anchor" href="#run-in-development" aria-label="Link para esta seção">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"npx tauri dev"}</code></Pre>
    <p>Dois overrides opcionais ajudam durante o desenvolvimento:</p>
    <ul>
      <li><code>CAREER_DESK_ENGINE_DIR</code>: usa um checkout existente do career-ops em vez do próprio do app.</li>
      <li><code>CAREER_DESK_NODE</code>: usa um binário específico do Node.</li>
    </ul>
    <h2 id="build-an-installer">Gere um instalador<a className="anchor" href="#build-an-installer" aria-label="Link para esta seção">#</a></h2>
    <h3 id="macos">macOS<a className="anchor" href="#macos" aria-label="Link para esta seção">#</a></h3>
    <Pre><code><span className="ps">{"$ "}</span>{"CI=true npx tauri build --bundles dmg"}</code></Pre>
    <p><code>CI=true</code>{" pula a etapa de estilização do Finder, que de outra forma fica esperando um pedido de permissão de Automação. O DMG é gravado em "}<code>app/src-tauri/target/release/bundle/dmg/</code>.</p>
    <h3 id="windows">Windows<a className="anchor" href="#windows" aria-label="Link para esta seção">#</a></h3>
    <Pre><code><span className="ps">{"> "}</span>{"npx tauri build --bundles nsis"}</code></Pre>
    <p>{"Você precisa das Visual Studio C++ Build Tools. O instalador é gravado em "}<code>app\src-tauri\target\release\bundle\nsis\</code>.</p>
    <h2 id="build-with-github-actions">Compile com o GitHub Actions<a className="anchor" href="#build-with-github-actions" aria-label="Link para esta seção">#</a></h2>
    <p>{"O workflow "}<code>desktop-build</code>{" compila os DMGs do macOS (Apple silicon e Intel) e o instalador do Windows nas máquinas do GitHub. Depois instala a versão do Windows em modo silencioso, a abre e verifica se nada continua em execução depois que ela é encerrada."}</p>
    <ol className="step-list">
      <li>Faça um fork do repositório.</li>
      <li>{"Abra "}<strong>Actions → desktop-build → Run workflow</strong>{" e escolha "}<code>all</code>{", "}<code>windows</code>{" ou "}<code>macos</code>.</li>
      <li>{"Baixe os instaladores em "}<strong>Artifacts</strong>{" na execução concluída."}</li>
    </ol>
    <p>{"Enviar uma tag que começa com "}<code>desk-v</code>{" executa o mesmo workflow."}</p>
    <h2 id="signing">Assinatura<a className="anchor" href="#signing" aria-label="Link para esta seção">#</a></h2>
    <p>Adicione estes secrets ao repositório e o mesmo workflow gera instaladores assinados. Sem eles, gera instaladores sem assinatura.</p>
    <table>
      <thead>
        <tr>
          <th>Plataforma</th>
          <th>Secrets</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>macOS</td>
          <td><code>APPLE_CERTIFICATE</code>{", "}<code>APPLE_CERTIFICATE_PASSWORD</code>{", "}<code>APPLE_SIGNING_IDENTITY</code>{" e, para a notarização, "}<code>APPLE_ID</code>{", "}<code>APPLE_PASSWORD</code>{", "}<code>APPLE_TEAM_ID</code></td>
        </tr>
        <tr>
          <td>Windows</td>
          <td><code>WINDOWS_CERTIFICATE</code>{" (base64 .pfx), "}<code>WINDOWS_CERTIFICATE_PASSWORD</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="project-layout">Estrutura do projeto<a className="anchor" href="#project-layout" aria-label="Link para esta seção">#</a></h2>
    <Pre><code>{"app/ui/index.html          "}<span className="cm">{"# setup wizard (vanilla JS)"}</span></code>{"\n"}<code>{"app/ui/vendor/xterm/       "}<span className="cm">{"# xterm.js, bundled for offline use"}</span></code>{"\n"}<code>{"app/src-tauri/src/         "}<span className="cm">{"# lib · provision · engine · pty · proc · settings"}</span></code>{"\n"}<code>{".github/workflows/         "}<span className="cm">{"# installers + this website"}</span></code>{"\n"}<code>{"site/                      "}<span className="cm">{"# this website (zero-dependency build)"}</span></code></Pre>
    </>
  );
}
