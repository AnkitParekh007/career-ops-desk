import Pre from "@/components/Pre";

export const meta = {"title": "Compilar desde el código fuente · career-ops desk docs", "description": "Compila career-ops desk tú mismo, ejecútalo en desarrollo y genera instaladores firmados con GitHub Actions."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Por dentro</p>
    <h1>Compilar desde el código fuente</h1>
    <p className="lede">Necesitas Rust (stable) y Node 22.13 o posterior. La primera compilación tarda unos minutos mientras Rust compila las dependencias.</p>
    <h2 id="get-the-code">Obtener el código<a className="anchor" href="#get-the-code" aria-label="Enlace a esta sección">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"git clone {{repo}}.git"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"cd career-ops-desk/app"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"npm install"}</code></Pre>
    <h2 id="run-in-development">Ejecutar en desarrollo<a className="anchor" href="#run-in-development" aria-label="Enlace a esta sección">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"npx tauri dev"}</code></Pre>
    <p>Dos ajustes opcionales ayudan durante el desarrollo:</p>
    <ul>
      <li><code>CAREER_DESK_ENGINE_DIR</code>: usa una copia existente de career-ops en lugar de la propia de la app.</li>
      <li><code>CAREER_DESK_NODE</code>: usa un binario de Node concreto.</li>
    </ul>
    <h2 id="build-an-installer">Compilar un instalador<a className="anchor" href="#build-an-installer" aria-label="Enlace a esta sección">#</a></h2>
    <h3 id="macos">macOS<a className="anchor" href="#macos" aria-label="Enlace a esta sección">#</a></h3>
    <Pre><code><span className="ps">{"$ "}</span>{"CI=true npx tauri build --bundles dmg"}</code></Pre>
    <p><code>CI=true</code>{" omite el paso de estilo del Finder, que de otro modo se queda esperando una petición de permiso de Automatización. El DMG se escribe en "}<code>app/src-tauri/target/release/bundle/dmg/</code>.</p>
    <h3 id="windows">Windows<a className="anchor" href="#windows" aria-label="Enlace a esta sección">#</a></h3>
    <Pre><code><span className="ps">{"> "}</span>{"npx tauri build --bundles nsis"}</code></Pre>
    <p>{"Necesitas las Visual Studio C++ Build Tools. El instalador se escribe en "}<code>app\src-tauri\target\release\bundle\nsis\</code>.</p>
    <h2 id="build-with-github-actions">Compilar con GitHub Actions<a className="anchor" href="#build-with-github-actions" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"El flujo de trabajo "}<code>desktop-build</code>{" compila los DMG de macOS (Apple silicon e Intel) y el instalador de Windows en las máquinas de GitHub. Después instala la compilación de Windows en modo silencioso, la inicia y comprueba que no queda nada en ejecución tras cerrarla a la fuerza."}</p>
    <ol className="step-list">
      <li>Haz un fork del repositorio.</li>
      <li>{"Abre "}<strong>Actions → desktop-build → Run workflow</strong>{" y elige "}<code>all</code>{", "}<code>windows</code>{" o "}<code>macos</code>.</li>
      <li>{"Descarga los instaladores desde los "}<strong>Artifacts</strong>{" de la ejecución terminada."}</li>
    </ol>
    <p>{"Subir una etiqueta que empiece por "}<code>desk-v</code>{" ejecuta el mismo flujo de trabajo."}</p>
    <h2 id="signing">Firma<a className="anchor" href="#signing" aria-label="Enlace a esta sección">#</a></h2>
    <p>Añade estos secretos al repositorio y el mismo flujo de trabajo producirá instaladores firmados. Sin ellos, compila instaladores sin firmar.</p>
    <table>
      <thead>
        <tr>
          <th>Plataforma</th>
          <th>Secretos</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>macOS</td>
          <td><code>APPLE_CERTIFICATE</code>{", "}<code>APPLE_CERTIFICATE_PASSWORD</code>{", "}<code>APPLE_SIGNING_IDENTITY</code>{" y, para la notarización, "}<code>APPLE_ID</code>{", "}<code>APPLE_PASSWORD</code>{", "}<code>APPLE_TEAM_ID</code></td>
        </tr>
        <tr>
          <td>Windows</td>
          <td><code>WINDOWS_CERTIFICATE</code>{" (.pfx en base64), "}<code>WINDOWS_CERTIFICATE_PASSWORD</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="project-layout">Estructura del proyecto<a className="anchor" href="#project-layout" aria-label="Enlace a esta sección">#</a></h2>
    <Pre><code>{"app/ui/index.html          "}<span className="cm">{"# setup wizard (vanilla JS)"}</span></code>{"\n"}<code>{"app/ui/vendor/xterm/       "}<span className="cm">{"# xterm.js, bundled for offline use"}</span></code>{"\n"}<code>{"app/src-tauri/src/         "}<span className="cm">{"# lib · provision · engine · pty · proc · settings"}</span></code>{"\n"}<code>{".github/workflows/         "}<span className="cm">{"# installers + this website"}</span></code>{"\n"}<code>{"site/                      "}<span className="cm">{"# this website (zero-dependency build)"}</span></code></Pre>
    </>
  );
}
