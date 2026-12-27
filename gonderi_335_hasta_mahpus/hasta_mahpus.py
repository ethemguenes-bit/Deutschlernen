"""335 ağır hasta mahpus – Prof. Dr. Mühip Kanko (YENİ PARTİ Kocaeli) TBMM basın toplantısı. Rakam + Monitör, 9:16."""
import os, sys, subprocess, wave, numpy as np
sys.path.insert(0, '/home/user/Deutschlernen/gonderi_feti_yildiz')
from tasarim_ornekleri import MS, TL, FD
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
from functools import lru_cache
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = f'{HERE}/kaynak.mp4'
SC = '/tmp/claude-0/s/176994638755/scratchpad/hm/r'; os.makedirs(SC, exist_ok=True)
OUT = f'{HERE}/335_agir_hasta_mahpus.mp4'
W, H, FPS = 1080, 1920, 30; RED = (226, 30, 40); WH = (255, 255, 255); GRN = (70, 255, 130)
MUSIC = '/home/user/Deutschlernen/gonderi_asuman_birinci/fon_muzigi.wav'
NAME, ROLE = 'Prof. Dr. Mühip Kanko', 'YENİ PARTİ Kocaeli Milletvekili · TBMM basın toplantısı'
@lru_cache(None)
def M(w, s): return MS(w, s)
@lru_cache(None)
def AN(s): return ImageFont.truetype(FD + 'Anton-Regular.ttf', s)
def ap(t, a, d): return float(np.clip((t - a) / d, 0, 1))
def ease(x): return 1 - (1 - x) ** 3
ALL = [  # (başla, bitir, altyazı, damga)
 (14.9, 18.1, 'Şu anda cezaevinde 1400 tane hasta mahpus var.', None),
 (20.96, 35.2, "Bunlardan 335 tanesi çok ağır derecede hasta. Ağır hastalık ne demek biliyor musunuz? Bir kısmı kendi başına artık idare edemiyor, mutlaka yardıma ihtiyacı var. Bir kısmı da artık son aşamaya gelmiş, ölümü beklenen insanlar.", 'ÖLÜMÜ BEKLENEN İNSANLAR'),
 (35.99, 49.74, 'Dolayısıyla baktığımızda bu insanların bir kısmı hemen cezaevinde hayatlarını kaybediyorlar. Bir kısmı ise cezaevinden çıktıktan sonra 30, 60 veya 90 günlük dönemde hayatlarını kaybediyorlar.', '30 · 60 · 90 GÜN'),
 (53.84, 56.58, 'Hasta mahpuslar özel olarak değerlendirilmelidir.', None),
 (69.0, 74.22, 'Yoksa Türkiye bu ayıptan, bu ölümlerin artmasıyla kesinlikle kurtulamayacaktır.', None),
 (74.67, 82.25, "Dolayısıyla burada Tayfun Kahraman'ın özellikle, öncelikle bir tahliyesinin en azından olmasını talep ediyoruz.", 'TAHLİYE')]
PART = os.environ.get('PART', '')
SEG = {'': ALL[:5], '1': ALL[:2], '2': ALL[2:5]}[PART]   # Tayfun Kahraman kesiti (ALL[5]) kullanıcı isteğiyle çıkarıldı
if PART: OUT = f'{HERE}/335_agir_hasta_mahpus_bolum{PART}.mp4'; SC = SC + PART; os.makedirs(SC, exist_ok=True)
KEYS = {'1400', '335', 'ağır', 'ölümü', 'kaybediyorlar.', 'idare', 'edemiyor,', 'ayıptan,', 'ölümlerin', 'Kahraman\'ın', 'tahliyesinin', 'değerlendirilmelidir.', 'yardıma'}
OFF = [0.0]
for a, b, *_ in SEG: OFF.append(round(OFF[-1] + b - a, 3))
CUT = OFF[-1]; ENDD = 6.0; DUR = round(CUT + ENDD, 2)
def chunks(text):
    out, cur = [], []
    for w in text.split():
        cur.append(w)
        if len(' '.join(cur)) > 34 or (w[-1] in '.?,' and len(' '.join(cur)) > 18): out.append(' '.join(cur)); cur = []
    if cur: out.append(' '.join(cur))
    return out
