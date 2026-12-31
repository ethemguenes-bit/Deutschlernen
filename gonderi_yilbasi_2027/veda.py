"""2026'ya veda, 2027'ye giriş – sistemdeki görsellerle hızlı kurgu + özgün müzik (numpy ile bestelendi). 9:16, ~60 sn."""
import os, sys, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps

D = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(D)
sys.path.insert(0, f'{R}/gonderi_asuman_tasarim_A_D'); import bos_sandalye as BS
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
TMP = '/tmp/claude-0/s/176994638755/scratchpad/yil'; os.makedirs(TMP, exist_ok=True)
OUT = f'{D}/2026ya_veda_2027ye_giris.mp4'
W, H, FPS, SR = 1080, 1920, 30, 48000
RED = (222, 36, 46); GOLD = (244, 196, 104); BEAT = 0.6; BAR = 2.4

_fc = {}
def F(n, s, v=None):
    k = (n, s, v)
    if k not in _fc:
        f = ImageFont.truetype(FD + n, s)
        if v: f.set_variation_by_name(v)
        _fc[k] = f
    return _fc[k]
AN = lambda s: F('Anton-Regular.ttf', s); MS = lambda w, s: F('Montserrat.ttf', s, w); PF = lambda s: F('PlayfairI.ttf', s); CO = lambda s: F('CourierPrime-Bold.ttf', s)
def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3
def back(x): x = max(0, min(1, x)); c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2
def ctext(d, t, y, f, c, x=W // 2, anchor='ma'): d.text((x, y), t, font=f, fill=c, anchor=anchor)
def fade(c, a): return tuple(int(v * a) for v in c)
def atext(im, t, y, f, c, a, x=W // 2, anchor='ma'):
    a = max(0.0, min(1.0, a))
    if a <= 0: return
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(lay).text((x, y), t, font=f, fill=tuple(c) + (int(255 * a),), anchor=anchor); im.paste(lay, (0, 0), lay)

# ---------- görseller (sistemde kayıtlı) ----------
P = {'K2': 'gonderi_ohal_khk_hook/karikatur/K2.png', 'ayakkabi': 'gonderi_kerem_oyun_alani/g_ayakkabi.png', 'ayi': 'gonderi_kerem_oyun_alani/g_ayi.png',
     'kelepce': 'gonderi_asuman_tasarim_A_D/A/A5.png', 'tebesir': 'gonderi_asuman_tasarim_A_D/D/D4.png', 'hastane': 'gonderi_lokman_hekim_cinan/arka_plan/b_hastane.png',
     'sandalye': 'gonderi_asuman_tasarim_A_D/A/A1.png', 'mektup': 'gonderi_asuman_tasarim_A_D/A/A4.png', 'pencere': 'gonderi_asuman_tasarim_A_D/A/A3.png',
     'K4': 'gonderi_ohal_khk_hook/karikatur/K4.png', 'yagmur': 'gonderi_motivasyon_yagmur/g1_yagmur_sokak.png', 'oda': 'gonderi_motivasyon_yagmur/g4_pencere.png',
     'K1': 'gonderi_ohal_khk_hook/karikatur/K1.png', 'el': 'gonderi_yeni_video/gorseller/g7.png', 'eller': 'gonderi_motivasyon_yagmur/g2_eller.png',
     'K5': 'gonderi_ohal_khk_hook/karikatur/K5.png', 'tokmak': 'gonderi_barolar_ortak_aciklama/arka_plan/bg5.png', 'terazi': 'gonderi_60_baro_ne_istiyor/g_terazi.png',
     'K8': 'gonderi_ohal_khk_hook/karikatur/K8.png', 'karanfil': 'gonderi_lokman_hekim_cinan/arka_plan/b_karanfil.png', 'sapka': 'gonderi_lokman_hekim_cinan/arka_plan/b_sapka.png',
     'parmaklik': 'gonderi_kerem_oyun_alani/g_eller.png', 'avlu': 'gonderi_kerem_oyun_alani/g_avlu.png', 'koridor': 'gonderi_kerem_oyun_alani/b_koridor.png',
     'K12': 'gonderi_ohal_khk_hook/karikatur/K12.png', 'mikrofon': 'gonderi_yeni_video/gorseller/g2.png', 'spot': 'gonderi_yeni_video/gorseller/g1.png',
     'salincak': 'gonderi_kerem_oyun_alani/g_salincak.png', 'omuz': 'gonderi_motivasyon_yagmur/g3_omuz.png', 'sofra': 'gonderi_asuman_tasarim_A_D/A/A6.png',
     'kapi': 'gonderi_lokman_hekim_cinan/arka_plan/b_kapi.png', 'gundogumu': 'gonderi_motivasyon_yagmur/g5_bank_gundogumu.png'}
_C = {}
def pic(k, mode):
    if (k, mode) not in _C:
        im = ImageOps.fit(Image.open(f'{R}/{P[k]}').convert('RGB'), (int(W * 1.15), int(H * 1.15)), Image.LANCZOS)
        if mode == 'soguk':
            im = ImageEnhance.Color(im).enhance(0.45); im = ImageEnhance.Brightness(im).enhance(0.78)
            im = Image.blend(im, Image.new('RGB', im.size, (20, 34, 58)), 0.16)
        else:
            im = ImageEnhance.Color(im).enhance(1.12); im = Image.blend(im, Image.new('RGB', im.size, (255, 170, 80)), 0.07)
        _C[(k, mode)] = im
    return _C[(k, mode)]
def kb(k, mode, z, fx=0.5, fy=0.5):
    im = pic(k, mode); cw, ch = int(W * 1.15 / z), int(H * 1.15 / z); x0 = int((im.width - cw) * fx); y0 = int((im.height - ch) * fy)
    return im.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.BILINEAR)
PORTRE = None

# ---------- zaman çizelgesi ----------
# ---- zamanlama seslendirmeye göre (kadın sesi 3-2-1 dahil, sonra erkek sesi) ----
V0 = 0.3                                              # kadın sesi başlangıcı
FEM_CUT = 25.6                                         # kadın dosyasında "bir" sonrası
_fs = [3.07, 5.07, 7.45, 9.17, 11.40, 13.91, 16.12, 18.17, 20.81]   # başlık cümleleri
ST = [V0 + x - 0.12 for x in _fs]
HOOK = ST[0]
CDT = [V0 + x - 0.08 for x in (23.37, 24.25, 25.07)]  # üç / iki / bir
P1 = CDT[0]
MID = V0 + 25.42 + 0.3
M_IN = 3.0                                             # erkek dosyası "Hoş geldin"den
M0 = MID + 0.35 - 3.18                                 # erkek dosya zamanı + M0 = video zamanı
WT = [M0 + x - 0.12 for x in (5.51, 9.60, 12.46, 15.40, 17.70, 19.48)]
P2 = WT[0]; REV = P2 - MID
P3 = M0 + 21.98 - 0.15
TOTAL = M0 + 25.08 + 2.6; FIN = TOTAL - P3
SC = [('CEZAEVİNDE', 'DOĞAN BEBEKLER', ['K2', 'ayakkabi', 'ayi']),
      ('KELEPÇEYLE', 'TEDAVİ EDİLEN HASTALAR', ['kelepce', 'tebesir', 'hastane']),
      ('BOŞ KALAN', 'SANDALYELER', ['sandalye', 'mektup', 'pencere']),
      ('BİR GECEDE', 'İŞİNDEN ATILANLAR', ['K4', 'yagmur', 'oda']),
      ('ÇOCUĞUNA PANTOLON', 'ALAMAYAN BABALAR', ['K1', 'el', 'eller']),
      ('UYGULANMAYAN', 'MAHKEME KARARLARI', ['K5', 'tokmak', 'terazi']),
      ('CEZAEVİNDE', 'SÖNEN HAYATLAR', ['K8', 'karanfil', 'sapka']),
      ('PARMAKLIK ARDINDAN', 'TUTULAN ELLER', ['parmaklik', 'avlu', 'koridor']),
      ('VE HİÇ DUYULMAYAN', 'SESLER', ['K12', 'mikrofon', 'spot'])]
WI = [('Hiçbir bebek', 'cezaevinde doğmasın.', 'salincak'), ('Hiçbir hasta', 'kelepçeyle yatmasın.', 'omuz'),
      ('Her boş sandalye', 'yeniden dolsun.', 'sofra'), ('Mahkeme kararları', 'uygulansın.', 'terazi'),
      ('Her ses', 'duyulsun.', 'spot'), ('Herkes', 'evine dönsün.', 'kapi')]

rng = np.random.default_rng(11)
GRAIN = [Image.fromarray(np.uint8(np.clip(128 + rng.normal(0, 18, (H // 3, W // 3)), 0, 255))).resize((W, H)) for _ in range(6)]
def grain(im, fi, a=0.08): return Image.blend(im, Image.merge('RGB', [GRAIN[fi % 6]] * 3), a)
def vignette():
    yy, xx = np.mgrid[0:H, 0:W]; v = np.clip(1 - 0.9 * (((xx - W / 2) / W) ** 2 + ((yy - H / 2) / H) ** 2) * 1.6, 0, 1)
    return Image.fromarray(np.uint8(v * 255))
VIG = vignette()
def vig(im, s=0.55):
    dark = Image.new('RGB', (W, H), (0, 0, 0)); m = VIG.point(lambda v: int(255 - (255 - v) * s)); return Image.composite(im, dark, m)

def clock(im, t):
    rem = max(0, MID - t); s = int(np.ceil(rem)); ss = 60 - s if s > 0 else 0
    if t >= P1: ss = 57 + max(k for k in range(3) if CDT[k] <= t)
    elif t > P1 - 3: ss = min(ss, 56)
    d = ImageDraw.Draw(im); d.rectangle([0, 0, W, 150], fill=(0, 0, 0))
    d.text((44, 36), '31 ARALIK 2026', font=CO(34), fill=(190, 190, 190))
    d.text((W - 44, 22), f'23:59:{ss:02d}', font=AN(84), fill=RED if rem < 10 else (255, 255, 255), anchor='ra')
    w = int((W - 88) * min(1, t / MID)); d.rectangle([44, 132, W - 44, 138], fill=(50, 50, 50)); d.rectangle([44, 132, 44 + w, 138], fill=RED)

def big_lines(im, l1, l2, k, y=1250, col2=RED, f1=118, f2=104):
    d = ImageDraw.Draw(im)
    for i, (txt, fs, c) in enumerate([(l1, f1, (255, 255, 255)), (l2, f2, col2)]):
        f = AN(fs if len(txt) < 16 else int(fs * 15 / len(txt)) + 10); kk = (k - i * 0.12) * 6
        if kk <= 0: continue
        s = 1.0 + 0.6 * (1 - back(kk)); lay = Image.new('RGBA', (W, 200), (0, 0, 0, 0)); dl = ImageDraw.Draw(lay)
        dl.text((W // 2 + 5, 105), txt, font=f, fill=(0, 0, 0, 200), anchor='mm'); dl.text((W // 2, 100), txt, font=f, fill=c + (255,), anchor='mm')
        if s != 1.0: lay = lay.resize((int(W * s), int(200 * s)), Image.BICUBIC); lay = lay.crop(((lay.width - W) // 2, (lay.height - 200) // 2, (lay.width - W) // 2 + W, (lay.height - 200) // 2 + 200))
        im.paste(lay, (0, y + i * 140 - 100), lay)

def frame(t, fi):
    if t < HOOK:                                                    # 0. kare: güçlü açılış
        im = vig(kb('K8', 'soguk', 1.0 + 0.04 * t / HOOK)); d = ImageDraw.Draw(im)
        ctext(d, '2026', 560, AN(380), (255, 255, 255))
        lay = Image.new('RGBA', (W, 220), (0, 0, 0, 0)); dl = ImageDraw.Draw(lay)
        dl.rounded_rectangle([60, 20, W - 60, 200], 18, outline=RED + (255,), width=12); dl.text((W // 2, 110), 'ADALETSİZLİK YILI', font=AN(110), fill=RED + (255,), anchor='mm')
        lay = lay.rotate(-6, expand=False, resample=Image.BICUBIC); im.paste(lay, (0, 1000), lay)
        atext(im, 'Unutmamak için…', 1300, PF(64), (230, 230, 230), ease((t - V0 - 1.5) * 4))
        clock(im, t); return grain(im, fi)
    if t < P1:
        i = max(k for k in range(len(ST)) if ST[k] <= t); SCD = (ST[i + 1] if i + 1 < len(ST) else P1) - ST[i]
        lt = t - ST[i]; l1, l2, ims = SC[i]; j = min(2, int(lt // (SCD / 3))); jt = lt - j * SCD / 3
        z = 1.08 - 0.06 * ease(jt / (SCD / 3)) + (0.05 if jt < 0.08 else 0)        # her kesmede küçük "zoom punch"
        im = vig(kb(ims[j], 'soguk', z, 0.5 + 0.1 * (j - 1), 0.5))
        if i == 2 and j == 0:                                       # gerçek fotoğraf: Asuman Birinci (ailesinden)
            pp = PORTRE.resize((300, 300)); c = Image.new('RGB', (328, 380), (246, 244, 238)); c.paste(pp, (14, 14))
            dc = ImageDraw.Draw(c); dc.text((164, 322), 'Asuman Birinci', font=MS('Bold', 24), fill=(40, 40, 40), anchor='ma')
            c = c.rotate(-5, expand=True, resample=Image.BICUBIC, fillcolor=(0, 0, 0)); m = c.convert('L').point(lambda v: 255 if v > 3 else 0); im.paste(c, (W - c.width - 70, 360), m)
        big_lines(im, l1, l2, lt)
        if jt < 2 / FPS and lt > 0.05: im = Image.blend(im, Image.new('RGB', (W, H), (255, 255, 255)), 0.35)
        clock(im, t); return grain(im, fi)
    if t < MID:                                                     # 3-2-1
        ci = max(k for k in range(3) if CDT[k] <= t); n = 3 - ci; nx = CDT[ci + 1] if ci < 2 else MID; k = (t - CDT[ci]) / (nx - CDT[ci])
        im = Image.new('RGB', (W, H), (0, 0, 0)); d = ImageDraw.Draw(im)
        if n > 0:
            f = AN(int(700 * (1.25 - 0.25 * ease(k * 3)))); atext(im, str(n), H // 2, f, (255, 255, 255), 1 - 0.5 * k, anchor='mm')
        ctext(d, '2026 BİTİYOR', 1500, MS('ExtraBold', 44), (150, 150, 150)); clock(im, t); return grain(im, fi, 0.05)
    if t < P2:                                                      # gece yarısı: 2026 dağılır, 2027 doğar
        lt = t - MID; k = lt / REV; im = kb('gundogumu', 'sicak', 1.15 - 0.08 * k); im = ImageEnhance.Brightness(im).enhance(0.15 + 0.85 * ease(k * 1.4))
        if lt < 0.25: im = Image.blend(im, Image.new('RGB', (W, H), (255, 255, 255)), 1 - lt / 0.25)
        d = ImageDraw.Draw(im); f = AN(380)
        for ci, ch in enumerate('202'): ctext(d, ch, 860, f, (255, 255, 255), x=int(W // 2 + (ci - 1.5) * 200), anchor='mm')
        x6 = int(W // 2 + 1.5 * 200)
        atext(im, '6', 860 + int(500 * ease(k * 2)), f, RED, 1 - ease(k * 3), x=x6, anchor='mm')      # 6 düşer
        if k > 0.2: atext(im, '7', 860 - int(200 * (1 - ease((k - 0.2) * 3))), f, GOLD, ease((k - 0.2) * 3), x=x6, anchor='mm')   # 7 yükselir
        if k > 0.45: atext(im, 'HOŞ GELDİN', 1150, AN(110), (255, 255, 255), ease((k - 0.45) * 3))
        return grain(im, fi, 0.04)
    if t < P3:
        i = max(q for q in range(len(WT)) if WT[q] <= t); WID = (WT[i + 1] if i + 1 < len(WT) else P3) - WT[i]; lt = t - WT[i]; a, b, k = WI[i]
        im = kb(k, 'sicak', 1.0 + 0.07 * lt / WID); d = ImageDraw.Draw(im)
        sh = Image.new('L', (W, H), 0); ImageDraw.Draw(sh).rectangle([0, 1060, W, 1580], fill=190); sh = sh.filter(ImageFilter.GaussianBlur(80)); im.paste((0, 0, 0), (0, 0), sh)
        atext(im, '2027\'de', 1110, MS('Bold', 44), GOLD, ease(lt * 4))
        atext(im, a, 1190, PF(96), (255, 255, 255), ease((lt - 0.1) * 4)); atext(im, b, 1310, PF(96), (255, 255, 255), ease((lt - 0.3) * 4))
        lk = (np.sin(t * 1.3) + 1) / 2; leak = Image.new('RGB', (W, H), (255, 150, 60)); m = Image.linear_gradient('L').resize((W, H)).rotate(90).point(lambda v: int(v * 0.22 * lk))
        im.paste(leak, (0, 0), m); return grain(im, fi, 0.04)
    lt = t - P3; im = kb('gundogumu', 'sicak', 1.0 + 0.05 * lt / FIN); d = ImageDraw.Draw(im)
    sh = Image.new('L', (W, H), 0); ImageDraw.Draw(sh).rectangle([0, 340, W, 1290], fill=200); sh = sh.filter(ImageFilter.GaussianBlur(90)); im.paste((0, 0, 0), (0, 0), sh)
    atext(im, '2027', 478, AN(330), (0, 0, 0), 0.6 * ease(lt * 2.5), x=W // 2 + 8); atext(im, '2027', 470, AN(330), GOLD, ease(lt * 2.5))
    atext(im, 'ADALET YILI', 870, AN(130), (255, 255, 255), ease((lt - 0.4) * 2.5)); atext(im, 'OLSUN', 1010, AN(130), (255, 255, 255), ease((lt - 0.6) * 2.5))
    atext(im, 'Yeni yılınız adaletle gelsin.', 1200, PF(58), (240, 240, 240), ease((lt - 1.2) * 2.5))
    atext(im, 'ADALET TERAZİSİ', 1700, MS('ExtraBold', 38), (255, 255, 255), ease((lt - 1.8) * 2.5))
    return grain(im, fi, 0.04)

# ---------- özgün müzik ----------
def note(f, dur, amp=0.2, decay=3.0, harm=(1, .5, .25, .12)):
    t = np.arange(int(dur * SR)) / SR; env = np.exp(-t * decay) * np.minimum(1, t / 0.005)
    return sum(a * np.sin(2 * np.pi * f * (h + 1) * t) for h, a in enumerate(harm)) * env * amp
def pad(fs, dur, amp=0.05):
    t = np.arange(int(dur * SR)) / SR; env = np.minimum(1, t / 0.6) * np.minimum(1, (dur - t) / 0.6)
    s = sum(np.sin(2 * np.pi * f * t + 0.3 * np.sin(2 * np.pi * 0.2 * t)) + 0.5 * np.sin(2 * np.pi * f * 1.003 * t) for f in fs)
    return s * env * amp / len(fs)
def kick(amp=0.5):
    t = np.arange(int(0.35 * SR)) / SR; f = 50 + 90 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * amp
def tick(amp=0.12):
    t = np.arange(int(0.04 * SR)) / SR; return rng.normal(0, 1, len(t)) * np.exp(-t * 160) * amp
def bell(f, amp=0.3):
    t = np.arange(int(4.0 * SR)) / SR; parts = [(1, 1), (2.0, .6), (2.76, .45), (5.4, .25), (8.9, .1)]
    return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * (1.2 + r * 0.4)) for r, a in parts) * amp
def whoosh(dur=0.5, amp=0.15):
    n = int(dur * SR); x = np.convolve(rng.normal(0, 1, n), np.ones(30) / 30, 'same'); return x * np.sin(np.linspace(0, np.pi, n)) ** 2 * amp
NT = lambda m: 440 * 2 ** ((m - 69) / 12)
def music(T):
    n = int(T * SR); L = np.zeros(n); Rr = np.zeros(n)
    def add(x, at, pan=0.0):
        i = int(at * SR); x = x[:max(0, n - i)]
        L[i:i + len(x)] += x * (1 - pan) ; Rr[i:i + len(x)] += x * (1 + pan)
    minor = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]      # Am F C G
    major = [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]]      # C G Am F
    b = 0; t = 0.0
    while t < P1:                                                       # 2026: minör, nabız gibi vuruş
        ch = minor[b % 4]; add(pad([NT(m - 12) for m in ch], BAR + 0.3, 0.07), t)
        for q in range(8):                                              # arpej (sekizlik)
            add(note(NT(ch[q % 3] + 12 * (q // 3 % 2)), 0.6, 0.06, 4.5), t + q * BEAT / 2, pan=0.3 * ((q % 2) * 2 - 1))
        if t >= HOOK:
            for q in range(4): add(kick(0.45 if q % 2 == 0 else 0.3), t + q * BEAT)
        if t >= ST[4]:
            for q in range(8): add(tick(0.06), t + q * BEAT / 2 + BEAT / 4)
        b += 1; t += BAR
    for s in np.arange(0, P1, 1.0): add(tick(0.05), s)                 # saat tıkırtısı
    for q, ct in enumerate(CDT): add(tick(0.25), ct); add(note(NT(45 + q * 2), 0.5, 0.12, 2), ct)
    CD = MID - P1; rise = np.arange(int(CD * SR)) / SR; add(np.sin(2 * np.pi * (200 + 300 * rise / CD) * rise) * 0.04 * (rise / CD), P1)
    add(kick(0.9), MID); add(bell(NT(60), 0.32), MID); add(bell(NT(67), 0.2), MID + 0.6); add(whoosh(1.2, 0.25), MID - 0.3)
    b = 0; t = MID + BAR / 2
    while t < TOTAL:                                                    # 2027: majör, umutlu
        ch = major[b % 4]; add(pad([NT(m) for m in ch] + [NT(ch[0] - 12)], BAR + 0.4, 0.08), t)
        if t >= P2:
            for q in range(8): add(note(NT(ch[[0, 1, 2, 1][q % 4]] + 12), 0.8, 0.07, 3), t + q * BEAT / 2, pan=0.25 * ((q % 2) * 2 - 1))
            add(note(NT(ch[0] - 12), 2.0, 0.12, 1.2), t)
        b += 1; t += BAR
    for wt in WT: add(whoosh(0.45, 0.08), wt - 0.2)
    for st in ST: add(whoosh(0.4, 0.10), st - 0.18)
    add(bell(NT(72), 0.18), P3)
    fo = int(2.0 * SR); env = np.ones(n); env[-fo:] = np.linspace(1, 0, fo)
    return np.stack([L * env, Rr * env], 1).astype(np.float32)

def render():
    global PORTRE
    PORTRE = BS.real('portre')
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{TMP}/v.mp4'], stdin=subprocess.PIPE)
    N = int(TOTAL * FPS); pts = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]
    only = [float(x) for x in os.environ.get('ONLY', '').split(',') if x]
    if only:
        for t in only: frame(t, int(t * FPS)).save(f'{TMP}/o_{t}.jpg', quality=85)
        p.kill(); return None
    for fi in range(N):
        t = fi / FPS; im = frame(t, fi)
        for pt in pts:
            if int(pt * FPS) == fi: im.save(f'{TMP}/p_{pt}.jpg', quality=85)
        p.stdin.write(im.tobytes())
    p.stdin.close(); p.wait(); return N / FPS

if __name__ == '__main__':
    T = render()
    if T:
        music(T).tofile(f'{TMP}/m.f32')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{TMP}/m.f32',
                        '-af', 'volume=0.5,loudnorm=I=-24:TP=-6', '-ar', str(SR), '-ac', '2', f'{TMP}/m.wav'], check=True)
        vf = (f"[0:a]atrim=0:{FEM_CUT},asetpts=PTS-STARTPTS,aresample={SR},highpass=f=70,afade=t=out:st={FEM_CUT-0.15}:d=0.15,loudnorm=I=-16:TP=-2,aresample={SR},adelay={int(V0*1000)}|{int(V0*1000)}[f];"
              f"[1:a]atrim={M_IN},asetpts=PTS-STARTPTS,aresample={SR},highpass=f=70,afade=t=in:d=0.05,loudnorm=I=-16:TP=-2,aresample={SR},adelay={int((M0+M_IN)*1000)}|{int((M0+M_IN)*1000)}[e];"
              f"[f][e]amix=inputs=2:normalize=0[vo];[vo]asplit[vo1][vo2];"
              f"[2:a][vo1]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=400[md];"
              f"[md][vo2]amix=inputs=2:normalize=0,alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5,aresample={SR}[a]")
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/ses/kadin.mp3', '-i', f'{D}/ses/erkek.mp3', '-i', f'{TMP}/m.wav',
                        '-filter_complex', vf, '-map', '[a]', '-ac', '2', '-ar', str(SR), '-t', str(T), f'{TMP}/mix.wav'], check=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/v.mp4', '-i', f'{TMP}/mix.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', OUT], check=True)
        print(OUT, T)
