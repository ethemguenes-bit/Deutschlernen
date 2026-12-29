"""Asuman Birinci – Tasarım A: BOŞ SANDALYE (9:16).
Yağlıboya sahneler (ChatGPT, yüzsüz) + araya gerçek fotoğraflar (baskı/çerçeve olarak). Ses: kullanıcının ürettiği ses_A.mp3.
"""
import os, subprocess, numpy as np
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

D = os.path.dirname(os.path.abspath(__file__)); A = f'{D}/A'; R = os.path.dirname(D)
KV = f'{R}/gonderi_kisi_farkindalik/kaynak'
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
TMP = '/tmp/claude-0/s/176994638755/scratchpad/bs'; os.makedirs(TMP, exist_ok=True)
W, H, FPS, SR = 1080, 1920, 30, 48000
MUSIC = f'{R}/gonderi_asuman_birinci/fon_muzigi.wav'
OUT = f'{D}/asuman_birinci_bos_sandalye.mp4'
RED = (178, 24, 34); CREAM = (245, 236, 220)
LEAD = 0.25          # ses başlangıcı (sn)

@lru_cache(None)
def F(n, s, v=None):
    f = ImageFont.truetype(FD + n, s)
    if v: f.set_variation_by_name(v)
    return f
MS = lambda w, s: F('Montserrat.ttf', s, w)
PF = lambda w, s: F('Playfair.ttf', s, w)
AN = lambda s: F('Anton-Regular.ttf', s)
CV = lambda s: F('Caveat.ttf', s, 'Bold')
TL = lambda s, f: ImageDraw.Draw(Image.new('L', (1, 1))).textlength(s, font=f)

@lru_cache(None)
def paint(n):
    return Image.open(f'{A}/{n}.png').convert('RGB').resize((W, H), Image.LANCZOS)

@lru_cache(None)
def real(key):
    src, t, box = {'deniz': ('v5', 6.0, (60, 110, 660, 900)),
                   'cezaevi': ('v5', 20.5, (0, 272, 720, 780)),
                   'mektup': ('v5', 11.0, (0, 70, 720, 840)),
                   'aile': ('v1', 27.5, (0, 0, 720, 620)),
                   'portre': ('v5', 1.0, (40, 150, 680, 790))}[key]
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(t), '-i', f'{KV}/{src}.mp4', '-frames:v', '1',
                        '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return Image.frombytes('RGB', (720, 1280), b).crop(box)

def kb(im, k, z0=1.0, z1=1.08, cx=0.5, cy=0.5):
    z = z0 + (z1 - z0) * k; w, h = im.size; cw, ch = w / z, h / z
    x0 = (w - cw) * cx; y0 = (h - ch) * cy
    return im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((W, H), Image.LANCZOS)

def print_photo(bg, ph, k, width=860, y=330, rot=-2.5, credit=None):
    """Gerçek fotoğraf: beyaz kenarlı baskı, resmin üstüne düşer."""
    bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(10))).enhance(0.45)
    e = 1 - (1 - min(1, k / 0.22)) ** 3
    s = width / ph.width; pw, ph_h = width, int(ph.height * s)
    card = Image.new('RGB', (pw + 36, ph_h + 36 + (40 if credit else 0)), (246, 244, 238))
    card.paste(ph.resize((pw, ph_h), Image.LANCZOS), (18, 18))
    if credit: ImageDraw.Draw(card).text((card.width - 24, ph_h + 30), credit, font=MS('Medium', 24), fill=(90, 90, 90), anchor='ra')
    sc = 1.12 - 0.12 * e
    card = card.resize((int(card.width * sc), int(card.height * sc)), Image.LANCZOS).rotate(rot * e, expand=True, resample=Image.BICUBIC, fillcolor=(0, 0, 0))
    mask = Image.new('L', card.size, 0); mask.paste(255, (0, 0, card.width, card.height))
    mask = card.convert('L').point(lambda v: 255 if v > 3 else 0)
    sh = Image.new('L', (W, H), 0); x = (W - card.width) // 2; yy = y + int((1 - e) * 60)
    sh.paste(mask, (x + 16, yy + 22)); sh = sh.filter(ImageFilter.GaussianBlur(18))
    out = Image.composite(Image.new('RGB', (W, H), 0), bg, sh.point(lambda v: int(v * 0.7)))
    a = mask.point(lambda v: int(v * e))
    out.paste(card, (x, yy), a)
    return out

def grad(im, y0=1180):
    ov = Image.new('L', (1, H));
    for y in range(H): ov.putpixel((0, y), int(225 * max(0, min(1, (y - y0) / 380))))
    im.paste(Image.new('RGB', (W, H), (6, 6, 8)), (0, 0), ov.resize((W, H)))

def band(im):
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 150], fill=(10, 9, 9)); d.rectangle([0, 150, W, 155], fill=RED)
    d.text((48, 30), 'ASUMAN BİRİNCİ', font=AN(56), fill='white')
    d.text((50, 102), 'Fizik öğretmeni · Antalya L Tipi Cezaevi', font=MS('SemiBold', 30), fill=(215, 215, 215))

