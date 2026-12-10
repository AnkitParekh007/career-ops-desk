
export const meta = {"title": "PDFs y navegadores · career-ops desk docs", "description": "Cómo career-ops desk configura la generación de PDF y cómo usar tu propio Chrome, Edge o Brave en lugar de descargar Chromium."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Uso</p>
    <h1>{"PDFs y navegadores"}</h1>
    <p className="lede">career-ops imprime a PDF los CV y las cartas de presentación adaptados con un navegador sin interfaz. Puedes descargar uno o usar el navegador que ya tienes.</p>
    <h2 id="option-a-download-chromium">Opción A: descargar Chromium<a className="anchor" href="#option-a-download-chromium" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Es la opción predeterminada. La app ejecuta "}<code>playwright install chromium</code>{" en la caché habitual de Playwright por usuario, con una barra de progreso. Chromium, su shell sin interfaz y ffmpeg suman unos 586 MB."}</p>
    <h2 id="option-b-use-your-browser">Opción B: usar tu navegador<a className="anchor" href="#option-b-use-your-browser" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Si tienes instalado Brave, Google Chrome, Microsoft Edge o Chromium, la fila del navegador para PDF muestra "}<strong>{"Use <browser>"}</strong>{" (Usar <navegador>). Al hacer clic:"}</p>
    <ul>
      <li>{"escribe "}<code>CAREER_OPS_BROWSER_AUTODETECT=1</code>{" en el "}<code>.env</code>{" de tu carpeta, el ajuste propio de career-ops para esto;"}</li>
      <li>marca la fila como lista, sin descargar nada.</li>
    </ul>
    <p>{"Después career-ops encuentra el navegador por sí mismo, comprobando Brave, Chrome, Edge y Chromium en ese orden. "}<strong>Download instead</strong>{" (Descargar en su lugar) elimina la línea y vuelve a la opción A."}</p>
    <h2 id="job-sites-open-in-your-chrome">Los sitios de empleo se abren en tu Chrome<a className="anchor" href="#job-sites-open-in-your-chrome" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"career-ops abre las páginas de empleo de terceros en tu Google Chrome instalado y con actualización automática. La app deliberadamente no define "}<code>PLAYWRIGHT_BROWSERS_PATH</code>{", porque definirla desactivaría ese comportamiento."}</p>
    <h2 id="the-pdf-helper-process">El proceso auxiliar de PDF<a className="anchor" href="#the-pdf-helper-process" aria-label="Enlace a esta sección">#</a></h2>
    <p>career-ops inicia un pequeño proceso de PDF en segundo plano (<code>generate-pdf.mjs --pdf-server</code>) para que los PDF repetidos sean rápidos. Termina solo tras 30 minutos de inactividad. Así lo diseñó career-ops, por lo que en macOS puede que lo veas brevemente después de cerrar la app.</p>
    </>
  );
}
