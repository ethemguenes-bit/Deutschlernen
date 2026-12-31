"""OHAL-KHK konuşması – güçlü hook ve yeni ilk kare (9:16). Kaynak: TikTok @muazturkyilmaz paylaşımı (TBMM Genel Kurulu)."""
import os, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

D = os.path.dirname(os.path.abspath(__file__)); SRC = f'{D}/kaynak.mp4'; OUT = f'{D}/ohal_khk_kursuden.mp4'
MUSIC = f'{D}/../gonderi_khk_sivil_olum/fon_muzigi.wav'
TMP = '/tmp/claude-0/s/176994638755/scratchpad/okh'; os.makedirs(TMP, exist_ok=True)
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
W, H, FPS, SR = 1080, 1920, 30, 48000
RED = (214, 34, 44); GOLD = (226, 180, 96)
NAME = os.environ.get('NAME', '')            # konuşmacının adı kullanıcıdan gelecek
ROLE = os.environ.get('ROLE', 'TBMM Genel Kurulu · OHAL-KHK dönemi üzerine konuşma')

_fc = {}
def F(n, s, v=None):
    k = (n, s, v)
    if k not in _fc:
        f = ImageFont.truetype(FD + n, s)
        if v: f.set_variation_by_name(v)
        _fc[k] = f
    return _fc[k]
AN = lambda s: F('Anton-Regular.ttf', s); MS = lambda w, s: F('Montserrat.ttf', s, w); CO = lambda s: F('CourierPrime-Bold.ttf', s)
PF = lambda s: F('PlayfairI.ttf', s)

SDUR = 129.4
VF = 'crop=828:472:0:54,scale=1080:616:flags=lanczos'
def load(ss, t):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', SRC, '-t', str(t), '-vf', VF, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    n = len(raw) // (1080 * 616 * 3); return np.frombuffer(raw, np.uint8)[:n * 1080 * 616 * 3].reshape(n, 616, 1080, 3)
class Seq:                                  # ana videoyu sırayla okur (bellek dostu)
    def __init__(self): self.p = None; self.i = -1; self.cur = None
    def get(self, t):
        want = max(0, int(t * 30))
        if self.p is None or want < self.i or want - self.i > 45:
            if self.p: self.p.kill()
            self.p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(want / 30), '-i', SRC, '-vf', VF, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
            self.i = want - 1
        while self.i < want:
            b = self.p.stdout.read(1080 * 616 * 3)
            if len(b) < 1080 * 616 * 3: break
            self.cur = b; self.i += 1
        return Image.frombytes('RGB', (1080, 616), self.cur)
SEQ = Seq(); _CACHE = {}
def src(t):
    if 113.0 <= t < 118.5:
        if 'hk' not in _CACHE: _CACHE['hk'] = load(113.0, 5.5)
        A = _CACHE['hk']; return Image.fromarray(A[min(len(A) - 1, int((t - 113.0) * 30))])
    return SEQ.get(t)

