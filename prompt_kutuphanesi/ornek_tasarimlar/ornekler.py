"""Yeni tasarım örnekleri (henüz kullanılmamış 8 tarz). Her biri 1080x1920 örnek kare + genel bakış sayfası.
Örnek içerik: Asuman Birinci (eşi Eyüp Birinci'nin anlatımı) ve 60 Baro ortak açıklaması.
"""
import os, math, random
import numpy as np
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

D = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(D))
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
W, H = 1080, 1920
EYUP = Image.open(f'{D}/_eyup.jpg').convert('RGB')                 # kaynak videodan gerçek kare
BARO = f'{ROOT}/gonderi_60_baro_ne_istiyor'

@lru_cache(None)
def F(name, s, var=None):
    f = ImageFont.truetype(FD + name, s)
    if var: f.set_variation_by_name(var)
    return f
MS = lambda w, s: F('Montserrat.ttf', s, w)
PF = lambda w, s: F('Playfair.ttf', s, w)
PFI = lambda w, s: F('PlayfairI.ttf', s, w)
CR = lambda s, b=False: F('CourierPrime-Bold.ttf' if b else 'CourierPrime-Regular.ttf', s)
AN = lambda s: F('Anton-Regular.ttf', s)
CV = lambda s: F('Caveat.ttf', s, 'Bold')
TL = lambda s, f: ImageDraw.Draw(Image.new('L', (1, 1))).textlength(s, font=f)

def wrap(s, f, maxw):
    out, cur = [], ''
    for w_ in s.split():
        c = (cur + ' ' + w_).strip()
        if TL(c, f) <= maxw: cur = c
        else: out.append(cur); cur = w_
    return out + [cur]

def noise(size, amp, base, seed=1, blur=0):
    r = np.random.default_rng(seed).normal(0, amp, (size[1], size[0], 1))
    a = np.clip(np.array(base, np.float32)[None, None, :] + r, 0, 255).astype(np.uint8)
    im = Image.fromarray(a[:, :, 0] if a.shape[2] == 1 else a)
    return im.filter(ImageFilter.GaussianBlur(blur)) if blur else im

def cover(im, w, h, cy=0.5):
    s = max(w / im.width, h / im.height); im = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    x0 = (im.width - w) // 2; y0 = int((im.height - h) * cy); return im.crop((x0, y0, x0 + w, y0 + h))

def shadow(base, box, r=18, off=(10, 16), a=150):
    L = Image.new('RGBA', base.size, (0, 0, 0, 0))
    ImageDraw.Draw(L).rectangle([box[0] + off[0], box[1] + off[1], box[2] + off[0], box[3] + off[1]], fill=(0, 0, 0, a))
    base.alpha_composite(L.filter(ImageFilter.GaussianBlur(r)))

def paste_rot(base, im, xy, ang):
    im = im.convert('RGBA').rotate(ang, expand=True, resample=Image.BICUBIC)
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); sh.putalpha(im.getchannel('A').point(lambda v: int(v * 0.55)))
    sh = sh.filter(ImageFilter.GaussianBlur(12)); base.alpha_composite(sh, (xy[0] + 10, xy[1] + 16)); base.alpha_composite(im, xy)

