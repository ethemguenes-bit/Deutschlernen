"""Ses Göstergesi tarzı – "Sesi kısılan anne" (Adalet Bakanlığı önü, adalet nöbeti).
Canlı ses göstergesi gerçek sesten üretilir; "ses kısma" anlarında gösterge düşer, 🔇 belirir, görüntü griye döner;
"Ama benim sesim kısılmıyor" anında simge kırılır, gösterge patlar. PREVIEW=t1,t2 ile kare kaydeder."""
import os, sys, json, subprocess, wave, numpy as np
sys.path.insert(0, '/home/user/Deutschlernen/gonderi_feti_yildiz')
from tasarim_ornekleri import MS, TL, FD
from PIL import Image, ImageDraw, ImageFont, ImageOps
from functools import lru_cache

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = f'{HERE}/kaynak.mp4'
SC = '/tmp/claude-0/s/176994638755/scratchpad/sesg'; os.makedirs(SC, exist_ok=True)
OUT = f'{HERE}/' + os.environ.get('OUT', 'adalet_nobeti_ses_gostergesi.mp4')
W, H, FPS = 1080, 1920, 30
NAME = os.environ.get('NAME', 'ADALET NÖBETİ')
ROLE = os.environ.get('ROLE', 'Nöbet tutan anne · Adalet Bakanlığı önü, Ankara')

# ---------- kurgu: kaynak (başlangıç, bitiş) ----------
SEG = [(127.33, 129.53),   # hook: Ben artık susmayacağım. Hiç susmadım.
       (0.00, 4.18),       # Bugün gene Adalet Bakanlığı önündeyim.
       (15.33, 24.55),     # güvenlik güçleri ... sesi duyulmasın.
       (31.55, 44.78),     # Mütedeyyin kadınlar ... Açıklama yaptırılmadı.
       (59.22, 63.37),     # Ama benim sesim kısılmıyor ... herkese ulaştı.
       (68.00, 74.95),     # Ben 3 yıldır ... bağırmaya devam edeceğim.
       (89.97, 100.24),    # Çocuklarımız adil yargılanmadı ... suç işlemedi.
       (103.73, 107.45),   # Şu anda 11 buçuk yıldır cezaevindeler.
       (117.97, 127.33),   # Adalet Bakanı ... Halkımız duysun beni.
       (135.30, 140.84)]   # Sesimi duyan herkesten yardım ve destek istiyorum.
OFF = [0.0]
for a, b in SEG: OFF.append(round(OFF[-1] + b - a, 3))
CUTDUR = OFF[-1]; END = 2.6; DUR = round(CUTDUR + END, 2)

def o(src, seg=None):
    """kaynak zamanını çıkış zamanına çevir"""
    for i, (a, b) in enumerate(SEG):
        if (seg is None or seg == i) and a - 0.01 <= src <= b + 0.01: return OFF[i] + src - a
    raise ValueError(src)
def s_of(t):
    for i, (a, b) in enumerate(SEG):
        if t < OFF[i + 1] or i == len(SEG) - 1: return i, a + min(t - OFF[i], b - a)

# altyazı öbekleri (kaynak zamanı)
PHR = [(0, 0.00, 2.20, 'Bugün gene Adalet'), (1, 2.20, 4.18, 'Bakanlığı önündeyim.'),
       (2, 15.33, 17.54, 'Güvenlik güçleri yanıma'), (2, 17.54, 19.40, 'iki kişi, üç kişi gelince'),
       (2, 19.40, 21.29, 'hemen koşup yanıma geliyorlar.'), (2, 21.29, 24.55, '“Bu anne yalnız kalsın, sesi duyulmasın.”'),
       (3, 31.55, 35.26, 'Mütedeyyin kadınlar dayanışmaya geldiler.'), (3, 35.26, 39.00, 'Bir basın açıklaması yapmak istediler.'),
       (3, 39.00, 41.80, '“Zinhar olmaz, bu kadının sesi duyulmasın.”'), (3, 41.80, 44.78, 'Açıklama yaptırılmadı.'),
       (4, 59.22, 61.36, 'Ama benim sesim kısılmıyor, değil mi?'), (4, 61.36, 63.37, 'Benim sesim herkese ulaştı.'),
       (5, 68.00, 70.37, 'BIG'), (5, 70.37, 72.55, 'Onlar kısıtlamaya devam etsinler,'),
       (5, 72.55, 74.95, 'ben bağırmaya devam edeceğim.'),
       (6, 89.97, 92.37, 'Çocuklarımız adil yargılanmadı.'), (6, 92.37, 95.50, 'Çocuklarımız haksız yere cezaevlerine konuldu.'),
       (6, 95.50, 97.60, 'Ölüme terk edildi.'), (6, 97.60, 100.24, 'Bu çocuklar suç işlemedi.'),
       (7, 103.73, 107.45, 'Şu anda 11 buçuk yıldır cezaevindeler.'),
       (8, 117.97, 120.30, 'Adalet Bakanı duysun beni.'), (8, 120.30, 122.20, 'Cumhurbaşkanı duysun beni.'),
       (8, 122.20, 125.19, 'Türkiye Büyük Millet Meclisi duysun beni.'), (8, 125.19, 127.33, 'Halkımız duysun beni.'),
       (9, 135.30, 137.60, 'Sesimi duyan herkesten'), (9, 137.60, 140.84, 'yardım ve destek istiyorum.')]
