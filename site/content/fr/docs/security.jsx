
export const meta = {"title": "Modèle de sécurité et de confidentialité · career-ops desk docs", "description": "Comment career-ops desk limite ce que le contenu web peut faire, gère les identifiants et vérifie les téléchargements."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Sous le capot</p>
    <h1>{"Modèle de sécurité et de confidentialité"}</h1>
    <p className="lede">L'application exécute un serveur web local et affiche du contenu web, elle trace donc une frontière nette entre sa propre page de configuration et tout le reste.</p>
    <h2 id="only-the-setup-page-can-call-rust">Seule la page de configuration peut appeler Rust<a className="anchor" href="#only-the-setup-page-can-call-rust" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Les autorisations IPC de Tauri s'appliquent uniquement au fichier "}<code>index.html</code>{" intégré, et se limitent à "}<code>core</code>{", "}<code>dialog:allow-open</code>{" et "}<code>opener:default</code>{". La page de career-ops, servie depuis "}<code>127.0.0.1</code>{", n'a "}<strong>aucun</strong>{" accès aux commandes de l'application."}</p>
    <h2 id="navigation-guard">Garde de navigation<a className="anchor" href="#navigation-guard" aria-label="Lien vers cette section">#</a></h2>
    <p>{"La fenêtre ne peut afficher que les pages propres à l'application et le serveur de boucle locale. Tout autre lien, y compris "}<code>target="_blank"</code>{" et "}<code>window.open</code>, s'ouvre à la place dans votre navigateur par défaut.</p>
    <h2 id="local-only">Strictement local<a className="anchor" href="#local-only" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Le serveur est lié à "}<code>127.0.0.1</code>{" sur un port libre choisi au hasard. Rien n'écoute sur votre réseau, et rien n'est hébergé."}</p>
    <h2 id="credentials">Identifiants<a className="anchor" href="#credentials" aria-label="Lien vers cette section">#</a></h2>
    <ul>
      <li>La connexion est le fonctionnement propre à votre CLI, dans un vrai terminal. L'application ne lit, ne stocke ni ne transmet ce que vous saisissez.</li>
      <li>Les vérifications de connexion n'utilisent que le code de sortie et le résultat analysé. Leur sortie n'est jamais enregistrée.</li>
      <li>L'application ne demande jamais de mots de passe, de clés d'API ni de jetons.</li>
    </ul>
    <h2 id="verified-pinned-downloads">Téléchargements vérifiés et figés<a className="anchor" href="#verified-pinned-downloads" aria-label="Lien vers cette section">#</a></h2>
    <ul>
      <li>Les archives Node.js sont vérifiées par rapport à des valeurs SHA-256 intégrées à l'application avant d'être décompressées.</li>
      <li>career-ops est cloné à un tag de version fixe, et non à une branche mouvante.</li>
    </ul>
    <h2 id="builds">Compilations<a className="anchor" href="#builds" aria-label="Lien vers cette section">#</a></h2>
    <p>Les installateurs sont compilés à partir de ce dépôt public par GitHub Actions, si bien que chacun peut lire le workflow. La signature du code (notarisation Apple et Authenticode Windows) est déjà en place et s'activera dès que des certificats seront ajoutés.</p>
    <h2 id="reporting-a-problem">Signaler un problème<a className="anchor" href="#reporting-a-problem" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Vous avez trouvé une faille de sécurité ? Merci d'utiliser le "}<a href="https://github.com/AnkitParekh007/career-ops-desk/security/advisories/new" rel="noopener">signalement privé de vulnérabilité</a>{" de GitHub plutôt qu'un ticket public."}</p>
    </>
  );
}
