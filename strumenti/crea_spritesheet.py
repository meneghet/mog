"""Unisce fotogrammi separati in uno spritesheet per il gioco.

Griglia: 3 colonne (fermo, passo 1, passo 2), una riga per direzione
(giu, su, sinistra, destra). I file vanno passati in quest'ordine.

Uso (dalla cartella gioco; i percorsi sono relativi a dove lo lanci):
  python strumenti/crea_spritesheet.py player.png f1.png f2.png f3.png
      -> 1 riga, usata per tutte le direzioni
  python strumenti/crea_spritesheet.py player.png giu0 giu1 giu2 su0 su1 su2 sx0 sx1 sx2
      -> 3 righe; la riga "destra" viene creata specchiando "sinistra"
  python strumenti/crea_spritesheet.py player.png <12 file>
      -> tutte e 4 le direzioni

Richiede Pillow:  pip install pillow
"""
import sys
from PIL import Image, ImageOps

FW, FH, COLS = 16, 24, 3


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    out, files = sys.argv[1], sys.argv[2:]
    if len(files) not in (3, 9, 12):
        sys.exit("Servono 3, 9 o 12 fotogrammi.")

    frames = []
    for f in files:
        img = Image.open(f).convert("RGBA")
        if img.size != (FW, FH):
            print(f"Attenzione: {f} è {img.size[0]}x{img.size[1]}, atteso {FW}x{FH}")
        frames.append(img)

    if len(frames) == 9:  # destra = sinistra specchiata
        frames += [ImageOps.mirror(fr) for fr in frames[6:9]]

    rows = len(frames) // COLS
    sheet = Image.new("RGBA", (COLS * FW, rows * FH), (0, 0, 0, 0))
    for i, fr in enumerate(frames):
        sheet.paste(fr, ((i % COLS) * FW, (i // COLS) * FH))
    sheet.save(out)
    print(f"Creato {out}: {sheet.size[0]}x{sheet.size[1]}, {rows} {'riga' if rows == 1 else 'righe'}")


if __name__ == "__main__":
    main()
