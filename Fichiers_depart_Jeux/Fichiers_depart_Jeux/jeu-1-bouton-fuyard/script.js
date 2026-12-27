// Jeu 1 : Le bouton fuyard

// Étape 1 : récupérer les éléments et créer la variable fuites
let zone = document.getElementById("zone");
let bouton = document.getElementById("fuyard");
let compteur = document.getElementById("fuites");
let message = document.getElementById("message");
let rejouer = document.getElementById("btn-rejouer");
let fuites = 0;

// Étape 2 : écrire la fonction deplacer
function deplacer() {
    let maxX = zone.clientWidth - bouton.offsetWidth;
    let maxY = zone.clientHeight - bouton.offsetHeight;
    let x = Math.random() * maxX;
    let y = Math.random() * maxY;
    bouton.style.left = x + "px";
    bouton.style.top = y + "px";
}

// Étape 3 : faire fuir le bouton au passage de la souris
bouton.addEventListener("mouseover", function() {
    fuites++;
    compteur.textContent = fuites;
    deplacer();
});

// Étape 4 : arrêter le bouton après 10 fuites
bouton.addEventListener("mouseover", function() {

    if (fuites >= 10) {
        bouton.textContent = "Je suis fatigué...";
        message.textContent = "Maintenant, tu peux m'attraper !";
    }

});

// Étape 5 : gérer la victoire et le bouton Rejouer
bouton.addEventListener("click", function() {

    if (fuites >= 10) {
        message.textContent = "Félicitations ! Vous avez gagné !";
        rejouer.style.display = "block";
    }

});

rejouer.addEventListener("click", function() {

    fuites = 0;
    compteur.textContent = 0;

    bouton.textContent = "Attrapez-moi !";

    bouton.style.left = "220px";
    bouton.style.top = "130px";

    message.textContent = "Cliquez sur le bouton bleu.";

    rejouer.style.display = "none";

});