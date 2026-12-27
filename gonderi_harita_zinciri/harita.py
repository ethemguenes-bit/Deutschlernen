"""Harita Zinciri – Türkiye haritası üzerinde birbirini destekleyen gerçek konuşmalar (10–16 sn).
Kullanım: CHAIN=1..8 python3 harita.py   (PREVIEW=t1,t2 → yalnızca jpg önizleme)"""
import os, sys, json, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/Deutschlernen/gonderi_feti_yildiz')
from tasarim_ornekleri import MS, FD
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
from functools import lru_cache

R = '/home/user/Deutschlernen/'; HERE = R + 'gonderi_harita_zinciri'
SCR = '/tmp/claude-0/s/176994638755/scratchpad/hz/'
W, H, FPS, SR = 1080, 1920, 30, 48000
MUSIC = R + 'gonderi_asuman_birinci/fon_muzigi.wav'
RED, WH, GR = (226, 35, 45), (255, 255, 255), (150, 154, 165)
@lru_cache(None)
def AN(s): return ImageFont.truetype(FD + 'Anton-Regular.ttf', s)
def M(w, s): return MS(w, s)
def ap(t, a, d): return float(np.clip((t - a) / d, 0, 1))
def ease(x): return 1 - (1 - x) ** 3
def eio(x): return x * x * (3 - 2 * x)

# ---------------- kaynaklar ----------------
SRC = dict(
    kanko=R + 'gonderi_335_hasta_mahpus/kaynak.mp4', eyup=R + 'gonderi_asuman_nefes/kaynak.mp4',
    gerger=R + 'video_tbmm_soru_onergeleri/soru_onergeleri_cevapsiz.mp4', beraat=R + 'video_beraat_edenler/beraat_50sn_hep_kaybederiz.mp4',
    feti=R + 'gonderi_feti_yildiz/kaynak.mp4', esen=R + 'gonderi_elif_esen/kaynak.mp4')
WHO = dict(
    kanko=('Prof. Dr. Mühip Kanko', 'YENİ PARTİ Kocaeli Milletvekili', 'ANKARA · TBMM'),
    eyup=('Eyüp Birinci', 'Eşi Asuman Birinci için konuşuyor', 'ANTALYA · CEZAEVİ ÖNÜ'),
    gerger=('Ömer Faruk Gergerlioğlu', 'Milletvekili · TBMM Genel Kurulu', 'ANKARA · TBMM'),
    beraat=('Milletvekili', 'TBMM Genel Kurulu', 'ANKARA · TBMM'),
    feti=('Feti Yıldız', 'MHP · TBMM Genel Kurulu', 'ANKARA · TBMM'),
    esen=('Elif Esen', 'Milletvekili · TBMM Genel Kurulu', 'ANKARA · TBMM'))
def crop_box(sp, st):
    if sp == 'kanko':
        k = ap(st, 36, 8); cx = 548 + 44 * k; s = 440 + 250 * k; y0 = 105 * (1 - k)
        return (int(cx - s / 2), int(y0), int(cx + s / 2), int(y0 + s))
    return dict(eyup=(0, 40, 464, 504), gerger=(80, 290, 1000, 1210), beraat=(300, 625, 775, 1100), feti=(60, 165, 670, 775), esen=(50, 0, 670, 620))[sp]

