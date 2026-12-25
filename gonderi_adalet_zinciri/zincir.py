"""AYRI SESLER, AYNI SORU – farklı videolardaki gerçek konuşmalardan tek bir cümle zinciri (9:16).
Her konuşmacıdan 1-2 cümle; sıra: bir gecede ihraç → fişleme zulümdür → beraat ama aç → hasta mahpus →
annesiz çocuk → sivil ölüm → hangi adalet → susmayan anne. PREVIEW=t1,t2 ile kare kaydeder."""
import os, sys, subprocess, wave, numpy as np
sys.path.insert(0, '/home/user/Deutschlernen/gonderi_feti_yildiz')
from tasarim_ornekleri import MS, TL, FD
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
from functools import lru_cache

R = '/home/user/Deutschlernen/'
HERE = os.path.dirname(os.path.abspath(__file__))
SC = '/tmp/claude-0/s/176994638755/scratchpad/zincir'; os.makedirs(SC, exist_ok=True)
OUT = f'{HERE}/ayri_sesler_ayni_soru.mp4'
W, H, FPS = 1080, 1920, 30
RED = (226, 30, 40); WH = (255, 255, 255); GOLD = (255, 196, 40)
MUSIC = R + 'gonderi_khk_sivil_olum/fon_muzigi.wav'

@lru_cache(None)
def M(w, s): return MS(w, s)
@lru_cache(None)
def AN(s): return ImageFont.truetype(FD + 'Anton-Regular.ttf', s)
def ap(t, a, d): return float(np.clip((t - a) / d, 0, 1))
def ease(x): return 1 - (1 - x) ** 3
def TU(s): return s.replace('i', 'İ').replace('ı', 'I').upper()

KHK = R + 'gonderi_khk_sivil_olum/kaynak.mp4'
DIN = R + 'video_khk_ozur_iade/1_bantli_uzun.mp4'
BAY = R + 'video_beraat_bayram/1_bantli_uzun.mp4'
ASU = R + 'gonderi_asuman_birinci/kaynak.mp4'
YUS = R + 'video_yusuf_kerim/yusuf_kerim_meclis.mp4'
ANN = R + 'gonderi_yeni_video/kaynak.mp4'
CROP = {KHK: (375, 30, 935, 590), DIN: (82, 375, 997, 1290), BAY: (170, 380, 1010, 1220), ASU: (30, 142, 330, 442),
        YUS: (0, 440, 1080, 1210), ANN: (40, 0, 760, 720)}
MP = 'Milletvekili · TBMM Genel Kurulu'
ANNE = ('Adalet nöbetindeki bir anne', 'Adalet Bakanlığı önü · Ankara')
C = [dict(tag='BİR GECEDE', src=KHK, cl=[(19.45, 24.11)], nm=('Milletvekili', 'TBMM Genel Kurulu · KHK konuşması'),
          cap=[(0, 1.6, 'KHK ile bir gecede işinden,'), (1.6, 9, 'aşından, eşinden, ailesinden, toprağından…')]),
     dict(tag='FİŞLEME', src=DIN, cl=[(24.6, 29.95)], nm=('Mahmut Dindar', 'DEM Parti Van Milletvekili · TBMM'),
          cap=[(0, 3.0, 'Asılsız fişleme, ihbar ve dedikodularla'), (3.0, 9, 'insanların işten atılması zulümdür.')]),
     dict(tag='BERAAT ETTİ, DÖNEMEDİ', src=BAY, cl=[(0.0, 5.76)], nm=('Milletvekili', 'TBMM Genel Kurulu'),
          cap=[(0, 2.65, 'Beraat etmiş, kovuşturmaya gerek duyulmamış.'), (2.65, 4.85, 'Bu insanları açlığa niye mahkûm ediyorsunuz siz?'), (4.85, 9, 'Günah değil mi?')]),
     dict(tag='HASTA MAHPUS', src=ASU, cl=[(158.08, 159.25), (162.71, 164.56), (166.77, 168.4)], nm=('Eyüp Birinci', 'Eşi Asuman Birinci için konuşuyor'),
          cap=[(0, 1.17, 'Tedaviyi reddetmiyoruz.'), (1.17, 3.02, 'Adam gibi tedavinin tamamlanmasını istiyoruz.'), (3.02, 9, 'En doğal hakkı: yaşam hakkı.')]),
     dict(tag='ANNESİZ ÇOCUK', src=YUS, cl=[(11.75, 20.59)], nm=('Ömer Faruk Gergerlioğlu', 'Milletvekili · TBMM · Yusuf Kerim için'),
          cap=[(0, 2.65, 'Zavallı şu çocuğu görmüyor musun?'), (2.65, 4.6, 'Vicdanın hiç yok mu senin?'), (4.6, 12, 'Şu hâldeki bir çocuğun anasını nasıl cezaevinde tutabilirsin ya?')]),
     dict(tag='SİVİL ÖLÜM', src=KHK, cl=[(75.2, 81.6)], nm=('Milletvekili', 'TBMM Genel Kurulu · KHK konuşması'),
          cap=[(0, 2.5, 'Onları sivil ölüme terk edip'), (2.5, 4.25, 'hayalete çevirip'), (4.25, 9, 'görünmez kılmak istiyorsunuz.')]),
     dict(tag='HANGİ ADALET?', src=BAY, cl=[(13.85, 20.95)], nm=('Milletvekili', 'TBMM Genel Kurulu'),
          cap=[(0, 2.6, 'Hani haktan, hukuktan, adaletten bahsediyorsunuz.'), (2.6, 4.4, 'Niye bunları dikkate almıyorsunuz?'), (4.4, 9, 'Neyin adaletinden bahsediyorsunuz?')]),
     dict(tag='SUSMAYAN SES', src=ANN, cl=[(59.22, 63.37)], nm=ANNE,
          cap=[(0, 2.14, 'Ama benim sesim kısılmıyor, değil mi?'), (2.14, 9, 'Benim sesim herkese ulaştı.')]),
     dict(tag='SUSMAYAN SES', src=ANN, cl=[(127.33, 130.04)], nm=ANNE, big=True, cap=[(0, 1.98, 'BEN ARTIK|SUSMAYACAĞIM.'), (1.98, 9, 'HİÇ|SUSMADIM.')])]
