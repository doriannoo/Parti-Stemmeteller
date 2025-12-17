let ctx = document.getElementById('stemmegraf').getContext('2d');
let graf = null; // Vi trenger denne for å oppdatere grafen senere

function stemme() {
    const melding = document.getElementById("melding");
    const currentUser = JSON.parse(localStorage.getItem("currentUser")); // Henter innlogget bruker

    if (!currentUser || !currentUser.idNumber) {
        melding.innerText = "Du må registrere deg for å kunne stemme.";
        return;
    }

    const id = currentUser.idNumber;
    const harStemt = JSON.parse(localStorage.getItem("harStemtAvId")) || []; // Henter hvem som har stemt

    if (harStemt.includes(id)) {
        melding.innerText = "Du har allerede stemt!";
        return;
    }

    // Registrerer stemme for valgt parti
    let parti = document.getElementById("parti").value;
    let stemmer = JSON.parse(localStorage.getItem("stemmer")) || {};
    stemmer[parti] = (stemmer[parti] || 0) + 1; // Øker antall stemmer for partiet
    localStorage.setItem("stemmer", JSON.stringify(stemmer)); // Lagrer resultatene

    // Legger til at brukeren har stemt
    harStemt.push(id);
    localStorage.setItem("harStemtAvId", JSON.stringify(harStemt));

    melding.innerText = "Takk for din stemme!";
    visStemmer(); // Oppdaterer resultatene
}

function visStemmer() {
    let stemmer = JSON.parse(localStorage.getItem("stemmer")) || {};
    let resultat = document.getElementById("resultat");
    resultat.innerHTML = "<h3>Stemmeopptelling:</h3>";

    let partier = Object.keys(stemmer); // Henter partinavnene
    let stemmetall = Object.values(stemmer); // Henter stemmetallene

    // Viser stemmetall på skjermen
    partier.forEach(parti => {
        resultat.innerHTML += `<p><strong>${parti}:</strong> ${stemmer[parti]} stemmer</p>`;
    });

    oppdaterGraf(partier, stemmetall); // Oppdaterer grafen
}

function oppdaterGraf(labels, data) {
    if (graf) {
        graf.destroy(); // Fjerner gammel graf før ny lages
    }

    let farger = {
        "Ap": "#ff0000",
        "H": "#1E90FF",
        "Sp": "#228B22",
        "FrP": "#00008B",
        "SV": "#800080"
    };

    let bakgrunnsfarger = labels.map(parti => farger[parti] || "#ccc"); // Setter farge for hvert parti

    graf = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: "Stemmeopptelling",
                data: data,
                backgroundColor: bakgrunnsfarger,
                borderColor: "#000",
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true // Starter grafen fra 0 sånn at man ikke må refreshe siden for å se resultat etter ny stemme
                }
            }
        }
    });
}

window.onload = function () {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const brukerinfo = document.getElementById("brukerinfo");

    // Viser hvem som er logget inn, eller at ingen er logget inn
    if (brukerinfo) {
        if (currentUser && currentUser.idNumber) {
            brukerinfo.innerText = "Logget inn som: " + currentUser.idNumber;
        } else {
            brukerinfo.innerText = "Du er ikke logget inn – du kan bare se resultatene.";
        }
    }

    visStemmer(); // Viser resultatene når siden lastes inn
};



window.onload = function () {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const brukerinfo = document.getElementById("brukerinfo");

    // Viser navnet og fødselsnummeret
    if (currentUser && currentUser.name && currentUser.idNumber) {
        brukerinfo.innerText = "Logget inn som: " + currentUser.name + " (" + currentUser.idNumber + ")";
    } else {

    }

    visStemmer();
};
