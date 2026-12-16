import sys, subprocess, math
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from yardim import F, W, H, FPS, ap, va, eio, eo, clamp
import emin_v as V, emin_cmp as C, emin_s2 as S2
RED, WHITE, YEL = V.RED, V.WHITE, V.YEL
T = "/tmp/claude-0/s/176994638755/scratchpad/op/"
PH = Image.open("/home/user/Deutschlernen/video_osman_pepe/osman_pepe.webp").convert("RGB")
FACE = PH.crop((420, 30, 1160, 800))
ctext, rect, stamp = S2.ctext, C.rect, C.stamp
L = 0.15; DUR = L + 48.43 + 1.2
def v(x): return x + L
QT = [(9.85, "Devlet vatandaşının malı üzerine", "ÇÖKÜYOR!"), (12.9, "Milletin hakkı", "GASP EDİLİYOR!"),
      (15.15, "Kuvvetler ayrılığı", "DENGELENEMEDİ!"), (17.25, "Mahkemeler dosyaları", "BİRBİRİNE ATIYOR!"),
      (19.8, "Ekonomide", "SİSTEM BOZUK!"), (21.55, "Eğitimde yol ve bina yapmak", "YETMİYOR!")]
QS = [(24.45, "Peki…", "şimdi mi fark ettiniz?"), (27.3, "Yıllardır mağduriyet yaşayan vatandaşlara", "ne diyeceksiniz?"),
      (30.85, "Bir özür dileyip", "yolunuza devam mı edeceksiniz?"), (33.9, "Bu eleştiriler gerçekten", "çözüme kavuşacak mı?")]
SC = [(0, "hook"), (v(3.75), "pepe")] + [(v(a), ("q", i)) for i, (a, _, _) in enumerate(QT)] + \
     [(v(a), ("s", i)) for i, (a, _, _) in enumerate(QS)] + [(v(36.95), "koltuk"), (v(41.7), "final")]

