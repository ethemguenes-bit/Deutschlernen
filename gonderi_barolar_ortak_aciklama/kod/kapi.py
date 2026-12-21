"""Barolar – 'Kapı' tarzı: seslendirmesiz, duygusal kinetik yazı + sentez ses."""
import sys, os, math, subprocess, random
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from common import *

B = os.path.dirname(os.path.abspath(__file__))
OUTF = sys.argv[1]
VER = os.environ.get('VER', 'uzun')
WPS = {
 'kisa': [(0, 0), (3.5, 4.2), (8.0, 11.5), (13.2, 21.0), (16.2, 27.5), (20.6, 34.0), (20.6001, 38.5), (23.8, 43.0)],
 'uzun': [(0, 0), (43.0, 43.0)],
 'vo_u': [(0, 0), (3.5, 2.1), (5.3, 4.2), (5.45, 4.7), (7.5, 8.6), (10.6, 8.9), (11.4, 9.8), (12.4, 11.5), (12.6, 11.8),
          (14.8, 12.15), (17.1, 13.0), (18.5, 14.6), (20.5, 14.95), (21.8, 15.8), (23.6, 17.4), (25.0, 17.75), (27.0, 18.6),
          (27.9, 21.0), (28.1, 21.3), (29.8, 22.0), (31.4, 23.0), (32.85, 24.6), (33.75, 25.6), (34.9, 27.5), (35.0, 27.7),
          (35.6, 29.2), (37.75, 30.6), (38.5, 31.2), (40.1, 34.0), (40.3, 34.2), (41.2, 34.7), (42.3, 35.6), (43.9, 38.5),
          (44.0, 38.9), (44.9, 39.6), (46.3, 40.6), (49.0, 43.0)],
 'vo_k': [(0, 0), (2.9, 2.1), (4.4, 4.2), (4.5, 4.3), (6.8, 4.7), (8.3, 8.6), (8.9, 8.9), (9.6, 9.8), (10.0, 11.5),
          (10.0001, 21.0), (10.1, 21.3), (11.4, 22.0), (12.9, 23.0), (14.45, 24.6), (15.0, 25.6), (15.4, 27.5),
          (16.3, 29.2), (18.3, 30.6), (19.1, 31.2), (20.7, 34.0), (20.7001, 38.5), (21.0, 38.9), (21.9, 39.6),
          (22.9, 40.6), (25.0, 43.0)]}
WP = WPS[VER]
VOF = {'vo_u': 'src/kvo_u.mp3', 'vo_k': 'src/kvo_k.mp3'}.get(VER)
_S = [a for a, b in WP]; _L = [b for a, b in WP]
def warp(ts): return float(np.interp(ts, _S, _L))
def M(tl):  # uzun zaman -> çıktı zamanı
    return float(np.interp(tl, _L, _S))
W, H, FPS = 1080, 1920, 30
DUR = 43.0
DOUT = WP[-1][0]
N = int(DOUT * FPS)
SC = '/tmp/claude-0/s/176994638755/scratchpad'
WARM = (236, 196, 140); REDK = (232, 72, 58); GREY = (165, 170, 180)

def ease(x): x = max(0., min(1., x)); return 1 - (1 - x) ** 3
def ap(t, t0, d=0.6): return ease((t - t0) / d)

BG = {}
for i in (1, 2, 3):
    im = Image.open(f'{B}/src/bg{i}.png').convert('RGB')
    BG[i] = im.resize((int(W * 1.2), int(H * 1.2)), Image.LANCZOS)
