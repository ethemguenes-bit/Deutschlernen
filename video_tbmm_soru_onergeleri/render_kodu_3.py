import sys, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from yardim import F, W, H, FPS, ap, va, eio, eo, clamp
import tb_v as A, tb_v2 as B
CAL = "/usr/share/fonts/truetype/crosextra/"
_fc = {}
def S(n, s):
    p = CAL + {"r": "Caladea-Regular.ttf", "b": "Caladea-Bold.ttf", "i": "Caladea-Italic.ttf", "bi": "Caladea-BoldItalic.ttf"}[n]
    if (p, s) not in _fc: _fc[(p, s)] = ImageFont.truetype(p, s)
    return _fc[(p, s)]
PAPER = (243, 238, 228); INK = (28, 26, 24); RED = (178, 32, 36); MARK = (255, 222, 80); GREY = (120, 114, 104)
T = A.T; SRC = A.SRC; CAP = A.CAP; WORDS = B.WORDS
S0, S1 = 3.5, 55.72; SP = S1 - S0; END = 3.0; DUR = SP + END
CH = [(3.5, "600 vekilin sorusu", "neden cevapsız?", "600 soru önergesi", "cevapsız"),
      (13.42, "Bakan konuşurken", "cezaevinde bir ölüm", "Sincan Kadın Cezaevi", "bir kadın mahpus öldü"),
      (21.22, "AİHM kararına rağmen", "tutuklanan öğretmen", "AİHM: kanunsuz suç ve ceza olmaz", "yine de tutuklama"),
      (41.84, "Bakana soruldu.", "Cevap gelmedi.", "Soru: Meclis neden umursanmıyor?", "cevap yok")]
VX, VY, VW, VH = 50, 610, 980, 551
# paper texture
rng = np.random.default_rng(3)
PAP = Image.fromarray(np.clip(np.full((H, W, 3), PAPER, np.float32) + rng.normal(0, 3.0, (H, W, 1)), 0, 255).astype(np.uint8)).convert("RGBA")
sh = Image.new("RGBA", (W, H)); ImageDraw.Draw(sh).rectangle((VX + 10, VY + 16, VX + VW + 30, VY + VH + 36), fill=(0, 0, 0, 90)); SHADOW = sh.filter(ImageFilter.GaussianBlur(18))

def chap(s): return max(i for i, c in enumerate(CH) if s >= c[0] - 0.01)
def video(fr, arr, s):
    im = Image.fromarray(A.CHAMBER if s < 4.5 else arr)
    z = 1 + 0.06 * eio(((s - 3.5) % 6) / 6) if s < A.CUT else 1.0
    if s >= A.CUT:
        idx = max(i for i, c in enumerate(CAP) if s >= c[0] - 0.01); z = 1.0 if idx % 3 else 1.25
    cw, ch = 1280 / z, 720 / z; cx = 640 if s < A.CUT else 600; x0 = max(0, min(1280 - cw, cx - cw / 2)); y0 = max(0, min(720 - ch, 360 - ch / 2 - (40 if z > 1.1 else 0)))
    v = im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((VW, VH), Image.BILINEAR)
    fr.alpha_composite(SHADOW); ImageDraw.Draw(fr).rectangle((VX - 14, VY - 14, VX + VW + 14, VY + VH + 14), fill=(255, 255, 255, 255)); fr.paste(v, (VX, VY))
    d = ImageDraw.Draw(fr, "RGBA"); d.rectangle((VX + 20, VY + 20, VX + 330, VY + 64), fill=(178, 32, 36, 230)); d.text((VX + 175, VY + 42), "TBMM · GENEL KURUL", font=F("black", 24), fill=(255, 255, 255, 255), anchor="mm")

