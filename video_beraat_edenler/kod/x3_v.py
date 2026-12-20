import sys, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from yardim import F, W, H, FPS, ap, va, eio, eo, clamp
import emin_cmp as C, emin_s2 as S2
from tb_v3 import S as SER
RED, WHITE, YEL = C.RED, C.WHITE, C.YEL; INK = (28, 26, 24); PAPER = (243, 238, 228); GREY = (120, 114, 104)
ctext, rect, stamp = S2.ctext, C.rect, C.stamp
T = "/tmp/claude-0/s/176994638755/scratchpad/x3/"; SRC = T + "src.mp4"; SW, SH = 1920, 1080
CAP = [(2.52, 4.86, "Türkiye bir hukuk devleti midir?", ["hukuk", "devleti"]),
       (4.86, 8.59, "Tabii diyecek ki: \"Türkiye bir hukuk devletidir, Anayasa'da öyle yazıyor.\"", ["Anayasa'da"]),
       (8.59, 13.55, "\"Türkiye laik, demokratik ve bir hukuk devletidir\" diyecek.", []),
       (13.55, 16.68, "Peki hukuk devletinde beraat edenler,", ["beraat"]),
       (16.68, 19.46, "mesela KHK ile atılıp beraat edenler", ["KHK", "beraat"]),
       (19.46, 21.93, "tekrar göreve döndürülmez mi?", ["göreve"]),
       (21.93, 24.55, "Veyahut da takipsizlik alanlar", ["takipsizlik"]),
       (24.55, 26.76, "tekrar göreve döndürülmez mi?", ["göreve"]),
       (26.76, 28.99, "Ama siz döndürmüyorsunuz.", ["döndürmüyorsunuz."]),
       (28.99, 30.03, "Neden?", ["Neden?"]),
       (30.03, 33.37, "Hukukun üstünde, yargının üstünde başka bir güç mü var?", ["başka", "güç"]),
       (33.37, 35.99, "Ve siz neden bu insanları döndürmüyorsunuz?", ["neden"]),
       (35.99, 37.8, "Efendim, bu insanlar", []),
       (37.8, 39.52, "FETÖ darbesinden dolayı", []),
       (39.52, 41.58, "uzaklaştırıldı diyebilirsiniz.", []),
       (41.58, 43.2, "FETÖ'ye karşıyız.", ["karşıyız."]),
       (43.2, 44.7, "Darbeye karşıyız,", ["karşıyız,"]),
       (44.7, 46.22, "darbecilere karşıyız.", ["karşıyız."]),
       (46.22, 49.83, "Veyahut da bu darbeyi yapanların örgütüne de karşıyız.", ["karşıyız."]),
       (49.83, 53.41, "Ama lütfen, hakkaniyet duygusunu geliştirmek istiyorsanız", ["hakkaniyet"]),
       (53.41, 54.79, "beraat edenleri", ["beraat"]),
       (54.79, 58.0, "ve takipsizlik alanları mutlaka", ["takipsizlik"]),
       (58.0, 61.4, "tekrar yeniden devlet kademelerinde değerlendirmek mecburiyetindesiniz.", ["mecburiyetindesiniz."]),
       (61.4, 64.1, "Aksi takdirde buraya hukuk devleti denmez.", ["hukuk", "devleti", "denmez."]),
       (64.1, 68.16, "Hâlâ devlet şüpheler üzerine, hâlâ devlet", ["şüpheler"]),
       (68.16, 71.5, "\"acaba\"lar üzerine bu insanların üzerine giderse, hep", []),
       (71.5, 75.56, "insan kaybederiz. Aynen 1960'ta kaybettiğimiz gibi,", ["kaybederiz.", "1960'ta"]),
       (75.56, 79.0, "71'de, 80'de kaybettiğimiz gibi, 97", ["71'de,", "80'de", "97"]),
       (79.0, 83.0, "postmodern darbede kaybettiğimiz gibi, sonra da 15 Temmuz'da bizim", ["15", "Temmuz'da"]),
       (83.0, 87.44, "vatan evlatlarımızı çaldıkları gibi, onları da kaybetmiş oluruz.", ["kaybetmiş"]),
       (87.44, 90.23, "Bütün bakanlıklara sesleniyorum: Lütfen", ["bakanlıklara"]),
       (90.23, 92.33, "beraat edenleri görevlerine döndürün!", ["görevlerine", "döndürün!"])]
