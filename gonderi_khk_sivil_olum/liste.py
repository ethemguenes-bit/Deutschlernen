"""Tasarım 18 – Liste (sivil ölüm). TBMM KHK konuşması, 60 sn. NAME/ROLE env ile isim bandı.
PREVIEW=t1,t2 → kareler."""
import os, sys, subprocess, numpy as np
sys.path.insert(0, '/home/user/Deutschlernen/gonderi_feti_yildiz')
from tasarim_ornekleri import MS, CR, TL, W, H
from PIL import Image, ImageDraw, ImageFilter, ImageOps
D = os.path.dirname(os.path.abspath(__file__)); SRC = f'{D}/kaynak.mp4'; FPS = 30
SC = '/tmp/claude-0/s/176994638755/scratchpad/liste'; os.makedirs(SC, exist_ok=True)
NAME = os.environ.get('NAME', 'TBMM GENEL KURULU'); ROLE = os.environ.get('ROLE', 'KHK mağdurları üzerine konuşma')
PAPER = (238, 235, 227); INK = (22, 22, 24); RED = (196, 30, 36); GREY = (150, 148, 142)
CUTS = [(19.45, 49.6), (66.3, 83.45), (88.95, 99.5)]
OFF = []; acc = 0.0
for a, b in CUTS: OFF.append((a, b, acc)); acc += b - a
CUTDUR = acc; DUR = round(CUTDUR + 2.6, 2)
def E(s):                                    # kaynak → kurgu zamanı
    for a, b, o in OFF:
        if a - 0.3 <= s <= b + 0.3: return o + max(0, s - a)
    raise ValueError(s)
ease = lambda x: 0 if x <= 0 else 1 if x >= 1 else 1 - (1 - x) ** 3
ap = lambda t, a, d=0.4: ease((t - a) / d)

# altyazı cümleleri: [(kaynak zamanı, öbek)], bitiş
SENT = [
    ([(19.5, 'KHK ile bir gecede işinden, aşından, eşinden, ailesinden, toprağından,'), (24.45, 'arkadaşlarından, kürsüsünden koparılan,')], 27.4),
    ([(27.75, 'toplumdan dışlanan, şiddete maruz kalan'), (30.0, 'on binlerce insan')], 31.9),
    ([(32.1, 'yaşadıklarıyla'), (33.6, 'dünden bugüne'), (35.15, 'karşımızda dipdiri duruyorlar.')], 37.6),
    ([(38.0, 'KHK’lerin hukuksuzlukları bir yana,'), (40.65, 'adil yargılanma hakkı bir yana,')], 43.0),
    ([(43.2, 'hakkında herhangi bir yargı kararı olmayan ya da'), (46.2, 'beraat ettiği hâlde işine dönemeyen insanlar var.')], 49.6),
    ([(66.46, 'İtiraz hakkı bile tanımadığınız isimler'), (69.3, 'bugün Avrupa İnsan Hakları Mahkemesi önünde.')], 71.6),
    ([(72.34, 'Kurum kanaati nedir Allah aşkına?')], 74.9),
    ([(75.2, 'Onları sivil ölüme terk edip'), (77.7, 'hayalete çevirip'), (79.45, 'görünmez kılmak istiyorsunuz.')], 81.6),
    ([(81.79, 'Ama öyle olmayacak.')], 83.45),
    ([(89.12, 'O yüzden hazır barış demişken,')], 91.7),
]
KEYS = {'gecede', 'işinden,', 'aşından,', 'eşinden,', 'binlerce', 'insan', 'dipdiri', 'beraat', 'dönemeyen', 'İtiraz', 'Avrupa', 'İnsan', 'Hakları', 'Mahkemesi',
        'sivil', 'ölüme', 'hayalete', 'görünmez', 'olmayacak.'}
SENT_E = [([(E(s), c) for s, c in ch], E(e)) for ch, e in SENT]
STAMPS = [(E(30.0), 'ON BİNLERCE İNSAN', -6), (E(46.4), 'BERAAT ETTİ', -7), (E(47.8), 'İŞİNE DÖNEMEDİ', 5),
          (E(66.6), 'İTİRAZ HAKKI YOK', -6), (E(69.5), 'AİHM ÖNÜNDE', 6), (E(75.4), 'SİVİL ÖLÜM', -5)]
STAMP_END = {0: E(31.9), 1: E(49.5), 2: E(49.5), 3: E(71.6), 4: E(71.6), 5: E(77.6)}
G_IN, G_OUT = E(77.7), E(81.79)                 # hayalet
T1, T2 = E(91.55), E(95.07)                       # talep kartları

