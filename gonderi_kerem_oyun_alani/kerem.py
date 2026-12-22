"""Kerem'in Oyun Alanı – 9:16 belgesel kısa video (taslak: altyazı + piyano).
Kullanım: python3 kerem.py çıktı.mp4 [vo.mp3]
"""
import sys, os, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

B = os.path.dirname(os.path.abspath(__file__))
SC = '/tmp/claude-0/s/176994638755/scratchpad/kerem'
FD = f'{SC}/fonts/'
OUTF = sys.argv[1] if len(sys.argv) > 1 else f'{B}/kerem.mp4'
VO = sys.argv[2] if len(sys.argv) > 2 else None
W, H, FPS = 1080, 1920, 30
DUR = 45.5; N = int(DUR * FPS)
WHITE = (250, 250, 248); SOFT = (225, 225, 220); SUN = (244, 200, 72); DIMC = (190, 192, 196)

from functools import lru_cache
@lru_cache(None)
def M(w, s, it=False):
    f = ImageFont.truetype(FD + ('MontserratI.ttf' if it else 'Montserrat.ttf'), s)
    f.set_variation_by_name(w + ' Italic' if it else w); return f
SEMI = lambda s: M('SemiBold', s); BOLD = lambda s: M('Bold', s); MED = lambda s: M('Medium', s)
ITAL = lambda s: M('Medium', s, True)

def ease(x): x = max(0., min(1., x)); return 1 - (1 - x) ** 3
def ap(t, t0, d=0.6): return ease((t - t0) / d)
def win(t, t0, t1, fi=0.5, fo=0.5): return min(ap(t, t0, fi), 1 - ease((t - (t1 - fo)) / fo))

# ---------- görseller ----------
def cover(p, z=1.22):
    im = Image.open(p).convert('RGB'); s = max(W / im.width, H / im.height) * z
    return im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
PARK = cover(f'{B}/foto_park.png'); TOY = cover(f'{B}/b_oyuncak.png'); KOR = cover(f'{B}/b_koridor.png')
Z0 = 1.22

def kb(src, z, cx=0.5, cy=0.5, dark=0.0):
    """z: 1.0 = tam kadraj; src Z0 kat büyük"""
    cw = int(W * Z0 / z * src.width / (W * Z0)); ch = int(cw * H / W)
    x0 = int((src.width - cw) * cx); y0 = int((src.height - ch) * cy)
    im = src.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.BILINEAR)
    if dark: im = Image.blend(im, Image.new('RGB', (W, H), (0, 0, 0)), dark)
    return im

# üst/alt koyu geçiş – yazılar yüzlere değmeden okunur
def grad():
    a = np.zeros((H, 1), np.float32); y = np.arange(H)[:, None]
    a = np.maximum(np.clip((660 - y) / 660, 0, 1) ** 1.0 * 0.86, np.clip((y - 1330) / 590, 0, 1) ** 1.2 * 0.85)
    m = Image.fromarray((np.repeat(a, W, 1) * 255).astype(np.uint8))
    return Image.composite(Image.new('RGB', (W, H), (0, 0, 0)), Image.new('RGB', (W, H), (0, 0, 0)), m), m
GBLK, GMASK = grad()

def txt(im, xy, s, f, fill, a=1.0, anchor='mm', rise=16, sh=200):
    if a <= 0: return
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    x, y = xy; y += (1 - a) * rise
    d.text((x + 2, y + 3), s, font=f, fill=(0, 0, 0, int(sh * a)), anchor=anchor)
    d.text((x, y), s, font=f, fill=fill + (int(255 * a),), anchor=anchor)
    im.alpha_composite(lay)

def wrap(s, f, maxw):
    d = ImageDraw.Draw(Image.new('L', (1, 1))); out = []; cur = ''
    for w_ in s.split():
        c = (cur + ' ' + w_).strip()
        if d.textlength(c, font=f) <= maxw: cur = c
        else: out.append(cur); cur = w_
    return out + [cur]

def block(im, y, s, f, fill, a, lh, maxw=940):
    for k, ln in enumerate(wrap(s, f, maxw)): txt(im, (W / 2, y + k * lh), ln, f, fill, a)

def sub(im, t, t0, t1, s):
    """seslendirme altyazısı – alt bölge (y ≥ 1560)"""
    a = win(t, t0, t1, 0.35, 0.3)
    if a <= 0: return
    f = SEMI(44); ls = wrap(s, f, 900); y = 1640 - (len(ls) - 1) * 30
    for k, ln in enumerate(ls): txt(im, (W / 2, y + k * 60), ln, f, WHITE, a, rise=8)

