"""60 Baro Ne İstiyor? – TV haber kurgusu, 9:16 (lacivert / beyaz / kırmızı).
Kullanım: python3 baro60.py çıktı.mp4      PREVIEW=t1,t2 → kareler     AUDIO_ONLY=1 → yalnızca ses
Zamanlama: zaman.json (seslendirmeden çıkarılır), yoksa tahmini değerler.
"""
import sys, os, json, subprocess
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps

B = os.path.dirname(os.path.abspath(__file__))
SC = '/tmp/claude-0/s/176994638755/scratchpad'
FD = f'{SC}/kerem/fonts/'
OUTF = sys.argv[1] if len(sys.argv) > 1 else f'{B}/baro60.mp4'
W, H, FPS = 1080, 1920, 30

# --- zamanlama (seslendirme zamanı = video zamanı) ---
T = dict(hook=0.0, giris2=2.8, t1=9.8, kapi=12.6, t2=15.3, t3=19.8, t4=26.8, mesaj=32.8, soru=39.3, vo_end=43.5)
if os.path.exists(f'{B}/zaman.json'): T.update(json.load(open(f'{B}/zaman.json')))
DUR = round(T['vo_end'] + 4.0, 2); N = int(DUR * FPS)

NAVY = (9, 18, 38); NAVY2 = (18, 32, 62); RED = (206, 28, 40); WHITE = (246, 247, 250); GREY = (176, 186, 204)

@lru_cache(None)
def M(w, s):
    f = ImageFont.truetype(FD + 'Montserrat.ttf', s); f.set_variation_by_name(w); return f

def ease(x): x = max(0., min(1., x)); return 1 - (1 - x) ** 3
def ap(t, t0, d=0.5): return ease((t - t0) / d)
def win(t, t0, t1, fi=0.4, fo=0.3): return min(ap(t, t0, fi), 1 - ease((t - (t1 - fo)) / fo))

# ---------- arka plan görselleri ----------
def cover(p):
    im = Image.open(f'{B}/{p}').convert('RGB'); s = max(W / im.width, H / im.height) * 1.15
    return im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
IMG = {k: cover(f) for k, f in dict(liste='imza_listesi.png', foto='foto_tayfun_kahraman.jpg', kapi='g_kapi.png', dosya='g_dosyalar.png',
                                     koridor='g_koridor.png', kursu='g_kursu.png', terazi='g_terazi.png').items()}
def kb(k, z, cx=0.5, cy=0.5, dark=0.0, desat=0.15, blur=0):
    s = IMG[k]
    cw = int(W * (s.width / (W * 1.15)) / z); ch = int(cw * H / W)
    if ch > s.height: ch = s.height; cw = int(ch * W / H)
    x0 = int((s.width - cw) * cx); y0 = int((s.height - ch) * cy)
    im = s.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.BILINEAR)
    if blur: im = im.filter(ImageFilter.GaussianBlur(blur))
    if desat: im = Image.blend(im, ImageOps.grayscale(im).convert('RGB'), desat)
    if dark: im = Image.blend(im, Image.new('RGB', (W, H), NAVY), dark)
    return im

def grad():                       # alt panel için lacivert geçiş
    y = np.arange(H)[:, None].astype(np.float32)
    a = np.clip((y - 1080) / 380, 0, 1) ** 1.4 * 0.96 + np.clip((260 - y) / 260, 0, 1) * 0.55
    return Image.fromarray((np.repeat(np.clip(a, 0, 1), W, 1) * 255).astype(np.uint8))
GM = grad(); NAVYIM = Image.new('RGB', (W, H), NAVY)

# sahneler: (başlangıç anahtarı, görsel, z0, z1, cx, cy, karartma)
SCN = [('hook', 'liste', 1.00, 1.06, 0.5, 0.45, 0.80), ('giris2', 'liste', 1.06, 1.10, 0.5, 0.45, 0.86), ('t1', 'foto', 1.00, 1.06, 0.40, 0.25, 0.0), ('kapi', 'kapi', 1.00, 1.07, 0.5, 0.5, 0.05),
       ('t2', 'dosya', 1.00, 1.07, 0.5, 0.55, 0.05), ('t3', 'koridor', 1.00, 1.08, 0.5, 0.5, 0.05), ('t4', 'kursu', 1.00, 1.07, 0.55, 0.45, 0.05),
       ('mesaj', 'terazi', 1.00, 1.08, 0.5, 0.45, 0.05), ('soru', 'liste', 1.03, 1.00, 0.5, 0.45, 0.84)]
