"""Asuman Birinci – farkındalık kurgusu (~32 sn).
Açılış: kendi mektup cümlesi (v4) → soru hook'u (v4) → gerçek görüntüler (v5) → 944 gün sayacı + aile talebi → ilk kareye dönüş.
Ablası: "yine kelepçeliydi" (v4'teki seslendirmeden). Gün sayısı kullanıcı tarafından doğrulandı: 944.
"""
import os, subprocess, numpy as np
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont, ImageFilter

D = os.path.dirname(os.path.abspath(__file__)); K = f'{D}/kaynak'
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
TMP = '/tmp/claude-0/s/176994638755/scratchpad/fk'; os.makedirs(TMP, exist_ok=True)
W, H, FPS, SR = 1080, 1920, 30, 48000
MUSIC = f'{os.path.dirname(D)}/gonderi_asuman_birinci/fon_muzigi.wav'
OUT = f'{D}/asuman_birinci_farkindalik.mp4'

@lru_cache(None)
def F(n, s, v=None):
    f = ImageFont.truetype(FD + n, s)
    if v: f.set_variation_by_name(v)
    return f
MS = lambda w, s: F('Montserrat.ttf', s, w)
AN = lambda s: F('Anton-Regular.ttf', s)
CV = lambda s: F('Caveat.ttf', s, 'Bold')
RED = (200, 22, 38)

# (kaynak, başlangıç, bitiş, tür)
SEG = [('v4', 16.22, 20.10, 'quote'),
       ('v4', 0.00, 4.45, 'hook'),
       ('v5', 0.00, 2.35, 'plain'),
       ('v5', 4.40, 8.62, 'plain'),
       ('v5', 14.45, 28.15, 'plain')]
ENDT, LOOPT = 3.6, 0.45

def frames(src, a, b):
    n = int(round((b - a) * FPS))
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(a), '-i', f'{K}/{src}.mp4', '-frames:v', str(n),
                          '-vf', f'fps={FPS},scale={W}:{H}:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                         stdout=subprocess.PIPE)
    for _ in range(n):
        buf = p.stdout.read(W * H * 3)
        if len(buf) < W * H * 3: break
        yield Image.frombytes('RGB', (W, H), buf)
    p.stdout.close(); p.wait()

def band(im):
    """İsim bandı: üstte, yüzü kapatmaz."""
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    d.rectangle([0, 0, W, 150], fill=(8, 8, 10, 205))
    d.rectangle([0, 150, W, 156], fill=RED + (255,))
    d.text((48, 30), 'ASUMAN BİRİNCİ', font=AN(56), fill='white')
    d.text((50, 102), 'Fizik öğretmeni · Antalya L Tipi Cezaevi', font=MS('SemiBold', 30), fill=(215, 215, 215))
    im.paste(ov, (0, 0), ov)

