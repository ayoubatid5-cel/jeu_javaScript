// Jeu 4 : Memory

// Cette fonction est déjà écrite : elle mélange les éléments d'un tableau.
// Utilisation : const cartes = melanger(tableau);
function melanger(tableau) {
  for (let i = tableau.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temporaire = tableau[i];
    tableau[i] = tableau[j];
    tableau[j] = temporaire;
  }
  return tableau;
}

// Étape 1 : créer le tableau des 12 images
let images = ["🍎", "🍌", "🍇", "🍓", "🍒", "🍍"];
let cartes = [...images, ...images];
melanger(cartes);
console.log(cartes);

// Étape 2 : créer les cartes dans la page

const grille = document.getElementById("grille");

cartes.forEach(function(image) {

  let carte = document.createElement("button");

  carte.classList.add("carte-jeu");

  carte.textContent = "?";

  carte.dataset.image = image;

  grille.appendChild(carte);

});


// Initialiser les variables

let cartesRetournees = [];
let coups = 0;
let paires = 0;
let verrouille = false;

const compteurCoups = document.getElementById("coups");
const compteurPaires = document.getElementById("paires");
const message = document.getElementById("message");


// Étape 3 : retourner une carte au clic

const toutesLesCartes = document.querySelectorAll(".carte-jeu");

toutesLesCartes.forEach(function(carte) {

  carte.addEventListener("click", function() {

    if (
      carte.classList.contains("visible") ||
      carte.classList.contains("trouvee") ||
      verrouille
    ) {
      return;
    }

    carte.textContent = carte.dataset.image;

    carte.classList.add("visible");

    cartesRetournees.push(carte);


    // Étape 4 : comparer les deux cartes retournées

    if (cartesRetournees.length === 2) {

      coups++;

      compteurCoups.textContent = coups;

      let carte1 = cartesRetournees[0];
      let carte2 = cartesRetournees[1];

      if (carte1.dataset.image === carte2.dataset.image) {

        carte1.classList.add("trouvee");
        carte2.classList.add("trouvee");

        cartesRetournees = [];

        paires++;

        compteurPaires.textContent = paires;

      } else {

        verrouille = true;

        setTimeout(function() {

          carte1.textContent = "?";
          carte2.textContent = "?";

          carte1.classList.remove("visible");
          carte2.classList.remove("visible");

          cartesRetournees = [];

          verrouille = false;

        }, 800);

      }


      // Étape 5 : afficher la fin de la partie

      if (paires === 6) {

        message.textContent = "Bravo ! Vous avez gagné !";

      }

    }

  });

});