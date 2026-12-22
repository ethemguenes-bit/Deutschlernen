"""Kerem'in Oyun Alanı – 'Defter' tarzı (kareli kâğıt, polaroid, el yazısı, pastel boya).
Kullanım: python3 kerem_defter.py çıktı.mp4
Ses: vo.mp3 (ElevenLabs) + fon_muzigi.wav (ortak fon müziği, konuşmada kısılır).
"""
import sys, os, math, subprocess
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps

B = os.path.dirname(os.path.abspath(__file__))
SC = '/tmp/claude-0/s/176994638755/scratchpad/kerem'
FD = f'{SC}/fonts/'
OUTF = sys.argv[1] if len(sys.argv) > 1 else f'{B}/kerem_defter.mp4'
W, H, FPS = 1080, 1920, 30
DUR = 45.5; N = int(DUR * FPS)

INK = (38, 46, 68); RED = (214, 72, 58); BLUE = (52, 104, 186); YEL = (246, 190, 50)
GRN = (96, 170, 92); PINK = (232, 120, 150); GREYI = (120, 122, 128)

@lru_cache(None)
def MON(w, s):
    f = ImageFont.truetype(FD + 'Montserrat.ttf', s); f.set_variation_by_name(w); return f
@lru_cache(None)
def HAND(s): return ImageFont.truetype(FD + 'PatrickHand-Regular.ttf', s)
@lru_cache(None)
def CAV(s):
    f = ImageFont.truetype(FD + 'Caveat.ttf', s); f.set_variation_by_name('Bold'); return f

def ease(x): x = max(0., min(1., x)); return 1 - (1 - x) ** 3
def ap(t, t0, d=0.6): return ease((t - t0) / d)
def win(t, t0, t1, fi=0.5, fo=0.5): return min(ap(t, t0, fi), 1 - ease((t - (t1 - fo)) / fo))