WORDS = []
for a0, b0, txt, hl in CAP:
    ws = txt.split(); Lt = sum(len(w) + 1 for w in ws); t = a0
    for w in ws:
        d = (b0 - a0) * (len(w) + 1) / Lt; WORDS.append((t, t + d, w, w in hl)); t += d
GROUPS = []; cur = []
for wd in WORDS:
    cur.append(wd)
    if len(cur) == 3 or wd[2][-1] in ".,?!:" or sum(len(x[2]) for x in cur) > 16: GROUPS.append(cur); cur = []
if cur: GROUPS.append(cur)
def wtime(word):
    for w in WORDS:
        if w[2].startswith(word): return w[0]

# ---------------- edits ----------------
V = {30: dict(style="A", seg=[(13.55, 35.99), (61.4, 64.1), (87.44, 92.33)], end=0.7),
     40: dict(style="B", seg=[(2.52, 21.93), (30.03, 33.37), (35.99, 49.83), (61.4, 64.1)], end=0.9),
     50: dict(style="C", seg=[(13.55, 26.76), (43.2, 49.83), (64.1, 92.33)], end=2.2)}
def total(cfg): return sum(b - a for a, b in cfg["seg"]) + cfg["end"]
def orig(cfg, t):
    acc = 0
    for i, (a, b) in enumerate(cfg["seg"]):
        if t < acc + b - a: return a + t - acc, t - acc, i
        acc += b - a
    return cfg["seg"][-1][1] - 0.01, 99, len(cfg["seg"]) - 1

def crop(arr, x0, y0, cw, ch, ow, oh):
    x0 = max(0, min(SW - cw, x0)); y0 = max(0, min(SH - ch, y0))
    return Image.fromarray(arr[int(y0):int(y0 + ch), int(x0):int(x0 + cw)]).resize((ow, oh), Image.BILINEAR)
def zoom_for(idx, s):
    ci = max([i for i, c in enumerate(CAP) if s >= c[0] - 0.01] or [0]); return 1.0 if (ci + idx) % 2 == 0 else 1.16

# ---------------- style A: bands ----------------
HA = [(13.55, "BERAAT ETTİ.", "GÖREVE DÖNEMEDİ."), (30.03, "HUKUKUN ÜSTÜNDE", "BAŞKA BİR GÜÇ MÜ VAR?"),
      (61.4, "AKSİ TAKDİRDE", "HUKUK DEVLETİ DENMEZ"), (87.44, "BAKANLIKLARA ÇAĞRI:", "GÖREVE DÖNDÜRÜN")]
