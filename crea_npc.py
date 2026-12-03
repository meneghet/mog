"""Disegna 3 NPC originali in pixel art: npc1.png, npc2.png, npc3.png.

Ogni file: 16x96, una colonna (fermo), 4 righe (giu, su, sinistra, destra).
Per cambiare i colori modifica PERSONAGGI e rilancia:  python crea_npc.py
"""
from PIL import Image, ImageOps

# Lettere: . vuoto  K contorno  H capelli  h ombra capelli  S pelle  s ombra pelle
#          E occhi  W camicia  C giacca  T cravatta  P pantaloni  B scarpe  m baffi
GIU = [
    "................",
    "................",
    "................",
    ".....KKKKKK.....",
    "....KHHHHHHK....",
    "...KHHHHHHHHK...",
    "...KHHHHHHHHK...",
    "...KHhSSSShHK...",
    "...KhSSSSSShK...",
    "...KSSESSESSK...",
    "...KSSESSESSK...",
    "...KsSSSSSSsK...",
    "....KsSSSSsK....",
    ".....KKSSKK.....",
    "....KCWTTWCK....",
    "...KCCWTTWCCK...",
    "..KCCCCTTCCCCK..",
    "..KCKCCTTCCKCK..",
    "..KSKCCCCCCKSK..",
    "...KKPPPPPPKK...",
    "....KPPKKPPK....",
    "....KPPKKPPK....",
    "....KBBKKBBK....",
    "....KKKKKKKK....",
]
SU = GIU[:3] + [
    ".....KKKKKK.....",
    "....KHHHHHHK....",
    "...KHHHHHHHHK...",
    "...KHHHHHHHHK...",
    "...KHHHHHHHHK...",
    "...KHHHHHHHHK...",
    "...KhHHHHHHhK...",
    "...KhhHHHHhhK...",
    "...KShhhhhhSK...",
    "....KsSSSSsK....",
    ".....KKSSKK.....",
    "....KCCCCCCK....",
    "...KCCCCCCCCK...",
    "..KCCCCCCCCCCK..",
    "..KCKCCCCCCKCK..",
    "..KSKCCCCCCKSK..",
] + GIU[19:]
SX = GIU[:3] + [
    "......KKKKK.....",
    ".....KHHHHHK....",
    "....KHHHHHHHK...",
    "...KHHHHHHHHK...",
    "...KSSSHHHHHK...",
    "...KSSSSSHHHK...",
    "...KESSSSSHHK...",
    "...KESSSSShHK...",
    "...KsSSSSShHK...",
    "....KsSSSSKK....",
    ".....KKSSK......",
    ".....KCWCCK.....",
    "....KCWCCCCK....",
    "....KCCCCCCK....",
    "....KCCKCCCK....",
    "....KCSKCCCK....",
    "....KKPPPPKK....",
    ".....KPPPPK.....",
    ".....KPPPPK.....",
    "....KBBKBBK.....",
    "....KKKKKKK.....",
]

# Varianti: righe sostituite (indice riga -> nuovo testo) per direzione
CAPELLI_LUNGHI = {
    "giu": {11: "..KHsSSSSSSsHK..", 12: "..KHKsSSSSsKHK..", 13: "...KHKKSSKKHK..."},
    "su": {11: "..KHHhhhhhhHHK..", 12: "..KHHHHHHHHHHK..", 13: "...KHHHHHHHHK..."},
    "sx": {11: "...KsSSSSShHHK..", 12: "....KsSSSSKHHK..", 13: ".....KKSSKHHK..."},
}
BAFFI = {
    "giu": {11: "...KsSmmmmSsK..."},
    "sx": {11: "...KmmSSSShHK..."},
}

PERSONAGGI = {
    "npc1.png": dict(  # collega in giacca blu e cravatta rossa
        colori=dict(H="#5a3a22", h="#3e2716", C="#2f4a8a", T="#c83838", P="#3a3a44"),
        varianti=[]),
    "npc2.png": dict(  # collega con cardigan verde e capelli lunghi
        colori=dict(H="#b0582a", h="#82401e", C="#3f8a5a", T="#ffffff", P="#4a4058"),
        varianti=[CAPELLI_LUNGHI]),
    "npc3.png": dict(  # il capo: capelli grigi, baffi, completo scuro
        colori=dict(H="#a8a8b0", h="#7c7c86", m="#8c8c94", C="#33333b", T="#e0b030", P="#26262c"),
        varianti=[BAFFI]),
}
BASE = dict(K="#1c1c24", S="#f0c8a0", s="#d0a07c", E="#1c1c24", W="#f4f4f4", B="#2a2020")


def disegna(righe, colori):
    img = Image.new("RGBA", (16, 24), (0, 0, 0, 0))
    for y, riga in enumerate(righe):
        assert len(riga) == 16, f"riga {y} lunga {len(riga)}: {riga!r}"
        for x, c in enumerate(riga):
            if c != ".":
                img.putpixel((x, y), Image.new("RGB", (1, 1), colori[c]).getpixel((0, 0)) + (255,))
    return img


def main():
    for nome, p in PERSONAGGI.items():
        colori = {**BASE, **p["colori"]}
        dirs = {"giu": list(GIU), "su": list(SU), "sx": list(SX)}
        for v in p["varianti"]:
            for d, cambi in v.items():
                for i, r in cambi.items():
                    dirs[d][i] = r
        giu, su, sx = (disegna(dirs[d], colori) for d in ("giu", "su", "sx"))
        sheet = Image.new("RGBA", (16, 96), (0, 0, 0, 0))
        for i, fr in enumerate([giu, su, sx, ImageOps.mirror(sx)]):
            sheet.paste(fr, (0, i * 24))
        sheet.save(nome)
        print("Creato", nome)


if __name__ == "__main__":
    main()
