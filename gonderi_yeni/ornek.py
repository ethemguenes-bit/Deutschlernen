"""Yeni tasarım önerisi: 'Liste' (sivil ölüm) – örnek kareler."""
import os, sys, numpy as np
sys.path.insert(0, '/home/user/Deutschlernen/gonderi_feti_yildiz')
from tasarim_ornekleri import MS, PF, CR, TL, wrap, W, H
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageOps
D = os.path.dirname(os.path.abspath(__file__))
PAPER = (238, 235, 227); INK = (22, 22, 24); RED = (196, 30, 36); GREY = (150, 148, 142)
NAME, ROLE = '[AD SOYAD]', '[Parti] · TBMM Genel Kurulu'
def liste(off):
    im = Image.new('RGB', (W, H), PAPER); d = ImageDraw.Draw(im); r = np.random.default_rng(5)
    for k in range(-2, 60):
        y = k * 40 - off % 40; n = k + int(off // 40) + 1
        d.text((40, y), f'{n:>4}.', font=CR(24, False), fill=(185, 182, 175))
        x = 120
        for _ in range(3):
            w = int(r.integers(90, 260)); d.rectangle([x, y + 8, x + w, y + 26], fill=(205, 202, 195)); x += w + 30
            if x > W - 60: break
    return im
def speaker(path, gray=0.0, alpha=1.0):
    s = Image.open(path).convert('RGB').crop((340, 0, 940, 640)).resize((900, 960), Image.LANCZOS)
    if gray: s = Image.blend(s, ImageOps.grayscale(s).convert('RGB'), gray)
    return s
def base(path, off=0, gray=0.0, ghost=0.0):
    im = liste(off).convert('RGBA'); d = ImageDraw.Draw(im)
    s = speaker(path, gray); fr = Image.new('RGBA', (s.width + 24, s.height + 24), (255, 255, 255, 255)); fr.paste(s, (12, 12))
    if ghost: fr.putalpha(int(255 * (1 - ghost)))
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); sh.paste((0, 0, 0, 90), (90 + 10, 300 + 16), fr.getchannel('A')); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)))
    im.alpha_composite(fr, (78, 300)); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 250], fill=PAPER + (255,))
    d.rectangle([64, 70, 64 + 16, 70 + 16], fill=RED); d.text((92, 64), 'KHK · SİVİL ÖLÜM', font=MS('Bold', 30), fill=RED)
    d.text((64, 110), NAME, font=MS('Black', 62), fill=INK); d.text((64, 186), ROLE, font=MS('Medium', 30), fill=(90, 88, 84))
    return im
def sub(d, s, keys, y=1350):
    f = MS('ExtraBold', 58)
    for k, ln in enumerate(wrap(s, f, 950)):
        x = 64; yy = y + k * 80
        for w_ in ln.split():
            tw = TL(w_, f)
            if w_.strip('.,!?') in keys: d.rectangle([x - 6, yy + 8, x + tw + 6, yy + 70], fill=RED)
            d.text((x, yy), w_, font=f, fill=(255, 255, 255) if w_.strip('.,!?') in keys else INK); x += tw + TL(' ', f)
def stamp(im, txt, xy, rot=-8, size=74):
    f = MS('Black', size); w = int(TL(txt, f)) + 60; L = Image.new('RGBA', (w, size + 50), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    d.rounded_rectangle([3, 3, w - 4, size + 46], 10, outline=RED + (235,), width=7); d.text((w / 2, (size + 50) / 2), txt, font=f, fill=RED + (235,), anchor='mm')
    n = (np.random.default_rng(1).random((L.height, L.width)) > 0.18).astype(np.uint8) * 255; a = np.array(L.getchannel('A')) * (n // 255); L.putalpha(Image.fromarray(a.astype(np.uint8)))
    im.alpha_composite(L.rotate(rot, expand=True, resample=Image.BICUBIC), xy)
def foot(d): d.text((W - 64, 1870), 'Görüntü: TBMM Genel Kurulu', font=MS('Medium', 22), fill=GREY, anchor='rm')
F = []
im = base(f'{D}/_k25.png', 0); d = ImageDraw.Draw(im)                  # 0. kare hook
d.rectangle([0, 1250, W, 1640], fill=INK + (255,)); f = MS('Black', 76)
for k, ln in enumerate(['“Bir gecede işinden,', 'aşından, eşinden', 'koparılan on binlerce', 'insan”']): d.text((64, 1270 + k * 88), ln, font=f, fill=(255, 255, 255) if k < 3 else RED)
foot(d); F.append(('0 · Hook', im))
im = base(f'{D}/_k47.png', 900); d = ImageDraw.Draw(im); sub(d, 'Hakkında yargı kararı olmayan ya da beraat ettiği hâlde işine dönemeyen insanlar var.', {'beraat', 'dönemeyen'})
stamp(im, 'BERAAT ETTİ', (110, 1060), -7); foot(d); F.append(('Damga', im))
im = base(f'{D}/_k79.png', 1800, gray=1.0, ghost=0.65); d = ImageDraw.Draw(im); sub(d, 'Onları sivil ölüme terk edip hayalete çevirip görünmez kılmak istiyorsunuz.', {'sivil', 'ölüme', 'görünmez'})
foot(d); F.append(('Hayalet', im))
im = base(f'{D}/_k97.png', 2600); d = ImageDraw.Draw(im)
for k, (s, c) in enumerate([('KHK zulmüne son verilmeli.', INK), ('İnfaz düzenlemesi KHK mağdurlarını da kapsamalı.', RED)]):
    y = 1330 + k * 200; d.rectangle([64, y, W - 64, y + 170], fill=c + (255,))
    for j, ln in enumerate(wrap(s, MS('ExtraBold', 52), 880)): d.text((100, y + 30 + j * 64), ln, font=MS('ExtraBold', 52), fill=(255, 255, 255))
foot(d); F.append(('Talep', im))
S = Image.new('RGB', (2160, 1100), (20, 20, 22)); dd = ImageDraw.Draw(S)
dd.text((1080, 60), 'ÖNERİ · TASARIM 18 – LİSTE (SİVİL ÖLÜM)', font=MS('Black', 56), fill=(255, 255, 255), anchor='mm')
for i, (t, im) in enumerate(F):
    S.paste(im.convert('RGB').resize((500, 889), Image.LANCZOS), (40 + i * 530, 120)); dd.text((290 + i * 530, 1050), t, font=MS('Bold', 36), fill=(230, 200, 120), anchor='mm')
S.save(f'{D}/oneri_liste.jpg', quality=90); print('ok')
