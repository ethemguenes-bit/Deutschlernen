import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from common import *

W, H = 1080, 1350
OUT = sys.argv[1] if len(sys.argv) > 1 else 'out'
os.makedirs(OUT, exist_ok=True)

def footer(d, k, dark=True, src=True):
    c = (150, 160, 180) if dark else (120, 110, 100)
    d.text((60, H - 70), f'{k} / 5', font=F('s', 26), fill=c)
    if src:
        s = 'Kaynak: Barolardan ortak açıklama'
        d.text((W - 60 - tw(d, s, F('m', 24)), H - 68), s, font=F('m', 24), fill=c)

def paper():
    import random
    im = Image.new('RGB', (W, H), CREAM); d = ImageDraw.Draw(im); r = random.Random(3)
    for _ in range(26000):
        x, y = r.randrange(W), r.randrange(H); v = r.randint(-10, 6)
        d.point((x, y), fill=tuple(k + v for k in CREAM))
    return im

def navy_bg(wall=True):
    im = Image.new('RGB', (W, H), NAVY)
    if wall:  # faint brick pattern
        d = ImageDraw.Draw(im)
        bh, bw = 54, 180
        for r in range(H // bh + 1):
            off = 0 if r % 2 == 0 else bw // 2
            for c in range(-1, W // bw + 2):
                x = c * bw + off
                d.rectangle([x + 3, r * bh + 3, x + bw - 3, r * bh + bh - 3], outline=(24, 37, 62), width=2)
    # vignette
    v = Image.new('L', (W, H), 0); dv = ImageDraw.Draw(v)
    dv.ellipse([-300, -200, W + 300, H + 300], fill=255)
    v = v.filter(ImageFilter.GaussianBlur(160))
    dark = Image.new('RGB', (W, H), (8, 14, 26))
    return Image.composite(im, dark, v)

# ---------- 1: hook + harita ----------
im = navy_bg(); d = ImageDraw.Draw(im)
d.rectangle([60, 80, 60 + 12, 80 + 40], fill=BRICK2)
d.text((88, 80), 'BAROLARDAN ORTAK AÇIKLAMA', font=F('b', 30), fill=GOLD)
d.text((60, 160), '60 BARO', font=F('k', 150), fill=WHITE)
d.text((60, 320), 'TEK SESLE:', font=F('k', 110), fill=WHITE)
y = 480
for ln in ['“Anayasa Mahkemesi', 'kararları derhal', 'uygulanmalıdır.”']:
    d.text((60, y), ln, font=F('x', 64), fill=BRICK2); y += 78
m = map_layer(W - 80, LIT)
im.paste(m, (40, 760), m)
d.text((60, 760 + m.height + 20), '● İmzalayan 60 baro', font=F('s', 28), fill=BRICK2)
s = 'Kaydır →'
d.text((W - 60 - tw(d, s, F('b', 34)), H - 76), s, font=F('b', 34), fill=WHITE)
d.text((60, H - 70), '1 / 5', font=F('s', 26), fill=(150, 160, 180))
im.save(f'{OUT}/karusel_1.png')

# ---------- 2: zaman çizelgesi ----------
im = paper(); d = ImageDraw.Draw(im)
d.text((60, 70), 'TAYFUN KAHRAMAN DOSYASI', font=F('b', 30), fill=BRICK)
d.line([(60, 118), (W - 60, 118)], fill=INK, width=3); d.line([(60, 126), (W - 60, 126)], fill=INK, width=1)
d.text((60, 160), '2 ihlal kararı,', font=SF('b', 92), fill=INK)
d.text((60, 262), 'uygulama yok.', font=SF('bi', 92), fill=RED)
d.line([(60, 372), (60 + tw(d, 'uygulama yok.', SF('bi', 92)), 372)], fill=RED, width=6)
d.text((60, 410), 'Barolara göre süreç:', font=F('m', 32), fill=(90, 80, 70))
ev = [('31 Temmuz 2025', 'Anayasa Mahkemesi', '1. hak ihlali kararı', INK),
      ('2 Nisan 2026', 'Anayasa Mahkemesi', '2. hak ihlali kararı', INK),
      ('18 Aralık 2026', 'İstanbul 13. Ağır Ceza', 'Kararlar yine tanınmadı', RED)]
x0 = 120; y = 500
d.line([(x0, y + 20), (x0, y + 3 * 170 - 110)], fill=(160, 150, 140), width=4)
for t, a, b, c in ev:
    d.ellipse([x0 - 18, y + 2, x0 + 18, y + 38], fill=c)
    d.text((x0 + 50, y - 4), t, font=F('x', 44), fill=c)
    d.text((x0 + 50, y + 54), a, font=F('s', 32), fill=INK)
    d.text((x0 + 50, y + 94), b, font=F('r', 32), fill=(70, 62, 55))
    y += 170
# sayaç
d.rounded_rectangle([60, 1030, W - 60, 1220], radius=14, fill=NAVY)
d.text((100, 1052), '4,5 YIL', font=F('k', 110), fill=WHITE)
d.text((560, 1068), 'özgürlüğünden', font=F('s', 40), fill=GOLD)
d.text((560, 1118), 'yoksun bırakıldı', font=F('s', 40), fill=GOLD)
d.text((560, 1170), '(açıklamaya göre)', font=F('r', 28), fill=(170, 180, 200))
footer(d, 2, dark=False)
im.save(f'{OUT}/karusel_2.png')

# ---------- 3: Anayasa 153 ----------
im = paper(); d = ImageDraw.Draw(im)
d.text((60, 70), 'HUKUKİ DAYANAK', font=F('b', 30), fill=BRICK)
d.line([(60, 118), (W - 60, 118)], fill=INK, width=3); d.line([(60, 126), (W - 60, 126)], fill=INK, width=1)
d.text((60, 160), 'ANAYASA', font=SF('b', 60), fill=INK)
d.text((60, 225), 'Madde 153', font=SF('bi', 110), fill=RED)
q = ['Anayasa Mahkemesi kararları', 'yasama, yürütme ve yargı', 'organlarını, idare makamlarını,', 'gerçek ve tüzel kişileri', 'bağlar.']
hl = {1, 2, 4}
y = 420; f = SF('r', 58)
for i, ln in enumerate(q):
    w_ = tw(d, ln, f)
    if i in hl:
        d.rectangle([54, y + 14, 66 + w_, y + 70], fill=(250, 222, 110))
    d.text((60, y), ln, font=f, fill=INK); y += 82
y += 40
d.line([(60, y), (W - 60, y)], fill=(180, 170, 160), width=2); y += 34
for a, b in [('Anayasa md. 11', 'Anayasa hükümleri herkesi bağlar, üstündür.'),
             ('AİHS md. 46', 'Taraf devletler AİHM kararlarına uymakla yükümlüdür.')]:
    d.text((60, y), a, font=F('x', 36), fill=BRICK)
    for ln in wrap(d, b, F('r', 34), W - 120):
        y += 48; d.text((60, y), ln, font=F('r', 34), fill=INK)
    y += 70
d.text((60, 1150), '“Bu kararlara uymak bir tercih değil,', font=SF('i', 38), fill=INK)
d.text((60, 1196), 'anayasal bir zorunluluktur.”', font=SF('i', 38), fill=INK)
footer(d, 3, dark=False)
im.save(f'{OUT}/karusel_3.png')

# ---------- 4: talepler (tuğla) ----------
im = navy_bg(); d = ImageDraw.Draw(im)
d.text((60, 80), 'BAROLARIN TALEPLERİ', font=F('b', 30), fill=GOLD)
d.text((60, 140), 'Tarihe not', font=F('k', 96), fill=WHITE)
d.text((60, 250), 'düşüyoruz.', font=F('k', 96), fill=WHITE)
T = [('1', 'Hukuka aykırı biçimde alıkonulan', 'herkes derhal serbest bırakılsın.'),
     ('2', 'İhlal kararları gereği yeniden', 'yargılama başlatılsın, infaz dursun.'),
     ('3', 'Sorumlu yargı mensupları hakkında', 'adli ve disiplin soruşturması açılsın.')]
y = 430
for i, (n, a, b) in enumerate(T):
    bw, bh = W - 120, 220
    x = 60 + (0 if i % 2 == 0 else 0)
    br = brick_tex(bw, bh, seed=i + 7)
    im.paste(br, (x, y))
    d.text((x + 40, y + 24), n, font=F('k', 120), fill=(255, 225, 200))
    d.text((x + 170, y + 52), a, font=F('s', 38), fill=WHITE)
    d.text((x + 170, y + 108), b, font=F('x', 38), fill=WHITE)
    y += bh + 22
d.text((60, 1150), 'Açıklamada “hukukun üstünlüğünü savunma mücadelesinin', font=F('r', 28), fill=(170, 180, 200))
d.text((60, 1188), 'süreceği” duyuruldu.', font=F('r', 28), fill=(170, 180, 200))
footer(d, 4)
im.save(f'{OUT}/karusel_4.png')

# ---------- 5: 60 tuğla duvar ----------
im = navy_bg(wall=False); d = ImageDraw.Draw(im)
d.text((60, 70), 'İMZALAYAN', font=F('b', 34), fill=GOLD)
d.text((60, 110), '60 BARO', font=F('k', 120), fill=WHITE)
m = map_layer(420, LIT, glow=False)
im.paste(m, (W - 60 - m.width, 110), m)
lay, top = wall_layout(W, H - 110, n=60, cols=5, bh=58, gap=7)
_bw = max(l[2] for l in lay)
FS = 28
while max(tw(d, b, F('b', FS)) for b in BAROLAR) > _bw - 14: FS -= 1
print('FS', FS)
for x, y, w, h, idx in lay:
    br = brick_tex(int(w), h, seed=(idx if idx is not None else 999) + int(y))
    im.paste(br, (int(x), int(y)))
    if idx is not None:
        name = BAROLAR[idx]
        d.text((x + w / 2, y + h / 2 + 1), name, font=F('b', FS), fill=WHITE, anchor='mm')
footer(d, 5)
im.save(f'{OUT}/karusel_5.png')
print('top', top)
