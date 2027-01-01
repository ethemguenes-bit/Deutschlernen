"""Köprüde slogan, limanda gemi – eleştirel karşılaştırma videosu. 9:16, ~34 sn.
Veri: Turkey Unfolding araştırması (Gergerlioğlu'nun paylaştığı pano). Görseller PIL ile çizilmiş temsili illüstrasyon."""
import os, sys, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

D = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(D)
sys.path.insert(0, f'{R}/gonderi_yilbasi_2027'); import veda as V          # müzik yardımcıları
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
TMP = '/tmp/claude-0/s/176994638755/scratchpad/gemi'; os.makedirs(TMP, exist_ok=True)
OUT = f'{D}/koprude_slogan_limanda_gemi.mp4'
W, H, FPS, SR = 1080, 1920, 30, 48000
RED = (226, 38, 44); NAVY = (14, 22, 38); WHITE = (255, 255, 255); TEAL = (40, 150, 140); GOLD = (240, 190, 90)
_fc = {}
def F(n, s, v=None):
    if (n, s, v) not in _fc:
        f = ImageFont.truetype(FD + n, s)
        if v: f.set_variation_by_name(v)
        _fc[(n, s, v)] = f
    return _fc[(n, s, v)]
AN = lambda s: F('Anton-Regular.ttf', s); MS = lambda w, s: F('Montserrat.ttf', s, w); CO = lambda s: F('CourierPrime-Bold.ttf', s); PF = lambda s: F('PlayfairI.ttf', s)
def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3
def back(x): x = max(0, min(1, x)); c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2
def atext(im, t, xy, f, c, a=1.0, anchor='ma', stroke=0):
    a = max(0.0, min(1.0, a))
    if a <= 0: return
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(lay).text(xy, t, font=f, fill=tuple(c) + (int(255 * a),), anchor=anchor,
                                                                             stroke_width=stroke, stroke_fill=(0, 0, 0, int(255 * a)))
    im.paste(lay, (0, 0), lay)
