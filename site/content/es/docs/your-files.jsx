
export const meta = {"title": "Tus archivos · career-ops desk docs", "description": "Dónde guarda career-ops desk tu CV, el seguimiento, los informes y los PDFs, y cómo mover, respaldar o reutilizar esa carpeta."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Uso</p>
    <h1>Tus archivos</h1>
    <p className="lede">Todo lo que es tuyo vive en una única carpeta que eliges. Ni la app ni las actualizaciones de career-ops la tocan nunca.</p>
    <h2 id="two-kinds-of-files">Dos tipos de archivos<a className="anchor" href="#two-kinds-of-files" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"career-ops separa "}<strong>tus datos</strong>{" de "}<strong>su propio código</strong>{" (su "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">contrato de datos</a>). La app los mantiene separados en disco:</p>
    <table>
      <thead>
        <tr>
          <th>Tu carpeta</th>
          <th>Carpeta de la app</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>cv.md</code>{", "}<code>config/</code>{", "}<code>data/</code>{", "}<code>reports/</code>{", "}<code>output/</code>{", "}<code>.env</code>{" …"}</td>
          <td>{"Node.js, la copia de career-ops y sus paquetes, "}<code>settings.json</code></td>
        </tr>
        <tr>
          <td>Haz copia de seguridad de esta</td>
          <td>Se puede borrar y reinstalar en cualquier momento</td>
        </tr>
      </tbody>
    </table>
    <h2 id="how-it-works">Cómo funciona<a className="anchor" href="#how-it-works" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Cada proceso de career-ops que inicia la app recibe "}<code>CAREER_OPS_ROOT</code>{" apuntando a tu carpeta, el ajuste que career-ops ofrece para esto. La app también escribe el archivo marcador de career-ops en la copia, de modo que una sesión de CLI de IA iniciada allí usa la misma carpeta."}</p>
    <h2 id="already-using-career-ops">¿Ya usas career-ops?<a className="anchor" href="#already-using-career-ops" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"En el paso "}<strong>Your files</strong>{" (Tus archivos), haz clic en "}<strong>Choose another folder…</strong>{" y elige la carpeta que ya usas. Todo lo que contiene aparece en la app."}</p>
    <div className="callout">
      <p>{"Elige una carpeta "}<em>fuera</em>{" de la copia de career-ops de la propia app. La app rechaza esa ubicación, así que las actualizaciones nunca pueden sobrescribir tus datos."}</p>
    </div>
    <h2 id="back-up-sync">{"Copia de seguridad y sincronización"}<a className="anchor" href="#back-up-sync" aria-label="Enlace a esta sección">#</a></h2>
    <p>Es una carpeta normal, así que funcionan Time Machine, el Historial de archivos, iCloud Drive, OneDrive o git. Si la sincronizas entre varios equipos, evita ejecutar career-ops en dos equipos a la vez.</p>
    <h2 id="the-env-file">{"El archivo "}<code>.env</code><a className="anchor" href="#the-env-file" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"La app escribe en el "}<code>.env</code>{" de tu carpeta solo los ajustes propios de career-ops:"}</p>
    <ul>
      <li><code>CAREER_OPS_CLI</code>{": el asistente de IA que elegiste (lo escribe "}<code>remember-cli.mjs</code>).</li>
      <li><code>CAREER_OPS_BROWSER_AUTODETECT=1</code>: solo si elegiste tu propio navegador para los PDFs.</li>
    </ul>
    </>
  );
}
