// ILISI Wallet - page d'accueil

const user = JSON.parse(sessionStorage.getItem("clientcourant"));
console.log(user.nom);
// recuperation des elements dom 
const titulaire = document.querySelector("#titulaire"); 
titulaire.textContent = user.nom + " " + user.prenom;
//document.querySelector("#solde").textContent = getSolde(user.id);
//document.querySelector("#devise-affichee").textContent = "MAD";
let solde = document.querySelector("#solde");
solde.textContent = user.solde;

//Afficher le devise
let devise = document.querySelector("#devise-affichee");
devise.textContent = "MAD";

//Afficher la premiere lettre dans l'avatar
//".avatar"	une classe	<span class="avatar">
let avatar = document.querySelector(".avatar");
avatar.textContent = user.prenom[0];

//Afficher le titulaire dans la carte
let titulaireCarte = document.querySelector("#titulaire-carte");
console.log(titulaireCarte);
titulaireCarte.textContent = user.nom + " " + user.prenom;

//Déconnexion
let btn_deconnexion = document.querySelector("#btn-deconnexion")
btn_deconnexion.addEventListener("click",deconnexion); 
function deconnexion(){
        sessionStorage.removeItem("clientcourant")
        window.location.href="../view/index.html";
    }