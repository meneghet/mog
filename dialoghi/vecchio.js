// Vecchio che guarda il mare
NPCS.push({
  img: 'img/pg/old_man.png', color: '#40a040',
  dialog: [
    { t: "Ah qua ghe gera e piscine\nma i ga cavà tutto..." },
    { t: "Tò, ti vol un gratta e vinci?\nGhe ne go massa.",
      choices: [
        { label: "Certo!", reply: [
          // sorte: vinci con probabilità p (0.25 = 25%), poi continua con "si" o con "no"
          // fatto: obiettivo per il finale (storia.js), conta qualunque sia il risultato
          { t: "*gratta gratta gratta*", fatto: 'gratta', sorte: { p: 0.25,
            si: [
              { t: "Casso! Ti ga vinto\nsinquanta euro!" },
              { t: "Varda ti che cueo...\nmi no vinso mai gnente!" },
            ],
            no: [
              { t: "Gnente, come sempre.\nI xe tuti ladri, te lo digo mi!" },
            ] } },
        ] },
        { label: "No grazie", reply: [
          { t: "Ti ga ragion, xe\nschei butài via." },
        ] },
      ] },
  ],
});
