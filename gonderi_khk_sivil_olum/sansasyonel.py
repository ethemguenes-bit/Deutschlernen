"""KHK DOSYASI – sansasyonel tasarım (siyah-kırmızı, dev altyazı, çarpan bantlar, darbe sesi). PART=1..4; NAME/ROLE env; PREVIEW."""
import os, sys, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import haber_seri as B
from tasarim_ornekleri import MS, TL, W, H, FD
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from functools import lru_cache
D = B.D; FPS = 30; PART = B.PART
SC = f'/tmp/claude-0/s/176994638755/scratchpad/sans{PART}'; os.makedirs(SC, exist_ok=True)
NAME, ROLE = B.NAME, B.ROLE
def TU(s): return s.replace('i', 'İ').replace('ı', 'I').upper()
@lru_cache(None)
def AN(s): return ImageFont.truetype(FD + 'Anton-Regular.ttf', s)
BLK = (8, 8, 10); RED = (222, 18, 32); DRED = (120, 6, 14); YEL = (255, 214, 0); WH = (255, 255, 255)
CUTS, CUTDUR, E, ap, ease = B.CUTS, B.CUTDUR, B.E, B.ap, B.ease
END = 2.8 if PART == 4 else 0.5; DUR = round(CUTDUR + END, 2)
VY, VW, VH = 170, 1080, 1296
HOOK = {1: ['“BİR GECEDE', 'İŞİNDEN, AŞINDAN,', 'EŞİNDEN…”'], 2: ['“İTİRAZ HAKKI', 'BİLE TANIMADIĞINIZ', 'İSİMLER…”'],
        3: ['“SİVİL ÖLÜME', 'TERK EDİP…”'], 4: ['“SİZ BU ÜLKENİN', 'SAHİBİ', 'MİSİNİZ?”']}
HOOK_SUB = {4: 'Sırrı Süreyya Önder’in sözleri, kürsüde yeniden'}
SLAM = [(a, TU(s.strip('“”')), b) for a, s, b in B.CARDS]
TAL = B.TAL
HITS = [a for a, _, _ in SLAM] + (TAL or [])

# kelime zamanları: öbek içinde kelimeler eşit aralıkla
WORDS = []
for ch, e in B.SENT:
    for k, (ct, c) in enumerate(ch):
        nx = ch[k + 1][0] if k + 1 < len(ch) else e
        ws = c.split(); dur = max(0.2, (nx - ct) * 0.92)
        for j, w_ in enumerate(ws): WORDS.append((ct + dur * j / len(ws), w_, e))
# 3'erli gruplar (cümle sınırında kesilir)
GROUPS = []; cur = []
for i, (t0, w_, e) in enumerate(WORDS):
    cur.append((t0, w_))
    last = i + 1 == len(WORDS) or WORDS[i + 1][2] != e
    if len(cur) == 3 or last or w_.endswith((',', '.', '?')):
        nxt = WORDS[i + 1][0] if not last else e
        GROUPS.append((cur[0][0], min(nxt, e), cur)); cur = []
KEYS = B.KEYS | {'KHK', 'KHK’lerin', 'binlerce', 'koparılan,', 'zulmüne'}

def stroke_text(d, xy, s, f, fill, sw=6, anchor='mm', alpha=255):
    d.text(xy, s, font=f, fill=fill + (alpha,), anchor=anchor, stroke_width=sw, stroke_fill=(0, 0, 0, alpha))

def captions(d, t):
    if t < 2.2 or t >= CUTDUR or (TAL and t >= TAL[0] - 0.05): return
    for g0, g1, ws in GROUPS:
        if g0 - 0.03 <= t < g1: break
    else: return
    f = AN(118); line = TU(' '.join(w_ for _, w_ in ws))
    while TL(line, f) > W - 90: f = AN(f.size - 4)
    pop = ap(t, g0, 0.1); x = (W - TL(line, f)) / 2; y = 1690
    for t0, w_ in ws:
        s = TU(w_); tw = TL(s, f); on = t >= t0 - 0.02
        key = w_ in KEYS
        col = (RED if key else YEL) if on else (150, 150, 150)
        if key and on:
            d.rectangle([x - 10, y - f.size * 0.62, x + tw + 10, y + f.size * 0.62], fill=(0, 0, 0, 0))
        sc_y = y - 8 * (1 - ap(t, t0, 0.08)) if on else y
        stroke_text(d, (x + tw / 2, sc_y), s, f, col if not key or not on else RED, sw=7, alpha=int(255 * pop))
        x += tw + TL(' ', f)