# ---------------------------------------------------------------- 1. TUTANAK
def tutanak():
    bg = noise((W, H), 6, (233, 228, 214), 2).convert('RGBA'); d = ImageDraw.Draw(bg)
    INK = (34, 34, 40); RED = (178, 34, 38)
    d.rectangle([60, 60, W - 60, H - 60], outline=INK + (255,), width=3); d.rectangle([72, 72, W - 72, H - 72], outline=INK + (255,), width=1)
    d.text((W / 2, 150), 'KAYIT', font=CR(64, True), fill=INK, anchor='mm')
    d.text((W / 2, 210), 'Adalet Terazisi · Belge No: 2026/12-60', font=CR(30), fill=INK, anchor='mm')
    d.line([(110, 260), (W - 110, 260)], fill=INK, width=2)
    rows = [('KONU', 'Hak ihlali kararları'), ('TARAF', '60 baro (ortak açıklama)'), ('TARİH', '21 Aralık 2026'), ('KAYNAK', 'İzmir Barosu')]
    y = 300
    for k, v in rows:
        d.text((110, y), f'{k}:', font=CR(34, True), fill=INK); d.text((330, y), v, font=CR(34), fill=INK)
        d.line([(330, y + 44), (W - 110, y + 44)], fill=(120, 116, 108), width=1); y += 70
    d.text((110, y + 40), 'TALEPLER', font=CR(40, True), fill=RED); y += 110
    T = ['Hak ihlali kararlarına rağmen cezaevinde tutulanlar derhal serbest bırakılsın.',
         'Yeniden yargılamalar başlatılsın, infazlar durdurulsun.',
         'Kararları uygulamayan yargı mensupları hakkında adli ve disiplin soruşturması açılsın.',
         'Sorumlular tedbiren görevden uzaklaştırılsın.']
    for i, s in enumerate(T):
        d.text((110, y), f'{i + 1}.', font=CR(38, True), fill=INK)
        for j, ln in enumerate(wrap(s, CR(36), 800)):
            d.text((170, y + j * 50), ln, font=CR(36), fill=INK)
        y += 50 * len(wrap(s, CR(36), 800)) + 34
    # damga
    st = Image.new('RGBA', (620, 230), (0, 0, 0, 0)); sd = ImageDraw.Draw(st)
    sd.rounded_rectangle([8, 8, 612, 222], 18, outline=RED + (235,), width=10)
    sd.text((310, 88), 'ORTAK AÇIKLAMA', font=CR(56, True), fill=RED + (235,), anchor='mm')
    sd.text((310, 160), '60 BARO · 21.12.2026', font=CR(40, True), fill=RED + (235,), anchor='mm')
    m = noise(st.size, 70, (180,), 5).convert('L').point(lambda v: 255 if v > 120 else 70)
    st.putalpha(Image.composite(st.getchannel('A'), Image.new('L', st.size, 0), m))
    st = st.rotate(-9, expand=True, resample=Image.BICUBIC); bg.alpha_composite(st, (360, 1420))
    d.text((110, 1780), 'Kaynak: İzmir Barosu’nun 21.12.2026 tarihli açıklaması', font=CR(26), fill=(90, 86, 80))
    return bg

# ---------------------------------------------------------------- 2. RAKAM
def rakam():
    bg = Image.new('RGBA', (W, H), (10, 10, 12, 255)); d = ImageDraw.Draw(bg); RED = (230, 40, 50); G = (150, 150, 158)
    d.text((70, 120), 'ASUMAN BİRİNCİ', font=MS('ExtraBold', 40), fill=(255, 255, 255))
    d.text((70, 176), 'Eşi Eyüp Birinci’nin aktardığı tablo', font=MS('Medium', 32), fill=G)
    d.line([(70, 250), (W - 70, 250)], fill=(60, 60, 66), width=2)
    d.text((70, 300), 'HEMOGLOBİN', font=MS('Bold', 36), fill=RED)
    d.text((40, 290), '6', font=MS('Black', 720), fill=(255, 255, 255))
    d.text((520, 760), 'değerine', font=MS('SemiBold', 56), fill=G); d.text((520, 830), 'düştü.', font=MS('ExtraBold', 76), fill=(255, 255, 255))
    rows = [('9 GÜN', 'yemek yiyemediği süre', 0.75), ('8 ARALIK', 'kan kusma nedeniyle sevk', 0.25), ('15 ARALIK', 'tedavi bitmeden cezaevine dönüş', 0.5)]
    y = 1150
    for big, small, p in rows:
        d.text((70, y), big, font=MS('Black', 82), fill=(255, 255, 255)); d.text((70, y + 100), small, font=MS('Medium', 34), fill=G)
        d.rectangle([600, y + 40, W - 70, y + 52], fill=(40, 40, 46)); d.rectangle([600, y + 40, 600 + int((W - 670) * p), y + 52], fill=RED)
        y += 200
    d.text((70, 1820), 'Animasyon: rakamlar sayaç gibi sayarak gelir, çubuklar dolar.', font=MS('Medium', 26), fill=(90, 90, 98))
    return bg

