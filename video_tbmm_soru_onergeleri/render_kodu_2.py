import sys, subprocess, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from yardim import F, W, H, FPS, ap, va, eio, eo, clamp
import emin_cmp as C, emin_s2 as S2
import tb_v as A
RED, WHITE, YEL = C.RED, C.WHITE, C.YEL
ctext, rect, stamp = S2.ctext, C.rect, C.stamp
T = A.T; SRC = A.SRC; CUT = A.CUT; CAP = A.CAP
TEASE = (53.47, 55.72); GAP = 0.55; M0 = (TEASE[1] - TEASE[0]) + GAP; MAIN = (3.5, 55.72)
END = 2.8; DUR = M0 + (MAIN[1] - MAIN[0]) + END

# ---- word timings (proportional to length inside each caption chunk) ----
WORDS = []
for a0, b0, txt, hl in CAP:
    ws = txt.split(); L = sum(len(w) + 1 for w in ws); t = a0
    for w in ws:
        d = (b0 - a0) * (len(w) + 1) / L; WORDS.append((t, t + d, w, w in hl)); t += d
GROUPS = []; cur = []
for wd in WORDS:
    cur.append(wd)
    if len(cur) == 3 or wd[2][-1] in ".,?" or sum(len(x[2]) for x in cur) > 16: GROUPS.append(cur); cur = []
if cur: GROUPS.append(cur)

# ---- look ----
yy, xx = np.mgrid[0:H, 0:W]; r = np.sqrt(((xx - W / 2) / (W * 0.75)) ** 2 + ((yy - H / 2) / (H * 0.7)) ** 2)
VIG = Image.fromarray(np.dstack([np.zeros((H, W, 3), np.uint8), (np.clip(r - 0.45, 0, 1) * 330).clip(0, 200).astype(np.uint8)]), "RGBA")
g = np.zeros((H, W, 4), np.uint8); prof = np.clip((np.arange(H) - 1050) / 600, 0, 1) * 200; g[..., 3] = prof[:, None].astype(np.uint8); GRADB = Image.fromarray(g, "RGBA")
def grade(arr):
    f = arr.astype(np.float32); gray = f.mean(axis=2, keepdims=True); f = gray + (f - gray) * 0.72
    f = (f - 128) * 1.12 + 122; f[..., 2] *= 1.03; return np.clip(f, 0, 255).astype(np.uint8)

def crop_full(arr, s):
    im = A.CHAMBER if s < 4.5 else arr
    if s < CUT:
        p = eio((s - 3.5) / (CUT - 3.5)); cw = 405 * 1.05; x0 = 150 + 470 * p; y0 = 0; ch = 720
    else:
        idx = max(i for i, c in enumerate(CAP) if s >= c[0] - 0.01)
        z = 1.0 if idx % 2 == 0 else 1.2; cw, ch = 405 / z, 720 / z; cx = 600; cy = 360 if z == 1 else 320
        x0 = cx - cw / 2; y0 = max(0, cy - ch / 2)
    x0 = max(0, min(1280 - cw, x0))
    sub = im[int(y0):int(y0 + ch), int(x0):int(x0 + cw)]
    fr = Image.fromarray(grade(sub)).resize((W, H), Image.BILINEAR).convert("RGBA")
    fr.alpha_composite(VIG); fr.alpha_composite(GRADB); return fr

def karaoke(fr, s, y=1330):
    d = ImageDraw.Draw(fr, "RGBA")
    for gr in GROUPS:
        if gr[0][0] - 0.03 <= s < gr[-1][1] + 0.02:
            f = F("black", 92); sp = d.textlength(" ", font=f); tw = sum(d.textlength(w[2], font=f) for w in gr) + sp * (len(gr) - 1)
            if tw > 1000: f = F("black", 74); sp = d.textlength(" ", font=f); tw = sum(d.textlength(w[2], font=f) for w in gr) + sp * (len(gr) - 1)
            x = 540 - tw / 2; pop = eo((s - gr[0][0] + 0.03) / 0.12)
            for a0, b0, w, hl in gr:
                ww = d.textlength(w, font=f); active = a0 <= s < b0 + 0.05
                if active: rect(fr, (int(x - 12), y - 8, int(x + ww + 12), y + 104), (YEL if not hl else RED) + (255,), 14); d = ImageDraw.Draw(fr, "RGBA")
                col = (15, 15, 15) if active and not hl else WHITE
                d.text((x, y + int(16 * (1 - pop))), w, font=f, fill=col + (int(255 * pop),), stroke_width=0 if active else 5, stroke_fill=(0, 0, 0, int(230 * pop)))
                x += ww + sp
            return