def slam_banner(ov, t, a0, s, b0):
    p = (t - a0) / 0.14; a = 1 - ap(t, b0 - 0.15, 0.15)
    sc = 1.35 - 0.35 * ease(min(1, p)); f = AN(118)
    while TL(s, f) > W - 120: f = AN(f.size - 4)
    tw = TL(s, f); bw, bh = int(tw + 90), int(f.size * 1.45)
    L = Image.new('RGBA', (bw, bh), RED + (255,)); dl = ImageDraw.Draw(L)
    dl.rectangle([0, 0, bw - 1, 10], fill=BLK + (255,)); dl.rectangle([0, bh - 11, bw - 1, bh - 1], fill=BLK + (255,))
    dl.text((bw / 2, bh / 2 + 4), s, font=f, fill=WH, anchor='mm')
    L = L.resize((int(bw * sc), int(bh * sc)), Image.BICUBIC).rotate(-3, expand=True, resample=Image.BICUBIC)
    if a < 1: L.putalpha(Image.fromarray((np.array(L.getchannel('A')) * a).astype(np.uint8)))
    sh = 0 if p > 2.5 else int(14 * np.sin(p * 9) * max(0, 1 - p / 2.5))
    ov.alpha_composite(L, (int((W - L.width) / 2 + sh), int(1130 - L.height / 2)))