def masthead(fr, s):
    d = ImageDraw.Draw(fr, "RGBA")
    d.line((60, 120, 1020, 120), fill=INK + (255,), width=3); d.line((60, 128, 1020, 128), fill=INK + (255,), width=1)
    d.text((540, 82), "MECLİS DOSYASI", font=S("b", 46), fill=INK + (255,), anchor="mm")
    ci = chap(s)
    for i in range(4):
        x = 330 + i * 140; on = i <= ci; d.ellipse((x - 12, 152, x + 12, 176), fill=(RED if i == ci else (INK if on else (200, 194, 184))) + (255,))
        if i < 3: d.line((x + 18, 164, x + 122, 164), fill=(INK if i < ci else (200, 194, 184)) + (255,), width=3)
    d.text((540, 205), f"BÖLÜM {ci + 1} / 4", font=F("bold", 28), fill=GREY + (255,), anchor="mm")

def headline(fr, s):
    ci = chap(s); t0, l1, l2, _, _ = CH[ci]; e = s - t0 if ci else s - 3.0; d = ImageDraw.Draw(fr, "RGBA")
    a1 = 1 if ci == 0 else ap(e, 0, 0.25); a2 = 1 if ci == 0 else ap(e, 0.2, 0.25)
    f1 = S("b", 84 if len(l1) < 20 else 74); f2 = S("bi", 92 if len(l2) < 20 else 80)
    d.text((540, 330 + int(20 * (1 - a1))), l1, font=f1, fill=INK + (int(255 * a1),), anchor="mm")
    tw = d.textlength(l2, font=f2); u = eo((e - 0.45) / 0.5) if ci else eo((s - 3.5) / 0.6)
    if u > 0: d.rectangle((540 - tw / 2 - 8, 470, 540 - tw / 2 - 8 + (tw + 16) * u, 482), fill=RED + (255,))
    d.text((540, 425 + int(20 * (1 - a2))), l2, font=f2, fill=RED + (int(255 * a2),), anchor="mm")

def caption(fr, s):
    # typewriter: words of the current chunk appear as spoken; keywords get a highlighter stroke
    for a0, b0, txt, hl in CAP:
        if a0 - 0.02 <= s < b0 + 0.1:
            ws = [w for w in WORDS if a0 - 0.001 <= w[0] < b0 - 0.001]
            d = ImageDraw.Draw(fr, "RGBA"); f = S("r", 62); lines = []; cur = []
            for w in ws:
                if cur and d.textlength(" ".join(x[2] for x in cur + [w]), font=f) > 940: lines.append(cur); cur = [w]
                else: cur.append(w)
            lines.append(cur); y = 1235
            for ln in lines:
                x = 70
                for w0, w1, w, h_ in ln:
                    if s >= w0 - 0.02:
                        ww = d.textlength(w, font=f); a = ap(s, w0 - 0.02, 0.1)
                        if h_:
                            k = eo((s - w0) / 0.25); rect = Image.new("RGBA", fr.size); ImageDraw.Draw(rect).rectangle((x - 6, y + 14, x - 6 + (ww + 12) * k, y + 72), fill=MARK + (210,)); fr.alpha_composite(rect); d = ImageDraw.Draw(fr, "RGBA")
                        d.text((x, y), w, font=f, fill=INK + (int(255 * a),))
                        x += ww + d.textlength(" ", font=f)
                y += 82
            return

def dossier(fr, s):
    d = ImageDraw.Draw(fr, "RGBA"); ci = chap(s)
    d.line((60, 1478, 1020, 1478), fill=INK + (255,), width=2); d.text((60, 1500), "DOSYA NOTLARI", font=F("black", 30), fill=RED + (255,))
    for i in range(ci + 1):
        t0 = CH[i][0]; a = 1 if i < ci else ap(s, t0 + 0.6, 0.3)
        if a <= 0.01: continue
        y = 1560 + i * 72; _, _, _, k, v = CH[i]
        d.text((60, y), f"{i + 1}.", font=F("black", 36), fill=INK + (int(255 * a),))
        d.text((115, y + 2), k, font=S("r", 38), fill=INK + (int(255 * a),)); kw = d.textlength(k, font=S("r", 38))
        d.text((115 + kw + 20, y + 2), "→ " + v, font=S("bi", 38), fill=RED + (int(255 * a),))

