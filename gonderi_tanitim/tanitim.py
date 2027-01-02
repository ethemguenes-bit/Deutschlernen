"""Hesap tanıtım videosu – "Mağdurların sesi ol". Arşivdeki görseller döngüyle akar: 5 yapay zekâ görseli → 1 gerçek fotoğraf.
9:16, ~40 sn. Seslendirme gelince PH (cümle zamanları) sese göre güncellenir."""
import os, sys, glob, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps

D = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(D)
sys.path.insert(0, f'{R}/gonderi_yilbasi_2027'); import veda as V
sys.path.insert(0, f'{R}/gonderi_asuman_tasarim_A_D'); import bos_sandalye as BS
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
TMP = '/tmp/claude-0/s/176994638755/scratchpad/tanitim'; os.makedirs(TMP, exist_ok=True)
OUT = f'{D}/magdurlarin_sesi_ol.mp4'
W, H, FPS, SR = 1080, 1920, 30, 48000
RED = (226, 38, 44); GOLD = (244, 196, 104); WHITE = (255, 255, 255)
_fc = {}
def F(n, s, v=None):
    if (n, s, v) not in _fc:
        f = ImageFont.truetype(FD + n, s)
        if v: f.set_variation_by_name(v)
        _fc[(n, s, v)] = f
    return _fc[(n, s, v)]
AN = lambda s: F('Anton-Regular.ttf', s); MS = lambda w, s: F('Montserrat.ttf', s, w); PF = lambda s: F('PlayfairI.ttf', s)
def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3
def back(x): x = max(0, min(1, x)); c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2

# ---------- görsel havuzu ----------
SKIP = ('foto_', 'imza', 'kapak', 'karusel', 'ornekler', 'oneri', 'ornek_', 'cinan_kart', '/_', 'indir', 'prompt_kutuphanesi')
AI = sorted(f for f in glob.glob(f'{R}/gonderi_*/**/*.png', recursive=True) if not any(s in f for s in SKIP))
rs = np.random.default_rng(7); AI = list(rs.permutation(AI))
_first = [a for a in AI if a.endswith('A/A5.png')]; AI = _first + [a for a in AI if a not in _first]   # 0. kare: kelepçeli yatak

def _vframe(path, t):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(t), '-i', path, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return Image.frombytes('RGB', (720, 1280), b)
def reals():
    return [('Asuman Birinci', BS.real('portre')),
            ('Hâkim Kemal Çavdar', _vframe(f'{R}/gonderi_1440_dakika/video.mp4', 25.5).crop((150, 210, 570, 640))),
            ('Lokman Hekim Cinan', Image.open(f'{R}/gonderi_lokman_hekim_cinan/cinan_kart.png').convert('RGB').crop((300, 230, 780, 900))),
            (None, Image.open(f'{R}/gonderi_kerem_oyun_alani/foto_park.png').convert('RGB')),
            ('Asuman Birinci ve eşi', BS.real('aile')),
            ('Asuman Birinci', BS.real('deniz'))]
REAL = None

_C = {}
def fit(im, key):
    if key not in _C:
        _C[key] = ImageOps.fit(im.convert('RGB'), (int(W * 1.12), int(H * 1.12)), Image.LANCZOS)
    return _C[key]

