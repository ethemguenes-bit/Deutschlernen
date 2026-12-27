"""Elif Esen – TBMM konuşması (Bantlı tarz, ~28 sn). PREVIEW=t1,t2 → jpg önizleme."""
import os, sys, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/Deutschlernen/gonderi_feti_yildiz')
from tasarim_ornekleri import MS, FD
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
from functools import lru_cache
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = f'{HERE}/kaynak.mp4'; OUT = f'{HERE}/elif_esen_bireysel_sorumluluk.mp4'
SC = '/tmp/claude-0/s/176994638755/scratchpad/ee/'; os.makedirs(SC, exist_ok=True)
MUSIC = '/home/user/Deutschlernen/gonderi_asuman_birinci/fon_muzigi.wav'
W, H, FPS, SR = 1080, 1920, 30, 48000
RED, WH = (226, 35, 45), (255, 255, 255)
@lru_cache(None)
def AN(s): return ImageFont.truetype(FD + 'Anton-Regular.ttf', s)
def M(w, s): return MS(w, s)
def ap(t, a, d): return float(np.clip((t - a) / d, 0, 1))
def ease(x): return 1 - (1 - x) ** 3

SEG = [(6.65, 20.1, '15 Temmuz darbe girişimi sonrasında ağır hapis cezalarına mahkûm edilen askerî öğrencilerin, erlerin ve kursiyer teğmenlerin aileleri, dosyaların yeniden adaletle değerlendirilmesini talep ediyorlar.', 'YENİDEN DEĞERLENDİRME', 13.2),
       (20.21, 23.53, 'Darbe girişiminin faillerinin cezalandırılması şart.', 'CEZALANDIRILMASI ŞART', 1.0),
       (23.69, 30.46, 'Ancak her sanığın bireysel ceza sorumluluğunun titizlikle belirlenmesi hukuk devletinin gereğidir.', 'BİREYSEL SORUMLULUK', 2.2)]
HOOK, GAP, ENDD = 0.4, 0.25, 4.0
T = []; t = HOOK
for a, b, cap, st, sk in SEG: T.append(dict(a=a, b=b, cap=cap, st=st, sk=sk, s=t, e=t + b - a)); t += b - a + GAP
END0 = T[-1]['e'] + 0.15; DUR = round(END0 + ENDD, 2)
CROP = (0, 0, 720, 620); WX, WY, WW, WH_ = 40, 380, 1000, 861

def extract():
    if os.path.exists(SC + 'done'): return
    for i, c in enumerate(T):
        d = f'{SC}c{i}'; os.makedirs(d, exist_ok=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['a']), '-t', str(c['b'] - c['a'] + 0.2), '-i', SRC, '-vf', f'fps={FPS},crop=720:620:0:0', '-q:v', '2', f'{d}/%05d.jpg'], check=True)
    open(SC + 'done', 'w').close()
@lru_cache(8)
def fr(i, k):
    d = f'{SC}c{i}'; n = len([f for f in os.listdir(d) if f.endswith('.jpg')]); k = int(np.clip(k, 0, n - 1))
    return Image.open(f'{d}/{k + 1:05d}.jpg').convert('RGB')
def cur_frame(t):
    for i, c in enumerate(T):
        if t < c['e'] + GAP / 2 or i == len(T) - 1: return fr(i, round(max(0, t - c['s']) * FPS))

def chunks(text, n=30):
    w = text.split(); lines = []; cur = ''
    for x in w:
        if len(cur) + len(x) + 1 > n and cur: lines.append(cur); cur = x
        else: cur = (cur + ' ' + x).strip()
    lines.append(cur); return [lines[i:i + 2] for i in range(0, len(lines), 2)]
