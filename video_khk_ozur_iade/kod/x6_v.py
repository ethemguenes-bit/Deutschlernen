import sys, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from yardim import F, W, H, FPS, ap, va, eio, eo
import emin_cmp as C, emin_s2 as S2
from tb_v3 import S as SER
RED, WHITE, YEL = C.RED, C.WHITE, C.YEL; INK = (28, 26, 24); PAPER = (243, 238, 228); GREY = (120, 114, 104)
ctext, rect, stamp = S2.ctext, C.rect, C.stamp
T = "/tmp/claude-0/s/176994638755/scratchpad/x6/"; SRC = T + "src.mp4"; SW, SH = 1280, 720; SDUR = 59.1
CAP = [(6.25, 9.41, "AKP savunma almadan, yargılamadan, kovuşturmadan", ["savunma"]),
       (9.41, 12.62, "152 bin kişiyi KHK'larla işten atan bir parti olarak", ["152", "bin"]),
       (12.62, 13.9, "tarihe geçmiştir.", []),
       (13.9, 15.94, "Üzerinden yıllar geçmesine rağmen", ["yıllar"]),
       (15.94, 19.71, "bir suçu ispatlanamayan, yargılanmayan, soruşturma geçirmeyen,", ["ispatlanamayan,"]),
       (19.71, 21.61, "soruşturma geçirmesine rağmen", []),
       (21.61, 24.45, "beraat eden 100 bini aşkın insana zulmettiniz.", ["beraat", "zulmettiniz."]),
       (24.6, 26.79, "(…) araştırma şirketi, KHK'lıların", []),
       (26.79, 29.55, "yüzde 99'unun adalet duygusunun", ["yüzde", "99'unun"]),
       (29.55, 30.75, "aşındığını söylüyor.", ["aşındığını"]),
       (30.85, 32.44, "Asılsız fişleme,", ["fişleme,"]),
       (32.44, 34.66, "ihbar ve dedikodularla insanların", ["ihbar", "dedikodularla"]),
       (34.66, 36.2, "işten atılması zulümdür.", ["zulümdür."]),
       (36.45, 38.06, "10 yıl geçmesine rağmen", ["10", "yıl"]),
       (38.06, 40.72, "suçunu ispatlayamadığınız bu yurttaşlardan", []),
       (40.72, 42.08, "resmî özür dilenmeli,", ["özür"]),
       (42.08, 44.7, "hakları iade, zararları tazmin edilmelidir.", ["iade,", "tazmin"]),
       (44.85, 48.44, "Tıpkı kayyumun Van'da işten attığı 223 işçi gibi,", []),
       (48.44, 50.87, "mahkemeler KHK'lıları haklı bulsa da", ["haklı"]),
       (50.87, 52.72, "kararlar uygulanmıyor.", ["uygulanmıyor."]),
       (52.72, 55.41, "AKP, AİHM, AYM ve yerel mahkemeler,", ["AİHM,", "AYM"]),
       (55.41, 57.72, "mahkeme kararlarını uygulamak zorundadır.", ["zorundadır."])]
WORDS = []
for a0, b0, txt, hl in CAP:
    ws = txt.split(); Lt = sum(len(w) + 1 for w in ws); t = a0
    for w in ws:
        d = (b0 - a0) * (len(w) + 1) / Lt; WORDS.append((t, t + d, w, w in hl)); t += d
GROUPS = []; cur = []
for wd in WORDS:
    cur.append(wd)
    if len(cur) == 3 or wd[2][-1] in ".,?!:" or sum(len(x[2]) for x in cur) > 15: GROUPS.append(cur); cur = []
if cur: GROUPS.append(cur)
def wt(word):
    for w in WORDS:
        if w[2].startswith(word): return w[0]
LONG = [(6.25, 57.78)]
SHORT = [(6.25, 13.84), (21.61, 24.5), (36.4, 44.75)]
EDITS = {"A_uzun": ("A", LONG, 2.8), "A_kisa": ("A", SHORT, 1.6), "B_uzun": ("B", LONG, 2.8), "B_kisa": ("B", SHORT, 1.6), "C_uzun": ("C", LONG, 2.8), "C_kisa": ("C", SHORT, 1.8)}