C = {  # zincir: başlık, kesitler (konuşmacı, başla, bitir, altyazı), kapanış
 '1': ('AĞIR HASTA MAHPUSLAR', [('kanko', 20.86, 25.3, 'Bunlardan 335 tanesi çok ağır derecede hasta.'),
       ('eyup', 32.03, 36.75, 'Değerleri iyice düştü. Artık yaşam sınırlarını zorlamaya başladı.'),
       ('kanko', 53.84, 56.58, 'Hasta mahpuslar özel olarak değerlendirilmelidir.')], 'Hasta mahpuslar|özel olarak değerlendirilsin.'),
 '2': ('TEDAVİ BEKLİYORLAR', [('eyup', 47.3, 54.4, 'Normalde serum bağlanması gerekiyor, kan takviyesi yapılması gerekiyor. Bununla ilgili herhangi bir önlem alınmadı.'),
       ('kanko', 56.69, 59.7, 'Onların hastaneye götürülmesi, tedavi edilmeleri…'),
       ('eyup', 106.15, 108.75, '…ve bir an önce tedavisinin yapılmasını istiyoruz.')], 'Tedavi|bir haktır.'),
 '3': ('CEZAEVİNDE ÖLÜMLER', [('kanko', 38.77, 42.91, 'Bir kısmı hemen cezaevinde hayatlarını kaybediyorlar.'),
       ('gerger', 13.17, 17.36, 'Sincan Kadın Cezaevinde bir kadın mahpus intihar etti.'),
       ('kanko', 69.0, 74.22, 'Yoksa Türkiye bu ayıptan, bu ölümlerin artmasıyla kesinlikle kurtulamayacaktır.')], 'Her ölüm|bir soru bırakıyor.'),
 '4': ('ANNELER VE ÇOCUKLAR', [('eyup', 108.5, 112.4, '3 tane çocuğu var; zaten bu çocukları düşünmekten kendisi perişan oldu.'),
       ('gerger', 21.66, 27.52, 'İki çocuk annesi öğretmenin sabah evine baskın yapıldı, zorlama bir kararla tutuklandı.')], 'Çocuklar|annelerini bekliyor.'),
 '5': ('BERAAT ETTİ, DÖNEMEDİ', [('beraat', 3.84, 8.0, "KHK'yla atılıp beraat edenler tekrar göreve döndürülmez mi?"),
       ('feti', 20.3, 26.5, 'Temel hak ve özgürlüklerin güvencesi sadece ve sadece yüce yargıdır.'),
       ('beraat', 45.96, 49.78, 'Beraat edenleri görevlerine döndürün.')], 'Beraat edenler|görevine dönsün.'),
 '6': ('MAHKEME KARARLARI', [('gerger', 17.36, 25.55, "AİHM'in \"kanunsuz suç ve ceza olmaz\" kararına rağmen iki çocuk annesi öğretmenin sabah evine baskın yapıldı."),
       ('feti', 65.05, 69.18, 'Aynı şekilde AİHM kararlarını da yerine getirmek zorundadır.')], 'Mahkeme kararları|uygulansın.'),
 '7': ('KAYBEDİLEN HAYATLAR', [('beraat', 25.1, 28.29, 'Bu insanların üzerine giderse hep insan kaybederiz.'),
       ('kanko', 42.91, 49.25, 'Bir kısmı ise cezaevinden çıktıktan sonra 30, 60 veya 90 günlük dönemde hayatlarını kaybediyorlar.'),
       ('feti', 5.43, 7.6, 'İnsan adalet duygusuyla doğar.')], 'Adalet|geç kalmasın.'),
 '8': ('CEVAPSIZ SORULAR', [('eyup', 59.4, 64.25, '"B12 vitamini yazın" dediğinde de "Ben vitamin yazmam" dedi. "Biz ne yapacağız içeride?"'),
       ('gerger', 43.19, 51.95, 'Kendisine tüm milletvekillerinin soru önergelerine niye cevap vermediğini, Meclisi niye umursamadığını sordum, cevap veremedi.')], 'Sorular|cevap bekliyor.'),
 '9': ('BİREYSEL SORUMLULUK', [('esen', 23.69, 30.46, 'Ancak her sanığın bireysel ceza sorumluluğunun titizlikle belirlenmesi hukuk devletinin gereğidir.'),
       ('feti', 20.3, 26.5, 'Temel hak ve özgürlüklerin güvencesi sadece ve sadece yüce yargıdır.')], 'Her sanık için|bireysel sorumluluk.'),
 '10': ('DOSYALAR YENİDEN', [('esen', 11.43, 20.1, 'Askerî öğrencilerin, erlerin ve kursiyer teğmenlerin aileleri, dosyaların yeniden adaletle değerlendirilmesini talep ediyorlar.'),
       ('beraat', 25.1, 28.29, 'Bu insanların üzerine giderse hep insan kaybederiz.')], 'Dosyalar|adaletle değerlendirilsin.'),
}
CH = os.environ.get('CHAIN', '1'); TITLE, CL, CLOSE = C[CH]
SC = SCR + f'r{CH}/'; os.makedirs(SC, exist_ok=True)
OUT = f'{HERE}/harita_zinciri_{CH}.mp4'

# ---------------- zaman çizelgesi ----------------
HOOK, GAP, GROW, SHR, ENDT = 0.35, 0.3, 0.38, 0.3, 1.35
T = []; t = HOOK
for sp, a, b, cap in CL:
    T.append(dict(sp=sp, a=a, b=b, cap=cap, s=t, e=t + (b - a))); t += (b - a) + GAP