def pop(im, t, xy, f, c, k, anchor='mm', stroke=0):                         # ölçekle zıplayan yazı
    if k <= 0: return
    s = 1 + 0.5 * (1 - back(k * 1.0)); bb = ImageDraw.Draw(im).textbbox((0, 0), t, font=f, stroke_width=stroke)
    w, h = bb[2] - bb[0] + 40, bb[3] - bb[1] + 60; lay = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(lay).text((w // 2, h // 2), t, font=f, fill=tuple(c) + (255,), anchor='mm', stroke_width=stroke, stroke_fill=(0, 0, 0, 255))
    lay = lay.resize((max(1, int(w * s)), max(1, int(h * s))), Image.BICUBIC); im.paste(lay, (int(xy[0] - lay.width / 2), int(xy[1] - lay.height / 2)), lay)

# ---------- çizimler (temsili, düz illüstrasyon) ----------
rng = np.random.default_rng(3)
def grad(w, h, c1, c2):
    a = np.linspace(0, 1, h)[:, None, None]; return Image.fromarray(np.uint8(np.array(c1) * (1 - a) + np.array(c2) * a).repeat(w, 1))
def bridge_scene(w, h, t):
    """Galata: akşam, kule, köprüde bayraklı kalabalık."""
    im = grad(w, h, (62, 70, 110), (214, 140, 110)); d = ImageDraw.Draw(im)
    for i in range(14):                                                    # şehir siluetleri
        x = i * w // 12 - 40; bh = int(h * (0.18 + 0.12 * ((i * 37) % 5) / 5)); d.rectangle([x, int(h * 0.62) - bh, x + w // 11, int(h * 0.62)], fill=(92, 80, 98))
    tx = int(w * 0.72); d.rectangle([tx - 45, int(h * 0.18), tx + 45, int(h * 0.62)], fill=(110, 92, 96)); d.polygon([(tx - 55, int(h * 0.18)), (tx + 55, int(h * 0.18)), (tx, int(h * 0.04))], fill=(70, 66, 82))
    for k in range(5): d.rectangle([tx - 30 + k * 14, int(h * 0.24), tx - 24 + k * 14, int(h * 0.30)], fill=(250, 210, 140))
    d.rectangle([0, int(h * 0.62), w, h], fill=(36, 44, 66))                 # su
    d.rectangle([0, int(h * 0.60), w, int(h * 0.64)], fill=(70, 76, 90))    # köprü korkuluğu
    flags = [(0, 0, 0), WHITE, (0, 140, 70)]
    for i in range(18):                                                    # kalabalık
        x = int((i + 0.5) * w / 18 + 6 * np.sin(t * 4 + i)); y = int(h * 0.60); c = [(120, 40, 44), (40, 50, 70), (70, 80, 60), (90, 60, 50)][i % 4]
        d.rounded_rectangle([x - 22, y - 90, x + 22, y], 10, fill=c); d.ellipse([x - 16, y - 122, x + 16, y - 90], fill=(60, 42, 36))
        if i % 3 == 0:                                                     # bayrak (üç bant + kırmızı üçgen)
            fx, fy = x + 14, y - 190 + int(4 * np.sin(t * 6 + i)); d.line([x + 14, y - 60, fx, fy], fill=(40, 30, 30), width=4)
            for b, c2 in enumerate(flags): d.rectangle([fx, fy + b * 16, fx + 78, fy + (b + 1) * 16], fill=c2)
            d.polygon([(fx, fy), (fx, fy + 48), (fx + 30, fy + 24)], fill=RED)
    return im
def port_scene(w, h, t, lit=1.0):
    """Liman: gece, vinçler, konteyner gemisi."""
    im = grad(w, h, (8, 14, 30), (30, 44, 70)); d = ImageDraw.Draw(im)
    for i in range(3):                                                     # vinçler
        x = int(w * (0.12 + 0.3 * i)); d.rectangle([x, int(h * 0.15), x + 16, int(h * 0.62)], fill=(200, 120, 40)); d.rectangle([x - 80, int(h * 0.15), x + 180, int(h * 0.18)], fill=(200, 120, 40))
        d.line([x + 170, int(h * 0.18), x + 170, int(h * 0.34)], fill=(160, 160, 160), width=3)
    d.rectangle([0, int(h * 0.62), w, h], fill=(10, 20, 36))
    sx = int(w * 0.05 + (t * 30) % 40); sy = int(h * 0.62)
    d.polygon([(sx, sy - 70), (sx + int(w * 0.88), sy - 70), (sx + int(w * 0.82), sy + 20), (sx + 30, sy + 20)], fill=(30, 30, 36))
    d.rectangle([sx + 40, sy - 70, sx + int(w * 0.86), sy - 64], fill=RED)
    cols = [(180, 50, 40), (40, 90, 150), (60, 130, 90), (200, 150, 40), (120, 120, 130)]
    for r in range(3):
        for c in range(11):
            x = sx + 70 + c * int(w * 0.065); y = sy - 70 - (r + 1) * 34
            if (c * 7 + r * 3) % 9 == 0 and r == 2: continue
            d.rectangle([x, y, x + int(w * 0.06), y + 30], fill=cols[(c + r * 2) % 5], outline=(20, 20, 24))
    d.rectangle([sx + int(w * 0.74), sy - 190, sx + int(w * 0.82), sy - 70], fill=(220, 220, 220))
    for k in range(3): d.rectangle([sx + int(w * 0.75), sy - 180 + k * 30, sx + int(w * 0.81), sy - 166 + k * 30], fill=(250, 220, 120) if lit else (60, 60, 60))
    for i in range(6):                                                     # su yansıması
        y = sy + 40 + i * 22; d.line([sx + 60, y, sx + int(w * 0.7) - i * 30, y], fill=(40, 60, 90), width=3)
    return im

# ---------- kaynak pano (Turkey Unfolding) ----------
PANO = Image.open(f'{D}/kaynak_pano.jpg').convert('RGB')
LIST = PANO.crop((186, 552, 784, 892))                                      # 54 gemi listesi (Temsili görsel yazısı dışarıda)
LIST = LIST.resize((W - 80, int((W - 80) * LIST.height / LIST.width)), Image.LANCZOS)
# üç sütunu alt alta dizip uzun şerit yap
cw = LIST.width // 3; STRIP = Image.new('RGB', (cw, LIST.height * 3), (245, 244, 240))
for i in range(3): STRIP.paste(LIST.crop((i * cw, 0, (i + 1) * cw, LIST.height)), (0, i * LIST.height))
STRIP = STRIP.resize((int(cw * 1.7), int(STRIP.height * 1.7)), Image.LANCZOS)

# ---------- zaman çizelgesi ----------
T_HOOK, T_RES, T_64, T_LIST, T_QUO, T_FLIP, T_END = 0, 4.95, 10.5, 18.2, 25.5, 30.9, 33.9
TOTAL = 41.0
STAMP = T_RES + 3.55                                   # "Peki kayıtlar ne diyor?"
# seslendirme parçaları: (dosya, başla, bitir, video ofseti)
VO = [('kadin', 0.0, 2.2, 0.2), ('erkek', 0.0, 2.9, 2.25), ('kadin', 2.45, 6.2, 2.5), ('erkek', 3.05, 5.3, 5.49),
      ('kadin', 6.45, 21.32, 4.04), ('erkek', 5.5, 10.1, 20.02), ('erkek', 10.4, 15.9, 20.52), ('erkek', 16.3, 18.6, 20.42)]
SRC = 'Kaynak: Turkey Unfolding araştırması · Gemilerin yükleri doğrulanmış değil'

def band_src(im, a=1.0):
    d = ImageDraw.Draw(im); d.rectangle([0, H - 118, W, H - 60], fill=(0, 0, 0)); atext(im, SRC, (W // 2, H - 103), MS('SemiBold', 25), (200, 200, 200), a)
def name_band(im, k):
    if k <= 0: return
    x = int(-700 * (1 - ease(k))); d = ImageDraw.Draw(im)
    d.rectangle([x, 1540, x + 760, 1650], fill=RED); d.rectangle([x, 1650, x + 760, 1700], fill=(0, 0, 0))
    d.text((x + 40, 1560), 'ÖMER FARUK GERGERLİOĞLU', font=AN(58), fill=WHITE); d.text((x + 40, 1657), 'DEM Parti Kocaeli Milletvekili', font=MS('SemiBold', 28), fill=(220, 220, 220))

def frame(t):
    if t < T_RES:                                                          # HOOK: bölünmüş ekran
        im = Image.new('RGB', (W, H)); top = bridge_scene(W, H // 2, t); bot = port_scene(W, H // 2, t)
        sl = int(60 * (1 - ease(t * 3))); im.paste(top, (-sl, 0)); im.paste(bot, (sl, H // 2))
        d = ImageDraw.Draw(im); d.rectangle([0, H // 2 - 8, W, H // 2 + 8], fill=RED)
        pop(im, 'KÖPRÜDE', (W // 2, 250), AN(150), WHITE, t * 4, stroke=4); pop(im, '"GAZZE" YÜRÜYÜŞÜ', (W // 2, 400), AN(96), WHITE, t * 4 - 0.3, stroke=4)
        n = int(59 * ease((t - 0.8) / 1.6)) if t > 0.8 else 0
        pop(im, 'LİMANDA', (W // 2, H // 2 + 200), AN(150), WHITE, t * 4 - 0.8, stroke=4)
        if t > 0.8: pop(im, f'{n} GEMİ', (W // 2, H // 2 + 380), AN(150), RED, (t - 0.8) * 4, stroke=5)
        if t > 2.0:
            k = ease((t - 2.0) * 4); d.rectangle([0, H // 2 - 56, int(W * k), H // 2 + 56], fill=RED)
            atext(im, 'AYNI İKTİDAR.', (W // 2, H // 2), MS('Black', 66), WHITE, k, anchor='mm')
        return im
    if t < T_64:                                                           # resmî söylem
        lt = t - T_RES; im = port_scene(W, H, t, 0.3); im = ImageEnhance.Brightness(im).enhance(0.35); d = ImageDraw.Draw(im)
        d.rounded_rectangle([90, 520, W - 90, 1130], 26, fill=(246, 244, 238))
        atext(im, 'RESMÎ SÖYLEM', (W // 2, 580), MS('ExtraBold', 40), TEAL)
        atext(im, 'İsrail ile ticaret', (W // 2, 680), AN(104), NAVY, ease(lt * 4)); atext(im, 'durduruldu.', (W // 2, 810), AN(104), NAVY, ease(lt * 4 - 0.4))
        atext(im, 'Limanlar İsrail gemilerine kapatıldı.', (W // 2, 990), MS('SemiBold', 36), (70, 70, 80), ease(lt * 3 - 1))
        if t > STAMP:                                                      # soru damgası
            k = (t - STAMP) * 5; s = Image.new('RGBA', (760, 200), (0, 0, 0, 0)); ds = ImageDraw.Draw(s)
            ds.rounded_rectangle([10, 10, 750, 190], 16, outline=RED + (255,), width=10); ds.text((380, 100), 'PEKİ KAYITLAR?', font=AN(110), fill=RED + (255,), anchor='mm')
            s = s.rotate(-7, expand=True, resample=Image.BICUBIC); sc = 1 + 0.6 * (1 - ease(k)); s = s.resize((int(s.width * sc), int(s.height * sc)))
            im.paste(s, (W // 2 - s.width // 2, 1260 - s.height // 2), s)
        return im
    if t < T_LIST:                                                         # 64 gemi → 54 kırmızı
        lt = t - T_64; im = Image.new('RGB', (W, H), NAVY); d = ImageDraw.Draw(im)
        n = min(64, int(64 * ease(lt / 2.5))); atext(im, f'{n}', (W // 2, 230), AN(240), WHITE); atext(im, 'GEMİ İNCELENDİ', (W // 2, 500), MS('Black', 58), (200, 200, 210))
        red = int(54 * ease((lt - 4.5) / 1.4)) if lt > 4.5 else 0
        for i in range(64):
            if i >= n: break
            x = 110 + (i % 8) * 110; y = 640 + (i // 8) * 92; c = RED if i < red else (90, 100, 120)
            d.polygon([(x, y + 30), (x + 90, y + 30), (x + 78, y + 56), (x + 12, y + 56)], fill=c); d.rectangle([x + 22, y + 8, x + 66, y + 30], fill=c)
        if lt > 4.5:
            atext(im, f'{red} GEMİNİN', (W // 2, 1400), AN(110), RED, ease((lt - 4.5) * 3))
            atext(im, 'aralıkta iki ülkede de', (W // 2, 1530), MS('Bold', 50), WHITE, ease((lt - 4.7) * 3)); atext(im, 'liman kaydı var', (W // 2, 1595), MS('Bold', 50), WHITE, ease((lt - 4.8) * 3))
        band_src(im, ease(lt * 3)); return im
    if t < T_QUO:                                                          # isimler hızla akar
        lt = t - T_LIST; im = Image.new('RGB', (W, H), (236, 234, 228)); d = ImageDraw.Draw(im)
        y = int(-((STRIP.height - 1100) * (lt / (T_QUO - T_LIST)) ** 1.2)); im.paste(STRIP, ((W - STRIP.width) // 2, 330 + y))
        d.rectangle([0, 0, W, 330], fill=NAVY); atext(im, 'TEK TEK İSİMLERİ', (W // 2, 70), AN(96), WHITE); atext(im, 'gemi adı · IMO numarası', (W // 2, 210), MS('SemiBold', 40), (190, 200, 210))
        d.rectangle([0, 1440, W, H], fill=NAVY)
        if lt < 4.0:
            k = ease((lt - 0.2) * 4); atext(im, 'KASIM–ARALIK', (W // 2, 1490), MS('ExtraBold', 48), GOLD, k); atext(im, 'EN AZ 59 GEMİ', (W // 2, 1560), AN(140), RED, k)
        else:
            k = ease((lt - 4.0) * 4); atext(im, 'YÜKLER DOĞRULANMIŞ DEĞİL', (W // 2, 1490), MS('ExtraBold', 44), GOLD, k); atext(im, 'AMA İSİMLER ORTADA', (W // 2, 1565), AN(120), WHITE, ease((lt - 4.9) * 4))
        band_src(im); return im
    if t < T_FLIP:                                                         # Gergerlioğlu alıntısı
        lt = t - T_QUO; im = bridge_scene(W, H, t); im = ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(0.3)).enhance(0.3); d = ImageDraw.Draw(im)
        q1 = '"Daha kaç gemi'; q2 = 'göstereyim kardeşim?"'; q3 = '"Hanzala size soracak'; q4 = 'bu ikiyüzlülüğü."'
        def tw(s, st): n = int(max(0, lt - st) * 26); return s[:n]
        atext(im, tw(q1, 2.6), (W // 2, 480), PF(96), WHITE); atext(im, tw(q2, 3.1), (W // 2, 600), PF(96), WHITE)
        atext(im, tw(q3, 3.9), (W // 2, 860), PF(82), GOLD); atext(im, tw(q4, 4.5), (W // 2, 970), PF(82), GOLD)
        atext(im, 'soruyor:', (W // 2, 300), MS('Bold', 44), (200, 200, 200), ease((lt - 0.8) * 3))
        name_band(im, lt * 3); return im
    if t < T_END:                                                          # hızlı karşıtlık: köprü / liman
        lt = t - T_FLIP
        if t < 32.2: i, k = 0, (t - 31.0) / 0.6
        elif t < 32.9: i, k = 1, (t - 32.2) / 0.6
        else: i = 2 + int((t - 32.9) / 0.25); k = 0.5 + ((t - 32.9) % 0.25) / 0.25
        if i % 2 == 0: im = bridge_scene(W, H, t); a, b, c = 'KÖPRÜDE', 'SLOGAN', WHITE
        else: im = port_scene(W, H, t); a, b, c = 'LİMANDA', 'GEMİ', RED
        im = ImageEnhance.Brightness(im).enhance(0.7)
        pop(im, a, (W // 2, 760), AN(170), WHITE, k * 5, stroke=5); pop(im, b, (W // 2, 960), AN(210), c, k * 5 - 0.3, stroke=6)
        if k < 0.08: im = Image.blend(im, Image.new('RGB', (W, H), WHITE), 0.4)
        return im
    lt = t - T_END; im = Image.new('RGB', (W, H), (0, 0, 0)); d = ImageDraw.Draw(im)       # kapanış sorusu
    top = bridge_scene(W, 560, t); bot = port_scene(W, 560, t); im.paste(ImageEnhance.Brightness(top).enhance(0.6), (0, 0)); im.paste(ImageEnhance.Brightness(bot).enhance(0.6), (0, H - 560))
    pop(im, 'PROTESTO MU,', (W // 2, 800), AN(140), WHITE, (t - 34.0) * 4); pop(im, 'TİCARET Mİ?', (W // 2, 960), AN(160), RED, (t - 35.1) * 4)
    atext(im, 'İkisi aynı anda olabilir mi?', (W // 2, 1110), PF(64), (230, 230, 230), ease((t - 36.75) * 3))
    atext(im, 'ADALET TERAZİSİ', (W // 2, 1300), MS('ExtraBold', 36), (200, 200, 200), ease((t - 38.6) * 3))
    return im

# ---------- müzik: gerilimli ----------
def music(T):
    n = int(T * SR); L = np.zeros(n); Rr = np.zeros(n); NT = V.NT
    def add(x, at, pan=0.0):
        i = int(at * SR); x = x[:max(0, n - i)]; L[i:i + len(x)] += x * (1 - pan); Rr[i:i + len(x)] += x * (1 + pan)
    add(V.pad([NT(38), NT(45), NT(50)], T, 0.10), 0)                     # koyu drone
    bpm = 0.5
    for k in range(int(T / bpm)):
        at = k * bpm
        if at < T_QUO or at >= T_FLIP:
            add(V.kick(0.55 if k % 2 == 0 else 0.35), at)
            add(V.tick(0.08), at + bpm / 2)
        if at >= T_64 and at < T_QUO and k % 2 == 0: add(V.note(NT([50, 53, 57, 55][k // 2 % 4]), 0.5, 0.08, 5), at)
    for at in (31.0, 32.2) + tuple(32.9 + 0.25 * k for k in range(4)): add(V.kick(0.8), at); add(V.whoosh(0.35, 0.12), at - 0.15)
    add(V.kick(0.9), 34.0); add(V.kick(0.9), 35.1)
    for at in (T_RES, T_64, T_LIST, T_QUO, T_END): add(V.whoosh(0.6, 0.2), at - 0.3); add(V.kick(0.9), at)
    add(V.bell(NT(41), 0.35), STAMP); add(V.bell(NT(38), 0.4), T_END)
    for k in range(int(64 * 1)):                                          # sayaç tıkları
        at = T_64 + 1.4 * k / 64
        if k % 3 == 0: add(V.tick(0.10), at)
    fo = int(1.5 * SR); env = np.ones(n); env[-fo:] = np.linspace(1, 0, fo)
    return np.stack([L * env, Rr * env], 1).astype(np.float32)

if __name__ == '__main__':
    only = [float(x) for x in os.environ.get('ONLY', '').split(',') if x]
    if only:
        for t in only: frame(t).save(f'{TMP}/o_{t}.jpg', quality=85)
        sys.exit()
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{TMP}/v.mp4'], stdin=subprocess.PIPE)
    N = int(TOTAL * FPS)
    for fi in range(N): p.stdin.write(frame(fi / FPS).tobytes())
    p.stdin.close(); p.wait()
    music(N / FPS).tofile(f'{TMP}/m.f32')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{TMP}/m.f32',
                    '-af', 'volume=0.5,loudnorm=I=-24:TP=-6', '-ar', str(SR), '-ac', '2', f'{TMP}/m.wav'], check=True)
    ins = ['-i', f'{D}/ses/kadin.mp3', '-i', f'{D}/ses/erkek.mp3', '-i', f'{TMP}/m.wav']
    src = {'kadin': 0, 'erkek': 1}; fc = []; labs = ''
    for j, (f, a0, a1, off) in enumerate(VO):
        dl = int((a0 + off) * 1000)
        fc.append(f"[{src[f]}:a]atrim={a0}:{a1},asetpts=PTS-STARTPTS,aresample={SR},highpass=f=70,afade=t=in:d=0.03,afade=t=out:st={a1-a0-0.08}:d=0.08,adelay={dl}|{dl}[s{j}]")
        labs += f'[s{j}]'
    fc.append(f"{labs}amix=inputs={len(VO)}:normalize=0,loudnorm=I=-16:TP=-2,aresample={SR},asplit[v1][v2]")
    fc.append("[2:a][v1]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=400[md]")
    fc.append(f"[md][v2]amix=inputs=2:normalize=0,alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5,aresample={SR}[a]")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', '[a]', '-ac', '2', '-ar', str(SR), '-t', str(N / FPS), f'{TMP}/mix.wav'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/v.mp4', '-i', f'{TMP}/mix.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', OUT], check=True)
    print(OUT, N / FPS)
