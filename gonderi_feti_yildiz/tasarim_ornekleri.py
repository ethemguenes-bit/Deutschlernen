"""Feti Yıldız konuşması – yeni tasarım önerileri (17–20) ve önerilen tasarımın (17 Kronik) sahne görselleri.
Konuşmacı: sağ üst köşede yalnızca baş; arka planda konuya göre görseller akar.
Not: sahne arka planları şimdilik eldeki görsellerden yer tutucudur; asıl görseller gorsel_promptlari.md ile üretilecek.
"""
import os, math
import numpy as np
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps, ImageEnhance

D = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(D)
OUT = f'{D}/ornekler'; os.makedirs(OUT, exist_ok=True)
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
W, H = 1080, 1920
NAME, ROLE = 'FETİ YILDIZ', 'MHP · TBMM Genel Kurulu'

@lru_cache(None)
def F(n, s, v=None):
    f = ImageFont.truetype(FD + n, s)
    if v: f.set_variation_by_name(v)
    return f
MS = lambda w, s: F('Montserrat.ttf', s, w)
PF = lambda w, s: F('Playfair.ttf', s, w)
PFI = lambda w, s: F('PlayfairI.ttf', s, w)
CR = lambda s, b=True: F('CourierPrime-Bold.ttf' if b else 'CourierPrime-Regular.ttf', s)
CV = lambda s: F('Caveat.ttf', s, 'Bold')
TL = lambda s, f: ImageDraw.Draw(Image.new('L', (1, 1))).textlength(s, font=f)
def wrap(s, f, mw):
    out, cur = [], ''
    for w_ in s.split():
        c = (cur + ' ' + w_).strip()
        if TL(c, f) <= mw: cur = c
        else: out.append(cur); cur = w_
    return out + [cur]

KARE = Image.open(f'{D}/_kare.jpg').convert('RGB')
HEAD = KARE.crop((0, 110, 430, 540))                       # yalnızca baş (gerçek kare)
def img(rel): return Image.open(f'{R}/{rel}').convert('RGB')
def cover(im, w, h, cx=0.5, cy=0.5):
    s = max(w / im.width, h / im.height); im = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    x0 = int((im.width - w) * cx); y0 = int((im.height - h) * cy); return im.crop((x0, y0, x0 + w, y0 + h))
def grad(top=0.6, bot=0.92, y0=1050, col=(6, 9, 16)):
    y = np.arange(H)[:, None].astype(np.float32)
    a = np.clip((y - y0) / (H - y0), 0, 1) ** 1.2 * bot + np.clip((420 - y) / 420, 0, 1) * top
    m = Image.fromarray((np.repeat(np.clip(a, 0, 1), W, 1) * 255).astype(np.uint8))
    return Image.new('RGB', (W, H), col), m
def circle_head(size, ring, ring_w=6):
    h = HEAD.resize((size, size), Image.LANCZOS); m = Image.new('L', (size * 4, size * 4), 0)
    ImageDraw.Draw(m).ellipse([0, 0, size * 4 - 1, size * 4 - 1], fill=255); m = m.resize((size, size), Image.LANCZOS)
    o = Image.new('RGBA', (size + 2 * ring_w, size + 2 * ring_w), (0, 0, 0, 0))
    ImageDraw.Draw(o).ellipse([0, 0, size + 2 * ring_w - 1, size + 2 * ring_w - 1], fill=ring + (255,))
    o.paste(h, (ring_w, ring_w), m); return o
def shadow(base, im, xy, r=16, a=160):
    s = Image.new('RGBA', base.size, (0, 0, 0, 0)); s.paste((0, 0, 0, a), (xy[0] + 8, xy[1] + 14), im.getchannel('A'))
    base.alpha_composite(s.filter(ImageFilter.GaussianBlur(r))); base.alpha_composite(im, xy)
def words(d, x, y, s, f, keys, col, kcol, mw=940, lh=None, center=False):
    lh = lh or int(f.size * 1.3)
    for k, ln in enumerate(wrap(s, f, mw)):
        xx = (W - TL(ln, f)) / 2 if center else x
        for w_ in ln.split():
            c = kcol if w_.strip('.,:;!?“”"') in keys else col
            d.text((xx + 2, y + k * lh + 3), w_, font=f, fill=(0, 0, 0, 150)); d.text((xx, y + k * lh), w_, font=f, fill=c); xx += TL(w_ + ' ', f)