END0 = T[-1]['e']; DUR = round(END0 + ENDT, 2)

# ---------------- harita ----------------
LON0, LON1, LAT1 = 25.6, 44.9, 42.25; MX0, MW, MY0 = 20, 1040, 600
KX = MW / (LON1 - LON0); KY = KX / 0.777
def P(lon, lat): return (MX0 + (lon - LON0) * KX, MY0 + (LAT1 - lat) * KY)
ANK, ANT = P(32.86, 39.93), P(30.71, 36.9)
OFFS = [(-92, -78), (92, -78), (0, 92), (-110, 40), (110, 40)]
SPK = []; [SPK.append(c['sp']) for c in T if c['sp'] not in SPK]
POS = {}
for i, sp in enumerate([s for s in SPK if s != 'eyup']): POS[sp] = (ANK[0] + OFFS[i][0], ANK[1] + OFFS[i][1])
if 'eyup' in SPK: POS['eyup'] = (ANT[0] - 10, ANT[1] - 40)

def build_map():
    p = SCR + 'map_bg.png'
    if os.path.exists(p): return Image.open(p).convert('RGB')
    g = json.load(open(SCR + 'geo/tr.json')); S2 = 2
    im = Image.new('RGB', (W * S2, H * S2), (9, 10, 14)); d = ImageDraw.Draw(im)
    for y in range(0, H * S2, 4): pass
    cents = []
    for f in g['features']:
        polys = f['geometry']['coordinates'] if f['geometry']['type'] == 'MultiPolygon' else [f['geometry']['coordinates']]
        big = max(polys, key=lambda q: len(q[0]))
        for q in polys:
            pts = [tuple(v * S2 for v in P(x, y)) for x, y in q[0]]
            if len(pts) > 2: d.polygon(pts, fill=(27, 30, 38), outline=(58, 63, 76))
        xs = [P(x, y) for x, y in big[0]]; cents.append((sum(a for a, _ in xs) / len(xs), sum(b for _, b in xs) / len(xs)))
    im = im.resize((W, H), Image.LANCZOS); im.save(p); json.dump(cents, open(SCR + 'cents.json', 'w')); return im
MAP = build_map(); CENTS = json.load(open(SCR + 'cents.json'))

def sq(im):
    w, h = im.size; s = min(w, h); return im.crop(((w - s) // 2, 0, (w - s) // 2 + s, s))
def build_tiles():
    L = json.load(open(SCR + 'tiles/list.json')); L = [f for i, f in enumerate(L) if i not in (15, 16, 40, 41, 42, 43, 44, 45)]
    rng = np.random.default_rng(int(CH) * 7 + 3); order = rng.permutation(len(CENTS)); out = []; used = []
    avoid = list(POS.values()) + [ANK, ANT]
    for k in order:
        x, y = CENTS[k]
        if any(np.hypot(x - a, y - b) < 95 for a, b in avoid) or any(np.hypot(x - a, y - b) < 78 for a, b in used): continue
        used.append((x, y)); s = int(rng.integers(58, 80)); f = L[len(out) % len(L)]
        im = sq(Image.open(f).convert('RGB')).resize((s, s), Image.LANCZOS)
        fr = Image.new('RGB', (s + 6, s + 6), (235, 235, 235)); fr.paste(im, (3, 3))
        out.append((fr, x, y, float(rng.uniform(0, 1))))
        if len(out) >= 30: break
    return out
TILES = build_tiles()

# ---------------- kareler ----------------
def extract():
    for i, c in enumerate(T):
        d = f'{SC}c{i}'
        if os.path.exists(d + '/done'): continue
        os.makedirs(d, exist_ok=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['a']), '-t', str(c['b'] - c['a']), '-i', SRC[c['sp']], '-vf', f'fps={FPS}', '-q:v', '2', f'{d}/%05d.jpg'], check=True)
        open(d + '/done', 'w').close()
        c['n'] = len(os.listdir(d)) - 1
    for i, c in enumerate(T): c['n'] = len([f for f in os.listdir(f'{SC}c{i}') if f.endswith('.jpg')])
