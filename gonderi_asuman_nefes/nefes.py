"""Asuman Birinci'ye Nefes Ol – Eyüp Birinci'nin açıklamasından acil çağrı videosu (9:16, ~60 sn)."""
import os, sys, subprocess, wave, numpy as np
sys.path.insert(0, '/home/user/Deutschlernen/gonderi_feti_yildiz')
from tasarim_ornekleri import MS, TL, FD
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
from functools import lru_cache
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = f'{HERE}/kaynak.mp4'
SC = '/tmp/claude-0/s/176994638755/scratchpad/asn/r'; os.makedirs(SC, exist_ok=True)
OUT = f'{HERE}/asuman_birinci_nefes_ol.mp4'
W, H, FPS = 1080, 1920, 30; RED = (226, 30, 40); WH = (255, 255, 255)
MUSIC = '/home/user/Deutschlernen/gonderi_asuman_birinci/fon_muzigi.wav'
@lru_cache(None)
def M(w, s): return MS(w, s)
@lru_cache(None)
def AN(s): return ImageFont.truetype(FD + 'Anton-Regular.ttf', s)
def ap(t, a, d): return float(np.clip((t - a) / d, 0, 1))
def ease(x): return 1 - (1 - x) ** 3
ALL = [  # (başla, bitir, altyazı, damga)
 (86.75, 91.75, 'BIG:Eşimin tedavisinin yapılmasını istiyoruz.@1.9@YAVAŞ YAVAŞ|ÖLÜME DOĞRU', None, 'Eşimin tedavisinin yapılmasını istiyoruz. Çünkü yavaş yavaş ölüme doğru giden bir süreç.'),
 (4.93, 10.6, '28 Mayıs 2024 tarihinde Antalya … cezaevine konulan Asuman Birinci\'nin eşiyim.', '28 MAYIS 2024', None),
 (26.15, 29.9, 'İçeri girdikten beri hiç tedavileri göremedi.', 'TEDAVİ YOK', None),
 (42.98, 46.6, 'Kurum doktoru herhangi bir şey yapmadı, sevki yapmadı.', 'SEVK YOK', None),
 (55.45, 66.5, '"Güneş göremiyoruz, vitamin alamıyoruz" dediğinde, "Bari D vitamini yazın, B12 vitamini yazın" dediğinde de "Ben vitamin yazmam" dedi. "Biz ne yapacağız içeride?" dediğinde de "Ben mi düşürdüm sizi içeriye?"', '"BEN VİTAMİN YAZMAM"', None),
 (67.1, 75.95, 'Şu an içeride şahsi işlerini bile görmekte zorlanıyor. Çok halsiz, yerinden kalkamıyor. Arkadaşlarının desteğiyle ancak yaşamını devam ettirebiliyor.', 'YERİNDEN KALKAMIYOR', None),
 (100.1, 105.7, 'Şimdi eşim de yavaş yavaş ciddi bir işkence içerisinde yaşam mücadelesi veriyor.', None, None),
 (106.2, 112.3, 'Bir an önce tedavisinin yapılmasını istiyoruz. 3 tane çocuğu var; zaten bu çocukları düşünmekten kendisi perişan oldu.', '3 ÇOCUK ANNESİ', None),
 (112.7, 115.62, 'Bir de hastalıkla mücadele ediyor. Her gün daha kötüye doğru gidiyor.', 'HER GÜN DAHA KÖTÜ', None),
 (112.7, 115.62, 'BIG:Bir de hastalıkla mücadele ediyor.@1.45@HER GÜN|DAHA KÖTÜYE', None, None)]
PART = os.environ.get('PART', '')
SEG = {'': ALL[:9], '1': ALL[0:5], '2': [ALL[9], ALL[5], ALL[6], ALL[7]]}[PART]
if PART: OUT = f'{HERE}/asuman_birinci_nefes_ol_bolum{PART}.mp4'; SC = SC + PART; os.makedirs(SC, exist_ok=True)
KEYS = {'ölüme', 'tedavileri', 'göremedi.', 'sevki', 'yazmam"', 'düşürdüm', 'kalkamıyor.', 'işkence', 'çocuğu', 'kötüye', 'tedavisinin', 'halsiz,'}
OFF = [0.0]
for a, b, *_ in SEG: OFF.append(round(OFF[-1] + b - a, 3))
CUT = OFF[-1]; ENDD = 6.0; DUR = round(CUT + ENDD, 2)

