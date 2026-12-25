"""Tasarım 18 – Çift Tanık örnek kareleri (kendi görüntülerimiz, yer tutucu metin)."""
import sys, numpy as np
sys.path.insert(0, '/home/user/Deutschlernen/gonderi_feti_yildiz')
from tasarim_ornekleri import PF, MS, TL, W, H, cover, img
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
OUT = '/home/user/Deutschlernen/prompt_kutuphanesi/'; SCR = '/tmp/claude-0/s/176994638755/scratchpad/'
NAVY = (14, 26, 52); RED = (206, 22, 34); WH = (255, 255, 255)
def bg(rel):
    b = cover(img(rel), W, H).filter(ImageFilter.GaussianBlur(6)); b = ImageEnhance.Color(b).enhance(0.35)
    b = Image.blend(b, Image.new('RGB', (W, H), (20, 34, 70)), 0.55); return b.convert('RGBA')
def crack(im, seed):
    r = np.random.default_rng(seed); d = ImageDraw.Draw(im); cx, cy = r.integers(200, 880), r.integers(500, 1400)
    for _ in range(11):
        a = r.uniform(0, 6.28); x, y = cx, cy
        for _ in range(6):
            a += r.uniform(-0.5, 0.5); L = r.uniform(60, 180); nx, ny = x + L * np.cos(a), y + L * np.sin(a)
            d.line([(x, y), (nx, ny)], fill=(255, 255, 255, 150), width=2); x, y = nx, ny
