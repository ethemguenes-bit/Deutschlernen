"""Lokman Hekim Cinan – 'Nöbet' anma videosu, seslendirmeye eşli."""
import sys, os, subprocess
import numpy as np
sys.path.insert(0, '/tmp/claude-0/s/176994638755/scratchpad/baro')
from common import F, SF, tw
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageEnhance
B = os.path.dirname(os.path.abspath(__file__)); SC = '/tmp/claude-0/s/176994638755/scratchpad'
OUTF = sys.argv[1] if len(sys.argv) > 1 else f'{B}/nobet.mp4'
W, H, FPS = 1080, 1920, 30
OFF = 0.8                      # seslendirmenin başındaki sessizlikten kırpılan
VEND = 53.4                    # VO zamanı cinsinden bitiş
DOUT = VEND - OFF; N = int(DOUT * FPS)
WHITE = (245, 245, 245); WARM = (236, 196, 140); GREY = (165, 170, 180); RED = (214, 52, 44); GREEN = (90, 230, 140)

def ease(x): x = max(0., min(1., x)); return 1 - (1 - x) ** 3
def ap(t, t0, d=0.5): return ease((t - t0) / d)

def load(n):
    im = Image.open(f'{B}/b_{n}.png').convert('RGB')
    return im.resize((int(W * 1.2), int(H * 1.2)), Image.LANCZOS)