def chip(fr, txt, s, a0, b0, y=300, col=RED):
    if not (a0 <= s < b0): return
    a = ap(s, a0, 0.2) * va(s, b0 - 0.25, 0.25); f = F("black", 50); d = ImageDraw.Draw(fr, "RGBA"); tw = d.textlength(txt, font=f)
    off = int(60 * (1 - eo((s - a0) / 0.3)))
    rect(fr, (60 - off, y, int(60 + tw + 80) - off, y + 90), (12, 12, 14, int(225 * a)), 12); rect(fr, (60 - off, y, 72 - off, y + 90), col + (int(255 * a),))
    d = ImageDraw.Draw(fr, "RGBA")
    if a > 0.01: d.text((100 - off, y + 45), txt, font=f, fill=WHITE + (int(255 * a),), anchor="lm")

def info(fr, s):
    d = ImageDraw.Draw(fr, "RGBA")
    # top label
    d.ellipse((60, 152, 84, 176), fill=RED + (255,)); d.text((100, 164), "TBMM GENEL KURULU", font=F("black", 40), fill=WHITE + (235,), anchor="lm", stroke_width=3, stroke_fill=(0, 0, 0, 160))
    # counter 600
    if 3.5 <= s < 9.6:
        a = va(s, 9.3, 0.3); n = int(600 * eo((s - 3.6) / 1.6)); d = ImageDraw.Draw(fr, "RGBA")
        d.text((540, 620), str(n), font=F("black", 300), fill=YEL + (int(255 * a),), anchor="mm", stroke_width=8, stroke_fill=(0, 0, 0, int(200 * a)))
        ctext(d, 820, "MİLLETVEKİLİNİN", 64, WHITE, a); ctext(d, 900, "SORU ÖNERGESİ", 64, WHITE, a)
        if s >= 7.6:
            S_ = stamp("CEVAPSIZ", RED, s - 7.6); S_ = S_.resize((int(S_.width * 1.4), int(S_.height * 1.4)))
            if a < 1: S_.putalpha(S_.getchannel("A").point(lambda x: int(x * a)))
            fr.alpha_composite(S_, (W // 2 - S_.width // 2, 960))
    chip(fr, "SİNCAN KADIN CEZAEVİ", s, 16.2, 21.2)
    if 21.22 <= s < 24.1:
        a = ap(s, 21.22, 0.2) * va(s, 23.85, 0.25); rect(fr, (90, 520, 990, 860), (245, 243, 236, int(240 * a)), 18); d = ImageDraw.Draw(fr, "RGBA")
        rect(fr, (90, 520, 990, 600), (24, 40, 90, int(250 * a)), 18); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 560, "AİHM KARARI", 50, WHITE, a);
        if a > 0.01:
            d.text((540, 690), "“Kanunsuz suç", font=F("italb", 76), fill=(20, 20, 24, int(255 * a)), anchor="mm"); d.text((540, 785), "ve ceza olmaz.”", font=F("italb", 76), fill=(20, 20, 24, int(255 * a)), anchor="mm")
    chip(fr, "2 ÇOCUK ANNESİ ÖĞRETMEN", s, 24.4, 31.3)
    if s >= 30.0 and s < 31.8:
        S_ = stamp("TUTUKLANDI", RED, s - 30.0); a = va(s, 31.5, 0.3)
        if a < 1: S_.putalpha(S_.getchannel("A").point(lambda x: int(x * a)))
        fr.alpha_composite(S_, (W // 2 - S_.width // 2, 1080))
    chip(fr, "ADALET BAKANI'NA SORU", s, 46.9, 53.3, col=YEL)
    if CUT <= s < CUT + 4.0:
        a = ap(s, CUT + 0.2, 0.3) * va(s, CUT + 3.7, 0.3); d = ImageDraw.Draw(fr, "RGBA")
        if a > 0.01:
            d.text((60, 1040), "Ömer Faruk Gergerlioğlu", font=F("black", 56), fill=WHITE + (int(255 * a),), stroke_width=4, stroke_fill=(0, 0, 0, int(200 * a)))
            d.text((60, 1115), "Milletvekili", font=F("bold", 42), fill=YEL + (int(255 * a),), stroke_width=3, stroke_fill=(0, 0, 0, int(200 * a)))

def tease_over(fr, t):
    d = ImageDraw.Draw(fr, "RGBA")
    ctext(d, 600, "BAKANA SORDU.", 96, WHITE, 1)
    if t > 1.15:
        S_ = stamp("CEVAP VEREMEDİ", RED, t - 1.15); S_ = S_.resize((int(S_.width * 1.35), int(S_.height * 1.35))); fr.alpha_composite(S_, (W // 2 - S_.width // 2, 700))

def gapcard(t):
    e = t - (M0 - GAP); fr = Image.new("RGBA", (W, H), (245, 245, 240, 255)) if e < 0.08 else Image.new("RGBA", (W, H), (10, 10, 12, 255))
    d = ImageDraw.Draw(fr, "RGBA"); ctext(d, 900, "NE SORDU?", 130, YEL, ap(e, 0.08, 0.12)); return fr

def endcard(t, last):
    e = t - (DUR - END); im = Image.fromarray(last).convert("L").convert("RGB")
    fr = Image.blend(im.crop((400, 0, 805, 720)).resize((W, H), Image.BILINEAR), Image.new("RGB", (W, H), (0, 0, 0)), 0.55 + 0.2 * eo(e)).convert("RGBA")
    d = ImageDraw.Draw(fr, "RGBA")
    ctext(d, 760, "Sorular", 120, WHITE, ap(e, 0.1, 0.3)); ctext(d, 900, "hâlâ cevapsız.", 120, YEL, ap(e, 0.5, 0.3) if e > 0.5 else 0)
    ctext(d, 1700, "Kaynak: TBMM Genel Kurulu kaydı", 34, (190, 190, 190), ap(e, 0.4, 0.3), "med"); return fr

def finish(fr, t, cut_times):
    for b in cut_times:
        if 0 <= t - b < 0.22:
            k = (t - b) / 0.22; s = 1.06 - 0.06 * eo(k); w, h = int(W / s), int(H / s)
            fr = fr.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
    if t > DUR - 0.35: fr.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * eio((t - DUR + 0.35) / 0.35)))))
    Lb = Image.new("RGBA", (W, 8)); ImageDraw.Draw(Lb).rectangle((0, 0, int(W * t / DUR), 7), fill=YEL + (230,)); fr.alpha_composite(Lb, (0, H - 8))
    return fr.convert("RGB")
CUTS = [M0, M0 + CUT - MAIN[0], DUR - END]

def render_t(t, arr):
    if t < M0 - GAP:
        s = TEASE[0] + t; fr = crop_full(arr, s); tease_over(fr, t); return finish(fr, t, CUTS)
    if t < M0: return finish(gapcard(t), t, CUTS)
    if t < DUR - END:
        s = MAIN[0] + t - M0; fr = crop_full(arr, s); info(fr, s); karaoke(fr, s); return finish(fr, t, CUTS)
    return finish(endcard(t, arr), t, CUTS)

def reader(a, b):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", str(a), "-t", str(b - a), "-i", SRC, "-vf", f"fps={FPS}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    n = 1280 * 720 * 3
    while True:
        buf = p.stdout.read(n)
        if len(buf) < n: break
        yield np.frombuffer(buf, np.uint8).reshape(720, 1280, 3)
def grab(s): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-ss", str(s), "-i", SRC, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout, np.uint8).reshape(720, 1280, 3)
if __name__ == "__main__":
    if len(sys.argv) > 1:
        ims = []
        for t in [float(x) for x in sys.argv[1].split(",")]:
            s = TEASE[0] + t if t < M0 - GAP else (MAIN[0] + t - M0 if t < DUR - END else MAIN[1] - 0.1)
            ims.append(render_t(t, grab(s)).resize((270, 480)))
        Sx = Image.new("RGB", (270 * len(ims), 480)); [Sx.paste(im, (i * 270, 0)) for i, im in enumerate(ims)]; Sx.save(T + "prev.png"); sys.exit()
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p", T + "v2.mp4"], stdin=subprocess.PIPE)
    N = int(DUR * FPS); i = 0; last = None
    r1 = reader(*TEASE); r2 = reader(*MAIN)
    while i < N:
        t = i / FPS
        if t < M0 - GAP: last = next(r1, last)
        elif M0 <= t < DUR - END: last = next(r2, last)
        ff.stdin.write(render_t(t, last).tobytes()); i += 1
    ff.stdin.close(); ff.wait(); print(DUR, M0)