def style_A(arr, s, t, idx, local):
    bg = Image.fromarray(arr).resize((48, 27)).filter(ImageFilter.GaussianBlur(2)).resize((W, H), Image.BILINEAR)
    fr = Image.blend(bg, Image.new("RGB", (W, H), (8, 8, 10)), 0.55).convert("RGBA")
    z = zoom_for(idx, s); cw, ch = 864 / z, 1080 / z
    fr.paste(crop(arr, 900 - cw / 2, 520 - ch / 2 - (60 if z > 1 else 0), cw, ch, W, 1350), (0, 330))
    rect(fr, (0, 0, W, 330), (10, 10, 12, 255)); rect(fr, (0, 324, W, 330), RED + (255,)); d = ImageDraw.Draw(fr, "RGBA")
    hi = max(i for i, h in enumerate(HA) if s >= h[0] - 0.01); h0, l1, l2 = HA[hi]; a = 1 if hi == 0 else ap(s, h0, 0.2)
    ctext(d, 120, l1, 64 if len(l1) < 18 else 56, WHITE, a); ctext(d, 228, l2, 88 if len(l2) < 18 else 70, YEL, a)
    if 26.9 <= s < 29.0:
        St = stamp("DÖNDÜRÜLMEDİ", RED, s - 26.9); fr.alpha_composite(St, (W // 2 - St.width // 2, 1180))
    if t < 4.2:
        a2 = ap(t, 0.3, 0.3) * va(t, 3.9, 0.3); rect(fr, (40, 1360, 720, 1480), (10, 10, 12, int(215 * a2))); rect(fr, (40, 1360, 52, 1480), RED + (int(255 * a2),)); d = ImageDraw.Draw(fr, "RGBA")
        if a2 > 0.01:
            d.text((80, 1372), "Milletvekili", font=F("black", 48), fill=WHITE + (int(255 * a2),)); d.text((80, 1432), "TBMM Genel Kurulu", font=F("bold", 32), fill=YEL + (int(255 * a2),))
    rect(fr, (0, 1680, W, H), (10, 10, 12, 255)); d = ImageDraw.Draw(fr, "RGBA")
    for a0, b0, txt, hl in CAP:
        if a0 - 0.05 <= s < b0:
            f = F("black", 58); words = txt.split(); lines = []; cu = []
            for w in words:
                if cu and d.textlength(" ".join(cu + [w]), font=f) > 1000: lines.append(cu); cu = [w]
                else: cu.append(w)
            lines.append(cu); y = 1750 - (len(lines) - 1) * 34; pop = eo((s - a0 + 0.05) / 0.15)
            for ln in lines:
                x = 540 - d.textlength(" ".join(ln), font=f) / 2
                for w in ln:
                    d.text((x, y + int(10 * (1 - pop))), w, font=f, fill=(YEL if w in hl else WHITE) + (int(255 * pop),)); x += d.textlength(w + " ", font=f)
                y += 70
    return fr

# ---------------- style B: documentary karaoke ----------------
yy, xx = np.mgrid[0:H, 0:W]; rr = np.sqrt(((xx - W / 2) / (W * 0.75)) ** 2 + ((yy - H / 2) / (H * 0.7)) ** 2)
VIG = Image.fromarray(np.dstack([np.zeros((H, W, 3), np.uint8), (np.clip(rr - 0.45, 0, 1) * 330).clip(0, 200).astype(np.uint8)]), "RGBA")
g = np.zeros((H, W, 4), np.uint8); g[..., 3] = (np.clip((np.arange(H) - 1050) / 600, 0, 1) * 200)[:, None].astype(np.uint8); GRADB = Image.fromarray(g, "RGBA")
g2 = np.zeros((H, W, 4), np.uint8); g2[..., 3] = (np.clip((520 - np.arange(H)) / 520, 0, 1) * 190)[:, None].astype(np.uint8); GRADT = Image.fromarray(g2, "RGBA")
def grade(a):
    f = a.astype(np.float32); gr = f.mean(axis=2, keepdims=True); f = gr + (f - gr) * 0.72; f = (f - 128) * 1.12 + 122; return np.clip(f, 0, 255).astype(np.uint8)
def karaoke(fr, s, y=1330):
    d = ImageDraw.Draw(fr, "RGBA")
    for gr in GROUPS:
        if gr[0][0] - 0.03 <= s < gr[-1][1] + 0.02:
            f = F("black", 92); sp = d.textlength(" ", font=f); tw = sum(d.textlength(w[2], font=f) for w in gr) + sp * (len(gr) - 1)
            if tw > 1000: f = F("black", 72); sp = d.textlength(" ", font=f); tw = sum(d.textlength(w[2], font=f) for w in gr) + sp * (len(gr) - 1)
            x = 540 - tw / 2; pop = eo((s - gr[0][0] + 0.03) / 0.12)
            for a0, b0, w, hl in gr:
                ww = d.textlength(w, font=f); act = a0 <= s < b0 + 0.05
                if act: rect(fr, (int(x - 12), y - 8, int(x + ww + 12), y + 104), (RED if hl else YEL) + (255,), 14); d = ImageDraw.Draw(fr, "RGBA")
                col = (15, 15, 15) if act and not hl else WHITE
                d.text((x, y + int(16 * (1 - pop))), w, font=f, fill=col + (int(255 * pop),), stroke_width=0 if act else 5, stroke_fill=(0, 0, 0, int(230 * pop)))
                x += ww + sp
            return
def chip(fr, txt, s, a0, b0, y=330, col=RED):
    if not (a0 <= s < b0): return
    a = ap(s, a0, 0.2) * va(s, b0 - 0.25, 0.25); f = F("black", 48); d = ImageDraw.Draw(fr, "RGBA"); tw = d.textlength(txt, font=f); off = int(60 * (1 - eo((s - a0) / 0.3)))
    rect(fr, (60 - off, y, int(60 + tw + 80) - off, y + 88), (12, 12, 14, int(225 * a)), 12); rect(fr, (60 - off, y, 72 - off, y + 88), col + (int(255 * a),)); d = ImageDraw.Draw(fr, "RGBA")
    if a > 0.01: d.text((100 - off, y + 44), txt, font=f, fill=WHITE + (int(255 * a),), anchor="lm")
def style_B(arr, s, t, idx, local):
    z = zoom_for(idx, s) * 1.0; cw, ch = 607 / z, 1080 / z
    sub = grade(np.asarray(crop(arr, 900 - cw / 2, 500 - ch / 2 - (50 if z > 1 else 0), cw, ch, int(cw), int(ch))))
    fr = Image.fromarray(sub).resize((W, H), Image.BILINEAR).convert("RGBA"); fr.alpha_composite(VIG); fr.alpha_composite(GRADB); fr.alpha_composite(GRADT)
    d = ImageDraw.Draw(fr, "RGBA")
    d.ellipse((60, 132, 84, 156), fill=RED + (255,)); d.text((100, 144), "TBMM GENEL KURULU", font=F("black", 40), fill=WHITE + (235,), anchor="lm", stroke_width=3, stroke_fill=(0, 0, 0, 160))
    if s < 8.59:  # hook question
        a = va(s, 8.3, 0.3); ctext(d, 330, "TÜRKİYE BİR", 92, WHITE, a); ctext(d, 450, "HUKUK DEVLETİ Mİ?", 94, YEL, a)
    if 8.59 <= s < 13.55:
        a = ap(s, 8.59, 0.2) * va(s, 13.3, 0.25); rect(fr, (80, 300, 1000, 700), (245, 243, 236, int(240 * a)), 18); rect(fr, (80, 300, 1000, 384), (24, 40, 90, int(250 * a)), 18); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 342, "ANAYASA · MADDE 2", 46, WHITE, a)
        if a > 0.01:
            for i, ln in enumerate(["“…demokratik, lâik ve sosyal", "bir hukuk Devletidir.”"]): d.text((540, 480 + i * 92), ln, font=SER("bi", 66), fill=(20, 20, 24, int(255 * a)), anchor="mm")
    chip(fr, "KHK İLE İHRAÇ → BERAAT", s, 16.8, 21.9)
    chip(fr, "SORU: GÖREVE İADE NEDEN YOK?", s, 30.1, 33.37, col=YEL)
    chip(fr, "“DARBEYE KARŞIYIZ”", s, 43.2, 49.83)
    if s >= 61.4:
        a = ap(s, 61.6, 0.25); rect(fr, (0, 300, W, 760), (10, 10, 12, int(200 * a))); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 410, "AKSİ TAKDİRDE", 78, WHITE, a); ctext(d, 530, "BURAYA HUKUK DEVLETİ", 78, YEL, ap(s, 62.3, 0.2) if s > 62.3 else 0); ctext(d, 650, "DENMEZ.", 110, RED, ap(s, 63.3, 0.15) if s > 63.3 else 0)
        return fr
    karaoke(fr, s); return fr

