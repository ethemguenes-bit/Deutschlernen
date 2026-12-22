"""Motivasyon videosu – 'Tek başına taşımak zorunda değilsin'. 9:16, sinematik, kelime kelime yazı.
Kullanım: python3 motivasyon.py çıktı.mp4     PREVIEW=t1,t2 → kareler
"""
import sys, os, subprocess
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

B = os.path.dirname(os.path.abspath(__file__))
SC = '/tmp/claude-0/s/176994638755/scratchpad'
FD = f'{SC}/kerem/fonts/'
OUTF = sys.argv[1] if len(sys.argv) > 1 else f'{B}/motivasyon.mp4'
W, H, FPS = 1080, 1920, 30
DUR = 24.5; N = int(DUR * FPS)
WHITE = (248, 246, 240); AMBER = (242, 192, 112)

@lru_cache(None)
def PF(w, s, it=False):
    f = ImageFont.truetype(FD + ('PlayfairI.ttf' if it else 'Playfair.ttf'), s); f.set_variation_by_name(w); return f

def ease(x): x = max(0., min(1., x)); return 1 - (1 - x) ** 3
def ap(t, t0, d=0.5): return ease((t - t0) / d)

# ---------- görseller ----------
def cover(p):
    im = Image.open(f'{B}/{p}').convert('RGB'); s = max(W / im.width, H / im.height) * 1.12
    return im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
SCN = [(0.0, cover('g1_yagmur_sokak.png'), 1.00, 1.08, 0.5, 0.45, True),
       (5.6, cover('g2_eller.png'), 1.04, 1.00, 0.5, 0.5, False),
       (9.7, cover('g4_pencere.png'), 1.00, 1.07, 0.55, 0.4, True),
       (13.9, cover('g3_omuz.png'), 1.00, 1.07, 0.5, 0.4, False),
       (18.4, cover('g5_bank_gundogumu.png'), 1.08, 1.00, 0.5, 0.55, False)]
ENDS = [s[0] for s in SCN[1:]] + [DUR]

def kb(i, t):
    t0, s, z0, z1, cx, cy, _ = SCN[i]; p = min(1, max(0, (t - t0) / (ENDS[i] - t0 + 0.6))); z = z0 + (z1 - z0) * p
    cw = int(s.width / 1.12 / z)
    ch = int(cw * H / W)
    if ch > s.height: ch = s.height; cw = int(ch * W / H)
    x0 = int((s.width - cw) * cx); y0 = int((s.height - ch) * cy)
    return s.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.BILINEAR)

def grade():
    y = np.arange(H)[:, None].astype(np.float32)
    a = np.clip((y - 1000) / 700, 0, 1) ** 1.3 * 0.78 + np.clip((300 - y) / 300, 0, 1) * 0.25
    return Image.fromarray((np.repeat(np.clip(a, 0, 1), W, 1) * 255).astype(np.uint8))
GM = grade(); BLK = Image.new('RGB', (W, H), (4, 5, 8))
VIG = Image.new('L', (W, H), 0); ImageDraw.Draw(VIG).ellipse([-300, -200, W + 300, H + 200], fill=255); VIG = VIG.filter(ImageFilter.GaussianBlur(220))

RNG = np.random.default_rng(5)
DROPS = np.stack([RNG.uniform(0, W, 240), RNG.uniform(0, H, 240), RNG.uniform(38, 80, 240), RNG.uniform(1800, 2600, 240), RNG.uniform(40, 95, 240)], 1)
def rain(fr, t, a):
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    for x, y, ln, sp, al in DROPS:
        yy = (y + t * sp) % (H + 100) - 50; xx = (x - t * sp * 0.08) % W
        d.line([(xx, yy), (xx - ln * 0.08, yy + ln)], fill=(220, 228, 240, int(al * a)), width=2)
    fr.alpha_composite(L)

def scene_img(t):
    i = max(k for k, s in enumerate(SCN) if s[0] <= t); im = kb(i, t)
    if i > 0 and t - SCN[i][0] < 0.7: im = Image.blend(kb(i - 1, t), im, ap(t, SCN[i][0], 0.7))
    im = Image.composite(im, Image.blend(im, BLK, 0.55), VIG)
    im = Image.composite(BLK, im, GM)
    return im, i

# ---------- yazı ----------
SEG = [(0.0, 1.75, 'Herkes seni güçlü sanıyor.', {'güçlü'}),
       (1.9, 5.6, 'Çünkü ne yaşarsan yaşa, ayağa kalkmayı başarıyorsun.', {'ayağa', 'kalkmayı'}),
       (5.75, 9.7, 'Ama kimse o gücün sana neye mal olduğunu bilmiyor.', {'neye', 'mal', 'olduğunu'}),
       (9.85, 10.6, 'Unutma!', {'Unutma!'}),
       (10.65, 13.9, 'Güçlü olmak, hiç yorulmamak demek değildir.', {'yorulmamak'}),
       (14.0, 18.4, 'Bazen durmak, dinlenmek ve yardım istemek de güç ister.', {'yardım', 'istemek'}),
       (18.5, DUR + 1, 'Her yükü tek başına taşımak zorunda değilsin.', {'tek', 'başına'})]
