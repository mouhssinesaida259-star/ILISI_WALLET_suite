// ILISI Wallet - page d'accueil

import { trouverParId, deposer, retirer, transferer, operationsClient }
 from "../model/data.js";

const clientSession = JSON.parse(sessionStorage.getItem("clientcourant"));
if (!clientSession) {
    window.location.href = "index.html";
}
const user = trouverParId(clientSession.id);
const titulaire = document.querySelector("#titulaire");
titulaire.textContent = user.nom + " " + user.prenom;

const titulaireCarte = document.querySelector(".carte-solde .cb-bas span");
titulaireCarte.textContent = user.nom + " " + user.prenom;

const avatar = document.querySelector(".avatar");
avatar.textContent = user.nom.charAt(0);

// solde et devise
const solde = document.querySelector("#solde");
const devise = document.querySelector("#devise");
const deviseAffichee = document.querySelector("#devise-affichee");

devise.addEventListener("change", afficherSolde);
function afficherSolde() {
    let valeur = user.solde;
    if (devise.value === "EUR") {
        valeur = user.solde / 10.8;
    }
    if (devise.value === "USD") {
        valeur = user.solde / 9.3;
    }
    solde.textContent = valeur.toFixed(2);
    deviseAffichee.textContent = devise.value;
}
afficherSolde();

// historique et total
const historique = document.querySelector("#historique");
const total = document.querySelector("#total");
const totalDepots = document.querySelector("#total-depots");
const totalRetraits = document.querySelector("#total-retraits");
const nbOperations = document.querySelector("#nb-operations");

function afficherOperations() {
    const operations = operationsClient(user.id);
    let sommeDepots = 0;
    let sommeRetraits = 0;
    historique.innerHTML = "";

    for (const operation of operations) {
        const ligne = document.createElement("li");
        const texte = document.createElement("span");
        const somme = document.createElement("span");
        texte.textContent = operation.date + " - " + operation.description;

        if (operation.type === "Dépôt" || operation.type === "Virement reçu") {
            sommeDepots = sommeDepots + operation.montant;
            somme.textContent = "+" + operation.montant + " MAD";
            somme.className = "depot";
        } else {
            sommeRetraits = sommeRetraits + operation.montant;
            somme.textContent = "-" + operation.montant + " MAD";
            somme.className = "retrait";
        }

        ligne.appendChild(texte);
        ligne.appendChild(somme);
        historique.appendChild(ligne);
    }

    totalDepots.textContent = sommeDepots.toFixed(2);
    totalRetraits.textContent = sommeRetraits.toFixed(2);
    nbOperations.textContent = operations.length;
    total.textContent = (sommeDepots - sommeRetraits).toFixed(2);
}
afficherOperations();

//depot et retirer
const formOperation = document.querySelector("#form-operation");
const typeOperation = document.querySelector("#type-operation");
const montant = document.querySelector("#montant");
const libelle = document.querySelector("#libelle");
const messageOperation = document.querySelector("#message-operation");

formOperation.addEventListener("submit", effectuerOperation);
function effectuerOperation(e) { // e (event recu par la fct)
    e.preventDefault();
    const valeur = Number(montant.value);
    if (valeur <= 0) {
        messageOperation.textContent = "Montant invalide";
        return;
    }

    let resultat;
    if (typeOperation.value === "depot") {
        resultat = deposer(user, valeur, libelle.value || "Dépôt");
    } else {
        resultat = retirer(user, valeur, libelle.value || "Retrait");
    }

    if (resultat) {
        messageOperation.textContent = resultat;
        return;
    }
    messageOperation.textContent = "Opération effectuée";
    formOperation.reset();
    afficherSolde();
    afficherOperations();
}


// virement
const formVirement = document.querySelector("#form-virement");
const destinataire = document.querySelector("#destinataire");
const montantVirement = document.querySelector("#montant-virement");
const messageVirement = document.querySelector("#etat-virement");

formVirement.addEventListener("submit", effectuerVirement);
function effectuerVirement(e) {
    e.preventDefault();
    const valeur = Number(montantVirement.value);
    if (valeur <= 0) {
        messageVirement.textContent = "Montant invalide";
        return;
    }
    const erreur = transferer(user, destinataire.value, valeur);
    if (erreur) {
        messageVirement.textContent = erreur;
        return;
    }
    messageVirement.textContent = "Virement effectué";
    formVirement.reset();
    afficherSolde();
    afficherOperations();
}


//decon
const btnDeconnexion = document.querySelector("#btn-deconnexion");
btnDeconnexion.addEventListener("click", deconnecter);
function deconnecter() {
    sessionStorage.removeItem("clientcourant");
    window.location.href = "index.html";
}
