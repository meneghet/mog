"""Converte i personaggi del pacchetto GBACOP nel formato del gioco.

Il pacchetto ha fogli 64x96: colonne = direzioni (giu, su, sinistra, destra),
righe = fotogrammi (fermo, passo 1, passo 2), riquadri 16x32.
Il gioco vuole il contrario: colonne = fotogrammi, righe = direzioni.

Uso (dalla cartella gioco):
  python strumenti/importa_gbacop.py ["percorso/del/pacchetto"]
Senza percorso usa ../risorse/GBACOP 0.1.1.
Crea img/pg/<nome>.png (48x128) per ogni personaggio e sorgenti/anteprima_pg.png.
Non tocca player.png né gli npc: per usarne uno, copialo tu al loro posto.
"""
import glob
import os
import sys
from PIL import Image

FW, FH = 16, 32


def main():
    gioco = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    pack = sys.argv[1] if len(sys.argv) > 1 else os.path.join(gioco, "..", "risorse", "GBACOP 0.1.1")
    out = os.path.join(gioco, "img", "pg")
    os.makedirs(out, exist_ok=True)

    fatti = []
    for f in sorted(glob.glob(os.path.join(pack, "Pal*", "*", "Sprite-0001.png"))):
        nome = os.path.basename(os.path.dirname(f)).replace("_16x32", "").lower()
        src = Image.open(f).convert("RGBA")
        if src.size != (4 * FW, 3 * FH):
            print("Salto", f, "- misura inattesa", src.size)
            continue
        dst = Image.new("RGBA", (3 * FW, 4 * FH), (0, 0, 0, 0))
        for d in range(4):          # direzione: colonna nel pacchetto, riga nel gioco
            for fr in range(3):     # fotogramma: riga nel pacchetto, colonna nel gioco
                cella = src.crop((d * FW, fr * FH, d * FW + FW, fr * FH + FH))
                dst.paste(cella, (fr * FW, d * FH))
        dst.save(os.path.join(out, nome + ".png"))
        fatti.append((nome, dst))
        print("Creato img/pg/" + nome + ".png")

    # Anteprima: una riga per personaggio, le 4 direzioni da fermo, ingrandita x4
    if fatti:
        prev = Image.new("RGBA", (4 * FW, len(fatti) * FH), (112, 176, 96, 255))
        for i, (_, im) in enumerate(fatti):
            for d in range(4):
                cella = im.crop((0, d * FH, FW, d * FH + FH))
                prev.paste(cella, (d * FW, i * FH), cella)
        prev = prev.resize((prev.width * 4, prev.height * 4), Image.NEAREST)
        prev.save(os.path.join(gioco, "sorgenti", "anteprima_pg.png"))
        print("Nomi, dall'alto in basso:", ", ".join(n for n, _ in fatti))


if __name__ == "__main__":
    main()