# ---------------------------------------------------------------- 3. MANİFESTO
def manifesto():
    bg = Image.new('RGBA', (W, H), (250, 248, 242, 255)); d = ImageDraw.Draw(bg); K = (12, 12, 14); RED = (214, 30, 42)
    d.text((70, 120), '“', font=AN(300), fill=RED)
    words = [('YAŞAM', K, 290), ('HAKKI', K, 290), ('ERTELE', (255, 255, 255), 270), ('NEMEZ.', K, 270)]
    y = 380
    for s, c, sz in words:
        f = AN(sz); bb = d.textbbox((70, y), s, font=f)
        if c == (255, 255, 255): d.rectangle([50, bb[1] - 20, bb[2] + 30, bb[3] + 20], fill=RED)
        d.text((70, y), s, font=f, fill=c); y += int(sz * 0.98)
    d.text((70, 1620), '“Hastaneye ulaşmak bir dert, doktora ulaşmak bir dert,', font=MS('SemiBold', 32), fill=K)
    d.text((70, 1666), 'ilaçlara ulaşmak bir dert.”', font=MS('SemiBold', 32), fill=K)
    d.text((70, 1730), '— Eyüp Birinci, Asuman Birinci’nin eşi', font=MS('Medium', 28), fill=(110, 108, 104))
    d.text((70, 1820), 'Kelimeler ritimle tek tek ekrana çarpar; görsel yok, yalnızca tipografi.', font=MS('Medium', 24), fill=(150, 146, 140))
    return bg

# ---------------------------------------------------------------- 4. MEKTUP
def mektup():
    bg = noise((W, H), 10, (52, 36, 26), 3, 1).convert('RGBA')
    g = Image.new('L', (W, H)); ImageDraw.Draw(g).ellipse([-200, 200, W + 200, H - 100], fill=255); g = g.filter(ImageFilter.GaussianBlur(200))
    bg = Image.composite(bg, Image.new('RGBA', (W, H), (14, 9, 6, 255)), g)
    P = noise((880, 1240), 5, (244, 238, 222), 4).convert('RGBA'); pd = ImageDraw.Draw(P); BL = (28, 44, 96)
    for yy in range(200, 1200, 74): pd.line([(50, yy), (830, yy)], fill=(160, 184, 214, 255), width=2)
    pd.line([(110, 0), (110, 1240)], fill=(220, 120, 120, 255), width=2)
    pd.text((130, 60), 'Aralık 2026', font=CV(56), fill=BL)
    txt = ['Tedaviyi reddetmiyoruz.', 'Endişelerimizin', 'giderilmesini istiyoruz.', 'Adam gibi tedavinin', 'tamamlanmasını', 'istiyoruz.', '', 'En doğal hakkı:', 'yaşam hakkı.']
    for i, s in enumerate(txt): pd.text((135, 190 + i * 74), s, font=CV(66), fill=BL, anchor='ls')
    pd.text((480, 1050), '— Eyüp Birinci', font=CV(64), fill=BL)
    paste_rot(bg, P, (70, 330), 2.5)
    d = ImageDraw.Draw(bg)
    d.rounded_rectangle([700, 300, 760, 440], 26, outline=(180, 184, 190, 255), width=8)
    d.text((W / 2, 140), 'Bir eşin sözleri', font=PFI('Bold Italic', 70), fill=(244, 230, 206), anchor='mm')
    d.text((W / 2, 220), 'Asuman Birinci için', font=MS('SemiBold', 34), fill=(200, 180, 156), anchor='mm')
    d.text((W / 2, 1800), 'Konuşmadaki cümleler el yazısıyla satır satır yazılır.', font=MS('Medium', 26), fill=(170, 150, 128), anchor='mm')
    d.text((W / 2, 1840), 'Sözler videodaki konuşmadan alınmıştır.', font=MS('Medium', 26), fill=(170, 150, 128), anchor='mm')
    return bg