BG = {k: load(k) for k in ('sapka', 'hastane', 'cezaevi', 'kapi', 'karanfil')}
BLACK = Image.new('RGB', (W, H), (4, 4, 6))
GRAIN = [Image.effect_noise((W // 2, H // 2), 22).resize((W, H)).convert('RGB') for _ in range(6)]
V = Image.new('L', (W, H), 0); ImageDraw.Draw(V).ellipse([-300, -100, W + 300, H + 100], fill=255)
V = V.filter(ImageFilter.GaussianBlur(220))

def bg(k, t, t0, t1, dark=0.45, z0=1.0, z1=1.12, fy=0.5, gray=0.0):
    p = (t - t0) / (t1 - t0); z = z0 + (z1 - z0) * p
    src = BG[k]; cw, ch = int(W * 1.2 / z), int(H * 1.2 / z)
    x0 = (src.width - cw) // 2; y0 = int((src.height - ch) * fy)
    im = src.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.BILINEAR)
    if gray: im = Image.blend(im, ImageOps.grayscale(im).convert('RGB'), gray)
    return Image.composite(Image.blend(im, BLACK, dark), BLACK, V)

def black(t): return Image.blend(BLACK, GRAIN[int(t * 12) % 6], 0.05)

# fotoğraf: siyah-beyaz, yumuşak kenar
P = ImageOps.grayscale(Image.open(f'{B}/foto.jpg').convert('RGB'))
P = ImageEnhance.Contrast(P).enhance(1.08).convert('RGB')
PW = 900; PH = int(P.height * PW / P.width); P = P.resize((PW, PH), Image.LANCZOS)
PM = Image.new('L', (PW, PH), 0); ImageDraw.Draw(PM).rounded_rectangle([80, 60, PW - 80, PH - 40], 70, fill=255)
PM = PM.filter(ImageFilter.GaussianBlur(55))
_g = np.clip((np.arange(PH) - PH * 0.62) / (PH * 0.33), 0, 1)        # alt kısım kararır
PM = Image.fromarray((np.array(PM) * (1 - _g)[:, None]).astype(np.uint8))

def photo(im, t, t0, y=400, a0=0.0, z=1.0):
    a = a0 + (1 - a0) * ap(t, t0, 1.2)
    s = 1.0 + 0.05 * z * max(0, t - t0) / 6
    p = P.resize((int(PW * s), int(PH * s)), Image.BILINEAR); m = PM.resize(p.size, Image.BILINEAR)
    m = m.point(lambda v: int(v * a))
    im.paste(p, ((W - p.width) // 2, y - (p.height - PH) // 3), m)

def txt(im, xy, s, f, fill, a=1.0, anchor='mm', rise=22):
    if a <= 0: return
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    x, y = xy; y += (1 - a) * rise
    d.text((x + 2, y + 3), s, font=f, fill=(0, 0, 0, int(190 * a)), anchor=anchor)
    d.text((x, y), s, font=f, fill=fill + (int(255 * a),), anchor=anchor)
    im.alpha_composite(lay)

def words_in(im, y, s, f, fill, t, t0, per=0.16):
    d = ImageDraw.Draw(im); ws = s.split(); sp = tw(d, ' ', f)
    wd = [tw(d, w_, f) for w_ in ws]; x = W / 2 - (sum(wd) + sp * (len(ws) - 1)) / 2
    for k, (w_, ww) in enumerate(zip(ws, wd)):
        txt(im, (x, y), w_, f, fill, ap(t, t0 + k * per, 0.4), anchor='lm', rise=12); x += ww + sp

SB = lambda s: SF('b', s); SI = lambda s: SF('i', s); SBI = lambda s: SF('bi', s)

def band(im):
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    d.rectangle([0, 0, W, 205], fill=(0, 0, 0, 110))
    d.polygon([(W - 120, 0), (W - 78, 0), (W, 78), (W, 120)], fill=(0, 0, 0, 255))   # yas kurdelesi
    im.alpha_composite(lay)
    d = ImageDraw.Draw(im)
    d.rectangle([60, 120, 67, 186], fill=RED)
    txt(im, (84, 135), 'Lokman Hekim Cinan', SB(46), WHITE, anchor='lm', rise=0)
    txt(im, (86, 178), 'KHK’lı polis · 58 yaşında · üç çocuk babası', F('m', 28), WARM, anchor='lm', rise=0)

def ecg(im, t):
    """kalp monitörü çizgisi; 18.2'de düzleşir"""
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    y0 = 1380; pts = []
    head = (t - 15.9) * 520
    for x in range(0, W, 3):
        tx = (t - (head - x) / 520) if x <= head else None
        if tx is None: break
        y = y0
        if tx < 18.2:
            ph = (tx - 15.9) % 0.95
            if 0.30 < ph < 0.34: y = y0 - 130 * (ph - 0.30) / 0.04
            elif 0.34 <= ph < 0.38: y = y0 - 130 + 190 * (ph - 0.34) / 0.04
            elif 0.38 <= ph < 0.41: y = y0 + 60 - 60 * (ph - 0.38) / 0.03
            elif 0.55 < ph < 0.70: y = y0 - 22 * np.sin(np.pi * (ph - 0.55) / 0.15)
        pts.append((x, y))
    if len(pts) > 1:
        col = GREEN if t < 18.2 else (230, 80, 70)
        d.line(pts, fill=col + (90,), width=12); d.line(pts, fill=col + (255,), width=4)
    im.alpha_composite(lay.filter(ImageFilter.GaussianBlur(1)))

def frame(v):          # v = seslendirme zamanı
    if v < 3.4:                                                   # 1 – hook
        im = black(v).convert('RGBA'); photo(im, v, 0, 430, 0.55)
        txt(im, (W / 2, 290), 'CEZAEVİNDE', F('k', 92), WHITE, 1, rise=0)
        txt(im, (W / 2, 385), 'BİR ÖLÜM DAHA', F('k', 92), RED, 1, rise=0)
        words_in(im, 1560, 'Elli sekiz yaşındaydı.', SB(78), WHITE, v, 1.85, 0.2)
    elif v < 9.6:                                                 # 2 – nöbet / kararname
        im = bg('sapka', v, 3.4, 9.6, 0.30, 1.0, 1.10, 0.62).convert('RGBA')
        if v < 6.55:
            txt(im, (W / 2, 560), 'Yıllarca', SB(64), WHITE, ap(v, 3.5))
            txt(im, (W / 2, 660), 'başkalarının huzuru için', SI(62), WARM, ap(v, 3.9))
            txt(im, (W / 2, 800), 'nöbet tuttu.', SB(120), WHITE, ap(v, 5.1, .5))
        else:
            txt(im, (W / 2, 560), 'Sonra', SB(64), WHITE, ap(v, 6.7))
            words_in(im, 680, 'bir kararnameyle', SBI(92), RED, v, 7.0, .25)
            txt(im, (W / 2, 820), 'mesleğinden edildi.', SB(78), WHITE, ap(v, 8.0))
    elif v < 15.95:                                               # 3 – cezaevi
        im = bg('cezaevi', v, 9.6, 15.95, 0.40, 1.0, 1.14, 0.45).convert('RGBA')
        txt(im, (W / 2, 560), '6 yıl 3 ay', F('k', 150), WHITE, ap(v, 9.75, .35))
        txt(im, (W / 2, 690), 'hapis cezası', SI(66), WARM, ap(v, 10.6))
        txt(im, (W / 2, 900), 'Bir yıldır', SB(64), WHITE, ap(v, 12.45))
        txt(im, (W / 2, 990), 'Ordu Cezaevi’nde', SB(80), WHITE, ap(v, 12.9))
        txt(im, (W / 2, 1200), 'Kalbi rahatsızdı.', SBI(84), RED, ap(v, 14.7, .4))
    elif v < 19.75:                                               # 4 – hastane / EKG
        dk = 0.40 + 0.35 * ap(v, 18.3, 1.2)
        im = bg('hastane', v, 15.95, 19.75, dk, 1.0, 1.10, 0.5, gray=ap(v, 18.3, 1.0)).convert('RGBA')
        txt(im, (W / 2, 520), 'Haberlere göre', F('s', 44), WARM, ap(v, 16.1))
        txt(im, (W / 2, 620), 'kaldırıldığı hastanede', SB(70), WHITE, ap(v, 16.5))
        words_in(im, 780, 'hayatını kaybetti.', SBI(104), WHITE, v, 17.8, .3)
        ecg(im, v)
    elif v < 23.3:                                                # 5 – isim
        im = black(v).convert('RGBA'); photo(im, v, 19.75, 360, 0.0)
        txt(im, (W / 2, 1470), 'Adı', SI(54), GREY, ap(v, 19.9))
        txt(im, (W / 2, 1565), 'Lokman Hekim Cinan’dı.', SB(84), WHITE, ap(v, 20.2, .7))
        txt(im, (W / 2, 1690), 'Üç çocuk babasıydı.', SBI(70), WARM, ap(v, 22.0))
    elif v < 28.1:                                                # 6 – kapı
        im = bg('kapi', v, 23.3, 28.1, 0.42, 1.0, 1.12, 0.55).convert('RGBA')
        txt(im, (W / 2, 470), 'Şimdi üç evlat,', SB(76), WHITE, ap(v, 23.5))
        txt(im, (W / 2, 580), 'babalarının kapıdan girmesini', SI(58), WARM, ap(v, 24.6))
        txt(im, (W / 2, 1380), 'artık hiç', SB(84), WHITE, ap(v, 26.1))
        txt(im, (W / 2, 1490), 'beklemeyecek.', SBI(104), WHITE, ap(v, 26.7, .6))
    elif v < 34.85:                                               # 7 – sitem
        im = black(v).convert('RGBA')
        txt(im, (W / 2, 560), 'Kürsülerde', SB(70), WHITE, ap(v, 28.35))
        txt(im, (W / 2, 660), 'adaletten söz edenler…', SBI(70), WARM, ap(v, 29.1))
        txt(im, (W / 2, 860), 'Kararı verenler,', SB(80), WHITE, ap(v, 30.95, .35))
        txt(im, (W / 2, 990), 'imzayı atanlar…', SB(80), WHITE, ap(v, 32.25, .35))
        sc = 1.2 - 0.2 * ease((v - 33.75) / 0.25) if v > 33.75 else 1.2
        txt(im, (W / 2, 1180), 've susanlar…', F('k', int(110 * sc)), RED, ap(v, 33.75, .2), rise=0)
    elif v < 39.0:                                                # 8 – kaç mezar
        im = bg('cezaevi', v, 34.85, 39.0, 0.72, 1.12, 1.2, 0.5, gray=1.0).convert('RGBA')
        txt(im, (W / 2, 640), 'Bir kararnameyle başlayan', SB(64), WHITE, ap(v, 35.0))
        txt(im, (W / 2, 735), 'bu hikâye', SB(64), WHITE, ap(v, 35.6))
        words_in(im, 900, 'daha kaç mezarla', SBI(100), RED, v, 36.6, .22)
        txt(im, (W / 2, 1020), 'bitecek?', SBI(100), WHITE, ap(v, 37.6))
    elif v < 41.2:                                                # 9 – babasız
        im = bg('sapka', v, 39.0, 41.2, 0.55, 1.15, 1.25, 0.65, gray=0.7).convert('RGBA')
        txt(im, (W / 2, 640), 'Daha kaç çocuk', SB(96), WHITE, ap(v, 39.15, .35))
        txt(im, (W / 2, 770), 'babasız kalacak?', SBI(96), WARM, ap(v, 39.9, .35))
    elif v < 44.1:                                                # 10 – anne kapıda
        im = bg('kapi', v, 41.2, 44.1, 0.50, 1.15, 1.25, 0.55).convert('RGBA')
        txt(im, (W / 2, 560), 'Daha kaç anne', SB(96), WHITE, ap(v, 41.3, .35))
        txt(im, (W / 2, 690), 'bir kapının önünde', SI(70), WARM, ap(v, 42.0))
        txt(im, (W / 2, 810), 'bekleyecek?', SBI(100), WHITE, ap(v, 42.7))
    elif v < 49.9:                                                # 11 – karanfil
        im = bg('karanfil', v, 44.1, 49.9, 0.25, 1.0, 1.12, 0.5).convert('RGBA')
        if v < 46.4:
            txt(im, (W / 2, 440), 'Bu hukuksuzluğa', SB(86), WHITE, ap(v, 44.25, .35))
            txt(im, (W / 2, 560), 'artık son verin.', F('k', 92), WHITE, ap(v, 45.1, .25), rise=0)
        else:
            txt(im, (W / 2, 440), 'Çünkü adalet geciktiğinde…', SBI(68), WARM, ap(v, 46.5))
            txt(im, (W / 2, 570), 'bazen hiç gelmiyor.', SB(84), WHITE, ap(v, 48.55, .6))
    else:                                                         # 12 – kapanış
        im = black(v).convert('RGBA'); photo(im, v, 49.9, 360, 0.0)
        txt(im, (W / 2, 1520), 'Daha kaç ölüm?', SBI(110), WHITE, ap(v, 50.3, .8))
    band(im)
    im = im.convert('RGB')
    for a, b_ in [(3.4, .2), (9.6, .2), (15.95, .2), (19.75, .35), (23.3, .25), (28.1, .3), (34.85, .2),
                  (39.0, .15), (41.2, .15), (44.1, .25), (49.9, .35)]:
        if a - b_ < v < a: im = Image.blend(im, BLACK, (v - (a - b_)) / b_)
        if a <= v < a + b_: im = Image.blend(im, BLACK, 1 - (v - a) / b_)
    if v > VEND - 0.7: im = Image.blend(im, BLACK, (v - (VEND - 0.7)) / 0.7)
    return im

if os.environ.get('PREVIEW'):
    os.makedirs(f'{B}/prev', exist_ok=True)
    for s in os.environ['PREVIEW'].split(','):
        frame(float(s) + OFF).save(f'{B}/prev/n_{s}.jpg', quality=85)
    sys.exit()

# ---------------- ses yatağı ----------------
SR = 48000; n = int(DOUT * SR); tt = np.arange(n) / SR + OFF      # tt: VO zamanı
L = np.zeros(n); R = np.zeros(n)
def add(sig, g=1.0, pan=0.0):
    global L, R
    L += sig * g * (1 - max(0, pan)); R += sig * g * (1 + min(0, pan))
dr = np.zeros(n)
for f0, g in [(36.71, .5), (73.42, .35), (87.31, .3), (110, .18), (146.8, .1)]:   # D minör
    dr += g * np.sin(2 * np.pi * f0 * tt + np.sin(2 * np.pi * 0.06 * tt) * 0.6) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.09 * tt + f0))
lvl = np.interp(tt, [0, 3, 15.9, 18.2, 19.4, 20.4, 28, 34.7, 44, 49.9, VEND - 1, VEND], [.6, .7, .8, .6, 0, .5, .8, .9, .7, .8, .6, 0])
add(dr * lvl * 0.10)
def blip(a, f, d, g, pan=0.0):
    m = (tt >= a) & (tt < a + d + 0.05); x = tt[m] - a; s = np.zeros(n)
    s[m] = np.sin(2 * np.pi * f * x) * np.clip(np.minimum(x / 0.005, (d - x) / 0.01 + 1), 0, 1); add(s * g, 1, pan)
k = 0
for a in np.arange(9.7, 15.9, 0.9):                                       # cezaevi saati
    m = (tt >= a) & (tt < a + 0.05); x = tt[m] - a; s = np.zeros(n)
    s[m] = np.sin(2 * np.pi * (2300 if k % 2 else 1700) * x) * np.exp(-x / 0.006) + np.random.randn(m.sum()) * np.exp(-x / 0.002) * .4
    add(s * .25, 1, .3 if k % 2 else -.3); k += 1
for a in np.arange(15.9 + 0.30, 18.2, 0.95): blip(a, 1000, 0.12, .10)   # monitör
blip(18.2, 1000, 1.3, .07)                                                # düz çizgi
def thump(a, g):
    m = (tt >= a) & (tt < a + 0.4); x = tt[m] - a; s = np.zeros(n)
    s[m] = np.sin(2 * np.pi * (48 + 20 * np.exp(-x / 0.03)) * x) * np.exp(-x / 0.09); add(s * g)
for a in np.arange(28.3, 34.6, 1.1): thump(a, .5); thump(a + .27, .33)
for a in np.arange(34.9, 44.0, 1.3): thump(a, .35); thump(a + .27, .22)
def bell(a, f0, g):
    e = np.clip((tt - a) / .01, 0, 1) * np.exp(-np.clip(tt - a, 0, None) / 1.8) * (tt >= a)
    add(sum(np.sin(2 * np.pi * f0 * h * tt) * (.6 / h) for h in (1, 2, 3, 4.2)) * e * g)
bell(19.9, 146.8, .10); bell(22.0, 220, .07); bell(46.5, 293.7, .07); bell(48.55, 220, .08); bell(50.3, 146.8, .12)
mix = np.stack([L, R], 1); mix /= max(1e-6, np.abs(mix).max()) / 0.8; mix *= 0.35
import soundfile as sf
sf.write(f'{B}/bed.wav', mix.astype(np.float32), SR)

tmp = f'{B}/tmp_v.mp4'
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for i in range(N): p.stdin.write(frame(i / FPS + OFF).tobytes())
p.stdin.close(); p.wait()
BOOMS = [(0.0, -10), (33.75, -8), (45.1, -9), (50.3, -10)]
inp = ['-i', tmp, '-i', f'{B}/bed.wav', '-ss', str(OFF), '-i', f'{B}/vo.mp3']
fl = ['[1:a]aresample=48000[bed]',
      '[2:a]aresample=48000,highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-16:TP=-2,aformat=channel_layouts=stereo[vo]']
lab = ['[bed]', '[vo]']
for i, (c, g) in enumerate(BOOMS):
    inp += ['-i', f'{SC}/yk/boom.wav']
    fl.append(f'[{i + 3}:a]aresample=48000,lowpass=f=900,volume={g}dB,adelay={int(max(0, c - OFF) * 1000)}:all=1[b{i}]'); lab.append(f'[b{i}]')
fl.append(f'anullsrc=r=48000:cl=stereo,atrim=0:{DOUT}[base]')
fl.append(f'[base]{"".join(lab)}amix=inputs={len(lab) + 1}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5[a]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', ';'.join(fl), '-map', '0:v', '-map', '[a]',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', OUTF], check=True)
os.remove(tmp); print('ok', OUTF)
