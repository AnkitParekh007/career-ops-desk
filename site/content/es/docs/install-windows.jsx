import Link from "@/components/LocaleLink";

export const meta = {"title": "Instalar en Windows · career-ops desk docs", "description": "Instala career-ops desk en Windows 10 u 11, sin necesidad de permisos de administrador."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Primeros pasos</p>
    <h1>Instalar en Windows</h1>
    <p className="lede">Un instalador de 3.3 MB para Windows 10 y 11 de 64 bits. Se instala solo para tu cuenta de usuario, así que no hace falta contraseña de administrador.</p>
    <div className="callout note">
      <p><strong>Estado en Windows:</strong>{" el instalador se compila y se prueba automáticamente en las máquinas Windows de GitHub: instalación, inicio y cierre limpio. Aún falta una prueba manual completa de la configuración, el inicio de sesión y los PDFs en un PC real. Si algo sale mal, por favor "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">abre una incidencia</a>.</p>
    </div>
    <h2 id="install">Instalación<a className="anchor" href="#install" aria-label="Enlace a esta sección">#</a></h2>
    <ol className="step-list">
      <li><strong>Descarga</strong>{" "}<code>career-ops-desk-windows-x64-setup.exe</code>{" desde la "}<Link href="/download/">página de descarga</Link>.</li>
      <li><strong>Ejecútalo.</strong>{" Si SmartScreen dice \"Windows protected your PC\" (Windows protegió tu PC), haz clic en "}<strong>More info</strong>{" (Más información) y luego en "}<strong>Run anyway</strong>{" (Ejecutar de todas formas). Esto aparece porque el instalador aún no está firmado."}</li>
      <li><strong>Termina el instalador.</strong>{" Se instala en tu carpeta de usuario y añade una entrada al menú Inicio."}</li>
      <li><strong>Abre career-ops desk</strong>{" desde el menú Inicio y sigue el "}<Link href="/docs/setup-wizard/">asistente de configuración</Link>.</li>
    </ol>
    <h2 id="webview2">WebView2<a className="anchor" href="#webview2" aria-label="Enlace a esta sección">#</a></h2>
    <p>La app dibuja su ventana con Microsoft Edge WebView2, que ya forma parte de Windows 11 y de la mayoría de los PC con Windows 10 actualizado. Si falta, el instalador lo descarga automáticamente de Microsoft.</p>
    <h2 id="git-on-windows">git en Windows<a className="anchor" href="#git-on-windows" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Si git no está instalado, el paso de instalación abre "}<a href="https://git-scm.com/download/win" rel="noopener">git-scm.com</a>{". Instala git con las opciones predeterminadas y luego haz clic en "}<strong>Check again</strong>{" en la app."}</p>
    <h2 id="where-things-go">Dónde va cada cosa<a className="anchor" href="#where-things-go" aria-label="Enlace a esta sección">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Qué</th>
          <th>Ubicación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>La app</td>
          <td><code>%LOCALAPPDATA%\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Node.js y career-ops</td>
          <td><code>%APPDATA%\app.careerdesk.desktop\</code></td>
        </tr>
        <tr>
          <td>Tus archivos (predeterminado)</td>
          <td><code>Documents\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Registros</td>
          <td><code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Desinstalación<a className="anchor" href="#uninstall" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Usa "}<strong>Settings → Apps → Installed apps → career-ops desk → Uninstall</strong>{" (Configuración → Aplicaciones → Aplicaciones instaladas). Para eliminar también el Node.js y el career-ops descargados, borra "}<code>%APPDATA%\app.careerdesk.desktop</code>. Tu carpeta de archivos no se toca.</p>
    </>
  );
}