def frame(t, sp):
    im = Image.new('RGBA', (W, H), BLK + (255,))
    # video: vuruşta yakınlaşma
    z = 1.0
    for h in HITS:
        if h <= t < h + 1.2: z = max(z, 1.0 + 0.07 * (1 - ap(t, h + 0.15, 1.0)))
    z += 0.02 * (t / DUR)                                    # sürekli yavaş itme
    if z > 1.001:
        w2, h2 = int(VW * z), int(VH * z); v = sp.resize((w2, h2), Image.BILINEAR); x0 = (w2 - VW) // 2; y0 = int((h2 - VH) * 0.3)
        v = v.crop((x0, y0, x0 + VW, y0 + VH))
    else: v = sp
    im.paste(v, (0, VY))
    # kenar karartma + kırmızı alt degrade
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    ov.alpha_composite(VIG)
    # üst bant
    d.rectangle([0, 0, W, VY], fill=BLK + (255,))
    pulse = 0.6 + 0.4 * abs(np.sin(t * 3))
    d.rectangle([0, VY - 8, W, VY], fill=RED + (int(255 * pulse),))
    tg = 'KHK DOSYASI'; f = AN(64); tw = TL(tg, f)
    d.rectangle([44, 48, 44 + tw + 44, 132], fill=RED + (255,)); d.text((66, 90), tg, font=f, fill=WH, anchor='lm')
    d.text((W - 48, 90), f'BÖLÜM {PART}/4', font=AN(58), fill=YEL, anchor='rm')
    # isim bandı (baştan sona)
    nf = AN(54); rf = MS('Bold', 26); nw = max(TL(NAME, nf), TL(ROLE, rf)) + 56
    d.rectangle([0, 1352, nw, 1420], fill=RED + (255,)); d.text((28, 1386), NAME, font=nf, fill=WH, anchor='lm')
    d.rectangle([0, 1420, nw, 1462], fill=BLK + (235,)); d.text((28, 1441), ROLE, font=rf, fill=(225, 225, 225), anchor='lm')
    # altyazı alanı
    d.rectangle([0, VY + VH, W, H], fill=BLK + (255,)); d.rectangle([0, VY + VH, W, VY + VH + 6], fill=RED + (255,))
    captions(d, t)
    # çarpan bantlar
    for a0, s, b0 in SLAM:
        if a0 <= t < b0: slam_banner(ov, t, a0, s, b0)
    # talepler (bölüm 3)
    if TAL and t < CUTDUR:
        d = ImageDraw.Draw(ov)
        for k, (ts, ls) in enumerate([(TAL[0], ['KHK ZULMÜNE', 'SON VERİLMELİ']), (TAL[1], ['İNFAZ DÜZENLEMESİ', 'KHK MAĞDURLARINI DA KAPSAMALI'])]):
            if t < ts: continue
            p = ease(min(1, (t - ts) / 0.14)); y = 1500 + k * 200 if t < TAL[1] or k == 1 else 1490
            if k == 0 and t >= TAL[1]: y = 1495
            fy = AN(100 if k == 0 else 70)
            for j, ln in enumerate(ls):
                ff = fy
                while TL(ln, ff) > W - 80: ff = AN(ff.size - 4)
                stroke_text(d, (W / 2, (1535 if k == 0 else 1745) + j * (ff.size * 1.02) - 0 + 30 * (1 - p)), ln, ff, RED if k == 0 else YEL, sw=6, alpha=int(255 * p))
    d = ImageDraw.Draw(ov)
    # önceki bölüm (kısa)
    if PART in B.ONCEKI and 2.2 <= t < 5.4:
        a = ap(t, 2.2, 0.2) * (1 - ap(t, 5.1, 0.3)); y = 186
        d.rectangle([0, y, W, y + 140], fill=BLK + (int(215 * a),)); d.rectangle([0, y, 14, y + 140], fill=RED + (int(255 * a),))
        d.text((44, y + 22), 'ÖNCEKİ BÖLÜMDE', font=AN(34), fill=RED + (int(255 * a),))
        tx = B.ONCEKI[PART]; f = MS('Bold', 32); ws = tx.split(); l1 = ''
        while ws and TL(l1 + ' ' + ws[0], f) < W - 90: l1 = (l1 + ' ' + ws.pop(0)).strip()
        d.text((44, y + 66), l1, font=f, fill=WH + (int(255 * a),)); d.text((44, y + 102), ' '.join(ws), font=f, fill=WH + (int(255 * a),))
    # 0. kare: kanca
    a = 1 - ap(t, 2.0, 0.3)
    if a > 0:
        d.rectangle([0, VY, W, VY + VH], fill=DRED + (int(200 * a),))
        ls = HOOK[PART]; f = AN(150)
        for ln in ls:
            while TL(ln, f) > W - 90: f = AN(f.size - 4)
        y0 = VY + VH / 2 - (len(ls) - 1) * f.size * 0.6 - 40
        for k, ln in enumerate(ls): stroke_text(d, (W / 2, y0 + k * f.size * 1.2), ln, f, WH if k < len(ls) - 1 else YEL, sw=8, alpha=int(255 * a))
        if PART in HOOK_SUB: d.text((W / 2, y0 + len(ls) * f.size * 1.2 + 10), HOOK_SUB[PART], font=MS('Bold', 34), fill=WH + (int(255 * a),), anchor='mm')
    # bölüm 4 kapanış listesi
    if PART == 4 and t >= CUTDUR:
        a = ap(t, CUTDUR, 0.3); al = int(255 * a)
        d.rectangle([0, VY, W, VY + VH], fill=BLK + (al,))
        d.text((W / 2, 400), 'KHK DOSYASI', font=AN(110), fill=RED + (al,), anchor='mm')
        for k in range(4):
            y = 540 + k * 190; d.rectangle([70, y, 150, y + 80], fill=RED + (al,)); d.text((110, y + 40), str(k + 1), font=AN(60), fill=WH + (al,), anchor='mm')
            for j, ln in enumerate(B.MANSET[k + 1]):
                f = AN(46)
                while TL(ln, f) > W - 230: f = AN(f.size - 2)
                d.text((180, y + 2 + j * 54), ln, font=f, fill=WH + (al,))
    im.alpha_composite(ov)
    # vuruş anında kırmızı parlama
    for h in HITS:
        if h <= t < h + 0.18: im.alpha_composite(Image.new('RGBA', (W, H), RED + (int(90 * (1 - (t - h) / 0.18)),)))
    a = min(1, (DUR - t) / 0.4); out = im.convert('RGB')
    return out if a >= 1 else Image.blend(Image.new('RGB', (W, H)), out, a)

