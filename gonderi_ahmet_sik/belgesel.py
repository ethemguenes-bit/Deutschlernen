"""Ahmet Şık – 'Bu suç olamaz ki' kısa belgesel (9:16). Kaynak: Mikrofon Amerika röportajı, Washington 27.09.2016."""
import os, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

D = os.path.dirname(os.path.abspath(__file__)); SRC = f'{D}/kaynak.mp4'; OUT = f'{D}/ahmet_sik_bu_suc_olamaz.mp4'
MUSIC = f'{D}/../gonderi_feti_yildiz/fon_muzigi.wav'
TMP = '/tmp/claude-0/s/176994638755/scratchpad/ask'; os.makedirs(TMP, exist_ok=True)
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
W, H, FPS, SR = 1080, 1920, 30, 48000
RED = (206, 32, 41); PAPER = (236, 226, 204); INK = (34, 28, 24); GOLD = (214, 170, 92)

_fc = {}
def F(n, s, v=None):
    k = (n, s, v)
    if k not in _fc:
        f = ImageFont.truetype(FD + n, s)
        if v: f.set_variation_by_name(v)
        _fc[k] = f
    return _fc[k]
AN = lambda s: F('Anton-Regular.ttf', s); MS = lambda w, s: F('Montserrat.ttf', s, w)
CO = lambda s: F('CourierPrime-Bold.ttf', s); PF = lambda s: F('PlayfairI.ttf', s)

# ---------- kaynak kareleri ----------
CUT = 29.27
def _ld(ss, t, vf):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', SRC, '-t', str(t), '-vf', vf, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                         capture_output=True).stdout
    n = len(raw) // (760 * 536 * 3); return np.frombuffer(raw, np.uint8)[:n * 760 * 536 * 3].reshape(n, 536, 760, 3)
FA = _ld(0, CUT, 'crop=760:536:380:0'); FB = _ld(CUT, 36.5 - CUT, 'crop=500:353:722:45,scale=760:536:flags=lanczos')
def src(t):
    if t < CUT: return Image.fromarray(FA[min(len(FA) - 1, max(0, int(t * 30)))])
    return Image.fromarray(FB[min(len(FB) - 1, max(0, int((t - CUT) * 30)))])