# ---------------- style C: paper dossier + years ----------------
rng = np.random.default_rng(5)
PAP = Image.fromarray(np.clip(np.full((H, W, 3), PAPER, np.float32) + rng.normal(0, 3.0, (H, W, 1)), 0, 255).astype(np.uint8)).convert("RGBA")
VX, VY, VW, VH = 50, 560, 980, 551
shl = Image.new("RGBA", (W, H)); ImageDraw.Draw(shl).rectangle((VX + 10, VY + 16, VX + VW + 30, VY + VH + 36), fill=(0, 0, 0, 90)); SHADOW = shl.filter(ImageFilter.GaussianBlur(18))
HC = [(13.55, "Beraat edenler", "neden dönemiyor?"), (43.2, "“Darbeye karşıyız,", "darbecilere karşıyız.”"), (64.1, "Şüpheyle hareket edilirse", "“hep kaybederiz”"), (87.44, "Bütün bakanlıklara:", "“Göreve döndürün.”")]
YEARS = [("1960", wtime("1960")), ("1971", wtime("71'de")), ("1980", wtime("80'de")), ("1997", wtime("97")), ("15 TEMMUZ", wtime("15"))]
def style_C(arr, s, t, idx, local):
    fr = PAP.copy(); d = ImageDraw.Draw(fr, "RGBA")
    d.line((60, 110, 1020, 110), fill=INK + (255,), width=3); d.line((60, 118, 1020, 118), fill=INK + (255,), width=1)
    d.text((540, 72), "MECLİS KÜRSÜSÜ", font=SER("b", 46), fill=INK + (255,), anchor="mm")
    hi = max(i for i, h in enumerate(HC) if s >= h[0] - 0.01); h0, l1, l2 = HC[hi]; e = s - h0; a1 = 1 if hi == 0 else ap(e, 0, 0.25); a2 = 1 if hi == 0 else ap(e, 0.2, 0.25)
    if t < 2.6 and hi == 0: l1, l2, a1, a2 = "Her darbede kaybettik.", "Yine mi kaybedeceğiz?", 1, 1
    f1 = SER("b", 80 if len(l1) < 22 else 66); f2 = SER("bi", 84 if len(l2) < 22 else 72)
    d.text((540, 260), l1, font=f1, fill=INK + (int(255 * a1),), anchor="mm"); tw = d.textlength(l2, font=f2); u = eo((e - 0.4) / 0.5) if hi or t >= 2.6 else eo(t / 0.6)
    d.text((540, 365), l2, font=f2, fill=RED + (int(255 * a2),), anchor="mm")
    if u > 0: d.rectangle((540 - tw / 2 - 8, 418, 540 - tw / 2 - 8 + (tw + 16) * u, 430), fill=RED + (255,))
    z = 1.0 if (idx + (1 if s > 75 else 0)) % 2 == 0 else 1.3; cw, ch = SW / z, SH / z
    v = crop(arr, 900 - cw / 2, 520 - ch / 2 - (60 if z > 1 else 0), cw, ch, VW, VH)
    fr.alpha_composite(SHADOW); ImageDraw.Draw(fr).rectangle((VX - 14, VY - 14, VX + VW + 14, VY + VH + 14), fill=(255, 255, 255, 255)); fr.paste(v, (VX, VY))
    d = ImageDraw.Draw(fr, "RGBA"); d.rectangle((VX + 20, VY + 20, VX + 330, VY + 64), fill=RED + (230,)); d.text((VX + 175, VY + 42), "TBMM · GENEL KURUL", font=F("black", 24), fill=(255, 255, 255, 255), anchor="mm")
    # typewriter caption
    for a0, b0, txt, hl in CAP:
        if a0 - 0.02 <= s < b0:
            ws = [w for w in WORDS if a0 - 0.001 <= w[0] < b0 - 0.001]; f = SER("r", 60); lines = []; cu = []
            for w in ws:
                if cu and d.textlength(" ".join(x[2] for x in cu + [w]), font=f) > 940: lines.append(cu); cu = [w]
                else: cu.append(w)
            lines.append(cu); y = 1180
            for ln in lines:
                x = 70
                for w0, w1, w, h_ in ln:
                    if s >= w0 - 0.02:
                        ww = d.textlength(w, font=f)
                        if h_:
                            k = eo((s - w0) / 0.25); L = Image.new("RGBA", fr.size); ImageDraw.Draw(L).rectangle((x - 6, y + 14, x - 6 + (ww + 12) * k, y + 70), fill=(255, 222, 80, 210)); fr.alpha_composite(L); d = ImageDraw.Draw(fr, "RGBA")
                        d.text((x, y), w, font=f, fill=INK + (255,)); x += ww + d.textlength(" ", font=f)
                y += 78
            break
    # years timeline
    d.line((60, 1470, 1020, 1470), fill=INK + (255,), width=2); d.text((60, 1492), "KAYBEDİLEN YILLAR", font=F("black", 30), fill=RED + (255,))
    for i, (yl, yt) in enumerate(YEARS):
        x = 140 + i * 200; on = s >= yt - 0.05; a = ap(s, yt - 0.05, 0.2) if on else 0
        d.line((x, 1600, x + 200 if i < 4 else x, 1600), fill=(200, 194, 184, 255), width=4)
        if on and i < 4 and s >= YEARS[i + 1][1] - 0.05: d.line((x, 1600, x + 200, 1600), fill=RED + (255,), width=4)
        r_ = 16 + int(10 * a * (1 - eo((s - yt) / 0.4)) if on else 0)
        d.ellipse((x - r_, 1600 - r_, x + r_, 1600 + r_), fill=(RED if on else (200, 194, 184)) + (255,))
        d.text((x, 1660), yl, font=F("black", 40 if i < 4 else 32), fill=(INK if on else (180, 174, 164)) + (255,), anchor="mm")
    return fr
