/*
  Aide de l'assistant IA Claude (Anthropic, Claude Opus 5.5) pour écrire et corriger ce code.
  J'ai relu, testé et fait expliquer chaque étape.
  Prompt (demande d'aide) : « Fais le carrousel des coups de cœur de l'accueil, avec des boutons
  Précédent et Suivant, en amélioration progressive, au niveau du cours. »
*/

/*
  Carrousel des coups de cœur (page d'accueil)
  On le voit sur : https://le-de-rouge-ytalata.netlify.app/index.html

  Sans JavaScript, les cartes restent empilées : tout reste lisible.
  Avec JavaScript, sur mobile, elles défilent une par une, avec les
  boutons « Jeu précédent » et « Jeu suivant ».
*/

const liste = document.querySelector("#carrousel-coups-de-coeur");
const controles = document.querySelector(".carrousel");

if (liste && controles) {
  const boutonPrecedent = controles.querySelector(".carrousel__bouton--precedent");
  const boutonSuivant = controles.querySelector(".carrousel__bouton--suivant");

  // 1. On transforme la liste en carrousel et on affiche les boutons
  liste.classList.add("liste-cartes--carrousel");
  controles.hidden = false;

  // 2. Avancer ou reculer d'une carte (sens = 1 ou -1)
  function defiler(sens) {
    const carte = liste.querySelector(".liste-cartes__item");
    const ecart = parseFloat(getComputedStyle(liste).columnGap);
    const pas = carte.offsetWidth + ecart;

    // Si « Réduire les animations » est activé, on saute sans glisser
    const sansMouvement = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    liste.scrollBy({
      left: sens * pas,
      behavior: sansMouvement ? "auto" : "smooth",
    });
  }

  // 3. Au début, pas de « précédent » ; à la fin, pas de « suivant »
  function mettreAJourBoutons() {
    const fin = liste.scrollWidth - liste.clientWidth;
    boutonPrecedent.disabled = liste.scrollLeft <= 1;
    boutonSuivant.disabled = liste.scrollLeft >= fin - 1;
  }

  boutonPrecedent.addEventListener("click", () => defiler(-1));
  boutonSuivant.addEventListener("click", () => defiler(1));
  liste.addEventListener("scroll", mettreAJourBoutons);
  window.addEventListener("resize", mettreAJourBoutons);
  mettreAJourBoutons();
}