def chunks(text):
    ws = text.split(); out, cur = [], []
    for w in ws:
        cur.append(w)
        if len(' '.join(cur)) > 34 or w[-1] in '.?' and len(' '.join(cur)) > 14: out.append(' '.join(cur)); cur = []
    if cur: out.append(' '.join(cur))
    return out
CAPS = []   # (t0, t1, text, big)
for i, (a, b, cap, st, full) in enumerate(SEG):
    if cap.startswith('BIG:'):
        pre, tb, big = cap[4:].split('@'); tb = float(tb)
        CAPS.append((OFF[i], OFF[i] + tb, pre, False))
        CAPS.append((OFF[i] + tb, OFF[i + 1], big, True)); continue
    cs = chunks(cap); tot = sum(len(c) for c in cs); t = OFF[i]
    for c in cs:
        d = (b - a) * len(c) / tot; CAPS.append((t, t + d, c, False)); t += d

def extract():
    if os.path.exists(f'{SC}/done'): return
    parts = ''.join(f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS,fps={FPS}[v{j}];' for j, (a, b, *_) in enumerate(SEG))
    fc = parts + ''.join(f'[v{j}]' for j in range(len(SEG))) + f'concat=n={len(SEG)}:v=1:a=0,scale=1080:1937:flags=lanczos,crop=1080:1920:0:0,unsharp=5:5:0.5[o]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-filter_complex', fc, '-map', '[o]', '-q:v', '3', f'{SC}/%05d.jpg'], check=True)
    open(f'{SC}/done', 'w').close()
NFR = None
def vframe(k):
    global NFR
    if NFR is None: NFR = len([f for f in os.listdir(SC) if f.endswith('.jpg')])
    return Image.open(f'{SC}/{min(max(k, 0), NFR - 1) + 1:05d}.jpg').convert('RGB')