def wrap(s, f, mw):
    out, cur = [], ''
    for w_ in s.split():
        c = (cur + ' ' + w_).strip()
        if TL(c, f) <= mw: cur = c
        else: out.append(cur); cur = w_
    return out + [cur]

def title(im, lines, k, y=1440, size=96, color=CREAM, accent=None):
    d = ImageDraw.Draw(im); a = min(1, k / 0.12)
    for i, ln in enumerate(lines):
        c = accent if (accent and i == len(lines) - 1) else color
        c = tuple(int(v * a + 8 * (1 - a)) for v in c)
        d.text((W // 2, y), ln, font=AN(size), fill=c, anchor='ma'); y += int(size * 1.12)
    return y

def sub(im, s):
    d = ImageDraw.Draw(im); f = MS('SemiBold', 34); ls = wrap(s, f, W - 140); y = 1800 - 44 * (len(ls) - 1)
    for ln in ls:
        d.text((W // 2, y), ln, font=f, fill=(200, 200, 200), anchor='ma'); y += 44

# Sahneler: (bitiş sn [ses zamanı], çizici, alt yazı)
def sc_hook(t, k):
    im = kb(paint('A1'), k, 1.0, 1.06, 0.5, 0.38); grad(im)
    title(im, ['BU SANDALYE', '944 GÜNDÜR BOŞ'], 1, 1400, 118, CREAM, (230, 48, 56)); return im
def sc_name(t, k):
    im = print_photo(kb(paint('A1'), 1, 1.06, 1.06, 0.5, 0.38), real('deniz'), t, 820, 250, -2.5); grad(im, 1300)
    title(im, ['ASUMAN BİRİNCİ'], t, 1500, 104); return im
def sc_anne(t, k):
    im = kb(paint('A3'), k, 1.02, 1.1, 0.55, 0.5); grad(im)
    title(im, ['DÖRT ÇOCUK ANNESİ', 'FİZİK ÖĞRETMENİ'], t, 1420, 92, CREAM, (230, 48, 56)); return im
def sc_yagmur(t, k):
    im = kb(paint('A4'), k, 1.0, 1.1, 0.7, 0.3); grad(im)
    title(im, ["MAYIS 2024'TEN BERİ", 'ANTALYA L TİPİ CEZAEVİ'], t, 1420, 86); return im
def sc_hastane(t, k):
    im = kb(paint('A5'), k, 1.0, 1.09, 0.4, 0.6); grad(im, 1250)
    y = title(im, ['ARALIK: MİDE KANAMASI', 'BÖBREK YETMEZLİĞİ'], t, 1440, 80, CREAM, (230, 48, 56)); return im
def sc_geri(t, k):
    im = print_photo(kb(paint('A5'), 1, 1.09, 1.09, 0.4, 0.6), real('cezaevi'), t, 900, 380, 2.0, 'Haber arşivi · TR724'); grad(im, 1300)
    title(im, ['3 GÜN SONRA', 'YENİDEN CEZAEVİNDE'], t, 1430, 96, CREAM, (230, 48, 56)); return im
def sc_mektup(t, k):
    im = kb(paint('A6'), k, 1.0, 1.08, 0.5, 0.55); grad(im, 1250)
    title(im, ['EŞİNE YAZDIĞI MEKTUP'], t, 1500, 86); return im
def sc_quote(t, k):
    a = kb(paint('A6'), 1, 1.08, 1.12, 0.5, 0.55)
    r = real('mektup'); bgr = kb(r.resize((W, int(W * r.height / r.width))), k, 1.0, 1.06)
    bgr = ImageEnhance.Brightness(bgr).enhance(0.55)
    m = min(1, t / 0.9); im = Image.blend(a, bgr, m)
    d = ImageDraw.Draw(im, 'RGBA'); d.rounded_rectangle([60, 640, W - 60, 1170], 26, fill=(10, 10, 12, 190))
    d.rounded_rectangle([96, 672, 96 + 330, 724], 8, fill=RED + (255,)); d.text((114, 678), 'MEKTUBUNDAN', font=MS('ExtraBold', 32), fill='white')
    full = ['"Bir elim yatağa kelepçeli,', 'bir elimde seruma', 'takılı yattım."']
    n = sum(len(s) for s in full); show = int(n * min(1, t / 2.6)); y = 760
    for ln in full:
        part = ln[:max(0, min(len(ln), show))]; show -= len(ln)
        d.text((W // 2, y), part, font=CV(100), fill='white', anchor='ma'); y += 122
    d.text((W // 2, 1130), 'Asuman Birinci, eşine yazdığı mektuptan', font=MS('Medium', 28), fill=(205, 205, 205), anchor='ma')
    return im
def sc_talep(t, k):
    im = kb(paint('A7'), k, 1.0, 1.07, 0.5, 0.35)
    if t > 1.2: im = print_photo(im, real('aile'), (t - 1.2), 760, 300, -3.0)
    grad(im, 1260)
    title(im, ['AİLESİ TEK ŞEY İSTİYOR:', 'İNFAZI ERTELENSİN,', 'TEDAVİ OLSUN'], t, 1380, 84, CREAM, (230, 48, 56)); return im
def sc_final(t, k):
    im = kb(paint('A1'), k, 1.06, 1.0, 0.5, 0.38)
    if t > 0.25:
        e = min(1, (t - 0.25) / 0.6); ph = real('portre').resize((300, 300), Image.LANCZOS)
        card = Image.new('RGB', (330, 380), (246, 244, 238)); card.paste(ph, (15, 15))
        card = card.rotate(-4, expand=True, fillcolor=(0, 0, 0)); m = card.convert('L').point(lambda v: int((255 if v > 3 else 0) * e))
        im.paste(card, ((W - card.width) // 2, 560), m)
    grad(im)
    title(im, ['BU SANDALYE', 'BOŞ KALMASIN'], t, 1420, 120, CREAM, (230, 48, 56)); return im

SUB = {}
SCENES = [(3.40, sc_hook, 'Bu sandalye 944 gündür boş.'),
          (5.25, sc_name, 'Asuman Birinci.'),
          (8.30, sc_anne, 'Dört çocuk annesi, bir fizik öğretmeni.'),
          (12.60, sc_yagmur, "Mayıs 2024'ten beri Antalya L Tipi Cezaevi'nde."),
          (17.70, sc_hastane, 'Aralık ayında mide kanaması ve böbrek yetmezliği nedeniyle hastaneye kaldırıldı.'),
          (20.80, sc_geri, 'Üç gün sonra yeniden cezaevine gönderildi.'),
          (23.50, sc_mektup, 'Eşine yazdığı mektupta şöyle diyor:'),
          (27.70, sc_quote, None),
          (31.15, sc_talep, 'Ailesi tek şey istiyor: İnfazı ertelensin, tedavi olsun.'),
          (35.60, sc_final, 'Bu sandalye boş kalmasın.')]
XF = 0.3

def render():
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
                          '-i', '-', '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{TMP}/v.mp4'],
                         stdin=subprocess.PIPE)
    pts = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]
    bounds = [0.0] + [s[0] + LEAD for s in SCENES[:-1]] + [SCENES[-1][0] + LEAD]
    N = int(bounds[-1] * FPS); first = None; prev_last = None
    for fi in range(N):
        t = fi / FPS
        j = max(i for i in range(len(SCENES)) if bounds[i] <= t)
        a, b = bounds[j], bounds[j + 1]; fn, s = SCENES[j][1], SCENES[j][2]
        im = fn(t - a, (t - a) / (b - a))
        if s: sub(im, s)
        if j > 0 and t - a < XF:                       # geçiş: önceki sahnenin son karesinden
            pa, pb = bounds[j - 1], bounds[j]; pf, ps = SCENES[j - 1][1], SCENES[j - 1][2]
            pim = pf(pb - pa, 1.0)
            if ps: sub(pim, ps)
            im = Image.blend(pim, im, (t - a) / XF)
        band(im)
        if first is None: first = im
        for pt in pts:
            if int(pt * FPS) == fi: im.save(f'{TMP}/p_{pt}.jpg', quality=85)
        p.stdin.write(im.tobytes())
    for _ in range(int(0.4 * FPS)): p.stdin.write(first.tobytes())   # başa dönüş
    p.stdin.close(); p.wait()
    return N / FPS + 0.4

def audio(T):
    rd = lambda args: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error'] + args + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'],
                                                   capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
    n = int(T * SR)
    v = rd(['-i', f'{A}/ses_A.mp3', '-af', f'aresample={SR},highpass=f=70,loudnorm=I=-16:TP=-2'])
    voice = np.zeros((n, 2), np.float32); s0 = int(LEAD * SR); voice[s0:s0 + len(v)] = v[:n - s0]
    m = rd(['-i', MUSIC]); m = np.tile(m, (n // len(m) + 1, 1))[:n] * 0.32
    env = np.abs(voice).mean(1); k = int(0.25 * SR); env = np.convolve(env, np.ones(k) / k, 'same')
    duck = 1 - 0.6 * np.clip(env / 0.05, 0, 1); m *= duck[:, None]
    fo = int(0.6 * SR); m[-fo:] *= np.linspace(1, 0, fo)[:, None]; m[:int(0.2 * SR)] *= np.linspace(0, 1, int(0.2 * SR))[:, None]
    tt = np.arange(int(0.6 * SR)) / SR; hit = (np.sin(2 * np.pi * 50 * tt) * np.exp(-tt * 6) * 0.5)[:, None]
    for at in (0.0,):
        i = int(at * SR); m[i:i + len(hit)] += hit
    (voice + m).astype(np.float32).tofile(f'{TMP}/mix.f32')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{TMP}/mix.f32',
                    '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5', '-ar', str(SR), f'{TMP}/mix.wav'], check=True)

if __name__ == '__main__':
    T = render(); audio(T)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/v.mp4', '-i', f'{TMP}/mix.wav', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', OUT], check=True)
    print(OUT)
