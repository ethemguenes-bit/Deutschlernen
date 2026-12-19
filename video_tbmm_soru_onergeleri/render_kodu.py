import sys, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from yardim import F, W, H, FPS, ap, va, eio, eo, clamp
import emin_cmp as C, emin_s2 as S2
RED, WHITE, YEL = C.RED, C.WHITE, C.YEL
ctext, rect, stamp = S2.ctext, C.rect, C.stamp
T = "/tmp/claude-0/s/176994638755/scratchpad/tb/"; SRC = T + "src.mp4"
S0 = 3.5; S1 = 55.72; SP = S1 - S0; END = 2.8; DUR = SP + END
CUT = 22.96  # chamber -> speaker
CAP = [(3.5, 6.66, "Bu Meclis, 600 vekilin soru önergelerine", ["600"]),
       (6.66, 9.46, "cevap vermeyen Akın Gürlek'ten", ["cevap", "vermeyen"]),
       (9.46, 13.42, "hesap sormuyorsa, bu Meclis'i kapatalım, gidelim.", ["kapatalım,", "gidelim."]),
       (13.42, 15.9, "Akın Gürlek'in Mecliste konuşma yaptığı", []),
       (15.9, 18.75, "anlarda Sincan Kadın Cezaevi'nde", ["Sincan"]),
       (18.75, 21.22, "bir kadın mahpus daha intihar etti.", ["intihar"]),
       (21.22, 24.12, "AİHM'in \"kanunsuz suç ve ceza olmaz\"", ["AİHM'in"]),
       (24.12, 26.51, "kararına rağmen, iki çocuk annesi öğretmenin", ["iki", "çocuk", "annesi"]),
       (26.51, 29.05, "sabah evine baskın yapıldı,", ["baskın"]),
       (29.05, 31.32, "zorlama bir kararla tutuklandı.", ["tutuklandı."]),
       (31.32, 34.12, "Son 10 yılda ailesine yaşatılan", []),
       (34.12, 36.7, "hukuksuzluklardan bunalmış, bir de", ["hukuksuzluklardan"]),
       (36.7, 39.2, "tutuklanınca cezaevinde kendini", []),
       (39.2, 41.84, "asarak intihar etti. O sırada", []),
       (41.84, 44.07, "\"zulümat bakanı\" Akın Gürlek", []),
       (44.07, 46.84, "hikâyeler, boş vaatler sıralıyordu.", ["boş", "vaatler"]),
       (46.84, 48.59, "Kendisine tüm milletvekillerinin", []),
       (48.59, 51.49, "soru önergelerine niye cevap vermediğini,", ["cevap"]),
       (51.49, 53.47, "Meclis'i niye umursamadığını", ["umursamadığını"]),
       (53.47, 55.72, "sordum, cevap veremedi.", ["cevap", "veremedi."])]
HEAD = [(3.5, "600 VEKİLİN SORUSU", "CEVAPSIZ"), (13.42, "BAKAN MECLİSTE KONUŞURKEN", "CEZAEVİNDE ÖLÜM"),
        (21.22, "AİHM KARARINA RAĞMEN", "TUTUKLANAN ÖĞRETMEN"), (41.84, "BAKANA SORDU:", "CEVAP VEREMEDİ")]
STAMPS = [(8.3, "CEVAP YOK"), (30.4, "TUTUKLANDI"), (54.6, "CEVAP VEREMEDİ")]
WIN = (0, 330, W, 330 + 1350)  # video window 4:5

def src_at(t): return S0 + t
_raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", "4.7", "-i", SRC, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
CHAMBER = np.frombuffer(_raw, np.uint8).reshape(720, 1280, 3)
def wrap(d, words, f, maxw):
    ls, cur = [], []
    for w_ in words:
        if cur and d.textlength(" ".join(cur + [w_]), font=f) > maxw: ls.append(cur); cur = [w_]
        else: cur.append(w_)
    ls.append(cur); return ls

def compose(src_img, t, s):
    im = Image.fromarray(CHAMBER if s < 4.5 else src_img)  # 1280x720
    bg = im.resize((64, 36)).filter(ImageFilter.GaussianBlur(2)).resize((W, H), Image.BILINEAR)
    fr = Image.blend(bg, Image.new("RGB", (W, H), (8, 8, 10)), 0.55).convert("RGBA")
    if s < CUT:  # chamber wide: slow push-in toward centre
        z = 1 + 0.25 * eio((s - S0) / (CUT - S0)); cw, ch = 576 / z, 720 / z; cx, cy = 640, 400
    else:  # speaker: punch-in alternates per caption chunk
        idx = max(i for i, c in enumerate(CAP) if s >= c[0] - 0.01) if s >= CAP[0][0] else 0
        z = 1.0 if idx % 2 == 0 else 1.18
        cw, ch = 576 / z, 720 / z; cx, cy = 600, 360 if z == 1 else 330
    x0 = max(0, min(1280 - cw, cx - cw / 2)); y0 = max(0, min(720 - ch, cy - ch / 2))
    v = im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((W, WIN[3] - WIN[1]), Image.BILINEAR)
    fr.paste(v, (0, WIN[1]))
    return fr

