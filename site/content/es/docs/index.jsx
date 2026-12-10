import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "Inicio rápido · career-ops desk docs", "description": "Instala career-ops desk, recorre la configuración y abre career-ops en unos diez minutos."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Primeros pasos</p>
    <h1>Inicio rápido</h1>
    <p className="lede">De una descarga nueva a career-ops funcionando, en unos diez minutos. La mayor parte es tiempo de descarga.</p>
    <h2 id="before-you-begin">Antes de empezar<a className="anchor" href="#before-you-begin" aria-label="Enlace a esta sección">#</a></h2>
    <ul>
      <li><strong>Un Mac</strong>{" con macOS 12 o posterior, o "}<strong>un PC con Windows</strong>{" 10 u 11 (64 bits)."}</li>
      <li><strong>Unos 1.6 GB de espacio libre</strong>{" (unos 1 GB si usas tu propio Chrome o Edge para los PDFs)."}</li>
      <li><strong>Un CLI de IA</strong>{" como "}<a href="https://claude.ai/code" rel="noopener">Claude Code</a>, Codex o Gemini CLI. También puedes añadir uno más tarde: explorar portales de empleo y el seguimiento funcionan sin él.</li>
    </ul>
    <h2 id="five-steps">Cinco pasos<a className="anchor" href="#five-steps" aria-label="Enlace a esta sección">#</a></h2>
    <ol className="step-list">
      <li><strong>Descarga e instala la app.</strong>{" Consíguela en la "}<Link href="/download/">página de descarga</Link>{" y sigue la guía para "}<Link href="/docs/install-macos/">macOS</Link>{" o "}<Link href="/docs/install-windows/">Windows</Link>.</li>
      <li><strong>Haz clic en "Install everything".</strong>{" La app descarga Node.js, career-ops y un navegador para PDF en su propia carpeta. Nada más cambia en tu ordenador."}</li>
      <li><strong>Elige una carpeta para tus archivos.</strong>{" Aquí van tu CV, el seguimiento, los informes y los PDFs. La predeterminada es "}<code>Documents/career-ops desk</code>.</li>
      <li><strong>Elige tu asistente de IA</strong>{" e inicia sesión si hace falta, todo dentro de la app."}</li>
      <li><strong>Ejecuta la comprobación de estado y abre career-ops.</strong>{" Pega o suelta tu CV y listo."}</li>
    </ol>
    <img src={`${BASE}/assets/img/setup-install.jpg`} alt="El paso de instalación con todos los elementos marcados como Ready (listo)" loading="lazy" width="1400" height="841" />
    <h2 id="after-setup">Después de la configuración<a className="anchor" href="#after-setup" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"La próxima vez que abras la app, irá directamente a career-ops. Para cambiar algo más tarde, abre "}<strong>{"Setup & Health…"}</strong>:</p>
    <table>
      <thead>
        <tr>
          <th>Acción</th>
          <th>macOS</th>
          <th>Windows</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{"Setup & Health"}</td>
          <td><kbd>⌘</kbd>{" "}<kbd>,</kbd>{" o el menú career-ops desk"}</td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{" o el menú de la app"}</td>
        </tr>
        <tr>
          <td>Recargar career-ops</td>
          <td><kbd>⌘</kbd>{" "}<kbd>R</kbd></td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>R</kbd></td>
        </tr>
        <tr>
          <td>Mostrar registros</td>
          <td>Help → Show Logs Folder</td>
          <td>Menú de la app → Show Logs Folder</td>
        </tr>
      </tbody>
    </table>
    <div className="callout note">
      <p>{"¿Eres nuevo en el propio career-ops? Su "}<a href="https://career-ops.org/docs" rel="noopener">documentación</a>{" explica los modos, los portales, la puntuación y el seguimiento. Todo lo que allí se describe funciona igual dentro de la app."}</p>
    </div>
    </>
  );
}
