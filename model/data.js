const database = JSON.parse(localStorage.getItem("ilisi-db")) || {
    clients: [
        {
            id: 1,
            nom: "saida",
            prenom: "mouhssine",
            email: "mouhssinesaida259@gmail.com",
            mdp: "123456",
            solde: 1500
        },
        {
            id: 2,
            nom: "Lina",
            prenom: "lina",
            email: "lina@ilsi.ma",
            mdp: "456789",
            solde: 3000
        },
        {
            id: 3,
            nom: "Yassine",
            prenom: "Yassine",
            email: "yassine@ilsi.ma",
            mdp: "789123",
            solde: 2500
        }
    ],

    operations: [
    {
        id: 1,
        clientId: 1,
        type: "Dépôt",
        montant: 2000,
        date: "2026-12-01",
        description: "Alimentation du portefeuille"
    },
    {
        id: 2,
        clientId: 1,
        type: "Retrait",
        montant: 300,
        date: "2026-12-03",
        description: "Retrait au guichet"
    },
    {
        id: 3,
        clientId: 1,
        type: "Paiement",
        montant: 200,
        date: "2026-12-05",
        description: "Facture Internet"
    },
    {
        id: 4,
        clientId: 2,
        type: "Dépôt",
        montant: 3500,
        date: "2026-12-06",
        description: "Alimentation du portefeuille"
    },
    {
        id: 5,
        clientId: 2,
        type: "Virement envoyé",
        montant: 500,
        date: "2026-12-08",
        description: "Virement vers Yassine"
    },
    {
        id: 6,
        clientId: 3,
        type: "Dépôt",
        montant: 2000,
        date: "2026-12-07",
        description: "Alimentation du portefeuille"
    },
    {
        id: 7,
        clientId: 3,
        type: "Virement reçu",
        montant: 500,
        date: "2026-12-08",
        description: "Virement de Lina"
    }
]

};

//enreg les données dans navig
function sauvegarder() {
    localStorage.setItem("ilisi-db", JSON.stringify(database));
}

// logique metier
function verifier(email, mdp) {
    return database.clients.find(c => c.email === email && c.mdp === mdp);
}
function trouverParEmail(email) {
    return database.clients.find(c => c.email === email);
}
function trouverParId(id) {
    return database.clients.find(c => c.id === id);
}

function creerClient(nom, prenom, email, mdp) {
    if (!nom || !prenom || !email) return "Veuillez remplir tous les champs";
    if (trouverParEmail(email)) return "Cet email existe déjà";
    if (mdp.length < 6) return "Le mot de passe doit contenir au moins 6 caractères";

    database.clients.push({
        id: database.clients.length + 1,
        nom: nom, prenom: prenom, email: email, mdp: mdp, solde: 0
    });
    sauvegarder();
    return null;
}

function changerMdp(email,nouveau) {
    let client = trouverParEmail(email);
    if (!client) return "Aucun compte avec cet email";
    if (nouveau.length < 6) return "Le mot de passe doit contenir au moins 6 caractères";
    client.mdp = nouveau;
    sauvegarder();
    return null;
}
function ajouterOperation(clientId,type,montant,description) {
    database.operations.push({
        id: database.operations.length + 1,
        clientId: clientId,
        type: type,
        montant: montant,
        date: new Date().toLocaleDateString("en-CA"),
        description: description
    });
}

function deposer(client, montant, description) {
    if (montant <= 0) return "Le montant doit être positif";

    let proprietaire = trouverParId(client.id);
    proprietaire.solde += montant;
    client.solde = proprietaire.solde;

    ajouterOperation(client.id, "Dépôt", montant, description);
    sauvegarder();
    return null;
}

function retirer(client, montant, description) {
    let proprietaire = trouverParId(client.id);
    if (montant <= 0) return "Le montant doit être positif";
    if (montant > proprietaire.solde) return "Solde insuffisant";

    proprietaire.solde -= montant;
    client.solde = proprietaire.solde;

    ajouterOperation(client.id, "Retrait", montant, description);
    sauvegarder();
    return null;
}

function transferer(client,emailDestinataire,montant) {
    let expediteur = trouverParId(client.id);
    let destinataire = trouverParEmail(emailDestinataire);

    if (!destinataire){
         return "Destinataire introuvable";
    }
    if (destinataire.id === client.id){
         return "Vous ne pouvez pas vous envoyer de l'argent";
    }
    if (montant <= 0) return "Le montant doit être positif";
    if (montant > expediteur.solde) return "Solde insuffisant";

    expediteur.solde -= montant;
    destinataire.solde += montant;
    client.solde = expediteur.solde;

    ajouterOperation(expediteur.id, "Virement envoyé", montant, "Virement vers " + destinataire.nom);
    ajouterOperation(destinataire.id, "Virement reçu", montant, "Virement de " + expediteur.nom);
    sauvegarder();
    return null;
}

function operationsClient(clientId) {
    return database.operations.filter(op => op.clientId === clientId);
}

export {
    verifier, trouverParEmail, trouverParId, creerClient, changerMdp,
    deposer, retirer, transferer, operationsClient
};