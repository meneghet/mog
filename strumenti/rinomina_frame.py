"""Rinomina i fotogrammi nella cartella frame/ secondo lo schema del gioco.

1. Compila ORDINE qui sotto: per ogni nome di destinazione scrivi il file
   attuale che gli corrisponde (guardando le miniature in Esplora file).
   Lascia "" per i fotogrammi che non hai (es. la destra, che lo script dello
   spritesheet può creare specchiando la sinistra).
2. Lancia (dalla cartella gioco):  python strumenti/rinomina_frame.py
   Prima mostra cosa farà e chiede conferma.
"""
import os
import sys

CARTELLA = os.path.join("..", "sorgenti", "frame")  # rispetto a questo script

ORDINE = {
    # direzione + 0 = fermo, 1 = passo 1, 2 = passo 2
    "giu0.png": "red1",
    "giu1.png": "red2",
    "giu2.png": "red3",
    "su0.png": "red4",
    "su1.png": "red5",
    "su2.png": "red6",
    "sx0.png": "red7",
    "sx1.png": "red8",
    "sx2.png": "red9",
    "dx0.png": "red10",
    "dx1.png": "red11",
    "dx2.png": "red12",
}


def main():
    cartella = os.path.join(os.path.dirname(os.path.abspath(__file__)), CARTELLA)
    con_ext = lambda s: s if not s or s.lower().endswith(".png") else s + ".png"
    piano = {con_ext(src): dst for dst, src in ORDINE.items() if src}
    if not piano:
        sys.exit("ORDINE è vuoto: compilalo prima di lanciare lo script.")

    usati = [con_ext(s) for s in ORDINE.values()]
    doppi = {s for s in usati if s and usati.count(s) > 1}
    if doppi:
        sys.exit(f"Lo stesso file è usato più volte: {', '.join(sorted(doppi))}")
    mancanti = [s for s in piano if not os.path.exists(os.path.join(cartella, s))]
    if mancanti:
        sys.exit(f"Non trovo in {CARTELLA}/: {', '.join(mancanti)}")

    for src, dst in piano.items():
        print(f"  {src:12} -> {dst}")
    if input("Procedo? (s/n) ").strip().lower() != "s":
        sys.exit("Annullato.")

    # Due passaggi, così non ci sono conflitti se un nome nuovo è già usato
    for src in piano:
        os.rename(os.path.join(cartella, src), os.path.join(cartella, src + ".tmp"))
    for src, dst in piano.items():
        os.rename(os.path.join(cartella, src + ".tmp"), os.path.join(cartella, dst))
    print(f"Rinominati {len(piano)} file.")


if __name__ == "__main__":
    main()