def endC(t, D):
    e = t - (D - 2.2); fr = PAP.copy(); d = ImageDraw.Draw(fr, "RGBA")
    d.line((60, 110, 1020, 110), fill=INK + (255,), width=3); d.text((540, 72), "MECLİS KÜRSÜSÜ", font=SER("b", 46), fill=INK + (255,), anchor="mm")
    d.text((540, 760), "Beraat edenler", font=SER("b", 96), fill=INK + (int(255 * ap(e, 0.1, 0.3)),), anchor="mm")
    a2 = ap(e, 0.5, 0.3) if e > 0.5 else 0
    d.text((540, 890), "hâlâ göreve dönmeyi", font=SER("bi", 84), fill=RED + (int(255 * a2),), anchor="mm"); d.text((540, 990), "bekliyor.", font=SER("bi", 84), fill=RED + (int(255 * a2),), anchor="mm")
    d.text((540, 1760), "Kaynak: TBMM Genel Kurulu kaydı", font=SER("i", 34), fill=GREY + (255,), anchor="mm"); return fr

STY = {"A": style_A, "B": style_B, "C": style_C}
def render_t(cfg, t, arr):
    D = total(cfg); s, local, idx = orig(cfg, t)
    if cfg["style"] == "C" and t >= D - cfg["end"]: fr = endC(t, D)
    else: fr = STY[cfg["style"]](arr, s, t, idx, local)
    if t > 0.3 and local < 0.22:
        k = eo(local / 0.22); sc = 1.05 - 0.05 * k; w, h = int(W / sc), int(H / sc)
        fr = fr.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
    if t > D - 0.35: fr.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * eio((t - D + 0.35) / 0.35)))))
    d = ImageDraw.Draw(fr); d.rectangle((0, H - 8, int(W * t / D), H), fill=YEL if cfg["style"] != "C" else RED)
    return fr.convert("RGB")
