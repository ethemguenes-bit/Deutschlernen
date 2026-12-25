"""NABIZ – mağduriyet derlemesi (75 sn, 9:16).
Ekranda arşivden kareler akar; bazıları büyüyüp ortaya gelir, sonra yerine döner. Gerçek konuşmalar araya girer.
Gerilim nabızla yükselir (60→140), 1 sn sessizlik, dinginlik, sonda EKG canlanır ve tavan yapar.
Ekonomi çizgisi simgeseldir (rakamsız). PREVIEW=t1,t2 ile kare kaydeder."""
import os, sys, json, subprocess, wave, numpy as np
sys.path.insert(0, '/home/user/Deutschlernen/gonderi_feti_yildiz')
from tasarim_ornekleri import MS, TL, FD
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
from functools import lru_cache

R = '/home/user/Deutschlernen/'
HERE = os.path.dirname(os.path.abspath(__file__))
SC = '/tmp/claude-0/s/176994638755/scratchpad/nabiz'; os.makedirs(SC, exist_ok=True)
TILES = '/tmp/claude-0/s/176994638755/scratchpad/nabiz_tiles'
OUT = f'{HERE}/nabiz_magduriyetler_51sn.mp4'
W, H, FPS, DUR = 1080, 1920, 30, 51.0
# zaman çizelgesi: yükseliş, alarm, sessizlik, dinginlik, final dalgası
A2, A3, S0, S1, SG, SGD = 4.8, 26.0, 36.0, 37.0, 47.2, 3.4
RED = (226, 30, 40); WH = (255, 255, 255); GRN = (70, 255, 130); BG = (6, 6, 8)

@lru_cache(None)
def M(w, s): return MS(w, s)
@lru_cache(None)
def AN(s): return ImageFont.truetype(FD + 'Anton-Regular.ttf', s)
@lru_cache(None)
def CP(s): return ImageFont.truetype(FD + 'CourierPrime-Bold.ttf', s)
def ap(t, a, d): return float(np.clip((t - a) / d, 0, 1))
def ease(x): return 1 - (1 - x) ** 3
def eio(x): return x * x * (3 - 2 * x)

# ---------- nabız eğrisi ve vuruşlar ----------
BPM_PTS = [(0, 72), (A2, 84), (A2 + 0.01, 92), (A3, 126), (A3 + 0.01, 140), (S0, 148), (S0 + 0.01, 58), (S1, 58), (SG - 1, 52), (SG, 60), (DUR - 0.4, 172), (DUR, 172)]
def bpm(t): return float(np.interp(t, [p[0] for p in BPM_PTS], [p[1] for p in BPM_PTS]))
BEATS = []; ph = 0.0; tt = 0.0
while tt < DUR:
    ph += bpm(tt) / 60 / 1000; tt += 0.001
    if ph >= 1: ph -= 1; BEATS.append(round(tt, 3))
BEATS = [b for b in BEATS if not (S0 <= b < S1)]
BEATS = [0.05] + BEATS
def act(t):
    if t < A2: return 1
    if t < A3: return 2
    if t < S0: return 3
    if t < S1: return 0           # sessizlik
    return 4
def tension(t):
    a = act(t)
    if a == 1: return 0.12
    if a == 2: return 0.3 + 0.45 * (t - A2) / (A3 - A2)
    if a == 3: return 1.0
    if a == 0: return 0
    return 0.1 + 0.6 * ap(t, SG, SGD)