STARTS = [T[s[0]] for s in SCN]; ENDS = STARTS[1:] + [DUR]

def bg_at(i, t):
    _, k, z0, z1, cx, cy, dk = SCN[i]; p = (t - STARTS[i]) / (ENDS[i] - STARTS[i])
    return kb(k, z0 + (z1 - z0) * p, cx, cy, dk, blur=7 if k == 'liste' else 0)

def background(t):
    i = max(j for j, s in enumerate(STARTS) if s <= t)
    im = bg_at(i, t)
    if i > 0 and t - STARTS[i] < 0.35:              # hızlı itme geçişi + kırmızı şerit
        k = ap(t, STARTS[i], 0.35); prev = bg_at(i - 1, t); x = int(W * k)
        comp = Image.new('RGB', (W, H)); comp.paste(prev, (-x, 0)); comp.paste(im, (W - x, 0)); im = comp
        ImageDraw.Draw(im).rectangle([W - x - 10, 0, W - x + 10, H], fill=RED)
    return Image.composite(NAVYIM, im, GM), i

# ---------- tipografi ----------
def txt(fr, xy, s, f, col, a=1.0, anchor='la', dx=0, sh=True):
    if a <= 0: return
    L = Image.new('RGBA', fr.size, (0, 0, 0, 0)); d = ImageDraw.Draw(L); x, y = xy[0] + (1 - a) * dx, xy[1]
    if sh: d.text((x + 3, y + 4), s, font=f, fill=(0, 0, 0, int(150 * a)), anchor=anchor)
    d.text((x, y), s, font=f, fill=col + (int(255 * a),), anchor=anchor); fr.alpha_composite(L)

def wrap(s, f, maxw):
    d = ImageDraw.Draw(Image.new('L', (1, 1))); out, cur = [], ''
    for w_ in s.split():
        c = (cur + ' ' + w_).strip()
        if d.textlength(c, font=f) <= maxw: cur = c
        else: out.append(cur); cur = w_
    return out + [cur]
TL = lambda s, f: ImageDraw.Draw(Image.new('L', (1, 1))).textlength(s, font=f)

def box(fr, xy, col, a=1.0):
    L = Image.new('RGBA', fr.size, (0, 0, 0, 0)); ImageDraw.Draw(L).rectangle(xy, fill=col + (int(255 * a),)); fr.alpha_composite(L)

def band(fr):                      # isim bandı – baştan sona
    f1 = M('ExtraBold', 30); w1 = TL('ORTAK AÇIKLAMA', f1)
    box(fr, [56, 70, 56 + w1 + 36, 124], RED); txt(fr, (74, 97), 'ORTAK AÇIKLAMA', f1, WHITE, anchor='lm', sh=False)
    f2 = M('ExtraBold', 30); x2 = 56 + w1 + 36; w2 = TL('60 BARO', f2)
    box(fr, [x2, 70, x2 + w2 + 36, 124], WHITE); txt(fr, (x2 + 18, 97), '60 BARO', f2, NAVY, anchor='lm', sh=False)
    txt(fr, (58, 148), 'Kaynak: İzmir Barosu · 21 Aralık 2026', M('SemiBold', 26), GREY)

