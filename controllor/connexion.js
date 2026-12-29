// ILISI Wallet - page de connexion


/*let input_email=document.querySelector("#email"); 
let input_mdp=document.querySelector("#mdp"); 
let btn_connexion=document.querySelector("#btn-connexion"); 


let client={
  email: "zakaria@ilsi.ma",
  mdp:"123456"
} 


btn_connexion.addEventListener("click",callback); 
function callback(){
  let email=input_email.value;
  let mdp =input_mdp.value;
  if(email==client.email && mdp==client.mdp){
    
    window.location.href="accueil.html";
  }
  else{
   
    let errormsg=document.createElement("p"); 
      errormsg.textContent="email or password incorrect"; 
let papa=document.querySelector("#message-erreur"); 
    papa.appendChild(errormsg);
  }
}*/

import {  verifier, trouverParEmail, creerClient, changerMdp} 
from "../model/data.js";

let input_email = document.querySelector("#email");
let input_mdp = document.querySelector("#mdp");
let btn_connexion = document.querySelector("#btn-connexion");
let btn_afficher = document.querySelector("#btn-afficher-mdp");
let lien_oubli = document.querySelector("#lien-oubli");
let lien_inscription = document.querySelector("#lien-inscription");
let message = document.querySelector("#message-erreur");


// connx 
btn_connexion.addEventListener("click", connecter);
function connecter() {
  let email = input_email.value;
  let mdp = input_mdp.value;
  let currentUser = verifier(email,mdp);

  if (currentUser) {
     sessionStorage.setItem("clientcourant",JSON.stringify(currentUser));
    window.location.href = "accueil.html";
  } else {
    message.textContent = "email or password incorrect";
  }
}


// affichage de mdp
btn_afficher.addEventListener("click", afficherMdp);
function afficherMdp() {
  if (input_mdp.type == "password") {
    input_mdp.type = "text";
    btn_afficher.textContent = "Masquer";
  } else {
    input_mdp.type = "password";
    btn_afficher.textContent = "Afficher";
  }
}

// creer cpmt
lien_inscription.addEventListener("click", creerCompte);
function creerCompte(e) {
  e.preventDefault();
  let nom = prompt("Votre nom :");
  if (nom == null) return;
  let prenom = prompt("Votre prénom :");
  if (prenom == null) return;
  let email = prompt("Votre adresse e-mail :");
  if (email == null) return;
  let mdp = prompt("Choisissez un mot de passe (6 caractères minimum) :");
  if (mdp == null) return;

  let erreur = creerClient(nom, prenom, email, mdp);
  if (erreur) {
    message.textContent = erreur;
  } else {
    message.textContent = "Compte créé, connectez-vous";
  }
}

// mdp oublie
lien_oubli.addEventListener("click", motDePasseOublie);
function motDePasseOublie(e) {
  e.preventDefault();
  let email = prompt("Votre adresse e-mail :");
  if (email == null) return;

  if (!trouverParEmail(email)) {
    message.textContent = "Aucun compte avec cet e-mail";
    return;
  }

  let nouveau = prompt("Nouveau mot de passe (6 caractères minimum) :");
  if (nouveau == null) return;

  let erreur = changerMdp(email, nouveau);
  if (erreur) {
    message.textContent = erreur;
  } else {
    message.textContent = "Mot de passe modifié";
  }
}