class Ed:
    def __init__(s, name):
        s.name = name; s.style, s.seg, s.end = EDITS[name]; s.starts = []; acc = 0
        for a, b in s.seg: s.starts.append(acc); acc += b - a
        s.D = acc + s.end
    def orig(s, t):
        for i, (a, b) in enumerate(s.seg):
            if t < s.starts[i] + b - a: return a + t - s.starts[i], t - s.starts[i], i
        return s.seg[-1][1] - 0.01, 99, len(s.seg) - 1
    def out_t(s, src):
        for i, (a, b) in enumerate(s.seg):
            if a <= src < b: return s.starts[i] + src - a
    def pick(s, t, table):  # table entries start with src time; return (k, out_time) of the latest one reached in this edit
        src, local, idx = s.orig(t); best = (0, 0.0)
        for k, row in enumerate(table):
            o = s.out_t(row[0]) if row[0] > s.seg[0][0] else 0.0
            if o is not None and o <= t + 1e-6: best = (k, o)
        return best

def crop(arr, cx, cy, size, out):
    x0 = max(0, min(SW - size, cx - size / 2)); y0 = max(0, min(SH - size, cy - size / 2))
    im = Image.fromarray(arr[int(y0):int(y0 + size), int(x0):int(x0 + size)]).resize((out, out), Image.LANCZOS)
    return im.filter(ImageFilter.UnsharpMask(2, 60, 2))
