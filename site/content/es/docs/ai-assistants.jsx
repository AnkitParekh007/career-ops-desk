import { BASE } from "@/lib/site";

export const meta = {"title": "Asistentes de IA e inicio de sesión · career-ops desk docs", "description": "Qué CLI de IA detecta career-ops desk, cómo funciona el estado de sesión iniciada y cómo la terminal de inicio de sesión integrada mantiene tus credenciales en el CLI."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Uso</p>
    <h1>{"Asistentes de IA e inicio de sesión"}</h1>
    <p className="lede">career-ops usa un CLI de IA para puntuar ofertas, adaptar CV y redactar respuestas. La app encuentra los que tienes, muestra si has iniciado sesión y te permite hacerlo sin abrir una terminal.</p>
    <h2 id="supported-clis">CLI compatibles<a className="anchor" href="#supported-clis" aria-label="Enlace a esta sección">#</a></h2>
    <p>La app detecta los CLI del registro propio de career-ops, usando las mismas carpetas de búsqueda que la interfaz web de career-ops. Entre ellos:</p>
    <p>Claude Code · Codex · Gemini CLI · Kimi Code CLI · OpenCode · Pi · GitHub Copilot CLI · Qwen CLI · Antigravity CLI · Grok Build CLI.</p>
    <p>{"Un CLI que no está instalado muestra un enlace "}<strong>Get it</strong>{" a su página oficial. Instálalo y luego haz clic en "}<strong>Check again</strong>.</p>
    <h2 id="signed-in-status">Estado de sesión iniciada<a className="anchor" href="#signed-in-status" aria-label="Enlace a esta sección">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>CLI</th>
          <th>Cómo lo comprueba la app</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Claude Code</td>
          <td><code>claude auth status</code></td>
        </tr>
        <tr>
          <td>Codex</td>
          <td><code>codex login status</code></td>
        </tr>
        <tr>
          <td>Otros</td>
          <td>Aún sin insignia. El inicio de sesión sigue funcionando mediante la terminal de abajo.</td>
        </tr>
      </tbody>
    </table>
    <p>Solo se usa el resultado (con sesión o sin ella). La salida del comando nunca se muestra ni se registra.</p>
    <h2 id="signing-in">Iniciar sesión<a className="anchor" href="#signing-in" aria-label="Enlace a esta sección">#</a></h2>
    <ol className="step-list">
      <li>{"Haz clic en "}<strong>Sign in…</strong>{" junto al CLI."}</li>
      <li>{"Se abre un panel de terminal dentro de la app y ejecuta el inicio de sesión propio del CLI, por ejemplo "}<code>claude auth login</code>{" o "}<code>codex login</code>. Los demás CLI arrancan con normalidad y muestran su propia petición de inicio de sesión.</li>
      <li>{"Si se abre tu navegador, termina allí y vuelve. Cuando el CLI termina, el panel muestra "}<strong>Finished</strong>{" y la lista se actualiza."}</li>
    </ol>
    <img src={`${BASE}/assets/img/signin-terminal.jpg`} alt="La terminal de inicio de sesión integrada ejecutándose dentro de la página de configuración" loading="lazy" width="640" height="382" />
    <div className="callout note">
      <p><strong>Tus credenciales se quedan en el CLI.</strong>{" La terminal es un pseudoterminal real (ConPTY en Windows) conectado directamente al CLI. career-ops desk no lee, guarda ni reenvía lo que escribes."}</p>
    </div>
    <h2 id="choosing-one">Elegir uno<a className="anchor" href="#choosing-one" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Selecciona un CLI y haz clic en "}<strong>Use this assistant</strong>{". La elección se guarda con el propio "}<code>{"node remember-cli.mjs <id>"}</code>{" de career-ops, así que es el mismo ajuste que career-ops usa en todas partes. También puedes elegir "}<strong>Skip for now</strong>{": explorar portales de empleo y el seguimiento funcionan sin IA."}</p>
    </>
  );
}
