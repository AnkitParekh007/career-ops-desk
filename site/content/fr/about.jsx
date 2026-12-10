export const meta = {"title": "À propos · career-ops desk", "description": "Pourquoi career-ops desk existe, quel est son lien avec career-ops et les règles qu'il suit."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">À propos</p>
        <h1 className="split"><span className="split-line"><span>Un bureau pour un outil</span></span><span className="split-line"><span><em>qui mérite plus d'utilisateurs.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <p className="lede">career-ops est l'un des outils de recherche d'emploi les plus réfléchis du moment. Il fonctionne en local, garde un humain dans la boucle et il est gratuit. Mais pour l'utiliser, il faut être à l'aise avec un terminal, ce que la plupart des chercheurs d'emploi ne sont pas.</p>
        <p>career-ops desk existe pour combler cet écart. C'est une petite application native qui installe career-ops, le maintient en marche et se fait discrète. Tout ce que vous faites vraiment, comme explorer les offres, les évaluer, adapter votre CV et suivre vos candidatures, se passe dans l'interface propre à career-ops.</p>
        <h2>Son lien avec career-ops</h2>
        <p>{"career-ops desk est un "}<strong>projet communautaire indépendant</strong>. Ce n'est pas un produit officiel de career-ops et il n'est pas approuvé par ses mainteneurs. Il ne fork pas career-ops et ne le modifie pas. Il télécharge une version publiée et l'exécute telle quelle.</p>
        <p>{"Une application de bureau est une piste que le mainteneur de career-ops a qualifiée de "}<em>vraie direction</em>{", et une RFC ouverte porte sur une interface stable pour en créer une ("}<a href="https://github.com/career-ops-hq/career-ops/issues/1029" rel="noopener">#1029</a>{"). Cette application a été proposée dans la "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>, en demandant où elle devrait vivre.</p>
        <h2>Les règles qu'il suit</h2>
        <ol className="step-list">
          <li><strong>Ne jamais modifier career-ops.</strong>{" Aucun correctif et aucun nouveau format de données. Il respecte le "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">contrat des couches Utilisateur/Système</a>{" de career-ops."}</li>
          <li><strong>Utiliser les propres réglages de career-ops</strong>{", comme "}<code>CAREER_OPS_ROOT</code>{", "}<code>CAREER_OPS_BROWSER_AUTODETECT</code>{", "}<code>remember-cli.mjs</code>{" et "}<code>doctor.mjs --json</code>.</li>
          <li><strong>Rester en local.</strong>{" Rien n'est hébergé, et le serveur n'écoute que sur "}<code>127.0.0.1</code>.</li>
          <li><strong>Ne rien laisser derrière soi.</strong>{" Chaque processus lancé par l'application s'arrête avec elle."}</li>
          <li><strong>Ressembler à career-ops.</strong>{" Ses design tokens, son orange, et aucune autre couleur d'accent."}</li>
        </ol>
        <h2>{"Nom & marque"}</h2>
        <p>{"Le nom « career-ops » et son identité visuelle appartiennent au mainteneur de career-ops, selon sa "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/TRADEMARK.md" rel="noopener">politique de marque</a>. Une autorisation écrite d'utiliser « career-ops desk » et l'orange a été demandée. Si elle n'est pas accordée, l'application sera renommée et recolorée.</p>
        <h2>Remerciements</h2>
        <ul>
          <li><a href="https://github.com/career-ops-hq/career-ops" rel="noopener">career-ops</a>{" par Santiago Fernández de Valderrama et ses contributeurs (MIT)"}</li>
          <li><a href="https://tauri.app" rel="noopener">Tauri</a>{", "}<a href="https://xtermjs.org" rel="noopener">xterm.js</a>{" et "}<a href="https://github.com/wez/wezterm/tree/main/pty" rel="noopener">portable-pty</a></li>
          <li>Créé par Ankit Parekh avec l'aide de Claude Code. Sous licence MIT.</li>
        </ul>
        <p><a className="btn btn-brand" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">Voir le code source sur GitHub</a></p>
      </div>
    </section>
    </>
  );
}