# ---------- alıntılar (gerçek konuşmalar) ----------
KHK, ASU, ANNE = R + 'gonderi_khk_sivil_olum/kaynak.mp4', R + 'gonderi_asuman_birinci/kaynak.mp4', R + 'gonderi_yeni_video/kaynak.mp4'
CROP = {KHK: (375, 30, 935, 590), ASU: (30, 142, 330, 442), ANNE: (40, 0, 760, 720)}
L_KHK = 'TBMM Genel Kurulu · KHK konuşması'
Q = [dict(t=0.0, src=KHK, cl=[(19.45, 24.11)], lab=L_KHK, size=860,
          cap=[(0, 1.6, 'KHK ile bir gecede işinden,'), (1.6, 4.66, 'aşından, eşinden, ailesinden, toprağından…')]),
     dict(t=6.6, src=ASU, cl=[(158.08, 159.25), (162.71, 164.56), (166.77, 168.4)], lab='Eyüp Birinci · eşi Asuman Birinci için', size=760,
          cap=[(0, 1.17, 'Tedaviyi reddetmiyoruz.'), (1.17, 3.02, 'Adam gibi tedavinin tamamlanmasını istiyoruz.'), (3.02, 5.4, 'En doğal hakkı: yaşam hakkı.')]),
     dict(t=13.0, src=KHK, cl=[(75.2, 81.6)], lab=L_KHK, size=860,
          cap=[(0, 2.5, 'Onları sivil ölüme terk edip'), (2.5, 4.25, 'hayalete çevirip'), (4.25, 6.4, 'görünmez kılmak istiyorsunuz.')]),
     dict(t=21.2, src=ANNE, cl=[(59.22, 63.37)], lab='Adalet nöbetindeki bir anne · Ankara', size=860,
          cap=[(0, 2.14, 'Ama benim sesim kısılmıyor, değil mi?'), (2.14, 4.15, 'Benim sesim herkese ulaştı.')]),
     dict(t=30.6, src=ANNE, cl=[(127.33, 130.04)], lab='Adalet nöbetindeki bir anne · Ankara', size=860, big=True,
          cap=[(0, 1.98, 'BEN ARTIK|SUSMAYACAĞIM.'), (1.98, 2.71, 'HİÇ|SUSMADIM.')]),
     dict(t=37.6, src=ANNE, cl=[(135.30, 140.84)], lab='Adalet nöbetindeki bir anne · Ankara', size=860,
          cap=[(0, 2.3, 'Sesimi duyan herkesten'), (2.3, 5.54, 'yardım ve destek istiyorum.')])]
for q in Q: q['d'] = round(sum(b - a for a, b in q['cl']), 3)
KEYS = {'gecede', 'işinden,', 'reddetmiyoruz.', 'yaşam', 'hakkı.', 'sivil', 'ölüme', 'hayalete', 'görünmez', 'kısılmıyor,', 'herkese', 'yardım', 'destek'}
GROW = 0.45
END_TXT = (43.7, SG)

# ---------- karo havuzu ----------
VID_IDX = [1, 3, 5, 8, 10, 13, 14, 17, 18, 22, 27, 32, 34, 42, 49, 50, 51, 53]
PHOTOS = ['video_emin_bebek/anne_bebek.jpg', 'video_elif_nur/elif_nur.jpg', 'gonderi_60_baro_ne_istiyor/foto_tayfun_kahraman.jpg',
          'gonderi_kerem_oyun_alani/foto_park.png', 'video_elif_nur/gorsel_yatak.jpg']
ATMOS = [f'gonderi_yeni_video/gorseller/g{i}.png' for i in range(1, 9)] + [
    'gonderi_lokman_hekim_cinan/arka_plan/b_cezaevi.png', 'gonderi_lokman_hekim_cinan/arka_plan/b_hastane.png',
    'gonderi_lokman_hekim_cinan/arka_plan/b_kapi.png', 'gonderi_kerem_oyun_alani/g_ayakkabi.png', 'gonderi_60_baro_ne_istiyor/g_kapi.png']
def sq(im, cy=0.4):
    w, h = im.size; s = min(w, h); x0 = (w - s) // 2; y0 = int(np.clip(h * cy - s / 2, 0, h - s))
    return im.crop((x0, y0, x0 + s, y0 + s))
