"""Kerem'in Oyun Alanı – 'Kurumsal' tarzı (lacivert zemin, fotoğraf penceresi, bölüm numaraları, bilgi kartları).
Kullanım: python3 kerem_kurumsal.py çıktı.mp4   (AUDIO_ONLY=1 → yalnızca ses yeniden)
Ses: vo.mp3 + fon_muzigi.wav (konuşmada kısılır).
"""
import sys, os, subprocess
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps

B = os.path.dirname(os.path.abspath(__file__))
SC = '/tmp/claude-0/s/176994638755/scratchpad/kerem'
FD = f'{SC}/fonts/'
OUTF = sys.argv[1] if len(sys.argv) > 1 else f'{B}/kerem_kurumsal.mp4'
W, H, FPS = 1080, 1920, 30
DUR = 45.5; N = int(DUR * FPS)

NAVY = (13, 22, 38); NAVY2 = (22, 34, 56); GOLD = (201, 166, 96); WHITE = (244, 245, 247); GREY = (150, 160, 178)

@lru_cache(None)
def M(w, s):
    f = ImageFont.truetype(FD + 'Montserrat.ttf', s); f.set_variation_by_name(w); return f

def ease(x): x = max(0., min(1., x)); return 1 - (1 - x) ** 3
def ap(t, t0, d=0.6): return ease((t - t0) / d)
def win(t, t0, t1, fi=0.5, fo=0.5): return min(ap(t, t0, fi), 1 - ease((t - (t1 - fo)) / fo))