S_NOW = [0.0]
def vid(arr, idx, local, out, zmax=1.18):
    ci = max([i for i, c in enumerate(CAP) if S_NOW[0] >= c[0] - 0.01] or [0]); z = (1.0 if (ci // 2 + idx) % 2 == 0 else zmax) * (1 + 0.03 * ((S_NOW[0] - CAP[ci][0]) % 6) / 6); size = 640 / z
    return crop(arr, 560, 360 if z < 1.05 else 310, size, out)
def wrapw(d, words, f, mw):
    lines = []; cu = []
    for w in words:
        if cu and d.textlength(" ".join(x[2] for x in cu + [w]), font=f) > mw: lines.append(cu); cu = [w]
        else: cu.append(w)
    return lines + [cu]
def wrap(d, txt, f, mw):
    lines = []; cu = ""
    for w in txt.split():
        if cu and d.textlength(cu + " " + w, font=f) > mw: lines.append(cu); cu = w
        else: cu = (cu + " " + w).strip()
    return lines + [cu]
def karaoke(fr, s, y, size=88):
    d = ImageDraw.Draw(fr, "RGBA")
    for gr in GROUPS:
        if gr[0][0] - 0.03 <= s < gr[-1][1] + 0.02:
            f = F("black", size); sp = d.textlength(" ", font=f); tw = sum(d.textlength(w[2], font=f) for w in gr) + sp * (len(gr) - 1)
            if tw > 1000: f = F("black", int(size * 0.8)); sp = d.textlength(" ", font=f); tw = sum(d.textlength(w[2], font=f) for w in gr) + sp * (len(gr) - 1)
            x = 540 - tw / 2; pop = eo((s - gr[0][0] + 0.03) / 0.12)
            for a0, b0, w, hl in gr:
                ww = d.textlength(w, font=f); act = a0 <= s < b0 + 0.05
                if act: rect(fr, (int(x - 12), y - 8, int(x + ww + 12), y + size + 14), (RED if hl else YEL) + (255,), 14); d = ImageDraw.Draw(fr, "RGBA")
                col = (15, 15, 15) if act and not hl else WHITE
                d.text((x, y + int(16 * (1 - pop))), w, font=f, fill=col + (int(255 * pop),), stroke_width=0 if act else 5, stroke_fill=(0, 0, 0, int(230 * pop)))
                x += ww + sp
            return

# ---------- A: bands ----------
HA = [(0, "152 BİN KİŞİ", "SAVUNMA ALINMADAN İHRAÇ"), (13.9, "YILLAR GEÇTİ,", "SUÇ İSPATLANAMADI"), (21.61, "“BERAAT EDEN 100 BİNİ AŞKIN", "İNSANA ZULMETTİNİZ”"),
      (24.6, "ARAŞTIRMA: KHK'LILARIN %99'U", "“ADALET DUYGUSU AŞINDI”"), (30.85, "“FİŞLEME, İHBAR VE DEDİKODUYLA", "İŞTEN ATMAK ZULÜMDÜR”"), (36.45, "10 YIL SONRA ÇAĞRI:", "ÖZÜR · İADE · TAZMİN"),
      (48.44, "MAHKEME KARARLARI", "UYGULANMIYOR"), (52.72, "“KARARLAR", "UYGULANMAK ZORUNDA”")]
def style_A(E, arr, s, t, idx, local):
    fr = Image.new("RGBA", (W, H), (10, 10, 12, 255))
    fr.paste(vid(arr, idx, local, 1080), (0, 380)); d = ImageDraw.Draw(fr, "RGBA")
    rect(fr, (0, 374, W, 380), RED + (255,)); rect(fr, (0, 1460, W, 1466), RED + (255,)); d = ImageDraw.Draw(fr, "RGBA")
    k, o = E.pick(t, HA); _, l1, l2 = HA[k]; a = 1 if k == 0 else ap(t, o, 0.2)
    ctext(d, 140, l1, 66 if len(l1) < 18 else 58, WHITE, a); ctext(d, 252, l2, 86 if len(l2) < 18 else 70, YEL, a)
    if 50.95 <= s < 52.75:
        St = stamp("UYGULANMIYOR", RED, s - 50.95); fr.alpha_composite(St, (W // 2 - St.width // 2, 1180))
    if True:
        a2 = 1.0; rect(fr, (40, 1290, 640, 1410), (10, 10, 12, int(215 * a2))); rect(fr, (40, 1290, 52, 1410), RED + (int(255 * a2),)); d = ImageDraw.Draw(fr, "RGBA")
        if a2 > 0.01:
            d.text((80, 1300), "Mahmut Dindar", font=F("black", 48), fill=WHITE + (int(255 * a2),)); d.text((80, 1362), "DEM Parti Van Milletvekili", font=F("bold", 32), fill=YEL + (int(255 * a2),))
    for a0, b0, txt, hl in [c for c in CAP if c[0] - 0.05 <= s][-1:]:
        if a0 - 0.05 <= s < b0 + 0.25:
            f = F("black", 62); lines = wrap(d, txt, f, 980); y = 1640 - (len(lines) - 1) * 38; pop = eo((s - a0 + 0.05) / 0.15)
            for ln in lines:
                ws = ln.split(); x = 540 - d.textlength(ln, font=f) / 2
                for w in ws:
                    d.text((x, y + int(10 * (1 - pop))), w, font=f, fill=(YEL if w in hl else WHITE) + (int(255 * pop),)); x += d.textlength(w + " ", font=f)
                y += 76
    return fr
def end_A(E, t):
    e = t - (E.D - E.end); fr = Image.new("RGBA", (W, H), (10, 10, 12, 255)); d = ImageDraw.Draw(fr, "RGBA")
    ctext(d, 700, "“RESMÎ ÖZÜR DİLENMELİ,", 70, WHITE, ap(e, 0.05, 0.25)); ctext(d, 810, "HAKLARI İADE EDİLMELİ”", 76, YEL, ap(e, 0.35, 0.25) if e > 0.35 else 0); ctext(d, 920, "— Mahmut Dindar, TBMM", 44, (200, 200, 200), ap(e, 0.35, 0.25) if e > 0.35 else 0)
    ctext(d, 1100, "Kaynak: TBMM Genel Kurulu kaydı", 34, (170, 170, 170), ap(e, 0.6, 0.3) if e > 0.6 else 0); return fr

# ---------- B: news ----------
HB = [(0, "MECLİS'TE KHK TARTIŞMASI", "“152 BİN KİŞİ SAVUNMA ALINMADAN İŞTEN ATILDI”"), (13.9, "MECLİS'TE KHK TARTIŞMASI", "“YILLARDIR SUÇU İSPATLANAMAYAN İNSANLAR”"),
      (21.61, "BERAAT EDENLER", "“100 BİNİ AŞKIN İNSANA ZULMETTİNİZ”"), (24.6, "ARAŞTIRMA", "“KHK'LILARIN %99'UNUN ADALET DUYGUSU AŞINDI”"),
      (36.45, "ÇAĞRI: ÖZÜR, İADE, TAZMİN", "“10 YILDIR SUÇU İSPATLANAMAYAN YURTTAŞLARDAN ÖZÜR DİLENMELİ”"), (48.44, "MAHKEME KARARLARI", "“MAHKEMELER HAKLI BULSA DA KARARLAR UYGULANMIYOR”")]
TICK = "MAHMUT DİNDAR · DEM PARTİ VAN MİLLETVEKİLİ  •  TBMM GENEL KURULU  •  KHK ile ihraç edilenler için resmî özür, hakların iadesi ve tazminat çağrısı  •  “Mahkeme kararları uygulanmalı”  •  "
def style_B(E, arr, s, t, idx, local):
    bg = Image.fromarray(arr).resize((27, 48)).filter(ImageFilter.GaussianBlur(1.5)).resize((W, H), Image.BILINEAR)
    fr = Image.blend(bg, Image.new("RGB", (W, H), (6, 6, 8)), 0.72).convert("RGBA")
    fr.paste(vid(arr, idx, local, 1080), (0, 250)); d = ImageDraw.Draw(fr, "RGBA")
    g = np.zeros((300, W, 4), np.uint8); g[..., 3] = (np.linspace(0, 1, 300) ** 1.5 * 190)[:, None].astype(np.uint8); fr.alpha_composite(Image.fromarray(g, "RGBA"), (0, 1030))
    rect(fr, (50, 110, 345, 180), RED + (255,), 6); d = ImageDraw.Draw(fr, "RGBA")
    if int(t * 2) % 2 == 0: d.ellipse((72, 133, 96, 157), fill=WHITE + (255,))
    d.text((112, 145), "GÜNDEM", font=F("black", 42), fill=WHITE + (255,), anchor="lm")
    rect(fr, (345, 110, 715, 180), (245, 245, 245, 240), 6); d = ImageDraw.Draw(fr, "RGBA"); d.text((367, 145), "TBMM KAYDI", font=F("black", 40), fill=(20, 20, 22, 255), anchor="lm")
    if False and t < 2.6:
        a = va(t, 2.3, 0.28)
        for i, (txt, bgc, fg, sz) in enumerate([("152 BİN", RED, WHITE, 130), ("KHK’LI", WHITE, RED, 130)]):
            f = F("black", sz); tw = d.textlength(txt, font=f); y = 330 + i * 165; x0 = 540 - tw / 2 - 30
            rect(fr, (int(x0), y, int(x0 + tw + 60), y + sz + 40), bgc + (int(250 * a),), 4); d = ImageDraw.Draw(fr, "RGBA")
            if a > 0.01: d.text((540, y + (sz + 40) / 2), txt, font=f, fill=fg + (int(255 * a),), anchor="mm")
    if local < 90: karaoke(fr, s, 1170); d = ImageDraw.Draw(fr, "RGBA")
    k, o = E.pick(t, HB); _, tag, txt = HB[k]; e = t - o; wipe = 1 if k == 0 else eo(e / 0.3)
    f = F("black", 48); lines = wrap(d, txt, f, 930); y0 = 1430; y1 = y0 + 36 + 60 * len(lines)
    ft = F("black", 38); tw = d.textlength(tag, font=ft)
    rect(fr, (40, y0 - 64, int(40 + (tw + 50) * wipe), y0), RED + (255,)); rect(fr, (40, y0, int(40 + 1000 * wipe), y1), (250, 250, 250, 255)); rect(fr, (40, y1, 1040, y1 + 10), RED + (255,)); d = ImageDraw.Draw(fr, "RGBA")
    ta = 1 if k == 0 else ap(e, 0.15, 0.2)
    if ta > 0.01:
        d.text((65, y0 - 32), tag, font=ft, fill=WHITE + (int(255 * ta),), anchor="lm")
        for i, ln in enumerate(lines): d.text((66, y0 + 18 + i * 60), ln, font=f, fill=(15, 15, 18, int(255 * ta)))
    rect(fr, (0, 1690, W, 1770), (14, 14, 18, 245)); d = ImageDraw.Draw(fr, "RGBA")
    fk = F("bold", 38); L = d.textlength(TICK, font=fk); x = 1080 - (t * 190) % L
    while x < 1080: d.text((x, 1730), TICK, font=fk, fill=WHITE + (240,), anchor="lm"); x += L
    rect(fr, (0, 1690, 230, 1770), YEL + (255,)); d = ImageDraw.Draw(fr, "RGBA"); d.text((115, 1730), "GÜNDEM", font=F("black", 40), fill=(15, 15, 18, 255), anchor="mm")
    for row in HB[1:]:
        c = E.out_t(row[0])
        if c is not None and -0.18 <= t - c < 0.22:
            p = (t - c + 0.18) / 0.4; xc = -700 + p * 2500
            Ly = Image.new("RGBA", (W, H)); ImageDraw.Draw(Ly).polygon([(xc, 0), (xc + 420, 0), (xc - 480, H), (xc - 900, H)], fill=RED + (235,)); fr.alpha_composite(Ly)
    return fr
def end_B(E, t, last):
    e = t - (E.D - E.end); fr = last.copy(); a = eo(e / 0.3); fr.alpha_composite(Image.new("RGBA", (W, H), (10, 10, 12, int(225 * a)))); d = ImageDraw.Draw(fr, "RGBA")
    ctext(d, 740, "ÖZÜR · İADE · TAZMİN", 80, WHITE, a); bb = ap(e, 0.3, 0.25) if e > 0.3 else 0
    ctext(d, 850, "MECLİS KÜRSÜSÜNDEN", 70, YEL, bb); ctext(d, 950, "ÇAĞRI", 96, YEL, bb); ctext(d, 1090, "Kaynak: TBMM Genel Kurulu kaydı", 34, (200, 200, 200), a); return fr

# ---------- C: paper dossier + process ----------
rng = np.random.default_rng(5)
PAP = Image.fromarray(np.clip(np.full((H, W, 3), PAPER, np.float32) + rng.normal(0, 3.0, (H, W, 1)), 0, 255).astype(np.uint8)).convert("RGBA")
VX, VY, VS = 110, 470, 860
shl = Image.new("RGBA", (W, H)); ImageDraw.Draw(shl).rectangle((VX + 10, VY + 16, VX + VS + 30, VY + VS + 36), fill=(0, 0, 0, 90)); SHADOW = shl.filter(ImageFilter.GaussianBlur(18))
HC = [(0, "152 bin kişi.", "Savunma alınmadan."), (13.9, "Yıllar geçti,", "suç ispatlanamadı."), (21.61, "“Beraat eden 100 bini", "aşkın insana zulmettiniz.”"),
      (24.6, "Bir araştırmaya göre %99:", "“Adalet duygusu aşındı”"), (30.85, "Fişleme, ihbar, dedikodu:", "“Zulümdür.”"), (36.45, "10 yıl sonra talep:", "Özür. İade. Tazmin."),
      (48.44, "Mahkeme kararları", "“uygulanmıyor”")]
STEPS = [("KHK İLE İHRAÇ", 0.0), ("BERAAT", 21.61), ("10 YIL", 36.45), ("ÖZÜR·İADE·TAZMİN?", 40.72)]
def style_C(E, arr, s, t, idx, local):
    fr = PAP.copy(); d = ImageDraw.Draw(fr, "RGBA")
    d.line((60, 110, 1020, 110), fill=INK + (255,), width=3); d.line((60, 118, 1020, 118), fill=INK + (255,), width=1)
    d.text((540, 72), "MECLİS KÜRSÜSÜ", font=SER("b", 46), fill=INK + (255,), anchor="mm")
    k, o = E.pick(t, HC); _, l1, l2 = HC[k]; e = t - o; a1 = 1 if k == 0 else ap(e, 0, 0.25); a2 = 1 if k == 0 else ap(e, 0.2, 0.25)
    if not l2: l2 = l1; l1 = ""
    f1 = SER("b", 78 if len(l1) < 22 else 64); f2 = SER("bi", 84 if len(l2) < 22 else 66)
    d.text((540, 245), l1, font=f1, fill=INK + (int(255 * a1),), anchor="mm"); tw = d.textlength(l2, font=f2); u = eo(t / 0.6) if k == 0 else eo((e - 0.4) / 0.5)
    d.text((540, 350), l2, font=f2, fill=RED + (int(255 * a2),), anchor="mm")
    if u > 0: d.rectangle((540 - tw / 2 - 8, 402, 540 - tw / 2 - 8 + (tw + 16) * u, 413), fill=RED + (255,))
    fr.alpha_composite(SHADOW); ImageDraw.Draw(fr).rectangle((VX - 14, VY - 14, VX + VS + 14, VY + VS + 14), fill=(255, 255, 255, 255)); fr.paste(vid(arr, idx, local, VS), (VX, VY))
    d = ImageDraw.Draw(fr, "RGBA"); d.rectangle((VX + 20, VY + 20, VX + 330, VY + 64), fill=RED + (230,)); d.text((VX + 175, VY + 42), "TBMM · GENEL KURUL", font=F("black", 24), fill=(255, 255, 255, 255), anchor="mm")
    for a0, b0, txt, hl in [c for c in CAP if c[0] - 0.05 <= s][-1:]:
        if a0 - 0.02 <= s < b0 + 0.3:
            ws = [w for w in WORDS if a0 - 0.001 <= w[0] < b0 - 0.001]; f = SER("r", 60); y = 1385
            for ln in wrapw(d, ws, f, 940):
                x = 540 - d.textlength(" ".join(w[2] for w in ln), font=f) / 2
                for w0, w1, w, h_ in ln:
                    ww = d.textlength(w, font=f)
                    if s >= w0 - 0.02:
                        if h_:
                            kk = eo((s - w0) / 0.25); L = Image.new("RGBA", fr.size); ImageDraw.Draw(L).rectangle((x - 6, y + 14, x - 6 + (ww + 12) * kk, y + 70), fill=(255, 222, 80, 210)); fr.alpha_composite(L); d = ImageDraw.Draw(fr, "RGBA")
                        d.text((x, y), w, font=f, fill=INK + (255,))
                    x += ww + d.textlength(" ", font=f)
                y += 76
            break
    d.line((60, 1570, 1020, 1570), fill=INK + (255,), width=2); d.text((60, 1592), "SÜREÇ", font=F("black", 30), fill=RED + (255,))
    for i, (lab, st) in enumerate(STEPS):
        x = 165 + i * 250; on = s >= st - 0.05 or (i == 0); a = 1 if i == 0 else (ap(s, st - 0.05, 0.2) if on else 0)
        if i < 3: d.line((x, 1700, x + 250, 1700), fill=((RED if s >= STEPS[i + 1][1] - 0.05 else (200, 194, 184))) + (255,), width=4)
        if i == 3:
            r_ = 30; col = RED if on else (200, 194, 184); d.ellipse((x - r_, 1700 - r_, x + r_, 1700 + r_), fill=col + (255,))
            d.text((x, 1700), "?", font=F("black", 40), fill=WHITE + (255,), anchor="mm")
            d.text((x - 40, 1770), "ÖZÜR · İADE · TAZMİN", font=F("black", 26), fill=(RED if on else (180, 174, 164)) + (255,), anchor="mm")
        else:
            r_ = 18 + int(10 * (1 - eo((s - st) / 0.4))) if on and i else 18
            d.ellipse((x - r_, 1700 - r_, x + r_, 1700 + r_), fill=(INK if on else (200, 194, 184)) + (255,))
            d.text((x, 1770), lab, font=F("black", 36 if len(lab) < 8 else 30), fill=(INK if on else (180, 174, 164)) + (255,), anchor="mm")
    return fr
def end_C(E, t):
    e = t - (E.D - E.end); fr = PAP.copy(); d = ImageDraw.Draw(fr, "RGBA")
    d.line((60, 110, 1020, 110), fill=INK + (255,), width=3); d.text((540, 72), "MECLİS KÜRSÜSÜ", font=SER("b", 46), fill=INK + (255,), anchor="mm")
    d.text((540, 760), "“Resmî özür dilenmeli,", font=SER("b", 76), fill=INK + (int(255 * ap(e, 0.1, 0.3)),), anchor="mm"); a2 = ap(e, 0.5, 0.3) if e > 0.5 else 0
    d.text((540, 880), "haklar iade, zararlar", font=SER("bi", 76), fill=RED + (int(255 * a2),), anchor="mm"); d.text((540, 975), "tazmin edilmeli.”", font=SER("bi", 76), fill=RED + (int(255 * a2),), anchor="mm")
    d.text((540, 1100), "— Mahmut Dindar, DEM Parti Van Milletvekili", font=SER("i", 40), fill=INK + (int(255 * a2),), anchor="mm"); d.text((540, 1760), "Kaynak: TBMM Genel Kurulu kaydı", font=SER("i", 34), fill=GREY + (255,), anchor="mm"); return fr

def nameplate(fr, style):
    d = ImageDraw.Draw(fr, "RGBA")
    if style == "B":
        f1 = F("black", 40); f2 = F("bold", 32); x = 52; y = 200
        w1 = d.textlength("MAHMUT DİNDAR", font=f1); w2 = d.textlength("DEM Parti Van Milletvekili", font=f2)
        rect(fr, (x - 2, y, int(x + w1 + 40), y + 62), (250, 250, 250, 245)); rect(fr, (int(x + w1 + 40), y, int(x + w1 + w2 + 80), y + 62), (14, 14, 18, 235)); d = ImageDraw.Draw(fr, "RGBA")
        d.text((x + 20, y + 31), "MAHMUT DİNDAR", font=f1, fill=(15, 15, 18, 255), anchor="lm"); d.text((x + w1 + 60, y + 31), "DEM Parti Van Milletvekili", font=f2, fill=WHITE + (255,), anchor="lm")
    elif style == "C":
        y = VY + VS - 116; rect(fr, (VX + 20, y, VX + 560, y + 96), (250, 248, 242, 235)); rect(fr, (VX + 20, y, VX + 30, y + 96), RED + (255,)); d = ImageDraw.Draw(fr, "RGBA")
        d.text((VX + 46, y + 6), "Mahmut Dindar", font=SER("b", 46), fill=INK + (255,)); d.text((VX + 46, y + 58), "DEM Parti Van Milletvekili", font=SER("i", 30), fill=GREY + (255,))
STY = {"A": style_A, "B": style_B, "C": style_C}
def render_t(E, t, arr, cache):
    s, local, idx = E.orig(t); S_NOW[0] = s
    if t >= E.D - E.end:
        fr = end_A(E, t) if E.style == "A" else end_C(E, t) if E.style == "C" else end_B(E, t, cache.setdefault("last", STY["B"](E, arr, s, t, idx, 1.0)))
    else: fr = STY[E.style](E, arr, s, t, idx, local); nameplate(fr, E.style)
    if t > 0.3 and local < 0.2:
        k = eo(local / 0.2); sc = 1.05 - 0.05 * k; w, h = int(W / sc), int(H / sc)
        fr = fr.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
    if t > E.D - 0.3: fr.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * eio((t - E.D + 0.3) / 0.3)))))
    d = ImageDraw.Draw(fr); d.rectangle((0, H - 8, int(W * t / E.D), H), fill={"A": YEL, "B": RED, "C": RED}[E.style])
    return fr.convert("RGB")
