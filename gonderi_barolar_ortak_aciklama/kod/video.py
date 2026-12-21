import sys, os, math, subprocess, random
sys.path.insert(0, os.path.dirname(__file__))
from common import *

VER = sys.argv[1]          # uzun | kisa
OUTF = sys.argv[2]
B = os.path.dirname(os.path.abspath(__file__))
W, H, FPS = 1080, 1920, 30
SC = '/tmp/claude-0/s/176994638755/scratchpad'

if VER == 'uzun':
    VO = f'{B}/src/vo_a.mp3'
    SEGS = [(0, 1.9, "60 baro tek sesle konuştu."),
            (2.39, 10.29, "Ortak açıklamaya göre Anayasa Mahkemesi, Gezi davası kapsamında 4,5 yıldır özgürlüğünden yoksun bırakılan Tayfun Kahraman hakkında"),
            (10.61, 12.40, "iki kez hak ihlali kararı verdi."),
            (12.92, 15.06, "Önce 31 Temmuz 2025'te,"),
            (15.37, 17.41, "sonra 2 Nisan 2026'da."),
            (17.97, 24.22, "Barolara göre İstanbul 13. Ağır Ceza Mahkemesi, 18 Aralık'ta bu kararları bir kez daha tanımadı."),
            (24.75, 27.75, "Barolar, Anayasa'nın 153. maddesini hatırlatıyor:"),
            (28.31, 29.84, "Anayasa Mahkemesi kararları"),
            (30.13, 33.60, "yasama, yürütme ve yargı organlarını, herkesi bağlar."),
            (34.08, 37.11, "Açıklamaya göre bu kararlara uymak bir tercih değil,"),
            (37.41, 38.68, "anayasal bir zorunluluk."),
            (39.16, 39.93, "Talepler net:"),
            (40.39, 43.61, "Hukuka aykırı biçimde alıkonulan herkes serbest bırakılsın,"),
            (44.01, 47.90, "yeniden yargılama başlatılsın, sorumlular hakkında soruşturma açılsın."),
            (48.44, 52.45, "Adana'dan Zonguldak'a, 60 baro aynı metnin altına imza attı.")]
    T = dict(B=2.39, C=12.6, D=24.5, D2=34.0, E=38.9, F=48.2, END=54.6,
             map0=2.5, map1=9.6, yil=6.6, ihlal=10.61, n1=12.92, n2=15.37, n3=17.97, stamp=23.35,
             m153=24.75, quote=28.31, hl0=30.13, hl1=33.6, tercih=34.08, zorun=37.41,
             tal=39.16, d1=40.39, d2=44.01, d3=45.85, wall0=48.44, wall1=51.6, outro=52.7)
else:
    VO = f'{B}/src/vo_b.mp3'
    SEGS = [(0, 1.94, "60 baro tek sesle konuştu."),
            (2.54, 7.14, "Anayasa Mahkemesi, Tayfun Kahraman hakkında iki kez hak ihlali kararı verdi."),
            (7.57, 12.89, "Barolara göre İstanbul 13. Ağır Ceza Mahkemesi bu kararları bir kez daha tanımadı."),
            (13.32, 15.55, "Anayasa'nın 153. maddesi açık:"),
            (16.08, 18.61, "Anayasa Mahkemesi kararları herkesi bağlar."),
            (19.16, 20.81, "60 baronun çağrısı tek:"),
            (21.22, 23.17, "kararlar derhal uygulansın.")]
    T = dict(B=2.5, C=7.4, D=13.15, D2=99, E=99, F=19.0, END=24.7,
             map0=2.6, map1=5.4, yil=99, ihlal=5.0, n1=7.6, n2=7.95, n3=8.4, stamp=12.3,
             m153=13.32, quote=16.08, hl0=16.4, hl1=18.5, tercih=99, zorun=99,
             tal=99, d1=99, d2=99, d3=99, wall0=19.16, wall1=21.0, outro=21.22)
DUR = T['END']; N = int(DUR * FPS)

