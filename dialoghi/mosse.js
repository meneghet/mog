// Le tue mosse in battaglia (menu 2x2: le prime due sopra, le altre due sotto)
GRINTA = 30;                                  // la tua "vita"
MOSSE = [
  // danno [min, max]; mira = probabilità di colpire (0.7 = 70%), se manca dice "stecca"
  { nome: 'Assolo', danno: [8, 12], mira: 0.7,
    testo: "Attacchi con un assolo!", stecca: "Stecca! Non ha effetto." },
  { nome: 'Accordi', danno: [4, 7],
    testo: "Suoni un bel giro\ndi accordi." },
  // cura [min, max]; usi = quante volte si può usare in una battaglia
  { nome: 'Spritz', cura: [8, 12], usi: 2,
    testo: "Bevi uno spritz.\nTi senti meglio!",
    // brillo: per i prossimi "turni" attacchi, mira x0.5 (anche gli Accordi possono sbagliare)
    brillo: { turni: 2, mira: 0.5,
      testo: "...ma ti gira un po'\nla testa. Sei brillo!",
      sbaglia: "Sei brillo! Sbagli\ntutte le note.",
      passa: "Ti è passata la sbronza." } },
  { nome: 'Scappa', scappa: true },
];
