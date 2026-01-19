// 1. Les données JSON (copie tout ton JSON ici)
const data = [
    // ... COLLE TON JSON ICI (Je ne le remets pas pour faire court) ...
    // Exemple pour tester si tu ne copies pas tout tout de suite :
    {
       "Marques": [
           { "Bieres": [{ "NomMarque": "Leffe", "Version": "Blonde" }] },
           { "Bieres": [{ "NomMarque": "Chimay", "Version": "Bleue" }] }
       ]
    }
];

// 2. Extraction des bières (Aplatir le JSON pour avoir une simple liste)
let listeBieres = [];

// On parcourt les Brasseries
data.forEach(brasserie => {
    if (brasserie.Marques) {
        // On parcourt les Marques
        brasserie.Marques.forEach(marque => {
            if (marque.Bieres) {
                // On parcourt les Bières
                marque.Bieres.forEach(biere => {
                    // On vérifie que la bière a un nom (certains objets sont vides dans ton json)
                    if (biere.NomMarque) {
                        // On crée le nom complet (ex: "Leffe Blonde")
                        let nomComplet = biere.NomMarque;
                        if (biere.Version) {
                            nomComplet += " " + biere.Version;
                        }
                        listeBieres.push(nomComplet.trim());
                    }
                });
            }
        });
    }
});

// 3. Variables globales du jeu
const zoneAffichage = document.getElementById('zoneAffichage');
const inputProposition = document.getElementById('txtProposition');
const hiddenInput = document.getElementById('txtBiere');
const messageResultat = document.getElementById('messageResultat');

// 4. Initialisation des écouteurs d'événements
document.getElementById('cmdBiere').addEventListener('click', genererBiere);
document.getElementById('cmdProposer').addEventListener('click', verifierProposition);

// Gestion des boutons voyelles (on utilise la classe commune)
document.querySelectorAll('.voyelle').forEach(bouton => {
    bouton.addEventListener('click', function() {
        revelerVoyelle(this.value);
    });
});

// 5. Fonctions du jeu

function genererBiere() {
    // Réinitialisation du style
    inputProposition.value = "";
    inputProposition.className = ""; 
    messageResultat.textContent = "";
    
    // Choisir une bière au hasard
    const randomIndex = Math.floor(Math.random() * listeBieres.length);
    const biereChoisie = listeBieres[randomIndex];
    
    // Stocker la réponse dans le champ caché
    hiddenInput.value = biereChoisie;
    
    // Afficher les cases vides
    afficherCases(biereChoisie);
}

function afficherCases(mot) {
    zoneAffichage.innerHTML = ''; // Vider la zone
    
    // Pour chaque caractère du nom de la bière
    for (let char of mot) {
        let div = document.createElement('div');
        div.classList.add('lettre-box');
        
        if (char === ' ') {
            // Si c'est un espace, on met un espace vide sans fond
            div.style.background = 'transparent';
            div.style.boxShadow = 'none';
            div.innerHTML = '&nbsp;';
        } else if (/[^a-zA-Z]/.test(char)) {
            // Si c'est un chiffre ou caractère spécial (ex: ' ou -), on l'affiche direct
            div.textContent = char;
        } else {
            // Sinon c'est une lettre à cacher
            div.textContent = char; // La vraie lettre
            div.classList.add('etreCachee'); // La classe qui la rend transparente
        }
        
        zoneAffichage.appendChild(div);
    }
}

function revelerVoyelle(voyelle) {
    const cases = document.querySelectorAll('.lettre-box');
    
    cases.forEach(div => {
        // On compare la lettre dans la case (en majuscule) avec la voyelle cliquée
        // normalize et replace servent à gérer les accents (é -> e)
        const lettreDansLaCase = div.textContent.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
        
        if (lettreDansLaCase === voyelle.toUpperCase()) {
            // On enlève la classe qui cache la lettre
            div.classList.remove('etreCachee');
            div.classList.add('vert'); // Petit effet visuel
            // On retire l'effet vert après 500ms
            setTimeout(() => div.classList.remove('vert'), 500);
        }
    });
}

function verifierProposition() {
    const proposition = inputProposition.value.trim().toLowerCase();
    const solution = hiddenInput.value.trim().toLowerCase();
    
    if (proposition === "") return;

    if (proposition === solution) {
        // GAGNÉ
        inputProposition.className = "vert"; // Utilisation de ta classe CSS
        messageResultat.style.color = "#28a745";
        messageResultat.innerHTML = "<h3>Bravo ! Santé ! 🍻</h3>";
        
        // On révèle tout le mot
        document.querySelectorAll('.lettre-box').forEach(div => {
            div.classList.remove('etreCachee');
            div.classList.add('vert');
        });
        
    } else {
        // PERDU
        inputProposition.className = "rouge"; // Utilisation de ta classe CSS
        messageResultat.style.color = "#dc3545";
        messageResultat.textContent = "Ce n'est pas ça, essaie encore !";
        
        // On remet le champ blanc après 1 seconde pour rejouer
        setTimeout(() => {
            inputProposition.className = "";
        }, 1000);
    }
}