# ---------- captions ----------
CAPS = []
for s, e, txt in SEGS:
    words = txt.split(); chunks = []; cur = []
    for w_ in words:
        if cur and len(' '.join(cur + [w_])) > 24: chunks.append(' '.join(cur)); cur = []
        cur.append(w_)
    if cur: chunks.append(' '.join(cur))
    tot = sum(len(c) for c in chunks); t = s
    for c in chunks:
        d = (e - s) * len(c) / tot; CAPS.append([t, t + d, c]); t += d
for i in range(len(CAPS) - 1):  # hold across short pauses
    if CAPS[i + 1][0] - CAPS[i][1] < 0.7: CAPS[i][1] = CAPS[i + 1][0]
CAPS[-1][1] += 0.4
KEY = {'60', 'baro', 'Tayfun', 'Kahraman', 'iki', 'kez', 'tanımadı.', '153.', 'herkesi', 'bağlar.', 'tercih',
       'zorunluluk.', 'serbest', 'derhal', 'uygulansın.', 'soruşturma', 'yargılama', '4,5', 'yıldır'}

def ease(x): x = max(0., min(1., x)); return 1 - (1 - x) ** 3
def ap(t, t0, d=0.35): return ease((t - t0) / d)

# ---------- assets ----------
BG = {}
for i in range(1, 6):
    im = Image.open(f'{B}/src/bg{i}.png').convert('RGB')
    BG[i] = im.resize((int(W * 1.12), int(H * 1.12)), Image.LANCZOS)
GRAD = Image.new('L', (1, H))
for y in range(H):
    v = 0.0
    if y < 420: v = 0.75 * (1 - y / 420)
    if y > 1150: v = 0.85 * min(1, (y - 1150) / 500)
    GRAD.putpixel((0, y), int(255 * v))
GRAD = GRAD.resize((W, H))
BLACK = Image.new('RGB', (W, H), (6, 10, 20))

def bg(i, t, t0, t1, dark=0.35):
    p = (t - t0) / max(0.1, t1 - t0)
    z = 1.0 + 0.10 * p
    src = BG[i]; cw, ch = int(W * 1.12 / z), int(H * 1.12 / z)
    x0 = (src.width - cw) // 2; y0 = (src.height - ch) // 2
    im = src.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.BILINEAR)
    im = Image.blend(im, BLACK, dark)
    return Image.composite(BLACK, im, GRAD)

def navy(wall=True):
    im = Image.new('RGB', (W, H), NAVY)
    d = ImageDraw.Draw(im)
    if wall:
        bh, bw = 60, 200
        for r in range(H // bh + 1):
            off = 0 if r % 2 == 0 else bw // 2
            for c in range(-1, W // bw + 2):
                x = c * bw + off
                d.rectangle([x + 3, r * bh + 3, x + bw - 3, r * bh + bh - 3], outline=(24, 37, 62), width=2)
    v = Image.new('L', (W, H), 0); ImageDraw.Draw(v).ellipse([-350, -150, W + 350, H + 250], fill=255)
    return Image.composite(im, BLACK, v.filter(ImageFilter.GaussianBlur(180)))
NAVY_W = navy(); NAVY_P = navy(False)

# map frames, lit west->east
ORDER = sorted(LIT, key=lambda n: centroid(n, 1000)[0])
MAPW = 1000
MAPS = {}
def mapimg(k):
    if k not in MAPS: MAPS[k] = map_layer(MAPW, LIT, prog=k / 60, order=ORDER)
    return MAPS[k]
SMALLMAP = map_layer(360, LIT, glow=False)

# bricks
WALL, WTOP = wall_layout(W, 1340, n=60, cols=5, bh=56, gap=7)
BRICKS = [brick_tex(int(w), h, seed=(i if i is not None else 900) + int(y)) for x, y, w, h, i in WALL]
FS = 28
_d = ImageDraw.Draw(Image.new('RGB', (10, 10)))
while max(tw(_d, b, F('b', FS)) for b in BAROLAR) > max(l[2] for l in WALL) - 14: FS -= 1

# ---------- drawing helpers ----------
def txt(im, xy, s, f, fill, a=1.0, dy=0, anchor='la', shadow=True):
    if a <= 0: return
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    x, y = xy; y += (1 - a) * 30 + dy
    if shadow: d.text((x + 3, y + 4), s, font=f, fill=(0, 0, 0, int(160 * a)), anchor=anchor)
    d.text((x, y), s, font=f, fill=fill + (int(255 * a),), anchor=anchor)
    im.alpha_composite(lay)

def box(im, rect, fill, a=1.0, r=12):
    if a <= 0: return
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0))
    ImageDraw.Draw(lay).rounded_rectangle(rect, radius=r, fill=fill + (int(fill[3] * a) if len(fill) == 4 else int(255 * a),) if False else fill[:3] + (int((fill[3] if len(fill) == 4 else 255) * a),))
    im.alpha_composite(lay)

