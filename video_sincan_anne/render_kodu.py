import sys, subprocess, math
from PIL import Image, ImageDraw, ImageFilter
from yardim import F, W, H, FPS, ap, va, eio, eo, clamp
import emin_v as V, emin_cmp as C, emin_s2 as S2
RED, WHITE, YEL = V.RED, V.WHITE, V.YEL
ECGC = (70, 220, 130)
T = "/tmp/claude-0/s/176994638755/scratchpad/nk/"
SRC = Image.open("/home/user/Deutschlernen/video_sincan_anne/kaynak_kare.jpg").convert("RGB")
FACE = SRC.crop((150, 0, 560, 464))
fullimg, ctext, rect, stamp = S2.fullimg, S2.ctext, C.rect, C.stamp
L = 0.15; DUR = L + 40.28 + 1.2
def v(x): return x + L
SC = [(0, "hook"), (v(2.0), "sevk"), (v(5.2), "quote"), (v(7.5), "src"), (v(9.7), "face"), (v(14.0), "test"),
      (v(15.95), "acil"), (v(17.9), "gate"), (v(21.7), "geri"), (v(24.0), "yine"), (v(26.6), "hastane"),
      (v(28.55), "nez"), (v(31.1), "flat"), (v(33.9), "ilac"), (v(37.3), "end")]
SUB = [(2.22, 4.86, "Bir jandarma sevk kâğıdına baktı ve şöyle dedi:", ["sevk"]),
       (9.8, 13.74, "Nurgül Yıldız Karaca, cezaevine girerken hamile olabileceğini yazdı.", ["hamile"]),
       (16.14, 17.66, "Doktor acil sevk yazdı.", ["acil"]),
       (18.06, 20.12, "Çıkış kapısında iki saat bekletildi.", ["iki", "saat"]),
       (20.44, 21.46, "Jandarma gelmedi.", ["gelmedi."]),
       (21.86, 23.68, "Kanarken koğuşa geri gönderildi.", ["Kanarken"]),
       (24.16, 26.28, "Ertesi gün yine sevk, yine geri.", ["yine"]),
       (26.8, 28.26, "Sonunda hastaneye götürüldü…", []),
       (31.28, 33.6, "Bebeğini muayene sırası beklerken kaybetti.", ["kaybetti."]),
       (34.1, 37.04, "Yazılan ilaçlar, bebeğini kaybettikten sonra geldi.", ["sonra"])]
BOOM = [v(5.42), v(14.9), v(16.5), v(22.3), v(24.5), v(25.6), v(29.6), v(35.6)]

def ecg(fr, t, flat_at=None, y0=760, amp=1.0, a=1.0):
    # scrolling heartbeat; after flat_at the beats stop
    Lr = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(Lr); pts = []
    head = (t * 420) % (W + 200)
    for x in range(0, W, 4):
        tx = t - (W - x) / 420  # time this sample was "drawn"
        ph = (tx * 1.25) % 1.0; yv = 0
        beating = flat_at is None or tx < flat_at
        if beating:
            if 0.10 < ph < 0.16: yv = -25 * math.sin((ph - 0.10) / 0.06 * math.pi)
            elif 0.22 < ph < 0.25: yv = 30 * (ph - 0.22) / 0.03
            elif 0.25 < ph < 0.29: yv = 30 - 230 * (ph - 0.25) / 0.04
            elif 0.29 < ph < 0.33: yv = -200 + 250 * (ph - 0.29) / 0.04
            elif 0.33 < ph < 0.36: yv = 50 - 50 * (ph - 0.33) / 0.03
            elif 0.48 < ph < 0.60: yv = -45 * math.sin((ph - 0.48) / 0.12 * math.pi)
        pts.append((x, y0 + yv * amp))
    col = ECGC if flat_at is None or t < flat_at + 0.3 else (230, 60, 60)
    d.line(pts, fill=col + (int(255 * a),), width=9, joint="curve")
    g = Lr.filter(ImageFilter.GaussianBlur(14)); fr.alpha_composite(g); fr.alpha_composite(g); fr.alpha_composite(Lr)

def grid(fr):
    Lr = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(Lr)
    for x in range(0, W, 60): d.line((x, 0, x, H), fill=(40, 90, 60, 40), width=1)
    for y in range(0, H, 60): d.line((0, y, W, y), fill=(40, 90, 60, 40), width=1)
    fr.alpha_composite(Lr)

