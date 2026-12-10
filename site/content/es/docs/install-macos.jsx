import Link from "@/components/LocaleLink";

export const meta = {"title": "Instalar en macOS · career-ops desk docs", "description": "Instala career-ops desk en un Mac y ábrelo por primera vez, aunque todavía no esté firmado."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Primeros pasos</p>
    <h1>Instalar en macOS</h1>
    <p className="lede">Funciona en macOS 12 Monterey y posteriores, en Mac con Apple silicon e Intel.</p>
    <h2 id="install">Instalación<a className="anchor" href="#install" aria-label="Enlace a esta sección">#</a></h2>
    <ol className="step-list">
      <li><strong>Descarga el DMG</strong>{" para tu Mac desde la "}<Link href="/download/">página de descarga</Link>{". Los Mac con Apple silicon (M1 y posteriores) usan "}<code>career-ops-desk-macos-apple-silicon.dmg</code>{"; los Mac con Intel usan "}<code>career-ops-desk-macos-intel.dmg</code>.</li>
      <li><strong>Abre el DMG</strong>{" y arrastra "}<strong>career-ops desk</strong>{" a "}<strong>Applications</strong>{" (Aplicaciones)."}</li>
      <li><strong>Ábrelo desde Aplicaciones.</strong>{" La primera vez, consulta la sección siguiente."}</li>
    </ol>
    <h2 id="opening-an-unsigned-app">Abrir una app sin firmar<a className="anchor" href="#opening-an-unsigned-app" aria-label="Enlace a esta sección">#</a></h2>
    <p>La app todavía no está firmada con un certificado de Apple Developer, así que macOS la bloquea en el primer inicio con un mensaje que dice que "cannot be opened" (no se puede abrir) o que "could not verify" (no se pudo verificar).</p>
    <ol className="step-list">
      <li>Intenta abrir la app una vez y cierra el aviso.</li>
      <li>{"Abre "}<strong>{"System Settings → Privacy & Security"}</strong>{" (Ajustes del Sistema → Privacidad y seguridad)."}</li>
      <li>{"Desplázate hasta el mensaje sobre career-ops desk y haz clic en "}<strong>Open Anyway</strong>{" (Abrir igualmente); después confirma."}</li>
    </ol>
    <p>{"Solo tienes que hacerlo una vez. En versiones antiguas de macOS también puedes hacer Control-clic en la app y elegir "}<strong>Open</strong>{" (Abrir)."}</p>
    <div className="callout">
      <p>{"Haz esto solo con una copia que hayas descargado de los "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases" rel="noopener">GitHub Releases</a>{" de este proyecto o que hayas compilado tú mismo."}</p>
    </div>
    <h2 id="git-on-macos">git en macOS<a className="anchor" href="#git-on-macos" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"career-ops se descarga con git. Si git no está instalado, el paso de instalación se ofrece a instalar las "}<strong>Command Line Tools</strong>{" de Apple, que lo incluyen. Se abre una ventana del sistema; haz clic en "}<strong>Install</strong>{" y espera unos minutos, luego haz clic en "}<strong>Check again</strong>.</p>
    <p>{"La app nunca ejecuta el marcador de posición "}<code>/usr/bin/git</code>{" antes de que las herramientas estén instaladas, así que la ventana emergente del sistema solo aparece cuando tú lo pides."}</p>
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
          <td><code>/Applications/career-ops desk.app</code></td>
        </tr>
        <tr>
          <td>Node.js y career-ops</td>
          <td><code>~/Library/Application Support/app.careerdesk.desktop/</code></td>
        </tr>
        <tr>
          <td>Tus archivos (predeterminado)</td>
          <td><code>~/Documents/career-ops desk/</code></td>
        </tr>
        <tr>
          <td>Registros</td>
          <td><code>~/Library/Logs/app.careerdesk.desktop/</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Desinstalación<a className="anchor" href="#uninstall" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Cierra la app y arrástrala desde Aplicaciones a la Papelera. Para eliminar el Node.js y el career-ops descargados, borra "}<code>~/Library/Application Support/app.careerdesk.desktop</code>. Conserva tu carpeta de archivos, a menos que también quieras borrar tus datos.</p>
    </>
  );
}