@lru_cache(64)
def clip_frame(i, k):
    c = T[i]; k = int(np.clip(k, 0, c['n'] - 1)); im = Image.open(f'{SC}c{i}/{k + 1:05d}.jpg').convert('RGB')
    st = c['a'] + k / FPS
    if c['sp'] == 'kanko':   # kürsüdeki fotoğraf bulanık
        kz = ap(st, 36, 8)
        bx = (int(550 + 50 * kz), int(380 + 95 * kz), int(740 + 150 * kz), int(515 + 165 * kz))
        im.paste(im.crop(bx).filter(ImageFilter.GaussianBlur(18)), bx[:2])
    return im.crop(crop_box(c['sp'], st))
@lru_cache(16)
def avatar(sp, s=86):
    i = [j for j, c in enumerate(T) if c['sp'] == sp][0]
    im = clip_frame(i, 8).resize((s, s), Image.LANCZOS)
    m = Image.new('L', (s, s), 0); ImageDraw.Draw(m).ellipse((0, 0, s - 1, s - 1), fill=255)
    return im, m

def chunks(text, n=30):
    w = text.split(); lines = []; cur = ''
    for x in w:
        if len(cur) + len(x) + 1 > n and cur: lines.append(cur); cur = x
        else: cur = (cur + ' ' + x).strip()
    lines.append(cur); return [lines[i:i + 2] for i in range(0, len(lines), 2)]
def caption(d, c, rt):
    groups = chunks(c['cap']); dur = c['e'] - c['s']; tot = sum(len(' '.join(g)) for g in groups); acc = 0
    for g in groups:
        L = len(' '.join(g)); g0 = 0.05 + (dur - 0.25) * acc / tot; g1 = 0.05 + (dur - 0.25) * (acc + L) / tot; acc += L
        if g0 <= rt < g1 or (g is groups[-1] and rt >= g1):
            words = ' '.join(g).split(); nw = len(words); kdone = (rt - g0) / max(g1 - g0, 0.01) * nw; wi = 0
            for li, line in enumerate(g):
                f = M('ExtraBold', 56); ws = line.split(); tw = d.textlength(line, font=f); x = W / 2 - tw / 2; y = 1478 + li * 74
                for x_ in ws:
                    col = WH if wi < kdone else (120, 124, 134)
                    d.text((x, y), x_, font=f, fill=col, stroke_width=3, stroke_fill=(0, 0, 0)); x += d.textlength(x_ + ' ', font=f); wi += 1
            return

def name_band(base, d, c, al):
    if al <= 0: return
    nm, role, loc = WHO[c['sp']]; x0, y0 = 80, 1262 - int(30 * (1 - al))
    f1, f2, f3 = M('Black', 40), M('Medium', 26), M('Bold', 22)
    w = max(d.textlength(nm, font=f1), d.textlength(role, font=f2)) + 48
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); o = ImageDraw.Draw(ov)
    o.rectangle((x0, y0, x0 + 10, y0 + 104), fill=RED + (int(255 * al),)); o.rectangle((x0 + 10, y0, x0 + 10 + w, y0 + 104), fill=(0, 0, 0, int(225 * al)))
    o.text((x0 + 32, y0 + 12), nm, font=f1, fill=WH + (int(255 * al),)); o.text((x0 + 32, y0 + 62), role, font=f2, fill=(215, 215, 220, int(255 * al)))
    o.ellipse((x0 + 12, y0 + 122, x0 + 26, y0 + 136), fill=RED + (int(255 * al),)); o.text((x0 + 34, y0 + 116), loc, font=f3, fill=RED + (int(255 * al),))
    base.alpha_composite(ov)

def win_rect(c, t):
    gx, gy = POS[c['sp']]; full = (80, 320, 1000, 1240)
    if t < c['s'] - GROW or t > c['e'] + SHR: return None, 0
    k = eio(ap(t, c['s'] - GROW, GROW)) if t < c['s'] else 1 - eio(ap(t, c['e'], SHR)) if t > c['e'] else 1
    s0 = 70; x0 = gx - s0 / 2 + (full[0] - (gx - s0 / 2)) * k; y0 = gy - s0 / 2 + (full[1] - (gy - s0 / 2)) * k
    s = s0 + (920 - s0) * k; return (int(x0), int(y0), int(x0 + s), int(y0 + s)), k

