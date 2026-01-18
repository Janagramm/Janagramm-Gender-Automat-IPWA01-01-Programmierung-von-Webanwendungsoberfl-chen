// ----------------------------
// Beispieltexte
// ----------------------------
const beispieltexte = {
    1: `1. Lieferumfang prüfen  
Der Benutzer kontrolliert zunächst, ob alle Bauteile vollständig sind. Dazu gehören das Hauptgerät, zwei Befestigungsschrauben und das Anschlusskabel.
2. Gerät montieren  
Der Installateur setzt den Regler in die Aussparung und fixiert ihn.
3. Erstkonfiguration  
Der Nutzer stellt Zeit, Datum und Temperatur ein.`,

    2: `1. Vorbereitung  
Der Besitzer schaltet die Wasserzufuhr ab und legt sich alle Werkzeuge bereit.
2. Filtergehäuse öffnen  
Der Servicetechniker löst den Deckel und entnimmt den Filtereinsatz.
3. Neuen Filter einsetzen  
Der Anwender setzt den neuen Einsatz ein und verschraubt alles wieder.`,

    3: `1. Update vorbereiten  
Der Anwender lädt die Datei herunter und verbindet den Datenlogger mit dem Rechner.
2. Update-Modus starten  
Der Bediener öffnet das Programm und startet die Aktualisierung.
3. Abschluss  
Der Nutzer prüft die neue Firmware-Version.`
};


// ----------------------------
// Beispieltexte in Textarea laden
// ----------------------------
document.querySelectorAll(".menu-list li").forEach((li, index) => {
    li.addEventListener("click", () => {
        // Aktive Markierung aktualisieren
        document.querySelectorAll(".menu-list li").forEach(li => li.classList.remove("is-active"));
        li.classList.add("is-active");

        const textarea = document.getElementById("text-input");
        textarea.value = beispieltexte[index + 1]; // index 0=Text1, 1=Text2 ...
    });
});


// ----------------------------
// Gender-Regeln
// ----------------------------
function genderText(text) {
    const replacements = [
        ["Der", "Der oder die"],
        ["Benutzer", "Benutzer*in"],
        ["Nutzer", "Nutzer*in"],
        ["Anwender", "Anwender*in"],
        ["Besitzer", "Besitzer*in"],
        ["Techniker", "Techniker*in"],
        ["Bediener", "Bediener*in"],
        ["Installateur", "Installateur*in"],
        ["Servicetechniker", "Servicetechniker*in"]
    ];

    let result = text;

    replacements.forEach(([mask, gender]) => {
        const regex = new RegExp("\\b" + mask + "\\b", "g");
        result = result.replace(regex, gender);
    });

    return result;
}


// ----------------------------
// Button: Text gendern
// ----------------------------
if (document.getElementById("gender-button")){
    document.getElementById("gender-button").addEventListener("click", () => {
        const input = document.getElementById("text-input").value.trim();

        if (input.length === 0) {
            document.getElementById("text-output").textContent = "Bitte zuerst einen Text eingeben.";
            return;
        }

        const output = genderText(input);
        document.getElementById("text-output").textContent = output;
    });
}


const navbarHTML = `
<nav class="navbar is-light" role="navigation" aria-label="main navigation">
    <div class="container">
        <div class="navbar-brand">
            <a class="navbar-item" href="/">
                <strong class="is-size-4">LOGO</strong>
                <img src="logo.png" width="100px">
            </a>
            
            <a role="button" class="navbar-burger" aria-label="menu" aria-expanded="false">
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
            </a>
        </div>
        <div class="navbar-menu">
            <div class="navbar-start">
                <a class="navbar-item" href="index.html">Home</a>
                <a class="navbar-item" href="about.html">Über uns</a>
                <a class="navbar-item" href="contact.html">Kontakt</a>
            </div>
        </div>
    </div>
</nav>`;
const footerHTML = `
<div class="content has-text-centered">
    <p>
        <strong>Text-Gender-Tool</strong> &copy; 2026 Unser Unternehmen <br> Die Seite nutzt das CSS-Framework bulma (<a href="https://bulma.io/">https://bulma.io/</a>)
    </p>
    <p>
        <a href="contact.html">Impressum</a> | <a href="#" onclick="alert(\'IHRE DATEN SIND NUN GESICHERT.. VERTRAUEN SIE UNS, DENN WIR VERTRAUEN AUCH IHNEN.\');">Datenschutz</a>
    </p>
</div>`;
document.getElementById('navbar').innerHTML = navbarHTML;
document.getElementById('footer').innerHTML = footerHTML;

// Burger Menü :).. hmm lecker! Burgermenü nur auf kleinen Bildschirmen.
document.querySelector('.navbar-burger').addEventListener('click', function() {
    this.classList.toggle('is-active');
    document.querySelector('.navbar-menu').classList.toggle('is-active');
});

