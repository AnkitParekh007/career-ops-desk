import Link from "@/components/LocaleLink";

export const meta = {"title": "Dépannage · career-ops desk docs", "description": "Solutions aux problèmes courants de career-ops desk : échecs d'installation, serveur qui ne démarre pas, connexion et PDF."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Utilisation</p>
    <h1>Dépannage</h1>
    <p className="lede">La plupart des problèmes apparaissent dans le journal. Commencez par là, puis cherchez votre symptôme ci-dessous.</p>
    <h2 id="find-the-logs">Trouver les journaux<a className="anchor" href="#find-the-logs" aria-label="Lien vers cette section">#</a></h2>
    <ul>
      <li><strong>Dans l'application :</strong>{" Aide → Show Logs Folder (macOS) ou menu de l'application → Show Logs Folder (Windows)."}</li>
      <li><strong>Pendant la configuration :</strong>{" ouvrez "}<strong>Details</strong>{" (Détails) sous n'importe quelle étape pour voir le journal en direct."}</li>
      <li><strong>Sur le disque :</strong>{" "}<code>engine.log</code>{" dans "}<code>~/Library/Logs/app.careerdesk.desktop/</code>{" (macOS) ou "}<code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code>{" (Windows)."}</li>
    </ul>
    <h2 id="install-step">Étape d'installation<a className="anchor" href="#install-step" aria-label="Lien vers cette section">#</a></h2>
    <h3 id="node-js-download-fails-or-checksum-mismatch">Le téléchargement de Node.js échoue ou indique « checksum mismatch »<a className="anchor" href="#node-js-download-fails-or-checksum-mismatch" aria-label="Lien vers cette section">#</a></h3>
    <p>{"Le téléchargement a été interrompu ou altéré en chemin. Cliquez à nouveau sur "}<strong>Install everything</strong>{" (Tout installer). Si vous êtes derrière un proxy d'entreprise, essayez un autre réseau."}</p>
    <h3 id="git-isn-t-found-after-installing-it">git est introuvable après son installation<a className="anchor" href="#git-isn-t-found-after-installing-it" aria-label="Lien vers cette section">#</a></h3>
    <p>{"Cliquez sur "}<strong>Check again</strong>{" (Vérifier à nouveau). Sous Windows, s'il reste introuvable, quittez et rouvrez l'application pour qu'elle prenne en compte le nouveau "}<code>PATH</code>.</p>
    <h3 id="career-ops-install-fails-during-npm">{"L'installation de career-ops échoue pendant "}<code>npm</code><a className="anchor" href="#career-ops-install-fails-during-npm" aria-label="Lien vers cette section">#</a></h3>
    <p>{"Il s'agit généralement d'un problème réseau passager. Cliquez à nouveau sur "}<strong>Install everything</strong>{" : les étapes terminées sont ignorées. Vérifiez que vous disposez d'environ 1,6 Go d'espace libre."}</p>
    <h3 id="chromium-download-is-slow-or-fails">Le téléchargement de Chromium est lent ou échoue<a className="anchor" href="#chromium-download-is-slow-or-fails" aria-label="Lien vers cette section">#</a></h3>
    <p>{"Utilisez plutôt votre propre navigateur (voir "}<Link href="/docs/pdfs/">{"PDF et navigateurs"}</Link>).</p>
    <h2 id="opening-career-ops">Ouvrir career-ops<a className="anchor" href="#opening-career-ops" aria-label="Lien vers cette section">#</a></h2>
    <h3 id="the-web-server-exited-before-it-was-ready">« The web server exited before it was ready »<a className="anchor" href="#the-web-server-exited-before-it-was-ready" aria-label="Lien vers cette section">#</a></h3>
    <p>{"Ouvrez les journaux et regardez les dernières lignes. Les causes courantes sont une installation incomplète (relancez "}<strong>Install everything</strong>{") ou un manque d'espace disque."}</p>
    <h3 id="the-web-server-did-not-become-ready-within-2-minutes">« The web server did not become ready within 2 minutes »<a className="anchor" href="#the-web-server-did-not-become-ready-within-2-minutes" aria-label="Lien vers cette section">#</a></h3>
    <p>{"Le premier démarrage après une installation peut être lent sur les machines plus anciennes. Cliquez à nouveau sur "}<strong>Open career-ops</strong>{" (Ouvrir career-ops). Si cela se reproduit, joignez le journal à un ticket."}</p>
    <h3 id="the-window-is-blank">La fenêtre est vide<a className="anchor" href="#the-window-is-blank" aria-label="Lien vers cette section">#</a></h3>
    <p>{"Appuyez sur "}<kbd>⌘</kbd>{" "}<kbd>R</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>R</kbd>{" pour recharger. Sous Windows, assurez-vous que WebView2 est installé (voir "}<Link href="/docs/install-windows/">Installer sur Windows</Link>).</p>
    <h2 id="sign-in">Connexion<a className="anchor" href="#sign-in" aria-label="Lien vers cette section">#</a></h2>
    <h3 id="not-signed-in-even-though-i-signed-in">« Not signed in » alors que je me suis connecté<a className="anchor" href="#not-signed-in-even-though-i-signed-in" aria-label="Lien vers cette section">#</a></h3>
    <p>{"Cliquez sur "}<strong>Check again</strong>{". Certains CLI n'enregistrent les identifiants qu'à la fin de leur commande de connexion. Si vous vous êtes connecté via votre navigateur, assurez-vous que le panneau du terminal affiche "}<strong>Finished</strong>{" (Terminé)."}</p>
    <h3 id="my-cli-isn-t-listed-as-installed">Mon CLI n'apparaît pas comme installé<a className="anchor" href="#my-cli-isn-t-listed-as-installed" aria-label="Lien vers cette section">#</a></h3>
    <p>{"L'application recherche dans les mêmes dossiers que career-ops. Si vous avez installé le CLI à un endroit inhabituel, réinstallez-le avec son installateur officiel, puis cliquez sur "}<strong>Check again</strong>.</p>
    <h2 id="start-fresh">Repartir de zéro<a className="anchor" href="#start-fresh" aria-label="Lien vers cette section">#</a></h2>
    <p>Quittez l'application et supprimez son dossier de données (<code>~/Library/Application Support/app.careerdesk.desktop</code>{" ou "}<code>%APPDATA%\app.careerdesk.desktop</code>). La configuration se relancera la prochaine fois. Votre dossier de fichiers n'est pas touché.</p>
    <h2 id="still-stuck">Toujours bloqué ?<a className="anchor" href="#still-stuck" aria-label="Lien vers cette section">#</a></h2>
    <p><a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">Ouvrez un ticket</a>{" en indiquant votre système, ce sur quoi vous avez cliqué et les 30 dernières lignes de "}<code>engine.log</code>. Retirez d'abord toute information personnelle.</p>
    </>
  );
}