def caption(d, c, rt):
    groups = chunks(c['cap']); dur = c['e'] - c['s']; tot = sum(len(' '.join(g)) for g in groups); acc = 0
    for g in groups:
        L = len(' '.join(g)); g0 = 0.05 + (dur - 0.3) * acc / tot; g1 = 0.05 + (dur - 0.3) * (acc + L) / tot; acc += L
        if g0 <= rt < g1 or (g is groups[-1] and rt >= g1):
            nw = len(' '.join(g).split()); kd = (rt - g0) / max(g1 - g0, 0.01) * nw; wi = 0
            for li, line in enumerate(g):
                f = M('ExtraBold', 58); tw = d.textlength(line, font=f); x = W / 2 - tw / 2; y = 1488 + li * 76
                for w_ in line.split():
                    d.text((x, y), w_, font=f, fill=WH if wi < kd else (125, 128, 138), stroke_width=3, stroke_fill=(0, 0, 0)); x += d.textlength(w_ + ' ', font=f); wi += 1
            return

def stamp(base, text, k):
    if k <= 0: return
    sc = 1.4 - 0.4 * ease(min(1, k * 1.6)); al = min(1, k * 3)
    f = AN(64); tw = int(ImageDraw.Draw(base).textlength(text, font=f)) + 50
    im = Image.new('RGBA', (tw, 110), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rectangle((3, 3, tw - 4, 106), outline=RED + (int(255 * al),), width=6); d.rectangle((12, 12, tw - 13, 97), fill=(0, 0, 0, int(150 * al)))
    d.text((tw / 2, 55), text, font=f, fill=RED + (int(255 * al),), anchor='mm')
    im = im.resize((int(tw * sc), int(110 * sc))).rotate(3, expand=True, resample=Image.BICUBIC)
    base.alpha_composite(im, (int(WX + 30), int(WY + WH_ - 40 - im.size[1])))

def frame(t):
    src = cur_frame(t)
    bg = src.resize((W, int(W * 620 / 720))).filter(ImageFilter.GaussianBlur(30)).resize((W, H)); bg = ImageEnhance.Brightness(bg).enhance(0.28)
    base = bg.convert('RGBA'); d = ImageDraw.Draw(base)
    # başlık (hook)
    d.text((W / 2, 92), 'TBMM GENEL KURULU', font=M('Bold', 28), fill=RED, anchor='mm')
    d.text((W / 2, 170), 'ASKERÎ ÖĞRENCİLER, ERLER,', font=AN(78), fill=WH, anchor='mm')
    d.text((W / 2, 258), 'KURSİYER TEĞMENLER', font=AN(78), fill=RED, anchor='mm')
    d.text((W / 2, 334), 'Aileleri dosyaların yeniden değerlendirilmesini istiyor', font=M('SemiBold', 32), fill=(220, 220, 226), anchor='mm')
    # pencere
    d.rectangle((WX - 5, WY - 5, WX + WW + 5, WY + WH_ + 5), fill=WH); base.paste(src.resize((WW, WH_), Image.LANCZOS), (WX, WY))
    for i, c in enumerate(T):
        if i and c['s'] - GAP <= t < c['s'] - GAP + 0.12: base.alpha_composite(Image.new('RGBA', (WW, WH_), (255, 255, 255, 150)), (WX, WY))
    for c in T:
        if c['s'] + c['sk'] <= t <= c['e'] + 0.1: stamp(base, c['st'], ap(t, c['s'] + c['sk'], 0.5))
    d = ImageDraw.Draw(base)
    # isim bandı (baştan sona)
    x0, y0 = 40, 1262; f1, f2 = M('Black', 42), M('Medium', 27); nm, role = 'Elif Esen', 'Milletvekili · TBMM Genel Kurulu'
    w = max(d.textlength(nm, font=f1), d.textlength(role, font=f2)) + 50
    d.rectangle((x0, y0, x0 + 10, y0 + 108), fill=RED); d.rectangle((x0 + 10, y0, x0 + 10 + w, y0 + 108), fill=(0, 0, 0))
    d.text((x0 + 32, y0 + 12), nm, font=f1, fill=WH); d.text((x0 + 32, y0 + 64), role, font=f2, fill=(215, 215, 220))
    for c in T:
        if c['s'] <= t <= c['e'] + 0.1: caption(d, c, t - c['s'])
    if t >= END0:
        a = ap(t, END0, 0.35); ov = Image.new('RGBA', (W, H), (0, 0, 0, int(255 * a))); o = ImageDraw.Draw(ov); A = int(255 * a)
        L = [(0.0, 640, 'HER SANIĞIN', AN(104), WH), (0.25, 770, 'BİREYSEL CEZA', AN(104), RED), (0.5, 900, 'SORUMLULUĞU', AN(104), RED), (0.75, 1030, 'TİTİZLİKLE BELİRLENSİN.', AN(84), WH)]
        for dl, y, s, f, col in L:
            b = ap(t, END0 + dl, 0.3); o.text((W / 2, y + 20 * (1 - b)), s, font=f, fill=col + (int(A * b),), anchor='mm')
        b = ap(t, END0 + 1.3, 0.4)
        o.text((W / 2, 1210), 'Ailelerin talebi: dosyalar yeniden adaletle değerlendirilsin.', font=M('SemiBold', 33), fill=(225, 225, 230, int(A * b)), anchor='mm')
        o.text((W / 2, 1270), 'Elif Esen · TBMM Genel Kurulu konuşmasından', font=M('Medium', 28), fill=(160, 163, 172, int(A * b)), anchor='mm')
        base.alpha_composite(ov)
    return base.convert('RGB')

def tone(f, d, g, dec):
    t = np.arange(int(d * SR)) / SR; return g * np.sin(2 * np.pi * f * t) * np.exp(-t * dec)
def put(buf, sig, t):
    i = int(t * SR)
    if i < 0: sig = sig[-i:]; i = 0
    j = min(len(buf), i + len(sig)); buf[i:j] += sig[:j - i]
def audio():
    n = int(DUR * SR); sp = np.zeros(n); fx = np.zeros(n)
    for i, c in enumerate(T):
        p = f'{SC}a{i}.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['a']), '-t', str(c['b'] - c['a']), '-i', SRC, '-af',
                        f'aresample={SR},highpass=f=80,afftdn,afade=t=in:d=0.02,afade=t=out:st={c["b"] - c["a"] - 0.05:.3f}:d=0.05,loudnorm=I=-16:TP=-2', '-ac', '1', '-ar', str(SR), p], check=True)
        a, _ = sf.read(p); put(sp, a, c['s']); put(fx, tone(55, 0.6, 0.4, 6), c['s'] + c['sk'])
    put(fx, tone(50, 1.5, 0.5, 2.5), END0)
    m, msr = sf.read(MUSIC); m = m.mean(1) if m.ndim > 1 else m
    if msr != SR: m = np.interp(np.arange(int(len(m) * SR / msr)) * msr / SR, np.arange(len(m)), m)
    m = np.tile(m, 3)[int(2 * SR):int(2 * SR) + n]; m = m / (np.abs(m).max() + 1e-9)
    duck = np.ones(n) * 0.15
    for c in T: duck[int((c['s'] - 0.1) * SR):int((c['e'] + 0.05) * SR)] = 0.06
    duck = np.convolve(duck, np.ones(2400) / 2400, 'same'); duck[int(END0 * SR):] = np.linspace(0.06, 0.22, n - int(END0 * SR))
    mix = sp + fx + m * duck; mix[-int(0.6 * SR):] *= np.linspace(1, 0, int(0.6 * SR)); sf.write(SC + 'mix.wav', mix.astype(np.float32), SR)

def main():
    extract(); pv = os.environ.get('PREVIEW')
    if pv:
        for x in pv.split(','): frame(float(x)).save(f'{SC}pv_{float(x):05.1f}.jpg', quality=88)
        print('DUR', DUR); return
    audio(); NF = int(round(DUR * FPS)); V = SC + 'v.mp4'
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', V], stdin=subprocess.PIPE)
    for k in range(NF): p.stdin.write(frame(k / FPS).tobytes())
    p.stdin.close(); p.wait()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-i', SC + 'mix.wav', '-af', 'alimiter=limit=0.89:level=false,volume=2dB,loudnorm=I=-14:TP=-1.5:LRA=9',
                    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', '-movflags', '+faststart', OUT], check=True)
    print('ok', DUR)
main()