def band(im):
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    d.rectangle([0, 0, W, 200], fill=(0, 0, 0, 105)); im.alpha_composite(lay)
    ImageDraw.Draw(im).rounded_rectangle([60, 112, 68, 182], 3, fill=SUN)
    txt(im, (86, 132), 'Kerem · 19 aylık', BOLD(44), WHITE, anchor='lm', rise=0)
    txt(im, (88, 172), 'Annesi Türkan Alemdar · Eskişehir L Tipi Cezaevi', MED(27), SUN, anchor='lm', rise=0)

def temsili(im, a=1.0):
    txt(im, (W - 50, 1872), 'Temsili görsel', ITAL(24), DIMC, a, anchor='rm', rise=0, sh=160)

def overlay(base):
    return Image.composite(GBLK, base, GMASK)

# ---------- kareler ----------
def scene(t):
    if t < 12.95:   # S1 park fotoğrafı, yavaş yakınlaştırma
        return overlay(kb(PARK, 1.0 + 0.07 * t / 12.95, 0.5, 0.45)), 'park'
    if t < 15.0:    # S2 koridor
        return overlay(kb(KOR, 1.04 + 0.04 * (t - 12.95) / 2.05, 0.5, 0.5, dark=0.25)), 'kor'
    if t < 23.45:   # S2 anne-çocuk
        return overlay(kb(PARK, 1.10 - 0.08 * (t - 15) / 8.45, 0.5, 0.48)), 'park'
    if t < 32.35:   # S3 oyuncak araba
        return overlay(kb(TOY, 1.0 + 0.06 * (t - 23.45) / 8.9, 0.62, 0.62)), 'toy'
    if t < 34.3:
        return overlay(kb(PARK, 1.02 + 0.02 * (t - 32.35) / 1.95, 0.5, 0.46)), 'park'
    # S4 final: kararır ama kalır
    d = 0.42 * ap(t, 34.3, 2.5)
    return overlay(kb(PARK, 1.04 + 0.03 * (t - 34.3) / 11.2, 0.5, 0.46, dark=d)), 'park'

CUTS = [12.95, 15.0, 23.45, 32.35, 34.3]
def frame(t):
    im, kind = scene(t)
    for c in CUTS:                       # yumuşak geçiş
        if c - 0.35 <= t < c + 0.35:
            o, _ = scene(c - 0.36) if t >= c else scene(c + 0.36)
            k = (t - (c - 0.35)) / 0.7
            im = Image.blend(o, im, k) if t >= c else Image.blend(im, o, k)
    im = im.convert('RGBA')
    if kind in ('kor', 'toy'): temsili(im)

    # S1
    a = win(t, 0.0, 12.8, 0.01, 0.5)
    if a > 0:
        txt(im, (W / 2, 330), 'Bir çocuğun', BOLD(66), WHITE, a, rise=0)
        txt(im, (W / 2, 420), 'oyun alanı neresi olmalı?', BOLD(66), SUN, a, rise=0)
    sub(im, t, 0.05, 1.65, '19 aylık Kerem…')
    sub(im, t, 1.8, 9.1, 'Onun da yaşıtları gibi oyun parklarında koşmaya, oyuncaklarıyla oynamaya ve dünyayı keşfetmeye hakkı var.')
    sub(im, t, 9.2, 12.9, 'Ama Kerem, çocukluğunu cezaevi duvarları arasında geçiriyor.')

    # S2
    a = win(t, 13.05, 15.1, 0.45, 0.35)
    if a > 0:
        txt(im, (W / 2, 880), '7 Nisan 2025', BOLD(96), WHITE, a)
        txt(im, (W / 2, 990), 'Eskişehir L Tipi Cezaevi', SEMI(50), SUN, a)
    a = win(t, 15.1, 23.4, 0.5, 0.4)
    if a > 0:
        txt(im, (W / 2, 320), '7 Nisan 2025', BOLD(60), WHITE, a)
        txt(im, (W / 2, 395), 'Eskişehir L Tipi Cezaevi', SEMI(40), SUN, a)
    sub(im, t, 13.4, 19.9, 'Annesi Türkan Alemdar, 7 Nisan 2025’ten bu yana Eskişehir L Tipi Cezaevi’nde tutuklu.')
    sub(im, t, 20.2, 23.35, 'Kerem de annesiyle birlikte cezaevinde kalıyor.')

    # S3
    a = win(t, 23.6, 34.2, 0.6, 0.45)
    if a > 0:
        y = 560 if t < 32.35 else 330
        txt(im, (W / 2, y), 'BM Çocuk Hakları Sözleşmesi', SEMI(50), WHITE, a)
        txt(im, (W / 2, y + 92), 'Madde 31', BOLD(84), SUN, a)
    sub(im, t, 23.75, 27.55, 'Birleşmiş Milletler Çocuk Hakları Sözleşmesi’nin 31. maddesi,')
    sub(im, t, 27.6, 32.3, 'her çocuğun dinlenme, boş zaman geçirme ve oyun oynama hakkını tanıyor.')
    sub(im, t, 32.5, 34.25, 'Kerem de bu haklara sahip.')

    # S4
    a = win(t, 34.4, 35.6, 0.35, 0.4)
    if a > 0: txt(im, (W / 2, 1540), 'Peki…', ITAL(62), WHITE, a)
    if t >= 35.3:
        f = SEMI(54); ls = wrap('Bir annenin tutukluluğu, çocuğunun da çocukluğunu demir parmaklıklar ardında geçirmesini gerektirmeli mi?', f, 930)
        y0 = 1400
        for k, ln in enumerate(ls):
            txt(im, (W / 2, y0 + k * 74), ln, f, SUN if k == len(ls) - 1 else WHITE, ap(t, 35.3 + k * 1.45, 0.7))
    band(im)
    a = min(1.0, (DUR - t) / 0.6)                       # sona doğru yumuşak kararma
    out = im.convert('RGB')
    if a < 1: out = Image.blend(Image.new('RGB', (W, H)), out, max(a, 0))
    return out