# uzun liste zemini (önceden)
LH = 40; ROWS = 260; r = np.random.default_rng(5)
LIST = Image.new('RGB', (W, LH * ROWS), PAPER); dl = ImageDraw.Draw(LIST)
for k in range(ROWS):
    y = k * LH; dl.text((40, y), f'{k + 1:>4}.', font=CR(24, False), fill=(185, 182, 175)); x = 120
    for _ in range(3):
        w = int(r.integers(90, 260)); dl.rectangle([x, y + 8, x + w, y + 26], fill=(205, 202, 195)); x += w + 30
        if x > W - 60: break
def stamp_img(txt, rot, size=74, seed=1):
    f = MS('Black', size); w = int(TL(txt, f)) + 60; L = Image.new('RGBA', (w, size + 50), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    d.rounded_rectangle([3, 3, w - 4, size + 46], 10, outline=RED + (235,), width=7); d.text((w / 2, (size + 50) / 2), txt, font=f, fill=RED + (235,), anchor='mm')
    n = np.random.default_rng(seed).random((L.height, L.width)) > 0.18; a = np.array(L.getchannel('A')) * n; L.putalpha(Image.fromarray(a.astype(np.uint8)))
    return L.rotate(rot, expand=True, resample=Image.BICUBIC)
STI = [stamp_img(t, rt, seed=i + 1) for i, (_, t, rt) in enumerate(STAMPS)]
STPOS = [(110, 1050), (110, 1030), (300, 1150), (110, 1030), (380, 1150), (130, 1060)]
CX, CY = 78, 300                                   # konuşmacı kartı
SF = MS('ExtraBold', 58); SLH = 80

def wrapw(words_, mw):
    lines, cur = [], []
    for it in words_:
        if cur and TL(' '.join(x[0] for x in cur + [it]), SF) > mw: lines.append(cur); cur = []
        cur.append(it)
    return lines + [cur]
def subtitle(d, t):
    if t < 2.6 or t >= T1 - 0.05: return
    for ch, e in SENT_E:
        if ch[0][0] - 0.05 <= t < e: break
    else: return
    fade = ap(t, ch[0][0] - 0.05, 0.2) * (1 - ap(t, e - 0.15, 0.15))
    ws = [(w_, ct) for ct, c in ch for w_ in c.split()]
    y = 1340
    for ln in wrapw(ws, 950):
        x = 64
        for w_, ct in ln:
            a = (0.28 + 0.72 * ap(t, ct, 0.2)) * fade; tw = TL(w_, SF); key = w_ in KEYS
            if key and t >= ct: d.rectangle([x - 6, y + 8, x + tw + 6, y + 70], fill=RED + (int(255 * fade * ap(t, ct, 0.2)),))
            col = (255, 255, 255) if key and t >= ct else INK
            d.text((x, y), w_, font=SF, fill=col + (int(255 * a),)); x += tw + TL(' ', SF)
        y += SLH

def frame(t, sp):
    off = 60 * t + (40 * max(0, t - G_IN) if t < G_OUT else 40 * (G_OUT - G_IN))
    y0 = int(off) % (LH * (ROWS - 60)); im = LIST.crop((0, y0, W, y0 + H)).convert('RGBA')
    # konuşmacı kartı (hayalet efekti)
    g = ap(t, G_IN, 1.4) * (1 - ap(t, G_OUT, 0.12)) if t < G_OUT + 0.5 else 0
    s = sp
    if g > 0: s = Image.blend(sp, ImageOps.grayscale(sp).convert('RGB'), min(1, g * 1.5))
    fr = Image.new('RGBA', (s.width + 24, s.height + 24), (255, 255, 255, 255)); fr.paste(s, (12, 12))
    if g > 0: fr.putalpha(int(255 * (1 - 0.72 * g)))
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); sh.paste((0, 0, 0, int(90 * (1 - 0.8 * g))), (CX + 12, CY + 16), fr.getchannel('A'))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14))); im.alpha_composite(fr, (CX, CY))
    fl = 1 - ap(t, G_OUT, 0.35) if t >= G_OUT else 0          # "Ama öyle olmayacak" anında beyaz parlama
    if fl > 0: im.alpha_composite(Image.new('RGBA', im.size, (255, 255, 255, int(150 * fl))))
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    # üst: isim bandı (baştan sona)
    d.rectangle([0, 0, W, 252], fill=PAPER + (255,)); d.line([(64, 250), (W - 64, 250)], fill=(200, 196, 188, 255), width=2)
    d.rectangle([64, 70, 80, 86], fill=RED + (255,)); d.text((92, 64), 'KHK · SİVİL ÖLÜM', font=MS('Bold', 30), fill=RED + (255,))
    d.text((64, 110), NAME, font=MS('Black', 62), fill=INK + (255,)); d.text((64, 186), ROLE, font=MS('Medium', 30), fill=(90, 88, 84, 255))
    # damgalar
    for i, (ts, _, _) in enumerate(STAMPS):
        if ts <= t < STAMP_END[i]:
            p = min(1, (t - ts) / 0.12); a = 1 - ap(t, STAMP_END[i] - 0.25, 0.25); sc = 1.5 - 0.5 * p
            st = STI[i]; st2 = st.resize((int(st.width * sc), int(st.height * sc)), Image.BICUBIC)
            if a < 1 or p < 1: st2.putalpha(Image.fromarray((np.array(st2.getchannel('A')) * a * min(1, p * 1.5)).astype(np.uint8)))
            x, y = STPOS[i]; ov.alpha_composite(st2, (int(x - (st2.width - st.width) / 2), int(y - (st2.height - st.height) / 2)))
    d = ImageDraw.Draw(ov)
    # hook (0. kare)
    a = 1 - ap(t, 2.4, 0.3)
    if a > 0:
        d.rectangle([0, 1250, W, 1650], fill=INK + (int(255 * a),)); f = MS('Black', 76)
        for k, ln in enumerate(['“Bir gecede işinden,', 'aşından, eşinden', 'koparılan on binlerce', 'insan”']):
            d.text((64, 1272 + k * 88), ln, font=f, fill=((255, 255, 255) if k < 3 else RED) + (int(255 * a),))
    subtitle(d, t)
    # talep kartları
    for k, (ts, txt, c) in enumerate([(T1, ['KHK zulmüne', 'son verilmeli.'], INK), (T2, ['İnfaz düzenlemesi KHK', 'mağdurlarını da kapsamalı.'], RED)]):
        a = ap(t, ts, 0.3)
        if a <= 0: continue
        y = 1320 + k * 230 + int(40 * (1 - a)); d.rectangle([64, y, W - 64, y + 200], fill=c + (int(255 * a),))
        for j, ln in enumerate(txt): d.text((100, y + 34 + j * 70), ln, font=MS('ExtraBold', 56), fill=(255, 255, 255, int(255 * a)))
    if t >= CUTDUR - 0.2:
        d.text((W - 64, 1800), f'— {NAME.title() if NAME != "TBMM GENEL KURULU" else "TBMM Genel Kurulu konuşması"}', font=MS('SemiBold', 30), fill=(70, 68, 64, int(255 * ap(t, CUTDUR - 0.2, 0.4))), anchor='rm')
    d.text((W - 64, 1872), 'Görüntü: TBMM Genel Kurulu', font=MS('Medium', 22), fill=GREY + (255,), anchor='rm')
    im.alpha_composite(ov)
    a = min(1, (DUR - t) / 0.5)
    out = im.convert('RGB'); return out if a >= 1 else Image.blend(Image.new('RGB', (W, H), PAPER), out, a)