TICK = '60 BARODAN ORTAK AÇIKLAMA   •   TAYFUN KAHRAMAN HAKKINDAKİ HAK İHLALİ KARARLARI   •   DÖRT SOMUT TALEP   •   KAYNAK: İZMİR BAROSU, 21 ARALIK 2026   •   '
def ticker(fr, t):
    y0, y1 = 1806, 1866; box(fr, [0, y0, W, y1], WHITE)
    f = M('Bold', 28); tw = TL(TICK, f); x = 230 - (t * 150) % tw
    L = Image.new('RGBA', (W, y1 - y0), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    while x < W: d.text((x, (y1 - y0) / 2), TICK, font=f, fill=NAVY + (255,), anchor='lm'); x += tw
    fr.alpha_composite(L, (0, y0))
    box(fr, [0, y0, 210, y1], RED); txt(fr, (105, (y0 + y1) / 2), 'BAROLAR', M('ExtraBold', 28), WHITE, anchor='mm', sh=False)
    box(fr, [0, y1, W, y1 + 8], RED)

def headline(fr, t, t0, t1, lines, x=60, y=1440, size=68, col_last=RED):
    a = win(t, t0, t1, 0.35, 0.25)
    if a <= 0: return y
    for k, (s, c) in enumerate(lines):
        txt(fr, (x, y + k * (size + 10)), s, M('ExtraBold', size), c, ap(t, t0 + 0.08 * k, 0.35) * a, dx=-60)
    yy = y + len(lines) * (size + 10) + 6
    box(fr, [x, yy, x + int(360 * ap(t, t0 + 0.15, 0.4)), yy + 7], RED, a)
    return yy + 26

def body(fr, t, t0, t1, s, y, x=60, size=36, maxw=None):
    a = win(t, t0, t1, 0.35, 0.25)
    if a <= 0: return
    f = M('Medium', size)
    for k, ln in enumerate(wrap(s, f, maxw or (W - x - 60))): txt(fr, (x, y + k * (size + 14)), ln, f, WHITE, a, dx=-30)

def number(fr, t, t0, t1, n):
    a = win(t, t0, t1, 0.25, 0.25)
    if a <= 0: return
    s = 1.0 + 0.35 * (1 - ap(t, t0, 0.3)); sz = int(190 * s)
    L = Image.new('RGBA', (sz, sz), RED + (int(255 * a),)); d = ImageDraw.Draw(L)
    d.text((sz / 2, sz / 2 + 6), n, font=M('Black', int(150 * s)), fill=WHITE + (int(255 * a),), anchor='mm')
    fr.alpha_composite(L, (int(60 + 95 - sz / 2), int(1250 + 95 - sz / 2)))

TALEP = [('t1', 'kapi', '1', ['DERHAL SERBEST', 'BIRAKILSINLAR'], 'Hak ihlali kararlarına rağmen cezaevinde tutulanlar derhal serbest bırakılsın.'),
         ('t2', 't3', '2', ['YENİDEN', 'YARGILAMA'], 'Yeniden yargılamalar başlatılsın, infazlar durdurulsun.'),
         ('t3', 't4', '3', ['ADLİ VE DİSİPLİN', 'SORUŞTURMASI'], 'Mahkeme kararlarını uygulamayan yargı mensupları hakkında adli ve disiplin soruşturması açılsın.'),
         ('t4', 'mesaj', '4', ['GÖREVDEN', 'UZAKLAŞTIRMA'], 'Soruşturmalar tamamlanıncaya kadar sorumlular tedbiren görevden uzaklaştırılsın.')]

LST = Image.open(f'{B}/imza_listesi.png').convert('RGB')
CW = 740; CARD = LST.resize((CW, int(LST.height * CW / LST.width)), Image.LANCZOS)
def card(fr, t):
    a = win(t, T['giris2'], T['t1'] - 0.05, 0.4, 0.3); s = 0.94 + 0.06 * ap(t, T['giris2'], 0.5)
    c = CARD.resize((int(CARD.width * s), int(CARD.height * s)), Image.BILINEAR)
    x, y = int((W - c.width) / 2), int(215 + (CARD.height - c.height) / 2)
    sh = Image.new('RGBA', fr.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rectangle([x + 10, y + 16, x + c.width + 10, y + c.height + 16], fill=(0, 0, 0, int(170 * a)))
    fr.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)))
    m = Image.new('L', c.size, int(255 * a)); fr.paste(c, (x, y), m)
    ImageDraw.Draw(fr).rectangle([x - 4, y - 4, x + c.width + 4, y + c.height + 4], outline=RED + (int(255 * a),), width=4)

