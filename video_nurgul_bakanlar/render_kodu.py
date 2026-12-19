import sys, subprocess, math
import numpy as np
from PIL import Image, ImageDraw, ImageOps, ImageFilter
from yardim import F, W, H, FPS, ap, va, eio, eo, clamp
import emin_cmp as C, emin_s2 as S2, emin_v as V
import tb_v as TA, tb_v2 as TB
from tb_v3 import S as SER
RED, WHITE, YEL = C.RED, C.WHITE, C.YEL; INK = (28, 26, 24); PAPER = (243, 238, 228)
ctext, rect, stamp = S2.ctext, C.rect, C.stamp
T = "/tmp/claude-0/s/176994638755/scratchpad/nb/"; G = "/home/user/Deutschlernen/video_nurgul_bakanlar/gorseller/"
BAK = [ImageOps.grayscale(Image.open(G + f"bakan_{i}.jpg")).convert("RGB") for i in range(1, 6)]
CHAIR = Image.open(G + "bos_makam.jpg").convert("RGB")
TEMSIL = Image.open("/home/user/Deutschlernen/video_sincan_anne/kaynak_kare.jpg").convert("RGB")
def nA(a): return 0.15 + a
def nM(m): return 37.25 + m
G0 = 64.15; GS = (48.59, 55.72)
def nB(a): return 71.78 + a - 36.6
FIN = nB(70.85); DUR = FIN + 3.4
SC = [(0, "mont"), (nA(6.95), "soru"), (nA(12.6), "nurgul"), (nA(17.1), "tl"), (nA(30.5), "mektup0"), (nM(0), "mektup"),
      (G0, "ofg"), (nB(36.65), ("q", 0)), (nB(39.55), ("q", 1)), (nB(42.1), ("q", 2)), (nB(44.25), ("q", 3)), (nB(47.0), "hak"),
      (nB(50.3), "makam"), (nB(59.95), "tarih"), (nB(66.7), "son"), (FIN, "end")]
TL = [(nA(17.1), "Cezaevine girişte", "“Hamile olabilirim.”"), (nA(20.3), "Dilekçeler", "verildi"), (nA(22.65), "Test sonucu", "haftalarca beklendi"),
      (nA(24.9), "Kanama ve ağrı", "revire gidiş geliş"), (nA(27.6), "23 KASIM", "bebeğini kaybetti")]
ML = [(0.14, 3.68, "Çıkış kapısında yaklaşık bir buçuk, iki saat bekletildim.", "iki saat"),
      (4.28, 7.0, "Beni alması gereken jandarmanın gelmeyeceği söylendi.", "gelmeyeceği"),
      (7.64, 11.38, "Jandarma personeli belgeye bakıp “Bunun acil bir durumu yok” dedi.", "“Bunun acil bir durumu yok”"),
      (12.16, 16.22, "Muayene için nezarethanede beklerken ağrılarım ve kanamam şiddetlendi.", "kanamam"),
      (16.82, 20.06, "Çocuğumu nezarethanede muayene sırası beklerken düşürdüm.", "muayene sırası beklerken"),
      (20.8, 26.38, "Bebeğimin tedavisi için yazılan ilaçlar, bebeğimi kaybettikten sonra ancak bana ulaştırılabildi.", "kaybettikten sonra")]
QS = ["Hamilelik şüphesi bildirildiğinde ne yapıldı?", "Acil sevkler neden yerine getirilmedi?", "Dilekçelere nasıl cevap verildi?", "Yaşananlarla ilgili bir inceleme başlatıldı mı?"]
_c = {}
def full(img, key, k, dim=0.75, fx=0.5, fy=0.4, zoom=0.08):
    if key not in _c: _c[key] = V.cover(img, int(W * 1.12), int(H * 1.12), fx, fy)
    b = _c[key]; sc = 1 / (1 + zoom * k); vw, vh = b.width * sc, b.height * sc; x0, y0 = (b.width - vw) / 2, (b.height - vh) / 2
    im = b.crop((int(x0), int(y0), int(x0 + vw), int(y0 + vh))).resize((W, H), Image.BILINEAR)
    return Image.blend(Image.new("RGB", (W, H), (8, 8, 10)), im, dim).convert("RGBA")
