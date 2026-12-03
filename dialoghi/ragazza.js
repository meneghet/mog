// Ragazza che guarda i fiori: fissata con l'orto, dà un nome alle piante e ci parla.
// Gentile sempre, un po' svampita.
NPCS.push({
  img: 'img/pg/girl_2.png', color: '#c04040',
  verso: 3,                                   // da ferma guarda a destra
  dialog: [
    // apertura diversa a caso, metà delle volte l'una e metà l'altra
    { t: "Shh! Sto parlando\ncoi pomodori.", sorte: { p: 0.5,
      si: [
        { t: "Questo è Gianni, quello è\nAlberto. Alberto è timido." },
      ],
      no: [
        { t: "Il vecchio là parla ancora\ndelle piscine? Altro che\npiscine, ci vuole un orto!" },
      ] } },
    { t: "Sto lavorando all'orto\ncittadino, mi dai una mano?",
      choices: [
        { label: "Certo!", reply: [
          { t: "Davvero?! Che bello!\nPrima però un piccolo test." },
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
          { t: "Sei dei nostri! La paga\nè in zucchine, eh." },
        ] },
        { label: "Ora non posso", reply: [
          { t: "Nessun problema!\nPassa quando vuoi." },
          { t: "Ah, se passi di qui\nsaluta Alberto. Ci tiene." },
        ] },
      ] },
  ],
});