# ---------------------------------------------------------------- 5. PANO
def pano():
    bg = noise((W, H), 22, (164, 118, 74), 6, 1.2).convert('RGBA'); d = ImageDraw.Draw(bg)
    strip = Image.new('RGBA', (760, 130), (250, 248, 240, 255)); sd = ImageDraw.Draw(strip)
    sd.text((380, 65), 'ASUMAN BİRİNCİ DOSYASI', font=CR(52, True), fill=(20, 20, 24), anchor='mm')
    paste_rot(bg, strip, (150, 90), 1.5)
    pol = Image.new('RGBA', (560, 600), (250, 250, 246, 255)); pol.paste(cover(EYUP, 500, 460, 0.2), (30, 30))
    ImageDraw.Draw(pol).text((280, 545), 'Eyüp Birinci (eşi)', font=CV(52), fill=(30, 30, 40), anchor='mm')
    paste_rot(bg, pol, (250, 300), -3)
    cards = [((60, 1000), '8 ARALIK', 'Kan kusma nedeniyle hastaneye sevk', 4), ((560, 960), '11 ARALIK', 'Antalya Şehir Hastanesi’ne yatış', -3),
             ((80, 1380), '15 ARALIK', 'Tedavi tamamlanmadan cezaevine dönüş', -2), ((570, 1340), '23 ARALIK', 'Görüşte: “İyice erimiş, bitmiş durumda”', 3)]
    pins = [(530, 880)]
    for (x, y), t, s, a in cards:
        c = Image.new('RGBA', (440, 300), (252, 250, 236, 255)); cd = ImageDraw.Draw(c)
        for yy in range(110, 300, 46): cd.line([(20, yy), (420, yy)], fill=(170, 196, 220, 255), width=2)
        cd.rectangle([0, 0, 440, 8], fill=(200, 40, 46, 255))
        cd.text((24, 30), t, font=CR(44, True), fill=(180, 30, 36))
        for j, ln in enumerate(wrap(s, CV(44), 390)): cd.text((24, 100 + j * 46), ln, font=CV(44), fill=(30, 36, 70))
        paste_rot(bg, c, (x, y), a); pins.append((x + 220, y + 24))
    d = ImageDraw.Draw(bg)
    for a_, b_ in [(0, 1), (1, 2), (2, 3), (3, 4), (0, 2)]:
        d.line([pins[a_], pins[b_]], fill=(196, 20, 30, 255), width=5)
    for x, y in pins:
        d.ellipse([x - 16, y - 16, x + 16, y + 16], fill=(200, 26, 36, 255)); d.ellipse([x - 7, y - 10, x + 1, y - 2], fill=(255, 160, 160, 255))
    tag = Image.new('RGBA', (900, 150), (16, 16, 18, 235)); td = ImageDraw.Draw(tag)
    td.text((40, 45), 'Kamera kartlar arasında ipi takip eder;', font=MS('SemiBold', 32), fill=(255, 255, 255), anchor='lm')
    td.text((40, 100), 'konuşma bölümleri polaroidin içinde oynar.', font=MS('SemiBold', 32), fill=(255, 255, 255), anchor='lm')
    bg.alpha_composite(tag, (90, 1720))
    return bg

# ---------------------------------------------------------------- 6. KARŞILAŞTIRMA
def karsilastirma():
    bg = Image.new('RGBA', (W, H), (0, 0, 0, 255))
    top = cover(Image.open(f'{BARO}/g_terazi.png').convert('RGB'), W, 960, 0.45)
    bot = cover(Image.open(f'{BARO}/g_kapi.png').convert('RGB'), W, 960, 0.5)
    top = Image.blend(top, Image.new('RGB', top.size, (16, 40, 86)), 0.5); bot = Image.blend(bot, Image.new('RGB', bot.size, (96, 14, 20)), 0.55)
    bg.paste(top, (0, 0)); bg.paste(bot, (0, 960)); d = ImageDraw.Draw(bg)
    d.rectangle([0, 950, W, 970], fill=(255, 255, 255))
    d.ellipse([W / 2 - 90, 870, W / 2 + 90, 1050], fill=(255, 255, 255)); d.text((W / 2, 962), 'VS', font=AN(90), fill=(10, 10, 12), anchor='mm')
    d.text((70, 120), 'KARAR', font=AN(150), fill=(255, 255, 255))
    d.text((70, 320), 'Hak ihlali kararı verildi.', font=MS('Bold', 52), fill=(255, 255, 255))
    d.text((70, 390), 'Tayfun Kahraman hakkında', font=MS('Medium', 38), fill=(200, 214, 240))
    d.text((70, 1110), 'UYGULAMA', font=AN(150), fill=(255, 255, 255))
    d.text((70, 1310), 'Barolara göre karar', font=MS('Bold', 52), fill=(255, 255, 255))
    d.text((70, 1380), 'uygulanmadı.', font=MS('Bold', 52), fill=(255, 255, 255))
    d.text((70, 1460), '60 baronun 21.12.2026 tarihli ortak açıklaması', font=MS('Medium', 34), fill=(244, 200, 200))
    d.text((70, 1830), 'Ekran ikiye bölünür: üstte söylenen/karar, altta yaşanan.', font=MS('Medium', 26), fill=(240, 200, 200))
    return bg

