let listeVoitures = [
    {
        marque: "Peugeot",
        modele: "2008",
        annee: 2024,
        prix: 25000,
        photo: "voitures/peugeot.webp",
        indisponibleInitial: false,
        cliqueParClient: false
    },
    {
        marque: "Citroën",
        modele: "C3 Aircross",
        annee: 2024,
        prix: 23000,
        photo: "voitures/citroen.webp",
        indisponibleInitial: true,   // déjà indisponible : cadre rouge
        cliqueParClient: false
    },
    {
        marque: "Opel",
        modele: "Corsa",
        annee: 2023,
        prix: 18000,
        photo: "voitures/opel.webp",
        indisponibleInitial: false,
        cliqueParClient: false
    },
    {
        marque: "Škoda",
        modele: "Fabia",
        annee: 2023,
        prix: 17000,
        photo: "voitures/skoda.webp",
        indisponibleInitial: true,   // déjà indisponible : cadre rouge
        cliqueParClient: false
    }
];

// Fonction de recherche : renvoie les voitures dont la marque ou le modèle contient le texte
function chercherVoitures(texte) {
    let recherche = texte.toLowerCase();
    return listeVoitures.filter(voiture =>
        (voiture.marque + " " + voiture.modele).toLowerCase().includes(recherche)
    );
}

// Affiche la grille (avec une liste en paramètre, par défaut toutes les voitures)
function afficherVoitures(liste = listeVoitures) {
    let conteneur = document.getElementById("grille-voitures");
    conteneur.innerHTML = "";

    for (let i = 0; i < liste.length; i++) {
        let voiture = liste[i];
        let index = listeVoitures.indexOf(voiture); // vrai numéro dans la liste complète

        let classeCSS = "";
        if (voiture.cliqueParClient === true) {
            classeCSS = "clique-absent";      // voile rouge
        } else if (voiture.indisponibleInitial === true) {
            classeCSS = "deja-absent";        // cadre rouge
        }

        conteneur.innerHTML += `
            <div class="carte">
                <div class="image-container ${classeCSS}" onclick="changerEtat(${index})">
                    <img src="${voiture.photo}" alt="${voiture.marque} ${voiture.modele}">
                </div>
                <div class="infos">
                    <h3>${voiture.marque} ${voiture.modele}</h3>
                    <p>Année : ${voiture.annee}</p>
                    <p>Prix : ${voiture.prix} €</p>
                </div>
            </div>
        `;
    }
}

// Clic sur une photo : on inverse l'état
function changerEtat(index) {
    listeVoitures[index].cliqueParClient = !listeVoitures[index].cliqueParClient;
    afficherVoitures(chercherVoitures(document.getElementById("search-input").value));
}

// Barre de recherche : met à jour la grille à chaque lettre
document.getElementById("search-input").addEventListener("input", (e) => {
    afficherVoitures(chercherVoitures(e.target.value));
});

// Premier affichage
afficherVoitures();