# ---------- zemin ----------
def base():
    im = Image.new('RGB', (W, H), NAVY); d = ImageDraw.Draw(im)
    for y in range(1340, H):                       # panelde hafif dikey geçiş
        k = (y - 1340) / (H - 1340); d.line([(0, y), (W, y)], fill=tuple(int(a + (b - a) * k) for a, b in zip(NAVY2, NAVY)))
    n = Image.effect_noise((W // 2, H // 2), 10).resize((W, H)).convert('RGB')
    return Image.blend(im, n, 0.025)
BASE = base()

# ---------- fotoğraflar ----------
PY0, PY1 = 290, 1340; PHH = PY1 - PY0           # fotoğraf penceresi 1080x1050
def src(n): return Image.open(f'{B}/{n}').convert('RGB')
IM = {k: src(f) for k, f in dict(park='foto_park.png', kor='b_koridor.png', toy='b_oyuncak.png', sal='g_salincak.png',
                                  avl='g_avlu.png', ayk='g_ayakkabi.png', ayi='g_ayi.png', ciz='g_cizim.png', ell='g_eller.png').items()}
VIG = Image.new('L', (W, PHH), 0); ImageDraw.Draw(VIG).ellipse([-260, -220, W + 260, PHH + 220], fill=255)
VIG = VIG.filter(ImageFilter.GaussianBlur(150))
BLK = Image.new('RGB', (W, PHH), (6, 10, 18))

def shot(k, box, z, dark=0.0, desat=0.22):
    s = IM[k]; x0, y0, x1, y1 = box; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    hw, hh = (x1 - x0) / 2 / z, (y1 - y0) / 2 / z
    im = s.crop((int(cx - hw), int(cy - hh), int(cx + hw), int(cy + hh))).resize((W, PHH), Image.BILINEAR)
    im = Image.blend(im, ImageOps.grayscale(im).convert('RGB'), desat)
    im = Image.composite(im, Image.blend(im, BLK, 0.5), VIG)
    if dark: im = Image.blend(im, BLK, dark)
    return im

PW = (0, 380, 941, 1295); PC = (120, 470, 820, 1151)
SCN = [(0.0, 'park', PW, 1.00, 1.05), (5.0, 'sal', (0, 560, 941, 1475), 1.00, 1.06), (9.2, 'avl', (0, 640, 941, 1555), 1.00, 1.06),
       (12.95, 'kor', (0, 500, 941, 1415), 1.02, 1.08), (15.0, 'park', PC, 1.06, 1.00), (20.1, 'ayk', (0, 480, 941, 1395), 1.00, 1.06),
       (23.45, 'ciz', (0, 400, 941, 1315), 1.00, 1.05), (28.0, 'toy', (0, 620, 941, 1535), 1.00, 1.05), (30.2, 'ayi', (0, 450, 941, 1365), 1.00, 1.05),
       (32.35, 'park', PW, 1.02, 1.05), (34.3, 'ell', (0, 330, 941, 1245), 1.00, 1.06), (37.5, 'park', PW, 1.05, 1.09)]
ENDS = [s[0] for s in SCN[1:]] + [DUR]

def photo_at(i, t):
    t0, k, box, z0, z1 = SCN[i]; p = (t - t0) / (ENDS[i] - t0)
    dark = 0.30 * ap(t, 37.6, 2.5) if i == len(SCN) - 1 else 0.0
    return shot(k, box, z0 + (z1 - z0) * p, dark)

def window(fr, t):
    i = max(k for k, s in enumerate(SCN) if s[0] <= t)
    cur = photo_at(i, t)
    if i > 0 and t - SCN[i][0] < 0.55:              # soldan sağa perde geçişi + altın çizgi
        prev = photo_at(i - 1, t); x = int(W * ap(t, SCN[i][0], 0.55))
        comp = prev.copy(); comp.paste(cur.crop((0, 0, x, PHH)), (0, 0)); cur = comp
        fr.paste(cur, (0, PY0)); ImageDraw.Draw(fr).rectangle([x - 3, PY0, x + 3, PY1], fill=GOLD)
    else:
        fr.paste(cur, (0, PY0))
    d = ImageDraw.Draw(fr)
    d.rectangle([0, PY1, W, PY1 + 5], fill=GOLD)

# ---------- yazılar ----------
def txt(fr, xy, s, f, col, a=1.0, anchor='la', dx=0):
    if a <= 0: return
    L = Image.new('RGBA', fr.size, (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    d.text((xy[0] + (1 - a) * dx, xy[1]), s, font=f, fill=col + (int(255 * a),), anchor=anchor)
    fr.alpha_composite(L)

def spaced(fr, xy, s, f, col, a=1.0, sp=5):
    x, y = xy; d = ImageDraw.Draw(Image.new('L', (1, 1)))
    for ch in s:
        txt(fr, (x, y), ch, f, col, a); x += d.textlength(ch, font=f) + sp

def wrap(s, f, maxw):
    d = ImageDraw.Draw(Image.new('L', (1, 1))); out, cur = [], ''
    for w_ in s.split():
        c = (cur + ' ' + w_).strip()
        if d.textlength(c, font=f) <= maxw: cur = c
        else: out.append(cur); cur = w_
    return out + [cur]

ML = 72                                              # sol kenar
def header(fr):
    spaced(fr, (ML, 62), 'TUTUKLU ANNE VE ÇOCUK', M('SemiBold', 24), GOLD, sp=4)
    txt(fr, (ML, 104), 'Kerem, 19 aylık', M('Bold', 56), WHITE)
    txt(fr, (ML, 182), 'Annesi Türkan Alemdar · Eskişehir L Tipi Cezaevi', M('Medium', 28), GREY)
    ImageDraw.Draw(fr).rectangle([ML, 240, ML + 90, 244], fill=GOLD)

SECT = [(0.0, 12.95, '01', 'ÇOCUKLUK'), (12.95, 23.45, '02', 'TUTUKLULUK'), (23.45, 34.3, '03', 'ÇOCUK HAKLARI'), (34.3, DUR + 1, '04', 'SORU')]
def section(fr, t):
    for t0, t1, n, s in SECT:
        a = win(t, t0 - (1 if t0 == 0 else 0), t1, 0.4, 0.3)
        if a > 0:
            txt(fr, (ML, 1384), n, M('Bold', 30), GOLD, a, dx=-20)
            txt(fr, (ML + 56, 1388), '—  ' + s, M('SemiBold', 26), GREY, a, dx=-20)

def headline(fr, t, t0, t1, lines, size=54, col2=GOLD):
    a = win(t, t0, t1, 0.45, 0.35)
    for k, (s, c) in enumerate(lines):
        txt(fr, (ML, 1440 + k * (size + 14)), s, M('Bold', size), c, a, dx=-24)

def sub(fr, t, t0, t1, s, y=1610):
    a = win(t, t0, t1, 0.3, 0.25)
    if a <= 0: return
    f = M('Medium', 38); ls = wrap(s, f, W - 2 * ML)
    for k, ln in enumerate(ls): txt(fr, (ML, y + k * 54), ln, f, WHITE, a)

def progress(fr, t):
    d = ImageDraw.Draw(fr); d.rectangle([ML, 1862, W - ML, 1865], fill=(44, 58, 84))
    d.rectangle([ML, 1862, ML + int((W - 2 * ML) * min(1, t / DUR)), 1865], fill=GOLD)

def frame(t):
    fr = BASE.copy(); window(fr, t); fr = fr.convert('RGBA')
    header(fr); section(fr, t)

    # 01
    headline(fr, t, -1, 12.8, [('Bir çocuğun oyun alanı', WHITE), ('neresi olmalı?', GOLD)])
    sub(fr, t, 0.05, 1.65, '19 aylık Kerem…', 1630)
    sub(fr, t, 1.8, 9.1, 'Onun da yaşıtları gibi oyun parklarında koşmaya, oyuncaklarıyla oynamaya ve dünyayı keşfetmeye hakkı var.', 1630)
    sub(fr, t, 9.2, 12.9, 'Ama Kerem, çocukluğunu cezaevi duvarları arasında geçiriyor.', 1630)
    # 02
    headline(fr, t, 13.05, 23.35, [('7 Nisan 2025', GOLD), ('Eskişehir L Tipi Cezaevi', WHITE)])
    sub(fr, t, 13.4, 19.9, 'Annesi Türkan Alemdar, 7 Nisan 2025’ten bu yana Eskişehir L Tipi Cezaevi’nde tutuklu.', 1630)
    sub(fr, t, 20.2, 23.35, 'Kerem de annesiyle birlikte cezaevinde kalıyor.', 1630)
    # 03
    headline(fr, t, 23.6, 34.2, [('Madde 31', GOLD), ('BM Çocuk Hakları Sözleşmesi', WHITE)])
    sub(fr, t, 23.75, 27.55, 'Birleşmiş Milletler Çocuk Hakları Sözleşmesi’nin 31. maddesi,', 1630)
    sub(fr, t, 27.6, 32.3, 'her çocuğun dinlenme, boş zaman geçirme ve oyun oynama hakkını tanıyor.', 1630)
    sub(fr, t, 32.5, 34.25, 'Kerem de bu haklara sahip.', 1630)
    # 04
    a = win(t, 34.4, 35.5, 0.35, 0.3)
    if a > 0: txt(fr, (ML, 1450), 'Peki…', M('Bold', 60), WHITE, a, dx=-24)
    if t >= 35.3:
        f = M('SemiBold', 48); ls = wrap('Bir annenin tutukluluğu, çocuğunun da çocukluğunu demir parmaklıklar ardında geçirmesini gerektirmeli mi?', f, W - 2 * ML)
        for k, ln in enumerate(ls):
            txt(fr, (ML, 1440 + k * 64), ln, f, GOLD if k == len(ls) - 1 else WHITE, ap(t, 35.3 + k * 1.45, 0.6), dx=-24)
    progress(fr, t)
    out = fr.convert('RGB')
    a = min(1.0, (DUR - t) / 0.7)
    if a < 1: out = Image.blend(Image.new('RGB', (W, H), NAVY), out, max(a, 0))
    return out

if __name__ == '__main__':
    if os.environ.get('PREVIEW'):
        for t in map(float, os.environ['PREVIEW'].split(',')): frame(t).save(f'{SC}/k_{t:05.1f}.jpg', quality=85)
        sys.exit()
    vid = f'{SC}/vk.mp4'
    if not os.environ.get('AUDIO_ONLY'):
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                              '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', vid], stdin=subprocess.PIPE)
        for i in range(N): p.stdin.write(frame(i / FPS).tobytes())
        p.stdin.close(); p.wait()
    wav = f'{SC}/mixk.wav'
    af = (f'[0:a]aresample=48000,highpass=f=80,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-16,apad=whole_dur={DUR},asplit=2[v][sc];'
          f'[1:a]aresample=48000,atrim=end={DUR},volume=-11dB,afade=t=out:st={DUR - 2.5}:d=2.5[m0];'
          f'[m0][sc]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=300[m];'
          f'[m][v]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{B}/vo.mp3', '-i', f'{B}/fon_muzigi.wav', '-filter_complex', af,
                    '-map', '[a]', '-t', str(DUR), wav], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', str(DUR), '-movflags', '+faststart', OUTF], check=True)
    print('ok', OUTF)