# ---------------------------------------------------------------- 7. TAKVİM
def takvim():
    bg = Image.new('RGBA', (W, H), (236, 232, 224, 255)); d = ImageDraw.Draw(bg); K = (24, 24, 28); RED = (200, 30, 40)
    pg = Image.new('RGBA', (900, 640), (255, 255, 255, 255)); pd = ImageDraw.Draw(pg)
    pd.rectangle([0, 0, 900, 150], fill=RED + (255,)); pd.text((450, 78), 'ARALIK 2026', font=MS('ExtraBold', 70), fill=(255, 255, 255), anchor='mm')
    pd.text((450, 380), '23', font=MS('Black', 330), fill=K, anchor='mm'); pd.text((450, 590), 'ÇARŞAMBA', font=MS('Bold', 46), fill=(120, 120, 126), anchor='mm')
    for x in range(60, 900, 70): pd.ellipse([x - 12, -12, x + 12, 12], fill=(236, 232, 224, 255))
    shadow(bg, (90, 110, 990, 750)); bg.alpha_composite(pg, (90, 110)); d = ImageDraw.Draw(bg)
    gx, gy, cw, ch = 90, 860, 128, 96
    for i, s in enumerate(['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz']): d.text((gx + i * cw + cw / 2, gy), s, font=MS('Bold', 30), fill=(120, 120, 126), anchor='mm')
    marks = {8: 'Sevk', 11: 'Yatış', 15: 'Cezaevine dönüş', 23: 'Görüş'}
    for day in range(1, 32):
        idx = day + 0; col = (idx) % 7; row = (idx) // 7          # 1 Aralık 2026 Salı
        x = gx + col * cw + cw / 2; y = gy + 70 + row * ch
        if day <= 23: d.line([(x - 28, y - 28), (x + 28, y + 28)], fill=(200, 30, 40, 110), width=4); d.line([(x - 28, y + 28), (x + 28, y - 28)], fill=(200, 30, 40, 110), width=4)
        if day in marks: d.ellipse([x - 40, y - 40, x + 40, y + 40], outline=RED, width=6)
        d.text((x, y), str(day), font=MS('Bold' if day in marks else 'Medium', 40), fill=K if day <= 23 else (170, 170, 176), anchor='mm')
    y = 1500
    for k, v in marks.items():
        d.ellipse([90, y - 14, 118, y + 14], fill=RED); d.text((140, y), f'{k} Aralık', font=MS('ExtraBold', 38), fill=K, anchor='lm')
        d.text((400, y), v, font=MS('Medium', 38), fill=(70, 70, 76), anchor='lm'); y += 66
    d.text((90, 1800), 'Sayfalar koparak günler akar; işaretli günlerde konuşma girer.', font=MS('Medium', 26), fill=(120, 116, 110))
    return bg

