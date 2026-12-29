"""Asuman Birinci – Tasarım D: TAHTA (9:16).
ChatGPT tahta/sınıf arka planları + tebeşirle yazılan yazılar (animasyon) + mıknatısla tutturulmuş gerçek portre.
Ses: kullanıcının ürettiği ses_D.mp3.
"""
import os, subprocess, numpy as np
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops

D = os.path.dirname(os.path.abspath(__file__)); DD = f'{D}/D'; R = os.path.dirname(D)
KV = f'{R}/gonderi_kisi_farkindalik/kaynak'
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
TMP = '/tmp/claude-0/s/176994638755/scratchpad/th'; os.makedirs(TMP, exist_ok=True)
W, H, FPS, SR = 1080, 1920, 30, 48000
MUSIC = f'{R}/gonderi_asuman_birinci/fon_muzigi.wav'
OUT = f'{D}/asuman_birinci_tahta.mp4'
RED = (178, 24, 34); CH_W = (238, 238, 230); CH_R = (232, 70, 70)
LEAD = 0.25

@lru_cache(None)
def F(n, s, v=None):
    f = ImageFont.truetype(FD + n, s)
    if v: f.set_variation_by_name(v)
    return f
MS = lambda w, s: F('Montserrat.ttf', s, w)
AN = lambda s: F('Anton-Regular.ttf', s)
CK = lambda s: F('PatrickHand-Regular.ttf', s)
TL = lambda s, f: ImageDraw.Draw(Image.new('L', (1, 1))).textlength(s, font=f)

@lru_cache(None)
def bg(n):
    return Image.open(f'{DD}/{n}.png').convert('RGB').resize((W, H), Image.LANCZOS)

@lru_cache(None)
def portrait():
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', '1.0', '-i', f'{KV}/v5.mp4', '-frames:v', '1',
                        '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return Image.frombytes('RGB', (720, 1280), b).crop((20, 150, 700, 830))

RNG = np.random.default_rng(3)
NOISE = Image.fromarray((RNG.uniform(0.55, 1.0, (H, W)) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))

def kb(im, k, z0=1.0, z1=1.06, cx=0.5, cy=0.5):
    z = z0 + (z1 - z0) * k; w, h = im.size; cw, ch = w / z, h / z
    x0 = (w - cw) * cx; y0 = (h - ch) * cy
    return im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((W, H), Image.LANCZOS)

def chalk(im, text, x, y, size, color=CH_W, p=1.0, anchor='ma', font=None):
    """Tebeşir yazısı; p (0–1) kadarı soldan sağa yazılmış görünür."""
    if p <= 0: return
    f = font or CK(size); m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m)
    d.text((x, y), text, font=f, fill=255, anchor=anchor, stroke_width=1, stroke_fill=255)
    bb = m.getbbox()
    if not bb: return
    if p < 1:
        cut = int(bb[0] + (bb[2] - bb[0]) * p); m.paste(0, (cut, 0, W, H))
    m = ImageChops.multiply(m, NOISE).filter(ImageFilter.GaussianBlur(0.7))
    im.paste(Image.new('RGB', (W, H), color), (0, 0), m)

def lines_chalk(im, items, t, t0=0.0, speed=14.0):
    """items: (metin, x, y, boyut, renk). Sırayla, karakter hızına göre yazılır. Bitiş zamanını döndürür."""
    cur = t0
    for txt, x, y, s, c in items:
        dur = max(0.35, len(txt) / speed)
        chalk(im, txt, x, y, s, c, (t - cur) / dur)
        cur += dur + 0.1
    return cur

def band(im):
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 150], fill=(10, 12, 11)); d.rectangle([0, 150, W, 155], fill=RED)
    d.text((48, 30), 'ASUMAN BİRİNCİ', font=AN(56), fill='white')
    d.text((50, 102), 'Fizik öğretmeni · Antalya L Tipi Cezaevi', font=MS('SemiBold', 30), fill=(215, 215, 215))

def wrap(s, f, mw):
    out, cur = [], ''
    for w_ in s.split():
        c = (cur + ' ' + w_).strip()
        if TL(c, f) <= mw: cur = c
        else: out.append(cur); cur = w_
    return out + [cur]

