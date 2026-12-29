"""Asuman Birinci – "Dün / Bugün" karşılaştırma kurgusu.
Üst panel DÜN: gerçek hayatından fotoğraflar. Alt panel BUGÜN: cezaevi, mektup, hastane, kelepçe.
Ortada seslendirmenin alt yazısı; tek ses (video 5, 0–28.15 sn). Sonda 944 gün kartı, ilk kareye dönüş.
"""
import os, subprocess, numpy as np
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont

D = os.path.dirname(os.path.abspath(__file__)); K = f'{D}/kaynak'
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
TMP = '/tmp/claude-0/s/176994638755/scratchpad/db'; os.makedirs(TMP, exist_ok=True)
W, H, FPS, SR = 1080, 1920, 30, 48000
MUSIC = f'{os.path.dirname(D)}/gonderi_asuman_birinci/fon_muzigi.wav'
OUT = f'{D}/asuman_birinci_dun_bugun.mp4'
RED = (200, 22, 38)
PT, PB, PH = 170, 1100, 720          # üst panel y, alt panel y, panel yüksekliği

@lru_cache(None)
def F(n, s, v=None):
    f = ImageFont.truetype(FD + n, s)
    if v: f.set_variation_by_name(v)
    return f
MS = lambda w, s: F('Montserrat.ttf', s, w)
AN = lambda s: F('Anton-Regular.ttf', s)
CV = lambda s: F('Caveat.ttf', s, 'Bold')
TL = lambda s, f: ImageDraw.Draw(Image.new('L', (1, 1))).textlength(s, font=f)

# DÜN fotoğrafları: (kaynak, zaman, kırpma x0,y0,x1,y1)
STILL = {'portre': ('v5', 1.0, (0, 200, 720, 680)),
         'deniz': ('v5', 6.0, (0, 120, 720, 600)),
         'aile': ('v1', 27.5, (0, 20, 720, 500)),
         'cerceve': ('v1', 34.0, (67, 170, 652, 560))}
# BUGÜN görüntüleri: (kaynak, başlangıç, kaynak süresi, kırpma)
LIVE = {'kelepce': ('v4', 0.0, 4.4, (0, 230, 720, 710)),
        'mektuplar': ('v5', 9.0, 5.0, (0, 200, 720, 680)),
        'hastane': ('v5', 14.6, 4.7, (0, 290, 720, 770)),
        'cezaevi': ('v5', 19.7, 3.0, (0, 280, 720, 760)),
        'mektup': ('v4', 16.3, 3.8, (0, 250, 720, 730))}
# (bitiş sn, alt yazı, DÜN, BUGÜN)
SENT = [(2.30, 'Bu yüz bir fizik öğretmenine ait.', 'portre', 'kelepce'),
        (8.62, "Asuman Birinci, Mayıs 2024'ten beri Antalya L Tipi Cezaevi'nde.", 'deniz', 'cezaevi'),
        (14.40, 'Ailesinin anlattığına göre uzun süredir ağır kanamalar ve kansızlıkla mücadele ediyor.', 'aile', 'mektuplar'),
        (19.70, 'Aralık ayında mide kanaması ve böbrek yetmezliği nedeniyle hastaneye kaldırıldı.', 'cerceve', 'hastane'),
        (22.90, 'Üç gün sonra yeniden cezaevine gönderildi.', 'deniz', 'kelepce'),
        (28.15, 'Ailesi, tedavisinin sürdürülebilmesi için infazının ertelenmesini istiyor.', 'aile', 'mektup')]
ENDT, LOOPT = 3.8, 0.45

def grab(src, t):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(t), '-i', f'{K}/{src}.mp4', '-frames:v', '1', '-f', 'rawvideo',
                        '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return Image.frombytes('RGB', (720, 1280), b)

def live_frames(key, n):
    src, a, span, (x0, y0, x1, y1) = LIVE[key]
    out = n / FPS; sp = min(1.0, span / out)
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(span), '-i', f'{K}/{src}.mp4',
                          '-vf', f'setpts=PTS/{sp:.4f},fps={FPS},crop={x1 - x0}:{y1 - y0}:{x0}:{y0},scale={W}:{PH}:flags=lanczos',
                          '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    last = None
    for _ in range(n):
        buf = p.stdout.read(W * PH * 3)
        if len(buf) == W * PH * 3: last = Image.frombytes('RGB', (W, PH), buf)
        yield last
    p.stdout.close(); p.wait()

@lru_cache(None)
def still(key):
    src, t, box = STILL[key]
    return grab(src, t).crop(box)

def kb(key, k):
    """Ken Burns: hafif yakınlaşma."""
    im = still(key); w, h = im.size; z = 1 + 0.07 * k
    cw, ch = w / z, h / z; x0, y0 = (w - cw) / 2, (h - ch) / 2
    return im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((W, PH), Image.LANCZOS)

def chip(d, x, y, txt, bg, fg='white'):
    f = AN(54); w = TL(txt, f)
    d.rectangle([x, y, x + w + 36, y + 74], fill=bg); d.text((x + 18, y + 4), txt, font=f, fill=fg)

def wrap(s, f, mw):
    out, cur = [], ''
    for w_ in s.split():
        c = (cur + ' ' + w_).strip()
        if TL(c, f) <= mw: cur = c
        else: out.append(cur); cur = w_
    return out + [cur]

