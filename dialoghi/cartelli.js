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

// C2: porta della casa a destra (15,7)
CARTELLI.push({
  azione: 'entrare',
  dialog: [
    { t: "È chiuso a chiave." },
    { t: "Da dentro si sente qualcuno\nche prova la chitarra..." },
  ],
});

// C3: porta dell'edificio grande (16,13)
CARTELLI.push({
  azione: 'entrare',
  dialog: [
    { t: "Sulla porta c'è scritto:\nSALA PROVE COMUNALE" },
    { t: "Sotto, un foglio ingiallito:\nCHIUSO PER LAVORI" },
  ],
});

// C4: porta della casa a sinistra (6,7)
CARTELLI.push({
  azione: 'entrare',
  dialog: [
    { t: "Bussi alla porta..." },
    { t: "Da una finestra urlano:\n«Non compriamo niente!»" },
  ],
});