VO_END = [1.55, 5.4, 9.25, 10.35, 13.5, 17.9, 20.9]

def layout(s, hl, size):
    f, fi = PF('SemiBold', size), PF('SemiBold Italic', size, True)
    d = ImageDraw.Draw(Image.new('L', (1, 1))); sp = d.textlength(' ', font=f)
    words = [(w_, fi if w_.strip('.,!') in {h.strip('.,!') for h in hl} else f, w_.strip('.,!') in {h.strip('.,!') for h in hl}) for w_ in s.split()]
    lines, cur, cw = [], [], 0
    for w_, ff, h in words:
        ww = d.textlength(w_, font=ff)
        if cur and cw + sp + ww > 900: lines.append((cur, cw)); cur, cw = [], 0
        cur.append((w_, ff, h, ww)); cw += (sp if cw else 0) + ww
    lines.append((cur, cw)); return lines, sp

def caption(fr, t):
    for k, (t0, t1, s, hl) in enumerate(SEG):
        if not (t0 <= t < t1 + 0.4): continue
        out = 1 - ap(t, t1 - 0.05, 0.35) if k < len(SEG) - 1 else 1.0
        size = 150 if s == 'Unutma!' else (74 if k == len(SEG) - 1 else 78)
        lines, sp = layout(s, hl, size); nw = sum(len(l[0]) for l in lines)
        span = max(0.4, (VO_END[k] - t0) * 0.92); lh = int(size * 1.32)
        yc = 1730 if k == len(SEG) - 1 else 1430
        y0 = yc - (len(lines) - 1) * lh / 2; idx = 0
        L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
        for li, (ws, wsum) in enumerate(lines):
            x = W / 2 - wsum / 2
            for w_, ff, h, ww in ws:
                tw = t0 + span * idx / max(1, nw); a = ap(t, tw, 0.35) * out; idx += 1
                if a > 0:
                    y = y0 + li * lh + (1 - a) * 18
                    d.text((x + 2, y + 4), w_, font=ff, fill=(0, 0, 0, int(170 * a)), anchor='lm')
                    d.text((x, y), w_, font=ff, fill=(AMBER if h else WHITE) + (int(255 * a),), anchor='lm')
                x += ww + sp
        fr.alpha_composite(L)

def frame(t):
    im, i = scene_img(t); fr = im.convert('RGBA')
    if SCN[i][6] or (i > 0 and SCN[i - 1][6] and t - SCN[i][0] < 0.7):
        a = 1.0 if SCN[i][6] else 1 - ap(t, SCN[i][0], 0.7)
        if SCN[i][6] and i > 0 and not SCN[i - 1][6]: a = ap(t, SCN[i][0], 0.7)
        rain(fr, t, a * 0.8)
    caption(fr, t)
    out = fr.convert('RGB')
    a = min(1.0, (DUR - t) / 0.9)
    if a < 1: out = Image.blend(Image.new('RGB', (W, H)), out, max(a, 0))
    return out

if __name__ == '__main__':
    if os.environ.get('PREVIEW'):
        for t in map(float, os.environ['PREVIEW'].split(',')): frame(t).save(f'{SC}/mot_{t:05.1f}.jpg', quality=85)
        sys.exit()
    vid = f'{SC}/motv.mp4'
    if not os.environ.get('AUDIO_ONLY'):
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                              '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', vid], stdin=subprocess.PIPE)
        for i in range(N): p.stdin.write(frame(i / FPS).tobytes())
        p.stdin.close(); p.wait()
    af = (f'[0:a]aresample=48000,highpass=f=70,acompressor=threshold=-20dB:ratio=2.5,loudnorm=I=-16,apad=whole_dur={DUR},asplit=2[v][sc];'
          f'[1:a]aresample=48000,atrim=end={DUR},volume=-10dB,afade=t=in:d=0.8,afade=t=out:st={DUR - 3}:d=3[m0];'
          f'[m0][sc]sidechaincompress=threshold=0.04:ratio=5:attack=20:release=350[m];'
          f'[m][v]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]')
    wav = f'{SC}/motmix.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{B}/vo.mp3', '-i', f'{B}/fon_muzigi.wav', '-filter_complex', af, '-map', '[a]', '-t', str(DUR), wav], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', str(DUR), '-movflags', '+faststart', OUTF], check=True)
    print('ok', OUTF)