GRAD = Image.new('RGBA', (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(GRAD)
for y in range(960, H): gd.line([(0, y), (W, y)], fill=(0, 0, 0, int(235 * min(1, (y - 960) / 420))))

def ecg(d, t, y0, amp, col, speed=260):
    xs = np.arange(40, 1041, 3); tau = t - (1040 - xs) / speed
    per = 1.25; ph = np.mod(tau, per)
    v = 0.9 * np.exp(-((ph - 0.1) / 0.016) ** 2) - 0.25 * np.exp(-((ph - 0.13) / 0.014) ** 2) + 0.15 * np.exp(-((ph - 0.33) / 0.05) ** 2)
    v *= 0.55 + 0.45 * np.sin(np.floor(tau / per) * 1.7) ** 2   # zayıf, düzensiz
    pts = [(int(x), int(y0 - y * amp)) for x, y in zip(xs, v)]
    d.line(pts, fill=col + (80,), width=10); d.line(pts, fill=col + (255,), width=4)
    d.ellipse([pts[-1][0] - 6, pts[-1][1] - 6, pts[-1][0] + 6, pts[-1][1] + 6], fill=WH + (255,))

def caption(d, t):
    for t0, t1, s, big in CAPS:
        if t0 <= t < t1: break
    else: return
    rel = t - t0; pop = ease(ap(rel, 0, 0.15))
    if big:
        for j, (ln, c) in enumerate(zip(s.split('|'), (WH, RED))):
            d.text((W / 2, 1400 + j * 150), ln, font=AN(int(145 * (1.15 - 0.15 * pop))), fill=c + (int(255 * pop),), anchor='mm', stroke_width=5, stroke_fill=(0, 0, 0, 255))
        return
    f = M('ExtraBold', 60); ws = s.split(); lines, cur = [], []
    for w in ws:
        if cur and TL(' '.join(cur + [w]), f) > 960: lines.append(cur); cur = [w]
        else: cur.append(w)
    lines.append(cur); y = 1440 - (len(lines) - 1) * 38; k = 0
    for ln in lines:
        x = (W - TL(' '.join(ln), f)) / 2
        for w in ln:
            on = rel >= (t1 - t0) * 0.85 * k / len(ws); tw = TL(w, f)
            if w.strip('“”"') in KEYS or w in KEYS:
                if on: d.rectangle([x - 8, y - 38, x + tw + 8, y + 40], fill=RED + (int(235 * pop),))
            d.text((x, y), w, font=f, fill=(WH if on else (150, 150, 156)) + (int(255 * pop),), anchor='lm', stroke_width=3, stroke_fill=(0, 0, 0, 220))
            x += tw + TL(' ', f); k += 1
        y += 76

def seg_at(t):
    for i in range(len(SEG)):
        if OFF[i] <= t < OFF[i + 1]: return i
    return None

def frame(t):
    if t >= CUT: return end_card(t - CUT)
    i = seg_at(t); k = int(t * FPS)
    im = vframe(k); im = ImageEnhance.Color(im).enhance(0.8)
    im = Image.alpha_composite(im.convert('RGBA'), GRAD); d = ImageDraw.Draw(im)
    # damga
    st = SEG[i][3]; rel = t - OFF[i]
    if st and 0.25 <= rel < OFF[i + 1] - OFF[i]:
        aa = ease(ap(rel, 0.25, 0.22)); f = AN(int(64 * (1.4 - 0.4 * aa))); tw = int(TL(st, f))
        lay = Image.new('RGBA', (tw + 60, 110), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
        ld.rectangle([0, 0, tw + 59, 109], outline=RED + (int(255 * aa),), width=6, fill=(0, 0, 0, int(120 * aa)))
        ld.text(((tw + 60) / 2, 55), st, font=f, fill=RED + (int(255 * aa),), anchor='mm')
        lay = lay.rotate(4, expand=True, resample=Image.BICUBIC); im.alpha_composite(lay, (50, 1000))
    # isim bandı
    d.rectangle([40, 1180, 56, 1290], fill=RED + (255,))
    d.rectangle([56, 1180, 56 + max(TL('EYÜP BİRİNCİ', M('Black', 46)), TL('Eşi Asuman Birinci için konuşuyor', M('Medium', 30))) + 50, 1290], fill=(0, 0, 0, 200))
    d.text((80, 1214), 'EYÜP BİRİNCİ', font=M('Black', 46), fill=WH + (255,), anchor='lm')
    d.text((80, 1264), 'Eşi Asuman Birinci için konuşuyor', font=M('Medium', 30), fill=(215, 215, 220, 255), anchor='lm')
    caption(d, t)
    # monitör şeridi
    d.line([(40, 1660), (1040, 1660)], fill=(255, 255, 255, 40), width=1)
    d.ellipse([40, 1688, 64, 1712], fill=RED + (255 if int(t * 2) % 2 == 0 else 120,)); d.text((76, 1700), 'ASUMAN BİRİNCİ', font=M('Black', 30), fill=RED + (255 if int(t * 2) % 2 == 0 else 150,), anchor='lm')
    d.text((1040, 1700), ('BÖLÜM ' + PART + '/2 · ' if PART else '') + 'Ailesine göre sağlık durumu kritik', font=M('Medium', 26), fill=(200, 200, 205, 255), anchor='rm')
    ecg(d, t, 1830, 70, RED)
    im = im.convert('RGB')
    if t < 0.35: im = Image.blend(Image.new('RGB', im.size, (0, 0, 0)), im, 0.4 + 0.6 * ap(t, 0, 0.35))
    for o in OFF[1:-1]:
        if o <= t < o + 0.12: im = Image.blend(im, Image.new('RGB', im.size, (255, 255, 255)), 0.35 * (1 - ap(t, o, 0.12)))
    if CUT - 0.5 <= t: im = Image.blend(im, Image.new('RGB', im.size, (0, 0, 0)), ap(t, CUT - 0.5, 0.5))
    return im

def end_card(r):
    im = Image.new('RGBA', (W, H), (5, 5, 7, 255)); d = ImageDraw.Draw(im)
    L = [(0.2, 520, 'ASUMAN BİRİNCİ', AN(110), WH), (0.7, 640, 'Öğretmen · 3 çocuk annesi', M('Bold', 44), (210, 210, 215)),
         (1.3, 780, "28 Mayıs 2024'ten beri cezaevinde.", M('SemiBold', 44), WH),
         (1.9, 850, 'Eşine göre tedavisi yapılmıyor,' if PART != '1' else 'Eşine göre tedavi göremiyor,', M('SemiBold', 44), WH),
         (2.3, 920, 'her gün daha kötüye gidiyor.' if PART != '1' else 'sevk edilmiyor.', M('SemiBold', 44), WH),
         (3.1, 1090, 'TEDAVİSİ YAPILSIN.', AN(120), RED), (3.9, 1220, "Asuman Birinci'ye nefes ol.", M('Black', 52), WH)]
    for t0, y, s, f, c in L:
        a = ease(ap(r, t0, 0.45))
        if a > 0: d.text((W / 2, y + 20 * (1 - a)), s, font=f, fill=c + (int(255 * a),), anchor='mm')
    ecg(d, CUT + r, 1600, 60, RED)
    im = im.convert('RGB')
    if r > ENDD - 0.4: im = Image.blend(im, Image.new('RGB', im.size, (0, 0, 0)), ap(r, ENDD - 0.4, 0.4))
    return im

SR = 48000
def rd(p):
    with wave.open(p) as w: return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
def wr(p, y):
    with wave.open(p, 'w') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
def put(y, s, t):
    i = int(t * SR); j = min(len(y), i + len(s))
    if 0 <= i < len(y): y[i:j] += s[:j - i]
def tone(f, d, g, dec):
    tt = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * tt) * np.exp(-tt * dec) * g
def audio():
    n = int(DUR * SR)
    parts = ''.join(f'[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b - a - 0.05:.3f}:d=0.05[a{j}];' for j, (a, b, *_) in enumerate(SEG))
    fc = parts + ''.join(f'[a{j}]' for j in range(len(SEG))) + f'concat=n={len(SEG)}:v=0:a=1,aresample={SR},highpass=f=80,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-16:TP=-2[o]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-filter_complex', fc, '-map', '[o]', '-ac', '1', '-ar', str(SR), f'{SC}/v.wav'], check=True)
    sp = np.zeros(n, np.float32); put(sp, rd(f'{SC}/v.wav'), 0)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-stream_loop', '-1', '-i', MUSIC, '-t', str(DUR), '-ac', '1', '-ar', str(SR), f'{SC}/m.wav'], check=True)
    mu = rd(f'{SC}/m.wav')[:n]; mu = np.pad(mu, (0, n - len(mu)))
    env = np.convolve((np.abs(sp) > 0.01).astype(np.float32), np.ones(int(0.3 * SR)) / (0.3 * SR), 'same')
    tt = np.arange(n) / SR
    mix = sp + mu * 10 ** (-18 / 20) * (1 - 0.55 * np.clip(env * 3, 0, 1)) * (1 + 1.3 * (tt > CUT)) * np.clip((DUR - tt) / 1.2, 0, 1)
    for b in np.arange(0.1, DUR - 0.6, 1.25): put(mix, tone(1000, 0.09, 0.035 if b < CUT else 0.07, 30), b)
    for i, s in enumerate(SEG):
        if s[3]: put(mix, tone(55, 0.7, 0.35, 6), OFF[i] + 0.25); put(mix, tone(110, 0.2, 0.1, 20), OFF[i] + 0.25)
    put(mix, tone(55, 1.2, 0.5, 3.5), CUT + 3.1)
    wr(f'{SC}/mix.wav', mix * 0.8)

if __name__ == '__main__':
    extract(); print('DUR', DUR, OFF)
    pv = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]
    if pv:
        for p in pv: frame(p).save(f'{SC}/../pv_{p:05.1f}.jpg', quality=85)
        sys.exit()
    audio(); NF = int(DUR * FPS)
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', f'{SC}/../v.mp4'], stdin=subprocess.PIPE)
    for f in range(NF):
        enc.stdin.write(frame(f / FPS).tobytes())
        if f % 300 == 0: print(f, '/', NF, flush=True)
    enc.stdin.close(); enc.wait()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{SC}/../v.mp4', '-i', f'{SC}/mix.wav', '-filter_complex', '[1:a]alimiter=limit=0.6:level=false,volume=1dB,loudnorm=I=-14:TP=-1.5,aresample=48000[a]',
                    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', OUT], check=True)
    print('ok')
