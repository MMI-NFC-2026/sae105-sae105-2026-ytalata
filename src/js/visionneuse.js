/*
  Aide de l'assistant IA Claude (Anthropic, Claude Opus 5.5) pour écrire et corriger ce code.
  J'ai relu, testé et fait expliquer chaque étape.
  Prompt (demande d'aide) : la demande du client de l'issue n° 3 (« Voir les jeux en grand »),
  copiée telle quelle : ouvrir les photos des fiches en grand, avec précédente,
  suivante, fermer et la légende.
*/

/*
  Visionneuse de photos (demande du client, issue n° 3)
  On la voit sur : https://le-de-rouge-ytalata.netlify.app/lanterne.html
  et https://le-de-rouge-ytalata.netlify.app/archipel.html

  Sans JavaScript, les photos restent simplement dans la fiche.
  Avec JavaScript, chaque photo devient un bouton : on la touche,
  elle s'ouvre en grand par-dessus la page, avec sa légende.
  « Précédente » et « Suivante » passent d'une photo à l'autre,
  ✕ (ou Échap) referme et ramène au même endroit de la fiche.
*/

const visionneuse = document.querySelector(".visionneuse");
const photos = document.querySelectorAll(".figure__image, .galerie__image");

if (visionneuse && photos.length > 0) {
  const grandeImage = visionneuse.querySelector(".visionneuse__image");
  const legende = visionneuse.querySelector(".visionneuse__legende");
  const boutonPrecedent = visionneuse.querySelector(".visionneuse__bouton--precedent");
  const boutonSuivant = visionneuse.querySelector(".visionneuse__bouton--suivant");
  const boutonFermer = visionneuse.querySelector(".visionneuse__bouton--fermer");
  let position = 0;

  // 1. Afficher la photo n° « numero » dans la visionneuse
  function afficher(numero) {
    // Après la dernière on revient à la première, et inversement
    position = (numero + photos.length) % photos.length;
    const photo = photos[position];

    grandeImage.src = photo.src;
    grandeImage.alt = photo.alt;
    grandeImage.width = photo.width;
    grandeImage.height = photo.height;

    // La légende : seulement si la photo en a une (figcaption)
    const figure = photo.closest("figure");
    const texte = figure ? figure.querySelector("figcaption") : null;
    legende.textContent = texte ? texte.textContent : "";
    legende.hidden = !texte;
  }

  // 2. Chaque photo de la fiche est mise dans un bouton
  photos.forEach((photo, numero) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "photo-agrandir";
    bouton.setAttribute("aria-label", "Voir en grand : " + photo.alt);
    photo.before(bouton);
    bouton.append(photo);

    bouton.addEventListener("click", () => {
      afficher(numero);
      visionneuse.showModal();
    });
  });

  // 3. Les trois boutons de la visionneuse
  boutonPrecedent.addEventListener("click", () => afficher(position - 1));
  boutonSuivant.addEventListener("click", () => afficher(position + 1));
  boutonFermer.addEventListener("click", () => visionneuse.close());

  // 4. Au clavier : flèches gauche et droite (Échap ferme déjà tout seul)
  visionneuse.addEventListener("keydown", (evenement) => {
    if (evenement.key === "ArrowLeft") afficher(position - 1);
    if (evenement.key === "ArrowRight") afficher(position + 1);
  });
}
