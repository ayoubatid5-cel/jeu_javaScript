// Jeu 7 : Snake

// Étape 1 : créer les 225 cases de la grille
const grille = document.getElementById("grille");

for (let i = 0; i < 225; i++) {
    let caseHTML = document.createElement("div");
    caseHTML.classList.add("case");
    grille.appendChild(caseHTML);
}

// Étape 2 : créer les variables du jeu
let serpent = [
    { x: 7, y: 7 },
    { x: 6, y: 7 },
    { x: 5, y: 7 }
];

let direction = { x: 1, y: 0 };

let pomme = { x: 10, y: 7 };

let score = 0;
let intervalle;
let vitesse = 200;
let partieFinie = false;

const scoreHTML = document.getElementById("score");
const message = document.getElementById("message");
const bouton = document.getElementById("btn-commencer");

const cases = document.querySelectorAll(".case");

// Étape 3 : écrire la fonction dessiner
function dessiner() {

    cases.forEach(c => {
        c.classList.remove("serpent", "tete", "pomme");
    });

    serpent.forEach((morceau, index) => {

        let numero = morceau.y * 15 + morceau.x;

        cases[numero].classList.add("serpent");

        if (index === 0) {
            cases[numero].classList.add("tete");
        }
    });

    let numeroPomme = pomme.y * 15 + pomme.x;
    cases[numeroPomme].classList.add("pomme");
}

// Étape 4 : changer de direction avec les flèches
document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowUp" && direction.y !== 1) {
        direction = { x: 0, y: -1 };
    }

    else if (event.key === "ArrowDown" && direction.y !== -1) {
        direction = { x: 0, y: 1 };
    }

    else if (event.key === "ArrowLeft" && direction.x !== 1) {
        direction = { x: -1, y: 0 };
    }

    else if (event.key === "ArrowRight" && direction.x !== -1) {
        direction = { x: 1, y: 0 };
    }

});

// Étape 5 : écrire la fonction avancer
function avancer() {

    let tete = serpent[0];

    let nouvelleTete = {
        x: tete.x + direction.x,
        y: tete.y + direction.y
    };

    serpent.unshift(nouvelleTete);

    if (nouvelleTete.x === pomme.x && nouvelleTete.y === pomme.y) {
        score++;
        scoreHTML.textContent = score;

        placerPomme();

    } else {
        serpent.pop();
    }

    dessiner();
}

// Étape 6 : gérer la pomme et la défaite
function placerPomme() {

    do {
        pomme = {
            x: Math.floor(Math.random() * 15),
            y: Math.floor(Math.random() * 15)
        };

    } while (serpent.some(m =>
        m.x === pomme.x && m.y === pomme.y
    ));
}

// Étape 7 : démarrer la partie au clic sur Commencer
bouton.addEventListener("click", function() {

    clearInterval(intervalle);

    serpent = [
        { x: 7, y: 7 },
        { x: 6, y: 7 },
        { x: 5, y: 7 }
    ];

    direction = { x: 1, y: 0 };

    pomme = { x: 10, y: 7 };

    score = 0;
    scoreHTML.textContent = score;

    partieFinie = false;

    message.textContent = "Bonne chance !";

    dessiner();

    intervalle = setInterval(avancer, vitesse);

});