def overlay(fr, t, s):
    d = ImageDraw.Draw(fr, "RGBA")
    # headline band (top)
    hi = max(i for i, h in enumerate(HEAD) if s >= h[0] - 0.01) if s >= HEAD[0][0] - 0.01 else 0
    h0, l1, l2 = HEAD[hi]; a = 1 if hi == 0 else ap(s, h0, 0.2)
    rect(fr, (0, 0, W, WIN[1]), (10, 10, 12, 255)); d = ImageDraw.Draw(fr, "RGBA")
    sz1 = 64 if len(l1) < 20 else 54
    ctext(d, 120, l1, sz1, WHITE, a); ctext(d, 225, l2, 96 if len(l2) < 16 else 78, YEL, a)
    rect(fr, (0, WIN[1] - 6, W, WIN[1]), RED + (255,))
    # lower third when speaker appears
    if CUT <= s < CUT + 4.5:
        a2 = ap(s, CUT + 0.2, 0.3) * va(s, CUT + 4.1, 0.3)
        rect(fr, (40, 1290, 760, 1450), (10, 10, 12, int(215 * a2))); rect(fr, (40, 1290, 52, 1450), RED + (int(255 * a2),)); d = ImageDraw.Draw(fr, "RGBA")
        if a2 > 0.01:
            d.text((80, 1305), "Ömer Faruk Gergerlioğlu", font=F("black", 50), fill=WHITE + (int(255 * a2),))
            d.text((80, 1380), "Milletvekili · TBMM Genel Kurulu", font=F("bold", 36), fill=YEL + (int(255 * a2),))
    # stamps
    for st, txt in STAMPS:
        if st <= s < st + 2.0:
            S_ = stamp(txt, RED, s - st); a3 = va(s, st + 1.7, 0.3)
            if a3 < 1: S_.putalpha(S_.getchannel("A").point(lambda x: int(x * a3)))
            fr.alpha_composite(S_, (W // 2 - S_.width // 2, 560 if s < CUT else 1130))
    # captions (bottom)
    rect(fr, (0, WIN[3], W, H), (10, 10, 12, 255)); d = ImageDraw.Draw(fr, "RGBA")
    for a0, b0, txt, hl in CAP:
        if a0 - 0.05 <= s < b0:
            f = F("black", 60); ls = wrap(d, txt.split(), f, 1000); y = WIN[3] + 70 - (len(ls) - 1) * 36
            pop = eo((s - a0 + 0.05) / 0.15);
            for ln in ls:
                tw = d.textlength(" ".join(ln), font=f); x = 540 - tw / 2
                for w_ in ln:
                    col = YEL if w_ in hl else WHITE
                    d.text((x + 3, y + 4 + int(10 * (1 - pop))), w_, font=f, fill=(0, 0, 0, int(200 * pop)))
                    d.text((x, y + int(10 * (1 - pop))), w_, font=f, fill=col + (int(255 * pop),)); x += d.textlength(w_ + " ", font=f)
                y += 72
    return fr

def endcard(t):
    fr = Image.new("RGBA", (W, H), (10, 10, 12, 255)); d = ImageDraw.Draw(fr, "RGBA"); e = t - SP
    ctext(d, 700, "600 vekilin sorusu", 92, WHITE, ap(e, 0.1, 0.3))
    ctext(d, 830, "hâlâ cevap bekliyor.", 92, WHITE, ap(e, 0.4, 0.3) if e > 0.4 else 0)
    rect(fr, (470, 960, 610, 967), RED + (int(255 * ap(e, 0.9, 0.3)),) if e > 0.9 else RED + (0,)); d = ImageDraw.Draw(fr, "RGBA")
    ctext(d, 1100, "Soru önergeleri", 76, YEL, ap(e, 1.1, 0.3) if e > 1.1 else 0)
    ctext(d, 1200, "neden cevapsız?", 76, YEL, ap(e, 1.3, 0.3) if e > 1.3 else 0)
    ctext(d, 1700, "Kaynak: TBMM Genel Kurulu kaydı", 34, (170, 170, 170), ap(e, 0.3, 0.3), "med")
    return fr

def finish(fr, t):
    k = None
    for b in [CUT - S0] + [h[0] - S0 for h in HEAD[1:]] + [SP]:
        if 0 <= t - b < 0.25: k = (t - b) / 0.25
    if k is not None:
        s = 1.04 - 0.04 * eo(k); w, h = int(W / s), int(H / s)
        fr = fr.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
    if t > DUR - 0.35: fr.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * eio((t - DUR + 0.35) / 0.35)))))
    Lb = Image.new("RGBA", (W, 10)); ImageDraw.Draw(Lb).rectangle((0, 0, int(W * t / DUR), 9), fill=YEL + (230,)); fr.alpha_composite(Lb, (0, H - 10))
    return fr.convert("RGB")

def frames():
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", str(S0), "-t", str(SP), "-i", SRC, "-vf", f"fps={FPS}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    n = 1280 * 720 * 3; last = None
    for i in range(int(DUR * FPS)):
        t = i / FPS
        if t < SP:
            buf = p.stdout.read(n)
            if len(buf) == n: last = np.frombuffer(buf, np.uint8).reshape(720, 1280, 3)
            yield finish(overlay(compose(last, t, src_at(t)), t, src_at(t)), t)
        else: yield finish(endcard(t), t)

if __name__ == "__main__":
    if len(sys.argv) > 1:
        ts = [float(x) for x in sys.argv[1].split(",")]; ims = []
        for t in ts:
            if t < SP:
                raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(S0 + t), "-i", SRC, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
                im = finish(overlay(compose(np.frombuffer(raw, np.uint8).reshape(720, 1280, 3), t, S0 + t), t, S0 + t), t)
            else: im = finish(endcard(t), t)
            ims.append(im.resize((270, 480)))
        Sx = Image.new("RGB", (270 * len(ims), 480)); [Sx.paste(im, (i * 270, 0)) for i, im in enumerate(ims)]; Sx.save(T + "prev.png"); sys.exit()
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p", T + "v.mp4"], stdin=subprocess.PIPE)
    for fr in frames(): ff.stdin.write(fr.tobytes())
    ff.stdin.close(); ff.wait(); print(DUR)
