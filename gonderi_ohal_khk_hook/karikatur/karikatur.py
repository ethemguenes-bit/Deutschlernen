"""Gergerlioğlu – 'Kürsüden Karikatür' (9:16). Konuşmacı sağ üstte yuvarlak çerçevede; arka planda konuşmaya göre değişen karikatürler.
Kullanım: python3 karikatur.py kisa | uzun"""
import os, sys, json, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

K = os.path.dirname(os.path.abspath(__file__)); D = os.path.dirname(K); SRC = f'{D}/kaynak.mp4'
MUSIC = f'{D}/../gonderi_khk_sivil_olum/fon_muzigi.wav'
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
TMP = '/tmp/claude-0/s/176994638755/scratchpad/kar'; os.makedirs(TMP, exist_ok=True)
W, H, FPS, SR = 1080, 1920, 30, 48000
INK = (24, 20, 18); RED = (196, 30, 36); MUST = (240, 200, 92); PAPER = (244, 234, 214)

_fc = {}
def F(n, s, v=None):
    k = (n, s, v)
    if k not in _fc:
        f = ImageFont.truetype(FD + n, s)
        if v: f.set_variation_by_name(v)
        _fc[k] = f
    return _fc[k]
HAND = lambda s: F('PatrickHand-Regular.ttf', s); AN = lambda s: F('Anton-Regular.ttf', s); MS = lambda w, s: F('Montserrat.ttf', s, w)
def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3
def back(x):
    x = max(0, min(1, x)); c = 1.9; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2

# ---------- karikatürler ----------
_IMG = {}
def img(name):
    if name not in _IMG:
        im = Image.open(f'{K}/{name}.png').convert('RGB'); s = max(W / im.width, H / im.height) * 1.12
        _IMG[name] = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    return _IMG[name]
def kb(name, k, z0=1.0, z1=1.07, fx=0.5, fy=0.55):
    im = img(name); z = z0 + (z1 - z0) * k; cw, ch = int(W / z), int(H / z)
    x0 = int((im.width - cw) * fx); y0 = int((im.height - ch) * fy)
    return im.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.BILINEAR)

# ---------- konuşmacı (yüz takibi yalnız kırpma için) ----------
TR = json.load(open(f'{K}/yuz.json')); TT = np.array([r[0] for r in TR])
def face_at(t):
    i = int(np.searchsorted(TT, t)); cand = [TR[j] for j in (i - 1, i) if 0 <= j < len(TR) and len(TR[j]) > 1 and abs(TR[j][0] - t) < 0.45]
    if not cand: return None
    return tuple(np.mean([c[1:] for c in cand], axis=0))
class Reader:
    def __init__(self): self.p = None; self.i = -1; self.cur = None
    def get(self, t):
        want = max(0, int(round(t * 30)))
        if self.p is None or want < self.i or want - self.i > 45:
            if self.p: self.p.kill()
            self.p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{want / 30:.3f}', '-i', SRC, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
            self.i = want - 1
        while self.i < want:
            b = self.p.stdout.read(828 * 576 * 3)
            if len(b) < 828 * 576 * 3: break
            self.cur = b; self.i += 1
        return Image.frombytes('RGB', (828, 576), self.cur)
