"""Lokman Hekim Cinan – anma kartından kısa anma videosu (seslendirmeli, 23 sn)."""
import sys, os, subprocess
import numpy as np
sys.path.insert(0, '/tmp/claude-0/s/176994638755/scratchpad/baro')
from common import F, SF, tw, wrap
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageEnhance
B = os.path.dirname(os.path.abspath(__file__)); SC = '/tmp/claude-0/s/176994638755/scratchpad'
OUTF = sys.argv[1] if len(sys.argv) > 1 else f'{B}/anma_sesli.mp4'
W, H, FPS = 1080, 1920, 30
DUR = 23.0; N = int(DUR * FPS)
WHITE = (245, 245, 245); WARM = (236, 196, 140); GREY = (170, 172, 178); RED = (206, 50, 42); GREEN = (90, 230, 140)
BGC = (8, 8, 10)
def ease(x): x = max(0., min(1., x)); return 1 - (1 - x) ** 3
def ap(t, t0, d=0.6): return ease((t - t0) / d)
BLACK = Image.new('RGB', (W, H), BGC)
GRAIN = [Image.effect_noise((W // 2, H // 2), 22).resize((W, H)).convert('RGB') for _ in range(6)]
SB = lambda s: SF('b', s); SBI = lambda s: SF('bi', s)

P = ImageOps.grayscale(Image.open(f'{B}/foto.jpg').convert('RGB'))
P = ImageEnhance.Contrast(P).enhance(1.08).convert('RGB')
PW = 860; PH = int(P.height * PW / P.width); P = P.resize((PW, PH), Image.LANCZOS)
PM = Image.new('L', (PW, PH), 0); ImageDraw.Draw(PM).rounded_rectangle([80, 60, PW - 80, PH - 40], 70, fill=255)
PM = PM.filter(ImageFilter.GaussianBlur(55))
_g = np.clip((np.arange(PH) - PH * 0.60) / (PH * 0.32), 0, 1)
PM = Image.fromarray((np.array(PM) * (1 - _g)[:, None]).astype(np.uint8))

def txt(im, xy, s, f, fill, a=1.0, anchor='mm', rise=20):
    if a <= 0: return
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    x, y = xy; y += (1 - a) * rise
    d.text((x + 2, y + 3), s, font=f, fill=(0, 0, 0, int(190 * a)), anchor=anchor)
    d.text((x, y), s, font=f, fill=fill + (int(255 * a),), anchor=anchor)
    im.alpha_composite(lay)

def ecg(im, t, t0=13.5, tf=16.4, y0=1800):
    if t < t0: return
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    head = (t - t0) * 700; pts = []
    for x in range(0, W, 3):
        if x > head: break
        tx = t - (head - x) / 700; y = y0
        if tx < tf:
            ph = (tx - t0) % 0.8
            if 0.25 < ph < 0.29: y = y0 - 110 * (ph - 0.25) / 0.04
            elif 0.29 <= ph < 0.33: y = y0 - 110 + 160 * (ph - 0.29) / 0.04
            elif 0.33 <= ph < 0.36: y = y0 + 50 - 50 * (ph - 0.33) / 0.03
        pts.append((x, y))
    if len(pts) > 1:
        a = 1 - ap(t, 17.9, 0.8); col = GREEN if t < tf else (230, 80, 70)
        d.line(pts, fill=col + (int(80 * a),), width=12); d.line(pts, fill=col + (int(255 * a),), width=4)
    im.alpha_composite(lay)

def band(im):
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    d.polygon([(W - 170, 0), (W - 110, 0), (W, 110), (W, 170)], fill=(0, 0, 0, 255))   # yas kurdelesi
    im.alpha_composite(lay)

def frame(t):
    im = Image.blend(BLACK, GRAIN[int(t * 12) % 6], 0.04).convert('RGBA')
    # fotoğraf: ilk karede yarı görünür, yavaş yakınlaşma
    a = 0.55 + 0.45 * ap(t, 0, 1.6); s = 1.0 + 0.06 * t / DUR
    p = P.resize((int(PW * s), int(PH * s)), Image.BILINEAR); m = PM.resize(p.size, Image.BILINEAR).point(lambda v: int(v * a))
    if t > 18.5:  # kapanışta fotoğraf hafif kararır
        k = 1 - 0.25 * ap(t, 18.5, 1.0); m = m.point(lambda v: int(v * k))
    im.paste(p, ((W - p.width) // 2, 380 - (p.height - PH) // 3), m)
    txt(im, (W / 2, 190), 'CEZAEVİNDE', F('k', 96), WHITE, 1, rise=0)
    txt(im, (W / 2, 290), 'BİR ÖLÜM DAHA', F('k', 96), RED, 1, rise=0)
    if t < 18.5:
        o = 1 - ap(t, 17.9, 0.6)
        txt(im, (W / 2, 1330), 'Lokman Hekim Cinan', SB(92), WHITE, ap(t, 3.65, .8) * o)
        txt(im, (W / 2, 1420), 'KHK’lı polis · 58 yaşında · üç çocuk babası', F('m', 38), WARM, ap(t, 5.4) * o)
        txt(im, (W / 2, 1530), 'Haberlere göre bir yıldır Ordu Cezaevi’nde tutukluydu.', F('r', 34), GREY, ap(t, 10.1) * o)
        txt(im, (W / 2, 1580), 'Kalp rahatsızlığı nedeniyle kaldırıldığı hastanede', F('r', 34), GREY, ap(t, 13.7) * o)
        txt(im, (W / 2, 1630), 'hayatını kaybetti.', F('s', 36), WHITE, ap(t, 16.3) * o)
    else:
        txt(im, (W / 2, 1360), 'Lokman Hekim Cinan', SB(60), WHITE, 1, rise=0)
        txt(im, (W / 2, 1530), 'Daha kaç ölüm?', SBI(112), WHITE, ap(t, 19.25, 0.9))
    ecg(im, t)
    band(im)
    im = im.convert('RGB')
    if t > DUR - 0.9: im = Image.blend(im, BLACK, (t - (DUR - 0.9)) / 0.9)
    return im

if os.environ.get('PREVIEW'):
    os.makedirs(f'{B}/prev', exist_ok=True)
    for s in os.environ['PREVIEW'].split(','): frame(float(s)).save(f'{B}/prev/a_{s}.jpg', quality=85)
    sys.exit()

SR = 48000; n = int(DUR * SR); tt = np.arange(n) / SR
L = np.zeros(n); R = np.zeros(n)
def add(sig, g=1.0, pan=0.0):
    global L, R
    L += sig * g * (1 - max(0, pan)); R += sig * g * (1 + min(0, pan))
dr = np.zeros(n)
for f0, g in [(36.71, .5), (73.42, .35), (87.31, .3), (110, .18), (146.8, .1)]:
    dr += g * np.sin(2 * np.pi * f0 * tt + np.sin(2 * np.pi * 0.06 * tt) * 0.6) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.09 * tt + f0))
add(dr * np.interp(tt, [0, 2, 16.4, 17.6, 19.2, 21.5, DUR], [.7, .8, .8, 0, .6, .6, 0]) * 0.10)
def thump(a, g):
    m = (tt >= a) & (tt < a + 0.4); x = tt[m] - a; s = np.zeros(n)
    s[m] = np.sin(2 * np.pi * (48 + 20 * np.exp(-x / 0.03)) * x) * np.exp(-x / 0.09); add(s * g)
for a in np.arange(0.3, 13.3, 1.1): thump(a, .5); thump(a + .27, .33)
def blip(a, f, d, g):
    m = (tt >= a) & (tt < a + d + 0.05); x = tt[m] - a; s = np.zeros(n)
    s[m] = np.sin(2 * np.pi * f * x) * np.clip(np.minimum(x / 0.005, (d - x) / 0.01 + 1), 0, 1); add(s * g)
for a in np.arange(13.75, 16.4, 0.8): blip(a, 1000, 0.12, .10)
blip(16.4, 1000, 1.3, .07)
def bell(a, f0, g):
    e = np.clip((tt - a) / .01, 0, 1) * np.exp(-np.clip(tt - a, 0, None) / 2.2) * (tt >= a)
    add(sum(np.sin(2 * np.pi * f0 * h * tt) * (.6 / h) for h in (1, 2, 3, 4.2)) * e * g)
bell(3.7, 146.8, .10); bell(19.3, 146.8, .14); bell(20.1, 220, .08)
mix = np.stack([L, R], 1); mix /= max(1e-6, np.abs(mix).max()) / 0.8; mix *= 0.35
import soundfile as sf
sf.write(f'{B}/bed_s.wav', mix.astype(np.float32), SR)
tmp = f'{B}/tmp_s.mp4'
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for i in range(N): p.stdin.write(frame(i / FPS).tobytes())
p.stdin.close(); p.wait()
fl = ['[1:a]aresample=48000[bed]', '[2:a]aresample=48000,lowpass=f=900,volume=-12dB[b0]',
      '[3:a]aresample=48000,lowpass=f=900,volume=-12dB,adelay=19300:all=1[b1]',
      '[4:a]aresample=48000,highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-16:TP=-2,aformat=channel_layouts=stereo[vo]',
      f'anullsrc=r=48000:cl=stereo,atrim=0:{DUR}[base]',
      '[base][bed][b0][b1][vo]amix=inputs=5:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5[a]']
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-i', f'{B}/bed_s.wav', '-i', f'{SC}/yk/boom.wav', '-i', f'{SC}/yk/boom.wav', '-i', f'{B}/vo_k.mp3',
                '-filter_complex', ';'.join(fl), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
                '-movflags', '+faststart', OUTF], check=True)
os.remove(tmp); print('ok', OUTF)
