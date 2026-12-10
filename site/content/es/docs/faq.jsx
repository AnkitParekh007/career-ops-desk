import Link from "@/components/LocaleLink";

export const meta = {"title": "Preguntas frecuentes · career-ops desk docs", "description": "Respuestas a las preguntas habituales sobre career-ops desk."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Uso</p>
    <h1>Preguntas frecuentes</h1>
    <p className="lede">{"Respuestas rápidas. Si la tuya no está aquí, "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues" rel="noopener">pregunta en GitHub</a>.</p>
    <h2 id="is-this-official-career-ops">¿Es el career-ops oficial?<a className="anchor" href="#is-this-official-career-ops" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"No. Es un proyecto independiente con licencia MIT que ejecuta career-ops sin modificarlo. Se ha "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">propuesto a los mantenedores de career-ops</a>.</p>
    <h2 id="does-it-change-how-career-ops-works">¿Cambia cómo funciona career-ops?<a className="anchor" href="#does-it-change-how-career-ops-works" aria-label="Enlace a esta sección">#</a></h2>
    <p>No. Obtienes la interfaz web propia de career-ops, con las mismas funciones y los mismos archivos. La app solo lo instala, lo inicia y lo detiene.</p>
    <h2 id="which-career-ops-version-does-it-use">¿Qué versión de career-ops usa?<a className="anchor" href="#which-career-ops-version-does-it-use" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Una versión fijada, actualmente "}<code>career-ops-v1.41.0</code>. Fijarla significa que cada instalación recibe una versión probada con la app. Las actualizaciones dentro de la app son el próximo hito.</p>
    <h2 id="can-i-use-my-existing-career-ops-folder">¿Puedo usar mi carpeta de career-ops existente?<a className="anchor" href="#can-i-use-my-existing-career-ops-folder" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Sí. Elígela en el paso "}<strong>Your files</strong>{" (Tus archivos). Consulta "}<Link href="/docs/your-files/">Tus archivos</Link>.</p>
    <h2 id="do-i-need-an-ai-subscription">¿Necesito una suscripción de IA?<a className="anchor" href="#do-i-need-an-ai-subscription" aria-label="Enlace a esta sección">#</a></h2>
    <p>Necesitas algún CLI de IA para puntuar y adaptar. Muchos tienen planes gratuitos, y career-ops también admite modelos locales. La exploración y el seguimiento funcionan sin él.</p>
    <h2 id="is-my-data-sent-anywhere">¿Se envían mis datos a alguna parte?<a className="anchor" href="#is-my-data-sent-anywhere" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"No por parte de la app. career-ops obtiene las ofertas de empleo y tu CLI de IA habla con su proveedor, igual que sin la app. Consulta "}<Link href="/privacy/">Privacidad</Link>.</p>
    <h2 id="why-the-security-warning-when-i-open-it">¿Por qué aparece un aviso de seguridad al abrirla?<a className="anchor" href="#why-the-security-warning-when-i-open-it" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Las compilaciones aún no están firmadas. Sigue la guía de "}<Link href="/docs/install-macos/">macOS</Link>{" o de "}<Link href="/docs/install-windows/">Windows</Link>{"."}</p>
    <h2 id="does-it-work-on-linux">¿Funciona en Linux?<a className="anchor" href="#does-it-work-on-linux" aria-label="Enlace a esta sección">#</a></h2>
    <p>Todavía no. Tauri admite Linux, así que es posible, pero no se ha compilado ni probado.</p>
    <h2 id="why-is-it-1-6-gb-after-setup">¿Por qué ocupa 1.6 GB tras la configuración?<a className="anchor" href="#why-is-it-1-6-gb-after-setup" aria-label="Enlace a esta sección">#</a></h2>
    <p>Node.js (~222 MB), career-ops con sus paquetes y la interfaz web compilada (~800 MB), y Chromium (~586 MB). Usar tu propio navegador para los PDFs ahorra unos 586 MB.</p>
    <h2 id="how-do-i-uninstall">¿Cómo la desinstalo?<a className="anchor" href="#how-do-i-uninstall" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Consulta la sección de desinstalación para "}<Link href="/docs/install-macos/#uninstall">macOS</Link>{" o "}<Link href="/docs/install-windows/#uninstall">Windows</Link>.</p>
    </>
  );
}