def seg_of(a, b): return next(i for i, (x, y) in enumerate(SEG) if x - 0.01 <= a and b <= y + 0.01)
PHR = [(o(a, seg_of(a, b)), o(b, seg_of(a, b)), s) for _, a, b, s in PHR]

KEYS = {'sesi', 'sesim', 'duyulmasın', 'kısılmıyor', 'yaptırılmadı', 'adil', 'yargılanmadı', 'haksız', 'ölüme', 'suç',
        'işlemedi', '11', 'buçuk', 'duysun', 'herkese', 'ulaştı', 'bağırmaya', 'yardım', 'destek', 'zinhar'}
def key(w): return w.strip('“”.,?!').lower().replace('İ', 'i') in KEYS

HOOK = (0.0, OFF[1])
MUTE = [(o(21.29, 2), OFF[3]), (o(39.00, 3), OFF[4])]          # ses kısma anları
BREAK = OFF[4]                                                    # "Ama benim sesim kısılmıyor"
STAMP = o(41.80, 3)
BIG = (o(68.00, 5), o(70.37, 5))                                  # 3 YILDIR / BANGIR BANGIR
COUNT = (OFF[7], OFF[8])                                          # 11,5 YIL
CALL = [o(117.97, 8), o(120.30, 8), o(122.20, 8), o(125.19, 8)]   # duysun beni
CALL_END = OFF[9]
CALL_LBL = ['ADALET BAKANI', 'CUMHURBAŞKANI', 'TBMM', 'HALKIMIZ']

def TU(s): return s.replace('i', 'İ').replace('ı', 'I').upper()
@lru_cache(None)
def AN(s): return ImageFont.truetype(FD + 'Anton-Regular.ttf', s)
@lru_cache(None)
def M(w, s): return MS(w, s)
def ap(t, a, d): return float(np.clip((t - a) / d, 0, 1))
def ease(x): return 1 - (1 - x) ** 3
BG = (10, 10, 12); RED = (226, 30, 40); WH = (255, 255, 255); GR = (130, 130, 136); DK = (38, 38, 44)
VX, VY, VS = 40, 228, 1000              # video kutusu
MY0, MY1 = 1262, 1452; MC = (MY0 + MY1) // 2   # gösterge alanı
CY = 1590                                # altyazı merkezi

# ---------- yüz takibi (yatay kaynak → kare kırpma) ----------
FT = json.load(open(f'{HERE}/yuz_takip.json'))
def face_curve():
    ts = np.array([r[0] for r in FT]); xs = np.array([r[1] for r in FT])
    med = np.array([np.median(xs[max(0, i - 3):i + 4]) for i in range(len(xs))])   # tek tük yanlışları at
    grid = np.arange(0, 141, 0.1); xi = np.interp(grid, ts, med)
    k = np.exp(-0.5 * (np.arange(-30, 31) / 15.0) ** 2); k /= k.sum()
    xs2 = np.convolve(np.pad(xi, 30, mode='edge'), k, 'valid')
    return grid, xs2
FG, FX = face_curve()
def crop_x(src): return int(np.clip(np.interp(src, FG, FX) - 380, 0, 110))   # yüz kaynakta hep solda: dar aralık, yüz kesilmez