CAPS = []
for i, (a, b, cap, st) in enumerate(SEG):
    cs = chunks(cap); tot = sum(len(c) for c in cs); t = OFF[i]
    for c in cs: d = (b - a) * len(c) / tot; CAPS.append((t, t + d, c)); t += d
WY, WS = 380, 1000   # pencere
def crop_for(st):   # kaynak zamanına göre konuşmacı kırpması (geniş → yakın çekim)
    k = ap(st, 36, 8)
    cx = 520 + (592 - 520) * k; size = 540 + (690 - 540) * k; y0 = 60 * (1 - k)
    return (int(cx - size / 2), int(y0), int(cx + size / 2), int(y0 + size))
def extract():
    if os.path.exists(f'{SC}/done'): return
    parts = ''.join(f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS,fps={FPS}[v{j}];' for j, (a, b, *_) in enumerate(SEG))
    fc = parts + ''.join(f'[v{j}]' for j in range(len(SEG))) + f'concat=n={len(SEG)}:v=1:a=0[o]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-filter_complex', fc, '-map', '[o]', '-q:v', '2', f'{SC}/%05d.jpg'], check=True)
    open(f'{SC}/done', 'w').close()
NFR = None
def src_time(t):
    for i in range(len(SEG)):
        if OFF[i] <= t < OFF[i + 1]: return SEG[i][0] + t - OFF[i], i
    return SEG[-1][1], len(SEG) - 1
def window(t):
    global NFR
    if NFR is None: NFR = len([f for f in os.listdir(SC) if f.endswith('.jpg')])
    k = min(int(t * FPS), NFR - 1); im = Image.open(f'{SC}/{k + 1:05d}.jpg').convert('RGB')
    st, _ = src_time(t); kz = ap(st, 36, 8)
    bx = (int(550 + (600 - 550) * kz), int(380 + (475 - 380) * kz), int(740 + (890 - 740) * kz), int(515 + (680 - 515) * kz))   # kürsüdeki fotoğraf bulanıklaştırılır
    # kürsüdeki fotoğraf artık bulanıklaştırılmıyor (kullanıcı isteği: yüz görünsün, isim geçmesin)
    return im, im.crop(crop_for(st)).resize((WS, WS), Image.LANCZOS)

def ecg(d, t, y0, amp, col):
    xs = np.arange(40, 1041, 3); tau = t - (1040 - xs) / 280; per = 0.95; ph = np.mod(tau, per)
    v = 0.9 * np.exp(-((ph - 0.1) / 0.016) ** 2) - 0.25 * np.exp(-((ph - 0.13) / 0.014) ** 2) + 0.15 * np.exp(-((ph - 0.33) / 0.05) ** 2)
    v *= 0.6 + 0.4 * np.sin(np.floor(tau / per) * 1.7) ** 2
    pts = [(int(x), int(y0 - y * amp)) for x, y in zip(xs, v)]
    d.line(pts, fill=col + (80,), width=10); d.line(pts, fill=col + (255,), width=4)
    d.ellipse([pts[-1][0] - 6, pts[-1][1] - 6, pts[-1][0] + 6, pts[-1][1] + 6], fill=WH + (255,))

