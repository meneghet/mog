// Ragazza che guarda i fiori
NPCS.push({
  img: 'img/pg/girl_2.png', color: '#c04040',
  verso: 3,                                   // da ferma guarda a destra
  dialog: [
    { t: "Sto lavorando all'orto\ncittadino, mi dai una mano?",
      choices: [
        { label: "Certo!", reply: [
          { t: "Grazie mille! Con due mani\nin più si fa prima." },
        ] },
        { label: "Ora non posso", reply: [
          { t: "Nessun problema!\nPassa quando vuoi." },
        ] },
      ] },
  ],
});