def frame(t):
    act = [i for i, c in enumerate(T) if c['s'] - GROW <= t <= c['e'] + SHR]
    openk = max([win_rect(T[i], t)[1] for i in act] or [0])
    bg = MAP.copy()
    if openk > 0: bg = ImageEnhance.Brightness(bg).enhance(1 - 0.45 * openk)
    base = bg.convert('RGBA'); d = ImageDraw.Draw(base)
    # gerçek görseller haritada
    for fr, x, y, ph in TILES:
        pop = ease(ap(t, -0.25 + ph * 0.3, 0.35)); s = fr.size[0]
        if pop <= 0: continue
        im = fr if pop >= 1 else fr.resize((max(2, int(s * pop)),) * 2)
        im = ImageEnhance.Brightness(im).enhance(0.82 * (1 - 0.5 * openk))
        base.paste(im, (int(x - im.size[0] / 2), int(y - im.size[1] / 2)))
    # zincir çizgisi (konuşulan noktalar arası)
    spoken = [c for c in T if t >= c['s'] - GROW]
    for a, b in zip(spoken, spoken[1:]):
        k = ap(t, b['s'] - GROW - 0.25, 0.3); (x1, y1), (x2, y2) = POS[a['sp']], POS[b['sp']]
        if a['sp'] != b['sp'] and k > 0: d.line((x1, y1, x1 + (x2 - x1) * k, y1 + (y2 - y1) * k), fill=RED, width=5)
    for c in spoken:
        im, m = avatar(c['sp']); x, y = POS[c['sp']]
        d.ellipse((x - 49, y - 49, x + 49, y + 49), fill=RED); base.paste(im, (int(x - 43), int(y - 43)), m)
    # başlık (hook)
    f0 = M('Bold', 28); s0 = 'BİRBİRİNİ DOĞRULAYAN SESLER'
    d.text((W / 2, 92), s0, font=f0, fill=RED, anchor='mm')
    ft = AN(96 if len(TITLE) < 19 else 84); d.text((W / 2, 178), TITLE, font=ft, fill=WH, anchor='mm')
    tw = d.textlength(TITLE, font=ft); d.rectangle((W / 2 - tw / 2, 236, W / 2 + tw / 2, 242), fill=RED)
    # pencereler
    for i in sorted(act, key=lambda i: win_rect(T[i], t)[1]):
        c = T[i]; r, k = win_rect(c, t)
        if not r: continue
        kf = round((t - c['s']) * FPS); im = clip_frame(i, kf).resize((r[2] - r[0], r[3] - r[1]), Image.LANCZOS if k > 0.98 else Image.BILINEAR)
        bw = max(2, int(5 * k)); d.rectangle((r[0] - bw, r[1] - bw, r[2] + bw, r[3] + bw), fill=WH if k > 0.5 else RED); base.paste(im, r[:2])
        if k > 0.6:
            sp_n = len(T); lab = f'{i + 1}/{sp_n}'; fl = M('Black', 26)
            d.rectangle((r[0], r[1], r[0] + 84, r[1] + 44), fill=RED); d.text((r[0] + 42, r[1] + 22), lab, font=fl, fill=WH, anchor='mm')
    # isim bandı + altyazı
    cur = [i for i, c in enumerate(T) if c['s'] - 0.1 <= t <= c['e'] + 0.15]
    if cur:
        c = T[cur[-1]]; al = min(ap(t, c['s'] - 0.1, 0.2), 1 - ap(t, c['e'] + 0.02, 0.13)); name_band(base, d, c, al); d = ImageDraw.Draw(base)
        if c['s'] <= t <= c['e'] + 0.1: caption(d, c, t - c['s'])
    # zincir göstergesi
    n = len(T); xs = [W / 2 + (j - (n - 1) / 2) * 150 for j in range(n)]; yy = 1760
    for j in range(n - 1):
        k = ap(t, T[j + 1]['s'] - GROW, GROW); d.line((xs[j], yy, xs[j + 1], yy), fill=(70, 74, 86), width=6)
        if k > 0: d.line((xs[j], yy, xs[j] + (xs[j + 1] - xs[j]) * k, yy), fill=RED, width=6)
    for j, c in enumerate(T):
        on = t >= c['s'] - GROW; curj = c['s'] - GROW <= t <= c['e']; rr = 30 if curj else 24
        d.ellipse((xs[j] - rr - 4, yy - rr - 4, xs[j] + rr + 4, yy + rr + 4), fill=RED if on else (70, 74, 86))
        im, m = avatar(c['sp'], rr * 2)
        if not on: im = ImageEnhance.Brightness(im.convert('L').convert('RGB')).enhance(0.5)
        base.paste(im, (int(xs[j] - rr), int(yy - rr)), m)
    # kapanış
    if t > END0 - 0.05:
        a = ap(t, END0 - 0.05, 0.3); l1, l2 = CLOSE.split('|')
        ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); o = ImageDraw.Draw(ov)
        o.rectangle((0, 1250, W, 1690), fill=(0, 0, 0, int(200 * a)))
        fs = 96
        while max(o.textlength(l1.upper(), font=AN(fs)), o.textlength(l2.upper(), font=AN(fs))) > 960: fs -= 4
        o.text((W / 2, 1400 - 20 * (1 - a)), l1.upper(), font=AN(fs), fill=WH + (int(255 * a),), anchor='mm')
        o.text((W / 2, 1400 + fs * 1.15 - 20 * (1 - a)), l2.upper(), font=AN(fs), fill=RED + (int(255 * a),), anchor='mm')
        base.alpha_composite(ov)
    return base.convert('RGB')

