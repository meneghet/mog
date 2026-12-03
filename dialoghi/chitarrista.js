// Chitarrista (ha solo gli sprite rivolti in giù, quindi non si gira)
NPCS.push({
  img: 'img/pg/guitar_boy.png', color: '#c0a030',
  dialog: [
    { t: "Bro scommetto che suono\nmeglio di te!",
      choices: [
        { label: "Sfidiamoci!", reply: [
          // sfida: quando chiudi questo riquadro parte la battaglia "chitarra" (qui sotto)
          { t: "Ah sì? Vediamo chi\nsuona meglio!", sfida: 'chitarra' },
        ] },
        { label: "No grazie", reply: [] },
      ] },
  ],
});

// La sua battaglia
SFIDE.chitarra = {
  nome: 'CHITARRISTA',
  // Equilibrio provato con 4000 battaglie simulate: chi sceglie le mosse a caso vince
  // circa il 46% delle volte, chi beve lo spritz solo quando serve circa il 67%.
  grinta: 38,                                 // la sua "vita": più è alta, più è difficile
  mosse: [                                    // a ogni turno ne sceglie una a caso
    { danno: [6, 10], testo: "Il chitarrista attacca\ncon un riff distorto!" },
    { danno: [5, 8], testo: "Il chitarrista fa\nuno slide pazzesco!" },
    { danno: [0, 0], testo: "Il chitarrista si mette\nad accordare..." },
  ],
  // cosa dice dopo, tornati sulla mappa
  vinci: [
    { t: "Oh vecio, che mani!\nTi ho sottovalutato.", fatto: 'band' },   // obiettivo (storia.js)
    { t: "Dai, facciamo una band.\nManca solo la sala prove..." },
    // domanda: la risposta scelta si salva in risposte.spazi (index.html)
    { t: "Ma secondo te, che posto\nmanca in città?", domanda: 'spazi',
      choices: [
        { label: "Sala prove", reply: [
          { t: "Ecco, bravo! Così non\nsuoniamo più in garage." },
        ] },
        { label: "Biblioteca", reply: [
          { t: "Mmh, un posto tranquillo\nper leggere... e per i testi!" },
        ] },
        { label: "Ludoteca", reply: [
          { t: "Giochi da tavolo? Ci sto,\nma a Monopoli vinco io." },
        ] },
        { label: "Skatepark", reply: [
          { t: "Spacca! Ci suono io\nal giorno dell'apertura." },
        ] },
      ] },
  ],
  perdi: [
    { t: "Eh, serve un po' di pratica.\nRiprova quando vuoi!" },
  ],
  scappa: [
    { t: "Ehi, dove vai?!\nFifone!" },
  ],
};
