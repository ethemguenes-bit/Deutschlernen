import sys
sys.path.insert(0, '/tmp/claude-0/s/176994638755/scratchpad/baro')
from common import F, SF, tw, wrap
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageEnhance
W, H = 1080, 1350
BG = (10, 10, 12); WARM = (236, 196, 140); GREY = (170, 172, 178); RED = (200, 48, 40)
im = Image.new('RGB', (W, H), BG)
p = Image.open('foto.jpg').convert('RGB')
p = ImageOps.grayscale(p); p = ImageEnhance.Contrast(p).enhance(1.08).convert('RGB')
pw = 640; ph = int(p.height * pw / p.width); p = p.resize((pw, ph), Image.LANCZOS)
# yumuşak kenar maskesi
m = Image.new('L', (pw, ph), 0); ImageDraw.Draw(m).rounded_rectangle([70, 70, pw - 70, ph - 40], 60, fill=255)
m = m.filter(ImageFilter.GaussianBlur(45))
py = 250; px = (W - pw) // 2
im.paste(p, (px, py), m)
# alt kararma
g = Image.new('L', (1, H)); [g.putpixel((0, y), int(255 * min(1, max(0, (y - 820) / 260)))) for y in range(H)]
im = Image.composite(Image.new('RGB', (W, H), BG), im, g.resize((W, H)))
d = ImageDraw.Draw(im)
# siyah kurdele
d.polygon([(W - 150, 0), (W - 95, 0), (W, 95), (W, 150)], fill=(0, 0, 0))
d.text((W / 2, 95), 'CEZAEVİNDE', font=F('k', 64), fill=(245, 245, 245), anchor='mm')
d.text((W / 2, 170), 'BİR ÖLÜM DAHA', font=F('k', 64), fill=RED, anchor='mm')
d.text((W / 2, 975), 'Lokman Hekim Cinan', font=SF('b', 78), fill=(245, 245, 245), anchor='mm')
d.text((W / 2, 1045), 'KHK’lı polis · 58 yaşında · üç çocuk babası', font=F('m', 34), fill=WARM, anchor='mm')
y = 1105
for ln in wrap(d, 'Haberlere göre bir yıldır Ordu Cezaevi’nde tutuklu bulunuyordu. Kalp rahatsızlığı nedeniyle kaldırıldığı hastanede hayatını kaybetti.', F('r', 30), 960):
    d.text((W / 2, y), ln, font=F('r', 30), fill=GREY, anchor='mm'); y += 40
d.text((W / 2, 1255), 'Daha kaç ölüm?', font=SF('bi', 54), fill=WARM, anchor='mm')
im.save('cinan_kart.png')