# ---------- müzik: sade, sözsüz piyano ----------
SR = 48000
def piano(f, d, g):
    n = int(SR * d); tt = np.arange(n) / SR
    s = sum((0.6 ** h) * np.sin(2 * np.pi * f * (h + 1) * tt * (1 + 0.0004 * h)) * np.exp(-tt * (1.6 + 1.1 * h)) for h in range(6))
    s *= np.minimum(1, tt / 0.004); return g * s

def music():
    L = int(SR * (DUR + 2)); out = np.zeros(L)
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    prog = [(57, [64, 67, 72]), (53, [60, 64, 69]), (48, [55, 60, 64]), (55, [59, 62, 67])]   # Am F C G
    mel = [76, 74, 72, 71, 72, 69, 67, 69, 72, 74, 71, 67]
    beat = 60 / 64; bar = beat * 4; t = 0.6; i = 0
    while t < DUR - 1:
        root, ch = prog[i % 4]; amp = 1.0
        for k, nn in enumerate([root - 12] + ch):
            st = int((t + k * 0.11) * SR); p = piano(hz(nn), 4.5, 0.16 if k == 0 else 0.10)
            out[st:st + len(p)] += p[:L - st] * amp
        for k in (0, 2) if i % 2 == 0 else (1, 3):
            nn = mel[(i * 2 + k) % len(mel)]; st = int((t + k * beat) * SR)
            p = piano(hz(nn), 3.5, 0.13); out[st:st + len(p)] += p[:L - st] * amp
        t += bar; i += 1
    ir = np.random.default_rng(3).standard_normal(int(SR * 2.2)) * np.exp(-np.arange(int(SR * 2.2)) / SR * 2.6)
    wet = np.convolve(out, ir[::4].repeat(4)[:len(ir)], 'full')[:L] * 0.012
    mix = out + wet
    fo = np.clip((DUR - np.arange(L) / SR) / 3.0, 0, 1); mix *= fo
    return (mix / np.max(np.abs(mix)) * 0.5).astype(np.float32)

if __name__ == '__main__':
    if os.environ.get('PREVIEW'):
        for t in map(float, os.environ['PREVIEW'].split(',')): frame(t).save(f'{SC}/p_{t:05.1f}.jpg', quality=85)
        sys.exit()
    wav = f'{SC}/muzik.wav'
    import wave
    m = music(); st = np.stack([m, m], 1)
    with wave.open(wav, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
    vid = f'{SC}/v.mp4'
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', vid], stdin=subprocess.PIPE)
    for i in range(N): p.stdin.write(frame(i / FPS).tobytes())
    p.stdin.close(); p.wait()
    if VO:
        af = ('[1:a]volume=0.30[m];[2:a]highpass=f=80,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-16[v];'
              '[m][v]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[a]')
        cmd = ['ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', wav, '-i', VO, '-filter_complex', af, '-map', '0:v', '-map', '[a]']
    else:
        cmd = ['ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-16:TP=-1.5[a]', '-map', '0:v', '-map', '[a]']
    subprocess.run(cmd + ['-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', str(DUR), '-movflags', '+faststart', OUTF], check=True)
    print('ok', OUTF)