# ---------------- ses ----------------
def tone(f, d, g, dec):
    t = np.arange(int(d * SR)) / SR; return g * np.sin(2 * np.pi * f * t) * np.exp(-t * dec)
def whoosh(d=0.45, g=0.18):
    n = int(d * SR); x = np.random.default_rng(1).standard_normal(n); env = np.sin(np.pi * np.arange(n) / n) ** 2
    y = np.convolve(x, np.ones(30) / 30, 'same'); return g * y * env / np.abs(y).max()
def put(buf, sig, t):
    i = int(t * SR)
    if i < 0: sig = sig[-i:]; i = 0
    j = min(len(buf), i + len(sig))
    if i < len(buf): buf[i:j] += sig[:j - i]
def audio():
    n = int(DUR * SR); sp = np.zeros(n); fx = np.zeros(n)
    for i, c in enumerate(T):
        p = f'{SC}a{i}.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['a']), '-t', str(c['b'] - c['a']), '-i', SRC[c['sp']], '-af',
                        f'aresample={SR},highpass=f=80,afade=t=in:d=0.02,afade=t=out:st={c["b"] - c["a"] - 0.04:.3f}:d=0.04,loudnorm=I=-16:TP=-2', '-ac', '1', '-ar', str(SR), p], check=True)
        a, _ = sf.read(p); put(sp, a, c['s'])
        put(fx, whoosh(), c['s'] - GROW - 0.05); put(fx, tone(62, 0.5, 0.35, 7), c['s'] - 0.02)
        if i: put(fx, tone(1760, 0.18, 0.05, 25) + tone(2640, 0.18, 0.025, 30), c['s'] - GROW - 0.2)
    put(fx, tone(55, 1.2, 0.45, 3), END0); put(fx, whoosh(0.4, 0.12), END0 - 0.1)
    m, msr = sf.read(MUSIC); m = m.mean(1) if m.ndim > 1 else m
    if msr != SR: m = np.interp(np.arange(int(len(m) * SR / msr)) * msr / SR, np.arange(len(m)), m)
    m = np.tile(m, 3)[int(4 * SR):int(4 * SR) + n]; m = m / (np.abs(m).max() + 1e-9)
    duck = np.ones(n) * 0.16
    for c in T: duck[int((c['s'] - 0.1) * SR):int((c['e'] + 0.05) * SR)] = 0.07
    duck = np.convolve(duck, np.ones(2400) / 2400, 'same'); duck[int(END0 * SR):] = np.linspace(0.07, 0.22, n - int(END0 * SR))
    mix = sp + fx + m * duck; mix[-int(0.4 * SR):] *= np.linspace(1, 0, int(0.4 * SR))
    sf.write(f'{SC}mix.wav', mix.astype(np.float32), SR)

def main():
    extract(); pv = os.environ.get('PREVIEW')
    if pv:
        for x in pv.split(','): frame(float(x)).save(f'{SCR}pv{CH}_{float(x):05.1f}.jpg', quality=88)
        print('DUR', DUR, [round(c['s'], 2) for c in T]); return
    audio(); NF = int(round(DUR * FPS)); V = f'{SC}v.mp4'
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', V], stdin=subprocess.PIPE)
    for k in range(NF): p.stdin.write(frame(k / FPS).tobytes())
    p.stdin.close(); p.wait()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-i', f'{SC}mix.wav', '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5:LRA=9',
                    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', '-movflags', '+faststart', OUT], check=True)
    print('ok', OUT, DUR)
main()