# ---------- kâğıt ----------
def paper():
    im = Image.new('RGB', (W, H), (247, 243, 232)); d = ImageDraw.Draw(im)
    for x in range(0, W, 54): d.line([(x, 0), (x, H)], fill=(205, 220, 234), width=2)
    for y in range(0, H, 54): d.line([(0, y), (W, y)], fill=(205, 220, 234), width=2)
    d.line([(96, 0), (96, H)], fill=(232, 150, 150), width=3)
    n = Image.effect_noise((W // 2, H // 2), 18).resize((W, H)).convert('RGB')
    im = Image.blend(im, n, 0.06)
    v = Image.new('L', (W, H), 0); ImageDraw.Draw(v).ellipse([-260, -200, W + 260, H + 200], fill=255)
    v = v.filter(ImageFilter.GaussianBlur(200))
    return Image.composite(im, Image.blend(im, Image.new('RGB', (W, H), (200, 190, 170)), 0.45), v)
PAPER = paper()

# ---------- pastel boya çizimleri ----------
RNG = np.random.default_rng(7)
def crayon(d, pts, col, w=7, passes=4, a=150):
    for _ in range(passes):
        j = [(x + RNG.normal(0, 1.6), y + RNG.normal(0, 1.6)) for x, y in pts]
        d.line(j, fill=col + (a,), width=max(2, int(w * RNG.uniform(0.6, 1.0))), joint='curve')

def circ(cx, cy, rx, ry, a0=0, a1=2 * math.pi, n=60, wob=0.0):
    return [(cx + rx * (1 + wob * math.sin(5 * t)) * math.cos(t), cy + ry * (1 + wob * math.sin(5 * t)) * math.sin(t))
            for t in np.linspace(a0, a1, n)]

def doodles():
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    # güneş (sağ üst)
    cx, cy = 970, 112
    crayon(d, circ(cx, cy, 44, 44, wob=0.04), YEL, 8, 5)
    for k in range(10):
        a = k * 2 * math.pi / 10
        crayon(d, [(cx + 60 * math.cos(a), cy + 60 * math.sin(a)), (cx + 88 * math.cos(a), cy + 88 * math.sin(a))], YEL, 6, 3)
    # çimen + çiçekler (alt kenar)
    for x in range(20, W, 26):
        crayon(d, [(x, H - 8), (x + RNG.uniform(-8, 8), H - 8 - RNG.uniform(26, 48))], GRN, 5, 2)
    for fx in (70, 1010):
        crayon(d, [(fx, H - 10), (fx, H - 110)], GRN, 5, 2)
        for k in range(5):
            a = k * 2 * math.pi / 5
            crayon(d, circ(fx + 22 * math.cos(a), H - 120 + 22 * math.sin(a), 13, 13, n=16), PINK, 5, 2)
        crayon(d, circ(fx, H - 120, 8, 8, n=12), YEL, 6, 2)
    # kalp (sol, polaroid yanı)
    hp = [(54 + 26 * 16 * math.sin(t) ** 3 / 16, 1500 - 26 * (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) / 16)
          for t in np.linspace(0, 2 * math.pi, 50)]
    crayon(d, hp, RED, 6, 4)
    # küçük ev (sağ, polaroid yanı)
    hx, hy = 1012, 1490
    crayon(d, [(hx - 34, hy), (hx - 34, hy - 50), (hx + 34, hy - 50), (hx + 34, hy), (hx - 34, hy)], BLUE, 6, 3)
    crayon(d, [(hx - 44, hy - 46), (hx, hy - 86), (hx + 44, hy - 46)], RED, 6, 3)
    crayon(d, [(hx - 8, hy), (hx - 8, hy - 24), (hx + 8, hy - 24), (hx + 8, hy)], YEL, 5, 2)
    return L
DOOD = doodles()
DOOD_G = Image.merge('RGBA', (*[ImageOps.grayscale(DOOD.convert('RGB'))] * 3, DOOD.split()[3]))

def partial_stroke(lay, pts, p, col, w=8):
    """çizgiyi p (0..1) oranında çizer – tekrarlanabilir titreşimle"""
    if p <= 0: return
    n = max(2, int(len(pts) * min(1, p))); d = ImageDraw.Draw(lay); r = np.random.default_rng(11)
    for k in range(3):
        j = [(x + r.normal(0, 1.4), y + r.normal(0, 1.4)) for x, y in pts]
        d.line(j[:n], fill=col + (165,), width=w - k, joint='curve')

# ---------- fotoğraflar ----------
def src(n): return Image.open(f'{B}/{n}').convert('RGB')
PARK, KOR, TOY = src('foto_park.png'), src('b_koridor.png'), src('b_oyuncak.png')
SAL, AVL, AYK, AYI, CIZ, ELL = (src(f'g_{n}.png') for n in ('salincak', 'avlu', 'ayakkabi', 'ayi', 'cizim', 'eller'))
PW, PH = 720, 900                     # 4:5 fotoğraf alanı
FW, FH = PW + 60, PH + 150            # polaroid çerçevesi

def crop(im, box, z=1.0):
    x0, y0, x1, y1 = box; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; hw, hh = (x1 - x0) / 2 / z, (y1 - y0) / 2 / z
    return im.crop((int(cx - hw), int(cy - hh), int(cx + hw), int(cy + hh))).resize((PW, PH), Image.BILINEAR)

def polaroid(photo, cap, capc=INK):
    P = Image.new('RGBA', (FW + 80, FH + 80), (0, 0, 0, 0))
    sh = Image.new('L', P.size, 0); ImageDraw.Draw(sh).rectangle([46, 52, 46 + FW, 52 + FH], fill=120)
    P.paste((40, 30, 20, 255), (0, 0), sh.filter(ImageFilter.GaussianBlur(16)))
    d = ImageDraw.Draw(P); d.rectangle([40, 40, 40 + FW, 40 + FH], fill=(252, 251, 248, 255))
    P.paste(photo, (70, 70))
    d.text((40 + FW / 2, 70 + PH + 62), cap, font=CAV(54), fill=capc + (255,), anchor='mm')
    for tx, ang in ((40 + 70, -28), (40 + FW - 70, 25)):          # bant parçaları
        T = Image.new('RGBA', (170, 54), (246, 232, 170, 175)); T = T.rotate(ang, expand=True, resample=Image.BICUBIC)
        P.alpha_composite(T, (int(tx - T.width / 2), int(40 - T.height / 2 + 6)))
    return P

def place(fr, P, ang, cx=540, cy=975, s=1.0, a=1.0):
    R = P.rotate(ang, expand=True, resample=Image.BICUBIC)
    if s != 1.0: R = R.resize((int(R.width * s), int(R.height * s)), Image.BILINEAR)
    if a < 1: R.putalpha(R.split()[3].point(lambda v: int(v * a)))
    fr.alpha_composite(R, (int(cx - R.width / 2), int(cy - R.height / 2)))

# sahneler: (başlangıç, kaynak, kutu, z0, z1, açı, alt yazı, renk)
BOX1 = (110, 360, 870, 1310); BOX2 = (200, 470, 760, 1170)
BOXK = (0, 250, 941, 1426); BOXT = (180, 560, 941, 1511)
T_ = ''; K_ = 'Kerem ve annesi'
SCN = [(0.0,   PARK, BOX1, 1.00, 1.05, -2.5, K_, INK),
       (5.0,   SAL, (90, 520, 850, 1470), 1.00, 1.06, 2.5, T_, GREYI),
       (9.2,   AVL, (90, 650, 850, 1600), 1.00, 1.06, -2.0, T_, GREYI),
       (12.95, KOR, BOXK, 1.02, 1.08, 3.0, T_, GREYI),
       (15.0,  PARK, BOX2, 1.06, 1.00, -1.5, K_, INK),
       (20.1,  AYK, (90, 520, 850, 1470), 1.00, 1.06, 2.0, T_, GREYI),
       (23.45, CIZ, (40, 380, 900, 1455), 1.00, 1.05, -2.0, T_, GREYI),
       (28.0,  TOY, BOXT, 1.00, 1.05, 2.5, T_, GREYI),
       (30.2,  AYI, (0, 380, 860, 1455), 1.00, 1.05, -2.5, T_, GREYI),
       (32.35, PARK, BOX1, 1.02, 1.05, 1.5, K_, INK),
       (34.3,  ELL, (60, 300, 900, 1350), 1.00, 1.06, -2.0, T_, GREYI),
       (37.5,  PARK, BOX1, 1.05, 1.09, -1.0, K_, INK)]
ENDS = [s[0] for s in SCN[1:]] + [DUR]

@lru_cache(16)
def static_pol(i):
    t0, im, box, z0, z1, ang, cap, cc = SCN[i]
    return polaroid(crop(im, box, z1), cap, cc)

def draw_pol(fr, t, grey=0.0):
    i = max(k for k, s in enumerate(SCN) if s[0] <= t)
    if i > 0: place(fr, static_pol(i - 1), SCN[i - 1][5], cx=530, cy=980)   # alttaki polaroid
    t0, im, box, z0, z1, ang, cap, cc = SCN[i]
    p = (t - t0) / (ENDS[i] - t0); ph = crop(im, box, z0 + (z1 - z0) * p)
    if grey: ph = ImageEnhance.Brightness(ph).enhance(1 - 0.28 * grey)
    P = polaroid(ph, cap, cc)
    if i == 0: place(fr, P, ang); return
    k = ap(t, t0, 0.55)                               # yeni polaroid masaya düşer
    place(fr, P, ang + 7 * (1 - k), s=1.10 - 0.10 * k, a=min(1, k * 1.6))

# ---------- yazılar ----------
def txt(fr, xy, s, f, col, a=1.0, anchor='mm', rise=14):
    if a <= 0: return
    L = Image.new('RGBA', fr.size, (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    d.text((xy[0], xy[1] + (1 - a) * rise), s, font=f, fill=col + (int(255 * a),), anchor=anchor)
    fr.alpha_composite(L)

def wrap(s, f, maxw):
    d = ImageDraw.Draw(Image.new('L', (1, 1))); out, cur = [], ''
    for w_ in s.split():
        c = (cur + ' ' + w_).strip()
        if d.textlength(c, font=f) <= maxw: cur = c
        else: out.append(cur); cur = w_
    return out + [cur]

def sub(fr, t, t0, t1, s):
    a = win(t, t0, t1, 0.3, 0.25)
    if a <= 0: return
    f = MON('SemiBold', 42); ls = wrap(s, f, 860); y = 1680 - (len(ls) - 1) * 29
    for k, ln in enumerate(ls): txt(fr, (W / 2, y + k * 58), ln, f, INK, a, rise=6)

def band(fr):
    T = Image.new('RGBA', (780, 120), (246, 226, 150, 215)); d = ImageDraw.Draw(T)
    d.text((34, 44), 'Kerem · 19 aylık', font=HAND(56), fill=INK + (255,), anchor='lm')
    d.text((36, 92), 'Annesi Türkan Alemdar · Eskişehir L Tipi Cezaevi', font=MON('Medium', 25), fill=(90, 70, 40, 255), anchor='lm')
    T = T.rotate(1.2, expand=True, resample=Image.BICUBIC); fr.alpha_composite(T, (40, 40))

LINE_U = [(250 + x, 370 + 6 * math.sin(x / 40)) for x in np.linspace(0, 580, 40)]
CIRC31 = circ(540, 334, 200, 66, -2.4, 2 * math.pi - 2.2, 70, 0.03)

def frame(t):
    fr = PAPER.copy().convert('RGBA')
    g = ap(t, 36.0, 4.0)                                         # finalde renkler solar
    fr.alpha_composite(DOOD if g < 0.01 else Image.blend(DOOD, DOOD_G, g))
    draw_pol(fr, t, grey=ap(t, 37.6, 2.5))
    band(fr)

    # S1 – soru
    a = win(t, -1.0, 12.8, 0.01, 0.45)
    if a > 0:
        txt(fr, (W / 2, 250), 'Bir çocuğun oyun alanı', HAND(80), INK, a, rise=0)
        txt(fr, (W / 2, 332), 'neresi olmalı?', HAND(80), RED, a, rise=0)
        L = Image.new('RGBA', fr.size, (0, 0, 0, 0)); partial_stroke(L, LINE_U, ap(t, 0.3, 1.2), RED, 7)
        if a < 1: L.putalpha(L.split()[3].point(lambda v: int(v * a)))
        fr.alpha_composite(L)
    sub(fr, t, 0.05, 1.65, '19 aylık Kerem…')
    sub(fr, t, 1.8, 9.1, 'Onun da yaşıtları gibi oyun parklarında koşmaya, oyuncaklarıyla oynamaya ve dünyayı keşfetmeye hakkı var.')
    sub(fr, t, 9.2, 12.9, 'Ama Kerem, çocukluğunu cezaevi duvarları arasında geçiriyor.')

    # S2 – tarih
    a = win(t, 13.05, 23.35, 0.45, 0.4)
    if a > 0:
        txt(fr, (W / 2, 252), '7 Nisan 2025', HAND(96), RED, a)
        txt(fr, (W / 2, 334), 'Eskişehir L Tipi Cezaevi', HAND(58), INK, a)
    sub(fr, t, 13.4, 19.9, 'Annesi Türkan Alemdar, 7 Nisan 2025’ten bu yana Eskişehir L Tipi Cezaevi’nde tutuklu.')
    sub(fr, t, 20.2, 23.35, 'Kerem de annesiyle birlikte cezaevinde kalıyor.')

    # S3 – Madde 31
    a = win(t, 23.6, 34.2, 0.5, 0.4)
    if a > 0:
        txt(fr, (W / 2, 246), 'BM Çocuk Hakları Sözleşmesi', HAND(58), INK, a)
        txt(fr, (W / 2, 330), 'Madde 31', HAND(96), BLUE, a)
        L = Image.new('RGBA', fr.size, (0, 0, 0, 0)); partial_stroke(L, CIRC31, ap(t, 24.4, 1.4), BLUE, 7)
        if a < 1: L.putalpha(L.split()[3].point(lambda v: int(v * a)))
        fr.alpha_composite(L)
    sub(fr, t, 23.75, 27.55, 'Birleşmiş Milletler Çocuk Hakları Sözleşmesi’nin 31. maddesi,')
    sub(fr, t, 27.6, 32.3, 'her çocuğun dinlenme, boş zaman geçirme ve oyun oynama hakkını tanıyor.')
    sub(fr, t, 32.5, 34.25, 'Kerem de bu haklara sahip.')

    # S4 – Peki… + soru
    a = ap(t, 34.4, 0.4)
    if a > 0: txt(fr, (W / 2, 290), 'Peki…', HAND(104), INK, a)
    if t >= 35.3:
        f = HAND(66); ls = wrap('Bir annenin tutukluluğu, çocuğunun da çocukluğunu demir parmaklıklar ardında geçirmesini gerektirmeli mi?', f, 900)
        y0 = 1640 - (len(ls) - 1) * 36
        for k, ln in enumerate(ls):
            txt(fr, (W / 2, y0 + k * 74), ln, f, RED if k == len(ls) - 1 else INK, ap(t, 35.3 + k * 1.45, 0.7))
    out = fr.convert('RGB')
    a = min(1.0, (DUR - t) / 0.7)
    if a < 1: out = Image.blend(Image.new('RGB', (W, H), (247, 243, 232)), out, max(a, 0))
    return out

if __name__ == '__main__':
    if os.environ.get('PREVIEW'):
        for t in map(float, os.environ['PREVIEW'].split(',')): frame(t).save(f'{SC}/d_{t:05.1f}.jpg', quality=85)
        sys.exit()
    vid = f'{SC}/vd.mp4'
    if not os.environ.get('AUDIO_ONLY'):
     p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', vid], stdin=subprocess.PIPE)
     for i in range(N): p.stdin.write(frame(i / FPS).tobytes())
     p.stdin.close(); p.wait()
    wav = f'{SC}/mix.wav'
    af = (f'[0:a]aresample=48000,highpass=f=80,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-16,apad=whole_dur={DUR},asplit=2[v][sc];'
          f'[1:a]aresample=48000,atrim=end={DUR},volume=-11dB,afade=t=out:st={DUR - 2.5}:d=2.5[m0];'
          f'[m0][sc]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=300[m];'
          f'[m][v]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{B}/vo.mp3', '-i', f'{B}/fon_muzigi.wav', '-filter_complex', af,
                    '-map', '[a]', '-t', str(DUR), wav], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', str(DUR), '-movflags', '+faststart', OUTF], check=True)
    print('ok', OUTF)