KEYS = {'gecede', 'işinden,', 'fişleme,', 'zulümdür.', 'açlığa', 'Günah', 'reddetmiyoruz.', 'yaşam', 'Vicdanın', 'anasını', 'cezaevinde',
        'sivil', 'ölüme', 'hayalete', 'görünmez', 'adaletten', 'Neyin', 'adaletinden', 'kısılmıyor,', 'herkese'}
GAP = 0.32
t = 0.0
for i, c in enumerate(C):
    c['d'] = round(sum(b - a for a, b in c['cl']), 3)
    if i and C[i - 1]['src'] == c['src'] == ANN: t -= GAP * 0.6   # aynı konuşmacı: kısa geçiş
    c['t'] = round(t, 3); t += c['d'] + GAP
END0 = round(t, 2); DUR = round(END0 + 4.2, 2)
WX, WTOP, WW = 70, 300, 940
for c in C:
    x0, y0, x1, y1 = CROP[c['src']]; c['wh'] = int(round(WW * (y1 - y0) / (x1 - x0) / 2) * 2)

def extract():
    for i, c in enumerate(C):
        d = f'{SC}/c{i}'
        if os.path.exists(f'{d}/done'): continue
        os.makedirs(d, exist_ok=True); x0, y0, x1, y1 = CROP[c['src']]
        parts = ''.join(f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS,fps={FPS}[v{j}];' for j, (a, b) in enumerate(c['cl']))
        fc = parts + ''.join(f'[v{j}]' for j in range(len(c['cl']))) + f'concat=n={len(c["cl"])}:v=1:a=0,crop={x1 - x0}:{y1 - y0}:{x0}:{y0},scale={WW}:{c["wh"]}:flags=lanczos,unsharp=5:5:0.5[o]'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', c['src'], '-filter_complex', fc, '-map', '[o]', '-q:v', '3', f'{d}/%04d.jpg'], check=True)
        open(f'{d}/done', 'w').close()
@lru_cache(maxsize=4)
def cframe(i, k):
    d = f'{SC}/c{i}'; n = len([f for f in os.listdir(d) if f.endswith('.jpg')])
    return Image.open(f'{d}/{min(max(k, 0), n - 1) + 1:04d}.jpg').convert('RGB')
@lru_cache(maxsize=4)
def bg(i, k):
    im = cframe(i, k - k % 3).resize((54, 96), Image.BILINEAR).filter(ImageFilter.GaussianBlur(3)).resize((W, H), Image.BILINEAR)
    return ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(0.4)).enhance(0.28)

def wrap(s, f, mw):
    lines, cur = [], []
    for w in s.split():
        if cur and TL(' '.join(cur + [w]), f) > mw: lines.append(cur); cur = [w]
        else: cur.append(w)
    return lines + [cur]