def grab(s): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-ss", str(min(s, 92.1)), "-i", SRC, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout, np.uint8).reshape(SH, SW, 3)
def reader(a, b):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", str(a), "-t", str(b - a + 0.2), "-i", SRC, "-vf", f"fps={FPS}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    n = SW * SH * 3
    while True:
        buf = p.stdout.read(n)
        if len(buf) < n: break
        yield np.frombuffer(buf, np.uint8).reshape(SH, SW, 3)
    p.kill()
def render(n):
    cfg = V[n]; D = total(cfg)
    if len(sys.argv) > 2:
        ims = [render_t(cfg, float(x), grab(orig(cfg, float(x))[0])).resize((270, 480)) for x in sys.argv[2].split(",")]
        Sx = Image.new("RGB", (270 * len(ims), 480)); [Sx.paste(im, (i * 270, 0)) for i, im in enumerate(ims)]; Sx.save(T + f"prev{n}.png"); return
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p", T + f"v{n}.mp4"], stdin=subprocess.PIPE)
    readers = [reader(a, b) for a, b in cfg["seg"]]; last = None; cur_i = -1; acc = 0
    for i in range(int(D * FPS)):
        t = i / FPS; s, local, idx = orig(cfg, t)
        if local < 90:
            last = next(readers[idx], last)
        ff.stdin.write(render_t(cfg, t, last).tobytes())
    ff.stdin.close(); ff.wait()
    # audio
    k = len(cfg["seg"]); fc = [f"[1:a]highpass=f=80,acompressor=threshold=-22dB:ratio=3,aresample=48000,asplit={k}" + "".join(f"[p{i}]" for i in range(k))]
    for i, (a, b) in enumerate(cfg["seg"]): fc.append(f"[p{i}]atrim={a:.3f}:{b:.3f},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={b - a - 0.04:.3f}:d=0.04[c{i}]")
    fc.append("".join(f"[c{i}]" for i in range(k)) + f"concat=n={k}:v=0:a=1,loudnorm=I=-16:TP=-2,aresample=48000,apad,atrim=end={D:.3f},asplit[vo][sc]")
    fc.append(f"[2:a]aresample=48000,atrim=end={D:.3f},volume=-17dB,afade=t=out:st={D - 1.3:.3f}:d=1.3[m0];[m0][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[m]")
    ins = ["-i", T + f"v{n}.mp4", "-i", SRC, "-i", "sevinc/music60.wav"]; lab = "[vo][m]"; j = 3; acc = 0
    for a, b in cfg["seg"][:-1]:
        acc += b - a; ins += ["-i", "en/whoosh.wav"]; fc.append(f"[{j}:a]aresample=48000,lowpass=f=3000,volume=0.12,adelay={int(max(0, acc - 0.2)*1000)}:all=1[e{j}]"); lab += f"[e{j}]"; j += 1
    booms = {"A": [26.9], "B": [63.3], "C": []}[cfg["style"]]
    for bt in booms:
        acc = 0
        for a, b in cfg["seg"]:
            if a <= bt < b: ins += ["-i", "yk/boom.wav"]; fc.append(f"[{j}:a]aresample=48000,lowpass=f=900,volume=0.3,adelay={int((acc + bt - a)*1000)}:all=1[e{j}]"); lab += f"[e{j}]"; j += 1
            acc += b - a
    fc.append(f"anullsrc=r=48000:cl=stereo,atrim=end={D:.3f}[base];[base]{lab}amix=inputs={j}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]")
    subprocess.run(["ffmpeg", "-v", "error", "-y"] + ins + ["-filter_complex", ";".join(fc), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                    "-t", f"{D:.3f}", "-movflags", "+faststart", T + f"final{n}.mp4"], check=True)
    print(n, round(D, 2))
if __name__ == "__main__":
    for n in sys.argv[1].split(","): render(int(n))
