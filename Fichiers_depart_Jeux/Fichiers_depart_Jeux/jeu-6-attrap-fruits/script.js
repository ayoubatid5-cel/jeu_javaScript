// Jeu 6 : Attrape les fruits


// Étape 1 : récupérer les éléments HTML
const panier = document.getElementById("panier");
const fruit = document.getElementById("fruit");

const scoreHTML = document.getElementById("score");
const viesHTML = document.getElementById("vies");
const message = document.getElementById("message");
const commencer = document.getElementById("commencer");


// Étape 2 : créer les variables
let score = 0;
let vies = 3;

let panierX = 160;
let fruitX = 0;
let fruitY = 0;

let intervalle;
let vitesse = 4;


// Étape 3 : déplacer le panier avec le clavier
document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowLeft") {
        panierX -= 20;
    }

    else if (event.key === "ArrowRight") {
        panierX += 20;
    }

    if (panierX < 0) {
        panierX = 0;
    }

    if (panierX > 320) {
        panierX = 320;
    }

    panier.style.left = panierX + "px";

});


// Étape 4 : faire tomber le fruit
function tomberFruit() {

    fruitY += vitesse;

    fruit.style.top = fruitY + "px";


    // Étape 5 : vérifier si le fruit est attrapé
    if (fruitY >= 360) {

        if (fruitX + 40 >= panierX && fruitX <= panierX + 80) {

            score++;

            scoreHTML.textContent = score;


            // Bonus : augmenter la vitesse chaque 5 points
            if (score % 5 === 0) {
                vitesse++;
            }

        }

        else {

            vies--;

            viesHTML.textContent = vies;

        }


        // Étape 5 : créer un nouveau fruit
        fruitX = Math.floor(Math.random() * 361);
        fruitY = 0;

        fruit.style.left = fruitX + "px";
        fruit.style.top = fruitY + "px";


        // Étape 6 : vérifier la fin de la partie
        if (vies === 0) {

            clearInterval(intervalle);

            message.textContent = "Perdu ! Score : " + score;

        }

    }

}


// Étape 6 : programmer le bouton Commencer
commencer.addEventListener("click", function() {

    clearInterval(intervalle);

    score = 0;
    vies = 3;

    panierX = 160;
    fruitX = Math.floor(Math.random() * 361);
    fruitY = 0;

    vitesse = 4;

    scoreHTML.textContent = score;
    viesHTML.textContent = vies;

    panier.style.left = panierX + "px";
    fruit.style.left = fruitX + "px";
    fruit.style.top = "0px";

    message.textContent = "Attrapez les fruits !";

    intervalle = setInterval(tomberFruit, 20);

});