def doc(title, a=1.0):
    D = Image.new("RGBA", (760, 900), (246, 244, 238, 255)); d = ImageDraw.Draw(D)
    d.rectangle((0, 0, 760, 120), fill=(30, 30, 34, 255)); d.text((380, 60), title, font=F("black", 54), fill=WHITE + (255,), anchor="mm")
    for i, w_ in enumerate([520, 610, 450, 640, 380, 560, 600, 300]):
        d.rounded_rectangle((60, 190 + i * 70, 60 + w_, 214 + i * 70), 10, fill=(200, 198, 192, 255))
    d.line((420, 800, 680, 800), fill=(60, 60, 64, 255), width=4); d.text((550, 830), "Doktor", font=F("med", 30), fill=(90, 90, 95, 255), anchor="mm")
    D = D.rotate(3, expand=True, resample=Image.BICUBIC)
    if a < 1: D.putalpha(D.getchannel("A").point(lambda x: int(x * a)))
    return D
DOC_SEVK = doc("SEVK BELGESİ"); DOC_TEST = doc("TEST SONUCU")

def bars(fr, a=200):
    Lr = Image.new("RGBA", fr.size); dl = ImageDraw.Draw(Lr)
    for x in range(40, W, 150): dl.rectangle((x, 0, x + 22, H), fill=(20, 20, 22, a))
    dl.rectangle((0, 300, W, 330), fill=(20, 20, 22, a)); dl.rectangle((0, 1560, W, 1590), fill=(20, 20, 22, a)); fr.alpha_composite(Lr)

