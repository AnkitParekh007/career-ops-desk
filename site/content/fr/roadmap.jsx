
export const meta = {"title": "Feuille de route et journal des modifications · career-ops desk", "description": "Ce qui est construit, ce qui vient ensuite et ce qui a changé dans career-ops desk."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">{"Feuille de route et journal des modifications"}</p>
        <h1 className="split"><span className="split-line"><span>Construit au grand jour,</span></span><span className="split-line"><span><em>une étape à la fois.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>{"Voici où en est le projet aujourd'hui et ce qui vient ensuite. Pour le journal détaillé et les preuves de test, consultez le "}<a href="https://github.com/AnkitParekh007/career-ops-desk/blob/main/docs/status/LEAN-CHECKPOINT.md" rel="noopener">point d'étape sur GitHub</a>.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap" style={{"maxWidth":"860px"}}>
        <div className="timeline" data-stagger="">
          <article className="tl-item next">
            <span className="tl-tag">Prochainement · M3</span>
            <h3>Mises à jour depuis l'application</h3>
            <p>{"Mises à jour de career-ops en un clic via le "}<code>update-system.mjs</code>{" propre à career-ops, ainsi qu'une vérification des mises à jour de l'application elle-même."}</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">En cours</span>
            <h3>Windows, de bout en bout</h3>
            <p>L'installateur Windows est compilé sur les serveurs de GitHub et réussit un test automatisé d'installation, de lancement et de nettoyage. Un essai complet à la main de la configuration, de la connexion et des PDF sur un vrai PC Windows est la prochaine étape.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">En attente</span>
            <h3>Installateurs signés</h3>
            <p>La signature est déjà intégrée à la compilation. Elle nécessite des certificats de signature Apple et Windows, afin que macOS et Windows cessent d'afficher un avertissement au premier lancement.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">En attente</span>
            <h3>Une maison et un nom</h3>
            <p>{"Proposé aux mainteneurs de career-ops dans la "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a> : le projet devrait-il vivre dans career-ops, comme plugin, ou comme projet à part entière ? L'autorisation d'utiliser le nom a été demandée.</p>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Publié · 0.1.0</span>
            <h3>Première préversion</h3>
            <ul>
              <li>{"Installateurs macOS (Apple silicon et Intel) et Windows sur "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">GitHub Releases</a>, avec sommes de contrôle SHA-256</li>
              <li>{"Compilé et publié par la CI à partir d'un tag "}<code>desk-v*</code></li>
              <li>Non signé pour l'instant : les guides d'installation expliquent comment l'ouvrir la première fois</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Terminé · M2</span>
            <h3>Connexion, PDF, nettoyage, installateurs</h3>
            <ul>
              <li>Terminal intégré pour la connexion aux CLI d'IA (xterm.js + PTY, ConPTY sous Windows)</li>
              <li>« Connecté / Non connecté » pour Claude Code et Codex</li>
              <li>Utilisation de votre propre Chrome, Edge ou Brave pour les PDF au lieu de télécharger Chromium</li>
              <li>Job Object Windows pour qu'un plantage ne laisse jamais le serveur en marche</li>
              <li>Installateurs DMG et NSIS issus d'un seul workflow GitHub Actions, avec signature facultative</li>
              <li>Renommé career-ops desk, avec les design tokens orange de career-ops</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Terminé · M1</span>
            <h3>L'assistant de configuration</h3>
            <ul>
              <li>Téléchargement de Node.js avec vérification SHA-256, détection de git, clonage de career-ops à un tag figé</li>
              <li>Choix de votre dossier de données, avec l'organisation de dossiers et le marqueur propres à career-ops</li>
              <li>{"Détection des CLI d'IA pris en charge par career-ops, et enregistrement de votre choix avec "}<code>remember-cli.mjs</code></li>
              <li>{"Vérification de l'état via "}<code>doctor.mjs --json</code></li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Terminé · M0</span>
            <h3>Un prototype qui a prouvé que ça marche</h3>
            <p>{"Une fenêtre Tauri démarre le serveur web propre à career-ops sur un port local libre, l'affiche et l'arrête proprement, y compris après un "}<code>kill -9</code>.</p>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
