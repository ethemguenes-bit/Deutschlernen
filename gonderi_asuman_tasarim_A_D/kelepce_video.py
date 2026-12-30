"""Asuman Birinci – Kelepçe kapağından kısa video (9:16, ~27 sn). Ses: kullanıcının ürettiği K/ses_K.mp3."""
import os, sys, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tahta as T, bos_sandalye as B

D = T.D; W, H, FPS, SR = 1080, 1920, 30, 48000
TMP = '/tmp/claude-0/s/176994638755/scratchpad/kv'; os.makedirs(TMP, exist_ok=True)
OUT = f'{D}/asuman_birinci_kelepce.mp4'
RED = (215, 38, 48); CREAM = (247, 238, 222); LEAD = 0.2
AN, MS, CV = T.AN, T.MS, B.CV

def shade(im, y0, y1, a0, a1):
    m = Image.new('L', (1, H))
    for y in range(H):
        k = min(1, max(0, (y - y0) / (y1 - y0))); m.putpixel((0, y), int(a0 + (a1 - a0) * k))
    im.paste((8, 8, 8), (0, 0), m.resize((W, H)))

def polaroid(size, rot):
    ph = B.real('portre').resize((size, size), Image.LANCZOS)
    c = Image.new('RGB', (size + 28, size + 70), (247, 245, 239)); c.paste(ph, (14, 14))
    c = c.rotate(rot, expand=True, resample=Image.BICUBIC, fillcolor=(0, 0, 0))
    return c, c.convert('L').point(lambda v: 255 if v > 3 else 0)

def put_card(im, size, rot, x, y, a=1.0):
    c, m = polaroid(size, rot); m = m.point(lambda v: int(v * a))
    sh = Image.new('L', (W, H), 0); sh.paste(m, (x + 14, y + 20)); sh = sh.filter(ImageFilter.GaussianBlur(16))
    im.paste((0, 0, 0), (0, 0), sh.point(lambda v: int(v * 0.7))); im.paste(c, (x, y), m)

