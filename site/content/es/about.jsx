
export const meta = {"title": "Acerca de · career-ops desk", "description": "Por qué existe career-ops desk, cómo se relaciona con career-ops y las reglas que sigue."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Acerca de</p>
        <h1 className="split"><span className="split-line"><span>Un escritorio para una herramienta</span></span><span className="split-line"><span><em>que merece más gente.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <p className="lede">career-ops es una de las herramientas de búsqueda de empleo más cuidadas que existen. Funciona primero en local, mantiene a una persona en el circuito y es gratuita. Pero para usarla tienes que sentirte cómodo con una terminal, y la mayoría de quienes buscan empleo no lo está.</p>
        <p>career-ops desk existe para cerrar esa brecha. Es una pequeña app nativa que instala career-ops, lo mantiene en marcha y no estorba. Todo lo que haces de verdad, como explorar, puntuar, adaptar y hacer seguimiento, ocurre en la propia interfaz de career-ops.</p>
        <h2>Cómo se relaciona con career-ops</h2>
        <p>{"career-ops desk es un "}<strong>proyecto comunitario independiente</strong>. No es un producto oficial de career-ops ni cuenta con el respaldo de sus mantenedores. No bifurca ni modifica career-ops: descarga una versión publicada y la ejecuta tal cual.</p>
        <p>{"El mantenedor de career-ops ha calificado una app de escritorio como una "}<em>dirección real</em>, y hay un RFC abierto sobre una interfaz estable para ella (<a href="https://github.com/career-ops-hq/career-ops/issues/1029" rel="noopener">#1029</a>{"). Esta app se ha propuesto en la "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>, preguntando dónde debería alojarse.</p>
        <h2>Las reglas que sigue</h2>
        <ol className="step-list">
          <li><strong>Nunca cambiar career-ops.</strong>{" Sin parches y sin nuevos formatos de datos. Respeta el "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">contrato de capas User/System</a> de career-ops.</li>
          <li><strong>Usar los propios interruptores de career-ops</strong>{", como "}<code>CAREER_OPS_ROOT</code>{", "}<code>CAREER_OPS_BROWSER_AUTODETECT</code>{", "}<code>remember-cli.mjs</code>{" y "}<code>doctor.mjs --json</code>.</li>
          <li><strong>Quedarse en local.</strong>{" No se aloja nada y el servidor solo escucha en "}<code>127.0.0.1</code>.</li>
          <li><strong>No dejar nada atrás.</strong>{" Todos los procesos que inicia la app se detienen cuando ella se detiene."}</li>
          <li><strong>Parecerse a career-ops.</strong>{" Sus tokens de diseño, su naranja y ningún otro color de acento."}</li>
        </ol>
        <h2>{"Nombre y marca"}</h2>
        <p>{"El nombre \"career-ops\" y su identidad visual pertenecen al mantenedor de career-ops, bajo su "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/TRADEMARK.md" rel="noopener">política de marca</a>. Se ha solicitado permiso por escrito para usar "career-ops desk" y el naranja. Si no se concede, la app cambiará de nombre y de color.</p>
        <h2>Créditos</h2>
        <ul>
          <li><a href="https://github.com/career-ops-hq/career-ops" rel="noopener">career-ops</a>{" de Santiago Fernández de Valderrama y sus colaboradores (MIT)"}</li>
          <li><a href="https://tauri.app" rel="noopener">Tauri</a>{", "}<a href="https://xtermjs.org" rel="noopener">xterm.js</a>{" y "}<a href="https://github.com/wez/wezterm/tree/main/pty" rel="noopener">portable-pty</a></li>
          <li>Creado por Ankit Parekh con la ayuda de Claude Code. Con licencia MIT.</li>
        </ul>
        <p><a className="btn btn-brand" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">Ver el código en GitHub</a></p>
      </div>
    </section>
    </>
  );
}