BLACK = Image.new('RGB', (W, H), (4, 5, 8))
_r = random.Random(1)
GRAIN = [Image.effect_noise((W // 2, H // 2), 22).resize((W, H)).convert('RGB') for _ in range(6)]
V = Image.new('L', (W, H), 0); ImageDraw.Draw(V).ellipse([-300, -100, W + 300, H + 100], fill=255)
V = V.filter(ImageFilter.GaussianBlur(220))

def bg(i, t, t0, t1, dark=0.45, z0=1.0, z1=1.12, fy=0.5):
    p = (t - t0) / (t1 - t0); z = z0 + (z1 - z0) * p
    src = BG[i]; cw, ch = int(W * 1.2 / z), int(H * 1.2 / z)
    x0 = (src.width - cw) // 2; y0 = int((src.height - ch) * fy)
    im = src.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.BILINEAR)
    return Image.composite(Image.blend(im, BLACK, dark), BLACK, V)

def black(t):
    g = GRAIN[int(t * 12) % 6]
    return Image.blend(BLACK, g, 0.05)

def txt(im, xy, s, f, fill, a=1.0, anchor='mm', rise=24):
    if a <= 0: return
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    x, y = xy; y += (1 - a) * rise
    d.text((x + 2, y + 3), s, font=f, fill=(0, 0, 0, int(170 * a)), anchor=anchor)
    d.text((x, y), s, font=f, fill=fill + (int(255 * a),), anchor=anchor)
    im.alpha_composite(lay)

def words_in(im, y, s, f, fill, t, t0, per=0.16, anchor_x=W / 2):
    """kelime kelime belirme, ortalı satır"""
    d = ImageDraw.Draw(im); ws = s.split(); sp = tw(d, ' ', f)
    widths = [tw(d, w_, f) for w_ in ws]; x = anchor_x - (sum(widths) + sp * (len(ws) - 1)) / 2
    for k, (w_, ww) in enumerate(zip(ws, widths)):
        txt(im, (x, y), w_, f, fill, ap(t, t0 + k * per, 0.45), anchor='lm', rise=14)
        x += ww + sp

# "60" harf maskesi, içi baro adlarıyla dolu
def make_sixty():
    S = Image.new('L', (W, 900), 0); d = ImageDraw.Draw(S)
    d.text((W / 2, 450), '60', font=F('k', 740), fill=255, anchor='mm')
    T = Image.new('RGBA', (W, 900), (0, 0, 0, 0)); dt = ImageDraw.Draw(T)
    f = F('b', 24); y = 0; k = 0
    while y < 900:
        sh = (k * 7) % 60
        line = ' · '.join((BAROLAR[sh:] + BAROLAR[:sh]) * 2).upper()
        dt.text((-((k * 53) % 120), y), line, font=f, fill=WARM + (255,)); y += 30; k += 1
    out = Image.new('RGBA', (W, 900), (0, 0, 0, 0))
    out.paste(T, (0, 0), S)
    ghost = Image.new('RGBA', (W, 900), (0, 0, 0, 0)); ghost.putalpha(S.point(lambda v: v // 7))
    g2 = Image.new('RGBA', (W, 900), WARM + (0,)); g2.putalpha(S.point(lambda v: v // 9))
    base = Image.new('RGBA', (W, 900), (0, 0, 0, 0)); base.alpha_composite(g2); base.alpha_composite(out)
    return base
SIXTY = make_sixty()

def band(im):
    d = ImageDraw.Draw(im)
    d.rectangle([60, 168, 68, 200], fill=BRICK2)
    txt(im, (84, 184), 'BAROLARDAN ORTAK AÇIKLAMA', F('b', 30), GOLD, anchor='lm', rise=0)

SERIF_B = lambda s: SF('b', s); SERIF_I = lambda s: SF('i', s); SERIF_BI = lambda s: SF('bi', s)

def frame(t):
    if t < 4.2:                                           # 1 – kapı / hook
        im = bg(2, t, 0, 4.2, 0.30, 1.0, 1.06).convert('RGBA')
        txt(im, (W / 2, 520), 'İki kez', SERIF_B(120), WHITE)
        txt(im, (W / 2, 650), '“hakkı ihlal edildi”', SERIF_I(92), WARM)
        txt(im, (W / 2, 770), 'denildi.', SERIF_B(120), WHITE)
        txt(im, (W / 2, 1330), 'Kapı yine açılmadı.', F('k', 84), REDK, ap(t, 2.1, 0.35))
    elif t < 11.5:                                        # 2 – gün sayacı
        im = black(t).convert('RGBA')
        txt(im, (W / 2, 520), 'Tayfun Kahraman', F('s', 50), GOLD, ap(t, 4.3))
        txt(im, (W / 2, 585), 'Gezi davası', F('r', 36), GREY, ap(t, 4.5))
        p = ease((t - 4.7) / 3.9) if t > 4.7 else 0
        n = int(round(1600 * p)); s = f'{n:,}'.replace(',', '.') + ('+' if p >= 1 else '')
        txt(im, (W / 2, 880), s, F('k', 240), WHITE, ap(t, 4.6, .3))
        txt(im, (W / 2, 1050), 'GÜN', F('k', 90), WHITE, ap(t, 4.6, .3))
        txt(im, (W / 2, 1220), 'özgürlüğünden yoksun.', SERIF_I(66), WARM, ap(t, 8.9))
        txt(im, (W / 2, 1310), 'Açıklamaya göre 4,5 yıldır.', F('r', 34), GREY, ap(t, 9.8))
    elif t < 21.0:                                        # 3 – zaman çizelgesi
        im = black(t).convert('RGBA')
        E = [(11.8, '31 Temmuz 2025', 'Anayasa Mahkemesi: “Hak ihlali.”', 'Kapı açılmadı.'),
             (14.6, '2 Nisan 2026', 'Anayasa Mahkemesi: “Hak ihlali.”', 'Kapı yine açılmadı.'),
             (17.4, '18 Aralık 2026', 'Yerel mahkeme kararları tanımadı.', 'Kapı yine açılmadı.')]
        y = 470
        for t0, a1, b1, c1 in E:
            txt(im, (W / 2, y), a1, F('x', 62), WHITE, ap(t, t0, .4))
            txt(im, (W / 2, y + 84), b1, SERIF_I(50), WARM, ap(t, t0 + 0.35, .4))
            txt(im, (W / 2, y + 160), c1, F('k', 54), REDK, ap(t, t0 + 1.2, .25), rise=8)
            y += 330
        txt(im, (W / 2, 1500), 'Barolara göre süreç', F('r', 32), GREY, ap(t, 11.8))
    elif t < 27.5:                                        # 4 – Anayasa
        im = bg(3, t, 21, 27.5, 0.62).convert('RGBA')
        if t < 24.6:
            txt(im, (W / 2, 560), 'Anayasa, madde 153:', F('s', 46), GOLD, ap(t, 21.3))
            words_in(im, 720, 'Anayasa Mahkemesi kararları', SERIF_B(64), WHITE, t, 22.0)
            words_in(im, 830, 'herkesi bağlar.', SERIF_BI(96), WARM, t, 23.0, per=0.3)
        else:
            sc = 1.25 - 0.25 * ease((t - 24.6) / 0.25)
            txt(im, (W / 2, 900), 'HERKESİ.', F('k', int(190 * sc)), WHITE, 1, rise=0)
            txt(im, (W / 2, 1080), 'Mahkemeleri de.', SERIF_I(64), WARM, ap(t, 25.6))
    elif t < 34.0:                                        # 5 – 60
        im = black(t).convert('RGBA')
        a = ap(t, 27.7, 1.2)
        s6 = SIXTY.copy(); s6.putalpha(s6.getchannel('A').point(lambda v: int(v * a)))
        dy = int(20 * (t - 27.5))
        im.alpha_composite(s6, (0, 290 - dy // 6))
        txt(im, (W / 2, 1230), 'baro aynı cümleyi kurdu:', F('s', 54), WHITE, ap(t, 29.2))
        words_in(im, 1360, '“Kararlar derhal', SERIF_BI(80), WARM, t, 30.6, per=0.25)
        words_in(im, 1460, 'uygulanmalıdır.”', SERIF_BI(80), WARM, t, 31.2, per=0.25)
    elif t < 38.5:                                        # 6 – inanç
        im = bg(1, t, 34, 38.5, 0.55, 1.05, 1.14, 0.6).convert('RGBA')
        txt(im, (W / 2, 520), 'Barolara göre', F('s', 44), GOLD, ap(t, 34.2))
        words_in(im, 660, 'adalete olan inanç', SERIF_B(84), WHITE, t, 34.7, per=0.2)
        words_in(im, 770, 'derinden sarsılıyor.', SERIF_BI(84), WARM, t, 35.6, per=0.3)
    else:                                                 # 7 – kapı hâlâ kapalı
        im = bg(2, t, 38.5, DUR, 0.35, 1.10, 1.35, 0.62).convert('RGBA')
        txt(im, (W / 2, 600), 'Kapı', SERIF_B(150), WHITE, ap(t, 38.9, .8))
        txt(im, (W / 2, 760), 'hâlâ kapalı.', SERIF_BI(130), WARM, ap(t, 39.6, .8))
        txt(im, (W / 2, 1560), 'Kaynak: 60 baronun ortak açıklaması', F('r', 32), GREY, ap(t, 40.6))
    band(im)
    d = ImageDraw.Draw(im); d.rectangle([0, H - 6, int(W * t / DUR), H], fill=BRICK2 + (255,))
    im = im.convert('RGB')
    for a, b_ in [(4.2, 0.25), (11.5, 0.25), (21.0, 0.25), (27.5, 0.25), (34.0, 0.25), (38.5, 0.35)]:
        if a - b_ < t < a: im = Image.blend(im, BLACK, (t - (a - b_)) / b_)
        if a <= t < a + b_: im = Image.blend(im, BLACK, 1 - (t - a) / b_)
    if t > DUR - 0.8: im = Image.blend(im, BLACK, (t - (DUR - 0.8)) / 0.8)
    return im

if os.environ.get('PREVIEW'):
    os.makedirs(f'{B}/prev', exist_ok=True)
    for s in os.environ['PREVIEW'].split(','):
        frame(warp(float(s))).save(f'{B}/prev/kapi_{VER}_{s}.jpg', quality=85)
    sys.exit()

# ---------------- ses (sentez) ----------------
SR = 48000; n = int(DOUT * SR); tt = np.arange(n) / SR
L = np.zeros(n); R = np.zeros(n)
def env(a, d, s=None):
    return np.clip(np.minimum((tt - a) / 0.01, 1), 0, 1) * np.exp(-np.clip(tt - a, 0, None) / d) * (tt >= a)
def add(sig, g=1.0, pan=0.0):
    global L, R
    L += sig * g * (1 - max(0, pan)); R += sig * g * (1 + min(0, pan))
# drone: A minör, yavaş nefes
dr = np.zeros(n)
for f0, g in [(55, .5), (82.41, .35), (110, .3), (130.81, .18), (164.81, .12)]:
    dr += g * np.sin(2 * np.pi * f0 * tt + np.sin(2 * np.pi * 0.07 * tt) * 0.6) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.11 * tt + f0))
lvl = np.interp(tt, [M(x) + i * 1e-4 for i, x in enumerate([0, 3, 11.5, 21, 27.5, 30, 34, 38.2, 38.5, 39.5, DUR - 1, DUR])],
                    [0.5, .7, .6, .75, .8, 1.0, .8, .7, 0.0, .45, .45, 0])
add(dr * lvl * 0.10, 1, 0)
# tik-tak
def tick(a, g=1.0, hi=True):
    a = M(a)
    m = (tt >= a) & (tt < a + 0.05); x = tt[m] - a
    s = np.zeros(n); s[m] = (np.sin(2 * np.pi * (2400 if hi else 1700) * x) * np.exp(-x / 0.006) + np.random.randn(m.sum()) * np.exp(-x / 0.002) * 0.4)
    add(s * g * 0.35, 1, 0.3 if hi else -0.3)
k = 0
for a in np.arange(0.0, 4.2, 1.0): tick(a, .9, k % 2 == 0); k += 1
a = 4.7; it = 0.45
while a < 8.6:
    tick(a, 1.0, k % 2 == 0); k += 1; a += it; it = max(0.07, it * 0.86)
# kalp atışı
def thump(a, g):
    a = M(a)
    m = (tt >= a) & (tt < a + 0.4); x = tt[m] - a; s = np.zeros(n)
    s[m] = np.sin(2 * np.pi * (48 + 20 * np.exp(-x / 0.03)) * x) * np.exp(-x / 0.09); add(s * g, 1, 0)
for a in np.arange(11.6, 24.5, 1.05): thump(a, .55); thump(a + (.5 if VER == 'kisa' else .26), .38)
for a in np.arange(38.9, DUR - 1.2, 1.4): thump(a, .30); thump(a + .26, .2)
# çan / piyano benzeri nota (kapanış)
def bell(a, f0, g):
    a = M(a)
    s = sum(np.sin(2 * np.pi * f0 * h * tt) * (0.6 / h) for h in (1, 2, 3, 4.2)) * env(a, 1.6); add(s * g, 1, 0)
bell(27.7, 220, .10); bell(30.6, 261.6, .08); bell(31.2, 329.6, .07); bell(38.9, 220, .12); bell(39.6, 164.8, .10)
mix = np.stack([L, R], 1); mix /= max(1e-6, np.abs(mix).max()) / 0.8
if VOF: mix *= 0.35
import soundfile as sf
sf.write(f'{B}/kapi_bed_{VER}.wav', mix.astype(np.float32), SR)

tmp = f'{B}/tmp_kapi_{VER}.mp4'
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for i in range(N): p.stdin.write(frame(warp(i / FPS)).tobytes())
p.stdin.close(); p.wait()
BOOMS = [2.1, 13.0, 15.8, 18.6, 24.6]
inp = ['-i', tmp, '-i', f'{B}/kapi_bed_{VER}.wav']; fl = ['[1:a]aresample=48000[bed]']; lab = ['[bed]']
for i, c in enumerate(BOOMS):
    inp += ['-i', f'{SC}/yk/boom.wav']
    fl.append(f'[{i + 2}:a]aresample=48000,lowpass=f=900,volume={(-2 if c == 24.6 else -6) - (6 if VOF else 0)}dB,adelay={int(M(c) * 1000)}:all=1[b{i}]'); lab.append(f'[b{i}]')
if VOF:
    inp += ['-i', f'{B}/{VOF}']; k = len(BOOMS) + 2
    fl.append(f'[{k}:a]aresample=48000,highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-16:TP=-2,aformat=channel_layouts=stereo[vo]'); lab.append('[vo]')
fl.append(f'anullsrc=r=48000:cl=stereo,atrim=0:{DOUT}[base]')
fl.append(f'[base]{"".join(lab)}amix=inputs={len(lab) + 1}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5[a]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', ';'.join(fl), '-map', '0:v', '-map', '[a]',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', OUTF], check=True)
os.remove(tmp); print('ok', OUTF)