# ---------- ses: spektrum ----------
def spectrum(wav):
    with wave.open(wav) as w: sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    n = 2048; win = np.hanning(n); NB = 44
    edges = np.geomspace(90, 5500, NB + 1); fr = np.fft.rfftfreq(n, 1 / sr)
    idx = [(np.searchsorted(fr, edges[i]), max(np.searchsorted(fr, edges[i + 1]), np.searchsorted(fr, edges[i]) + 1)) for i in range(NB)]
    nf = int(DUR * FPS); S = np.zeros((nf, NB)); L = np.zeros(nf)
    for f in range(nf):
        c = int(f / FPS * sr); seg = a[max(0, c - n // 2):c + n // 2]
        if len(seg) < n: seg = np.pad(seg, (0, n - len(seg)))
        mag = np.abs(np.fft.rfft(seg * win))
        S[f] = [20 * np.log10(mag[i:j].mean() + 1e-7) for i, j in idx]
        L[f] = 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-7)
    lo = np.percentile(S, 25, axis=0); hi = np.percentile(S, 99.3, axis=0)
    V = np.clip((S - lo) / (hi - lo + 1e-6), 0, 1) ** 1.3
    for f in range(1, nf): V[f] = np.maximum(V[f], V[f - 1] * 0.78)      # hızlı yüksel, yavaş düş
    lv = np.clip((L - np.percentile(L, 20)) / (np.percentile(L, 99) - np.percentile(L, 20)), 0, 1)
    return V, lv

# ---------- çizim yardımcıları ----------
def mute_icon(d, cx, cy, s, col, alpha=255, parts=None):
    """🔇: hoparlör + çarpı. parts=(dx,dy) parça kaymaları (kırılma)"""
    c = col + (alpha,)
    pc = [(cx - s * .55, cy - s * .2, cx - s * .3, cy + s * .2)]
    tri = [(cx - s * .3, cy - s * .2), (cx + s * .05, cy - s * .5), (cx + s * .05, cy + s * .5), (cx - s * .3, cy + s * .2)]
    off = parts or [(0, 0)] * 4
    d.rectangle([pc[0][0] + off[0][0], pc[0][1] + off[0][1], pc[0][2] + off[0][0], pc[0][3] + off[0][1]], fill=c)
    d.polygon([(x + off[1][0], y + off[1][1]) for x, y in tri], fill=c)
    w = max(6, int(s * .1))
    d.line([(cx + s * .2 + off[2][0], cy - s * .25 + off[2][1]), (cx + s * .6 + off[2][0], cy + s * .25 + off[2][1])], fill=c, width=w)
    d.line([(cx + s * .2 + off[3][0], cy + s * .25 + off[3][1]), (cx + s * .6 + off[3][0], cy - s * .25 + off[3][1])], fill=c, width=w)

def bars(d, v, scale=1.0, force=None):
    NB = len(v); bw = (VS - 8) / NB
    d.line([(VX, MC), (VX + VS, MC)], fill=(60, 60, 66), width=2)
    for i in range(NB):
        x0 = VX + 4 + i * bw; x1 = x0 + bw - 7
        h = (force if force is not None else v[i]) * scale
        hh = max(3, h * (MY1 - MY0 - 16) / 2)
        col = tuple(int(WH[k] + (RED[k] - WH[k]) * min(1, max(0, (h - .45) / .4))) for k in range(3))
        d.rounded_rectangle([x0, MC - hh, x1, MC + hh], radius=4, fill=col)

def wrap_lines(words, f, mw):
    lines, cur = [], []
    for w in words:
        if cur and TL(' '.join(cur + [w]), f) > mw: lines.append(cur); cur = [w]
        else: cur.append(w)
    lines.append(cur); return lines

def caption(d, t):
    for a, b, s in PHR:
        if a - 0.02 <= t < b: break
    else: return
    if s == 'BIG' or HOOK[0] <= t < HOOK[1]: return
    ws = s.split(); f = M('ExtraBold', 62)
    lines = wrap_lines(ws, f, 980)
    if len(lines) > 2: f = M('ExtraBold', 54); lines = wrap_lines(ws, f, 980)
    lh = f.size * 1.22; y = CY - (len(lines) - 1) * lh / 2
    pop = ease(ap(t, a, 0.12)); k = 0; n = len(ws)
    for ln in lines:
        x = (W - TL(' '.join(ln), f)) / 2
        for w in ln:
            t0 = a + (b - a) * 0.9 * k / n; on = t >= t0
            tw = TL(w, f); kk = key(w)
            if kk and on:
                d.rectangle([x - 8, y - f.size * .6, x + tw + 8, y + f.size * .62], fill=RED + (int(235 * pop),))
            col = WH if on else (110, 110, 116)
            d.text((x, y), w, font=f, fill=col + (int(255 * pop),), anchor='lm')
            x += tw + TL(' ', f); k += 1
        y += lh

def big_lines(d, lines, cols, t0, t, size=150, cy=CY):
    a = ease(ap(t, t0, 0.18)); y = cy - (len(lines) - 1) * size * 0.58
    for s, c in zip(lines, cols):
        f = AN(int(size * (1.25 - 0.25 * a)))
        while TL(s, f) > 1000: f = AN(f.size - 4)
        d.text((W / 2, y), s, font=f, fill=c + (int(255 * a),), anchor='mm', stroke_width=5, stroke_fill=(0, 0, 0, int(255 * a)))
        y += size * 1.12

# ---------- kare ----------
def frame(t, fr, V, LV):
    fi = min(int(t * FPS), len(LV) - 1); lv = LV[fi]; v = V[fi]
    im = Image.new('RGB', (W, H), BG); ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    after = t >= CUTDUR
    seg, src = s_of(min(t, CUTDUR - 0.001))
    mute = max([ap(t, a, 0.25) * (1 - ap(t, b - 0.05, 0.2)) for a, b in MUTE] + [0])
    # video
    x0 = crop_x(src); z = 1.0 + 0.04 * ap(t, OFF[seg], OFF[seg + 1] - OFF[seg] + 0.01)
    if BREAK <= t < BREAK + 0.5: z += 0.06 * (1 - ap(t, BREAK, 0.5))
    cw = 720 / z; cx0 = x0 + (720 - cw) / 2
    vid = fr.crop((int(cx0), 0, int(cx0 + cw), int(cw))).resize((VS, VS), Image.BILINEAR)
    gray = max(mute, 0.85 if after else 0)
    if gray > 0: vid = Image.blend(vid, ImageOps.grayscale(vid).convert('RGB'), gray)
    if after: vid = Image.blend(vid, Image.new('RGB', vid.size, BG), 0.62 * ap(t, CUTDUR, 0.5))
    im.paste(vid, (VX, VY))
    bwid = int(4 + (0 if mute > .5 or after else 9 * lv))
    d.rectangle([VX - bwid, VY - bwid, VX + VS + bwid - 1, VY + VS + bwid - 1], outline=(RED if mute < .5 else GR) + (255,), width=bwid)
    # üst bant (baştan sona)
    d.rectangle([VX, 78, VX + 20, 98], fill=RED + (255,))
    d.text((VX + 34, 88), TU(NAME), font=M('Black', 56), fill=WH + (255,), anchor='lm')
    d.text((VX, 156), ROLE, font=M('Medium', 32), fill=(196, 196, 202, 255), anchor='lm')
    # ● SES etiketi
    blink = 255 if int(t * 2) % 2 == 0 or mute > .5 else 120
    d.ellipse([VX + VS - 128, 76, VX + VS - 108, 96], fill=RED + (blink,))
    d.text((VX + VS, 87), 'SES', font=M('Bold', 30), fill=WH + (255,), anchor='rm')
    # gösterge alanı
    in_count = COUNT[0] <= t < COUNT[1]; in_call = CALL[0] <= t < CALL_END
    if after:
        pulse = 0.08 + 0.05 * (np.sin(t * 6) > 0.6)
        bars(d, v, force=pulse)
    elif in_count:
        a = ease(ap(t, COUNT[0], 1.3)); val = 11.5 * a
        s = f'{val:.1f}'.replace('.', ',') + ' YIL'
        d.text((W / 2, MC - 14), s, font=AN(170), fill=RED + (255,), anchor='mm', stroke_width=4, stroke_fill=(0, 0, 0, 255))
        d.text((W / 2, MY1 + 6), 'anneye göre · cezaevinde', font=M('SemiBold', 30), fill=(200, 200, 205, 255), anchor='mm')
    elif in_call:
        cwid = VS / 4
        for k, lab in enumerate(CALL_LBL):
            cx = VX + cwid * k + cwid / 2; on = ap(t, CALL[k], 0.3)
            n = 7
            for j in range(n):
                y1 = MY1 - 34 - j * 20; lit = on >= (j + 1) / n * 0.999 or (on > 0 and j < int(n * on + lv * 2))
                col = RED if lit else DK
                if lit and j < n * (0.4 + 0.6 * lv) and on >= 1: col = tuple(min(255, c + 30) for c in RED)
                d.rounded_rectangle([cx - cwid * .36, y1 - 14, cx + cwid * .36, y1], radius=3, fill=col + (255,))
            d.text((cx, MY1 - 12), lab, font=M('Black', 21), fill=(WH if on > 0 else GR) + (255,), anchor='mm')
    else:
        sc = 1.0
        if mute > 0: sc = 1 - 0.94 * mute
        force = None
        if HOOK[0] <= t < HOOK[1]: sc = 1.15
        if BREAK <= t < BREAK + 0.9:
            force = None; v = np.maximum(v, 1 - ap(t, BREAK, 0.9))
        bars(d, v, scale=sc, force=force)
        if mute > 0:
            ic = int(255 * mute)
            d.rectangle([VX, MY0, VX + VS, MY1], fill=BG + (int(150 * mute),))
            mute_icon(d, VX + 250, MC, 120, RED, ic)
            d.text((VX + 390, MC), '“SESİ DUYULMASIN”', font=AN(64), fill=RED + (ic,), anchor='lm')
        if BREAK <= t < BREAK + 0.7:     # simge kırılıyor
            p = ap(t, BREAK, 0.7); e_ = ease(p); al = int(255 * (1 - p))
            parts = [(-160 * e_, -60 * e_), (-40 * e_, 120 * e_), (180 * e_, -100 * e_), (220 * e_, 90 * e_)]
            mute_icon(d, VX + 250, MC, 120, RED, al, parts)
    # damga: AÇIKLAMA YAPTIRILMADI
    if STAMP <= t < OFF[4]:
        a = ease(ap(t, STAMP, 0.14)); sc = 1.5 - 0.5 * a
        f = AN(int(86 * sc)); s = 'AÇIKLAMA YAPTIRILMADI'; tw = TL(s, f)
        st = Image.new('RGBA', (int(tw + 60), int(f.size * 1.5)), (0, 0, 0, 0)); sd = ImageDraw.Draw(st)
        sd.rectangle([4, 4, st.width - 5, st.height - 5], outline=RED + (int(240 * a),), width=8)
        sd.text((st.width / 2, st.height / 2), s, font=f, fill=RED + (int(240 * a),), anchor='mm')
        st = st.rotate(4, expand=True, resample=Image.BICUBIC)
        ov.alpha_composite(st, (int(W / 2 - st.width / 2), int(VY + VS - 150 - st.height / 2)))
    # altyazı / büyük satırlar
    if HOOK[0] <= t < HOOK[1]:
        big_lines(d, ['BEN ARTIK', 'SUSMAYACAĞIM.'], [WH, RED], -1, t, 140)
    elif BIG[0] <= t < BIG[1]:
        big_lines(d, ['3 YILDIR', 'BANGIR BANGIR'], [WH, RED], BIG[0], t, 140)
    elif after:
        a = ease(ap(t, CUTDUR + 0.15, 0.4))
        d.text((W / 2, CY - 60), 'Sesi kısılmak istenen', font=M('Black', 66), fill=WH + (int(255 * a),), anchor='mm')
        d.text((W / 2, CY + 20), 'bir anne.', font=M('Black', 66), fill=RED + (int(255 * a),), anchor='mm')
        a2 = ease(ap(t, CUTDUR + 0.8, 0.4))
        d.text((W / 2, CY + 120), 'Siz de duyun.', font=M('SemiBold', 42), fill=(205, 205, 210, int(255 * a2)), anchor='mm')
    else:
        caption(d, t)
    # ilerleme çubuğu
    d.rectangle([0, H - 14, int(W * t / DUR), H - 6], fill=RED + (255,))
    im = Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB')
    if BREAK <= t < BREAK + 0.16:
        im = Image.blend(im, Image.new('RGB', im.size, WH), 0.55 * (1 - ap(t, BREAK, 0.16)))
    if t > DUR - 0.5: im = Image.blend(im, Image.new('RGB', im.size, (0, 0, 0)), ap(t, DUR - 0.5, 0.5))
    return im

def impacts(path, hits):
    sr = 48000; y = np.zeros(int(DUR * sr), np.float32); r = np.random.default_rng(5)
    for h, g in hits:
        n = int(0.9 * sr); tt = np.arange(n) / sr
        boom = np.sin(2 * np.pi * (55 * tt - 20 * tt ** 2)) * np.exp(-tt * 5.5)
        crack = r.normal(0, 1, n) * np.exp(-tt * 40) * 0.5
        s = (boom + crack) * 0.55 * g; i = int(h * sr); j = min(len(y), i + n); y[i:j] += s[:j - i]
    with wave.open(path, 'w') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())