def frame(t):
    im, i = background(t); fr = im.convert('RGBA')
    # 1 – hook
    a = win(t, -1, T['giris2'] - 0.1, 0.01, 0.3)
    if a > 0:
        s = 1.0 + 0.06 * (1 - ap(t, 0, 0.6))
        for k, (ln, c) in enumerate([('60 BARODAN', WHITE), ('YARGIYA', WHITE), ('ORTAK ÇAĞRI!', RED)]):
            txt(fr, (W / 2, 760 + k * 140), ln, M('Black', int(112 * s)), c, a, anchor='mm')
    if T['giris2'] <= t < T['t1']:
        card(fr, t)
        y = 1572
        body(fr, t, T['giris2'] + 0.2, T['t1'] - 0.05, 'Tayfun Kahraman hakkında verilen hak ihlali kararlarının uygulanmamasına tepki gösteren barolar, dört somut talepte bulundu.', y)
    # 2–5 – talepler
    for t0k, t1k, n, hl, bd in TALEP:
        t0, t1 = T[t0k], T[t1k] if t1k != 'kapi' else T['t2']
        number(fr, t, t0, t1 - 0.05, n)
        y = headline(fr, t, t0 + 0.1, t1 - 0.05, [(hl[0], WHITE), (hl[1], RED)], y=1480, size=66)
        body(fr, t, t0 + 0.3, t1 - 0.05, bd, y)
    a = win(t, T['t1'] + 0.2, T['kapi'] - 0.05, 0.3, 0.25)     # isim altyazısı (yüzün altında)
    if a > 0:
        f = M('ExtraBold', 40); w = TL('TAYFUN KAHRAMAN', f)
        box(fr, [300, 1290, 300 + w + 44, 1356], WHITE, a); box(fr, [300, 1290, 310, 1356], RED, a)
        txt(fr, (330, 1323), 'TAYFUN KAHRAMAN', f, NAVY, a, anchor='lm', sh=False)
    # 6 – mesaj
    if T['mesaj'] <= t < T['soru']:
        a = win(t, T['mesaj'], T['soru'] - 0.05, 0.35, 0.25)
        f0 = M('ExtraBold', 30); w0 = TL('60 BARONUN MESAJI', f0)
        box(fr, [60, 1330, 60 + w0 + 36, 1382], RED, a); txt(fr, (78, 1356), '60 BARONUN MESAJI', f0, WHITE, a, anchor='lm', sh=False)
        f = M('Bold', 54)
        for k, ln in enumerate(wrap('“Mahkeme kararlarına uymak bir tercih değil, anayasal bir zorunluluktur.”', f, 960)):
            txt(fr, (60, 1420 + k * 70), ln, f, WHITE if k < 2 else RED, ap(t, T['mesaj'] + 0.6 + 0.5 * k, 0.4) * a, dx=-40)
    # final soru
    if t >= T['soru']:
        L = [('MAHKEME KARARLARI', WHITE), ('UYGULANMIYORSA', WHITE), ('HUKUK DEVLETİ', RED), ('NASIL İŞLEYECEK?', RED)]
        for k, (ln, c) in enumerate(L):
            txt(fr, (W / 2, 700 + k * 118), ln, M('Black', 84), c, ap(t, T['soru'] + 0.2 + 0.6 * k, 0.35), anchor='mm', dx=0)
    band(fr); ticker(fr, t)
    out = fr.convert('RGB')
    a = min(1.0, (DUR - t) / 0.6)
    if a < 1: out = Image.blend(Image.new('RGB', (W, H), NAVY), out, max(a, 0))
    return out

if __name__ == '__main__':
    if os.environ.get('PREVIEW'):
        for t in map(float, os.environ['PREVIEW'].split(',')): frame(t).save(f'{SC}/b60_{t:05.1f}.jpg', quality=85)
        sys.exit()
    vid = f'{SC}/b60v.mp4'
    if not os.environ.get('AUDIO_ONLY'):
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                              '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', vid], stdin=subprocess.PIPE)
        for i in range(N): p.stdin.write(frame(i / FPS).tobytes())
        p.stdin.close(); p.wait()
    # ses: seslendirme önde, fon müziği altta (konuşmada kısılır), geçişlerde whoosh, talep rakamlarında alçak boom
    ins = ['-i', f'{B}/vo.mp3', '-i', f'{B}/fon_muzigi.wav']; fc = []; lab = '[v][m]'; j = 2
    for k in ('t1', 'kapi', 't2', 't3', 't4', 'mesaj', 'soru'):
        ins += ['-i', f'{SC}/en/whoosh.wav']; fc.append(f'[{j}:a]aresample=48000,lowpass=f=3000,volume=0.12,adelay={int(max(0, T[k] - 0.2) * 1000)}:all=1[e{j}]'); lab += f'[e{j}]'; j += 1
    for k in ('hook', 't1', 't2', 't3', 't4', 'soru'):
        ins += ['-i', f'{SC}/yk/boom.wav']; fc.append(f'[{j}:a]aresample=48000,lowpass=f=900,volume=0.22,adelay={int(T[k] * 1000)}:all=1[e{j}]'); lab += f'[e{j}]'; j += 1
    af = ';'.join([f'[0:a]aresample=48000,highpass=f=80,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-16,apad=whole_dur={DUR},asplit=2[v][sc]',
                   f'[1:a]aresample=48000,atrim=end={DUR},volume=-14dB,afade=t=out:st={DUR - 2.5}:d=2.5[m0]',
                   '[m0][sc]sidechaincompress=threshold=0.03:ratio=8:attack=15:release=300[m]'] + fc +
                  [f'{lab}amix=inputs={j}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]'])
    wav = f'{SC}/b60mix.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y'] + ins + ['-filter_complex', af, '-map', '[a]', '-t', str(DUR), wav], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', str(DUR), '-movflags', '+faststart', OUTF], check=True)
    print('ok', OUTF, DUR)