def dark(): return Image.new("RGBA", (W, H), (10, 10, 12, 255))
def later(t, t0, d=0.25): return ap(t, t0, d) if t > t0 else 0
def wrapc(d, y, txt, f, col, a, maxw=940, lh=None, font_obj=None):
    words = txt.split(); lines = []; cur = []
    for w in words:
        if cur and d.textlength(" ".join(cur + [w]), font=f) > maxw: lines.append(" ".join(cur)); cur = [w]
        else: cur.append(w)
    lines.append(" ".join(cur)); lh = lh or int(f.size * 1.18)
    for i, ln in enumerate(lines):
        if a > 0.01:
            d.text((543, y + i * lh + 4), ln, font=f, fill=(0, 0, 0, int(180 * a)), anchor="mm"); d.text((540, y + i * lh), ln, font=f, fill=col + (int(255 * a),), anchor="mm")
    return y + len(lines) * lh

def scene(i, t, arr):
    t0, kind = SC[i]; t1 = SC[i + 1][0] if i + 1 < len(SC) else DUR; k = eio((t - t0) / (t1 - t0))
    if kind == "mont":
        n = min(4, int(t / 1.35)); e = t - n * 1.35; fr = dark()
        img = BAK[n]; cw = 980; ch = int(cw * img.height / img.width)
        if ch > 1000: ch = 1000; cw = int(ch * img.width / img.height)
        z = 1 + 0.05 * eio(e / (1.35 if n < 4 else 2.5))
        c = img.resize((int(cw * z), int(ch * z)), Image.BILINEAR).crop((int(cw * (z - 1) / 2), int(ch * (z - 1) / 2), int(cw * (z - 1) / 2) + cw, int(ch * (z - 1) / 2) + ch))
        x0, y0 = (W - cw) // 2, 820 - ch // 2
        ImageDraw.Draw(fr).rectangle((x0 - 10, y0 - 10, x0 + cw + 10, y0 + ch + 10), fill=(235, 235, 230, 255)); fr.paste(c, (x0, y0))
        for j in range(5):
            ImageDraw.Draw(fr).ellipse((440 + j * 44 - 9, 1420 - 9, 440 + j * 44 + 9, 1420 + 9), fill=(YEL if j == n else (80, 80, 84)) + (255,))
        d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 1560, "BAKANLAR DEĞİŞTİ.", 96, WHITE)
        ctext(d, 1690, "İSİMLER DEĞİŞTİ.", 80, (200, 200, 200), later(t, nA(3.2), 0.2))
        d.text((540, 230), "ADALET BAKANLARI", font=F("black", 50), fill=(220, 220, 220, 230), anchor="mm")
        return fr
    if kind == "soru":
        fr = full(CHAIR, "chair", k, 0.7); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 1380, "Ama bazı sorular", 84, WHITE, ap(t, t0, 0.2))
        ctext(d, 1510, "hâlâ cevap bekliyor.", 92, YEL, later(t, nA(9.3)))
        return fr
    if kind == "nurgul":
        fr = full(TEMSIL, "tem", k, 0.6, 0.45, 0.4); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 1300, "NURGÜL YILDIZ KARACA", 78, WHITE, ap(t, t0, 0.2))
        ctext(d, 1410, "Sincan Kadın Kapalı Cezaevi · tutuklu", 46, YEL, later(t, nA(14.6)), "bold")
        d.text((1040, 1840), "Temsilî görsel", font=F("med", 30), fill=(200, 200, 200, 190), anchor="rm")
        return fr
    if kind == "tl":
        fr = dark(); d = ImageDraw.Draw(fr, "RGBA")
        d.text((540, 250), "MEKTUBUNA GÖRE", font=F("black", 46), fill=(170, 170, 170, 255), anchor="mm")
        n = max(j for j, x in enumerate(TL) if t >= x[0] - 0.01)
        hy = int(1.0 * min(1, (t - t0) / ((TL[-1][0] - t0) + 0.6)) * 1000)
        d.line((170, 420, 170, 420 + hy), fill=(90, 90, 95, 255), width=6)
        for j in range(n + 1):
            ts, a_, b_ = TL[j]; a = ap(t, ts, 0.25); y = 430 + j * 230; last = j == len(TL) - 1
            col = RED if last else YEL
            d.ellipse((150, y - 20, 190, y + 20), fill=col + (int(255 * a),))
            off = int(40 * (1 - a))
            d.text((240 + off, y - 50), a_, font=F("black", 64 if not last else 76), fill=(WHITE if not last else RED) + (int(255 * a),))
            d.text((240 + off, y + 28), b_, font=SER("bi", 52), fill=(210, 210, 210, int(255 * a)))
        return fr
    if kind in ("mektup0", "mektup"):
        fr = Image.new("RGBA", (W, H), (22, 20, 18, 255)); d = ImageDraw.Draw(fr, "RGBA")
        e = t - t0; a = ap(t, SC[4][0], 0.4)
        rect(fr, (70, 300, 1010, 1560), PAPER + (int(255 * a),), 8); d = ImageDraw.Draw(fr, "RGBA")
        if a > 0.01:
            d.text((130, 360), "Sayın vekilim,", font=SER("i", 54), fill=INK + (int(255 * a),))
            d.line((130, 440, 950, 440), fill=(190, 180, 165, int(255 * a)), width=2)
        if kind == "mektup0":
            wrapc(d, 620, "“Mağduriyetimi sizin aracılığınızla dile getirmeyi ve hakkımın aranmasını istiyorum.”", SER("i", 60), INK, later(t, nA(31.5), 0.4), 820)
            ctext(d, 1700, "Ö. F. Gergerlioğlu'na yazdığı mektuptan", 42, (200, 200, 200), later(t, nA(31.0)), "bold")
            return fr
        m = t - t0
        cur = [x for x in ML if m >= x[0] - 0.1]
        if cur:
            a0, b0, txt, hl = cur[-1]; f = SER("r", 74)
            # typewriter by character
            p = clamp((m - a0) / max(0.8, (b0 - a0) * 0.85)); nch = int(len(txt) * p); shown = txt[:nch]
            words = txt.split(); lines = []; curl = []
            for w in words:
                if curl and d.textlength(" ".join(curl + [w]), font=f) > 820: lines.append(" ".join(curl)); curl = [w]
                else: curl.append(w)
            lines.append(" ".join(curl)); y = 900 - len(lines) * 50; cnt = 0
            full_t = " ".join(lines); hs = full_t.find(hl)
            for ln in lines:
                x = 130; seg = ln
                for ci, ch in enumerate(seg):
                    gi = cnt + ci
                    if gi >= nch: break
                    col = RED if hs <= gi < hs + len(hl) else INK
                    d.text((x, y), ch, font=f, fill=col + (255,)); x += d.textlength(ch, font=f)
                if hs >= 0:
                    s0 = max(hs, cnt); s1 = min(hs + len(hl), cnt + len(seg), nch)
                    if s1 > s0:
                        x0 = 130 + d.textlength(seg[:s0 - cnt], font=f); x1 = 130 + d.textlength(seg[:s1 - cnt], font=f); d.line((x0, y + 88, x1, y + 88), fill=RED + (255,), width=5)
                cnt += len(seg) + 1; y += 104
        d.text((940, 1490), "N.Y.K.", font=SER("bi", 46), fill=(90, 84, 76, 255), anchor="rm")
        rect(fr, (0, 1640, W, 1760), (12, 12, 14, 220)); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 1700, "Mektuptan · seslendirme", 44, YEL, 1, "bold")
        return fr
    if kind == "ofg":
        s = GS[0] + t - t0; fr = TB.crop_full(arr, s); TB.karaoke(fr, s)
        d = ImageDraw.Draw(fr, "RGBA"); d.ellipse((60, 152, 84, 176), fill=RED + (255,)); d.text((100, 164), "TBMM GENEL KURULU", font=F("black", 40), fill=WHITE + (235,), anchor="lm", stroke_width=3, stroke_fill=(0, 0, 0, 160))
        a = ap(t, t0 + 0.2, 0.3) * va(t, t0 + 3.6, 0.3)
        if a > 0.01:
            d.text((60, 1040), "Ömer Faruk Gergerlioğlu", font=F("black", 56), fill=WHITE + (int(255 * a),), stroke_width=4, stroke_fill=(0, 0, 0, int(200 * a)))
            d.text((60, 1115), "Milletvekili", font=F("bold", 42), fill=YEL + (int(255 * a),), stroke_width=3, stroke_fill=(0, 0, 0, int(200 * a)))
        return fr
    if isinstance(kind, tuple):
        n = kind[1]; fr = dark(); d = ImageDraw.Draw(fr, "RGBA")
        d.text((540, 560), f"SORU {n + 1} / 4", font=F("mono", 46), fill=RED + (int(255 * ap(t, t0, 0.15)),), anchor="mm")
        wrapc(d, 860, QS[n], F("black", 92), WHITE, ap(t, t0, 0.15), 940)
        return fr
    if kind == "hak":
        fr = dark(); d = ImageDraw.Draw(fr, "RGBA")
        y = wrapc(d, 820, "Kamuoyu bu soruların", F("black", 84), WHITE, ap(t, t0, 0.2))
        wrapc(d, y + 20, "cevabını bilmeyi hak ediyor.", F("black", 92), YEL, later(t, nB(48.3)))
        return fr
    if kind == "makam":
        fr = full(CHAIR, "chair2", k, 0.75, 0.5, 0.45, 0.12); d = ImageDraw.Draw(fr, "RGBA")
        rect(fr, (0, 1250, W, 1750), (8, 8, 10, 170)); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 1330, "Makamlar geçicidir.", 92, WHITE, ap(t, t0, 0.2))
        if t > nB(52.0) and t < nB(56.9):
            wrapc(d, 1470, "Bugünün bakanları da bir gün eski bakan olacak.", F("bold", 58), (220, 220, 220), ap(t, nB(52.0)) * va(t, nB(56.6), 0.25))
        if t >= nB(56.9): wrapc(d, 1470, "Peki bugün cevap bekleyen sorular ne olacak?", F("black", 64), YEL, ap(t, nB(56.9)))
        return fr
    if kind == "tarih":
        fr = full(CHAIR, "chair3", 1 - k, 0.45, 0.5, 0.45, 0.2); d = ImageDraw.Draw(fr, "RGBA")
        y = wrapc(d, 760, "Tarih, o koltukta kimin oturduğunu yazacak.", SER("b", 76), WHITE, ap(t, nB(60.6), 0.3), 900)
        wrapc(d, y + 60, "O koltukta otururken insanların neler yaşadığını da.", SER("bi", 76), YEL, later(t, nB(63.2), 0.3), 900)
        return fr
    if kind == "son":
        fr = Image.new("RGBA", (W, H), (0, 0, 0, 255)); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 820, "Makamların görev süresi vardır.", 62, WHITE, ap(t, t0, 0.3))
        ctext(d, 960, "Adaletin sorumluluğunun", 76, YEL, later(t, nB(68.9), 0.3)); ctext(d, 1060, "süresi yoktur.", 76, YEL, later(t, nB(69.5), 0.3))
        return fr
    if kind == "end":
        fr = Image.new("RGBA", (W, H), (0, 0, 0, 255)); d = ImageDraw.Draw(fr, "RGBA"); e = t - t0
        ctext(d, 860, "Nurgül Yıldız Karaca'nın", 70, WHITE, ap(e, 0.2, 0.4)); ctext(d, 960, "yaşadıkları aydınlatılsın.", 70, WHITE, ap(e, 0.6, 0.4) if e > 0.6 else 0)
        d.text((540, 1720), "Kaynak: N. Y. Karaca'nın mektubu (Ö. F. Gergerlioğlu), TBMM Genel Kurulu", font=F("med", 28), fill=(150, 150, 150, int(255 * ap(e, 0.8, 0.4))), anchor="mm")
        return fr