def load_pool():
    meta = json.load(open(f'{TILES}/meta.json')); real, atm = [], []
    for i in VID_IDX:
        im = Image.open('/tmp/claude-0/s/176994638755/scratchpad/' + meta[i][0]).convert('RGB'); w, h = im.size
        real.append(im.crop((int(w * .1), int(h * .06), int(w * .9), int(h * .86))).resize((720, 720), Image.LANCZOS))
    for p in PHOTOS: real.append(sq(Image.open(R + p).convert('RGB'), 0.38).resize((720, 720), Image.LANCZOS))
    for p in ATMOS: atm.append(sq(Image.open(R + p).convert('RGB'), 0.5).resize((720, 720), Image.LANCZOS))
    return real, atm
REAL, ATM = load_pool()
POOL = REAL + ATM; NREAL = len(REAL)
TS, GAP, NC = 200, 10, 5; X0 = (W - (NC * TS + (NC - 1) * GAP)) // 2; STEP = TS + GAP
SMALL = [im.resize((TS, TS), Image.LANCZOS) for im in POOL]
rng = np.random.default_rng(7)
NROW = 14
COLS = []
for c in range(NC):
    seq = list(rng.permutation(len(POOL)))
    while len(seq) < NROW: seq += list(rng.permutation(len(POOL)))
    COLS.append(seq[:NROW])
PERIOD = NROW * STEP

# kolon kaymaları (hız nabza bağlı; doruk perdesinde vuruşta sıçrama)
NF = int(DUR * FPS)
OFFS = np.zeros((NF, NC)); acc = np.zeros(NC); bi = 0
for f in range(NF):
    t = f / FPS; a = act(t)
    sp = {1: 70, 2: 70 + 50 * (t - A2) / (A3 - A2), 3: 125, 0: 0, 4: 14}[a] * (1 + 0.8 * ap(t, SG, SGD) * 4 * (a == 4))
    for c in range(NC): acc[c] += (1 if c % 2 == 0 else -1) * sp * (0.8 + 0.12 * c) / FPS
    while bi < len(BEATS) and BEATS[bi] <= t:
        if a == 3: acc += np.where(np.arange(NC) % 2 == 0, 1, -1) * STEP * 0.5
        bi += 1
    OFFS[f] = acc
def slot_rect(t, c, k):
    f = min(int(t * FPS), NF - 1)
    y = (k * STEP + OFFS[f, c]) % PERIOD - STEP
    return (X0 + c * STEP, y, TS)

# öne çıkan karolar (alıntı dışı)
def pick_slot(t, seed):
    r = np.random.default_rng(seed)
    for _ in range(200):
        c = int(r.integers(0, NC)); k = int(r.integers(0, NROW)); x, y, s = slot_rect(t, c, k)
        if 400 < y < 1300 and COLS[c][k] < NREAL: return c, k
    return 2, 3
FEAT = []   # (t0, hold, c, k, size)
for i, (t0, hold) in enumerate([(4.72, 0.5), (26.0, 0.7), (34.0, 0.6)]):
    c, k = pick_slot(t0, 100 + i); FEAT.append((t0, hold, c, k, 760))
for i, q in enumerate(Q):
    c, k = pick_slot(max(0, q['t'] - GROW), 300 + i); q['slot'] = (c, k)
POPS = []
for i, b in enumerate(BEATS):
    if act(b) in (2, 3) and not any(q['t'] - 0.6 <= b < q['t'] + q['d'] + 0.5 for q in Q) and not any(f[0] - 0.3 <= b < f[0] + 2 * GROW + f[1] for f in FEAT):
        c, k = pick_slot(b, 500 + i); POPS.append((b, c, k))
        if act(b) == 2 and i % 2 == 0:   # yükselişte vuruş başına iki kare
            c, k = pick_slot(b + 0.01, 700 + i); POPS.append((b, c, k))