def caption(d, t):
    for t0, t1, s in CAPS:
        if t0 <= t < t1: break
    else: return
    rel = t - t0; pop = ease(ap(rel, 0, 0.15)); f = M('ExtraBold', 58); ws = s.split(); lines, cur = [], []
    for w in ws:
        if cur and TL(' '.join(cur + [w]), f) > 980: lines.append(cur); cur = [w]
        else: cur.append(w)
    lines.append(cur); y = 1590 - (len(lines) - 1) * 36; k = 0
    for ln in lines:
        x = (W - TL(' '.join(ln), f)) / 2
        for w in ln:
            on = rel >= (t1 - t0) * 0.85 * k / len(ws); tw = TL(w, f)
            if w in KEYS and on: d.rectangle([x - 8, y - 37, x + tw + 8, y + 39], fill=RED + (int(235 * pop),))
            d.text((x, y), w, font=f, fill=(WH if on else (150, 150, 156)) + (int(255 * pop),), anchor='lm', stroke_width=3, stroke_fill=(0, 0, 0, 220))
            x += tw + TL(' ', f); k += 1
        y += 72

def counters(d, t, y=60):
    a = ease(ap(t, -0.5, 1.3)); n1 = int(1400 * a); n2 = int(335 * ease(ap(t, -0.2, 1.4)))
    d.text((290, y + 70), f'{n1:,}'.replace(',', '.'), font=AN(120), fill=WH + (255,), anchor='mm')
    d.text((290, y + 160), 'hasta mahpus', font=M('Bold', 34), fill=(210, 210, 215, 255), anchor='mm')
    d.text((790, y + 70), f'{n2}', font=AN(120), fill=RED + (255,), anchor='mm')
    d.text((790, y + 160), 'ağır hasta', font=M('Bold', 34), fill=RED + (255,), anchor='mm')
    d.line([(540, y + 20), (540, y + 180)], fill=(255, 255, 255, 60), width=2)
    d.text((W / 2, y + 222), ('BÖLÜM ' + PART + '/2 · ' if PART else '') + 'Konuşmacının aktardığı istatistik', font=M('Medium', 24), fill=(160, 160, 166, 255), anchor='mm')