def sub(im, s):
    ov = Image.new('L', (1, H))
    for y in range(H): ov.putpixel((0, y), int(200 * max(0, min(1, (y - 1640) / 160))))
    im.paste(Image.new('RGB', (W, H), (6, 8, 7)), (0, 0), ov.resize((W, H)))
    d = ImageDraw.Draw(im); f = MS('SemiBold', 36); ls = wrap(s, f, W - 140); y = 1810 - 46 * (len(ls) - 1)
    for ln in ls:
        d.text((W // 2, y), ln, font=f, fill=(225, 225, 225), anchor='ma'); y += 46

MAG = [(149, 425), (924, 425), (149, 987), (924, 987)]   # D2 mıknatıs merkezleri (1080x1920)
@lru_cache(None)
def magnets():
    b = bg('D2'); return [(b.crop((x - 42, y - 42, x + 42, y + 42)), (x - 42, y - 42)) for x, y in MAG]

def pinned(k_in):
    im = bg('D2').copy()
    e = 1 - (1 - min(1, k_in)) ** 3
    ph = portrait().resize((700, 700), Image.LANCZOS)
    card = Image.new('RGB', (730, 590), (246, 244, 238)); card.paste(ph.crop((0, 40, 700, 600)), (15, 15))
    a = int(255 * e); x, y = 175, 410 - int((1 - e) * 40)
    sh = Image.new('L', (W, H), 0); sh.paste(int(170 * e), (x + 14, y + 20, x + 744, y + 610)); sh = sh.filter(ImageFilter.GaussianBlur(16))
    im.paste((0, 0, 0), (0, 0), sh)
    im.paste(card, (x, y), Image.new('L', card.size, a))
    for c, pos in magnets(): im.paste(c, pos)
    return im

# ---- sahneler (t: sahne içi sn, k: 0–1) ----
def s_hook(t, k):
    im = kb(bg('D1'), k, 1.0, 1.05)
    chalk(im, 'F = m · a', W // 2, 560, 120, CH_W, 1)
    chalk(im, '944', W // 2, 720, 330, CH_R, 1)
    chalk(im, 'GÜN', W // 2, 1080, 150, CH_R, 1)
    return im
def s_name(t, k):
    im = kb(pinned(t / 0.45), k, 1.0, 1.04, 0.5, 0.35)
    lines_chalk(im, [('ASUMAN BİRİNCİ', W // 2, 1110, 110, CH_W), ('fizik öğretmeni', W // 2, 1250, 84, CH_W)], t, 0.3, 20)
    return im
def s_khk(t, k):
    im = kb(bg('D3'), k, 1.0, 1.07, 0.65, 0.2)
    lines_chalk(im, [('KHK İLE', 760, 250, 84, CH_W), ('MESLEKTEN', 760, 345, 84, CH_W), ('İHRAÇ', 760, 440, 100, CH_R)], t, 0.1, 18)
    return im
def s_gun(t, k):
    im = kb(bg('D1'), k, 1.0, 1.05)
    n = int(min(1, t / 3.4) * 944)                 # 944 çizgi = 188 tam grup + 4
    m = Image.new('L', (W, H), 0); dm = ImageDraw.Draw(m)
    for g in range((n + 4) // 5):
        gx = 140 + (g % 14) * 58; gy = 330 + (g // 14) * 54; k5 = min(5, n - g * 5)
        for i in range(min(4, k5)): dm.line([(gx + i * 10, gy), (gx + i * 10, gy + 38)], fill=255, width=4)
        if k5 == 5: dm.line([(gx - 6, gy + 31), (gx + 38, gy + 7)], fill=255, width=4)
    m = ImageChops.multiply(m, NOISE).filter(ImageFilter.GaussianBlur(0.7)); im.paste(Image.new('RGB', (W, H), (215, 215, 205)), (0, 0), m)
    lines_chalk(im, [('944 GÜNDÜR AİLESİNDEN AYRI', W // 2, 1110, 76, CH_R), ('Antalya L Tipi Cezaevi', W // 2, 1210, 70, CH_W)], t, 1.2, 22)
    return im
def s_hasta(t, k):
    im = kb(bg('D4'), k, 1.0, 1.05, 0.5, 0.4)
    lines_chalk(im, [('ARALIK: mide kanaması', W // 2, 1340, 70, CH_W), ('böbrek yetmezliği', W // 2, 1425, 70, CH_W)], t, 0.1, 24)
    lines_chalk(im, [('3 GÜN SONRA: YENİDEN CEZAEVİ', W // 2, 1530, 68, CH_R)], t, 4.9, 22)
    return im
def s_ablasi(t, k):
    im = kb(bg('D4'), k, 1.15, 1.45, 0.82, 0.5)
    d = ImageDraw.Draw(im, 'RGBA'); d.rectangle([0, 1180, W, 1560], fill=(10, 20, 15, 150))
    lines_chalk(im, [('Ablası:', W // 2, 1210, 74, CH_W), ('"Yine kelepçeliydi."', W // 2, 1310, 110, CH_R)], t, 0.1, 20)
    return im
def s_tepki(t, k):
    im = kb(bg('D5'), k, 1.0, 1.08, 0.45, 0.55)
    lines_chalk(im, [('ETKİ = TEPKİ', W // 2, 300, 130, CH_W), ("Newton'un 3. yasası", W // 2, 470, 60, CH_W)], t, 0.1, 18)
    return im
def s_talep(t, k):
    im = kb(bg('D1'), k, 1.05, 1.1)
    lines_chalk(im, [('Ailesi tek şey istiyor:', W // 2, 520, 72, CH_W), ('İNFAZI', W // 2, 680, 170, CH_R),
                     ('ERTELENSİN,', W // 2, 870, 150, CH_R), ('TEDAVİ OLSUN', W // 2, 1060, 140, CH_W)], t, 0.05, 20)
    return im
def s_final(t, k):
    im = kb(pinned(1), k, 1.04, 1.0, 0.5, 0.35)
    lines_chalk(im, [('ASUMAN ÖĞRETMEN', W // 2, 1110, 104, CH_W), ('YAŞASIN', W // 2, 1250, 150, CH_R)], t, 0.05, 16)
    return im

SCENES = [(2.75, s_hook, 'Bu tahtaya her gün formüller yazardı.'),
          (5.55, s_name, 'Asuman Birinci, fizik öğretmeni.'),
          (8.95, s_khk, 'Kanun hükmünde kararnameyle meslekten ihraç edildi.'),
          (13.90, s_gun, "944 gündür ailesinden ayrı, Antalya L Tipi Cezaevi'nde."),
          (21.70, s_hasta, 'Aralık ayında mide kanaması ve böbrek yetmezliği nedeniyle hastaneye kaldırıldı. Üç gün sonra yeniden cezaevine gönderildi.'),
          (24.50, s_ablasi, 'Ablası, "yine kelepçeliydi" diyor.'),
          (27.15, s_tepki, 'Fizikte her etkiye bir tepki vardır.'),
          (31.60, s_talep, 'Ailesi tek şey istiyor: İnfazı ertelensin, tedavi olsun.'),
          (35.20, s_final, 'Asuman öğretmen yaşasın.')]
XF = 0.3

def render():
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
                          '-i', '-', '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{TMP}/v.mp4'],
                         stdin=subprocess.PIPE)
    pts = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]
    bounds = [0.0] + [s[0] + LEAD for s in SCENES]
    N = int(bounds[-1] * FPS); first = None
    def make(j, t):
        a, b = bounds[j], bounds[j + 1]; im = SCENES[j][1](t - a, min(1, (t - a) / (b - a))); sub(im, SCENES[j][2]); return im
    for fi in range(N):
        t = fi / FPS
        j = max(i for i in range(len(SCENES)) if bounds[i] <= t)
        im = make(j, t)
        if j > 0 and t - bounds[j] < XF:
            im = Image.blend(make(j - 1, bounds[j] - 1 / FPS), im, (t - bounds[j]) / XF)
        band(im)
        if first is None: first = im
        for pt in pts:
            if int(pt * FPS) == fi: im.save(f'{TMP}/p_{pt}.jpg', quality=85)
        p.stdin.write(im.tobytes())
    for _ in range(int(0.4 * FPS)): p.stdin.write(first.tobytes())
    p.stdin.close(); p.wait()
    return N / FPS + 0.4

def audio(T):
    rd = lambda args: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error'] + args + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'],
                                                   capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
    n = int(T * SR)
    v = rd(['-i', f'{DD}/ses_D.mp3', '-af', f'aresample={SR},highpass=f=70,loudnorm=I=-16:TP=-2'])
    voice = np.zeros((n, 2), np.float32); s0 = int(LEAD * SR); voice[s0:s0 + len(v)] = v[:n - s0]
    m = rd(['-i', MUSIC]); m = np.tile(m, (n // len(m) + 1, 1))[:n] * 0.30
    env = np.convolve(np.abs(voice).mean(1), np.ones(int(0.25 * SR)) / int(0.25 * SR), 'same')
    m *= (1 - 0.6 * np.clip(env / 0.05, 0, 1))[:, None]
    fo = int(0.6 * SR); m[-fo:] *= np.linspace(1, 0, fo)[:, None]; m[:int(0.2 * SR)] *= np.linspace(0, 1, int(0.2 * SR))[:, None]
    # tebeşir sesi: her sahne başında kısa, filtreli gürültü
    rng = np.random.default_rng(1)
    for i, (end, _, _) in enumerate(SCENES):
        st = (0 if i == 0 else SCENES[i - 1][0]) + LEAD + 0.12; L = int(0.9 * SR); i0 = int(st * SR)
        nz = rng.normal(0, 1, L); nz = np.convolve(nz, [1, -0.9], 'same')
        am = 0.5 + 0.5 * np.sin(2 * np.pi * 7 * np.arange(L) / SR) ** 2
        ch = (nz * am * np.hanning(L) * 0.035)[:, None]
        if i0 + L < n: m[i0:i0 + L] += ch
    # finalde tek piyano notası
    i0 = int((SCENES[-2][0] + LEAD) * SR); tt = np.arange(int(2.5 * SR)) / SR
    note = sum(a * np.sin(2 * np.pi * 220 * h * tt) for h, a in ((1, 1), (2, .45), (3, .2), (4, .1))) * np.exp(-tt * 1.6) * 0.18
    L = min(len(note), n - i0); m[i0:i0 + L] += note[:L, None]
    (voice + m).astype(np.float32).tofile(f'{TMP}/mix.f32')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{TMP}/mix.f32',
                    '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5', '-ar', str(SR), f'{TMP}/mix.wav'], check=True)

if __name__ == '__main__':
    T = render(); audio(T)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/v.mp4', '-i', f'{TMP}/mix.wav', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', OUT], check=True)
    print(OUT)