# ---------- doku ----------
rng = np.random.default_rng(7)
def make_bg():
    n = rng.normal(0, 1, (H // 4, W // 4)); im = Image.fromarray(np.uint8(np.clip(128 + n * 30, 0, 255))).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))
    a = np.asarray(im, np.float32) / 255
    base = np.array([18, 16, 15], np.float32); out = base + (a[..., None] - 0.5) * 14
    yy, xx = np.mgrid[0:H, 0:W]; vig = 1 - 0.55 * (((xx - W / 2) / W) ** 2 + ((yy - H / 2) / H) ** 2) * 2.2
    return Image.fromarray(np.uint8(np.clip(out * vig[..., None], 0, 255)))
BG = make_bg()
def make_paper(w, h):
    n = rng.normal(0, 1, (h // 3, w // 3)); im = Image.fromarray(np.uint8(np.clip(128 + n * 40, 0, 255))).resize((w, h), Image.BICUBIC)
    a = np.asarray(im, np.float32)[..., None] / 255
    return Image.fromarray(np.uint8(np.clip(np.array(PAPER, np.float32) + (a - 0.5) * 22, 0, 255)))

def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3
def ctext(d, txt, y, f, c, x=W // 2): d.text((x, y), txt, font=f, fill=c, anchor='ma')
def wrap(d, txt, f, maxw):
    out, cur = [], ''
    for w in txt.split():
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw: cur = t
        else: out.append(cur); cur = w
    out.append(cur); return out

def stamp(im, txt, cx, cy, size, k, rot=-8, col=RED):
    if k <= 0: return
    f = AN(size); tw = int(ImageDraw.Draw(im).textlength(txt, font=f)) + 60; th = int(size * 1.35)
    st = Image.new('RGBA', (tw, th), (0, 0, 0, 0)); d = ImageDraw.Draw(st)
    d.rounded_rectangle([4, 4, tw - 4, th - 4], 14, outline=col + (255,), width=8)
    d.text((tw // 2, th // 2), txt, font=f, fill=col + (255,), anchor='mm')
    nz = Image.fromarray(np.uint8((rng.random((th, tw)) > 0.18) * 255)); a = st.split()[3]
    st.putalpha(Image.fromarray(np.minimum(np.asarray(a), np.asarray(nz))))
    sc = 1.6 - 0.6 * ease(k * 1.6); st = st.resize((int(tw * sc), int(th * sc))).rotate(rot, expand=True, resample=Image.BICUBIC)
    alpha = min(1, k * 4); st.putalpha(st.split()[3].point(lambda v: int(v * alpha)))
    im.paste(st, (cx - st.width // 2, cy - st.height // 2), st)

# ---------- ortak katmanlar ----------
def band(im):
    d = ImageDraw.Draw(im); d.rectangle([0, 0, W, 196], fill=(10, 9, 9)); d.rectangle([0, 196, W, 202], fill=RED)
    d.text((48, 34), 'AHMET ŞIK', font=AN(70), fill='white')
    d.text((50, 122), "Gazeteci, 'İmamın Ordusu' kitabının yazarı", font=MS('SemiBold', 31), fill=(225, 225, 225))
    d.text((50, 158), 'Bugün TİP İstanbul Milletvekili', font=MS('Medium', 27), fill=GOLD)
def videobox(im, t, zoom=1.0, y=300):
    fr = src(t); w, h = 1000, int(1000 * 536 / 760)
    if zoom != 1.0:
        cw, ch = int(760 / zoom), int(536 / zoom); x0 = min(760 - cw, (760 - cw) // 2 + 60); y0 = int((536 - ch) * 0.35); fr = fr.crop((x0, y0, x0 + cw, y0 + ch))
    fr = fr.resize((w, h), Image.LANCZOS); x = (W - w) // 2
    d = ImageDraw.Draw(im); d.rectangle([x - 10, y - 10, x + w + 10, y + h + 10], fill=(232, 225, 210))
    im.paste(fr, (x, y)); return y + h
def datetag(im, y):
    d = ImageDraw.Draw(im); d.text((48, y), '27.09.2016 · WASHINGTON · KAYNAK: MİKROFON AMERİKA', font=CO(25), fill=(170, 160, 145))
def chapter(im, n, title, k):
    d = ImageDraw.Draw(im); a = ease(k * 3)
    d.text((48, 232), f'BÖLÜM {n}/4', font=CO(28), fill=tuple(int(v * a) for v in GOLD))
    d.text((250, 222), title, font=AN(44), fill=tuple(int(v * a) for v in (255, 255, 255)))
    for i in range(4):
        d.rectangle([W - 48 - (4 - i) * 46, 238, W - 48 - (4 - i) * 46 + 36, 246], fill=RED if i < n else (70, 70, 70))
def caption(im, txt, y, k=1.0, maxw=980, size=46, hl=()):
    d = ImageDraw.Draw(im); f = MS('Bold', size); lines = wrap(d, txt, f, maxw)
    for ln in lines:
        x = (W - d.textlength(ln, font=f)) / 2
        for w in ln.split(' '):
            c = (255, 214, 92) if w.strip('.,?!"\'').lower() in hl else (245, 245, 245)
            d.text((x, y), w, font=f, fill=c); x += d.textlength(w + ' ', font=f)
        y += int(size * 1.32)
    return y

# ---------- konuşma zamanları (kaynak saniyesi) ----------
SUBS = [(0.0, 6.1, 'Gülen cemaati mensubu olmak ya da Gülen cemaati ile ilişkilenmiş olmak bir kere suç değil, bana sorarsanız.'),
        (6.1, 12.9, 'Eğer bir insanı darbeci diye suçluyorsanız, onun somut ve inandırıcı delillerini ortaya koyabilmelisiniz.'),
        (12.9, 17.6, 'Öte yandan, velev ki gerçekten Gülen cemaati bu darbe kalkışmasını organize etmiş olsun,'),
        (17.6, 22.0, 'içinde yer almış olsun, her şeyi o planlamış olsun.'),
        (22.0, 29.3, 'Buna rağmen bile Gülen cemaati mensubu olmak ya da o yapının gazetelerinde, televizyonunda çalışmak,'),
        (29.3, 35.2, 'kurumsal ilişki kurmak, okullarına gitmek, öğretmenlik yapmak ya da himmete bağış yapmak…'),
        (35.2, 36.45, 'Bu suç olamaz ki.')]
CHAP = [(0.0, 1, 'SUÇ NEDİR?'), (6.1, 2, 'DELİL NEREDE?'), (12.9, 3, 'VELEV Kİ…'), (22.0, 4, 'BUNA RAĞMEN BİLE')]
KEY = [(0.0, 6.1, ['SUÇ DEĞİL'], ['suç', 'değil,']), (6.1, 12.9, ['SOMUT VE İNANDIRICI', 'DELİL'], ['somut', 'inandırıcı', 'delillerini']),
       (12.9, 22.0, ['DARBEYİ O PLANLAMIŞ', 'OLSA BİLE…'], ['velev', 'ki'])]
LIST = [(22.0, 'Cemaat mensubu olmak'), (24.9, 'Gazetelerinde, televizyonunda çalışmak'), (29.5, 'Kurumsal ilişki kurmak'),
        (31.0, 'Okullarına gitmek'), (32.3, 'Öğretmenlik yapmak'), (33.8, 'Himmete bağış yapmak')]

def speech_frame(st, lt):
    im = BG.copy(); band(im)
    ch = max(c for c in CHAP if c[0] <= st + 1e-6); chapter(im, ch[1], ch[2], (st - ch[0]))
    z = 1.0 + 0.06 * ((st - ch[0]) / 8)
    if ch[1] == 4: z = 1.0 + 0.04 * ((st - 22) / 14)
    yb = videobox(im, st, min(z, 1.12)); datetag(im, yb + 22)
    d = ImageDraw.Draw(im)
    sub = [s for s in SUBS if s[0] <= st < s[1] + 0.001]
    if ch[1] < 4:
        kk = [k for k in KEY if k[0] <= st < k[1]][0]; a = ease((st - kk[0]) * 2.2)
        y = 1140
        for ln in kk[2]:
            ctext(d, ln, y, AN(118 if len(ln) < 14 else 96), tuple(int(v * a) for v in (RED if ln == kk[2][-1] else (255, 255, 255)))); y += 132
        if sub: caption(im, sub[0][2], 1520, hl=kk[3])
    else:
        y0 = 1105
        for i, (t0, txt) in enumerate(LIST):
            if st < t0: break
            a = ease((st - t0) * 4); x = 90 - int(40 * (1 - a)); yy = y0 + i * 70
            col = tuple(int(v * a) for v in (240, 240, 240))
            d.rectangle([x, yy + 12, x + 26, yy + 38], outline=col, width=4)
            if st >= 35.2: d.line([x + 4, yy + 25, x + 12, yy + 34, x + 30, yy + 6], fill=RED, width=6)
            d.text((x + 50, yy), txt, font=MS('Bold', 42), fill=col)
        if st >= 35.2: stamp(im, 'SUÇ DEĞİL', W // 2, 1730, 120, (st - 35.2) / 0.5, rot=-10)
        if sub: caption(im, sub[0][2], 1560, size=42)
    return im

def hook_frame(lt):
    st = 35.2 + lt; im = BG.copy(); band(im)
    d = ImageDraw.Draw(im)
    ctext(d, 'CEMAATİ ELEŞTİREN KİTABI NEDENİYLE', 236, MS('ExtraBold', 38), GOLD); ctext(d, 'TUTUKLANAN GAZETECİ:', 284, MS('ExtraBold', 38), GOLD)
    yb = videobox(im, st, 1.06, 360)
    ctext(d, '"BU SUÇ', yb + 60, AN(190), 'white'); ctext(d, 'OLAMAZ Kİ."', yb + 270, AN(190), RED)
    ctext(d, 'Neyin suç olmadığını kendisinden dinleyin.', yb + 520, MS('SemiBold', 36), (210, 210, 210))
    return im

def file_frame(k, lt):
    im = BG.copy(); band(im); d = ImageDraw.Draw(im)
    pw, ph = 920, 1180; px, py = (W - pw) // 2, 330
    paper = make_paper(pw, ph) if not hasattr(file_frame, 'P') else file_frame.P; file_frame.P = paper
    p = paper.copy(); pd = ImageDraw.Draw(p)
    pd.text((50, 44), 'DOSYA', font=CO(40), fill=RED); pd.line([50, 100, pw - 50, 100], fill=INK, width=3)
    rows = [('AD', 'Ahmet Şık'), ('MESLEK', 'Araştırmacı gazeteci'), ('KİTAP', "'İmamın Ordusu' (cemaat üzerine)"),
            ('SONUÇ', 'Yargılandı, tutuklandı'), ('ÖDÜL', '2014 UNESCO Dünya Basın Özgürlüğü Ödülü'), ('BUGÜN', 'TİP İstanbul Milletvekili')]
    y = 140; nshow = int(lt / 0.42) + 1
    for i, (a, b) in enumerate(rows[:nshow]):
        pd.text((50, y), a, font=CO(30), fill=(120, 100, 85))
        lines = wrap(pd, b, CO(38), pw - 300); yy = y
        for ln in lines: pd.text((250, yy), ln, font=CO(38), fill=INK); yy += 48
        y = max(y + 82, yy + 34)
    pd.line([50, y, pw - 50, y], fill=INK, width=2)
    if lt > 2.4:
        pd.text((50, y + 30), 'Cemaat mensubu değil.', font=PF(54), fill=INK)
        pd.text((50, y + 100), 'Darbe girişiminden 74 gün sonra', font=PF(44), fill=INK)
        pd.text((50, y + 158), 'şunları söyledi:', font=PF(44), fill=INK)
    rot = -1.5; pr = p.rotate(rot, expand=True, resample=Image.BICUBIC, fillcolor=(0, 0, 0)); m = pr.convert('L').point(lambda v: 255 if v > 3 else 0)
    sh = Image.new('L', im.size, 0); sh.paste(m, (px + 16, py + 22)); sh = sh.filter(ImageFilter.GaussianBlur(18))
    im.paste((0, 0, 0), (0, 0), sh.point(lambda v: int(v * .7))); im.paste(pr, (px, py), m)
    if lt > 2.4: stamp(im, '27.09.2016', W - 260, 400, 64, (lt - 2.4) / 0.4, rot=8)
    return im

def final_frame(lt):
    im = BG.copy(); band(im); d = ImageDraw.Draw(im); a = lambda t0: ease((lt - t0) * 2.5)
    ctext(d, 'Bu sözler', 330, PF(70), tuple(int(v * a(0)) for v in (230, 230, 230)))
    ctext(d, '27 Eylül 2016\'da', 420, AN(110), tuple(int(v * a(0)) for v in (255, 255, 255)))
    ctext(d, 'söylendi.', 560, PF(70), tuple(int(v * a(0)) for v in (230, 230, 230)))
    if lt > 1.0:
        yy = 760
        for ln in ['Bu eylemlerin çoğu', 'sonraki davalarda', '"örgüt üyeliği"', 'delili olarak gösterildi.']:
            ctext(d, ln, yy, AN(92), tuple(int(v * a(1.0)) for v in (RED if 'örgüt' in ln else (255, 255, 255)))); yy += 112
    if lt > 2.4:
        ctext(d, 'AİHM Büyük Daire, Yalçınkaya kararında (2023)', 1290, MS('SemiBold', 32), tuple(int(v * a(2.4)) for v in (200, 200, 200)))
        ctext(d, 'ByLock ve banka hesabı gibi delillere dayanan', 1336, MS('SemiBold', 32), tuple(int(v * a(2.4)) for v in (200, 200, 200)))
        ctext(d, 'mahkûmiyeti hak ihlali saydı.', 1382, MS('SemiBold', 32), tuple(int(v * a(2.4)) for v in (200, 200, 200)))
    if lt > 3.6:
        ctext(d, 'Sizce bunlar suç mu?', 1530, AN(96), tuple(int(v * a(3.6)) for v in GOLD))
    return im

HOOK = 1.25; FILE = 4.2; SPEECH = 36.45; FINAL = 6.0
SEGS = [('hook', HOOK), ('file', FILE), ('speech', SPEECH), ('final', FINAL)]
XF = 0.2

def frame_at(t):
    acc = 0
    for i, (nm, du) in enumerate(SEGS):
        if t < acc + du or i == len(SEGS) - 1:
            lt = t - acc
            if nm == 'hook': return hook_frame(lt)
            if nm == 'file': return file_frame(lt / du, lt)
            if nm == 'speech': return speech_frame(min(lt, SPEECH - 0.01), lt)
            return final_frame(lt)
        acc += du

def render():
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{TMP}/v.mp4'], stdin=subprocess.PIPE)
    total = sum(s[1] for s in SEGS); N = int(total * FPS); bounds = np.cumsum([0] + [s[1] for s in SEGS])
    pts = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]; first = None
    for fi in range(N):
        t = fi / FPS; im = frame_at(t)
        for b in bounds[1:-1]:
            if b <= t < b + XF: im = Image.blend(frame_at(b - 1 / FPS), im, (t - b) / XF)
        if first is None: first = im
        for pt in pts:
            if int(pt * FPS) == fi: im.save(f'{TMP}/p_{pt}.jpg', quality=85)
        p.stdin.write(im.tobytes())
    for _ in range(int(0.3 * FPS)): p.stdin.write(first.tobytes())
    p.stdin.close(); p.wait(); return N / FPS + 0.3

def audio(Tt):
    def rd(args): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error'] + args + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
    n = int(Tt * SR); voice = np.zeros((n, 2), np.float32)
    af = f'aresample={SR},highpass=f=80,afade=t=in:d=0.03,loudnorm=I=-16:TP=-2'
    hk = rd(['-ss', '35.2', '-t', str(HOOK), '-i', SRC, '-af', af]); voice[:len(hk)] = hk[:n]
    sp = rd(['-ss', '0', '-t', str(SPEECH), '-i', SRC, '-af', af + f',afade=t=out:st={SPEECH - 0.08}:d=0.08']); s0 = int((HOOK + FILE) * SR)
    voice[s0:s0 + len(sp)] = sp[:n - s0]
    m = rd(['-i', MUSIC]); m = np.tile(m, (n // len(m) + 1, 1))[:n] * 0.28
    env = np.convolve(np.abs(voice).mean(1), np.ones(int(0.3 * SR)) / int(0.3 * SR), 'same'); m *= (1 - 0.65 * np.clip(env / 0.04, 0, 1))[:, None]
    fo = int(1.0 * SR); m[-fo:] *= np.linspace(1, 0, fo)[:, None]
    tt = np.arange(int(0.7 * SR)) / SR; hit = (np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 5) * 0.55)[:, None]
    for at in (0.0, HOOK + FILE + 35.2, HOOK + FILE + SPEECH):
        i = int(at * SR); L = min(len(hit), n - i); m[i:i + L] += hit[:L]
    tk = np.zeros(int(0.03 * SR)); tk[:200] = rng.normal(0, 0.25, 200) * np.exp(-np.arange(200) / 40)
    for j in range(6):                                          # daktilo tıkı – dosya satırları
        for q in range(5):
            i = int((HOOK + j * 0.42 + q * 0.06) * SR); m[i:i + len(tk)] += tk[:, None] * 0.8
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
