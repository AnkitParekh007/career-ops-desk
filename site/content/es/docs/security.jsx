
export const meta = {"title": "Modelo de seguridad y privacidad · career-ops desk docs", "description": "Cómo career-ops desk limita lo que puede hacer el contenido web, gestiona las credenciales y verifica las descargas."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Por dentro</p>
    <h1>{"Modelo de seguridad y privacidad"}</h1>
    <p className="lede">La app ejecuta un servidor web local y muestra contenido web, así que traza una línea clara entre su propia página de configuración y todo lo demás.</p>
    <h2 id="only-the-setup-page-can-call-rust">Solo la página de configuración puede llamar a Rust<a className="anchor" href="#only-the-setup-page-can-call-rust" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"Los permisos IPC de Tauri se aplican solo al "}<code>index.html</code>{" incluido en la app, y se limitan a "}<code>core</code>{", "}<code>dialog:allow-open</code>{" y "}<code>opener:default</code>{". La página de career-ops, servida desde "}<code>127.0.0.1</code>{", "}<strong>no</strong>{" tiene acceso a los comandos de la app."}</p>
    <h2 id="navigation-guard">Protección de navegación<a className="anchor" href="#navigation-guard" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"La ventana solo puede mostrar las páginas de la propia app y el servidor de loopback. Cualquier otro enlace, incluidos "}<code>target="_blank"</code>{" y "}<code>window.open</code>, se abre en su lugar en tu navegador predeterminado.</p>
    <h2 id="local-only">Solo local<a className="anchor" href="#local-only" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"El servidor se enlaza a "}<code>127.0.0.1</code>{" en un puerto libre aleatorio. Nada escucha en tu red y no se aloja nada."}</p>
    <h2 id="credentials">Credenciales<a className="anchor" href="#credentials" aria-label="Enlace a esta sección">#</a></h2>
    <ul>
      <li>El inicio de sesión es el flujo propio de tu CLI, en una terminal real. La app no lee, guarda ni reenvía lo que escribes.</li>
      <li>Las comprobaciones de sesión iniciada usan solo el código de salida y el resultado analizado. Su salida nunca se registra.</li>
      <li>La app nunca pide contraseñas, claves de API ni tokens.</li>
    </ul>
    <h2 id="verified-pinned-downloads">Descargas verificadas y fijadas<a className="anchor" href="#verified-pinned-downloads" aria-label="Enlace a esta sección">#</a></h2>
    <ul>
      <li>Los archivos de Node.js se comprueban con valores SHA-256 integrados en la app antes de descomprimirse.</li>
      <li>career-ops se clona en una etiqueta de versión fija, no en una rama que cambia.</li>
    </ul>
    <h2 id="builds">Compilaciones<a className="anchor" href="#builds" aria-label="Enlace a esta sección">#</a></h2>
    <p>Los instaladores se compilan desde este repositorio público con GitHub Actions, así que cualquiera puede leer el flujo de trabajo. La firma de código (notarización de Apple y Authenticode de Windows) ya está integrada y se activará cuando se añadan los certificados.</p>
    <h2 id="reporting-a-problem">Informar de un problema<a className="anchor" href="#reporting-a-problem" aria-label="Enlace a esta sección">#</a></h2>
    <p>{"¿Has encontrado un problema de seguridad? Usa el "}<a href="https://github.com/AnkitParekh007/career-ops-desk/security/advisories/new" rel="noopener">informe privado de vulnerabilidades</a>{" de GitHub en lugar de una incidencia pública."}</p>
    </>
  );
}
