# Dialoghi

Un file per personaggio, più `mosse.js` per le tue mosse in battaglia e
`cartelli.js` per i cartelli da leggere (si piazzano con Ctrl+clic in modalità modifica)
e `storia.js` per titolo, intro, finale e crediti.

Il finale parte dalla strada in alto solo dopo aver fatto gli obiettivi (`obiettivi` in
`storia.js`). Un riquadro con `fatto: 'nome'` segna l'obiettivo quando lo chiudi.
Dopo una modifica salva e ricarica la pagina (Ctrl+F5 se non cambia niente).

## Come si scrive un dialogo

```js
dialog: [
  { t: "Primo riquadro" },
  { t: "Secondo riquadro,\nsu due righe" },
  { t: "Una domanda?",
    choices: [
      { label: "Sì", reply: [ { t: "Risposta al sì" } ] },
      { label: "No", reply: [] },                   // [] = finisce lì
    ] },
]
```

- `\n` va a capo. Si vedono 2 righe alla volta: se ne scrivi di più, dopo la seconda
  il gioco aspetta A e il testo scorre in su. Al massimo circa 35 caratteri per riga.
- Le virgolette dentro il testo: se il testo è tra `"..."` puoi usare l'apostrofo (`all'orto`) ma non `"`.
- Dopo ogni `}` o `]` serve la virgola se segue altro.
- `sorte: { p: 0.1, si: [...], no: [...] }` su un riquadro: estrazione a caso (vedi `vecchio.js`).
- `domanda: 'nome'` su un riquadro con scelte: salva la scelta in `risposte.nome`
  (si vede in Console con F12). Le usano le domande sulla città di ragazza, vecchio e chitarrista.
  Il finale le ricorda con i riquadri `ricordo:` in `storia.js`: se cambi il testo di una
  scelta (`label`), cambia uguale anche il nome corrispondente lì.
- `sfida: 'nome'` su un riquadro: quando lo chiudi parte la battaglia `SFIDE.nome` (vedi `chitarrista.js`).

## Attenzione

- L'**ordine dei personaggi** è quello dei `<script src="dialoghi/...">` in `index.html`,
  e le posizioni in `mappa.json` seguono quell'ordine (1° = ragazza, 2° = vecchio, 3° = chitarrista).
  Per aggiungere un personaggio crea un file nuovo e aggiungi la sua riga **in fondo**.
- Se dopo una modifica la pagina resta nera, c'è un errore di battitura: premi F12,
  scheda Console, e guarda il file e la riga indicati in rosso.