def circle(im, face, y=300, s=420):
    f = cover(face, s, s, 0.5, 0.3); m = Image.new('L', (s * 4, s * 4), 0); ImageDraw.Draw(m).ellipse([0, 0, s * 4, s * 4], fill=255); m = m.resize((s, s), Image.LANCZOS)
    ring = Image.new('RGBA', (s + 16, s + 16), (0, 0, 0, 0)); ImageDraw.Draw(ring).ellipse([0, 0, s + 15, s + 15], fill=WH + (255,)); ring.paste(f, (8, 8), m)
    im.alpha_composite(ring, ((W - s - 16) // 2, y))
def box(d, cx, y, lines, f, pad=26, fill=NAVY, col=WH, red_bottom=True):
    w = max(TL(l, f) for l in lines) + 2 * pad; h = len(lines) * f.size * 1.12 + pad
    d.rectangle([cx - w / 2, y, cx + w / 2, y + h], fill=fill + (245,))
    if red_bottom: d.rectangle([cx - w / 2, y + h - 6, cx + w / 2, y + h], fill=RED + (255,))
    for k, l in enumerate(lines): d.text((cx, y + pad / 2 + k * f.size * 1.12 + f.size * 0.55), l, font=f, fill=col, anchor='mm')
    return y + h
def redword(d, cx, y, s, size=120):
    f = PF('Black', size); w = TL(s, f) + 50; d.rectangle([cx - w / 2, y, cx + w / 2, y + size * 1.25], fill=RED + (255,)); d.text((cx, y + size * 0.62), s, font=f, fill=WH, anchor='mm')
    return y + size * 1.25
def logo(d):
    d.ellipse([50, 1720, 130, 1800], outline=WH, width=4); d.line([(90, 1738), (90, 1784)], fill=WH, width=4); d.line([(68, 1746), (112, 1746)], fill=WH, width=4)
    for x in (68, 112): d.line([(x, 1746), (x - 10, 1766)], fill=WH, width=2); d.line([(x, 1746), (x + 10, 1766)], fill=WH, width=2); d.arc([x - 12, 1756, x + 12, 1776], 0, 180, fill=WH, width=3)
    d.line([(78, 1786), (102, 1786)], fill=WH, width=4)
    d.text((150, 1742), 'ADALET', font=MS('Black', 34), fill=WH, anchor='lm'); d.text((150, 1780), 'TERAZİSİ', font=MS('Black', 34), fill=WH, anchor='lm')
def tanik(face, bgrel, head, name, role, w1, red, w2, en, seed):
    im = bg(bgrel); crack(im, seed); d = ImageDraw.Draw(im)
    box(d, W / 2, 110, head, PF('Black', 54)); circle(im, face, 300); d = ImageDraw.Draw(im)
    y = box(d, W / 2, 700, [name], PF('Black', 40), pad=18, red_bottom=False)
    d.text((W / 2, y + 6), role, font=PF('Bold', 30), fill=WH, anchor='mt')
    d.text((W / 2, 920), w1, font=PF('Black', 74), fill=WH, anchor='mm', stroke_width=3, stroke_fill=(0, 0, 0))
    y = redword(d, W / 2, 990, red); d.text((W / 2, y + 70), w2, font=PF('Black', 74), fill=WH, anchor='mm', stroke_width=3, stroke_fill=(0, 0, 0))
    d.text((W / 2, y + 190), en, font=PF('Bold', 36), fill=(230, 230, 236), anchor='mm', stroke_width=2, stroke_fill=(0, 0, 0)); logo(d); return im
eyup = Image.open(SCR + 'eyup.png').convert('RGB'); khk = Image.open('/home/user/Deutschlernen/gonderi_khk_sivil_olum/_k47.png').convert('RGB').crop((440, 0, 840, 400))
a = tanik(eyup, 'gonderi_60_baro_ne_istiyor/g_koridor.png', ['[TANIK 1 BAŞLIĞI]', 'EŞİ HASTANEDEN GERİ GÖNDERİLDİ'], 'EYÜP BİRİNCİ', 'Asuman Birinci’nin eşi', 'Hemoglobini', '6’YA', 'düşmüş.', 'Her hemoglobin dropped to 6.', 3)
b = tanik(khk, 'gonderi_60_baro_ne_istiyor/g_dosyalar.png', ['[TANIK 2 BAŞLIĞI]', 'BERAAT ETTİ, İŞİNE DÖNEMEDİ'], '[AD SOYAD]', 'Milletvekili, TBMM', 'Beraat ettiği hâlde', 'İŞİNE', 'dönemeyenler var.', 'Acquitted, yet still out of work.', 5)
c = bg('gonderi_60_baro_ne_istiyor/g_terazi.png'); crack(c, 8); d = ImageDraw.Draw(c)
d.text((W / 2, 560), '[Taraf A]’ya', font=PF('Black', 74), fill=WH, anchor='mm'); y = redword(d, W / 2, 620, '19 GÜN', 150)
d.text((W / 2, y + 70), '[Taraf B]’ye', font=PF('Black', 74), fill=WH, anchor='mm'); y = redword(d, W / 2, y + 130, '2 YIL', 150)
d.text((W / 2, y + 90), 'Nerede bu', font=PF('Black', 74), fill=WH, anchor='mm'); y = redword(d, W / 2, y + 140, 'ADALET?', 110)
d.text((W / 2, y + 60), 'Where is the justice?', font=PF('Bold', 36), fill=(230, 230, 236), anchor='mm'); logo(d)
S = Image.new('RGB', (1620, 1060), (16, 16, 18)); dd = ImageDraw.Draw(S)
dd.text((810, 50), 'TASARIM 18 – ÇİFT TANIK (iki video birleşik)', font=MS('Black', 46), fill=WH, anchor='mm')
for i, (t, im) in enumerate([('Tanık 1', a), ('Tanık 2', b), ('Karşıtlık kapanışı', c)]):
    S.paste(im.convert('RGB').resize((500, 889), Image.LANCZOS), (40 + i * 530, 110)); dd.text((290 + i * 530, 1030), t, font=MS('Bold', 32), fill=(230, 200, 120), anchor='mm')
S.save(OUT + 'tasarim_18_cift_tanik.png'); print('ok')
