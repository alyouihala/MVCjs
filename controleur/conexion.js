import { verifier } from "../model/data.js";
import { getSolde } from "../model/data.js";

let input_email=document.querySelector("#email"); 
let input_mdp=document.querySelector("#mdp"); 
let btn_connexion=document.querySelector("#btn-connexion"); 

btn_connexion.addEventListener("submit",connexion); 

function connexion(e){
  let email=input_email.value;
  let mdp =input_mdp.value;
  let currentUser=verifier(email, mdp);
  if(currentUser){
        sessionStorage.setItem("clientcourant",JSON.stringify(currentUser));
        window.location.href="../view/accueil.html";
    }
  else{
   
    let errormsg=document.createElement("p"); 
      errormsg.textContent="email or password incorrect"; 
let papa=document.querySelector("#message-erreur"); 
    papa.appendChild(errormsg);
  }
}
