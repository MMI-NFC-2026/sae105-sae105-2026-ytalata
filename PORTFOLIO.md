# Portfolio — SAÉ 105

Yanis TALATA, BUT MMI 1, groupe B2. Décembre 2026.
Compétence : Développer pour le web et les médias numériques (niveau 1).

- Le site : https://le-de-rouge-ytalata.netlify.app
- Le dépôt : MMI-NFC-2026/sae105-sae105-2026-ytalata (rendu avec le tag `v1`, commit `177a4a5`)
- La maquette : https://www.figma.com/design/iKydvpYYnhqSndSr2HN4GT

Mon client, c’était Le Dé Rouge, une ludothèque à Audincourt (kit n° 15, charte « Éditorial sobre », défi typo fine). Sur la semaine, j’ai fait la maquette, intégré les 7 pages plus une 404, ajouté le menu, le carrousel et la visionneuse, répondu aux deux demandes du client et mis le site en ligne.

## 1. Où j’en suis sur les apprentissages critiques

Je me suis fait aider par une IA pendant la semaine (c’est noté dans `NOTES.md` et en haut des fichiers), donc j’ai mis « fait avec aide » partout.

| AC | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif | Fait avec aide | 36 commits sur la semaine, par exemple `d7bf08e` « passage de grid à flex » et `27878a4` « classes BEM à la place des balises ». J’ai testé en local avec VS Code et Live Server, et j’ai validé le HTML avant le rendu : aucune erreur sur les 8 pages. J’ai fait une partie des push moi-même, et le tag `v1` a été posé avec l’aide de l’IA. |
| AC14.02 · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Fait avec aide | Dans `index.html` : `header` (l. 17), `nav` (l. 22), `main` (l. 37), les cartes en `article` dans une liste (l. 53), les étapes en `ol` (l. 96), `footer` (l. 118). La mise en page est en flex, en mobile d’abord (`css/style.css` l. 673). Pour le défi : `text-wrap: balance` (l. 116), `hyphens: auto` (l. 1594) et la lettrine avec `@supports` (l. 1612). |
| AC14.03 · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide | Le menu marche sans JS, avec `popover` (`index.html` l. 19 à 25). Le carrousel est dans `src/js/carrousel.js` (l. 25, 37, 50-51), commit `ef1f9a5`, voir capture 2. La visionneuse demandée par le client est dans `src/js/visionneuse.js` (l. 59 à 71) : elle reprend la photo, son `alt` et sa légende. Commit `c9a2588`, qui ferme l’issue n° 3, voir capture 3. Par contre, je n’ai pas encore généré de pages à partir d’un fichier de données. |
| AC14.04 · Mettre en ligne une application Web en utilisant une solution d’hébergement standard | Fait avec aide | Le site est sur Netlify, relié au dépôt GitHub (capture 1). L’adresse est dans `README.md` (l. 15) et l’hébergeur dans `mentions-legales.html` (l. 54). La 404 marche aussi en ligne dans un sous-dossier grâce aux chemins absolus (`404.html` l. 12, commit `21c875f`, capture 4). Il me manque mon propre nom de domaine. |

## 2. Captures

| 1. Le site en ligne | 2. Le carrousel |
|---|---|
| ![Accueil du site en ligne](portfolio/site-en-ligne.jpg) | ![Carrousel, première carte, flèche précédente grisée](portfolio/carrousel.jpg) |
| **3. La visionneuse** | **4. La 404 en ligne** |
| ![Photo de Lanterne ouverte en grand avec sa légende](portfolio/visionneuse.jpg) | ![Page 404 sur une fausse adresse](portfolio/page-404.jpg) |

## 3. Ma trace : repasser de grid à flex

**Quoi, quand, où.** Jeudi matin, avant de faire le CSS des autres pages, je me suis demandé si mon code suivait vraiment le cours. Sur l’accueil et le pied de page, j’avais utilisé `grid`.

**Pourquoi et comment.** Dans le cours, la grille est prévue pour le S2 (diapo 209). Au S1, on reste sur le flux et `flex`. J’ai donc tout repassé en flex, pour coller au cours et pouvoir expliquer mon code. J’ai fait section par section, en comparant l’affichage avant et après sur mobile et sur ordi. Sur la page Jeux, les 6 cartes se sont mises sur une seule ligne, et je l’ai réglé avec `flex-wrap: wrap` et `flex: 1 30%` (diapo 212). J’en ai profité pour remplacer les sélecteurs de balises comme `.carte-jeu a` par des classes BEM. Si c’était à refaire, je vérifierais ça dès le mercredi, pour éviter de tout retester.

Commits : `d7bf08e` et `27878a4`.

**Composante essentielle :** en produisant du code fonctionnel, sobre et réutilisable.

## 4. Ce que je retiens

- Relire le cours avant de coder, ça évite de revenir en arrière.
- Tester le site en ligne et pas seulement en local : ma 404 perdait son CSS dans un sous-dossier.
- Vérifier les infos réelles : l’adresse du kit n’existe pas sur Google Maps, alors j’ai mis la carte d’Audincourt plutôt que d’inventer.
- Pour le S2 : avoir un nom de domaine à temps, essayer une liste générée depuis un JSON, et faire plus de choses seul.

*Écrit avec l’aide de Claude (Anthropic) à partir de mes notes, de mes tickets et de mes commits. J’ai choisi les niveaux et relu les preuves.*