# --------------------------------------------------------------- 17. KRONİK (önerilen)
GOLD = (214, 178, 110); INK = (6, 9, 16); WHITE = (246, 244, 238)
def kronik(bg, bolum_no, bolum, cap, keys, extra=None, cx=0.5, cy=0.5):
    im = cover(bg, W, H, cx, cy); im = ImageEnhance.Color(im).enhance(0.85)
    c, m = grad(); im = Image.composite(c, im, m).convert('RGBA'); d = ImageDraw.Draw(im)
    # bölüm başlığı (sol üst)
    d.text((64, 96), f'BÖLÜM {bolum_no}', font=MS('Bold', 26), fill=GOLD); d.line([(64, 138), (150, 138)], fill=GOLD, width=3)
    d.text((64, 156), bolum, font=PF('Bold', 56), fill=WHITE)
    # konuşmacı: sağ üst daire + isim
    hd = circle_head(250, GOLD, 5); shadow(im, hd, (W - 64 - hd.width, 80)); d = ImageDraw.Draw(im)
    d.text((W - 64 - hd.width / 2, 80 + hd.height + 24), NAME, font=MS('ExtraBold', 28), fill=WHITE, anchor='mt')
    d.text((W - 64 - hd.width / 2, 80 + hd.height + 62), ROLE, font=MS('Medium', 22), fill=(200, 196, 186), anchor='mt')
    if extra: extra(im)
    d = ImageDraw.Draw(im)
    n = len(wrap(cap, MS('SemiBold', 52), 940)); words(d, 64, 1780 - n * 68, cap, MS('SemiBold', 52), keys, WHITE, GOLD)
    # bölüm ilerleme çizgisi
    for i in range(8):
        x = 64 + i * 122; d.rectangle([x, 1830, x + 110, 1836], fill=GOLD if i < bolum_no_int(bolum_no) else (70, 72, 80))
    d.text((W - 64, 1862), 'Kaynak: TBMM Genel Kurulu', font=MS('Medium', 22), fill=(150, 150, 160), anchor='rm')
    return im
