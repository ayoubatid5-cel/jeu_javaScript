
// Jeu 2 : Attrape la taupe

// Étape 1 : récupérer les éléments et créer les variables
const trous = document.querySelectorAll('.trou');
const btnCommencer = document.getElementById('btn-commencer');
const scorehtml = document.getElementById('score');
const tempshtml = document.getElementById('temps');
const message = document.getElementById('message');

let score = 0;
let temps = 30;

let minuterieTaupe;
let minuterieTemps;


// Étape 2 : écrire la fonction deplacerTaupe
function deplacerTaupe() {

    trous.forEach(trou => trou.classList.remove('taupe'));

    let hasard = Math.floor(Math.random() * trous.length);

    trous[hasard].classList.add('taupe');

}


// Étape 3 : démarrer la partie au clic sur Commencer
btnCommencer.addEventListener("click", function() {

    clearInterval(minuterieTaupe);
    clearInterval(minuterieTemps);

    score = 0;
    temps = 30;

    scorehtml.textContent = score;
    tempshtml.textContent = temps;

    message.textContent = "Attrapez la taupe !";

    btnCommencer.disabled = true;

    minuterieTaupe = setInterval(deplacerTaupe, 800);

    minuterieTemps = setInterval(function() {

        temps--;
        tempshtml.textContent = temps;

        if (temps === 0) {
            terminerJeu();
        }

    }, 1000);

});


// Étape 4 : gérer le clic sur un trou
trous.forEach(function(trou) {

    trou.addEventListener("click", function() {

        if (trou.classList.contains("taupe") && temps > 0) {

            score++;
            scorehtml.textContent = score;

            trou.classList.remove("taupe");

        }

    });

});


// Étape 5 : arrêter la partie quand le temps est écoulé
function terminerJeu() {

    clearInterval(minuterieTaupe);
    clearInterval(minuterieTemps);

    trous.forEach(function(trou) {
        trou.classList.remove("taupe");
    });

    message.textContent = "Fin du jeu ! Votre score est : " + score;

    btnCommencer.disabled = false;

}
