import sys, os
sys.path.insert(0, "/tmp/claude-0/s/176994638755/scratchpad")
from PIL import Image, ImageDraw
from yardim import F
exec(open("kart.py").read().split("import os;")[0].split("CW, CH")[0])  # K, OUT
src = open("kart.py").read(); CARDS = eval(src[src.index("CARDS = [") + 8: src.index("\nimport os;")])
W, H = 1080, 1920; MW = 960
def fit(d, txt, font, size, maxw, minsize=16):
    while size > minsize and d.textlength(txt, font=F(font, size)) > maxw: size -= 1
    return F(font, size)
def wrap(d, txt, f, maxw):
    out = []; cur = ""
    for w in txt.split():
        if cur and d.textlength(cur + " " + w, font=f) > maxw: out.append(cur); cur = w
        else: cur = (cur + " " + w).strip()
    return out + [cur]
def card(c):
    key, no, name, acc, tag, feats, tmpl = c
    im = Image.new("RGB", (W, H), (16, 16, 19)); d = ImageDraw.Draw(im); d.rectangle((0, 0, W, 12), fill=acc)
    d.text((60, 50), f"TASARIM {no}", font=F("bold", 34), fill=acc)
    d.text((60, 92), name, font=fit(d, name, "black", 96, MW), fill=(255, 255, 255))
    d.text((60, 210), tag, font=fit(d, tag, "bold", 36, MW), fill=acc)
    fw, fh, gap = 300, 533, 30; y0 = 285
    for i in range(3):
        x = 60 + i * (fw + gap); fr = Image.open(K + f"{key}{i+1}.png").resize((fw, fh), Image.LANCZOS)
        d.rectangle((x - 5, y0 - 5, x + fw + 5, y0 + fh + 5), fill=(60, 60, 66)); im.paste(fr, (x, y0))
        d.text((x + fw // 2, y0 + fh + 32), ["Açılış (ilk kare)", "Akış", "Vurgu anı"][i], font=F("bold", 28), fill=(170, 170, 178), anchor="mm")
    y = y0 + fh + 80; f = F("bold", 32)
    for ft in feats:
        lines = wrap(d, ft, f, MW - 40)
        d.ellipse((60, y + 12, 76, y + 28), fill=acc)
        for ln in lines: d.text((96, y), ln, font=f, fill=(228, 228, 233)); y += 44
        y += 8
    y += 16; tl = tmpl.split("\n"); ft = F("bold", 30)
    bh = 80 + sum(len(wrap(d, ln, ft, MW - 60)) for ln in tl) * 44 + 20
    d.rounded_rectangle((40, y, W - 40, y + bh), 18, fill=(30, 30, 36), outline=acc, width=3)
    d.text((70, y + 24), "TALİMAT KALIBI", font=F("black", 34), fill=acc); yy = y + 80
    for ln in tl:
        for w_ in wrap(d, ln, ft, MW - 60): d.text((70, yy), w_, font=ft, fill=(236, 236, 240)); yy += 44
    y = y + bh + 30; fs = F("bold", 26)
    for ln in wrap(d, "Her zaman: ilk karede hook · hızlı akış · 48 kHz ses · videoda hashtag yok · sürekli isim bandı · iddialar konuşmacıya atfedilir", fs, MW) + wrap(d, "Önce görüş almak için sona ekle: \"Önce yorum yap, onayımı bekle\"", fs, MW):
        d.text((60, y), ln, font=fs, fill=(150, 150, 158)); y += 36
    assert y < H - 20, (name, y)
    im.save(OUT + f"tasarim_{no}_{name.split()[0].lower().replace('ç','c').replace('ı','i')}.png"); return y
for c in CARDS: print(c[2], card(c))
ov = Image.new("RGB", (W, H), (16, 16, 19)); d = ImageDraw.Draw(ov)
d.text((W // 2, 90), "VİDEO TASARIM", font=F("black", 76), fill=(255, 255, 255), anchor="mm"); d.text((W // 2, 175), "KÜTÜPHANESİ", font=F("black", 76), fill=(255, 255, 255), anchor="mm")
fw, fh = 349, 620
for i, c in enumerate(CARDS):
    x = 145 + (i % 2) * (fw + 92); y = 270 + (i // 2) * (fh + 150)
    d.rectangle((x - 6, y - 6, x + fw + 6, y + fh + 6), fill=c[3]); ov.paste(Image.open(K + f"{c[0]}1.png").resize((fw, fh), Image.LANCZOS), (x, y))
    d.text((x + fw // 2, y + fh + 40), c[2], font=fit(d, c[2], "black", 48, fw), fill=(255, 255, 255), anchor="mm")
    d.text((x + fw // 2, y + fh + 86), c[4].split(",")[0].rstrip("."), font=F("bold", 30), fill=c[3], anchor="mm")
for k, ln in enumerate(wrap(d, "Talimat: \"[Tarz adı] tarzında hazırla\" + video, başlangıç, konuşmacı, süre, hook", F("bold", 30), MW)):
    d.text((W // 2, 1810 + k * 42), ln, font=F("bold", 30), fill=(150, 150, 158), anchor="mm")
ov.save(OUT + "tasarim_0_genel_bakis.png")
