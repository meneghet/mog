// Titolo, intro e finale.
// Il finale parte dalla strada che esce dalla città (cartelli C6 e C7 in cartelli.js),
// ma solo dopo aver fatto tutti gli "obiettivi". Un obiettivo si segna su un riquadro
// di dialogo con fatto: 'nome' e conta quando chiudi quel riquadro
// (vedi ragazza.js, vecchio.js e chitarrista.js).
STORIA = {
  titolo: "Titolo da definire",              // massimo 18 caratteri, si scrive in grande

  // appena premi "inizia"
  intro: [
    { t: "Domenica mattina.\nSei appena tornato in città." },
    { t: "Sembra tutto uguale...\nma qualcosa è cambiato." },
  ],
  // dopo l'intro, diverse da telefono e da computer
  istruzioni: {
    tocco: [{ t: "Tocca dove vuoi andare.\nTocca le persone per parlarci." }],
    tastiera: [{ t: "Frecce o clic per muoverti,\nZ o clic per parlare." }],
  },

  obiettivi: ['orto', 'gratta', 'band'],

  // quando provi a uscire dalla città
  uscita: {
    presto: [
      { t: "Meglio non andare via\nsubito..." },
      { t: "Magari potresti parlare\ncon gli altri, prima." },
    ],
    // dopo "presto" dice il primo obiettivo che manca, come aiuto
    suggerimenti: {
      orto: { t: "La ragazza dell'orto\ncercava una mano." },
      gratta: { t: "Il vecchio vicino al lago\nvoleva offrirti qualcosa." },
      band: { t: "Il chitarrista aspetta\nancora che tu lo batta." },
    },
    pronto: [
      { t: "Hai salutato tutti.\nÈ ora di andare." },
    ],
  },

  // la scena finale: lo schermo si scurisce sulla casella finaleVista (l'orto)
  finaleVista: [6, 13],
  finale: [
    { t: "Prima di andare ti volti\nun'ultima volta." },
    { t: "Dall'orto arriva musica: il\nchitarrista ha trovato una band." },
    { t: "La ragazza canta ai pomodori.\nAlberto sembra meno timido." },
    { t: "Il vecchio gratta l'ennesimo\ngratta e vinci. Niente, ancora." },
    { t: "Un anno dopo, torni in città." },
    // ricordo: un testo diverso per ogni risposta alle domande sulla città.
    // I nomi tra virgolette a sinistra devono essere uguali alle scelte
    // (label) in chitarrista.js, ragazza.js e vecchio.js.
    { ricordo: 'spazi', testi: {                 // domanda del chitarrista
      "Sala prove": "La sala prove ha riaperto.\nLa band suona ogni venerdì.",
      "Biblioteca": "C'è una biblioteca nuova.\nIl chitarrista ci scrive i testi.",
      "Ludoteca": "In ludoteca il chitarrista\nperde a Monopoli. Ogni sera.",
      "Skatepark": "C'è uno skatepark. Il giorno\ndell'apertura ha suonato lui.",
    } },
    { ricordo: 'attivita', testi: {              // domanda della ragazza
      "Ceramica": "Al corso di ceramica fanno\ni vasi per le piantine.",
      "Uncinetto": "Alberto ha un berrettino\na uncinetto. Gli sta benissimo.",
      "Scacchi": "Al circolo di scacchi Gianni\nnon ha ancora mosso.",
      "Fumetti": "È uscito il fumetto dell'orto.\nL'eroe è Alberto.",
      "Bricolage": "Nell'orto c'è una casetta\nper gli attrezzi, fatta a mano.",
    } },
    { ricordo: 'eventi', testi: {                // domanda del vecchio
      "Sagra": "Alla sagra il vecchio fa il\nbis di polenta e baccalà.",
      "Cinema all'aperto": "Al cinema all'aperto il vecchio\ndorme in sdraio sotto le stelle.",
      "Mercatino": "Al mercatino il vecchio vende\ngratta e vinci. Già grattati.",
      "Torneo di briscola": "Il vecchio ha vinto il torneo\ndi briscola. Lo dice a tutti.",
    } },
    { t: "Non sarà una piscina...\nma la città è un po' più viva." },
  ],

  // schermata FINE
  crediti: [
    "Font: monogram (datagoblin)",
    "Personaggi: GBACOP",
  ],
  grazie: "Grazie per aver giocato!",
};