RD = Reader(); _last = {'im': None}; _sm = {'f': None}
def still_crop(t):
    for dt in np.arange(0, 6, 0.2):
        for s in (t - dt, t + dt):
            f = face_at(s)
            if f:
                fr = Image.frombytes('RGB', (828, 576), subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{s:.3f}', '-i', SRC, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout)
                return crop_face(fr, f)
def crop_face(fr, f):
    cx, cy, w = f; sz = max(150, min(330, w * 3.0)); cy = cy + w * 0.25
    x0 = max(0, min(828 - sz, cx - sz / 2)); y0 = max(54, min(526 - sz, cy - sz / 2))
    return fr.crop((int(x0), int(y0), int(x0 + sz), int(y0 + sz))).resize((340, 340), Image.LANCZOS)
def speaker(t):
    f = face_at(t)
    if f:
        sm = _sm['f']; f = f if sm is None or abs(f[0] - sm[0]) > 90 else tuple(0.75 * np.array(sm) + 0.25 * np.array(f)); _sm['f'] = f
        _last['im'] = crop_face(RD.get(t), f); return _last['im']
    if _sm['f'] is not None:                       # yüz yoksa da görüntü akmaya devam etsin (donma olmasın)
        _last['im'] = crop_face(RD.get(t), _sm['f']); return _last['im']
    if _last['im'] is None: _last['im'] = still_crop(t)
    return _last['im']

CX, CY, CR = W - 190, 262, 165
def circle(im, face, tail=True, alpha=1.0):
    if alpha < 1.0:
        lay = im.copy(); circle(lay, face, tail); im.paste(Image.blend(im, lay, max(0, alpha))); return
    d = ImageDraw.Draw(im)
    if tail: d.polygon([(CX - 120, CY + 110), (CX - 60, CY + 150), (CX - 250, CY + 300)], fill=INK)
    d.ellipse([CX - CR - 12, CY - CR - 12, CX + CR + 12, CY + CR + 12], fill=INK)
    d.ellipse([CX - CR - 2, CY - CR - 2, CX + CR + 2, CY + CR + 2], fill=PAPER)
    fc = face.resize((2 * CR - 12, 2 * CR - 12), Image.LANCZOS); m = Image.new('L', fc.size, 0); ImageDraw.Draw(m).ellipse([0, 0, fc.width, fc.height], fill=255)
    im.paste(fc, (CX - fc.width // 2, CY - fc.height // 2), m)
    d.text((CX, CY + CR + 22), 'TBMM GENEL KURULU KAYDI', font=MS('ExtraBold', 22), fill=INK, anchor='ma')

def name_strip(im):
    st = Image.new('RGBA', (660, 150), (0, 0, 0, 0)); d = ImageDraw.Draw(st)
    d.rectangle([0, 0, 660, 150], fill=PAPER + (245,)); d.rectangle([0, 0, 660, 150], outline=INK, width=5)
    d.text((22, 8), 'ÖMER FARUK GERGERLİOĞLU', font=HAND(60), fill=INK)
    d.text((24, 86), 'Milletvekili · TBMM Genel Kurulu konuşması', font=MS('Bold', 25), fill=RED)
    st = st.rotate(2, expand=True, resample=Image.BICUBIC); im.paste(st, (26, 40), st)

def wrap(d, txt, f, mw):
    out, cur = [], ''
    for w in txt.split():
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= mw: cur = t
        else: out.append(cur); cur = w
    out.append(cur); return out
def bubble(im, txt, red, k):
    if not txt: return
    f = HAND(86); tmp = ImageDraw.Draw(im); lines = wrap(tmp, txt, f, 820); lh = 94
    bw = max(tmp.textlength(l, font=f) for l in lines) + 90; bh = len(lines) * lh + 60
    s = 0.82 + 0.18 * back(k * 7); ox, oy = 50, 600
    bub = Image.new('RGBA', (int(bw) + 20, int(bh) + 20), (0, 0, 0, 0)); d = ImageDraw.Draw(bub)
    d.rounded_rectangle([6, 6, bw + 6, bh + 6], 46, fill=INK); d.rounded_rectangle([0, 0, bw, bh], 46, fill=(255, 253, 246), outline=INK, width=6)
    y = 30
    for ln in lines:
        x = (bw - d.textlength(ln, font=f)) / 2
        for w in ln.split(' '):
            c = RED if any(r in w.lower() for r in red) else INK
            d.text((x, y), w, font=f, fill=c); x += d.textlength(w + ' ', font=f)
        y += lh
    bub = bub.resize((int(bub.width * s), int(bub.height * s)), Image.BICUBIC)
    ImageDraw.Draw(im).polygon([(ox + bw * s - 160, oy + 4), (ox + bw * s - 60, oy + 4), (CX - 230, CY + 300)], fill=INK)
    ImageDraw.Draw(im).polygon([(ox + bw * s - 150, oy + 12), (ox + bw * s - 72, oy + 12), (CX - 236, CY + 292)], fill=(255, 253, 246))
    im.paste(bub, (ox, oy), bub)
def capbox(im, a, b, k, y=1440, big=1.0):
    if not a: return
    f1, f2 = AN(int(74 * big)), AN(int(64 * big)); d0 = ImageDraw.Draw(im); w = max(d0.textlength(a, font=f1), d0.textlength(b, font=f2) if b else 0) + 80
    h = int(110 * big) + (int(86 * big) if b else 0); bx = Image.new('RGBA', (int(w) + 16, h + 16), (0, 0, 0, 0)); d = ImageDraw.Draw(bx)
    d.rectangle([8, 8, w + 8, h + 8], fill=INK); d.rectangle([0, 0, w, h], fill=MUST, outline=INK, width=6)
    d.text((w / 2, 18), a, font=f1, fill=INK, anchor='ma')
    if b: d.text((w / 2, int(112 * big)), b, font=f2, fill=RED, anchor='ma')
    bx = bx.rotate(-1.5, expand=True, resample=Image.BICUBIC); x = int((W - bx.width) / 2 + 900 * (1 - ease(k * 4)))
    im.paste(bx, (x, y), bx)

# ---------- içerik ----------
HK = (113.6, 117.7)
HOOK_PH = [(113.6, 'Çocuğuna pantolon alamadığı için intihar etti.', ['pantolon', 'intihar'])]
CLIPS_KISA = [
    dict(a=0.0, b=5.21, img='K2', box=('HAMİLE KADINLAR', 'CEZAEVİNDE DOĞUM YAPTI'),
         ph=[(0.0, 'Hamile kadınlar, lohusa kadınlar cezaevindeydi.', ['hamile', 'lohusa']), (2.9, 'Cezaevinde doğum yaptılar.', ['doğum'])]),
    dict(a=54.66, b=66.6, img='K8', box=("EN AZ 140 KHK'LI", 'İNTİHAR ETTİ'),
         ph=[(54.66, 'Süründüre süründüre öldürmeye çalıştınız.', ['öldürmeye']), (57.7, 'Depresyonlar, yoksulluklar, sosyal dışlamalar içinde bıraktınız.', ['yoksulluklar']),
             (62.2, "En az 140 KHK'lı intihar etti,", ['140', 'intihar']), (64.6, 'yine vicdanınız sızlamadı.', ['vicdanınız'])]),
    dict(a=78.70, b=86.35, img='K10', box=('İNSANLAR KAÇIRILDI', 'AYLARCA İŞKENCE'),
         ph=[(78.7, 'İnsanlar kaçırıldı.', ['kaçırıldı']), (80.0, 'En az 35 kişi aylarca kaçırıldı ve işkence edildi,', ['35', 'işkence']), (84.1, 've onlardan üçü yok şu anda.', ['üçü', 'yok'])]),
    dict(a=91.11, b=97.72, img='K9' if os.path.exists(f'{K}/K9.png') else 'K10', box=('ÜÇÜ HÂLÂ YOK', '"NE DİRİLERİ VAR, NE ÖLÜLERİ"'), cont=True,
         ph=[(91.11, 'Sunay Elmas, Ayhan Oran, Yusuf Bilge Tunç…', ['sunay', 'ayhan', 'yusuf']), (93.7, 'Yok şu anda. Yok!', ['yok']), (95.7, 'Ne dirileri var, ne ölüleri var!', ['dirileri', 'ölüleri'])]),
    dict(a=66.7, b=72.5, img='K12', box=('"UMURUNUZDA DEĞİL"', ''),
         ph=[(66.7, 'Umurunuzda değil.', ['umurunuzda']), (67.6, 'Binlerce defa burada size anlattım,', ['binlerce']), (70.4, 'vicdanınız hiçbir defa sızlamadı.', ['hiçbir'])]),
]
END = 3.2

def build(clips):
    segs = [dict(a=HK[0], b=HK[1], img='K1', box=('TBMM KÜRSÜSÜNDEN', ''), ph=HOOK_PH, hook=True)] + clips
    t = 0
    for s in segs: s['t0'] = t; t += s['b'] - s['a']
    return segs, t

def frame(segs, total, t):
    if t >= total:                                             # kapanış
        lt = t - total; last = segs[-1]; kk = min(1, (last['b'] - last['a'] + lt) / (last['b'] - last['a'] + END))
        if last['img'] == 'K12': im = kb('K12', kk, *(last.get('view') or (1.0, 1.08, 0.5, 0.5)))
        else:
            im = kb('K12', lt / END * 0.5)
            if lt < 0.45:
                old = kb(last['img'], 1.0, *(last.get('view') or (1.0, 1.08, 0.5, 0.5))); x = int(W * (1 - ease(lt / 0.45))); old.paste(im.crop((0, 0, W - x, H)), (x, 0)); im = old
        name_strip(im); circle(im, _last['im'] or still_crop(last['b']), tail=False, alpha=1 - ease(lt / 0.5))
        a = ease(lt * 2); bx = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        capbox(im, 'BU SESİ', 'DUYAN OLDU MU?', lt, y=1180, big=1.6)
        return im
    i = max(j for j, s in enumerate(segs) if s['t0'] <= t); s = segs[i]; lt = t - s['t0']; st = s['a'] + lt; dur = s['b'] - s['a']
    key = lambda x: (x['img'], x.get('view')); same = i > 0 and key(segs[i - 1]) == key(s)
    j0 = i
    while j0 > 0 and key(segs[j0 - 1]) == key(s): j0 -= 1
    j1 = i
    while j1 < len(segs) - 1 and key(segs[j1 + 1]) == key(s): j1 += 1
    span = segs[j1]['t0'] + segs[j1]['b'] - segs[j1]['a'] - segs[j0]['t0']; ki = (t - segs[j0]['t0']) / max(1, span)
    vw = s.get('view') or (1.0, 1.08, 0.5, 0.5); im = kb(s['img'], ki, *vw)
    if i > 0 and not same and lt < 0.45:                       # sayfa çevirme: yeni sayfa sağdan kayar
        p = segs[i - 1]; old = kb(p['img'], 1.0, *(p.get('view') or (1.0, 1.08, 0.5, 0.5))); e = ease(lt / 0.45); x = int(W * (1 - e))
        base = old.copy(); base.paste(im.crop((0, 0, W - x, H)), (x, 0))
        sh = Image.new('L', (60, H), 0); [sh.putpixel((c, 0), int(150 * (1 - c / 60))) for c in range(60)]
        if x > 0: base.paste((0, 0, 0), (max(0, x - 60), 0), sh.resize((60, H)).transpose(Image.FLIP_LEFT_RIGHT))
        im = base
    name_strip(im); circle(im, speaker(st))
    ph = [p for p in s['ph'] if p[0] <= st + 1e-6]
    if ph: bubble(im, ph[-1][1], ph[-1][2], 1.0 if s.get('hook') and lt < 0.5 else (st - ph[-1][0]))
    capbox(im, s['box'][0], s['box'][1], 1.0 if (s.get('hook') or s.get('cont') or (i > 0 and segs[i - 1]['box'] == s['box'])) else lt)
    return im

def render(segs, total, out):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{TMP}/v.mp4'], stdin=subprocess.PIPE)
    N = int((total + END) * FPS); first = None; pts = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]
    for fi in range(N):
        t = fi / FPS; im = frame(segs, total, t)
        if first is None: first = im
        for pt in pts:
            if int(pt * FPS) == fi: im.save(f'{TMP}/p_{pt}.jpg', quality=85)
        p.stdin.write(im.tobytes())
    for _ in range(9): p.stdin.write(first.tobytes())
    p.stdin.close(); p.wait(); T = N / FPS + 0.3
    def rd(args): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error'] + args + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
    n = int(T * SR); v = np.zeros((n, 2), np.float32); af = f'aresample={SR},highpass=f=70,loudnorm=I=-16:TP=-2'
    for s in segs:
        du = s['b'] - s['a']; x = rd(['-ss', f"{s['a']:.3f}", '-t', f'{du:.3f}', '-i', SRC, '-af', af + f',afade=t=in:d=0.03,afade=t=out:st={du - 0.06:.3f}:d=0.06'])
        i = int(s['t0'] * SR); L = min(len(x), n - i); v[i:i + L] = x[:L]
    m = rd(['-i', MUSIC]); m = np.tile(m, (n // len(m) + 1, 1))[:n] * 0.11
    e0 = int(total * SR); m[e0:] *= 3.4; fo = int(1.2 * SR); m[-fo:] *= np.linspace(1, 0, fo)[:, None]
    rng = np.random.default_rng(3); L = int(0.42 * SR); env = np.sin(np.linspace(0, np.pi, L)) ** 2
    rust = np.convolve(rng.normal(0, 1, L), np.ones(6) / 6, 'same') * env * 0.10
    for i, s in enumerate(segs):
        if i > 0 and (segs[i - 1]['img'], segs[i - 1].get('view')) != (s['img'], s.get('view')):
            j = int(s['t0'] * SR); LL = min(L, n - j); m[j:j + LL] += rust[:LL, None]
    if segs[-1]['img'] != 'K12':
        j = int(total * SR); LL = min(L, n - j); m[j:j + LL] += rust[:LL, None]
    tt = np.arange(int(0.7 * SR)) / SR; hit = (np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 5) * 0.6)[:, None]
    for at in (0.0, total):
        j = int(at * SR); LL = min(len(hit), n - j); m[j:j + LL] += hit[:LL]
    (v + m).astype(np.float32).tofile(f'{TMP}/mix.f32')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{TMP}/mix.f32',
                    '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5', '-ar', str(SR), f'{TMP}/mix.wav'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/v.mp4', '-i', f'{TMP}/mix.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', out], check=True)
    print(out)

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'kisa'
    sys.path.insert(0, K); clips = CLIPS_KISA if mode == 'kisa' else __import__('uzun_zaman').CLIPS
    segs, total = build(clips)
    if os.environ.get('ONLY'):
        for t in os.environ['ONLY'].split(','): frame(segs, total, float(t)).save(f'{TMP}/o_{t}.jpg', quality=85)
    else:
        render(segs, total, f'{K}/gergerlioglu_karikatur_{mode}.mp4')