_y = np.linspace(-1, 1, VH)[:, None]; _x = np.linspace(-1, 1, VW)[None, :]
_v = np.clip((np.sqrt(_x ** 2 * 0.8 + _y ** 2) - 0.55) / 0.6, 0, 1) ** 1.6 * 200
_b = np.clip((_y - 0.55) / 0.45, 0, 1) * 150
_va = np.zeros((H, W), np.uint8); _va[VY:VY + VH] = np.clip(_v + _b, 0, 230).astype(np.uint8)
VIG = Image.new('RGBA', (W, H), BLK + (0,)); VIG.putalpha(Image.fromarray(_va))

def impacts(path):
    sr = 48000; y = np.zeros(int(DUR * sr), np.float32); r = np.random.default_rng(3)
    for h in HITS:
        n = int(0.9 * sr); tt = np.arange(n) / sr
        boom = np.sin(2 * np.pi * (55 * tt - 20 * tt ** 2)) * np.exp(-tt * 5.5)
        crack = r.normal(0, 1, n) * np.exp(-tt * 40) * 0.5
        s = (boom + crack) * 0.55; i = int(h * sr); j = min(len(y), i + n); y[i:j] += s[:j - i]
        wn = int(0.35 * sr); wt = np.arange(wn) / sr; wh = r.normal(0, 1, wn) * (wt / 0.35) ** 2 * 0.12   # öncesinde 'whoosh'
        wh = np.convolve(wh, np.ones(30) / 30, 'same'); i0 = max(0, i - wn); y[i0:i] += wh[wn - (i - i0):]
    import wave
    with wave.open(path, 'w') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())

if __name__ == '__main__':
    cut = f'{SC}/cut.mkv'
    if not os.path.exists(cut):
        VE = B.P.get('vend', {})
        fc = ''.join((f'[0:v]trim={a}:{VE[i]},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={b - VE[i] + 0.1}[v{i}];' if i in VE else f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}];')
                     + f'[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b-a-0.03}:d=0.03[a{i}];' for i, (a, b) in enumerate(CUTS))
        fc += ''.join(f'[v{i}][a{i}]' for i in range(len(CUTS))) + f'concat=n={len(CUTS)}:v=1:a=1[cv][ca];[cv]fps={FPS},crop=600:720:340:0,scale={VW}:{VH}:flags=lanczos,unsharp=5:5:0.7,eq=contrast=1.08:saturation=0.9[vo]'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', B.SRC, '-filter_complex', fc, '-map', '[vo]', '-map', '[ca]', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-c:a', 'pcm_s16le', cut], check=True)
    def frames():
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', cut, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL); last = None
        for n in range(int(DUR * FPS)):
            b = p.stdout.read(VW * VH * 3)
            if len(b) == VW * VH * 3: last = Image.frombytes('RGB', (VW, VH), b)
            yield n / FPS, last
        p.kill()
    PV = os.environ.get('PREVIEW')
    if PV:
        want = sorted(float(x) for x in PV.split(','))
        for t, sp in frames():
            if want and t >= want[0] - 1e-6: frame(t, sp).save(f'{SC}/pv_{t:05.1f}.jpg', quality=85); want.pop(0)
            if not want: break
        print('pv ok'); sys.exit()
    wr = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', f'{SC}/v.mp4'], stdin=subprocess.PIPE)
    for t, sp in frames(): wr.stdin.write(frame(t, sp).tobytes())
    wr.stdin.close(); wr.wait()
    IMP = f'{SC}/imp.wav'; impacts(IMP); A = f'{SC}/a.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', cut, '-stream_loop', '-1', '-i', f'{D}/fon_muzigi.wav', '-i', IMP, '-filter_complex',
        f'[0:a]aresample=48000,highpass=f=80,afftdn=nf=-25,acompressor,loudnorm=I=-16,apad=whole_dur={DUR},atrim=0:{DUR},asplit=2[v][sc];'
        f'[1:a]aresample=48000,atrim=0:{DUR},volume=-14dB,afade=t=in:d=0.5,afade=t=out:st={DUR-1.5}:d=1.5[m];'
        f'[m][sc]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=400[md];[2:a]aresample=48000,volume=-9dB[ix];'
        f'[v][md][ix]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000', '-ar', '48000', A], check=True)
    out = f'{D}/khk_dosyasi_sansasyonel_bolum{PART}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{SC}/v.mp4', '-i', A, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
                    '-t', str(DUR), '-movflags', '+faststart', out], check=True)
    print('bitti', PART, DUR)