def center(d, txt, y, f, c): d.text((W // 2, y), txt, font=f, fill=c, anchor='ma')

# --- sahneler ---
def s_hook(t, k):
    im = T.kb(T.bg('D4'), k, 1.0, 1.05, 0.5, 0.45); shade(im, 150, 760, 235, 0); shade(im, 1250, 1700, 0, 240)
    put_card(im, 250, 5, W - 330, 190)
    d = ImageDraw.Draw(im); y = 200
    for ln in ['"Bir elim yatağa', 'kelepçeli, bir elimde', 'seruma takılı yattım."']:
        d.text((55, y), ln, font=CV(80), fill='white'); y += 92
    d.text((58, y + 10), "Eşine yazdığı mektuptan", font=MS('SemiBold', 30), fill=(215, 215, 215))
    center(d, 'AĞIR HASTA. HASTANEDEN', 1330, AN(86), CREAM); center(d, 'YENİDEN CEZAEVİNE.', 1430, AN(100), RED)
    return im
def s_kim(t, k):
    im = T.kb(T.pinned(t / 0.4), k, 1.0, 1.05, 0.5, 0.35)
    T.lines_chalk(im, [('FİZİK ÖĞRETMENİ', W // 2, 1110, 96, T.CH_W), ('ASUMAN BİRİNCİ', W // 2, 1230, 120, T.CH_R)], t, 0.25, 22)
    return im
def s_agir(t, k):
    im = B.kb(B.paint('A5'), k, 1.0, 1.08, 0.4, 0.55); shade(im, 1150, 1600, 0, 230)
    d = ImageDraw.Draw(im); a = min(1, t / 0.15)
    center(d, 'AİLESİNE GÖRE', 1300, AN(90), tuple(int(v * a) for v in CREAM)); center(d, 'AĞIR HASTA', 1405, AN(130), tuple(int(v * a) for v in RED))
    return im
def s_aralik(t, k):
    im = T.kb(T.bg('D4'), k, 1.0, 1.1, 0.4, 0.45)
    T.lines_chalk(im, [('ARALIK: mide kanaması', W // 2, 1340, 72, T.CH_W), ('böbrek yetmezliği', W // 2, 1430, 72, T.CH_W)], t, 0.1, 22)
    return im
def s_geri(t, k):
    im = T.kb(T.bg('D4'), k, 1.25, 1.6, 0.8, 0.52); shade(im, 1150, 1600, 0, 220)
    d = ImageDraw.Draw(im); a = min(1, t / 0.12)
    center(d, '3 GÜN SONRA', 1310, AN(96), tuple(int(v * a) for v in CREAM)); center(d, 'YENİDEN CEZAEVİNE', 1420, AN(110), tuple(int(v * a) for v in RED))
    return im
def s_gun(t, k):
    bg = ImageEnhance.Brightness(B.paint('A1').filter(ImageFilter.GaussianBlur(14))).enhance(0.35)
    im = B.kb(bg, k, 1.0, 1.05); d = ImageDraw.Draw(im)
    e = min(1, t / 1.4); n = int(round(944 * (1 - (1 - e) ** 3)))
    center(d, f'{n}', 560, AN(360), 'white'); center(d, 'GÜNDÜR AİLESİNDEN AYRI', 1000, AN(80), RED)
    return im
def s_soru(t, k):
    im = Image.new('RGB', (W, H), (8, 8, 8)); d = ImageDraw.Draw(im)
    put_card(im, 220, -4, (W - 248) // 2, 300, min(1, t / 0.4))
    a = min(1, t / 0.2); c = tuple(int(255 * a) for _ in range(3))
    center(d, 'İnfazının ertelenmesi', 760, MS('ExtraBold', 74), c)
    center(d, 'için daha ne olması', 860, MS('ExtraBold', 74), c)
    center(d, 'gerekiyor?', 960, AN(150), tuple(int(v * a) for v in RED))
    return im

SCENES = [(4.15, s_hook, '"Bir elim yatağa kelepçeli, bir elimde seruma takılı yattım."'),
          (9.35, s_kim, 'Bu cümleyi fizik öğretmeni Asuman Birinci, eşine yazdığı mektupta yazdı.'),
          (11.45, s_agir, 'Ailesine göre ağır hasta.'),
          (16.30, s_aralik, 'Aralık ayında mide kanaması ve böbrek yetmezliği nedeniyle hastaneye kaldırıldı.'),
          (19.20, s_geri, 'Üç gün sonra yeniden cezaevine gönderildi.'),
          (22.20, s_gun, '944 gündür ailesinden ayrı.'),
          (27.60, s_soru, 'İnfazının ertelenmesi için daha ne olması gerekiyor?')]
XF = 0.25

def render():
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
                          '-i', '-', '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{TMP}/v.mp4'],
                         stdin=subprocess.PIPE)
    pts = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]
    bounds = [0.0] + [s[0] + LEAD for s in SCENES]; N = int(bounds[-1] * FPS); first = None
    def make(j, t):
        a, b = bounds[j], bounds[j + 1]; im = SCENES[j][1](t - a, min(1, (t - a) / (b - a)))
        if j > 0: T.sub(im, SCENES[j][2])
        return im
    for fi in range(N):
        t = fi / FPS; j = max(i for i in range(len(SCENES)) if bounds[i] <= t); im = make(j, t)
        if j > 0 and t - bounds[j] < XF: im = Image.blend(make(j - 1, bounds[j] - 1 / FPS), im, (t - bounds[j]) / XF)
        T.band(im)
        if first is None: first = im
        for pt in pts:
            if int(pt * FPS) == fi: im.save(f'{TMP}/p_{pt}.jpg', quality=85)
        p.stdin.write(im.tobytes())
    for _ in range(int(0.4 * FPS)): p.stdin.write(first.tobytes())
    p.stdin.close(); p.wait(); return N / FPS + 0.4

def audio(Tt):
    rd = lambda args: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error'] + args + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'],
                                                   capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
    n = int(Tt * SR)
    v = rd(['-i', f'{D}/K/ses_K.mp3', '-af', f'aresample={SR},highpass=f=70,loudnorm=I=-16:TP=-2'])
    voice = np.zeros((n, 2), np.float32); s0 = int(LEAD * SR); voice[s0:s0 + len(v)] = v[:n - s0]
    m = rd(['-i', T.MUSIC]); m = np.tile(m, (n // len(m) + 1, 1))[:n] * 0.30
    env = np.convolve(np.abs(voice).mean(1), np.ones(int(0.25 * SR)) / int(0.25 * SR), 'same')
    m *= (1 - 0.6 * np.clip(env / 0.05, 0, 1))[:, None]
    fo = int(0.6 * SR); m[-fo:] *= np.linspace(1, 0, fo)[:, None]; m[:int(0.2 * SR)] *= np.linspace(0, 1, int(0.2 * SR))[:, None]
    tt = np.arange(int(0.6 * SR)) / SR; hit = (np.sin(2 * np.pi * 50 * tt) * np.exp(-tt * 6) * 0.5)[:, None]
    for at in (0.0, SCENES[3][0] + LEAD, SCENES[5][0] + LEAD):     # açılış, "3 gün sonra", soru
        i = int(at * SR); L = min(len(hit), n - i); m[i:i + L] += hit[:L]
    (voice + m).astype(np.float32).tofile(f'{TMP}/mix.f32')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{TMP}/mix.f32',
                    '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5', '-ar', str(SR), f'{TMP}/mix.wav'], check=True)

if __name__ == '__main__':
    Tt = render(); audio(Tt)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/v.mp4', '-i', f'{TMP}/mix.wav', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', OUT], check=True)
    print(OUT)