def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3
def ctext(d, txt, y, f, c, x=W // 2): d.text((x, y), txt, font=f, fill=c, anchor='ma')
def fade(c, a): return tuple(int(v * a) for v in c)

BG = Image.new('RGB', (W, H), (12, 11, 12))
def band(im):
    d = ImageDraw.Draw(im); d.rectangle([0, 0, W, 170], fill=(8, 8, 8)); d.rectangle([0, 170, W, 176], fill=RED)
    if NAME:
        d.text((44, 26), NAME.upper(), font=AN(66), fill='white'); d.text((46, 116), ROLE, font=MS('SemiBold', 29), fill=(220, 220, 220))
    else:
        d.text((44, 40), 'TBMM KÜRSÜSÜNDEN', font=AN(66), fill='white'); d.text((46, 128), ROLE, font=MS('SemiBold', 27), fill=(220, 220, 220))

VY = 330
def video(im, t, zoom=1.0):
    fr = src(t)
    if zoom != 1.0:
        cw, ch = int(1080 / zoom), int(616 / zoom); x0 = int((1080 - cw) * 0.3); fr = fr.crop((x0, 0, x0 + cw, ch)).resize((1080, 616), Image.LANCZOS)
    im.paste(fr, (0, VY))

# konuşmacının söyledikleri – bölüm başlıkları (kaynak saniyesi)
TOP = [(0.0, 'HAMİLE KADINLAR', 'CEZAEVİNDE DOĞUM YAPTI'), (9.5, 'ERLER, ASKERÎ ÖĞRENCİLER', 'MÜEBBET HAPİS'), (20.0, 'GENÇLER', 'GÜVENLİK SORUŞTURMALARI'),
       (27.0, 'YARGI', '"YÜRÜTMENİN KULU KÖLESİ"'), (40.5, 'ÇIPLAK ARAMA', ''), (45.5, 'YÜZ BİNLERCE KİŞİ', 'İŞİNDEN ATILDI'),
       (58.5, "EN AZ 140 KHK'LI", 'İNTİHAR ETTİ'), (72.0, 'İNSANLAR KAÇIRILDI', '"NE DİRİLERİ VAR, NE ÖLÜLERİ"'),
       (98.5, 'EMNİYETTE İŞKENCE', 'BARO RAPORLARINDA'), (110.0, 'ÇOCUĞUNA PANTOLON ALAMADI', 'İNTİHAR ETTİ'), (118.5, 'COVID ÖLÜMLERİ', '"ÖRTBAS EDİLDİ"')]

def main_frame(st, ov=None):
    im = BG.copy(); band(im); d = ImageDraw.Draw(im)
    if ov: i, TT, t0, a1, a2 = ov
    else: i = max(j for j, x in enumerate(TOP) if x[0] <= st + 1e-6); TT = TOP; t0, a1, a2 = TOP[i]
    k = ease((st - t0) * 3)
    d.text((44, 220), 'KÜRSÜDEN SÖYLEDİKLERİ', font=CO(30), fill=(160, 150, 140))
    d.text((W - 44, 220), f'{i + 1:02d} / {len(TT):02d}', font=CO(30), fill=GOLD, anchor='ra')
    for j in range(len(TT)):
        x0 = 44 + j * ((W - 88) // len(TT)); d.rectangle([x0, 268, x0 + (W - 88) // len(TT) - 8, 274], fill=RED if j <= i else (60, 60, 60))
    ctext(d, a1, 1030, AN(118 if len(a1) < 18 else 92), fade((255, 255, 255), k))
    if a2: ctext(d, a2, 1180, AN(104 if len(a2) < 20 else 76), fade(RED, k))
    video(im, st, 1.0 + 0.03 * min(1, (st - t0) / 10))
    d.rectangle([0, VY + 616, W, VY + 620], fill=(40, 40, 40))
    ctext(d, 'Kaynak: TikTok @muazturkyilmaz', VY + 636, MS('Medium', 24), (130, 130, 130))
    return im

HK0, HK1 = 113.6, 117.7          # "mazlumlar intihar etti, çocuğuna pantolon alamadığı için intihar etti"
HOOK = HK1 - HK0
def hook_frame(lt):
    im = BG.copy(); band(im); d = ImageDraw.Draw(im)
    video(im, HK0 + lt, 1.04)
    ctext(d, 'TBMM KÜRSÜSÜNDEN:', 230, MS('ExtraBold', 44), GOLD)
    lines = [('"ÇOCUĞUNA', 'white'), ('PANTOLON', 'white'), ('ALAMADIĞI İÇİN', 'white'), ('İNTİHAR ETTİ."', RED)]
    y = 1010
    for n, (ln, c) in enumerate(lines):
        a = ease((lt - n * 0.12) * 5) if lt > 0.05 else 1.0
        ctext(d, ln, y, AN(130), fade((255, 255, 255) if c == 'white' else c, a)); y += 150
    return im

END = 4.5
def end_frame(lt):
    im = BG.copy(); band(im); d = ImageDraw.Draw(im); a = lambda t: ease((lt - t) * 2.5)
    fr = ImageEnhance.Brightness(src(125.0).filter(ImageFilter.GaussianBlur(6))).enhance(0.35); im.paste(fr, (0, VY))
    ctext(d, '"Binlerce defa', 1000, PF(84), fade((235, 235, 235), a(0))); ctext(d, 'burada size anlattım."', 1100, PF(84), fade((235, 235, 235), a(0)))
    if lt > 1.2:
        ctext(d, 'BU SESİ', 1290, AN(130), fade((255, 255, 255), a(1.2))); ctext(d, 'DUYAN OLDU MU?', 1430, AN(130), fade(RED, a(1.2)))
    return im

SEGS = [('hook', HOOK), ('main', SDUR), ('end', END)]; XF = 0.2
def frame_at(t):
    if t < HOOK: return hook_frame(t)
    if t < HOOK + SDUR: return main_frame(t - HOOK)
    return end_frame(t - HOOK - SDUR)

def render():
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{TMP}/v.mp4'], stdin=subprocess.PIPE)
    total = HOOK + SDUR + END; N = int(total * FPS); pts = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]; first = None
    for fi in range(N):
        t = fi / FPS; im = frame_at(t)
        for b in (HOOK, HOOK + SDUR):
            if b <= t < b + XF: im = Image.blend(frame_at(b - 1 / FPS), im, (t - b) / XF)
        if first is None: first = im
        for pt in pts:
            if int(pt * FPS) == fi: im.save(f'{TMP}/p_{pt}.jpg', quality=85)
        p.stdin.write(im.tobytes())
    for _ in range(int(0.3 * FPS)): p.stdin.write(first.tobytes())
    p.stdin.close(); p.wait(); return N / FPS + 0.3

def audio(Tt):
    def rd(args): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error'] + args + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
    n = int(Tt * SR); voice = np.zeros((n, 2), np.float32); af = f'aresample={SR},highpass=f=70,loudnorm=I=-16:TP=-2'
    hk = rd(['-ss', str(HK0), '-t', str(HOOK), '-i', SRC, '-af', af + f',afade=t=in:d=0.04,afade=t=out:st={HOOK - 0.12}:d=0.12']); voice[:len(hk)] = hk[:n]
    mn = rd(['-ss', '0', '-t', str(SDUR), '-i', SRC, '-af', af + f',afade=t=out:st={SDUR - 0.3}:d=0.3']); i = int(HOOK * SR); voice[i:i + len(mn)] = mn[:n - i]
    m = rd(['-i', MUSIC]); m = np.tile(m, (n // len(m) + 1, 1))[:n] * 0.10           # kaynakta müzik var: çok alçak
    e0 = int((HOOK + SDUR) * SR); m[e0:] *= 2.6; fo = int(1.2 * SR); m[-fo:] *= np.linspace(1, 0, fo)[:, None]
    tt = np.arange(int(0.7 * SR)) / SR; hit = (np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 5) * 0.6)[:, None]
    for at in (0.0, HOOK, HOOK + SDUR):
        j = int(at * SR); L = min(len(hit), n - j); m[j:j + L] += hit[:L]
    (voice + m).astype(np.float32).tofile(f'{TMP}/mix.f32')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{TMP}/mix.f32',
                    '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5', '-ar', str(SR), f'{TMP}/mix.wav'], check=True)

if __name__ == '__main__':
    if os.environ.get('ONLY'):
        for t in os.environ['ONLY'].split(','): frame_at(float(t)).save(f'{TMP}/o_{t}.jpg', quality=85)
    else:
        Tt = render(); audio(Tt)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/v.mp4', '-i', f'{TMP}/mix.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', OUT], check=True)
        print(OUT)