def namecard(fr, s):
    if A.CUT <= s < A.CUT + 4.0:
        a = ap(s, A.CUT + 0.2, 0.3) * va(s, A.CUT + 3.7, 0.3); d = ImageDraw.Draw(fr, "RGBA")
        d.rectangle((VX, VY + VH - 120, VX + 620, VY + VH - 20), fill=(243, 238, 228, int(235 * a)))
        if a > 0.01:
            d.text((VX + 24, VY + VH - 112), "Ömer Faruk Gergerlioğlu", font=S("b", 44), fill=INK + (int(255 * a),))
            d.text((VX + 24, VY + VH - 62), "Milletvekili", font=S("i", 32), fill=RED + (int(255 * a),))

def endcard(t, last):
    e = t - SP; fr = PAP.copy(); d = ImageDraw.Draw(fr, "RGBA")
    d.line((60, 120, 1020, 120), fill=INK + (255,), width=3); d.line((60, 128, 1020, 128), fill=INK + (255,), width=1)
    d.text((540, 82), "MECLİS DOSYASI", font=S("b", 46), fill=INK + (255,), anchor="mm")
    d.text((540, 640), "Dosya kapanmadı.", font=S("b", 96), fill=INK + (int(255 * ap(e, 0.1, 0.3)),), anchor="mm")
    a2 = ap(e, 0.6, 0.3) if e > 0.6 else 0
    d.text((540, 790), "Soru önergeleri", font=S("bi", 84), fill=RED + (int(255 * a2),), anchor="mm")
    d.text((540, 890), "hâlâ cevap bekliyor.", font=S("bi", 84), fill=RED + (int(255 * a2),), anchor="mm")
    if e > 1.2:
        St = Image.new("RGBA", (560, 170)); sd = ImageDraw.Draw(St); sd.rounded_rectangle((6, 6, 554, 164), 16, outline=RED + (255,), width=10)
        sd.text((280, 85), "CEVAPSIZ", font=F("black", 96), fill=RED + (255,), anchor="mm"); St = St.rotate(-8, expand=True, resample=Image.BICUBIC)
        k = eo((e - 1.2) / 0.3); sc = 1.5 - 0.5 * k; St = St.resize((int(St.width * sc), int(St.height * sc))); St.putalpha(St.getchannel("A").point(lambda x: int(x * min(1, (e - 1.2) / 0.12) * 0.9)))
        fr.alpha_composite(St, (W // 2 - St.width // 2, 1180 - St.height // 2))
    d = ImageDraw.Draw(fr, "RGBA"); d.text((540, 1760), "Kaynak: TBMM Genel Kurulu kaydı", font=S("i", 34), fill=GREY + (255,), anchor="mm")
    return fr

def render_t(t, arr):
    if t < SP:
        s = S0 + t; fr = PAP.copy(); masthead(fr, s); headline(fr, s); video(fr, arr, s); namecard(fr, s); caption(fr, s); dossier(fr, s)
    else: fr = endcard(t, arr)
    if t > DUR - 0.35: fr.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * eio((t - DUR + 0.35) / 0.35)))))
    d = ImageDraw.Draw(fr); d.rectangle((0, H - 8, int(W * t / DUR), H), fill=RED)
    return fr.convert("RGB")

if __name__ == "__main__":
    if len(sys.argv) > 1:
        ims = [render_t(t, B.grab(S0 + min(t, SP - 0.1))).resize((270, 480)) for t in [float(x) for x in sys.argv[1].split(",")]]
        Sx = Image.new("RGB", (270 * len(ims), 480)); [Sx.paste(im, (i * 270, 0)) for i, im in enumerate(ims)]; Sx.save(T + "prev.png"); sys.exit()
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p", T + "v3.mp4"], stdin=subprocess.PIPE)
    r = B.reader(S0, S1); last = None
    for i in range(int(DUR * FPS)):
        t = i / FPS
        if t < SP: last = next(r, last)
        ff.stdin.write(render_t(t, last).tobytes())
    ff.stdin.close(); ff.wait(); print(DUR)