def caption(d, c, rel, y0):
    for a, b, s in c['cap']:
        if a - 0.02 <= rel < b: break
    else: return
    if c.get('big'):
        aa = ease(ap(rel, a, 0.2))
        for j, (s2, col) in enumerate(zip(s.split('|'), (WH, RED))):
            d.text((W / 2, y0 + 70 + j * 150), s2, font=AN(int(140 * (1.15 - 0.15 * aa))), fill=col + (int(255 * aa),), anchor='mm', stroke_width=5, stroke_fill=(0, 0, 0, 255))
        return
    f = M('ExtraBold', 60); lines = wrap(s, f, 960); nw = sum(len(l) for l in lines)
    pop = ease(ap(rel, a, 0.12)); dur = min(b, c['d']) - a; y = y0 + 60; k = 0
    for ln in lines:
        x = (W - TL(' '.join(ln), f)) / 2
        for w in ln:
            on = rel >= a + dur * 0.85 * k / nw; tw = TL(w, f)
            if w in KEYS and on: d.rectangle([x - 8, y - 38, x + tw + 8, y + 40], fill=RED + (int(235 * pop),))
            d.text((x, y), w, font=f, fill=(WH if on else (140, 140, 146)) + (int(255 * pop),), anchor='lm', stroke_width=3, stroke_fill=(0, 0, 0, int(200 * pop)))
            x += tw + TL(' ', f); k += 1
        y += 78

def chain(d, cur, prog):
    n = len(C) - 1; xs = [110 + j * (860 / (n - 1)) for j in range(n)]; y = 1810
    d.line([(xs[0], y), (xs[-1], y)], fill=(255, 255, 255, 70), width=3)
    if cur > 0: d.line([(xs[0], y), (xs[min(cur, n - 1)], y)], fill=RED + (255,), width=5)
    for j, x in enumerate(xs):
        r = 13 if j == cur else 9; col = RED if j <= cur else (90, 90, 96)
        d.ellipse([x - r, y - r, x + r, y + r], fill=col + (255,), outline=WH + (255 if j == cur else 0,), width=3)

def which(t):
    for i, c in enumerate(C):
        if c['t'] - (GAP if i else 0) <= t < c['t'] + c['d']: return i
    return None

def frame(t):
    i = which(t)
    if t >= END0 - 0.05 or i is None and t > C[-1]['t']: return end_card(t)
    if i is None: i = 0
    c = C[i]; rel = t - c['t']; k = int(max(rel, 0) * FPS)
    im = bg(i, k).copy(); d = ImageDraw.Draw(im, 'RGBA')
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); o = ImageDraw.Draw(ov)
    ent = ease(ap(rel, -GAP if i else -1, GAP if i else 0.01))
    wh = c['wh']; wy = WTOP + (940 - wh) // 2 if wh < 940 else WTOP
    dy = int((1 - ent) * 60)
    win = cframe(i, k)
    if ent < 1: win = ImageEnhance.Brightness(win).enhance(0.4 + 0.6 * ent)
    im.paste(win, (WX, wy + dy))
    o.rectangle([WX - 4, wy + dy - 4, WX + WW + 3, wy + dy + wh + 3], outline=(255, 255, 255, int(200 * ent)), width=4)
    # konu etiketi (pencere üstü)
    tag = f'{i + 1 if i < 8 else 8:02d}  ·  {c["tag"]}'; f = M('Black', 34); tw = TL(tag, f)
    o.rectangle([WX - 4, wy + dy - 66, WX - 4 + tw + 40, wy + dy - 6], fill=RED + (int(255 * ent),))
    o.text((WX + 16, wy + dy - 36), tag, font=f, fill=WH + (int(255 * ent),), anchor='lm')
    # isim bandı (pencere altında, klip boyunca)
    ny = wy + dy + wh + 22; nm, rl = c['nm']
    o.rectangle([WX - 4, ny, WX + 10, ny + 98], fill=RED + (int(255 * ent),))
    o.rectangle([WX + 10, ny, WX + WW + 4, ny + 98], fill=(0, 0, 0, int(190 * ent)))
    o.text((WX + 34, ny + 32), nm, font=M('Black', 38), fill=WH + (int(255 * ent),), anchor='lm')
    o.text((WX + 34, ny + 74), rl, font=M('Medium', 28), fill=(215, 215, 220, int(255 * ent)), anchor='lm')
    if rel >= 0: caption(o, c, rel, ny + 120)
    # üst bant
    o.rectangle([0, 0, W, 210], fill=(0, 0, 0, 150))
    o.text((W / 2, 92), 'AYRI SESLER', font=AN(82), fill=WH + (255,), anchor='mm')
    o.text((W / 2, 168), 'AYNI SORU: ADALET NEREDE?', font=M('Black', 40), fill=RED + (255,), anchor='mm')
    chain(o, min(i, 7), rel)
    im = Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB')
    if i and -GAP <= rel < -GAP + 0.14 and C[i - 1]['src'] != ANN or (i and C[i - 1]['src'] != c['src'] and -GAP <= rel < -GAP + 0.14):
        im = Image.blend(im, Image.new('RGB', im.size, RED), 0.55 * (1 - ap(rel, -GAP, 0.14)))
    return im

