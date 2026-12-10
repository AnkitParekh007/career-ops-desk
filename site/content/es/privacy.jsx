
export const meta = {"title": "Privacidad · career-ops desk", "description": "Qué hacen, y qué no hacen, career-ops desk y este sitio web con tus datos."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Privacidad</p>
        <h1 className="split"><span className="split-line"><span>Breve, porque</span></span><span className="split-line"><span><em>hay poco que contar.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <h2>La app</h2>
        <ul>
          <li><strong>Sin cuentas, sin analítica, sin telemetría.</strong>{" La app no tiene servidores propios."}</li>
          <li><strong>Tus archivos se quedan en la carpeta que elijas</strong>, en tu ordenador.</li>
          <li>
            <strong>El uso de red</strong>
{" se limita a la configuración inicial y a lo que hace el propio career-ops: "}            <ul>
              <li>durante la configuración: descarga de Node.js (nodejs.org), clonado de career-ops (GitHub), instalación de paquetes (npm) y, opcionalmente, Chromium (CDN de Playwright);</li>
              <li>mientras la usas: lo que haga career-ops, como obtener ofertas de empleo, y lo que tu CLI de IA envíe a su proveedor.</li>
            </ul>
          </li>
          <li><strong>Credenciales.</strong>{" El inicio de sesión de la IA es el flujo propio de tu CLI. La app nunca lee, guarda ni registra tus credenciales. Para mostrar \"Signed in\" (sesión iniciada), solo comprueba si el comando de estado del CLI se ejecuta con éxito."}</li>
          <li><strong>Los registros</strong>{" se quedan en tu ordenador (Help → Show Logs Folder)."}</li>
        </ul>
        <h2>Este sitio web</h2>
        <ul>
          <li>{"Está alojado en GitHub Pages, así que GitHub procesa tu visita según "}<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">su declaración de privacidad</a>.</li>
          <li>Las fuentes y todos los scripts se sirven desde este sitio. No se carga nada de Google ni de ningún otro tercero.</li>
          <li>No hay cookies, ni analítica, ni rastreadores. Tu elección de modo claro/oscuro se guarda solo en el almacenamiento local de tu navegador.</li>
        </ul>
      </div>
    </section>
    </>
  );
}
