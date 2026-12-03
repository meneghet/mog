// Ragazza che guarda i fiori: fissata con l'orto, dà un nome alle piante e ci parla.
// Gentile sempre, un po' svampita.
NPCS.push({
  img: 'img/pg/girl_2.png', color: '#c04040',
  verso: 3,                                   // da ferma guarda a destra
  dialog: [
    { t: "Shh! Sto parlando\ncoi pomodori." },
    { t: "Sto lavorando all'orto\ncittadino, mi dai una mano?",
      choices: [
        // Alberto lo presenta solo a chi accetta: a chi rifiuta lo nomina
        // come se lo conoscessero tutti (è svampita, è voluto)
        { label: "Certo!", reply: [
          { t: "Davvero?! Che bello!\nTi presento la squadra." },
          { t: "Questo è Gianni, quello è\nAlberto. Alberto è timido." },
          { t: "Prima però un piccolo test." },
          { t: "D'estate, quanta acqua\nvuole il basilico?",
            choices: [
              { label: "Tanta, ogni giorno", reply: [
                { t: "Esatto! Si vede che\nhai il pollice verde." },
              ] },
              { label: "Poca, ogni tanto", reply: [
                { t: "Mmh, no: morirebbe\ndi sete, poverino." },
                { t: "Ma non fa niente,\nimparerai!" },
              ] },
              { label: "Gli canto qualcosa", reply: [
                { t: "...Sai che non è sbagliato?\nAlberto apprezza molto." },
              ] },
            ] },
          { t: "Sei dei nostri! La paga\nè in zucchine, eh.", fatto: 'orto' },   // obiettivo (storia.js)
        ] },
        { label: "Ora non posso", reply: [
          { t: "Nessun problema!\nPassa quando vuoi." },
          { t: "Ah, se passi di qui\nsaluta Alberto. Ci tiene." },
        ] },
      ] },
    // Arriva dopo tutte e due le risposte di sopra.
    // domanda: la risposta scelta si salva in risposte.attivita (index.html)
    { t: "Senti, i pomodori chiedono:\nche corso faresti in città?", domanda: 'attivita',
      choices: [
        { label: "Ceramica", reply: [
          { t: "Che bello! Così facciamo\ni vasi per le piantine." },
        ] },
        { label: "Uncinetto", reply: [
          { t: "Un berrettino per Alberto!\nD'inverno ha freddo." },
        ] },
        { label: "Scacchi", reply: [
          { t: "Gianni gioca benissimo.\nNon muove mai, però." },
        ] },
        { label: "Fumetti", reply: [
          { t: "Ne facciamo uno sull'orto!\nAlberto vuole fare l'eroe." },
        ] },
        { label: "Bricolage", reply: [
          { t: "Ci serve proprio una\ncasetta per gli attrezzi!" },
        ] },
      ] },
  ],
});