if __name__ == '__main__':
    cut = f'{SC}/cut.mkv'
    if not os.path.exists(cut):
        fc = ''.join(f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS,fps={FPS}[v{i}];'
                     f'[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b - a - 0.04:.3f}:d=0.04[a{i}];'
                     for i, (a, b) in enumerate(SEG))
        fc += ''.join(f'[v{i}][a{i}]' for i in range(len(SEG))) + f'concat=n={len(SEG)}:v=1:a=1[cv][ca]'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-filter_complex', fc, '-map', '[cv]', '-map', '[ca]',
                        '-c:v', 'libx264', '-crf', '12', '-preset', 'fast', '-c:a', 'pcm_s16le', '-ar', '48000', cut], check=True)
    VW_ = f'{SC}/voice.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', cut, '-af',
                    f'aresample=48000,highpass=f=80,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,loudnorm=I=-16:TP=-2,apad=whole_dur={DUR},atrim=0:{DUR}',
                    '-ac', '1', '-ar', '48000', VW_], check=True)
    V, LV = spectrum(VW_)
    prev = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]
    dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', cut, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    nf = int(round(DUR * FPS)); last = None
    if prev:
        fsz = 1280 * 720 * 3; want = {int(p * FPS): p for p in prev}
        for f in range(nf):
            buf = dec.stdout.read(fsz)
            if len(buf) == fsz: last = Image.frombytes('RGB', (1280, 720), buf)
            if f in want: frame(f / FPS, last, V, LV).save(f'{SC}/pv_{want[f]:05.1f}.jpg', quality=85)
            if f > max(want): break
        dec.kill(); sys.exit()
    VO = f'{SC}/v.mp4'
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                            '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', VO], stdin=subprocess.PIPE)
    fsz = 1280 * 720 * 3
    for f in range(nf):
        buf = dec.stdout.read(fsz)
        if len(buf) == fsz: last = Image.frombytes('RGB', (1280, 720), buf)
        enc.stdin.write(frame(f / FPS, last, V, LV).tobytes())
        if f % 300 == 0: print(f'{f}/{nf}', flush=True)
    enc.stdin.close(); enc.wait(); dec.kill()
    IMP = f'{SC}/imp.wav'; impacts(IMP, [(BREAK, 1.0), (STAMP, 0.7), (HOOK[0] + 0.02, 0.6)])
    mus = '/home/user/Deutschlernen/gonderi_khk_sivil_olum/fon_muzigi.wav'
    dip = '+'.join(f'between(t,{a:.2f},{b:.2f})' for a, b in MUTE)
    fc = (f'[0:a]asplit=2[v][sc];'
          f'[1:a]aresample=48000,volume=-17dB,volume=\'if({dip},0.3,1)\':eval=frame,afade=t=in:d=0.6,afade=t=out:st={DUR - 1.6}:d=1.6,atrim=0:{DUR}[m];'
          f'[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[md];'
          f'[2:a]aresample=48000,volume=-9dB[fx];'
          f'[v][md][fx]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VW_, '-stream_loop', '-1', '-i', mus, '-i', IMP, '-i', VO,
                    '-filter_complex', fc, '-map', '3:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
                    '-shortest', '-movflags', '+faststart', OUT], check=True)
    print('ok', OUT)