# ---------- döngü: 5 yapay zekâ (0,42 sn) + 1 gerçek (1,1 sn) ----------
AID, RLD = 0.42, 1.1; CYC = 5 * AID + RLD
def slot(t):
    c = int(t // CYC); lt = t - c * CYC
    if lt < 5 * AID:
        j = int(lt // AID); return 'ai', AI[(c * 5 + j) % len(AI)], lt - j * AID, AID, c * 6 + j
    return 'real', REAL[c % len(REAL)], lt - 5 * AID, RLD, c * 6 + 5

def background(t, dim=1.0, blur=0, plain=False):
    kind, it, lt, dur, idx = slot(t)
    if kind == 'ai':
        im = fit(Image.open(it), it); z = 1.0 + 0.06 * lt / dur
        cw, ch = int(W * 1.12 / z), int(H * 1.12 / z); x0 = (im.width - cw) // 2 + (idx % 3 - 1) * 20; y0 = (im.height - ch) // 2
        bg = im.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.BILINEAR)
        bg = ImageEnhance.Color(bg).enhance(0.75)
    elif plain:                                                 # yazı ağırlıklı bölümlerde gerçek foto tam ekran
        name, ph = it; im = fit(ph, id(ph)); z = 1.0 + 0.05 * lt / dur; cw, ch = int(W * 1.12 / z), int(H * 1.12 / z)
        bg = im.crop(((im.width - cw) // 2, (im.height - ch) // 2, (im.width + cw) // 2, (im.height + ch) // 2)).resize((W, H), Image.BILINEAR)
    else:                                                       # gerçek fotoğraf: bulanık zemin + polaroid
        name, ph = it
        base = fit(ph, id(ph)).resize((W, H)).filter(ImageFilter.GaussianBlur(30)); bg = ImageEnhance.Brightness(base).enhance(0.45)
        k = ease(lt / 0.25); s = 1.08 - 0.08 * k + 0.03 * lt / dur
        pw = int(600 * s); p = ImageOps.fit(ph, (pw, int(pw * 1.12)), Image.LANCZOS)
        fr = Image.new('RGB', (p.width + 44, p.height + (150 if name else 44)), (246, 244, 238)); fr.paste(p, (22, 22))
        if name: ImageDraw.Draw(fr).text((fr.width // 2, p.height + 58), name, font=PF(56), fill=(40, 40, 40), anchor='ma')
        fr = fr.rotate(-3 + 2 * (idx % 3), expand=True, resample=Image.BICUBIC, fillcolor=(0, 0, 0))
        m = fr.convert('L').point(lambda v: 255 if v > 4 else 0)
        bg.paste(fr, ((W - fr.width) // 2, 250 + int(40 * (1 - k))), m)
        if lt < 2 / FPS: bg = Image.blend(bg, Image.new('RGB', (W, H), WHITE), 0.5)
    if blur: bg = bg.filter(ImageFilter.GaussianBlur(blur))
    if dim != 1.0: bg = ImageEnhance.Brightness(bg).enhance(dim)
    return bg

def shade(im, y0, y1, a=170):
    m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).rectangle([0, y0, W, y1], fill=a); m = m.filter(ImageFilter.GaussianBlur(70)); im.paste((0, 0, 0), (0, 0), m)
def atext(im, t, xy, f, c, a=1.0, anchor='ma', stroke=0):
    a = max(0.0, min(1.0, a))
    if a <= 0: return
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(lay).text(xy, t, font=f, fill=tuple(c) + (int(255 * a),), anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0, int(255 * a)))
    im.paste(lay, (0, 0), lay)
def pop(im, t, xy, f, c, k, stroke=4):
    if k <= 0: return
    s = 1 + 0.55 * (1 - back(k)); bb = ImageDraw.Draw(im).textbbox((0, 0), t, font=f, stroke_width=stroke)
    w, h = bb[2] - bb[0] + 40, bb[3] - bb[1] + 60; lay = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(lay).text((w // 2, h // 2), t, font=f, fill=tuple(c) + (255,), anchor='mm', stroke_width=stroke, stroke_fill=(0, 0, 0, 255))
    lay = lay.resize((max(1, int(w * s)), max(1, int(h * s))), Image.BICUBIC); im.paste(lay, (int(xy[0] - lay.width / 2), int(xy[1] - lay.height / 2)), lay)
def wrap(txt, f, mw):
    out, cur = [], ''
    for w_ in txt.split():
        tr = (cur + ' ' + w_).strip()
        if ImageDraw.Draw(Image.new('L', (1, 1))).textlength(tr, font=f) > mw and cur: out.append(cur); cur = w_
        else: cur = tr
    return out + [cur]

# ---------- cümle zamanları (taslak; seslendirme gelince güncellenir) ----------
V0 = 0.15                                                       # seslendirme başlangıcı (ses/ses.mp3)
PH = dict(hook1=0.0, hook2=1.93, list=4.05, mlk=13.9, wie=21.0, at=26.8, cta=30.8, end=34.5)
LT = [4.05, 6.05, 8.3]                                          # mağduriyet başlıkları söylendiği an
QD = {'mlk': 2.0, 'wie': 1.85}                                  # alıntının kendisi başlayana kadar
CT = [31.9, 32.85, 33.65]                                       # takip et / yorum yap / paylaş
SON = 37.05                                                     # "Mağdurların sesi ol."
TOTAL = 40.5
LIST = [('CEZAEVİNDE DOĞAN', 'BEBEKLER'), ('KELEPÇEYLE TEDAVİ', 'EDİLEN HASTALAR'), ('BİR GECEDE HAYATINDAN', 'KOPARILANLAR')]
MLK = ('“Herhangi bir yerdeki adaletsizlik, her yerdeki adalete karşı bir tehdittir.”', 'Martin Luther King Jr.')
WIE = ('“Tarafsızlık zalime yardım eder, asla mağdura değil.”', 'Elie Wiesel')
CTA = ['TAKİP ET', 'YORUM YAP', 'PAYLAŞ']
HANDLE = '@adaletterazis_i'

def quote_card(im, q, who, lt, qd=0.0):
    shade(im, 560, 1400, 200); f = PF(74); lines = wrap(q, f, W - 180)
    y = 980 - len(lines) * 50
    atext(im, who.upper(), (W // 2, y - 110), MS('ExtraBold', 44), GOLD, ease(lt * 3))
    for i, l in enumerate(lines): atext(im, l, (W // 2, y + i * 100), f, WHITE, ease((lt - qd - 0.5 * i) * 3))

def frame(t):
    if t < PH['list']:                                           # HOOK
        im = background(t); shade(im, 1150, 1600, 200)
        pop(im, 'ONLAR KONUŞAMIYOR.', (W // 2, 1290), AN(118), WHITE, 1.0 if t == 0 else t * 4 + 0.6)
        if t >= PH['hook2']: pop(im, 'SEN KONUŞABİLİRSİN.', (W // 2, 1450), AN(118), RED, (t - PH['hook2']) * 4)
        return im
    if t < PH['mlk']:                                            # mağduriyetler
        im = background(t); shade(im, 1180, 1580, 200)
        i = max(k for k in range(len(LT)) if LT[k] <= t); lt = t - LT[i]
        pop(im, LIST[i][0], (W // 2, 1300), AN(96), WHITE, lt * 4); pop(im, LIST[i][1], (W // 2, 1440), AN(110), RED, lt * 4 - 0.3)
        return im
    if t < PH['wie']:
        im = background(t, 0.55, 3, True); quote_card(im, *MLK, t - PH['mlk'], QD['mlk']); return im
    if t < PH['at']:
        im = background(t, 0.55, 3, True); quote_card(im, *WIE, t - PH['wie'], QD['wie']); return im
    if t < PH['cta']:                                            # hesap
        lt = t - PH['at']; im = background(t, 0.7, 0, True); shade(im, 650, 1350, 210)
        pop(im, 'ADALET TERAZİSİ', (W // 2, 820), AN(130), WHITE, lt * 3)
        atext(im, 'Duyulmayan sesleri duyurmak için burada.', (W // 2, 950), PF(56), GOLD, ease((lt - 0.5) * 3))
        atext(im, HANDLE, (W // 2, 1080), MS('ExtraBold', 60), WHITE, ease((lt - 1.0) * 3))
        atext(im, 'Instagram · X · YouTube · Facebook', (W // 2, 1175), MS('SemiBold', 36), (210, 210, 210), ease((lt - 1.3) * 3))
        return im
    if t < PH['end']:                                            # çağrı
        lt = t - PH['cta']; im = background(t, 0.75, 0, True); shade(im, 560, 1500, 200)
        atext(im, 'KAYITSIZ KALMA.', (W // 2, 640), MS('Black', 62), GOLD, ease(lt * 3))
        for i, c in enumerate(CTA):
            k = (t - CT[i] + 0.1) * 4
            if k > 0:
                y = 830 + i * 190; d = ImageDraw.Draw(im); w = int(720 * ease(k))
                d.rounded_rectangle([W // 2 - w // 2, y - 75, W // 2 + w // 2, y + 75], 20, fill=RED if i == 1 else (255, 255, 255))
                if k > 0.6: atext(im, c, (W // 2, y), AN(100), WHITE if i == 1 else (20, 20, 20), anchor='mm')
        return im
    lt = t - PH['end']; im = background(t, 0.5, 4, True); shade(im, 600, 1450, 220)       # kapanış
    pop(im, 'BİRLİKTE', (W // 2, 760), AN(150), WHITE, lt * 3); pop(im, 'DAHA GÜÇLÜYÜZ.', (W // 2, 920), AN(130), WHITE, lt * 3 - 0.3)
    pop(im, 'MAĞDURLARIN SESİ OL.', (W // 2, 1110), AN(110), RED, (t - SON + 0.1) * 3)
    atext(im, HANDLE, (W // 2, 1280), MS('ExtraBold', 56), GOLD, ease((t - SON - 0.8) * 3))
    return im

def music(T):
    n = int(T * SR); L = np.zeros(n); Rr = np.zeros(n); NT = V.NT
    def add(x, at, pan=0.0):
        i = int(at * SR); x = x[:max(0, n - i)]; L[i:i + len(x)] += x * (1 - pan); Rr[i:i + len(x)] += x * (1 + pan)
    prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]; bar = 2.4; t = 0.0; b = 0
    while t < T:
        ch = prog[b % 4]; lift = t >= PH['at']
        add(V.pad([NT(m - 12) for m in ch] + ([NT(m) for m in ch] if lift else []), bar + 0.3, 0.08), t)
        for q in range(8): add(V.note(NT(ch[q % 3] + 12), 0.5, 0.05 if not lift else 0.07, 4), t + q * 0.3, pan=0.3 * ((q % 2) * 2 - 1))
        if t >= PH['list'] and not (PH['mlk'] <= t < PH['at']):
            for q in range(4): add(V.kick(0.45 if q % 2 == 0 else 0.3), t + q * 0.6)
        b += 1; t += bar
    c = 0
    while c * CYC < T: add(V.tick(0.05), c * CYC + 5 * AID); c += 1            # gerçek fotoğraf geçişinde tık
    for k in PH.values(): add(V.whoosh(0.5, 0.15), max(0.0, k - 0.25))
    add(V.bell(NT(60), 0.25), PH['end'])
    fo = int(1.5 * SR); env = np.ones(n); env[-fo:] = np.linspace(1, 0, fo)
    return np.stack([L * env, Rr * env], 1).astype(np.float32)

def mix(T):
    music(T).tofile(f'{TMP}/m.f32')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{TMP}/m.f32',
                    '-af', 'volume=0.5,loudnorm=I=-24:TP=-6', '-ar', str(SR), '-ac', '2', f'{TMP}/m.wav'], check=True)
    dl = int(V0 * 1000)
    fc = (f"[0:a]aresample={SR},highpass=f=70,loudnorm=I=-16:TP=-2,aresample={SR},adelay={dl}|{dl},apad,asplit[v1][v2];"
          "[1:a][v1]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=400[md];"
          f"[md][v2]amix=inputs=2:normalize=0,alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5,aresample={SR}[a]")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/ses/ses.mp3', '-i', f'{TMP}/m.wav', '-filter_complex', fc, '-map', '[a]', '-ac', '2', '-ar', str(SR), '-t', str(T), f'{TMP}/mix.wav'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/v.mp4', '-i', f'{TMP}/mix.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', OUT], check=True)

if __name__ == '__main__':
    REAL = reals()
    only = [float(x) for x in os.environ.get('ONLY', '').split(',') if x]
    if only:
        for t in only: frame(t).save(f'{TMP}/o_{t}.jpg', quality=85)
        sys.exit()
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{TMP}/v.mp4'], stdin=subprocess.PIPE)
    N = int(TOTAL * FPS)
    for fi in range(N): p.stdin.write(frame(fi / FPS).tobytes())
    p.stdin.close(); p.wait()
    mix(N / FPS)
    print(OUT, N / FPS)
