import json, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

GEO = '/tmp/claude-0/s/176994638755/scratchpad/baro/dl/tr-cities-utf8.json'
BAROLAR = """Adana Adıyaman Afyonkarahisar Ağrı Amasya Ankara Antalya Ardahan Aydın Balıkesir
Bartın Batman Bingöl Bitlis Bolu Bursa Çanakkale Çankırı Denizli Diyarbakır
Düzce Elazığ Eskişehir Gaziantep Giresun Hakkari Hatay Iğdır Isparta İstanbul
İzmir Karabük Kars Kastamonu Kayseri Kırklareli Kilis Kocaeli Konya Kütahya
Manisa Mardin Mersin Muğla Muş Osmaniye Sakarya Samsun Siirt Sinop
Sivas Şanlıurfa Şırnak Tekirdağ Trabzon Tunceli Uşak Van Yalova Zonguldak""".split()
assert len(BAROLAR) == 60
GEO_AD = {'Afyonkarahisar': 'Afyon'}

NAVY = (16, 27, 48); NAVY2 = (28, 42, 70)
BRICK = (168, 70, 44); BRICK2 = (196, 92, 58); BRICK_D = (120, 48, 32)
CREAM = (243, 238, 228); INK = (28, 26, 24); GOLD = (214, 176, 98)
DIM = (52, 66, 94); WHITE = (255, 255, 255); RED = (200, 40, 36)

FD = '/usr/share/fonts/opentype/inter/'
def F(w, s):
    return ImageFont.truetype(FD + {'b': 'Inter-Bold.otf', 'x': 'Inter-ExtraBold.otf', 'k': 'Inter-Black.otf',
                                     's': 'Inter-SemiBold.otf', 'r': 'Inter-Regular.otf', 'm': 'Inter-Medium.otf'}[w], s)
def SF(w, s):
    return ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-' +
                              {'r': 'Regular', 'b': 'Bold', 'i': 'Italic', 'bi': 'BoldItalic'}[w] + '.ttf', s)

def load_map():
    d = json.load(open(GEO))
    shapes = {}
    for f in d['features']:
        g = f['geometry']
        polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        shapes[f['properties']['name']] = [p[0] for p in polys]
    return shapes
SHAPES = load_map()
LIT = {GEO_AD.get(b, b) for b in BAROLAR}
assert LIT <= set(SHAPES), LIT - set(SHAPES)
BOUNDS = (25.6, 35.8, 44.85, 42.15)
K = math.cos(math.radians(39))

def map_xy(w):
    x0, y0, x1, y1 = BOUNDS
    sx = w / ((x1 - x0) * K)
    h = int((y1 - y0) * sx)
    return (lambda lon, lat: ((lon - x0) * K * sx, (y1 - lat) * sx)), h

def map_layer(w, lit_set, prog=1.0, lit_col=BRICK2, dim_col=DIM, edge=NAVY, glow=True, order=None):
    """Turkey map; provinces in lit_set lit. prog 0..1 lights them in `order`."""
    P, h = map_xy(w)
    S = 2
    im = Image.new('RGBA', (w * S, h * S), (0, 0, 0, 0))
    lit_im = Image.new('RGBA', (w * S, h * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im); dl = ImageDraw.Draw(lit_im)
    order = order or sorted(lit_set)
    n_on = int(round(prog * len(order)))
    on = set(order[:n_on])
    for name, polys in SHAPES.items():
        for ring in polys:
            pts = [(P(x, y)[0] * S, P(x, y)[1] * S) for x, y in ring]
            if name in on:
                d.polygon(pts, fill=lit_col + (255,), outline=edge + (255,), width=2 * S // 2)
                dl.polygon(pts, fill=lit_col + (255,))
            else:
                d.polygon(pts, fill=dim_col + (255,), outline=edge + (255,), width=2 * S // 2)
    im = im.resize((w, h), Image.LANCZOS)
    if glow and n_on:
        g = lit_im.resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(14))
        base = Image.new('RGBA', (w + 0, h), (0, 0, 0, 0))
        base.alpha_composite(g); base.alpha_composite(im)
        im = base
    return im

def centroid(name, w):
    P, h = map_xy(w)
    ring = max(SHAPES[name], key=len)
    xs = [P(x, y)[0] for x, y in ring]; ys = [P(x, y)[1] for x, y in ring]
    return sum(xs) / len(xs), sum(ys) / len(ys)

def tw(d, s, f):
    b = d.textbbox((0, 0), s, font=f); return b[2] - b[0]

def wrap(d, s, f, maxw):
    out, cur = [], ''
    for w in s.split():
        t = (cur + ' ' + w).strip()
        if tw(d, t, f) <= maxw: cur = t
        else: out.append(cur); cur = w
    if cur: out.append(cur)
    return out

def brick_tex(w, h, seed=0, col=BRICK):
    """Single brick with slight texture."""
    import random
    r = random.Random(seed)
    v = r.randint(-14, 14)
    c = tuple(max(0, min(255, k + v)) for k in col)
    im = Image.new('RGB', (w, h), c)
    d = ImageDraw.Draw(im)
    for _ in range(w * h // 40):
        x, y = r.randrange(w), r.randrange(h); dv = r.randint(-18, 18)
        d.point((x, y), fill=tuple(max(0, min(255, k + dv)) for k in c))
    d.line([(0, 0), (w, 0)], fill=tuple(min(255, k + 30) for k in c), width=2)
    d.line([(0, h - 1), (w, h - 1)], fill=tuple(max(0, k - 35) for k in c), width=3)
    return im

def wall_layout(W, bottom, n=60, cols=5, bh=58, gap=7, margin=40):
    """Running bond built bottom-up until n named bricks; last row partial.
    returns list of (x,y,w,h,idx or None), top_y"""
    bw = (W - 2 * margin - (cols - 1) * gap) / cols
    out = []; i = 0; r = 0
    while i < n:
        y = bottom - (r + 1) * bh - r * gap
        if r % 2 == 0:
            xs = [(margin + c * (bw + gap), bw) for c in range(cols)]
        else:
            hw = bw / 2 - gap / 2
            xs = [(margin, -hw)] + [(margin + hw + gap + c * (bw + gap), bw) for c in range(cols - 1)] + [(W - margin - hw, -hw)]
        for x, w in xs:
            if w < 0:
                if i < n: out.append((x, y, -w, bh, None))
            elif i < n:
                out.append((x, y, w, bh, i)); i += 1
        r += 1
    return out, y