def caption(im, t):
    cur = [c for c in CAPS if c[0] - 0.02 <= t < c[1]]
    if not cur: return
    s0, s1, s = cur[-1]
    a = ap(t, s0, 0.12)
    f = F('x', 58)
    d = ImageDraw.Draw(im)
    words = s.split(); sp = tw(d, ' ', f)
    ws = [tw(d, w_, f) for w_ in words]; total = sum(ws) + sp * (len(words) - 1)
    x = (W - total) / 2; y = 1470
    box(im, [x - 26, y - 16, x + total + 26, y + 82], (8, 12, 22, 200), a, r=10)
    for w_, ww in zip(words, ws):
        col = GOLD if w_.strip(',:') in KEY or w_ in KEY else WHITE
        txt(im, (x, y), w_, f, col, a, shadow=False)
        x += ww + sp

def topband(im, t):
    d = ImageDraw.Draw(im)
    d.rectangle([60, 168, 70, 204], fill=BRICK2)
    txt(im, (86, 166), 'BAROLARDAN ORTAK AÇIKLAMA', F('b', 32), GOLD, shadow=True)

def brick_card(im, x, y, w, h, seed, a):
    if a <= 0: return
    br = brick_tex(w, h, seed=seed).convert('RGBA')
    br.putalpha(int(255 * a))
    im.alpha_composite(br, (int(x), int(y + (1 - a) * 40)))

