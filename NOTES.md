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
- Hébergeur ajouté dans les mentions légales : Netlify (adresse vérifiée sur leur site). Il reste l’`action` du formulaire de contact, vu qu’il n’y a pas de serveur pour l’instant.

## Le CSS

- J’ai repris les variables de Figma avec les mêmes noms (couleurs, espacements, tailles), comme ça je retrouve tout facilement entre la maquette et le code.
- J’ai fait le mobile d’abord, puis deux paliers : 48rem pour la tablette et 64rem pour l’ordi.
- Au début j’avais utilisé `grid` pour certaines mises en page, mais en relisant le cours j’ai vu que la grille c’est au S2. J’ai tout repassé en `flex`. Petit souci : sur la page Jeux, les 6 cartes se sont retrouvées sur une seule ligne. Réglé avec `flex-wrap`.
- J’avais aussi visé des balises dans mes blocs (genre `.carte-jeu a`). Je les ai remplacées par des vraies classes BEM (`.carte-jeu__lien`), c’est plus propre et ça respecte la méthode du cours.
- Sur la page Contact, la page débordait sur le côté en mobile. Le problème venait des horaires : avec le `flex`, chaque morceau devenait un élément à part. J’ai mis le texte dans un `span` et c’est rentré dans l’ordre.
- Les animations sont courtes (200 ms) et les déplacements se coupent si la personne a activé « Réduire les animations ».

## Le défi de ma charte

- Mon défi, c’était la typographie fine. J’ai fait une lettrine sur le chapô avec `::first-letter`, et j’utilise `initial-letter` seulement si le navigateur le connaît (avec `@supports`), sinon la lettrine reste quand même correcte.
- Les titres sont équilibrés avec `text-wrap: balance`, pour éviter un mot tout seul sur la dernière ligne, et j’ai activé la césure (`hyphens: auto`) sur les textes.
- Sur ordi, la lettrine se retrouvait parfois seule sur sa ligne parce que le chapô était trop large. J’ai limité sa largeur à 40rem et ça a réglé le problème.

## L’accessibilité

- Les descriptions de photos de CONTENU.md ne correspondent pas toutes aux photos : Tchou-tchou est un train en bois (pas des dés), Duel un échiquier (pas deux joueurs), la galerie d’Archipel un gobelet de dés et un enfant au Jenga, etc. Les `alt` décrivent ce qu’on voit vraiment.
- Lien d’évitement « Aller au contenu », icônes décoratives en `aria-hidden="true"`, libellés cachés (« Courriel : », « Durée : ») là où l’icône seule porte le sens.
- Un seul `h1` par page, pas de saut de niveau de titre.

## Le poids des pages

- Photos de 1920 px (3,6 Mo au total) exportées en WebP, en 480 et 960 px de large (environ 720 Ko pour les 22 fichiers) ; `srcset` + `sizes` pour que le navigateur choisisse la plus petite utile.
- `width` et `height` sur chaque image (pas de saut de mise en page), `loading="lazy"` partout sauf la photo d’accroche (`fetchpriority="high"`).
- Plan d’accès : au départ un plan dessiné en SVG, remplacé par une carte Google Maps. L’adresse du kit (7 place des Halles) n’existe ni sur Google Maps ni sur OpenStreetMap, alors la carte montre la ville d’Audincourt sans repère précis, pour ne rien inventer. L’iframe a `loading="lazy"` : elle ne se charge que quand on arrive dessus.
- Vidéo : 5,9 Mo, ce qui reste lourd. J’ai essayé de la réduire en 960×540, mais le fichier obtenu était plus gros (13 Mo), donc j’ai gardé l’original. Grâce à `preload="metadata"`, elle n’est téléchargée que si on lance la lecture.

## Le JavaScript

- Carrousel des coups de cœur sur l’accueil : sans JavaScript, les cartes restent simplement empilées. Avec, elles défilent une par une sur mobile avec deux boutons, qui se grisent au début et à la fin.
- Si « Réduire les animations » est activé, le carrousel saute directement à la carte suivante au lieu de glisser.
- Le carrousel faisait déborder toute la page sur le côté. C’était les textes cachés pour les lecteurs d’écran qui sortaient du cadre. Corrigé avec `position: relative`.
- Visionneuse pour la demande du client (issue n° 3) : sur Lanterne et Archipel, on clique sur une photo et elle s’ouvre en grand dans un `<dialog>`, avec précédente / suivante, ✕ ou Échap pour fermer, et la légende quand il y en a une. Quand on ferme, on revient au même endroit de la fiche.
- J’ai rangé mes scripts dans `src/js/`, comme demandé dans l’issue.

## L’IA

- J’ai utilisé l’assistant Claude (Anthropic) comme un outil, surtout pour l’intégration : écrire le HTML des pages à partir de ma maquette et du contenu fourni, valider le code, intégrer la vidéo et ses sous-titres.
- Je m’en suis aussi servi dans Figma pour créer les variables et les styles, et pour décliner les wireframes, la 404 et le carrousel.
- Je m’en suis aussi servi pour le CSS et le JavaScript (carrousel, visionneuse), toujours en me faisant expliquer chaque partie.
- Mon rôle : j’ai choisi la vidéo et vérifié le résultat dans le navigateur. J’ai fait simplifier le code pour qu’il corresponde à mon niveau, et je me suis fait expliquer chaque étape pour comprendre ce que je rendais.
- Ce que j’en retiens : travailler étape par étape avec l’IA, en demandant des explications plutôt que de tout faire générer d’un coup, m’aide à avoir un meilleur rapport à l’IA. Je la vois davantage comme un outil qui m’accompagne que comme quelque chose qui fait le travail à ma place.
