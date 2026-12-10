import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "El asistente de configuración · career-ops desk docs", "description": "Cada paso del asistente de configuración de career-ops desk: qué hace, qué descarga y qué cambia."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Primeros pasos</p>
    <h1>El asistente de configuración</h1>
    <p className="lede">Cinco pasos. Cada uno descarga un archivo fijado y verificado o ejecuta uno de los propios comandos de career-ops, para que veas exactamente qué ocurre.</p>
    <h2 id="1-welcome">1. Bienvenida<a className="anchor" href="#1-welcome" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Una breve introducción. No se descarga nada hasta que hagas clic en "}<strong>Install everything</strong>{" en el paso siguiente."}</p>
    <h2 id="2-install">2. Instalación<a className="anchor" href="#2-install" aria-label="Enlace a esta sección">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Elemento</th>
          <th>Qué ocurre</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Node.js</td>
          <td>Descarga Node v26.15.0 de nodejs.org en la carpeta propia de la app y lo comprueba con un SHA-256 integrado en la app. El Node de tu sistema, si lo hay, nunca se usa ni se modifica.</td>
        </tr>
        <tr>
          <td>git</td>
          <td>Detecta git. Si falta, abre el instalador de las Command Line Tools de Apple (macOS) o git-scm.com (Windows).</td>
        </tr>
        <tr>
          <td>career-ops</td>
          <td>{"Ejecuta "}<code>git clone --branch career-ops-v1.41.0</code>{", y luego "}<code>npm install</code>{", "}<code>npm --prefix web ci</code>{" y "}<code>npm --prefix web run build</code>.</td>
        </tr>
        <tr>
          <td>Navegador para PDF</td>
          <td>{"Ejecuta "}<code>playwright install chromium</code>{" con una barra de progreso, u ofrece "}<strong>Use Google Chrome</strong>{" (o Edge, Brave, Chromium) si hay alguno instalado. Consulta "}<Link href="/docs/pdfs/">{"PDFs y navegadores"}</Link>.</td>
        </tr>
      </tbody>
    </table>
    <p>{"Abre "}<strong>Details</strong>{" bajo la lista para ver el registro en vivo."}</p>
    <h2 id="3-your-files">3. Tus archivos<a className="anchor" href="#3-your-files" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Elige dónde guarda career-ops tus datos. La app crea allí las carpetas estándar de career-ops y escribe la marca propia de career-ops, "}<code>.career-ops-data</code>{", para que las sesiones de los CLI de IA usen la misma carpeta. Más información en "}<Link href="/docs/your-files/">Tus archivos</Link>.</p>
    <h2 id="4-ai-assistant">4. Asistente de IA<a className="anchor" href="#4-ai-assistant" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Muestra los CLI de IA que admite career-ops, con sus versiones, e indica cuál está en uso. Claude Code y Codex también muestran "}<strong>Signed in</strong>{" o "}<strong>Not signed in</strong>{". Elige uno e inicia sesión ahí mismo si hace falta. Consulta "}<Link href="/docs/ai-assistants/">{"Asistentes de IA e inicio de sesión"}</Link>.</p>
    <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="El paso del asistente de IA con Claude Code en uso y con la sesión iniciada" loading="lazy" width="1400" height="841" />
    <h2 id="5-health-check">5. Comprobación de estado<a className="anchor" href="#5-health-check" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Ejecuta el propio "}<code>node doctor.mjs --json</code>{" de career-ops y muestra el resultado como una lista de comprobación. Los elementos marcados como "}<strong>To do</strong>{", como añadir tu CV, son cosas con las que career-ops te ayudará cuando se abra. Haz clic en "}<strong>Open career-ops</strong>{" cuando estés listo."}</p>
    <h2 id="coming-back-later">Volver más tarde<a className="anchor" href="#coming-back-later" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Abre "}<strong>{"Setup & Health…"}</strong>{" ("}<kbd>⌘</kbd>{" "}<kbd>,</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{") en cualquier momento para volver a comprobar, cambiar tu carpeta o cambiar de asistente de IA. "}<strong>Back to career-ops</strong>{" te devuelve al punto donde estabas."}</p>
    </>
  );
}