def quote_panel(im, t):
    """Kaynaktaki kademeli yazının üstüne tam cümle, 0. karede okunur."""
    reg = im.crop((0, 460, W, 1250)).filter(ImageFilter.GaussianBlur(18))
    im.paste(reg, (0, 460))
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    d.rounded_rectangle([50, 480, W - 50, 1225], 28, fill=(14, 14, 18, 225))
    d.rounded_rectangle([86, 518, 86 + 470, 572], 8, fill=RED + (255,))
    d.text((104, 524), 'ONUN MEKTUBUNDAN', font=MS('ExtraBold', 34), fill='white')
    lines = ['"Bir elim yatağa kelepçeli,', 'bir elimde seruma', 'takılı yattım."']
    y = 640
    for ln in lines:
        d.text((W // 2, y), ln, font=CV(104), fill='white', anchor='ma'); y += 130
    d.text((W // 2, y + 40), 'Asuman Birinci, eşine yazdığı mektupta', font=MS('Medium', 30), fill=(210, 210, 210), anchor='ma')
    im.paste(ov, (0, 0), ov)

def end_card(t):
    im = Image.new('RGB', (W, H), (10, 10, 12)); d = ImageDraw.Draw(im)
    k = min(1, t / 1.2); n = int(round(944 * (1 - (1 - k) ** 3)))
    d.text((W // 2, 470), f'{n}', font=AN(330), fill='white', anchor='ma')
    d.text((W // 2, 870), 'GÜNDÜR AİLESİNDEN AYRI', font=AN(78), fill=RED, anchor='ma')
    if t > 0.9:
        d.rectangle([140, 1010, W - 140, 1014], fill=(80, 80, 80))
        d.text((W // 2, 1060), 'Ablası:', font=MS('SemiBold', 40), fill=(190, 190, 190), anchor='ma')
        d.text((W // 2, 1115), '"Yine kelepçeliydi."', font=CV(84), fill='white', anchor='ma')
    if t > 1.6:
        d.text((W // 2, 1290), 'Ailesi infazın ertelenmesini', font=MS('ExtraBold', 52), fill='white', anchor='ma')
        d.text((W // 2, 1358), 've tedavisini istiyor.', font=MS('ExtraBold', 52), fill='white', anchor='ma')
    band(im)
    return im

def render():
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
                          '-i', '-', '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{TMP}/v.mp4'],
                         stdin=subprocess.PIPE)
    first = None; prev = os.environ.get('PREVIEW'); fi = 0
    pts = [float(x) for x in prev.split(',')] if prev else []
    def put(im):
        nonlocal fi
        for pt in pts:
            if int(pt * FPS) == fi: im.save(f'{TMP}/p_{pt}.jpg', quality=85)
        p.stdin.write(im.tobytes()); fi += 1
    for src, a, b, kind in SEG:
        for i, im in enumerate(frames(src, a, b)):
            if kind == 'quote': quote_panel(im, i / FPS)
            band(im)
            if first is None: first = im.copy()
            put(im)
    for i in range(int(ENDT * FPS)): put(end_card(i / FPS))
    for i in range(int(LOOPT * FPS)): put(first)
    p.stdin.close(); p.wait()

def audio():
    parts = []
    for j, (src, a, b, _) in enumerate(SEG):
        o = f'{TMP}/a{j}.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-t', str(b - a), '-i', f'{K}/{src}.mp4', '-vn',
                        '-af', f'aresample={SR},highpass=f=70,afade=t=in:d=0.04,afade=t=out:st={b - a - 0.06:.3f}:d=0.06,loudnorm=I=-16:TP=-2',
                        '-ac', '2', '-ar', str(SR), o], check=True)
        parts.append(o)
    rd = lambda f: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'],
                                                capture_output=True).stdout, np.float32).reshape(-1, 2)
    segs = []
    for (src, a, b, _), f in zip(SEG, parts):
        x = rd(f); n = int(round((b - a) * FPS)) * SR // FPS
        x = np.pad(x, ((0, max(0, n - len(x))), (0, 0)))[:n]; segs.append(x)
    body = np.concatenate(segs)
    tail = int((ENDT + LOOPT) * SR)
    m = rd(MUSIC); m = m[int(20 * SR):int(20 * SR) + tail] * 0.55
    env = np.ones(len(m)); fo = int(0.5 * SR); env[-fo:] = np.linspace(1, 0, fo); env[:int(0.15 * SR)] = np.linspace(0, 1, int(0.15 * SR))
    m = m * env[:, None]
    # sayaç vuruşu
    tt = np.arange(int(0.5 * SR)) / SR; hit = (np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 7) * 0.6)[:, None]
    m[:len(hit)] += hit
    mix = np.concatenate([body, m]).astype(np.float32)
    mix.tofile(f'{TMP}/mix.f32')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{TMP}/mix.f32',
                    '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5', '-ar', str(SR), f'{TMP}/mix.wav'], check=True)

if __name__ == '__main__':
    render(); audio()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/v.mp4', '-i', f'{TMP}/mix.wav', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', OUT], check=True)
    print(OUT)
