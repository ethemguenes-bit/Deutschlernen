"""Asuman Birinci – X/Instagram kapak görselleri (1080x1350), kayıtlı görsellerden."""
import os, sys
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bos_sandalye as B

D = B.D; W, H = 1080, 1350; RED = (215, 38, 48); CREAM = (247, 238, 222)
AN, MS, CV = B.AN, B.MS, B.CV

def cover(im, w, h, cy=0.5):
    s = max(w / im.width, h / im.height); im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    y0 = int((im.height - h) * cy); x0 = (im.width - w) // 2
    return im.crop((x0, y0, x0 + w, y0 + h))

def shade(im, top=(0, 380, 230), bot=(820, 1350, 245)):
    m = Image.new('L', (1, H))
    for y in range(H):
        a = 0
        if y < top[1]: a = max(a, top[2] * (1 - (y - top[0]) / (top[1] - top[0])))
        if y > bot[0]: a = max(a, bot[2] * (y - bot[0]) / (bot[1] - bot[0]))
        m.putpixel((0, y), int(max(0, min(255, a))))
    im.paste((8, 6, 8), (0, 0), m.resize((W, H)))

def polaroid(ph, size, rot):
    ph = ph.resize((size, size), Image.LANCZOS)
    c = Image.new('RGB', (size + 28, size + 70), (247, 245, 239)); c.paste(ph, (14, 14))
    c = c.rotate(rot, expand=True, resample=Image.BICUBIC, fillcolor=(0, 0, 0))
    return c, c.convert('L').point(lambda v: 255 if v > 3 else 0)

def paste_shadow(im, card, mask, x, y):
    sh = Image.new('L', (W, H), 0); sh.paste(mask, (x + 14, y + 20)); sh = sh.filter(ImageFilter.GaussianBlur(16))
    im.paste((0, 0, 0), (0, 0), sh.point(lambda v: int(v * 0.75))); im.paste(card, (x, y), mask)

def footer(d, y=1288):
    d.text((W // 2, y), 'Bilgiler ailesinin anlatımına dayanmaktadır.', font=MS('Medium', 24), fill=(175, 175, 175), anchor='ma')

def v1():
    im = cover(B.paint('A1'), W, H, 0.45); shade(im)
    card, m = polaroid(B.real('portre'), 270, -4); paste_shadow(im, card, m, (W - card.width) // 2 - 4, 455)
    d = ImageDraw.Draw(im)
    d.text((W // 2, 60), 'HASTANEDEN YENİDEN', font=AN(92), fill=CREAM, anchor='ma')
    d.text((W // 2, 170), 'CEZAEVİNE', font=AN(130), fill=RED, anchor='ma')
    d.text((W // 2, 990), 'İnfazının ertelenmesi için', font=MS('ExtraBold', 54), fill='white', anchor='ma')
    d.text((W // 2, 1060), 'daha ne olması gerekiyor?', font=MS('ExtraBold', 54), fill='white', anchor='ma')
    d.rectangle([W // 2 - 300, 1150, W // 2 + 300, 1154], fill=RED)
    d.text((W // 2, 1175), 'ASUMAN BİRİNCİ · Fizik öğretmeni · 944 gündür cezaevinde', font=MS('SemiBold', 28), fill=(220, 220, 220), anchor='ma')
    footer(d); im.save(f'{D}/kapak_bos_sandalye.jpg', quality=93)

def v2():
    from PIL import Image as I
    src = I.open(f'{D}/D/D4.png').convert('RGB')
    im = cover(src, W, H, 0.58); shade(im, (0, 400, 240), (930, 1350, 250))
    card, m = polaroid(B.real('portre'), 220, 5); paste_shadow(im, card, m, W - card.width - 40, 50)
    d = ImageDraw.Draw(im)
    y = 60
    for ln in ['"Bir elim yatağa', 'kelepçeli, bir elimde', 'seruma takılı yattım."']:
        d.text((55, y), ln, font=CV(74), fill='white'); y += 84
    d.text((58, y + 12), "Asuman Birinci'nin eşine", font=MS('SemiBold', 27), fill=(215, 215, 215))
    d.text((58, y + 46), 'yazdığı mektuptan', font=MS('SemiBold', 27), fill=(215, 215, 215))
    d.text((W // 2, 985), 'AĞIR HASTA. HASTANEDEN', font=AN(80), fill=CREAM, anchor='ma')
    d.text((W // 2, 1075), 'YENİDEN CEZAEVİNE.', font=AN(92), fill=RED, anchor='ma')
    d.text((W // 2, 1195), 'İnfazının ertelenmesi için daha ne olması gerekiyor?', font=MS('ExtraBold', 37), fill='white', anchor='ma')
    d.text((W // 2, 1248), 'ASUMAN BİRİNCİ · Fizik öğretmeni · 944 gündür cezaevinde', font=MS('SemiBold', 26), fill=(215, 215, 215), anchor='ma')
    footer(d, 1298); im.save(f'{D}/kapak_kelepce.jpg', quality=93)

if __name__ == '__main__':
    v1(); v2(); print('ok')