def frame(t):
    if t >= CUT: return end_card(t - CUT)
    full, win = window(t); _, i = src_time(t); rel = t - OFF[i]
    bg = full.resize((54, 96)).filter(ImageFilter.GaussianBlur(3)).resize((W, H)); bg = ImageEnhance.Brightness(ImageEnhance.Color(bg).enhance(0.4)).enhance(0.25)
    im = bg.convert('RGBA'); im.paste(win, (40, WY)); d = ImageDraw.Draw(im)
    d.rectangle([36, WY - 4, 40 + WS + 3, WY + WS + 3], outline=WH + (200,), width=4)
    counters(d, t)
    st = SEG[i][3]
    if st and rel >= 0.3:
        aa = ease(ap(rel, 0.3, 0.22)); f = AN(int(62 * (1.4 - 0.4 * aa))); tw = int(TL(st, f))
        lay = Image.new('RGBA', (tw + 60, 108), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
        ld.rectangle([0, 0, tw + 59, 107], outline=RED + (int(255 * aa),), width=6, fill=(0, 0, 0, int(140 * aa)))
        ld.text(((tw + 60) / 2, 54), st, font=f, fill=RED + (int(255 * aa),), anchor='mm')
        lay = lay.rotate(3, expand=True, resample=Image.BICUBIC); im.alpha_composite(lay, (70, WY + WS - 250))
    ny = WY + WS + 18
    nw = max(TL(NAME, M('Black', 40)), TL(ROLE, M('Medium', 26))) + 50
    d.rectangle([40, ny, 54, ny + 92], fill=RED + (255,)); d.rectangle([54, ny, 54 + nw, ny + 92], fill=(0, 0, 0, 210))
    d.text((74, ny + 30), NAME, font=M('Black', 40), fill=WH + (255,), anchor='lm')
    d.text((74, ny + 70), ROLE, font=M('Medium', 26), fill=(215, 215, 220, 255), anchor='lm')
    caption(d, t)
    ecg(d, t, 1870, 55, RED)
    im = im.convert('RGB')
    for o in OFF[1:-1]:
        if o <= t < o + 0.12: im = Image.blend(im, Image.new('RGB', im.size, WH), 0.3 * (1 - ap(t, o, 0.12)))
    if t >= CUT - 0.5: im = Image.blend(im, Image.new('RGB', im.size, (0, 0, 0)), ap(t, CUT - 0.5, 0.5))
    return im

def end_card(r):
    im = Image.new('RGBA', (W, H), (5, 5, 7, 255)); d = ImageDraw.Draw(im)
    L = [(0.1, 470, '1.400 HASTA MAHPUS', AN(96), WH), (0.5, 580, "335'İ AĞIR HASTA", AN(96), RED),
         ] + ([(1.3, 800, '"Bir kısmı son aşamaya gelmiş,', M('SemiBold', 50), WH), (1.7, 875, 'ölümü beklenen insanlar."', M('SemiBold', 50), WH),
               (2.3, 960, 'Prof. Dr. Mühip Kanko', M('Bold', 36), (190, 190, 196)), (3.0, 1140, 'SESSİZ KALMAYIN', AN(110), RED)] if PART == '1' else [
         (1.2, 740, 'Basın toplantısındaki talepler:', M('Bold', 38), (190, 190, 196)),
         (1.6, 820, '▪ Tedavileri sağlansın', M('SemiBold', 46), WH), (2.0, 890, '▪ Hastane sevkleri hızlandırılsın', M('SemiBold', 46), WH),
         (2.4, 960, '▪ Adli Tıp süreçleri hızlandırılsın', M('SemiBold', 46), WH),
         (3.2, 1120, 'İNSAN HAYATI', AN(110), RED), (3.5, 1235, 'ESAS ALINSIN', AN(110), WH)])
    for t0, y, s, f, c in L:
        a = ease(ap(r, t0, 0.45))
        if a > 0:
            if s.startswith('▪'):
                x0 = (W - TL(s[2:], f)) / 2; d.rectangle([x0 - 34, y - 8, x0 - 18, y + 8], fill=RED + (int(255 * a),)); s = s[2:]
            d.text((W / 2, y + 20 * (1 - a)), s, font=f, fill=c + (int(255 * a),), anchor='mm')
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
    env = np.convolve((np.abs(sp) > 0.01).astype(np.float32), np.ones(int(0.3 * SR)) / (0.3 * SR), 'same'); tt = np.arange(n) / SR
    mix = sp + mu * 10 ** (-18 / 20) * (1 - 0.55 * np.clip(env * 3, 0, 1)) * (1 + 1.3 * (tt > CUT)) * np.clip((DUR - tt) / 1.2, 0, 1)
    for b in np.arange(0.1, DUR - 0.6, 0.95): put(mix, tone(1000, 0.08, 0.03 if b < CUT else 0.06, 30), b)
    for i, s in enumerate(SEG):
        if s[3]: put(mix, tone(55, 0.7, 0.35, 6), OFF[i] + 0.3); put(mix, tone(110, 0.2, 0.1, 20), OFF[i] + 0.3)
    put(mix, tone(55, 1.2, 0.5, 3.5), CUT + 3.2)
    wr(f'{SC}/mix.wav', mix * 0.8)
if __name__ == '__main__':
    extract(); print('DUR', DUR, OFF)
    pv = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]
    if pv:
        for p in pv: frame(p).save(f'{SC}/../pv_{p:05.1f}.jpg', quality=85)
        sys.exit()
    audio(); NF = int(DUR * FPS)
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', f'{SC}/../v.mp4'], stdin=subprocess.PIPE)
    for f in range(NF): enc.stdin.write(frame(f / FPS).tobytes())
    enc.stdin.close(); enc.wait()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{SC}/../v.mp4', '-i', f'{SC}/mix.wav', '-filter_complex', '[1:a]alimiter=limit=0.6:level=false,volume=3.5dB,loudnorm=I=-14:TP=-1.5,aresample=48000[a]',
                    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', OUT], check=True)
    print('ok')
