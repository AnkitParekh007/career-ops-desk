import Link from "@/components/LocaleLink";

export const meta = {"title": "FAQ · career-ops desk docs", "description": "Réponses aux questions fréquentes sur career-ops desk."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Utilisation</p>
    <h1>FAQ</h1>
    <p className="lede">{"Des réponses rapides. Si la vôtre n'est pas ici, "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues" rel="noopener">posez la question sur GitHub</a>.</p>
    <h2 id="is-this-official-career-ops">Est-ce le career-ops officiel ?<a className="anchor" href="#is-this-official-career-ops" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Non. C'est un projet indépendant, sous licence MIT, qui exécute career-ops sans le modifier. Il a été "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">proposé aux mainteneurs de career-ops</a>.</p>
    <h2 id="does-it-change-how-career-ops-works">Modifie-t-il le fonctionnement de career-ops ?<a className="anchor" href="#does-it-change-how-career-ops-works" aria-label="Lien vers cette section">#</a></h2>
    <p>Non. Vous obtenez l'interface web propre à career-ops, avec les mêmes fonctionnalités et les mêmes fichiers. L'application se contente de l'installer, de le démarrer et de l'arrêter.</p>
    <h2 id="which-career-ops-version-does-it-use">Quelle version de career-ops utilise-t-il ?<a className="anchor" href="#which-career-ops-version-does-it-use" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Une version figée, actuellement "}<code>career-ops-v1.41.0</code>. Figer la version signifie que chaque installation obtient une version testée avec l'application. Les mises à jour depuis l'application sont la prochaine étape.</p>
    <h2 id="can-i-use-my-existing-career-ops-folder">Puis-je utiliser mon dossier career-ops existant ?<a className="anchor" href="#can-i-use-my-existing-career-ops-folder" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Oui. Choisissez-le à l'étape "}<strong>Your files</strong>{" (Vos fichiers). Voir "}<Link href="/docs/your-files/">Vos fichiers</Link>.</p>
    <h2 id="do-i-need-an-ai-subscription">Ai-je besoin d'un abonnement à une IA ?<a className="anchor" href="#do-i-need-an-ai-subscription" aria-label="Lien vers cette section">#</a></h2>
    <p>Il vous faut un CLI d'IA pour l'évaluation et l'adaptation des CV. Beaucoup proposent une offre gratuite, et career-ops prend aussi en charge les modèles locaux. L'exploration des offres et le suivi fonctionnent sans.</p>
    <h2 id="is-my-data-sent-anywhere">Mes données sont-elles envoyées quelque part ?<a className="anchor" href="#is-my-data-sent-anywhere" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Pas par l'application. career-ops récupère les offres d'emploi, et votre CLI d'IA communique avec son fournisseur, exactement comme sans l'application. Voir "}<Link href="/privacy/">Confidentialité</Link>.</p>
    <h2 id="why-the-security-warning-when-i-open-it">Pourquoi un avertissement de sécurité à l'ouverture ?<a className="anchor" href="#why-the-security-warning-when-i-open-it" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Les versions ne sont pas encore signées numériquement. Suivez le guide pour "}<Link href="/docs/install-macos/">macOS</Link>{" ou "}<Link href="/docs/install-windows/">Windows</Link>{"."}</p>
    <h2 id="does-it-work-on-linux">Fonctionne-t-il sous Linux ?<a className="anchor" href="#does-it-work-on-linux" aria-label="Lien vers cette section">#</a></h2>
    <p>Pas encore. Tauri prend en charge Linux, donc c'est possible, mais cela n'a pas été compilé ni testé.</p>
    <h2 id="why-is-it-1-6-gb-after-setup">Pourquoi fait-il 1,6 Go après la configuration ?<a className="anchor" href="#why-is-it-1-6-gb-after-setup" aria-label="Lien vers cette section">#</a></h2>
    <p>Node.js (~222 Mo), career-ops avec ses paquets et son interface web compilée (~800 Mo), et Chromium (~586 Mo). Utiliser votre propre navigateur pour les PDF économise environ 586 Mo.</p>
    <h2 id="how-do-i-uninstall">Comment le désinstaller ?<a className="anchor" href="#how-do-i-uninstall" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Consultez la section de désinstallation pour "}<Link href="/docs/install-macos/#uninstall">macOS</Link>{" ou "}<Link href="/docs/install-windows/#uninstall">Windows</Link>.</p>
    </>
  );
}