def bolum_no_int(s): return {'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5, 'VI': 6, 'VII': 7, 'VIII': 8}[s]

def pattern_bg():                      # hutbe sahnesi: geometrik desen (kendi çizimimiz)
    im = Image.new('RGB', (W, H), (14, 26, 30)); d = ImageDraw.Draw(im)
    for y in range(-120, H + 120, 120):
        for x in range(-120, W + 120, 120):
            ox = 60 if (y // 120) % 2 else 0
            pts = [(x + ox + 60 * math.cos(math.radians(a)), y + 60 * math.sin(math.radians(a))) for a in range(0, 360, 45)]
            d.polygon(pts, outline=(40, 72, 74), width=2)
            d.polygon([(x + ox + 30 * math.cos(math.radians(a + 22.5)), y + 30 * math.sin(math.radians(a + 22.5))) for a in range(0, 360, 45)], outline=(60, 96, 90), width=2)
    g = Image.new('L', (W, H), 0); ImageDraw.Draw(g).ellipse([140, 300, 940, 1300], fill=255); g = g.filter(ImageFilter.GaussianBlur(160))
    return Image.composite(Image.new('RGB', (W, H), (70, 96, 84)), im, g.point(lambda v: v // 3))
def hutbe_extra(im):
    d = ImageDraw.Draw(im)
    d.text((W / 2, 760), '“Allah', font=PFI('Bold Italic', 120), fill=WHITE, anchor='mm')
    d.text((W / 2, 900), 'adaleti emreder.”', font=PFI('Bold Italic', 96), fill=GOLD, anchor='mm')
    d.text((W / 2, 1010), 'Cuma hutbesinde cemaate hatırlatılan söz', font=MS('Medium', 30), fill=(190, 200, 196), anchor='mm')

def timeline_bg():
    im = Image.new('RGB', (W, H), (10, 14, 24)); d = ImageDraw.Draw(im)
    for x in range(0, W, 60): d.line([(x, 0), (x, H)], fill=(16, 22, 36))
    return im
def timeline_extra(im):
    d = ImageDraw.Draw(im); y = 900
    d.text((64, 560), 'Türkiye ve Avrupa İnsan Hakları Sözleşmesi', font=MS('Bold', 34), fill=(190, 196, 210))
    d.line([(100, y), (980, y)], fill=(90, 96, 110), width=4)
    pts = [(170, '1954', 'Sözleşme onaylandı'), (540, '1987', 'Bireysel başvuru\nhakkı tanındı'), (890, '1990', 'Zorunlu yargı\nyetkisi kabul edildi')]
    for i, (x, yr, s) in enumerate(pts):
        c = GOLD if i == 1 else WHITE
        d.ellipse([x - 22, y - 22, x + 22, y + 22], fill=c); d.text((x, y - 70), yr, font=MS('Black', 92 if i == 1 else 72), fill=c, anchor='ms')
        for k, ln in enumerate(s.split('\n')): d.text((x, y + 60 + k * 40), ln, font=MS('SemiBold', 28), fill=(210, 212, 220), anchor='mt')
    d.text((64, 1200), 'Konuşmacının aktardığı tarihler', font=MS('Medium', 26), fill=(130, 136, 150))

def esit_extra(im):
    d = ImageDraw.Draw(im); cx, y = W / 2, 760
    d.line([(cx, y - 260), (cx, y + 160)], fill=GOLD, width=8); d.line([(cx - 330, y - 200), (cx + 330, y - 200)], fill=GOLD, width=8)
    for sx, t in [(-330, 'ULUSAL\nMAHKEME\nKARARLARI'), (330, 'AİHM\nKARARLARI')]:
        x = cx + sx; d.line([(x, y - 200), (x - 120, y + 20)], fill=GOLD, width=3); d.line([(x, y - 200), (x + 120, y + 20)], fill=GOLD, width=3)
        d.rectangle([x - 150, y + 20, x + 150, y + 230], fill=(246, 244, 238), outline=GOLD, width=4)
        ls = t.split('\n')
        for k, ln in enumerate(ls): d.text((x, y + 125 + (k - (len(ls) - 1) / 2) * 44), ln, font=MS('ExtraBold', 34), fill=INK, anchor='mm')
    d.text((cx, y + 330), '=', font=MS('Black', 120), fill=WHITE, anchor='mm')

SAHNE = [  # (dosya, bölüm, başlık, altyazı, anahtar kelimeler, arka plan, extra)
    ('01_adalet', 'I', 'Adalet', 'Böylesine çok kan ve gözyaşı dökülmesine sebep olmamıştır.', {'kan', 'gözyaşı'}, img('gonderi_60_baro_ne_istiyor/g_terazi.png'), None),
    ('02_fitrat', 'II', 'Adalet duygusu', 'İnsan adalet duygusuyla doğar. Adalet duygusunu insanın fıtratına yerleştiren…', {'adalet', 'duygusuyla', 'fıtratına'}, img('gonderi_motivasyon_yagmur/g3_omuz.png'), None),
    ('03_hutbe', 'III', 'İlahi emir', 'Cuma hutbesinde cemaate Allah’ın adaleti emrettiği hatırlatılır.', {'adaleti', 'emrettiği'}, pattern_bg(), hutbe_extra),
    ('04_yargi', 'IV', 'Yüce yargı', 'Temel hak ve özgürlüklerin güvencesi sadece ve sadece yüce yargıdır.', {'güvencesi', 'yüce', 'yargıdır.'}, img('gonderi_60_baro_ne_istiyor/g_kursu.png'), None),
    ('05_aihm', 'V', 'AİHM', '…hem de bu kabullere aykırı hareket etmesi mümkün değildir.', {'mümkün', 'değildir.'}, img('gonderi_60_baro_ne_istiyor/g_koridor.png'), None),
    ('06_kronoloji', 'VI', '1954 · 1987 · 1990', '1954’te sözleşmeyi onamış, 87’de bireysel başvuru hakkını tanımış…', {'1954’te', '87’de', '1990’da'}, timeline_bg(), timeline_extra),
    ('07_esitlik', 'VII', 'Hukuk devleti', 'Ulusal mahkemelerin kararlarını nasıl yerine getiriyorsa, AİHM kararlarını da yerine getirmek zorundadır.', {'AİHM', 'zorundadır.'}, img('gonderi_60_baro_ne_istiyor/g_dosyalar.png'), esit_extra),
    ('08_kisi', 'VIII', 'Karar', 'Kararın öznesi olan kişiye dair düşüncelerimizin burada bir anlamı yoktur.', {'anlamı', 'yoktur.'}, img('gonderi_60_baro_ne_istiyor/g_kapi.png'), None),
]

# --------------------------------------------------------------- 18. ARŞİV FİLM
def arsiv():
    bg = ImageOps.grayscale(cover(img('gonderi_60_baro_ne_istiyor/g_dosyalar.png'), W, H)).convert('RGB')
    bg = Image.blend(bg, Image.new('RGB', (W, H), (112, 86, 52)), 0.28)
    n = np.random.default_rng(3).normal(0, 22, (H, W, 1)); a = np.clip(np.array(bg, np.float32) + n, 0, 255).astype(np.uint8)
    im = Image.fromarray(a).convert('RGBA'); d = ImageDraw.Draw(im)
    for x0 in (0, W - 70):
        d.rectangle([x0, 0, x0 + 70, H], fill=(14, 12, 10))
        for y in range(20, H, 90): d.rounded_rectangle([x0 + 18, y, x0 + 52, y + 50], 6, fill=(210, 200, 180))
    v = Image.new('L', (W, H), 0); ImageDraw.Draw(v).ellipse([-200, -100, W + 200, H + 100], fill=255); v = v.filter(ImageFilter.GaussianBlur(180))
    im = Image.composite(im, Image.new('RGBA', (W, H), (10, 8, 6, 255)), v); d = ImageDraw.Draw(im)
    # oval kameo
    hw, hh = 270, 330; hd = ImageOps.grayscale(HEAD.resize((hw, hh))).convert('RGB'); hd = Image.blend(hd, Image.new('RGB', hd.size, (120, 92, 56)), 0.25)
    m = Image.new('L', (hw, hh), 0); ImageDraw.Draw(m).ellipse([0, 0, hw - 1, hh - 1], fill=255)
    fr = Image.new('RGBA', (hw + 28, hh + 28), (0, 0, 0, 0)); ImageDraw.Draw(fr).ellipse([0, 0, hw + 27, hh + 27], fill=(196, 160, 96, 255))
    fr.paste(hd, (14, 14), m); shadow(im, fr, (W - 110 - fr.width, 90)); d = ImageDraw.Draw(im)
    d.text((W - 110 - fr.width / 2, 90 + fr.height + 22), NAME, font=CR(32), fill=(240, 228, 200), anchor='mt')
    d.text((120, 400), '1987', font=CR(230), fill=(246, 236, 210))
    d.text((126, 640), 'Bireysel başvuru hakkı tanındı', font=CR(38, False), fill=(240, 228, 200))
    strip = Image.new('RGBA', (860, 200), (238, 228, 204, 255)); sd = ImageDraw.Draw(strip)
    for k, ln in enumerate(wrap('“87’de bireysel başvuru hakkını tanımış…”', CR(44), 800)): sd.text((30, 40 + k * 58), ln, font=CR(44), fill=(30, 24, 18))
    shadow(im, strip.rotate(-1.5, expand=True), (110, 1480)); d = ImageDraw.Draw(im)
    d.text((W / 2, 1860), 'Arşiv Film · siyah-beyaz/sepya, film greni, makara kenarları, daktilo tarihleri', font=MS('Medium', 22), fill=(200, 190, 170), anchor='mm')
    return im

# --------------------------------------------------------------- 19. KOLAJ
def torn(im, seed=1, amp=10):
    w, h = im.size; r = np.random.default_rng(seed); m = Image.new('L', (w, h), 0); d = ImageDraw.Draw(m)
    pts = [(x, amp * r.random()) for x in range(0, w, 14)] + [(w - amp * r.random(), y) for y in range(0, h, 14)] + \
          [(x, h - amp * r.random()) for x in range(w, 0, -14)] + [(amp * r.random(), y) for y in range(h, 0, -14)]
    d.polygon(pts, fill=255); o = im.convert('RGBA'); o.putalpha(m); return o
def kolaj():
    bg = Image.fromarray(np.clip(np.random.default_rng(2).normal(0, 6, (H, W, 1)) + np.array([236, 230, 216], np.float32), 0, 255).astype(np.uint8)).convert('RGBA')
    p1 = Image.new('RGB', (820, 760), (250, 250, 246)); p1.paste(cover(img('gonderi_60_baro_ne_istiyor/g_terazi.png'), 780, 720), (20, 20))
    shadow(bg, torn(p1, 4).rotate(3, expand=True, resample=Image.BICUBIC), (90, 420))
    hd = Image.new('RGB', (330, 330), (250, 250, 246)); hd.paste(HEAD.resize((300, 300)), (15, 15))
    shadow(bg, torn(hd, 7).rotate(-5, expand=True, resample=Image.BICUBIC), (W - 400, 70))
    d = ImageDraw.Draw(bg)
    d.polygon([(W - 300, 70), (W - 170, 60), (W - 165, 105), (W - 296, 115)], fill=(240, 226, 150, 200))
    lab = Image.new('RGB', (420, 90), (20, 20, 22)); ImageDraw.Draw(lab).text((210, 45), NAME, font=MS('Black', 40), fill=(250, 250, 246), anchor='mm')
    shadow(bg, torn(lab, 9, 6).rotate(2, expand=True), (W - 450, 400))
    for i, (s, y, a) in enumerate([('İNSAN', 1260, -2), ('ADALET DUYGUSUYLA', 1370, 1.5), ('DOĞAR.', 1480, -1)]):
        f = MS('Black', 84); w = int(TL(s, f)) + 60; L = Image.new('RGB', (w, 110), (250, 250, 246) if i != 1 else (250, 214, 60))
        ImageDraw.Draw(L).text((30, 55), s, font=f, fill=(16, 16, 18), anchor='lm'); shadow(bg, torn(L, 11 + i, 5).rotate(a, expand=True), (90, y))
    d = ImageDraw.Draw(bg); d.text((W / 2, 1860), 'Kolaj · yırtık kâğıt görseller, bantlı fotoğraf, kesik kâğıt şerit altyazılar', font=MS('Medium', 22), fill=(110, 104, 96), anchor='mm')
    return bg

# --------------------------------------------------------------- 20. CAM
def cam():
    src = img('gonderi_60_baro_ne_istiyor/g_koridor.png')
    bg = cover(src, W, H).filter(ImageFilter.GaussianBlur(30)); bg = Image.blend(bg, Image.new('RGB', (W, H), (10, 14, 28)), 0.45).convert('RGBA')
    card = cover(src, 900, 1000); m = Image.new('L', card.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, 899, 999], 48, fill=255)
    c = card.convert('RGBA'); c.putalpha(m); shadow(bg, c, (90, 380), 30, 180)
    def glass(box, r=36):
        x0, y0, x1, y1 = box; reg = bg.crop(box).filter(ImageFilter.GaussianBlur(24)); reg = Image.blend(reg.convert('RGB'), Image.new('RGB', reg.size, (255, 255, 255)), 0.16)
        mm = Image.new('L', reg.size, 0); ImageDraw.Draw(mm).rounded_rectangle([0, 0, reg.width - 1, reg.height - 1], r, fill=255)
        bg.paste(reg, (x0, y0), mm); ImageDraw.Draw(bg).rounded_rectangle(box, r, outline=(255, 255, 255, 110), width=2)
    glass((W - 330, 70, W - 60, 420))
    hd = HEAD.resize((230, 230)); mm = Image.new('L', (230, 230), 0); ImageDraw.Draw(mm).rounded_rectangle([0, 0, 229, 229], 30, fill=255); bg.paste(hd, (W - 310, 90), mm)
    d = ImageDraw.Draw(bg); d.text((W - 195, 340), NAME, font=MS('ExtraBold', 26), fill=(255, 255, 255), anchor='mt'); d.text((W - 195, 376), 'MHP', font=MS('Medium', 22), fill=(210, 216, 230), anchor='mt')
    d.text((64, 110), 'AİHM KARARLARI', font=MS('Black', 54), fill=(255, 255, 255)); d.text((64, 180), 'uygulanmalı mı?', font=MS('Medium', 40), fill=(200, 210, 230))
    glass((60, 1420, W - 60, 1700))
    words(d, 100, 1460, 'Bu kabullere aykırı hareket etmesi mümkün değildir.', MS('SemiBold', 54), {'mümkün', 'değildir.'}, (255, 255, 255), (140, 210, 255), mw=880)
    for i, s in enumerate(['AİHS', 'Bireysel başvuru', 'Hukuk devleti']):
        x = 64 + sum(TL(t, MS('Bold', 28)) + 70 for t in ['AİHS', 'Bireysel başvuru', 'Hukuk devleti'][:i]); w = TL(s, MS('Bold', 28)) + 50
        ov = Image.new('RGBA', bg.size, (0, 0, 0, 0)); ImageDraw.Draw(ov).rounded_rectangle([x, 1740, x + w, 1800], 30, fill=(255, 255, 255, 40), outline=(255, 255, 255, 140), width=2)
        bg.alpha_composite(ov); d = ImageDraw.Draw(bg); d.text((x + w / 2, 1770), s, font=MS('Bold', 28), fill=(255, 255, 255), anchor='mm')
    d.text((W / 2, 1870), 'Cam · buzlu cam paneller, yuvarlak köşeli kartlar, kavram çipleri', font=MS('Medium', 22), fill=(190, 200, 220), anchor='mm')
    return bg

if __name__ == '__main__':
    kr = []
    for fn, no, bl, cap, keys, bgim, ex in SAHNE:
        im = kronik(bgim, no, bl, cap, keys, ex).convert('RGB'); im.save(f'{OUT}/kronik_{fn}.jpg', quality=90); kr.append(im)
    ex = {'17 · KRONİK (önerim)': kr[4], '18 · ARŞİV FİLM': arsiv().convert('RGB'), '19 · KOLAJ': kolaj().convert('RGB'), '20 · CAM': cam().convert('RGB')}
    for k, v in ex.items(): v.save(f'{OUT}/tasarim_{k.split(" ")[0]}.jpg', quality=90)
    # genel bakış: 4 tasarım
    S = Image.new('RGB', (2160, 1560), (16, 16, 18)); d = ImageDraw.Draw(S)
    d.text((1080, 80), 'YENİ TASARIM ÖNERİLERİ · KONUŞMACI KÖŞEDE', font=MS('Black', 64), fill=(255, 255, 255), anchor='mm')
    for i, (k, v) in enumerate(ex.items()):
        x = 40 + i * 530; S.paste(v.resize((500, 889), Image.LANCZOS), (x, 160))
        d.text((x + 250, 1100), k, font=MS('Black', 40), fill=GOLD if i == 0 else (255, 255, 255), anchor='mm')
    notes = ['Belgesel bölümler, sinematik görseller,\naltın halkalı yuvarlak konuşmacı', 'Siyah-beyaz/sepya arşiv, film greni,\noval kameo, daktilo yılları',
             'Yırtık kâğıt kolaj, bantlı fotoğraf,\nkesik şerit altyazılar', 'Buzlu cam paneller, kart görseller,\nkavram çipleri']
    for i, n in enumerate(notes):
        for k, ln in enumerate(n.split('\n')): d.text((40 + i * 530 + 250, 1160 + k * 40), ln, font=MS('Medium', 26), fill=(170, 170, 180), anchor='mm')
    S.save(f'{OUT}/00_tasarim_onerileri.jpg', quality=90)
    # önerilen tasarım: 8 sahne storyboard
    T = Image.new('RGB', (2160, 2050), (16, 16, 18)); d = ImageDraw.Draw(T)
    d.text((1080, 70), 'KRONİK · SAHNE SAHNE (8 bölüm)', font=MS('Black', 60), fill=GOLD, anchor='mm')
    for i, im in enumerate(kr):
        x = 40 + (i % 4) * 530; y = 140 + (i // 4) * 960; T.paste(im.resize((500, 889), Image.LANCZOS), (x, y))
    T.save(f'{OUT}/00_kronik_storyboard.jpg', quality=90); print('ok')
