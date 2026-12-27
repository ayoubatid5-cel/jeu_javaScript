// Jeu 5 : Simon

// Étape 1 : récupérer les éléments et créer les variables
const boutons = document.querySelectorAll(".couleur");
const niveauHTML = document.getElementById("niveau");
const message = document.getElementById("message");
const commencer = document.getElementById("btn-commencer");

let sequence = [];
let position = 0;
let joueurPeutJouer = false;
let niveau = 0;

// Étape 2 : écrire la fonction allumer
function allumer(couleur) {

    let bouton = document.querySelector('[data-couleur="' + couleur + '"]');

    bouton.classList.add("allume");

    setTimeout(function() {
        bouton.classList.remove("allume");
    }, 400);

}

// Étape 3 : écrire la fonction montrerSequence
function montrerSequence() {

    joueurPeutJouer = false;

    sequence.forEach(function(couleur, i) {

        setTimeout(function() {
            allumer(couleur);
        }, i * 700);

    });

    setTimeout(function() {
        joueurPeutJouer = true;
        message.textContent = "À votre tour !";
    }, sequence.length * 700);

}

// Étape 4 : écrire la fonction nouveauNiveau
function nouveauNiveau() {

    let couleurs = ["rouge", "vert", "bleu", "jaune"];

    let hasard = Math.floor(Math.random() * couleurs.length);

    sequence.push(couleurs[hasard]);

    niveau++;

    niveauHTML.textContent = niveau;

    position = 0;

    montrerSequence();

}

// Étape 5 : vérifier le clic du joueur
boutons.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        if (!joueurPeutJouer) {
            return;
        }

        let couleur = bouton.dataset.couleur;

        allumer(couleur);

        if (couleur === sequence[position]) {

            position++;

            if (position === sequence.length) {

                joueurPeutJouer = false;

                message.textContent = "Bravo ! Niveau suivant";

                setTimeout(function() {
                    nouveauNiveau();
                }, 800);

            }

        } else {

            // Étape 6 : gérer la défaite
            joueurPeutJouer = false;

            message.textContent = "Perdu ! Niveau atteint : " + niveau;

        }

    });

});

// Étape 6 : gérer la défaite et le bouton Commencer
commencer.addEventListener("click", function() {

    sequence = [];

    position = 0;

    niveau = 0;

    joueurPeutJouer = false;

    niveauHTML.textContent = niveau;

    message.textContent = "Mémorisez la séquence !";

    nouveauNiveau();

});