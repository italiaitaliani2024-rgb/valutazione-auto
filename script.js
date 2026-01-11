function inviaWhatsApp() {
    const marca = document.getElementById("marca").value.trim();
    const modello = document.getElementById("modello").value.trim();
    const anno = document.getElementById("anno").value.trim();
    const km = document.getElementById("km").value.trim();
    const telefono = document.getElementById("telefono").value.trim();

    // Controllo minimo dei campi
    if (!marca || !modello || !anno || !km || !telefono) {
        alert("Per favore compila tutti i campi prima di inviare la richiesta.");
        return;
    }

    // INSERISCI QUI IL TUO NUMERO (senza +, con prefisso paese)
    const numeroWhatsApp = "393396014579"; // esempio: 393331234567

    const messaggio = 
`Richiesta valutazione auto:

Marca: ${marca}
Modello: ${modello}
Anno: ${anno}
Km: ${km}
Telefono: ${telefono}

Messaggio inviato dal form valutazioni.`;

    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(messaggio)}`;

    window.open(url, "_blank");
}