if __name__ == '__main__':
    cut = f'{SC}/cut.mkv'
    if not os.path.exists(cut):
        fc = ''.join(f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}];[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b-a-0.03}:d=0.03[a{i}];' for i, (a, b) in enumerate(CUTS))
        fc += ''.join(f'[v{i}][a{i}]' for i in range(len(CUTS))) + f'concat=n={len(CUTS)}:v=1:a=1[cv][ca];[cv]fps={FPS},crop=600:640:340:0,scale=900:960:flags=lanczos[vo]'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-filter_complex', fc, '-map', '[vo]', '-map', '[ca]', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-c:a', 'pcm_s16le', cut], check=True)
    def frames():
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', cut, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE); last = None
        for n in range(int(DUR * FPS)):
            b = p.stdout.read(900 * 960 * 3)
            if len(b) == 900 * 960 * 3: last = Image.frombytes('RGB', (900, 960), b)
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
    for n, (t, sp) in enumerate(frames()):
        wr.stdin.write(frame(t, sp).tobytes())
        if n % 300 == 0: print(n, flush=True)
    wr.stdin.close(); wr.wait()
    A = f'{SC}/a.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', cut, '-stream_loop', '-1', '-i', f'{D}/fon_muzigi.wav', '-filter_complex',
        f'[0:a]aresample=48000,highpass=f=80,afftdn=nf=-25,acompressor,loudnorm=I=-16,apad=whole_dur={DUR},atrim=0:{DUR},asplit=2[v][sc];'
        f'[1:a]aresample=48000,atrim=0:{DUR},volume=-16dB,afade=t=in:d=1.5,afade=t=out:st={DUR-2.5}:d=2.5[m];'
        f'[m][sc]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=400[md];'
        f'[v][md]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000', '-ar', '48000', A], check=True)
    out = os.environ.get('OUT', f'{D}/khk_sivil_olum_liste_60sn.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{SC}/v.mp4', '-i', A, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
                    '-t', str(DUR), '-movflags', '+faststart', out], check=True)
    print('bitti', DUR)
