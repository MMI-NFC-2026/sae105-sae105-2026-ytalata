# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

- Collection de variables « Charte » : 13 couleurs nommées par rôle (7 teintes distinctes), 7 espacements, 1 rayon, 2 épaisseurs, 2 polices, 6 tailles ; 11 styles de texte.
- Pièges corrigés dans les templates : coches dans une couleur hors charte, lettrine de deux tailles différentes, séparateur du pied de page dans une teinte à part, écart de 20 px hors échelle dans le menu.
- Bordure des champs : la bordure des cartes (#D6D0C4) n’a que 1,4:1 de contraste, donc variable à part `bordure/champ` (#57534C, 7,1:1).
- Après le retour du jalon : composants « Carte jeu » et « Carte partenaire » avec propriétés, plan d’accès dessiné, lettrine étendue aux chapôs de jeux et contact.

## Le HTML

- Huit pages : les sept du kit et la 404. En-tête, navigation et pied de page identiques partout, page courante marquée par `aria-current="page"`.
- Une structure par rôle : `header`, `nav` (principale, fil d’Ariane, pied de page), `main`, `footer`, `address` pour les coordonnées ; cartes en `article` dans une liste ; étapes en `ol` ; infos pratiques en `dl` ; témoignage et citation en `figure` + `blockquote` + `figcaption`.
- Le chapô reste un seul paragraphe : la lettrine sera faite en CSS (`::first-letter`), jamais en coupant le texte comme dans Figma.
- Filtres et recherche de la 404 : de vrais `form method="get"`, qui marchent sans JavaScript.
- Formulaire de contact : `type="email"` et `type="tel"` (bon clavier sur mobile), `autocomplete`, `required` pour les messages d’erreur du navigateur.
- Typographie de CONTENU.md conservée : espace insécable avant « : » et dans les guillemets, espace fine insécable avant « ; », « ? » et « € ».
- Validation : aucune erreur. Le validateur a seulement signalé que le numéro de téléphone pouvait se couper en fin de ligne sur mobile. J’ai remplacé les espaces par des `&nbsp;`, une solution que je ne connaissais pas.
- Vidéo : je n’ai pas trouvé de vidéo d’1 min 20 sur Pexels, la plupart durent entre 20 et 30 secondes. J’ai choisi celle de Pavel Danilyuk (25 s), qui correspond bien au thème, et j’ai corrigé la légende pour indiquer la vraie durée. Comme elle n’a pas de son, les sous-titres décrivent ce qu’on voit à l’écran.
- À faire : l’hébergeur dans les mentions légales (quand le site sera en ligne), l’`action` du formulaire de contact (pas de serveur pour l’instant).

## Le CSS

## Le défi de ma charte

## L’accessibilité

- Les descriptions de photos de CONTENU.md ne correspondent pas toutes aux photos : Tchou-tchou est un train en bois (pas des dés), Duel un échiquier (pas deux joueurs), la galerie d’Archipel un gobelet de dés et un enfant au Jenga, etc. Les `alt` décrivent ce qu’on voit vraiment.
- Lien d’évitement « Aller au contenu », icônes décoratives en `aria-hidden="true"`, libellés cachés (« Courriel : », « Durée : ») là où l’icône seule porte le sens.
- Un seul `h1` par page, pas de saut de niveau de titre.

## Le poids des pages

- Photos de 1920 px (3,6 Mo au total) exportées en WebP, en 480 et 960 px de large (environ 720 Ko pour les 22 fichiers) ; `srcset` + `sizes` pour que le navigateur choisisse la plus petite utile.
- `width` et `height` sur chaque image (pas de saut de mise en page), `loading="lazy"` partout sauf la photo d’accroche (`fetchpriority="high"`).
- Plan d’accès en SVG (1 Ko).
- Vidéo : 5,9 Mo, ce qui reste lourd. J’ai essayé de la réduire en 960×540, mais le fichier obtenu était plus gros (13 Mo), donc j’ai gardé l’original. Grâce à `preload="metadata"`, elle n’est téléchargée que si on lance la lecture.

## Le JavaScript

## L’IA

- J’ai utilisé l’assistant Claude (Anthropic) comme un outil, surtout pour l’intégration : écrire le HTML des pages à partir de ma maquette et du contenu fourni, valider le code, intégrer la vidéo et ses sous-titres.
- Je m’en suis aussi servi dans Figma pour créer les variables et les styles, et pour décliner les wireframes, la 404 et le carrousel.
- Mon rôle : j’ai choisi la vidéo et vérifié le résultat dans le navigateur. J’ai fait simplifier le code pour qu’il corresponde à mon niveau, et je me suis fait expliquer chaque étape pour comprendre ce que je rendais.
- Ce que j’en retiens : travailler étape par étape avec l’IA, en demandant des explications plutôt que de tout faire générer d’un coup, m’aide à avoir un meilleur rapport à l’IA. Je la vois davantage comme un outil qui m’accompagne que comme quelque chose qui fait le travail à ma place.