def stamp(im, t, t0, s, cx, cy):
    if t < t0: return
    p = min(1, (t - t0) / 0.18); sc = 1.8 - 0.8 * ease(p)
    f = F('k', int(96 * sc)); LW, LH = 1800, 500
    lay = Image.new('RGBA', (LW, LH), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    tw_ = tw(d, s, f); th = int(110 * sc)
    d.rounded_rectangle([LW / 2 - tw_ / 2 - 30, LH / 2 - th / 2 - 20, LW / 2 + tw_ / 2 + 30, LH / 2 + th / 2 + 20], radius=10, outline=(220, 40, 36, int(235 * min(1, p * 2))), width=10)
    d.text((LW / 2, LH / 2), s, font=f, fill=(220, 40, 36, int(235 * min(1, p * 2))), anchor='mm')
    lay = lay.rotate(-9, resample=Image.BICUBIC)
    im.alpha_composite(lay, (int(cx - LW / 2), int(cy - LH / 2)))

def wall(im, t, t0, t1, dim=0.0):
    n = len(WALL)
    for k, ((x, y, w, h, idx), br) in enumerate(zip(WALL, BRICKS)):
        ts = t0 + (t1 - t0) * k / n
        if t < ts: continue
        p = ease((t - ts) / 0.22)
        yy = y - (1 - p) * 120
        b = br.copy()
        if idx is not None:
            ImageDraw.Draw(b).text((w / 2, h / 2 + 1), BAROLAR[idx], font=F('b', FS), fill=WHITE, anchor='mm')
        b = b.convert('RGBA'); b.putalpha(int(255 * p * (1 - dim)))
        im.alpha_composite(b, (int(x), int(yy)))

# ---------- frame ----------
def frame(t):
    if t < T['B']:                                       # A: hook
        im = bg(1, t, 0, T['B'], 0.30).convert('RGBA')
        txt(im, (60, 300), '60 BARO', F('k', 190), WHITE)
        txt(im, (60, 500), 'TEK SESLE:', F('k', 132), WHITE)
        for i, ln in enumerate(['“Anayasa Mahkemesi', 'kararları derhal', 'uygulanmalıdır.”']):
            txt(im, (60, 690 + i * 84), ln, F('x', 70), BRICK2)
    elif t < T['C']:                                     # B: map
        im = NAVY_W.copy().convert('RGBA')
        k = int(60 * max(0, min(1, (t - T['map0']) / (T['map1'] - T['map0']))))
        m = mapimg(k); im.alpha_composite(m, ((W - MAPW) // 2, 640))
        txt(im, (60, 290), f'{k}', F('k', 200), WHITE, ap(t, T['B'], .2))
        d = ImageDraw.Draw(im); nx = 60 + tw(d, f'{k}', F('k', 200)) + 30 if k else 200
        txt(im, (nx, 330), 'BARO', F('k', 90), WHITE, ap(t, T['B'], .2))
        txt(im, (nx, 430), 'aynı metni imzaladı', F('s', 40), GOLD, ap(t, T['B'], .2))
        a = ap(t, T['yil']) * (1 - ap(t, T['ihlal'], .2))
        if a > 0:
            box(im, [60, 1170, W - 60, 1340], (16, 27, 48, 235), a)
            txt(im, (100, 1185), '4,5 YIL', F('k', 110), WHITE, a, shadow=False)
            txt(im, (540, 1200), 'Tayfun Kahraman', F('x', 46), GOLD, a, shadow=False)
            txt(im, (540, 1258), 'özgürlüğünden yoksun', F('s', 38), WHITE, a, shadow=False)
        a = ap(t, T['ihlal'])
        if a > 0:
            box(im, [60, 1170, W - 60, 1340], (168, 70, 44, 245), a)
            txt(im, (100, 1192), '2 İHLAL KARARI', F('k', 96), WHITE, a, shadow=False)
            if VER == 'kisa':
                pass
    elif t < T['D']:                                     # C: timeline
        im = bg(2, t, T['C'], T['D'], 0.35).convert('RGBA')
        x0 = 130; ys = [330, 600, 870]
        ev = [(T['n1'], '31 Temmuz 2025', 'Anayasa Mahkemesi', '1. hak ihlali kararı', WHITE),
              (T['n2'], '2 Nisan 2026', 'Anayasa Mahkemesi', '2. hak ihlali kararı', WHITE),
              (T['n3'], '18 Aralık 2026', 'İstanbul 13. Ağır Ceza', 'Kararları tanımadı', (240, 80, 70))]
        d = ImageDraw.Draw(im)
        for (t0, a1, b1, c1, col), y in zip(ev, ys):
            a = ap(t, t0)
            if a <= 0: continue
            box(im, [70, y - 30, W - 70, y + 200], (8, 12, 22, 190), a)
            box(im, [x0 - 22, y + 4, x0 + 22, y + 48], col + (255,), a, r=22)
            txt(im, (x0 + 60, y - 8), a1, F('x', 62), col, a)
            txt(im, (x0 + 60, y + 72), b1, F('s', 42), WHITE, a)
            txt(im, (x0 + 60, y + 126), c1, F('r', 40), (210, 215, 225), a)
        stamp(im, t, T['stamp'], 'TANINMADI', W / 2 + 40, 1185)
        txt(im, (60, 1325), 'Barolara göre süreç', F('m', 34), (200, 205, 215), ap(t, T['n1']))
    elif t < T['E'] and t < T['F']:                      # D: madde 153
        if t < T['D2']:
            im = bg(3, t, T['D'], T['D2'], 0.55).convert('RGBA')
        else:
            im = bg(5, t, T['D2'], T['E'], 0.55).convert('RGBA')
            a = 1 - ap(t, T['D2'], .3)
            if a > 0: im = Image.blend(im, bg(3, t, T['D'], T['D2'], 0.55).convert('RGBA'), a)
        if t < T['tercih'] + 0.0:
            a = ap(t, T['m153'])
            txt(im, (60, 290), 'ANAYASA', SF('b', 76), CREAM, a)
            txt(im, (60, 370), 'Madde 153', SF('bi', 140), (235, 90, 70), a)
            lines = ['Anayasa Mahkemesi kararları', 'yasama, yürütme ve yargı', 'organlarını, idare makamlarını,', 'gerçek ve tüzel kişileri', 'bağlar.']
            hl = {1, 2, 4}
            f = SF('r', 64); y = 620
            d = ImageDraw.Draw(im)
            for i, ln in enumerate(lines):
                a = ap(t, T['quote'] + i * 0.12)
                if i in hl and t > T['hl0']:
                    k = sorted(hl).index(i)
                    p = ease((t - T['hl0'] - k * (T['hl1'] - T['hl0']) / len(hl)) / ((T['hl1'] - T['hl0']) / len(hl)))
                    if p > 0:
                        box(im, [52, y + 16, 52 + (tw(d, ln, f) + 20) * p, y + 78], (245, 200, 40, 150), 1, r=4)
                txt(im, (60, y), ln, f, WHITE, a)
                y += 90
        else:
            a = ap(t, T['tercih'])
            txt(im, (60, 520), 'BİR TERCİH', F('k', 120), WHITE, a)
            txt(im, (60, 650), 'DEĞİL,', F('k', 120), WHITE, a)
            a = ap(t, T['zorun'])
            txt(im, (60, 830), 'ANAYASAL BİR', F('k', 104), BRICK2, a)
            txt(im, (60, 945), 'ZORUNLULUK.', F('k', 104), BRICK2, a)
            txt(im, (60, 1110), '— Barolardan ortak açıklama', F('m', 38), (210, 215, 225), a)
    elif t < T['F']:                                     # E: talepler
        im = bg(4, t, T['E'], T['F'], 0.45).convert('RGBA')
        txt(im, (60, 290), 'TALEPLER', F('k', 120), WHITE, ap(t, T['tal']))
        D_ = [(T['d1'], '1', 'Hukuka aykırı biçimde alıkonulan', 'herkes serbest bırakılsın.'),
              (T['d2'], '2', 'İhlal kararları gereği yeniden', 'yargılama başlatılsın.'),
              (T['d3'], '3', 'Sorumlu yargı mensupları hakkında', 'soruşturma açılsın.')]
        y = 480
        for t0, n, a1, b1 in D_:
            a = ap(t, t0, .3)
            brick_card(im, 60, y, W - 120, 220, int(n) + 7, a)
            if a > 0:
                dy = (1 - a) * 40
                txt(im, (100, y + 30 + dy), n, F('k', 120), (255, 225, 200), a, shadow=False)
                txt(im, (230, y + 58 + dy), a1, F('s', 40), WHITE, a, shadow=False)
                txt(im, (230, y + 118 + dy), b1, F('x', 42), WHITE, a, shadow=False)
            y += 250
    else:                                                # F: wall
        im = NAVY_P.copy().convert('RGBA')
        a = ap(t, T['F'], .3)
        txt(im, (60, 250), '60 BARO', F('k', 120), WHITE, a)
        txt(im, (62, 385), 'aynı metnin altında', F('s', 40), GOLD, a)
        sm = SMALLMAP.copy(); sm.putalpha(sm.getchannel('A').point(lambda v: int(v * a)))
        im.alpha_composite(sm, (W - 60 - sm.width, 265))
        dim = 0.55 * ap(t, T['outro'] + (0 if VER == 'kisa' else 0.4), .4)
        wall(im, t, T['wall0'], T['wall1'], dim)
        if VER == 'kisa':
            a = ap(t, T['outro'], .3)
            box(im, [50, 760, W - 50, 1110], (168, 70, 44, 245), a)
            txt(im, (W / 2, 850), 'KARARLAR DERHAL', F('k', 92), WHITE, a, anchor='mm', shadow=False)
            txt(im, (W / 2, 960), 'UYGULANSIN.', F('k', 110), WHITE, a, anchor='mm', shadow=False)
            txt(im, (W / 2, 1060), '60 baronun ortak çağrısı', F('s', 36), (255, 225, 200), a, anchor='mm', shadow=False)
        else:
            a = ap(t, T['outro'] + 0.4, .4)
            box(im, [50, 700, W - 50, 1100], (8, 12, 22, 235), a)
            txt(im, (W / 2, 790), '“Anayasa Mahkemesi kararları', SF('i', 58), WHITE, a, anchor='mm', shadow=False)
            txt(im, (W / 2, 870), 'derhal uygulanmalıdır.”', SF('i', 58), WHITE, a, anchor='mm', shadow=False)
            txt(im, (W / 2, 975), 'Barolardan ortak açıklama · 60 baro', F('s', 36), GOLD, a, anchor='mm', shadow=False)
            txt(im, (W / 2, 1035), 'Kaynak: imzacı baroların ortak metni', F('r', 30), (190, 195, 205), a, anchor='mm', shadow=False)
    if t >= 0: topband(im, t)
    caption(im, t)
    # progress bar
    d = ImageDraw.Draw(im)
    d.rectangle([0, H - 10, int(W * t / DUR), H], fill=BRICK2 + (255,))
    im = im.convert('RGB')
    if t > DUR - 0.35: im = Image.blend(im, BLACK, (t - (DUR - 0.35)) / 0.35)
    return im

if os.environ.get('PREVIEW'):
    for s in os.environ['PREVIEW'].split(','):
        frame(float(s)).save(f'{B}/prev/{VER}_{s}.jpg', quality=85)
    sys.exit()

# ---------- audio cues ----------
cues_w = [T[k] for k in ['B', 'C', 'D', 'E', 'F'] if T[k] < DUR] + ([T['D2']] if T['D2'] < DUR else [])
cues_b = [T['stamp'], T['outro']]
tmp = f'{B}/tmp_{VER}.mp4'
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', tmp],
                     stdin=subprocess.PIPE)
for i in range(N):
    p.stdin.write(frame(i / FPS).tobytes())
p.stdin.close(); p.wait()

inp = ['-i', tmp, '-i', VO, '-i', f'{SC}/sevinc/music60.wav']
fl = [f'[1:a]aresample=48000,highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-16:TP=-2,asplit=2[v][sc]',
      f'[2:a]aresample=48000,atrim=0:{DUR},volume=-16dB,afade=t=out:st={DUR - 1.2}:d=1.2[m0]',
      '[m0][sc]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=300[m]']
labels = ['[v]', '[m]']; k = 3
for c in cues_w:
    inp += ['-i', f'{SC}/en/whoosh.wav']; fl.append(f'[{k}:a]aresample=48000,volume=-10dB,adelay={int(max(0, c - 0.25) * 1000)}:all=1[x{k}]'); labels.append(f'[x{k}]'); k += 1
for c in cues_b:
    if c < DUR:
        inp += ['-i', f'{SC}/yk/boom.wav']; fl.append(f'[{k}:a]aresample=48000,volume=-8dB,adelay={int(c * 1000)}:all=1[x{k}]'); labels.append(f'[x{k}]'); k += 1
fl.append(f'anullsrc=r=48000:cl=stereo,atrim=0:{DUR}[base]')
fl.append(f'[base]{"".join(labels)}amix=inputs={len(labels) + 1}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5[a]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', ';'.join(fl), '-map', '0:v', '-map', '[a]',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', OUTF], check=True)
os.remove(tmp)
print('ok', OUTF)
