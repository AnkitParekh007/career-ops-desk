import Link from "@/components/LocaleLink";

export const meta = {"title": "Solución de problemas · career-ops desk docs", "description": "Soluciones a los problemas habituales de career-ops desk: fallos de instalación, el servidor que no arranca, el inicio de sesión y los PDFs."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Uso</p>
    <h1>Solución de problemas</h1>
    <p className="lede">La mayoría de los problemas aparecen en el registro. Empieza por ahí y luego busca tu síntoma más abajo.</p>
    <h2 id="find-the-logs">Encontrar los registros<a className="anchor" href="#find-the-logs" aria-label="Enlace a esta sección">#</a></h2>
    <ul>
      <li><strong>En la app:</strong>{" Help → Show Logs Folder (macOS) o el menú de la app → Show Logs Folder (Windows)."}</li>
      <li><strong>En la configuración:</strong>{" abre "}<strong>Details</strong>{" en cualquier paso para ver el registro en vivo."}</li>
      <li><strong>En disco:</strong>{" "}<code>engine.log</code>{" en "}<code>~/Library/Logs/app.careerdesk.desktop/</code>{" (macOS) o "}<code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code>{" (Windows)."}</li>
    </ul>
    <h2 id="install-step">Paso de instalación<a className="anchor" href="#install-step" aria-label="Enlace a esta sección">#</a></h2>
    <h3 id="node-js-download-fails-or-checksum-mismatch">La descarga de Node.js falla o aparece "checksum mismatch"<a className="anchor" href="#node-js-download-fails-or-checksum-mismatch" aria-label="Enlace a esta sección">#</a></h3>
    <p>{"La descarga se interrumpió o se alteró por el camino. Haz clic de nuevo en "}<strong>Install everything</strong>{". Si estás detrás de un proxy corporativo, prueba con otra red."}</p>
    <h3 id="git-isn-t-found-after-installing-it">No se encuentra git después de instalarlo<a className="anchor" href="#git-isn-t-found-after-installing-it" aria-label="Enlace a esta sección">#</a></h3>
    <p>{"Haz clic en "}<strong>Check again</strong>{". En Windows, si sigue sin encontrarse, cierra y vuelve a abrir la app para que recoja el nuevo "}<code>PATH</code>.</p>
    <h3 id="career-ops-install-fails-during-npm">{"La instalación de career-ops falla durante "}<code>npm</code><a className="anchor" href="#career-ops-install-fails-during-npm" aria-label="Enlace a esta sección">#</a></h3>
    <p>{"Suele ser un problema pasajero de red. Haz clic de nuevo en "}<strong>Install everything</strong>{": los pasos terminados se omiten. Comprueba que tienes unos 1.6 GB libres."}</p>
    <h3 id="chromium-download-is-slow-or-fails">La descarga de Chromium es lenta o falla<a className="anchor" href="#chromium-download-is-slow-or-fails" aria-label="Enlace a esta sección">#</a></h3>
    <p>{"Usa tu propio navegador en su lugar (consulta "}<Link href="/docs/pdfs/">{"PDFs y navegadores"}</Link>).</p>
    <h2 id="opening-career-ops">Abrir career-ops<a className="anchor" href="#opening-career-ops" aria-label="Enlace a esta sección">#</a></h2>
    <h3 id="the-web-server-exited-before-it-was-ready">"The web server exited before it was ready"<a className="anchor" href="#the-web-server-exited-before-it-was-ready" aria-label="Enlace a esta sección">#</a></h3>
    <p>{"Abre los registros y mira las últimas líneas. Las causas habituales son una instalación incompleta (ejecuta "}<strong>Install everything</strong>{" de nuevo) o falta de espacio en disco."}</p>
    <h3 id="the-web-server-did-not-become-ready-within-2-minutes">"The web server did not become ready within 2 minutes"<a className="anchor" href="#the-web-server-did-not-become-ready-within-2-minutes" aria-label="Enlace a esta sección">#</a></h3>
    <p>{"El primer arranque tras una instalación puede ser lento en equipos antiguos. Haz clic de nuevo en "}<strong>Open career-ops</strong>{". Si sigue ocurriendo, adjunta el registro a una incidencia."}</p>
    <h3 id="the-window-is-blank">La ventana está en blanco<a className="anchor" href="#the-window-is-blank" aria-label="Enlace a esta sección">#</a></h3>
    <p>{"Pulsa "}<kbd>⌘</kbd>{" "}<kbd>R</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>R</kbd>{" para recargar. En Windows, asegúrate de que WebView2 está instalado (consulta "}<Link href="/docs/install-windows/">Instalar en Windows</Link>).</p>
    <h2 id="sign-in">Inicio de sesión<a className="anchor" href="#sign-in" aria-label="Enlace a esta sección">#</a></h2>
    <h3 id="not-signed-in-even-though-i-signed-in">Aparece "Not signed in" aunque inicié sesión<a className="anchor" href="#not-signed-in-even-though-i-signed-in" aria-label="Enlace a esta sección">#</a></h3>
    <p>{"Haz clic en "}<strong>Check again</strong>{". Algunos CLI solo guardan las credenciales cuando termina su comando de inicio de sesión. Si iniciaste sesión desde el navegador, asegúrate de que el panel de terminal muestra "}<strong>Finished</strong>.</p>
    <h3 id="my-cli-isn-t-listed-as-installed">Mi CLI no aparece como instalado<a className="anchor" href="#my-cli-isn-t-listed-as-installed" aria-label="Enlace a esta sección">#</a></h3>
    <p>{"La app busca en las mismas carpetas que career-ops. Si instalaste el CLI en un lugar poco habitual, reinstálalo con su instalador oficial y luego haz clic en "}<strong>Check again</strong>.</p>
    <h2 id="start-fresh">Empezar de cero<a className="anchor" href="#start-fresh" aria-label="Enlace a esta sección">#</a></h2>
    <p>Cierra la app y elimina su carpeta de datos (<code>~/Library/Application Support/app.careerdesk.desktop</code>{" o "}<code>%APPDATA%\app.careerdesk.desktop</code>). La configuración se ejecutará de nuevo la próxima vez. Tu carpeta de archivos no se toca.</p>
    <h2 id="still-stuck">¿Sigues atascado?<a className="anchor" href="#still-stuck" aria-label="Enlace a esta sección">#</a></h2>
    <p><a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">Abre una incidencia</a>{" con tu sistema operativo, en qué hiciste clic y las últimas 30 líneas de "}<code>engine.log</code>. Elimina antes cualquier dato personal.</p>
    </>
  );
}
