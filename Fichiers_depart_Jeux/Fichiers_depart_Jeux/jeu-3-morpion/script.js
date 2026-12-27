
// Jeu 3 : Morpion

// Étape 1 : créer les variables et le tableau des combinaisons
let joueur = "X";
let grille = ["", "", "", "", "", "", "", "", ""];
let partieFinie = false;

const combinaisons = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const cases = document.querySelectorAll(".case");
const message = document.getElementById("message");
const rejouer = document.getElementById("btn-rejouer");


// Étape 2 : jouer un coup au clic sur une case
cases.forEach(function(caseHTML) {

    caseHTML.addEventListener("click", function() {

        let position = caseHTML.dataset.position;

        if (grille[position] !== "" || partieFinie) {
            return;
        }

        grille[position] = joueur;
        caseHTML.textContent = joueur;


        // Étape 4 : afficher le gagnant ou le match nul
        if (verifierGagnant()) {
            partieFinie = true;
            message.textContent = "Le joueur " + joueur + " a gagné !";
        }
        else if (!grille.includes("")) {
            partieFinie = true;
            message.textContent = "Match nul !";
        }

        // Étape 5 : changer de joueur
        else {
            joueur = joueur === "X" ? "O" : "X";
            message.textContent = "Au tour du joueur " + joueur;
        }

    });

});


// Étape 3 : écrire la fonction verifierGagnant
function verifierGagnant() {

    for (let combinaison of combinaisons) {

        let a = combinaison[0];
        let b = combinaison[1];
        let c = combinaison[2];

        if (grille[a] !== "" && grille[a] === grille[b] && grille[a] === grille[c]) {
            return true;
        }
    }

    return false;
}


// Étape 6 : programmer le bouton Rejouer
rejouer.addEventListener("click", function() {

    joueur = "X";
    grille = ["", "", "", "", "", "", "", "", ""];
    partieFinie = false;

    cases.forEach(function(caseHTML) {
        caseHTML.textContent = "";
        caseHTML.classList.remove("gagnant");
    });

    message.textContent = "Au tour du X";

});