# ekonomi çizgisi (simgesel, rakamsız)
r2 = np.random.default_rng(11); n = 60
ys = np.cumsum(r2.normal(0.55, 1.0, n)); ys += np.linspace(0, 9, n) ** 1.6
for j in (14, 27, 38, 47): ys[j:] += r2.uniform(3, 6)
ys = (ys - ys.min()) / (ys.max() - ys.min())
ECO = [(70 + 940 * j / (n - 1), 1560 - 1250 * ys[j] - (0 if j < n - 6 else (j - n + 6) * 90)) for j in range(n)]

# ---------- alıntı kareleri ----------
def extract_quotes():
    for i, q in enumerate(Q):
        d = f'{SC}/q{i}'
        if os.path.exists(f'{d}/done'): continue
        os.makedirs(d, exist_ok=True); x0, y0, x1, y1 = CROP[q['src']]; s = q['size']
        parts = ''.join(f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS,fps={FPS}[v{j}];' for j, (a, b) in enumerate(q['cl']))
        fc = parts + ''.join(f'[v{j}]' for j in range(len(q['cl']))) + f'concat=n={len(q["cl"])}:v=1:a=0,crop={x1 - x0}:{y1 - y0}:{x0}:{y0},scale={s}:{s}:flags=lanczos,unsharp=5:5:0.6[o]'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', q['src'], '-filter_complex', fc, '-map', '[o]', '-q:v', '3', f'{d}/%04d.jpg'], check=True)
        open(f'{d}/done', 'w').close()
@lru_cache(maxsize=8)
def qframe(i, k):
    d = f'{SC}/q{i}'; fs = len([f for f in os.listdir(d) if f.endswith('.jpg')])
    return Image.open(f'{d}/{min(max(k, 0), fs - 1) + 1:04d}.jpg').convert('RGB')

# ---------- çizim ----------
def ecg_val(x):   # PQRST şablonu, x: vuruştan sonra saniye
    return (0.12 * np.exp(-((x - 0.0) / 0.03) ** 2) - 0.18 * np.exp(-((x - 0.07) / 0.012) ** 2) + 1.0 * np.exp(-((x - 0.1) / 0.014) ** 2)
            - 0.3 * np.exp(-((x - 0.13) / 0.014) ** 2) + 0.22 * np.exp(-((x - 0.32) / 0.05) ** 2))
BA = np.array(BEATS)
def ecg_at(tau):
    out = np.zeros_like(tau)
    for b in BA[(BA > tau.min() - 0.6) & (BA < tau.max() + 0.1)]:
        x = tau - b; m = (x > -0.1) & (x < 0.5); amp = 1 + 0.7 * (act(b) == 3) + 25 * ap(b, SG + 0.2, SGD - 0.2) ** 2.2
        out[m] += ecg_val(x[m]) * amp
    return out
EY = 1760   # EKG taban çizgisi
def draw_ecg(d, t):
    if act(t) == 0: return
    xs = np.arange(40, 1041, 3); tau = t - (1040 - xs) / 330.0
    v = ecg_at(tau)
    amp = 62
    pts = [(int(x), int(np.clip(EY - y * amp, 175, 1900))) for x, y in zip(xs, v)]
    a = act(t); col = RED if a == 3 else ((150, 255, 190) if (a == 4 and t > SG) else GRN)
    surge = ap(t, SG, SGD)
    d.line(pts, fill=col + (90,), width=12 + int(10 * surge))
    d.line(pts, fill=col + (255,), width=4 + int(2 * surge))
    hx, hy = pts[-1]; d.ellipse([hx - 7, hy - 7, hx + 7, hy + 7], fill=WH + (255,))

def caption(d, q, rel, y0=1360):
    for a, b, s in q['cap']:
        if a - 0.02 <= rel < b: break
    else: return
    if q.get('big'):
        aa = ease(ap(rel, a, 0.18))
        for j, (s2, c) in enumerate(zip(s.split('|'), (WH, RED))):
            f = AN(int(150 * (1.2 - 0.2 * aa)))
            d.text((W / 2, y0 + 10 + j * 160), s2, font=f, fill=c + (int(255 * aa),), anchor='mm', stroke_width=5, stroke_fill=(0, 0, 0, 255))
        return
    ws = s.split(); f = M('ExtraBold', 58); lines, cur = [], []
    for w in ws:
        if cur and TL(' '.join(cur + [w]), f) > 980: lines.append(cur); cur = [w]
        else: cur.append(w)
    lines.append(cur); pop = ease(ap(rel, a, 0.12)); y = y0 + 40 - (len(lines) - 1) * 36; k = 0
    for ln in lines:
        x = (W - TL(' '.join(ln), f)) / 2
        for w in ln:
            on = rel >= a + (b - a) * 0.88 * k / len(ws); tw = TL(w, f)
            if w in KEYS and on: d.rectangle([x - 8, y - 36, x + tw + 8, y + 38], fill=RED + (int(235 * pop),))
            d.text((x, y), w, font=f, fill=(WH if on else (150, 150, 156)) + (int(255 * pop),), anchor='lm',
                   stroke_width=3, stroke_fill=(0, 0, 0, int(200 * pop)))
            x += tw + TL(' ', f); k += 1
        y += 72

def feat_rect(slot, t, e, size, cy=820):
    x, y, s = slot_rect(t, *slot)
    tx, ty = W / 2 - size / 2, cy - size / 2
    return (x + (tx - x) * e, y + (ty - y) * e, s + (size - s) * e)

def frame(t):
    a = act(t); te = tension(t); f = min(int(t * FPS), NF - 1)
    if a == 0: return Image.new('RGB', (W, H), (0, 0, 0))
    mos = Image.new('RGB', (W, H), BG)
    hidden = set()
    active = []   # (rect, image, border)
    for (t0, hold, c, k, size) in FEAT:
        if t0 <= t < t0 + 2 * GROW + hold:
            e = eio(ap(t, t0, GROW)) * (1 - eio(ap(t, t0 + GROW + hold, GROW)))
            hidden.add((c, k)); active.append((feat_rect((c, k), t, e, size), POOL[COLS[c][k]], e, None))
    qa = None
    for i, q in enumerate(Q):
        s0 = q['t'] - (GROW if i > 0 else 0); s1 = q['t'] + q['d'] + GROW
        if s0 <= t < s1:
            e = (1.0 if i == 0 and t < q['t'] + q['d'] else eio(ap(t, s0, GROW))) * (1 - eio(ap(t, q['t'] + q['d'], GROW)))
            k = int((t - q['t']) * FPS); hidden.add(q['slot']); qa = (i, q, e)
            active.append((feat_rect(q['slot'], t, e, q['size']), qframe(i, k), e, q))
    pop_now = [(b, c, k) for (b, c, k) in POPS if b <= t < b + 0.38]
    for c in range(NC):
        for k in range(NROW):
            if (c, k) in hidden: continue
            x, y, s = slot_rect(t, c, k)
            if y < -TS or y > H: continue
            mos.paste(SMALL[COLS[c][k]], (int(x), int(y)))
    # renk: gerilimle doygunluk ve kırmızı ton
    sat = {1: 0.25, 2: 0.25 + 0.5 * (te - 0.3) / 0.45, 3: 0.85, 4: 0.3 + 0.7 * ap(t, SG, SGD)}[a]
    bri = {1: 0.5, 2: 0.55, 3: 0.62, 4: 0.36 + 0.5 * ap(t, SG, SGD)}[a]
    mos = ImageEnhance.Brightness(ImageEnhance.Color(mos).enhance(sat)).enhance(bri)
    if a == 3:
        lb = max([b for b in BEATS if b <= t] or [0]); pulse = 0.22 * (1 - ap(t, lb, 0.25))
        mos = Image.blend(mos, Image.new('RGB', (W, H), (120, 0, 6)), 0.12 + pulse)
    if a == 4 and t < SG:
        mos = Image.blend(mos, Image.new('RGB', (W, H), (40, 28, 10)), 0.18)
    if qa or (END_TXT[0] <= t < END_TXT[1] + 0.4):
        dim = (qa[2] * 0.6) if qa else 0.55 * ap(t, END_TXT[0], 0.5) * (1 - ap(t, END_TXT[1], 0.4))
        mos = Image.blend(mos, Image.new('RGB', (W, H), (0, 0, 0)), dim)
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    # vuruşta parlayan karo (yükseliş)
    if a == 2:
        for j, b in enumerate(BEATS):
            if b <= t < b + 0.16 and act(b) == 2:
                c, k = pick_slot(b, 900 + j); x, y, s = slot_rect(t, c, k)
                d.rectangle([x - 3, y - 3, x + s + 3, y + s + 3], outline=WH + (int(255 * (1 - ap(t, b, 0.16))),), width=5)
    # ekonomi çizgisi
    if A2 + 1 <= t < S0 + 0.5:
        p = ap(t, A2 + 1, S0 - A2 - 1); nshow = max(2, int(len(ECO) * p)); al = int(255 * (1 - ap(t, S0 - 0.5, 0.5)) * (0.55 if qa else 1))
        pts = ECO[:nshow]
        for gy in range(360, 1600, 160): d.line([(60, gy), (1020, gy)], fill=(255, 255, 255, int(al * 0.08)), width=1)
        d.line(pts, fill=RED + (int(al * 0.35),), width=16); d.line(pts, fill=RED + (al,), width=6)
        hx, hy = pts[-1]; d.polygon([(hx, hy - 26), (hx - 18, hy + 6), (hx + 18, hy + 6)], fill=RED + (al,))
    # doruk: vuruşta büyüyen karolar
    for (b, c, k) in pop_now:
        e = np.sin(np.pi * ap(t, b, 0.38)); x, y, s = slot_rect(t, c, k); ss = s * (1 + 1.5 * e)
        im = SMALL[COLS[c][k]] if e < 0.3 else POOL[COLS[c][k]]
        px, py = int(x + s / 2 - ss / 2), int(y + s / 2 - ss / 2)
        ov.paste(im.resize((int(ss), int(ss)), Image.BILINEAR).convert('RGBA'), (px, py))
        d.rectangle([px, py, px + ss, py + ss], outline=RED + (255,), width=5)
    im = Image.alpha_composite(mos.convert('RGBA'), ov); ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    # öne çıkanlar
    for (x, y, s), src, e, q in active:
        si = int(max(10, s)); img = src.resize((si, si), Image.BILINEAR)
        if q is None and a != 3: img = ImageEnhance.Color(img).enhance(0.35 + 0.65 * e)
        ov.paste(img.convert('RGBA'), (int(x), int(y)))
        bw = int(3 + 4 * e); d.rectangle([x - bw, y - bw, x + si + bw - 1, y + si + bw - 1], outline=(RED if q else WH) + (255,), width=bw)
        if q is not None and e > 0.95:
            lab = q['lab']; f_ = M('Bold', 28); tw = TL(lab, f_)
            d.rectangle([x, y - 54, x + tw + 32, y - 8], fill=RED + (255,)); d.text((x + 16, y - 31), lab, font=f_, fill=WH + (255,), anchor='lm')
    if qa and qa[2] > 0.9:
        i, q, e = qa; caption(d, q, t - q['t'], y0=820 + q['size'] / 2 + 40)
    # bitiş metni
    if END_TXT[0] <= t < END_TXT[1]:
        aa = ease(ap(t, END_TXT[0], 0.5)) * (1 - ap(t, END_TXT[1] - 0.5, 0.5))
        d.text((W / 2, 800), 'Her karenin arkasında', font=M('Black', 70), fill=WH + (int(255 * aa),), anchor='mm')
        d.text((W / 2, 892), 'bir hayat var.', font=M('Black', 70), fill=RED + (int(255 * aa),), anchor='mm')
    # üst bant
    d.rectangle([0, 0, W, 150], fill=(0, 0, 0, 170))
    d.rectangle([40, 52, 60, 72], fill=RED + (255,))
    d.text((74, 62), 'NABIZ', font=M('Black', 54), fill=WH + (255,), anchor='lm')
    d.text((40, 118), 'Mağduriyetlerin kalp atışı', font=M('Medium', 30), fill=(205, 205, 210, 255), anchor='lm')
    # EKG bandı + nabız göstergesi
    surge = ap(t, SG, SGD)
    d.rectangle([0, 1640, W, 1880], fill=(0, 0, 0, int(200 * (1 - 0.6 * surge))))
    hrc = RED if a == 3 else GRN
    lb = max([b for b in BEATS if b <= t] or [0]); blink = 1 - ap(t, lb, 0.25)
    d.text((W - 40, 62), f'{int(round(bpm(t)))}', font=CP(70), fill=hrc + (255,), anchor='rm')
    d.text((W - 196, 62), 'HR', font=CP(30), fill=hrc + (200,), anchor='rm')
    d.ellipse([W - 268, 50, W - 244, 74], fill=hrc + (int(90 + 165 * blink),))
    if a == 3 and int(t * 2.5) % 2 == 0:
        d.text((W - 40, 1680), '▲ ALARM', font=CP(30), fill=RED + (255,), anchor='rm')
    draw_ecg(d, t)
    im = Image.alpha_composite(im, ov).convert('RGB')
    if a == 3:   # sarsıntı
        lb = max([b for b in BEATS if b <= t] or [0]); sh = int(10 * (1 - ap(t, lb, 0.15)))
        if sh: im = im.transform(im.size, Image.AFFINE, (1, 0, (sh if int(lb * 10) % 2 else -sh), 0, 1, sh // 2), fillcolor=BG)
    if t >= DUR - 0.45: im = Image.blend(im, Image.new('RGB', im.size, WH), 0.85 * (1 - ap(t, DUR - 0.45, 0.3)))
    if t >= DUR - 0.15: im = Image.new('RGB', im.size, (0, 0, 0))
    if S0 - 0.3 < t < S1: im = Image.blend(im, Image.new('RGB', im.size, (0, 0, 0)), ap(t, S0 - 0.3, 0.3))
    if S1 <= t < S1 + 0.8: im = Image.blend(Image.new('RGB', im.size, (0, 0, 0)), im, ap(t, S1, 0.8))
    return im

# ---------- ses ----------
SR = 48000
def tone(f, d, g, dec=8.0):
    tt = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * tt) * np.exp(-tt * dec) * g
def put(y, s, t):
    i = int(t * SR); j = min(len(y), i + len(s))
    if i < len(y): y[i:j] += s[:j - i]
def music():
    n = int(DUR * SR); y = np.zeros(n, np.float32); tt = np.arange(n) / SR; r = np.random.default_rng(3)
    te = np.array([tension(x) for x in np.arange(0, DUR, 0.01)]); TE = np.interp(tt, np.arange(0, DUR, 0.01), te)
    gate = np.ones(n); gate[int(S0 * SR):int(S1 * SR)] = 0
    # drone
    dr = (np.sin(2 * np.pi * 55 * tt) + 0.6 * np.sin(2 * np.pi * 82.4 * tt) + 0.35 * np.sin(2 * np.pi * 110.3 * tt + np.sin(tt * 0.7)))
    dr += 0.25 * np.sin(2 * np.pi * 116.5 * tt) * (TE > 0.9)
    y += dr * (0.03 + 0.11 * TE) * (tt < SG) * gate
    # yükselen gürültü (riser)
    nz = np.convolve(r.normal(0, 1, n), np.ones(12) / 12, 'same')
    rise = np.clip((tt - (S0 - 12)) / 12, 0, 1) ** 2 * (tt < S0) + np.clip((tt - SG) / SGD, 0, 1) ** 2 * (tt < DUR - 0.4)
    y += nz * rise * 0.09
    for b in BEATS:
        a = act(b)
        if a == 0: continue
        g = {1: 0.25, 2: 0.5, 3: 0.8, 4: 0.3}[a] + 0.7 * ap(b, SG, SGD)
        lub = tone(58, 0.16, g, 22) + tone(44, 0.16, g * 0.6, 18)
        put(y, lub, b); put(y, tone(64, 0.14, g * 0.55, 26), b + 0.17)
        if a in (1, 2, 4): put(y, tone(1000, 0.085, 0.11 if a != 4 else 0.06, 30), b)   # monitör bip
    for k in np.arange(A3 + 0.3, S0 - 0.2, 1.2):   # alarm
        for j in range(3): put(y, tone(880, 0.09, 0.1, 6), k + j * 0.16)
    for t0, fs in [(S1 + 0.2, (130.8, 155.6, 196.0)), (S1 + 3.6, (103.8, 130.8, 155.6)), (S1 + 7.0, (155.6, 196.0, 233.1)), (SG, (116.5, 146.8, 174.6))]:
        for fq in fs: put(y, tone(fq, 3.8, 0.07, 0.9) + tone(fq * 2, 3.8, 0.025, 1.4), t0)
    put(y, (tone(48, 1.6, 1.0, 3.5) + np.convolve(r.normal(0, 1, int(1.6 * SR)), np.ones(4) / 4, 'same') * np.exp(-np.arange(int(1.6 * SR)) / SR * 9) * 0.6) * 0.9, DUR - 0.45)
    return y * gate
def wav_write(p, y):
    with wave.open(p, 'w') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
def wav_read(p):
    with wave.open(p) as w: return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768

def build_audio():
    n = int(DUR * SR); sp = np.zeros(n, np.float32)
    for i, q in enumerate(Q):
        p = f'{SC}/q{i}.wav'
        parts = ''.join(f'[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b - a - 0.04:.3f}:d=0.04[a{j}];' for j, (a, b) in enumerate(q['cl']))
        fc = parts + ''.join(f'[a{j}]' for j in range(len(q['cl']))) + f'concat=n={len(q["cl"])}:v=0:a=1,aresample={SR},highpass=f=80,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-15:TP=-2[o]'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', q['src'], '-filter_complex', fc, '-map', '[o]', '-ac', '1', '-ar', str(SR), p], check=True)
        put(sp, wav_read(p), q['t'])
    mu = music()
    env = np.convolve(np.abs(sp) > 0.01, np.ones(int(0.25 * SR)) / (0.25 * SR), 'same')
    duck = 1 - 0.55 * np.clip(env * 3, 0, 1)
    mix = sp + mu * duck
    wav_write(f'{SC}/mix.wav', mix * 0.8)

if __name__ == '__main__':
    extract_quotes()
    prev = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]
    if prev:
        for p in prev: frame(p).save(f'{SC}/pv_{p:05.1f}.jpg', quality=85)
        sys.exit()
    build_audio()
    VO = f'{SC}/v.mp4'
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                            '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', VO], stdin=subprocess.PIPE)
    for f in range(NF):
        enc.stdin.write(frame(f / FPS).tobytes())
        if f % 300 == 0: print(f'{f}/{NF}', flush=True)
    enc.stdin.close(); enc.wait()
    import json as _j
    st = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{SC}/mix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = _j.loads(st[st.rfind('{'):st.rfind('}') + 1])
    LN = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VO, '-i', f'{SC}/mix.wav', '-filter_complex', f'[1:a]alimiter=limit=0.6:level=false,{LN},aresample=48000[a]',
                    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', OUT], check=True)
    print('ok', OUT)
