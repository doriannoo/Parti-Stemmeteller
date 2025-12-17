function login() {
    const nameInput = document.getElementById("name").value; // Henter navn
    const emailInput = document.getElementById("email").value; // Henter e-post
    const idInput = document.getElementById("idNumber").value; // Henter fødselsnummer
    const messageBox = document.getElementById("message"); // Henter meldingsboks

    // Sjekker at alle felt er fylt ut
    if (!nameInput || !emailInput || !idInput) {
        messageBox.style.display = "block";
        messageBox.style.backgroundColor = "rgba(255, 0, 0, 0.5)";
        messageBox.style.fontSize = "12px"; // Små bokser
        messageBox.innerText = "Fyll ut navn, e-post og personnummer.";
        return;
    }

    // Sjekker at e-posten er gyldig (inneholder "@" og et gyldig domene)
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(emailInput)) {
        messageBox.style.display = "block";
        messageBox.style.backgroundColor = "rgba(255, 0, 0, 0.5)";
        messageBox.style.fontSize = "12px"; // Små bokser
        messageBox.innerText = "Vennligst skriv inn en gyldig e-post.";
        return;
    }

    // Sjekker at personnummer er 11 sifre og at de første 6 sifrene er en dato
    const datePattern = /^(\d{2})(\d{2})(\d{2})\d{5}$/; 
    if (!datePattern.test(idInput)) {
        messageBox.style.display = "block";
        messageBox.style.backgroundColor = "rgba(255, 0, 0, 0.5)";
        messageBox.style.fontSize = "12px"; // Små bokser som feilmelding
        messageBox.innerText = "Personnummer må være i formatet DDMMÅÅXXXXXXXXXX.";
        return;
    }

    // Henter fødselsdato fra de første 6 sifrene
    const birthDateStr = idInput.substring(0, 6); // DDMMÅÅ
    const day = parseInt(birthDateStr.substring(0, 2));
    const month = parseInt(birthDateStr.substring(2, 4)) - 1; // Justerer måneden til 0-basert
    const year = parseInt(birthDateStr.substring(4, 6));
    let fullYear = year + (year > 30 ? 1900 : 2000); // Gjør det til fullt år

    // Lager fødselsdato fra personnummer
    const birthDate = new Date(fullYear, month, day);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    let m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--; // Justerer alder hvis de ikke har hatt bursdag ennå
    }

    // Sjekker om bruker er over 18 år
    if (age < 18) {
        messageBox.style.display = "block";
        messageBox.style.backgroundColor = "rgba(255, 0, 0, 0.5)";
        messageBox.style.fontSize = "12px"; // Små bokser
        messageBox.innerText = "Du må være 18 år eller eldre for å logge inn.";
        return;
    }

    // Lagrer brukerinfo i localStorage
    const currentUser = { name: nameInput, email: emailInput, idNumber: idInput };
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    // Viser at innlogging er riktig
    messageBox.style.display = "block";
    messageBox.style.backgroundColor = "rgba(0, 255, 0, 0.5)";
    messageBox.style.fontSize = "12px"; // Små bokser
    messageBox.innerText = "Du er nå logget inn!";

    // Omdirigerer til resultater-siden etter  ca 1 sekund
    setTimeout(() => {
        window.location.href = "resultater.html"; // Går til resultatsiden
    }, 2000);
}
