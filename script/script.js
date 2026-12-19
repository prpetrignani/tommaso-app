// Legge il numero gestendo sia il punto che la virgola
function getVal(id) {
    const el = document.getElementById(id);
    if (!el) return 0;
    const raw = el.value.replace(',', '.');
    const val = parseFloat(raw);
    return isNaN(val) ? 0 : val;
}

// Formatta il risultato evitando decimali sporchi
function formatta(num) {
    return Number.isInteger(num) ? num : parseFloat(num.toFixed(4));
}

// Funzione principale di calcolo
function calcola() {
    const prod8 = getVal('riga6') * getVal('riga7');
    document.getElementById('riga8').value = formatta(prod8);

    const prod12 = getVal('riga10') * getVal('riga11');
    document.getElementById('riga12').value = formatta(prod12);

    const prod16 = getVal('riga14') * getVal('riga15');
    document.getElementById('riga16').value = formatta(prod16);

    const totale = getVal('riga3') +
        getVal('riga4') +
        prod8 +
        prod12 +
        prod16 +
        getVal('riga17') +
        getVal('riga18') +
        getVal('riga19') +
        getVal('riga20') +
        getVal('riga21');

    document.getElementById('riga22').value = formatta(totale);
}

// Attiva il ricalcolo istantaneo su qualsiasi inserimento
const inputs = document.querySelectorAll('.input-calc');
inputs.forEach(input => {
    ['input', 'keyup', 'change'].forEach(evento => {
        input.addEventListener(evento, calcola);
    });
    input.addEventListener('focus', function () {
        this.select();
    });
});