def cover(img, w, h, fx=0.5, fy=0.5): return V.cover(img, w, h, fx, fy)
BGP = Image.blend(cover(FACE, W, H, 0.5, 0.3), Image.new("RGB", (W, H), (10, 10, 12)), 0.25)
BGD = ImageOps.grayscale(cover(FACE, W // 12, H // 12)).convert("RGB").filter(ImageFilter.GaussianBlur(2)).resize((W, H), Image.BILINEAR)
BGD = Image.blend(BGD, Image.new("RGB", (W, H), (10, 10, 12)), 0.82)
def avatar(sz):
    a = cover(FACE, sz, sz, 0.5, 0.35); a = ImageOps.grayscale(a).convert("RGB")
    m = Image.new("L", (sz, sz)); ImageDraw.Draw(m).ellipse((0, 0, sz - 1, sz - 1), fill=255)
    o = Image.new("RGBA", (sz + 16, sz + 16)); ImageDraw.Draw(o).ellipse((0, 0, sz + 15, sz + 15), fill=RED + (255,))
    o.paste(a, (8, 8), m); return o
AV = avatar(300); AVS = avatar(170)
GD = "/home/user/Deutschlernen/video_osman_pepe/gorseller/"
IM = {k: Image.open(GD + f).convert("RGB") for k, f in [("q0", "g2_mal_cokuyor.png"), ("q1", "g3_hak_gasp.png"), ("q2", "g4_kuvvetler.jpg"),
      ("q3", "g5_mahkemeler.jpg"), ("q4", "g6_ekonomi.jpg"), ("q5", "g7_egitim.jpg"), ("s1", "g8_magdurlar.jpg"), ("koltuk", "g9_koltuk.jpg"), ("final", "g10_final.jpg")]}
_ic = {}
_GR = Image.new("RGBA", (W, H)); _gd = ImageDraw.Draw(_GR)
for y in range(H): _gd.line((0, y, W, y), fill=(6, 6, 8, int(clamp((y - 700) / 600) * 215 + clamp((300 - y) / 300) * 120)))
def bgimg(key, k, dim=0.7, grad=True):
    if key not in _ic: _ic[key] = cover(IM[key], int(W * 1.1), int(H * 1.1), 0.5, 0.4)
    b = _ic[key]; sc = 1 / (1 + 0.08 * k); vw, vh = b.width * sc, b.height * sc; x0, y0 = (b.width - vw) / 2, (b.height - vh) / 2
    im = b.crop((int(x0), int(y0), int(x0 + vw), int(y0 + vh))).resize((W, H), Image.BILINEAR)
    fr = Image.blend(Image.new("RGB", (W, H), (8, 8, 10)), im, dim).convert("RGBA"); (fr.alpha_composite(_GR) if grad else None); return fr
def dark(): return Image.new("RGBA", (W, H), (12, 12, 14, 255))
def wraptext(d, y, txt, size, col, a, maxw=960, font="black"):
    f = F(font, size); words = txt.split(); lines = []; cur = []
    for w_ in words:
        if cur and d.textlength(" ".join(cur + [w_]), font=f) > maxw: lines.append(" ".join(cur)); cur = [w_]
        else: cur.append(w_)
    lines.append(" ".join(cur)); ctext(d, y, "\n".join(lines), size, col, a, font); return y + len(lines) * int(size * 1.12)

def chair(fr, a):
    Lr = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(Lr); c = (150, 30, 36, int(255 * a)); g = (210, 170, 60, int(255 * a))
    cx, y = 540, 380
    d.rounded_rectangle((cx - 200, y, cx + 200, y + 330), 60, fill=c)             # back
    d.rounded_rectangle((cx - 270, y + 200, cx - 170, y + 470), 40, fill=c)       # left arm
    d.rounded_rectangle((cx + 170, y + 200, cx + 270, y + 470), 40, fill=c)       # right arm
    d.rounded_rectangle((cx - 190, y + 300, cx + 190, y + 450), 30, fill=(175, 40, 46, int(255 * a)))  # seat
    d.rectangle((cx - 230, y + 470, cx - 205, y + 540), fill=g); d.rectangle((cx + 205, y + 470, cx + 230, y + 540), fill=g)
    for i in range(3):
        for j in range(2): d.ellipse((cx - 110 + i * 110 - 10, y + 90 + j * 110 - 10, cx - 110 + i * 110 + 10, y + 90 + j * 110 + 10), fill=g)
    fr.alpha_composite(Lr)

def scene(i, t):
    t0, kind = SC[i]; t1 = SC[i + 1][0] if i + 1 < len(SC) else DUR; k = eio((t - t0) / (t1 - t0))
    if kind == "hook":
        fr = dark(); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 640, "BU SÖZLER", 110, WHITE); ctext(d, 780, "MUHALEFETTEN", 110, WHITE); ctext(d, 920, "DEĞİL…", 110, WHITE)
        if t >= v(2.48):
            St = stamp("KENDİLERİNDEN!", RED, t - v(2.48)); St = St.resize((int(St.width * 1.75), int(St.height * 1.75))); fr.alpha_composite(St, (W // 2 - St.width // 2, 1180 - St.height // 2))
        return fr
    if kind == "pepe":
        s = 1 + 0.06 * k; w, h = int(W / s), int(H / s); im = BGP.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
        fr = im.convert("RGBA"); rect(fr, (0, 1180, W, 1760), (8, 8, 10, 215))
        d = ImageDraw.Draw(fr, "RGBA"); a = ap(t, t0 + 0.1, 0.3)
        rect(fr, (90, 1240, 104, 1520), RED + (int(255 * a),))
        d.text((140, 1250), "OSMAN PEPE", font=F("black", 96), fill=WHITE + (int(255 * a),))
        if t > t0 + 0.5:
            a2 = ap(t, t0 + 0.5, 0.3); d.text((140, 1380), "AK Parti kurucusu", font=F("bold", 52), fill=YEL + (int(255 * a2),))
            d.text((140, 1450), "Eski Çevre ve Orman Bakanı", font=F("bold", 52), fill=WHITE + (int(235 * a2),))
        if t >= v(8.46): ctext(d, 1650, "KENDİ İFADELERİYLE:", 60, YEL, ap(t, v(8.46), 0.2))
        return fr
    if kind[0] == "q":
        n = kind[1]; _, a_, b_ = QT[n]; fr = bgimg(f"q{n}", k)
        e = eo((t - t0) / 0.3); fr.alpha_composite(AVS, (60, 120 - int(20 * (1 - e))))
        d = ImageDraw.Draw(fr, "RGBA"); d.text((270, 175), "OSMAN PEPE", font=F("black", 50), fill=WHITE + (255,))
        d.text((270, 235), f"{n + 1} / 6", font=F("mono", 36), fill=YEL + (230,))
        d.text((540, 1020), "“", font=F("ital", 200), fill=RED + (230,), anchor="mm")
        y = wraptext(d, 1150, a_, 76, WHITE, ap(t, t0, 0.15))
        if t > t0 + 0.35:
            tt = t - t0 - 0.35; sc = 1.25 - 0.25 * eo(tt / 0.25); al = min(1, tt / 0.1)
            wraptext(ImageDraw.Draw(fr, "RGBA"), y + 60, b_, int(104 * sc), YEL, al)
        return fr
    if kind[0] == "s":
        n = kind[1]; _, a_, b_ = QS[n]; fr = bgimg("s1", k, 0.6, False) if n == 1 else dark(); d = ImageDraw.Draw(fr, "RGBA")
        oy = -420 if n == 1 else 0
        d.text((540, 520 + oy), "?", font=F("black", 260), fill=RED + (int(200 * ap(t, t0, 0.2)),), anchor="mm")
        y = wraptext(d, 820 + oy, a_, 80, WHITE, ap(t, t0, 0.15))
        dl = 0.5 if n else 0.9
        wraptext(d, y + 40, b_, 96, YEL, ap(t, t0 + dl, 0.2) if t > t0 + dl else 0)
        return fr
    if kind == "koltuk":
        fr = bgimg("koltuk", k, 0.85); d = ImageDraw.Draw(fr, "RGBA")
        y = wraptext(d, 1250, "Yoksa oturduğunuz koltuk o kadar rahat ki,", 76, WHITE, ap(t, t0 + 0.1, 0.2))
        wraptext(d, y + 40, "kalkmaya mı kıyamıyorsunuz?", 96, YEL, ap(t, v(39.0), 0.2) if t > v(39.0) else 0)
        return fr
    if kind == "final":
        fr = bgimg("final", k, 0.45); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 560, "Vatandaşın hakkı,", 88, WHITE, ap(t, t0, 0.3))
        ctext(d, 680, "siyasetin konforundan", 88, WHITE, ap(t, t0 + 0.6, 0.3) if t > t0 + 0.6 else 0)
        ctext(d, 800, "daha değerli değil mi?", 88, WHITE, ap(t, v(43.6), 0.3) if t > v(43.6) else 0)
        rect(fr, (470, 930, 610, 937), RED + (int(255 * ap(t, v(45.5), 0.3)),) if t > v(45.5) else RED + (0,))
        ctext(d, 1080, "Artık söz değil,", 100, WHITE, ap(t, v(45.9), 0.2) if t > v(45.9) else 0)
        ctext(d, 1220, "ÇÖZÜM", 150, YEL, ap(t, v(47.3), 0.15) if t > v(47.3) else 0)
        ctext(d, 1360, "bekleniyor.", 100, WHITE, ap(t, v(47.6), 0.2) if t > v(47.6) else 0)
        return fr

def frame(t):
    i = max(j for j, s in enumerate(SC) if t >= s[0]); t0 = SC[i][0]; fr = scene(i, t)
    k = clamp((t - t0) / 0.25)
    if i > 0 and k < 1:
        s = 1.05 - 0.05 * eo(k); w, h = int(W / s), int(H / s)
        fr = fr.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
    d = ImageDraw.Draw(fr, "RGBA")
    if isinstance(SC[i][1], tuple) and SC[i][1][0] == "q":
        d.text((540, 1858), "Osman Pepe'nin basına yansıyan açıklamalarından", font=F("med", 26), fill=(190, 190, 190, 160), anchor="mm")
    if t > DUR - 0.4: fr.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * eio((t - DUR + 0.4) / 0.4)))))
    Lb = Image.new("RGBA", (W, 10)); ImageDraw.Draw(Lb).rectangle((0, 0, int(W * t / DUR), 9), fill=YEL + (230,)); fr.alpha_composite(Lb, (0, H - 10))
    return fr.convert("RGB")
if __name__ == "__main__":
    if len(sys.argv) > 1:
        ims = [frame(float(s)).resize((270, 480)) for s in sys.argv[1].split(",")]
        Sx = Image.new("RGB", (270 * min(8, len(ims)), 480 * ((len(ims) + 7) // 8)))
        [Sx.paste(im, ((i % 8) * 270, (i // 8) * 480)) for i, im in enumerate(ims)]; Sx.save(T + "prev.png"); sys.exit()
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p", T + "v.mp4"], stdin=subprocess.PIPE)
    for i in range(int(DUR * FPS)): ff.stdin.write(frame(i / FPS).tobytes())
    ff.stdin.close(); ff.wait(); print(DUR)
