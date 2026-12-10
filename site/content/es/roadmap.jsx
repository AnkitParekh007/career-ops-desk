
export const meta = {"title": "Hoja de ruta y cambios · career-ops desk", "description": "Qué está hecho, qué viene y qué ha cambiado en career-ops desk."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">{"Hoja de ruta y cambios"}</p>
        <h1 className="split"><span className="split-line"><span>Construido en abierto,</span></span><span className="split-line"><span><em>un hito cada vez.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>{"Así está el proyecto hoy y lo que viene. Para el registro detallado y las pruebas, consulta el "}<a href="https://github.com/AnkitParekh007/career-ops-desk/blob/main/docs/status/LEAN-CHECKPOINT.md" rel="noopener">punto de control en GitHub</a>.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap" style={{"maxWidth":"860px"}}>
        <div className="timeline" data-stagger="">
          <article className="tl-item next">
            <span className="tl-tag">Siguiente · M3</span>
            <h3>Actualizaciones desde la propia app</h3>
            <p>{"Actualizaciones de career-ops con un clic mediante el propio "}<code>update-system.mjs</code>, además de una comprobación de actualizaciones de la app.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">En curso</span>
            <h3>Windows, de principio a fin</h3>
            <p>El instalador de Windows se compila en los servidores de GitHub y supera una prueba automática de instalación, inicio y limpieza. Lo siguiente es una prueba manual completa de configuración, inicio de sesión y PDFs en un PC Windows real.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">En espera</span>
            <h3>Instaladores firmados</h3>
            <p>La firma ya está integrada en la compilación. Necesita certificados de firma de Apple y de Windows, para que macOS y Windows dejen de mostrar avisos en el primer inicio.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">En espera</span>
            <h3>Un hogar y un nombre</h3>
            <p>{"Propuesto a los mantenedores de career-ops en la "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>: ¿debería vivir dentro de career-ops, como plugin o como proyecto propio? Se ha solicitado permiso para usar el nombre.</p>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Publicado · 0.1.0</span>
            <h3>Primera versión preliminar</h3>
            <ul>
              <li>{"Instaladores para macOS (Apple silicon e Intel) y Windows en "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">GitHub Releases</a>, con sumas de verificación SHA-256</li>
              <li>{"Compilado y publicado por CI a partir de una etiqueta "}<code>desk-v*</code></li>
              <li>Sin firmar por ahora: las guías de instalación explican cómo abrirlo la primera vez</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Hecho · M2</span>
            <h3>Inicio de sesión, PDFs, limpieza, instaladores</h3>
            <ul>
              <li>Terminal integrada para iniciar sesión en los CLI de IA (xterm.js + PTY, ConPTY en Windows)</li>
              <li>"Signed in / Not signed in" (con sesión / sin sesión) para Claude Code y Codex</li>
              <li>Usa tu propio Chrome, Edge o Brave para los PDFs en lugar de descargar Chromium</li>
              <li>Windows Job Object para que un fallo nunca deje el servidor en marcha</li>
              <li>Instaladores DMG y NSIS desde un único flujo de GitHub Actions, con firma opcional</li>
              <li>Renombrado a career-ops desk, con los tokens de diseño naranja de career-ops</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Hecho · M1</span>
            <h3>El asistente de configuración</h3>
            <ul>
              <li>Descarga de Node.js con comprobación SHA-256, detección de git, clonado de career-ops en una etiqueta fijada</li>
              <li>Elige tu carpeta de datos, con la estructura de carpetas y la marca propias de career-ops</li>
              <li>{"Detecta los CLI de IA que admite career-ops y guarda tu elección con "}<code>remember-cli.mjs</code></li>
              <li>{"Comprobación de estado con "}<code>doctor.mjs --json</code></li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Hecho · M0</span>
            <h3>Un prototipo que demostró que funciona</h3>
            <p>{"Una ventana de Tauri inicia el servidor web propio de career-ops en un puerto local libre, lo muestra y lo cierra limpiamente, incluso tras un "}<code>kill -9</code>.</p>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