def grab(s): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-ss", str(min(s, SDUR - 0.1)), "-i", SRC, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout, np.uint8).reshape(SH, SW, 3)
def reader(a, b):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", str(a), "-t", str(b - a + 0.2), "-i", SRC, "-vf", f"fps={FPS}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    n = SW * SH * 3
    while True:
        buf = p.stdout.read(n)
        if len(buf) < n: break
        yield np.frombuffer(buf, np.uint8).reshape(SH, SW, 3)
    p.kill()
BOOMS = {"A": [50.95], "B": [], "C": [40.72]}
def render(name, prev=None):
    E = Ed(name)
    if prev:
        ims = [render_t(E, float(x), grab(E.orig(float(x))[0]), {}).resize((270, 480)) for x in prev.split(",")]
        Sx = Image.new("RGB", (270 * len(ims), 480)); [Sx.paste(im, (i * 270, 0)) for i, im in enumerate(ims)]; Sx.save(T + f"prev_{name}.png"); return
    vout = T + f"v_{name}.mp4"
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p", vout], stdin=subprocess.PIPE)
    readers = [reader(a, b) for a, b in E.seg]; last = None; cache = {}
    for i in range(int(E.D * FPS)):
        t = i / FPS; s, local, idx = E.orig(t)
        if local < 90: last = next(readers[idx], last)
        ff.stdin.write(render_t(E, t, last, cache).tobytes())
    ff.stdin.close(); ff.wait(); D = E.D
    k = len(E.seg); fc = [f"[1:a]highpass=f=80,acompressor=threshold=-22dB:ratio=3,aresample=48000,asplit={k}" + "".join(f"[p{i}]" for i in range(k))]
    for i, (a, b) in enumerate(E.seg): fc.append(f"[p{i}]atrim={a:.3f}:{b:.3f},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={b - a - 0.04:.3f}:d=0.04[c{i}]")
    fc.append("".join(f"[c{i}]" for i in range(k)) + f"concat=n={k}:v=0:a=1,loudnorm=I=-16:TP=-2,aresample=48000,apad,atrim=end={D:.3f},asplit[vo][sc]")
    fc.append(f"[2:a]aresample=48000,atrim=end={D:.3f},volume=-16dB,afade=t=out:st={D - 1.3:.3f}:d=1.3[m0];[m0][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[m]")
    ins = ["-i", vout, "-i", SRC, "-i", "sevinc/music60.wav"]; lab = "[vo][m]"; j = 3
    for c in E.starts[1:]:
        ins += ["-i", "en/whoosh.wav"]; fc.append(f"[{j}:a]aresample=48000,lowpass=f=3000,volume=0.11,adelay={int(max(0, c - 0.2)*1000)}:all=1[e{j}]"); lab += f"[e{j}]"; j += 1
    bts = [0.0] + [E.out_t(b) for b in BOOMS[E.style] if E.out_t(b) is not None]
    if E.style == "B": bts += [E.out_t(r[0]) for r in HB[1:] if E.out_t(r[0]) is not None]
    bts.append(E.D - E.end)
    for c in bts:
        ins += ["-i", "yk/boom.wav"]; fc.append(f"[{j}:a]aresample=48000,lowpass=f=900,volume=0.3,adelay={int(c*1000)}:all=1[e{j}]"); lab += f"[e{j}]"; j += 1
    fc.append(f"anullsrc=r=48000:cl=stereo,atrim=end={D:.3f}[base];[base]{lab}amix=inputs={j}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]")
    subprocess.run(["ffmpeg", "-v", "error", "-y"] + ins + ["-filter_complex", ";".join(fc), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                    "-t", f"{D:.3f}", "-movflags", "+faststart", T + f"final_{name}.mp4"], check=True)
    print(name, round(D, 2))
if __name__ == "__main__":
    for n in sys.argv[1].split(","): render(n, sys.argv[2] if len(sys.argv) > 2 else None)