def frame(t, arr):
    i = max(j for j, s in enumerate(SC) if t >= s[0]); t0 = SC[i][0]; fr = scene(i, t, arr)
    kk = (t - t0) / 0.25 if i > 0 and SC[i][1] not in ("mektup",) else 1
    if SC[i][1] == "mont":
        e = t - min(4, int(t / 1.35)) * 1.35
        if t > 0.1 and e < 0.12: fr.alpha_composite(Image.new("RGBA", (W, H), (255, 255, 255, int(200 * (1 - e / 0.12)))))
    elif kk < 1:
        s = 1.05 - 0.05 * eo(kk); w, h = int(W / s), int(H / s)
        fr = fr.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
    if t > DUR - 0.4: fr.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * eio((t - DUR + 0.4) / 0.4)))))
    if t < FIN:
        Lb = Image.new("RGBA", (W, 8)); ImageDraw.Draw(Lb).rectangle((0, 0, int(W * t / FIN), 7), fill=YEL + (230,)); fr.alpha_composite(Lb, (0, H - 8))
    return fr.convert("RGB")

if __name__ == "__main__":
    if len(sys.argv) > 1:
        ims = []
        for t in [float(x) for x in sys.argv[1].split(",")]:
            arr = TB.grab(GS[0] + max(0, t - G0)) if G0 <= t < nB(36.65) else None
            ims.append(frame(t, arr).resize((270, 480)))
        rows = (len(ims) + 7) // 8; Sx = Image.new("RGB", (270 * min(8, len(ims)), 480 * rows))
        [Sx.paste(im, ((i % 8) * 270, (i // 8) * 480)) for i, im in enumerate(ims)]; Sx.save(T + "prev.png"); sys.exit()
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p", T + "v.mp4"], stdin=subprocess.PIPE)
    r = TB.reader(*GS); last = None
    for i in range(int(DUR * FPS)):
        t = i / FPS
        if G0 <= t < nB(36.65): last = next(r, last)
        ff.stdin.write(frame(t, last).tobytes())
    ff.stdin.close(); ff.wait(); print(DUR, FIN)