# ---------------------------------------------------------------- 8. MONİTÖR (sağlık)
def monitor():
    bg = Image.new('RGBA', (W, H), (4, 14, 16, 255)); d = ImageDraw.Draw(bg); GR = (60, 255, 150); AM = (255, 190, 60); RD = (255, 70, 80)
    for x in range(0, W, 40): d.line([(x, 0), (x, H)], fill=(10, 34, 36), width=1)
    for y in range(0, H, 40): d.line([(0, y), (W, y)], fill=(10, 34, 36), width=1)
    d.text((60, 90), 'HASTA MAHPUS · ACİL TEDAVİ ÇAĞRISI', font=MS('Bold', 32), fill=GR)
    d.text((60, 140), 'Asuman Birinci', font=MS('ExtraBold', 76), fill=(240, 255, 246))
    d.text((60, 236), 'Eşi Eyüp Birinci’nin aktardığı bilgiler', font=MS('Medium', 32), fill=(120, 170, 150))
    pts = []; base = 470
    for x in range(0, W, 3):
        ph = (x % 270) / 270; yv = 0
        if 0.30 < ph < 0.33: yv = -40
        elif 0.33 < ph < 0.36: yv = 150
        elif 0.36 < ph < 0.40: yv = -170
        elif 0.40 < ph < 0.43: yv = 40
        elif 0.55 < ph < 0.65: yv = -30 * math.sin((ph - 0.55) / 0.1 * math.pi)
        pts.append((x, base + yv))
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(L).line(pts, fill=GR + (255,), width=6)
    bg.alpha_composite(L.filter(ImageFilter.GaussianBlur(8))); bg.alpha_composite(L); d = ImageDraw.Draw(bg)
    boxes = [('HEMOGLOBİN', '6', RD), ('MİDE KANAMASI', 'DEVAM EDİYOR', RD), ('YEMEK BORUSU', 'YIRTIK', AM), ('BÖBREK', 'YETMEZLİK BAŞLANGICI', AM), ('KARACİĞER', 'SORUNLAR', AM), ('BESLENME', '9 GÜNDÜR YOK', AM)]
    for i, (k, v, c) in enumerate(boxes):
        x = 60 + (i % 2) * 490; y = 700 + (i // 2) * 290
        d.rectangle([x, y, x + 470, y + 260], outline=c, width=3)
        d.text((x + 26, y + 26), k, font=MS('Bold', 30), fill=c)
        f = MS('Black', 120) if len(v) < 4 else MS('ExtraBold', 44)
        for j, ln in enumerate(wrap(v, f, 420)): d.text((x + 26, y + 90 + j * 56), ln, font=f, fill=(240, 255, 246))
    d.text((60, 1600), '“Tedavinin tamamlanmasını istiyoruz.”', font=MS('Bold', 44), fill=(240, 255, 246))
    d.text((60, 1660), '— Eyüp Birinci', font=MS('Medium', 32), fill=(120, 170, 150))
    d.text((60, 1820), 'EKG çizgisi akar, kutular tek tek yanar; konuşma alt bölümde oynar.', font=MS('Medium', 26), fill=(80, 130, 110))
    return bg

DES = [('tutanak', 'TUTANAK', 'Resmî kayıt · ciddi', tutanak, (178, 34, 38)), ('rakam', 'RAKAM', 'Veri · çarpıcı', rakam, (230, 40, 50)),
       ('manifesto', 'MANİFESTO', 'Kinetik tipografi', manifesto, (214, 30, 42)), ('mektup', 'MEKTUP', 'El yazısı · duygusal', mektup, (200, 150, 90)),
       ('pano', 'PANO', 'Soruşturma panosu', pano, (196, 20, 30)), ('karsilastirma', 'KARŞILAŞTIRMA', 'Bölünmüş ekran', karsilastirma, (90, 140, 230)),
       ('takvim', 'TAKVİM', 'Gün gün süreç', takvim, (200, 30, 40)), ('monitor', 'MONİTÖR', 'Hasta mahpus · sağlık', monitor, (60, 220, 140))]

if __name__ == '__main__':
    ims = []
    for i, (k, n, s, fn, c) in enumerate(DES, 9):
        im = fn().convert('RGB'); im.save(f'{os.path.dirname(D)}/tasarim_{i}_{k}.png'); ims.append((n, s, im, c)); print('ok', k)
    # genel bakış: 4x2
    S = Image.new('RGB', (2160, 2560), (16, 16, 18)); d = ImageDraw.Draw(S)
    d.text((1080, 110), 'YENİ TASARIM ÖRNEKLERİ', font=MS('Black', 96), fill=(255, 255, 255), anchor='mm')
    d.text((1080, 200), 'Henüz kullanılmamış 8 tarz · Tasarım 9–16', font=MS('Medium', 40), fill=(160, 160, 170), anchor='mm')
    tw, th = 450, 800
    for i, (n, s, im, c) in enumerate(ims):
        x = 60 + (i % 4) * 520; y = 290 + (i // 4) * 1120
        d.rectangle([x - 8, y - 8, x + tw + 8, y + th + 8], fill=c); S.paste(im.resize((tw, th), Image.LANCZOS), (x, y))
        d.text((x + tw / 2, y + th + 70), f'{i + 9}. {n}', font=MS('Black', 54), fill=(255, 255, 255), anchor='mm')
        d.text((x + tw / 2, y + th + 140), s, font=MS('SemiBold', 38), fill=c, anchor='mm')
    S.save(f'{os.path.dirname(D)}/tasarim_00_yeni_ornekler.png'); print('sheet')
