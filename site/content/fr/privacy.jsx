
export const meta = {"title": "Confidentialité · career-ops desk", "description": "Ce que career-ops desk et ce site font, et ne font pas, avec vos données."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Confidentialité</p>
        <h1 className="split"><span className="split-line"><span>Court, car</span></span><span className="split-line"><span><em>il y a peu à dire.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <h2>L'application</h2>
        <ul>
          <li><strong>Pas de comptes, pas d'analyse d'audience, pas de télémétrie.</strong>{" L'application n'a pas de serveurs propres."}</li>
          <li><strong>Vos fichiers restent dans le dossier que vous choisissez</strong>, sur votre ordinateur.</li>
          <li>
            <strong>L'utilisation du réseau</strong>
{" se limite à l'installation et à ce que fait career-ops lui-même : "}            <ul>
              <li>pendant l'installation : téléchargement de Node.js (nodejs.org), clonage de career-ops (GitHub), installation des paquets (npm) et, en option, de Chromium (CDN de Playwright) ;</li>
              <li>pendant l'utilisation : tout ce que fait career-ops, comme récupérer des offres d'emploi, et tout ce que votre CLI d'IA envoie à son fournisseur.</li>
            </ul>
          </li>
          <li><strong>Identifiants.</strong>{" La connexion à l'IA est le fonctionnement propre à votre CLI. L'application ne lit, ne stocke et n'enregistre jamais vos identifiants. Pour afficher « Connecté », elle vérifie uniquement si la commande d'état du CLI réussit."}</li>
          <li><strong>Les journaux</strong>{" restent sur votre ordinateur (Aide → Afficher le dossier des journaux)."}</li>
        </ul>
        <h2>Ce site web</h2>
        <ul>
          <li>{"Il est hébergé sur GitHub Pages, donc GitHub traite votre visite selon "}<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">sa déclaration de confidentialité</a>.</li>
          <li>Les polices et tous les scripts sont servis depuis ce site. Rien n'est chargé depuis Google ou un autre tiers.</li>
          <li>Il n'y a ni cookies, ni outils d'analyse, ni traceurs. Votre choix de thème clair/sombre est enregistré uniquement dans le stockage local de votre navigateur.</li>
        </ul>
      </div>
    </section>
    </>
  );
}
