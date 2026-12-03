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
    // Arriva dopo tutte e due le risposte di sopra.
    // domanda: la risposta scelta si salva in risposte.eventi (index.html)
    { t: "Ma dime ti: che festa ghe\nvoria in sto paese morto?", domanda: 'eventi',
      choices: [
        { label: "Sagra", reply: [
          { t: "Polenta e baccalà!\nAltro che piscine." },
        ] },
        { label: "Cinema all'aperto", reply: [
          { t: "Co la sdraio soto le stele...\nme ricordo da zovane, sì." },
        ] },
        { label: "Mercatino", reply: [
          { t: "Bon, cussì vendo tuti i\ngratta e vinci che go!" },
        ] },
        { label: "Torneo di briscola", reply: [
          { t: "Ah, qua te sbaraco tuti!\nPorta i schei, eh." },
        ] },
      ] },
  ],
});
