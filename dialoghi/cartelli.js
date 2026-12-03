// Cartelli e porte: si leggono come i dialoghi (stesso formato, anche con scelte e sorte).
// azione: 'entrare' cambia la scritta in basso in "Tocca PARLA per entrare".
// La posizione si mette in modalità modifica (tasto C) con Ctrl+clic: il numero
// (C1, C2...) è l'ordine qui sotto. Quelli nuovi vanno aggiunti in fondo.

// C1: cartello vicino all'orto (5,14)
CARTELLI.push({
  dialog: [
    { t: "Orto cittadino" },
    { t: "Vuoi collaborare? Benvenuto!" },
  ],
});

// C2: porta della casa in alto a destra (15,7)
CARTELLI.push({
  azione: 'entrare',
  dialog: [
    { t: "Bussi alla porta..." },
    { t: "Da una finestra urlano:\n«Non compriamo niente!»" },
  ],
});

// C3: porta dell'edificio grande in basso (16,13)
CARTELLI.push({
  azione: 'entrare',
  dialog: [
    { t: "La scuola è chiusa." },
    { t: "Beh, è domenica." },
  ],
});

// C4: porta della casa a sinistra, vicino al chitarrista (6,7)
CARTELLI.push({
  azione: 'entrare',
  dialog: [
    { t: "Sulla porta c'è scritto:\nSALA PROVE" },
    { t: "Sotto, un foglio ingiallito:\nCHIUSO PER LAVORI" },
  ],
});

// C5: cartello sulla staccionata sotto la scuola (16,16)
CARTELLI.push({
  dialog: [
    { t: "SCUOLA\nOrario: dal lunedì al sabato,\ndalle 8 alle 13." },
  ],
});

// C6 e C7: uscita dal sentiero in alto (12,0) e (13,0), stesso messaggio.
// Non c'è nessun cartello disegnato: scatta quando provi a uscire.
const USCITA = {
  azione: 'uscire',
  dialog: [
    { t: "Meglio non allontanarsi\ndalla città, per ora." },
  ],
};
CARTELLI.push(USCITA, USCITA);