def end_card(t):
    rel = t - END0; im = Image.new('RGB', (W, H), (4, 4, 6)); o = ImageDraw.Draw(im, 'RGBA')
    a1 = ease(ap(rel, 0.1, 0.5)); a2 = ease(ap(rel, 1.0, 0.5)); a3 = ease(ap(rel, 1.9, 0.4))
    o.text((W / 2, 700), 'Ayrı ayrı hayatlar.', font=M('Black', 66), fill=WH + (int(255 * a1),), anchor='mm')
    o.text((W / 2, 800), 'Ayrı ayrı sesler.', font=M('Black', 66), fill=WH + (int(255 * a2),), anchor='mm')
    o.text((W / 2, 960), 'Aynı soru:', font=M('Bold', 54), fill=(200, 200, 205, int(255 * a3)), anchor='mm')
    s = 1.2 - 0.2 * a3
    o.text((W / 2, 1090), 'ADALET NEREDE?', font=AN(int(130 * s)), fill=RED + (int(255 * a3),), anchor='mm')
    o.text((W / 2, 1700), 'Adalet Terazisi', font=M('Bold', 36), fill=(170, 170, 176, int(255 * a3)), anchor='mm')
    if rel > DUR - END0 - 0.5: im = Image.blend(im, Image.new('RGB', im.size, (0, 0, 0)), ap(rel, DUR - END0 - 0.5, 0.5))
    return im

# ---------- ses ----------
SR = 48000
def wav_read(p):
    with wave.open(p) as w: return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
def wav_write(p, y):
    with wave.open(p, 'w') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
def put(y, s, t):
    i = int(t * SR); j = min(len(y), i + len(s))
    if 0 <= i < len(y): y[i:j] += s[:j - i]
def impact():
    tt = np.arange(int(0.9 * SR)) / SR; r = np.random.default_rng(1)
    return (np.sin(2 * np.pi * (60 - 25 * tt) * tt) * np.exp(-tt * 5) + r.normal(0, 1, len(tt)) * np.exp(-tt * 40) * 0.35) * 0.55
def build_audio():
    n = int(DUR * SR); sp = np.zeros(n, np.float32)
    for i, c in enumerate(C):
        p = f'{SC}/c{i}.wav'
        parts = ''.join(f'[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b - a - 0.04:.3f}:d=0.04[a{j}];' for j, (a, b) in enumerate(c['cl']))
        fc = parts + ''.join(f'[a{j}]' for j in range(len(c['cl']))) + f'concat=n={len(c["cl"])}:v=0:a=1,aresample={SR},highpass=f=80,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-16:TP=-2[o]'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', c['src'], '-filter_complex', fc, '-map', '[o]', '-ac', '1', '-ar', str(SR), p], check=True)
        put(sp, wav_read(p), c['t'])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-stream_loop', '-1', '-i', MUSIC, '-t', str(DUR), '-ac', '1', '-ar', str(SR), f'{SC}/mu.wav'], check=True)
    mu = wav_read(f'{SC}/mu.wav')[:n]; mu = np.pad(mu, (0, n - len(mu)))
    env = np.convolve((np.abs(sp) > 0.01).astype(np.float32), np.ones(int(0.3 * SR)) / (0.3 * SR), 'same')
    tt = np.arange(n) / SR
    mg = 10 ** (-17 / 20) * (1 - 0.6 * np.clip(env * 3, 0, 1)) * (1 + 1.2 * np.clip((tt - END0) / 1.5, 0, 1)) * np.clip((DUR - tt) / 1.0, 0, 1)
    mix = sp + mu * mg
    fx = np.zeros(n, np.float32)
    for i, c in enumerate(C[1:], 1):
        if C[i - 1]['src'] != c['src']: put(fx, impact() * 0.6, c['t'] - GAP)
    put(fx, impact(), END0 + 1.9)
    wav_write(f'{SC}/mix.wav', (mix + fx) * 0.8)

if __name__ == '__main__':
    extract()
    print('DUR', DUR, [(c['tag'], c['t'], c['d']) for c in C])
    prev = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]
    if prev:
        for p in prev: frame(p).save(f'{SC}/pv_{p:05.1f}.jpg', quality=85)
        sys.exit()
    build_audio(); NF = int(DUR * FPS); VO = f'{SC}/v.mp4'
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                            '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', VO], stdin=subprocess.PIPE)
    for f in range(NF):
        enc.stdin.write(frame(f / FPS).tobytes())
        if f % 300 == 0: print(f'{f}/{NF}', flush=True)
    enc.stdin.close(); enc.wait()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VO, '-i', f'{SC}/mix.wav', '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5,aresample=48000[a]',
                    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', OUT], check=True)
    print('ok', OUT)
