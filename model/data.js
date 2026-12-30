const database = {
    clients: [
        {
            id: 1,
            nom: "Alyoui",
            prenom: "Hala",
            email: "hala@ilsi.ma",
            mdp: "123456",
            solde: 2500,
            devise: "USD"
        },
        {
            id: 2,
            nom: "Jinane",
            prenom: "Habouza",
            email: "jinane@ilsi.ma",
            mdp: "654321",
            solde: 1000,
            devise: "MAD"
        },
        {
            id: 3,
            nom: "Chaimae",
            prenom: "Alyoui",
            email: "chaimae@ilsi.ma",
            mdp: "111111",
            solde: 3500,
            devise: "EUR"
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
        description: "Virement vers Chaimae"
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
        description: "Virement de Jinane"
    }
]

};


// logique metier


function verifier(email, mdp){
    let client =database.clients.find(c=>c.email===email && c.mdp===mdp);
    return client;
}

function getSolde(clientId){
    let client = database.clients.find(c=>c.id === clientId);
    return client.solde;
}

export {verifier,getSolde}