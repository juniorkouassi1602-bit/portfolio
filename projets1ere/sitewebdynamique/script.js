// function qui va récupérer les données du formulaire et les afficher dans la console
function connexion(event) {
    event.preventDefault(); // Empêche le rechargement de la page

    // récupérer la valeur du champ login
    const login = document.getElementById("login").value;
    // récupérer la valeur du champ password
    const password = document.getElementById("password").value;

    // condition pour aller sur la page d'accueil si le login et le mot de passe sont corrects
    if (login === "admin" && password === "admin") {
        window.location.href = "home.html"; // redirige vers la page d'accueil
    } else {
        const errorMessage = document.getElementById("connexionErrorMessage"); // récupérer l'élément pour afficher le message d'erreur
        errorMessage.textContent = "Login ou mot de passe incorrect. Veuillez réessayer."; // afficher le message d'erreur
        errorMessage.style.display = "block"; // s'assurer que le message d'erreur est visible
    }
}

// function qui va permettre de remplir une liste déroulante avec des année de naissance de 1900 à 2026
function remplirListeAnnees() {
    const select = document.getElementById("birthYear"); // récupérer l'élément select
    for (let annee = 1900; annee <= 2026; annee++) { // boucle pour remplir la liste déroulante avec les années de 1900 à 2026
        const option = document.createElement("option"); // créer un élément option
        option.value = annee; // définir la valeur de l'option
        option.textContent = annee; // définir le texte affiché de l'option
        select.appendChild(option); // ajouter l'option à la liste déroulante
    }
}

const msgMajeur = "Vous êtes censé être ici pour assumer vos actes ??";
const msgMineur = "Vous n'avez rien à faire ici !! BB KADOM ";
const resultat = document.getElementById("resultat"); // récupérer l'élément pour afficher le message
const redirectionMessage = document.getElementById("redirectionMessage"); // récupérer l'élément pour afficher le message de redirection
// Calculer l'âge de l'utilisateur en fonction de l'année de naissance sélectionnée
function calculerAge() {
    const birthYear = document.getElementById("birthYear").value; // récupérer la valeur de l'année de naissance sélectionnée
    const currentYear = new Date().getFullYear(); // obtenir l'année actuelle
    const age = currentYear - birthYear; // calculer l'âge
    // $ est utilisé globalement pour indiquer que c'est une variable dans une chaîne de caractères, 
    // et les accolades {} sont utilisées pour évaluer l'expression à l'intérieur et l'insérer dans la chaîne de caractères.
    // Ce qui permet d'éviter de faire des concaténations de chaînes de caractères avec des variables, et rend le code plus lisible.
    // console.log(`L'âge de l'utilisateur est : ${age} ans`); // afficher l'âge dans la console

    if (age >= 18) {
        afficherMessageGreen(); // afficher le message pour les majeurs
    } else {

        const annulerRedirection = document.getElementById("annuleRedirect"); // récupérer l'élément pour le bouton d'annulation de la redirection
        // mettre le hidden en false
        annulerRedirection.hidden = false; // afficher le bouton d'annulation de la redirection
        annulerRedirection.addEventListener("click", () => { // ajouter un événement click au bouton d'annulation de la redirection
            clearTimeout(redirectionTimeout); // annuler la redirection en utilisant clearTimeout avec l'identifiant du timeout
            resultat.textContent = ""; // effacer le message affiché
            annulerRedirection.hidden = true; // cacher le bouton d'annulation de la redirection
            redirectionMessage.textContent = ""; // effacer le message de redirection
        });
        // couleur du message en rouge si l'utilisateur est mineur
        resultat.style.color = "red";
        resultat.textContent = msgMineur; // afficher le message pour les mineurs
        // ajout un message dans resultat pour indiquer que l'utilisateur va être redirigé vers la page d'accueil après 10 secondes
        
        redirectionMessage.textContent = "Vous allez être redirigé vers la page d'accueil dans 10 secondes."; // afficher le message de redirection
        // faire une redirection sur index après 10 secondes
        const redirectionTimeout = setTimeout(() => {
            window.location.href = "index.html"; // redirige vers la page d'accueil
        }, 10000);
    }
}

function afficherMessageGreen() {
    resultat.style.color = "green";
    resultat.textContent = msgMajeur;
    setTimeout(afficherMessageRed, 5000); // Appelle la fonction afficherMessageRed après 5 secondes
}

function afficherMessageRed() {
    resultat.style.color = "red";
    resultat.textContent = msgMajeur;
    setTimeout(afficherMessageYellow, 5000); // Appelle la fonction afficherMessageYellow après 5 secondes
}

function afficherMessageYellow() {
    resultat.style.color = "yellow";
    resultat.textContent = msgMajeur;
    setTimeout(afficherMessageGreen, 5000); // Appelle la fonction afficherMessageGreen après 5 secondes
}




// appeler la fonction remplirListeAnnees lorsque le DOM est chargé
document.addEventListener("DOMContentLoaded", remplirListeAnnees);

 