def frame(top, bot, cap, k_cap):
    im = Image.new('RGB', (W, H), (10, 10, 12)); d = ImageDraw.Draw(im)
    im.paste(top, (0, PT)); im.paste(bot, (0, PB))
    d.rectangle([0, PT + PH, W, PB], fill=(10, 10, 12))
    d.rectangle([0, PB - 6, W, PB], fill=RED)
    chip(d, 36, PT + 26, 'DÜN', (245, 245, 245), (15, 15, 15))
    chip(d, 36, PB + 26, 'BUGÜN', RED)
    # alt yazı
    f = MS('Bold', 44); ls = wrap(cap, f, W - 120); y = PT + PH + (PB - PT - PH - len(ls) * 56) // 2
    a = int(255 * min(1, k_cap / 0.15))
    for ln in ls:
        d.text((W // 2, y), ln, font=f, fill=(a, a, a), anchor='ma'); y += 56
    # alt şerit
    d.rectangle([0, PB + PH, W, H], fill=(10, 10, 12))
    d.text((W // 2, PB + PH + 26), '944 GÜNDÜR AİLESİNDEN AYRI', font=AN(52), fill=RED, anchor='ma')
    band(im)
    return im

def band(im):
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 150], fill=(8, 8, 10)); d.rectangle([0, 150, W, 156], fill=RED)
    d.text((48, 30), 'ASUMAN BİRİNCİ', font=AN(56), fill='white')
    d.text((50, 102), 'Fizik öğretmeni · Antalya L Tipi Cezaevi', font=MS('SemiBold', 30), fill=(215, 215, 215))

def end_card(t):
    im = Image.new('RGB', (W, H), (10, 10, 12)); d = ImageDraw.Draw(im)
    top = kb('portre', 1).resize((W // 2 - 30, int((W // 2 - 30) / 1.5)))
    im.paste(top, (20, 260))
    d.text((W // 4 + 5, 640), 'DÜN', font=AN(70), fill='white', anchor='ma')
    d.text((W // 4 + 5, 730), 'Fizik anlatırdı.', font=MS('SemiBold', 36), fill=(210, 210, 210), anchor='ma')
    k = min(1, t / 1.1); n = int(round(944 * (1 - (1 - k) ** 3)))
    d.text((3 * W // 4 - 5, 290), f'{n}', font=AN(200), fill=RED, anchor='ma')
    d.text((3 * W // 4 - 5, 640), 'BUGÜN', font=AN(70), fill=RED, anchor='ma')
    d.text((3 * W // 4 - 5, 730), 'gündür ailesinden ayrı.', font=MS('SemiBold', 36), fill=(210, 210, 210), anchor='ma')
    d.rectangle([W // 2 - 2, 260, W // 2 + 2, 790], fill=(70, 70, 70))
    if t > 1.2:
        d.text((W // 2, 950), 'Ailesi tek şey istiyor:', font=MS('SemiBold', 44), fill=(200, 200, 200), anchor='ma')
        d.text((W // 2, 1030), 'İnfazı ertelensin,', font=AN(96), fill='white', anchor='ma')
        d.text((W // 2, 1150), 'tedavi olsun.', font=AN(96), fill='white', anchor='ma')
    if t > 2.0:
        d.text((W // 2, 1360), 'Ablası: "Yine kelepçeliydi."', font=CV(70), fill=(225, 225, 225), anchor='ma')
    band(im)
    return im

def render():
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
                          '-i', '-', '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{TMP}/v.mp4'],
                         stdin=subprocess.PIPE)
    pts = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]; fi = 0; first = None
    def put(im):
        nonlocal fi
        for pt in pts:
            if int(pt * FPS) == fi: im.save(f'{TMP}/p_{pt}.jpg', quality=85)
        p.stdin.write(im.tobytes()); fi += 1
    t0 = 0.0
    for t1, cap, dk, bk in SENT:
        n = int(round(t1 * FPS)) - int(round(t0 * FPS))
        for i, bot in enumerate(live_frames(bk, n)):
            im = frame(kb(dk, i / max(1, n - 1)), bot, cap, 1.0 if t0 == 0 else i / FPS)
            if first is None: first = im.copy()
            put(im)
        t0 = t1
    for i in range(int(ENDT * FPS)): put(end_card(i / FPS))
    for i in range(int(LOOPT * FPS)): put(first)
    p.stdin.close(); p.wait()

def audio():
    rd = lambda args: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error'] + args + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'],
                                                   capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
    T = SENT[-1][0]
    body = rd(['-ss', '0', '-t', str(T), '-i', f'{K}/v5.mp4', '-vn', '-af',
               f'aresample={SR},highpass=f=70,afade=t=out:st={T - 0.08}:d=0.08,loudnorm=I=-16:TP=-2'])
    n = int(round(T * FPS)) * SR // FPS; body = np.pad(body, ((0, max(0, n - len(body))), (0, 0)))[:n]
    tail = int((ENDT + LOOPT) * SR)
    m = rd(['-i', MUSIC])[int(20 * SR):int(20 * SR) + tail] * 0.55
    env = np.ones(len(m)); fo = int(0.5 * SR); env[-fo:] = np.linspace(1, 0, fo); env[:int(0.15 * SR)] = np.linspace(0, 1, int(0.15 * SR))
    m *= env[:, None]
    tt = np.arange(int(0.5 * SR)) / SR; m[:len(tt)] += (np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 7) * 0.6)[:, None]
    np.concatenate([body, m]).astype(np.float32).tofile(f'{TMP}/mix.f32')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{TMP}/mix.f32',
                    '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5', '-ar', str(SR), f'{TMP}/mix.wav'], check=True)

if __name__ == '__main__':
    render(); audio()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/v.mp4', '-i', f'{TMP}/mix.wav', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', OUT], check=True)
    print(OUT)