def dark(): return Image.new("RGBA", (W, H), (12, 12, 14, 255))
def put_doc(fr, D, t, t0, y=420):
    a = ap(t, t0, 0.3); fr.alpha_composite(D, (W // 2 - D.width // 2, y + int(60 * (1 - a)))) if a > 0.99 else fr.alpha_composite(
        Image.blend(Image.new("RGBA", D.size), D, a), (W // 2 - D.width // 2, y + int(60 * (1 - a))))
def bigst(fr, txt, col, tt, y, sc=1.6):
    if tt < 0: return
    St = stamp(txt, col, tt); St = St.resize((int(St.width * sc), int(St.height * sc))); fr.alpha_composite(St, (W // 2 - St.width // 2, y - St.height // 2))

def clock(fr, t, t0, cx=540, cy=820, r=230):
    Lr = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(Lr)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(18, 18, 20, 235), outline=WHITE + (255,), width=12)
    for i in range(12):
        an = i / 12 * 2 * math.pi; d.line((cx + (r - 40) * math.sin(an), cy - (r - 40) * math.cos(an), cx + (r - 18) * math.sin(an), cy - (r - 18) * math.cos(an)), fill=WHITE + (255,), width=6)
    p = eio((t - t0) / 1.8)  # 0 -> 2 hours
    am = p * 2 * 2 * math.pi; ah = p * 2 / 12 * 2 * math.pi
    d.line((cx, cy, cx + (r - 70) * math.sin(am), cy - (r - 70) * math.cos(am)), fill=RED + (255,), width=10)
    d.line((cx, cy, cx + (r - 120) * math.sin(ah), cy - (r - 120) * math.cos(ah)), fill=WHITE + (255,), width=14)
    d.ellipse((cx - 18, cy - 18, cx + 18, cy + 18), fill=RED + (255,)); fr.alpha_composite(Lr)
    m = int(p * 120); dd = ImageDraw.Draw(fr, "RGBA"); ctext(dd, cy + r + 110, f"{m // 60} sa {m % 60:02d} dk", 92, YEL)

def pillbox(fr, t, t0):
    a = ap(t, t0, 0.3); B = Image.new("RGBA", (620, 380)); d = ImageDraw.Draw(B)
    d.rounded_rectangle((0, 0, 620, 380), 30, fill=(240, 240, 236, 255)); d.rectangle((0, 120, 620, 170), fill=RED + (255,))
    d.text((310, 64), "İLAÇ", font=F("black", 70), fill=(30, 30, 34, 255), anchor="mm")
    for i in range(5): d.ellipse((60 + i * 105, 230, 140 + i * 105, 310), fill=(205, 205, 210, 255), outline=(150, 150, 155, 255), width=4)
    B = B.rotate(-4, expand=True, resample=Image.BICUBIC)
    if a < 1: B = Image.blend(Image.new("RGBA", B.size), B, a)
    fr.alpha_composite(B, (W // 2 - B.width // 2, 420 + int(50 * (1 - a))))

def scene(i, t):
    t0, kind = SC[i]; t1 = SC[i + 1][0] if i + 1 < len(SC) else DUR; k = eio((t - t0) / (t1 - t0))
    if kind == "hook":
        fr = dark(); grid(fr); ecg(fr, t + 0.55, y0=1050)
        d = ImageDraw.Draw(fr, "RGBA"); ctext(d, 520, "BEBEĞİN KALBİ", 104, WHITE); ctext(d, 660, "ATIYORDU.", 150, ECGC)
        return fr
    if kind == "sevk":
        fr = dark(); put_doc(fr, DOC_SEVK, t, t0, 330); bigst(fr, "ACİL", RED, t - t0 - 0.35, 820, 1.5); return fr
    if kind == "quote":
        fr = dark(); d = ImageDraw.Draw(fr, "RGBA")
        d.text((540, 470), "“", font=F("ital", 300), fill=(RED + (int(255 * ap(t, t0, 0.2)),)), anchor="mm")
        ctext(d, 760, "Bunun acil", 128, WHITE, ap(t, t0 + 0.2, 0.15)); ctext(d, 900, "bir durumu", 128, WHITE, ap(t, t0 + 0.55, 0.15) if t > t0 + 0.55 else 0)
        ctext(d, 1060, "YOK.", 190, RED, ap(t, v(6.25), 0.12) if t > v(6.25) else 0)
        ctext(d, 1290, "— Jandarma personeli, mektuba göre", 40, (190, 190, 190), ap(t, t0 + 0.8, 0.3) if t > t0 + 0.8 else 0, "med")
        return fr
    if kind == "src":
        fr = V.card(SRC, "src", k, t - t0).convert("RGBA"); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 300, "SİNCAN", 110, WHITE, ap(t, t0, 0.2)); ctext(d, 420, "KADIN KAPALI CEZAEVİ", 70, YEL, ap(t, t0 + 0.2, 0.2)); return fr
    if kind == "face":
        fr = fullimg(FACE, "face", k, 0.55).convert("RGBA"); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 520, "NURGÜL YILDIZ KARACA", 72, WHITE, ap(t, t0, 0.2)); ctext(d, 620, "“Hamile olabilirim.”", 64, YEL, ap(t, v(12.2), 0.25) if t > v(12.2) else 0, "italb")
        return fr
    if kind == "test":
        fr = dark(); put_doc(fr, DOC_TEST, t, t0, 330); bigst(fr, "KAYBOLDU", RED, t - v(14.9), 860, 1.5)
        d = ImageDraw.Draw(fr, "RGBA"); ctext(d, 1420, "Test sonucu", 80, WHITE, ap(t, t0, 0.2)); return fr
    if kind == "acil":
        fr = dark(); put_doc(fr, DOC_SEVK, t, t0 - 0.3, 330); bigst(fr, "ACİL SEVK", RED, t - v(16.5), 820, 1.4); return fr
    if kind == "gate":
        fr = fullimg(SRC, "srcg", k, 0.22).convert("RGBA"); bars(fr); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 430, "ÇIKIŞ KAPISI", 96, WHITE)
        if t < v(20.3): clock(fr, t, t0 + 0.2)
        else:
            clock(fr, v(20.3), t0 + 0.2); bigst(fr, "JANDARMA GELMEDİ", RED, t - v(20.45), 820, 1.15)
        return fr
    if kind == "geri":
        fr = fullimg(SRC, "srcg2", k, 0.3).convert("RGBA"); bars(fr, 225); d = ImageDraw.Draw(fr, "RGBA")
        e = eo((t - t0) / 0.5)
        d.line((780 - 420 * e, 760, 780, 760), fill=WHITE + (255,), width=26)
        if e > 0.6: d.polygon([(360 - 420 * (e - 1), 700), (360 - 420 * (e - 1), 820), (280 - 420 * (e - 1), 760)], fill=WHITE + (255,))
        bigst(fr, "KOĞUŞA GERİ", RED, t - v(22.3), 980, 1.5)
        ctext(d, 560, "Kanarken…", 96, YEL, ap(t, t0 + 0.1, 0.2)); return fr
    if kind == "yine":
        fr = dark(); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 420, "ERTESİ GÜN", 90, (200, 200, 200), ap(t, t0, 0.2))
        bigst(fr, "YİNE SEVK", YEL, t - v(24.5), 720, 1.4); bigst(fr, "YİNE GERİ", RED, t - v(25.6), 1000, 1.4); return fr
    if kind == "hastane":
        fr = dark(); a = ap(t, t0, 0.3); cx, cy, s = 540, 720, 150
        rect(fr, (cx - s // 3, cy - s, cx + s // 3, cy + s), WHITE + (int(255 * a),)); rect(fr, (cx - s, cy - s // 3, cx + s, cy + s // 3), WHITE + (int(255 * a),))
        d = ImageDraw.Draw(fr, "RGBA"); ctext(d, 1020, "HASTANE", 120, WHITE, ap(t, t0 + 0.2, 0.2)); return fr
    if kind == "nez":
        fr = dark(); bars(fr, 255); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 600, "DOKTORA", 120, (200, 200, 200), ap(t, t0, 0.15)); ctext(d, 740, "DEĞİL,", 120, (200, 200, 200), ap(t, t0 + 0.3, 0.15) if t > t0 + 0.3 else 0)
        if t > v(29.1):
            w_ = int(560 * eo((t - v(29.1)) / 0.3)); rect(fr, (260, 588, 260 + w_, 606), RED + (255,))
        ctext(d, 1000, "NEZARETHANEYE.", 94, RED, ap(t, v(29.6), 0.15) if t > v(29.6) else 0); return fr
    if kind == "flat":
        fr = dark(); grid(fr); ecg(fr, t + 4, flat_at=v(31.6) + 4, y0=1050)
        d = ImageDraw.Draw(fr, "RGBA"); ctext(d, 520, "MUAYENE SIRASI", 96, WHITE, ap(t, t0, 0.2)); ctext(d, 640, "BEKLERKEN…", 96, WHITE, ap(t, t0 + 0.3, 0.2) if t > t0 + 0.3 else 0)
        return fr
    if kind == "ilac":
        fr = dark(); pillbox(fr, t, t0); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 1000, "İLAÇLAR GELDİ.", 104, WHITE, ap(t, t0 + 0.3, 0.2))
        bigst(fr, "BEBEK YOKTU", RED, t - v(35.6), 1200, 1.35); return fr
    if kind == "end":
        fr = dark(); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 640, "Bu bir ihmal", 104, WHITE, ap(t, t0, 0.2)); ctext(d, 770, "değil mi?", 104, WHITE, ap(t, t0 + 0.3, 0.2) if t > t0 + 0.3 else 0)
        ctext(d, 1010, "HESABINI", 124, YEL, ap(t, v(38.9), 0.2) if t > v(38.9) else 0); ctext(d, 1150, "KİM VERECEK?", 124, YEL, ap(t, v(39.3), 0.2) if t > v(39.3) else 0)
        rect(fr, (470, 1290, 610, 1297), RED + (int(255 * ap(t, v(39.8), 0.3)),) if t > v(39.8) else RED + (0,))
        ctext(d, 1420, "Nurgül Yıldız Karaca'nın mektubundan", 40, (180, 180, 180), ap(t, v(39.8), 0.3) if t > v(39.8) else 0, "med")
        return fr

def frame(t):
    i = max(j for j, s in enumerate(SC) if t >= s[0]); t0 = SC[i][0]; fr = scene(i, t)
    k = clamp((t - t0) / 0.25)
    if i > 0 and k < 1:
        s = 1.05 - 0.05 * eo(k); w, h = int(W / s), int(H / s)
        fr = fr.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
    d = ImageDraw.Draw(fr, "RGBA")
    for a0, b0, s_, hl in SUB:
        a0, b0 = v(a0), v(b0)
        if a0 - 0.1 <= t < b0 + 0.25:
            a = ap(t, a0 - 0.1, 0.2) * va(t, b0 + 0.05, 0.2)
            if a <= 0.01: continue
            f = F("black", 64); ls = V.wrap(d, s_.split(), f, 940); y = 1640 - (len(ls) - 1) * 38
            for ln in ls:
                tw = d.textlength(" ".join(ln), font=f); x = 540 - tw / 2
                for w_ in ln:
                    col = YEL if w_ in hl else WHITE
                    d.text((x + 3, y + 4), w_, font=f, fill=(0, 0, 0, int(190 * a))); d.text((x, y), w_, font=f, fill=col + (int(255 * a),)); x += d.textlength(w_ + " ", font=f)
                y += 76
    if i < len(SC) - 1: d.text((540, 1858), "Kaynak: Nurgül Yıldız Karaca'nın mektubu (Ö. F. Gergerlioğlu)", font=F("med", 26), fill=(190, 190, 190, 160), anchor="mm")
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
