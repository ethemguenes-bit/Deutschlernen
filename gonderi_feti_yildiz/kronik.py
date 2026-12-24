"""Feti Yıldız – Tasarım 17 Kronik. Konuşmacının başı sağ üst dairede (yüz konumu takibi), arka planda bölüm bölüm görseller akar.
PREVIEW=t1,t2 → yalnızca kareleri kaydeder."""
import os, sys, json, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tasarim_ornekleri as T
from tasarim_ornekleri import MS, PF, PFI, TL, wrap, cover, img, W, H, GOLD, WHITE

D = T.D; SRC = f'{D}/kaynak.mp4'; FPS = 30; DUR = 76.2
SC = '/tmp/claude-0/s/176994638755/scratchpad/fy'; os.makedirs(SC, exist_ok=True)
NAME, ROLE = 'FETİ YILDIZ', 'MHP'
ease = lambda x: 0 if x <= 0 else 1 if x >= 1 else 1 - (1 - x) ** 3
ap = lambda t, a, d=0.5: ease((t - a) / d)

# ---------------- yüz takibi → kırpma merkezi
tr = json.load(open(f'{D}/yuz_takip.json')); NF = tr['n']
fi, xs, ys = [], [], []
for i, cx, cy, w in tr['res']:
    if cx is not None and w > 220 and cy < 640: fi.append(i); xs.append(cx); ys.append(cy)
ix = np.arange(NF); CX = np.interp(ix, fi, xs); CY = np.interp(ix, fi, ys)
k = np.exp(-0.5 * (np.arange(-36, 37) / 12) ** 2); k /= k.sum()
CX = np.convolve(np.pad(CX, 36, mode='edge'), k, 'valid'); CY = np.convolve(np.pad(CY, 36, mode='edge'), k, 'valid')
SIDE = 560
def head(frame, n):
    n = min(n, NF - 1); x0 = int(np.clip(CX[n] - SIDE / 2, 0, 720 - SIDE)); y0 = int(np.clip(CY[n] - SIDE * 0.52, 0, 800 - SIDE))
    return frame.crop((x0, y0, x0 + SIDE, y0 + SIDE))
HS = 290; RING = 6
_m = Image.new('L', (HS * 4, HS * 4), 0); ImageDraw.Draw(_m).ellipse([0, 0, HS * 4 - 1, HS * 4 - 1], fill=255); HMASK = _m.resize((HS, HS), Image.LANCZOS)
HX, HY = W - 60 - HS - 2 * RING, 80

# ---------------- bölümler
def scene_bg(rel, cx=0.5, cy=0.5):
    b = cover(img(rel), int(W * 1.12), int(H * 1.12), cx, cy); return ImageEnhance.Color(b).enhance(0.85)
SCN = [  # başlangıç, no, başlık, arka plan
    (0.0, 'I', 'Adalet', scene_bg('gonderi_60_baro_ne_istiyor/g_terazi.png')),
    (5.45, 'II', 'Adalet duygusu', scene_bg('gonderi_motivasyon_yagmur/g3_omuz.png')),
    (14.9, 'III', 'İlahi emir', cover(T.pattern_bg(), int(W * 1.12), int(H * 1.12))),
    (20.6, 'IV', 'Yüce yargı', scene_bg('gonderi_60_baro_ne_istiyor/g_kursu.png')),
    (27.0, 'V', 'AİHS ve AİHM', scene_bg('gonderi_60_baro_ne_istiyor/g_koridor.png')),
    (42.55, 'VI', '1954 · 1987 · 1990', cover(T.timeline_bg(), int(W * 1.12), int(H * 1.12))),
    (56.4, 'VII', 'Hukuk devleti', scene_bg('gonderi_60_baro_ne_istiyor/g_dosyalar.png')),
    (69.55, 'VIII', 'Karar', scene_bg('gonderi_60_baro_ne_istiyor/g_kapi.png')),
]
c_, m_ = T.grad(); GRAD = Image.new('RGBA', (W, H)); GRAD.paste(c_, (0, 0), m_)
def bg_at(i, t):
    s = SCN[i][0]; e = SCN[i + 1][0] if i + 1 < len(SCN) else DUR + 1; p = (t - s) / (e - s + 0.6)
    b = SCN[i][3]; z = 1.0 + 0.10 * (1 - p) if i % 2 else 1.0 + 0.10 * p    # yavaş yakınlaş/uzaklaş
    w, h = W * (1.12 / z), H * (1.12 / z); x0 = (b.width - w) / 2; y0 = (b.height - h) / 2
    return b.transform((W, H), Image.EXTENT, (x0, y0, x0 + w, y0 + h), Image.BILINEAR)

# ---------------- altyazı: cümleler ve öbek zamanları (kaynak altyazısından)
SENT = [
    [(0.0, '…böylesine çok kan ve gözyaşı'), (3.2, 'dökülmesine sebep olmamıştır.')],
    [(5.55, 'İnsan adalet duygusuyla doğar.')],
    [(7.9, 'Adalet duygusunu insanın'), (10.2, 'fıtratına yerleştiren,'), (11.9, 'onu var eden Cenab-ı Hak’tır.')],
    [(15.1, 'Her cuma hutbesinde'), (16.5, 'cemaate Allah’ın adaleti'), (18.5, 'emrettiği hatırlatılır.')],
    [(20.8, 'Temel hak ve özgürlüklerin'), (22.1, 'güvencesi'), (24.0, 'sadece ve sadece'), (25.5, 'yüce yargıdır.')],
    [(27.2, 'Sayın milletvekilleri,'), (28.8, 'Türkiye’nin'), (29.9, 'hem Avrupa İnsan Hakları'), (31.6, 'Sözleşmesi’nin tarafı olması,')],
    [(34.4, 'hem Avrupa İnsan Hakları'), (35.7, 'Mahkemesi’nin yargı yetkisini tanıması,')],
    [(38.3, 'hem de kabullere aykırı hareket etmesi'), (41.2, 'mümkün değildir.')],
    [(42.6, 'Türkiye'), (43.8, '1954’te sözleşmeyi onamış,'), (47.0, '87’de bireysel başvuru hakkını tanımış,')],
    [(51.0, 'mahkemenin zorunlu yetkisi de'), (52.9, '1990 yılında kabul edilmiştir.')],
    [(56.5, 'İdare,'), (57.7, 'hukuk devleti olmanın gereği olarak'), (59.8, 'ulusal mahkemelerin'), (62.0, 'kararlarını nasıl yerine getiriyorsa,')],
    [(64.9, 'aynı şekilde de'), (66.4, 'AİHM kararlarını da'), (67.9, 'yerine getirmek zorundadır.')],
    [(69.6, 'Kararın öznesi olan kişiye'), (72.0, 'dair düşüncelerimizin'), (74.0, 'burada bir anlamı yoktur.')],
]
SEND = [5.45, 7.85, 14.8, 20.4, 26.8, 34.3, 38.2, 42.5, 50.6, 56.2, 64.8, 69.5, DUR + 1]
KEYS = {'kan', 'gözyaşı', 'adalet', 'duygusuyla', 'fıtratına', 'adaleti', 'emrettiği', 'güvencesi', 'yüce', 'yargıdır.', 'mümkün', 'değildir.',
        '1954’te', '87’de', '1990', 'hukuk', 'devleti', 'AİHM', 'zorundadır.', 'anlamı', 'yoktur.', 'Sözleşmesi’nin', 'Mahkemesi’nin'}
CF = MS('SemiBold', 54); CLH = 72
def caption(dr, t):
    for si, (sent, se) in enumerate(zip(SENT, SEND)):
        if sent[0][0] - 0.05 <= t < se: break
    else: return
    wl = []
    for ct, ch in sent:
        for w_ in ch.split(): wl.append((w_, ct))
    lines, cur = [], []
    for item in wl:
        if cur and TL(' '.join(x[0] for x in cur + [item]), CF) > 950: lines.append(cur); cur = []
        cur.append(item)
    lines.append(cur)
    fade = min(ap(t, sent[0][0] - 0.05, 0.25), 1 - ap(t, se - 0.2, 0.2))
    y = 1790 - len(lines) * CLH
    for ln in lines:
        x = 64
        for w_, ct in ln:
            a = 0.30 + 0.70 * ap(t, ct, 0.25); al = int(255 * a * fade)
            col = GOLD if w_.strip('.,:;…') in KEYS or w_ in KEYS else WHITE
            dr.text((x + 2, y + 3), w_, font=CF, fill=(0, 0, 0, int(150 * a * fade))); dr.text((x, y), w_, font=CF, fill=col + (al,))
            x += TL(w_ + ' ', CF)
        y += CLH

# ---------------- bölüme özel grafikler
def ov_hutbe(dr, t):
    a = ap(t, 16.5, 0.7) * (1 - ap(t, 20.4, 0.3)); al = int(255 * a); dy = 30 * (1 - a)
    dr.text((W / 2, 760 + dy), '“Allah', font=PFI('Bold Italic', 124), fill=WHITE + (al,), anchor='mm')
    dr.text((W / 2, 905 + dy), 'adaleti emreder.”', font=PFI('Bold Italic', 98), fill=GOLD + (al,), anchor='mm')
    dr.text((W / 2, 1015 + dy), 'Cuma hutbesinde cemaate hatırlatılan söz', font=MS('Medium', 30), fill=(190, 200, 196, al), anchor='mm')
def ov_aihm(dr, t):
    for s, e, big, small in [(29.9, 34.3, 'AİHS', 'Avrupa İnsan Hakları Sözleşmesi'), (34.4, 42.4, 'AİHM', 'Avrupa İnsan Hakları Mahkemesi')]:
        a = ap(t, s, 0.5) * (1 - ap(t, e - 0.3, 0.3))
        if a <= 0: continue
        al = int(255 * a); y = 800 + 20 * (1 - a)
        dr.text((W / 2, y), big, font=PF('Bold', 190), fill=WHITE + (al,), anchor='mm')
        dr.line([(W / 2 - 160, y + 120), (W / 2 + 160, y + 120)], fill=GOLD + (al,), width=4)
        dr.text((W / 2, y + 170), small, font=MS('SemiBold', 38), fill=(220, 220, 228, al), anchor='mm')
    a = ap(t, 41.2, 0.35) * (1 - ap(t, 42.3, 0.25))
    if a > 0:
        dr.rounded_rectangle([W / 2 - 330, 1110, W / 2 + 330, 1210], 14, fill=(150, 30, 34, int(225 * a)))
        dr.text((W / 2, 1160), 'MÜMKÜN DEĞİLDİR', font=MS('Black', 56), fill=(255, 255, 255, int(255 * a)), anchor='mm')
def ov_timeline(dr, t):
    y = 900; a0 = ap(t, 42.7, 0.5); dr.text((64, 560), 'Türkiye ve Avrupa İnsan Hakları Sözleşmesi', font=MS('Bold', 34), fill=(190, 196, 210, int(255 * a0)))
    lw = 880 * ease((t - 43.0) / 10.5); dr.line([(100, y), (100 + max(lw, 1), y)], fill=(90, 96, 110, 255), width=4)
    pts = [(43.8, 170, '1954', 'Sözleşme onaylandı'), (47.0, 540, '1987', 'Bireysel başvuru\nhakkı tanındı'), (52.9, 890, '1990', 'Zorunlu yargı\nyetkisi kabul edildi')]
    for k, (ts, x, yr, s) in enumerate(pts):
        a = ap(t, ts, 0.45)
        if a <= 0: continue
        act = ts <= t < (pts[k + 1][0] if k + 1 < len(pts) else 99); col = GOLD if act else WHITE; al = int(255 * a)
        r = 22 + (6 if act else 0); dr.ellipse([x - r, y - r, x + r, y + r], fill=col + (al,))
        dr.text((x, y - 70 + 20 * (1 - a)), yr, font=MS('Black', 96 if act else 72), fill=col + (al,), anchor='ms')
        for j, ln in enumerate(s.split('\n')): dr.text((x, y + 60 + j * 40), ln, font=MS('SemiBold', 28), fill=(210, 212, 220, al), anchor='mt')
def ov_esit(dr, t):
    cx, y = W / 2, 760
    a1, a2, a3 = ap(t, 59.8, 0.5), ap(t, 66.4, 0.5), ap(t, 64.9, 0.6)
    if a1 <= 0: return
    tilt = 40 * (1 - a2)                                        # AİHM tarafı gelince terazi dengelenir
    g = GOLD + (int(255 * a1),)
    dr.line([(cx, y - 260), (cx, y + 160)], fill=g, width=8); dr.line([(cx - 330, y - 200 + tilt), (cx + 330, y - 200 - tilt)], fill=g, width=8)
    for sx, txt, a, dyy in [(-330, 'ULUSAL\nMAHKEME\nKARARLARI', a1, tilt), (330, 'AİHM\nKARARLARI', a2, -tilt)]:
        if a <= 0: continue
        x = cx + sx; yy = y + dyy; al = int(255 * a)
        dr.line([(x, yy - 200), (x - 120, yy + 20)], fill=GOLD + (al,), width=3); dr.line([(x, yy - 200), (x + 120, yy + 20)], fill=GOLD + (al,), width=3)
        dr.rectangle([x - 150, yy + 20, x + 150, yy + 230], fill=(246, 244, 238, al), outline=GOLD + (al,), width=4)
        ls = txt.split('\n')
        for k, ln in enumerate(ls): dr.text((x, yy + 125 + (k - (len(ls) - 1) / 2) * 44), ln, font=MS('ExtraBold', 34), fill=(6, 9, 16, al), anchor='mm')
    if a3 > 0: dr.text((cx, y + 330), '=', font=MS('Black', 120), fill=(255, 255, 255, int(255 * a3 * a2 if t > 66.4 else 0)), anchor='mm')
OV = {2: ov_hutbe, 4: ov_aihm, 5: ov_timeline, 6: ov_esit}

def hook(dr, t):
    a = 1 - ap(t, 2.9, 0.4)
    if a <= 0: return
    al = int(255 * a)
    dr.rectangle([0, 600, W, 1130], fill=(6, 9, 16, int(170 * a)))
    dr.text((W / 2, 680), 'MHP’li Feti Yıldız:', font=MS('Bold', 42), fill=GOLD + (al,), anchor='mm')
    for k, ln in enumerate(['“AİHM kararlarını', 'da yerine getirmek', 'zorundadır”']):
        dr.text((W / 2, 800 + k * 108), ln, font=PFI('Bold Italic', 92), fill=WHITE + (al,), anchor='mm')

def frame(t, src):
    n = int(round(t * FPS)); i = max(j for j, s in enumerate(SCN) if s[0] <= t)
    im = bg_at(i, t)
    if i > 0 and t - SCN[i][0] < 0.6: im = Image.blend(bg_at(i - 1, t), im, ease((t - SCN[i][0]) / 0.6))
    im = im.convert('RGBA'); im.alpha_composite(GRAD)
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(ov)
    if i in OV: OV[i](dr, t)                                           # bölüm grafikleri
    # bölüm başlığı
    a = ap(t, SCN[i][0] + (0.15 if i else 3.0), 0.5); al = int(255 * a); dx = -30 * (1 - a)
    dr.text((64 + dx, 96), f'BÖLÜM {SCN[i][1]}', font=MS('Bold', 28), fill=GOLD + (al,)); dr.line([(64 + dx, 140), (64 + dx + 90 * a, 140)], fill=GOLD + (al,), width=3)
    dr.text((64 + dx, 158), SCN[i][2], font=PF('Bold', 60), fill=WHITE + (al,))
    # konuşmacı
    hd = head(src, n).resize((HS, HS), Image.LANCZOS)
    sh = Image.new('L', (W, H), 0); ImageDraw.Draw(sh).ellipse([HX + 8, HY + 14, HX + HS + 2 * RING + 8, HY + HS + 2 * RING + 14], fill=150)
    im.paste((0, 0, 0), (0, 0), sh.filter(ImageFilter.GaussianBlur(16)))
    ImageDraw.Draw(im).ellipse([HX, HY, HX + HS + 2 * RING, HY + HS + 2 * RING], fill=GOLD); im.paste(hd, (HX + RING, HY + RING), HMASK)
    hc = HX + RING + HS / 2
    dr.text((hc + 2, HY + HS + 2 * RING + 26), NAME, font=MS('ExtraBold', 32), fill=(0, 0, 0, 160), anchor='mt'); dr.text((hc, HY + HS + 2 * RING + 24), NAME, font=MS('ExtraBold', 32), fill=WHITE + (255,), anchor='mt')
    dr.text((hc, HY + HS + 2 * RING + 66), ROLE, font=MS('SemiBold', 26), fill=(214, 210, 200, 255), anchor='mt')
    caption(dr, t); hook(dr, t)
    # bölüm ilerleme çubuğu
    for j in range(8):
        x = 64 + j * 122; s = SCN[j][0]; e = SCN[j + 1][0] if j + 1 < 8 else DUR
        dr.rectangle([x, 1840, x + 110, 1846], fill=(70, 72, 80, 255)); f = np.clip((t - s) / (e - s), 0, 1)
        if f > 0: dr.rectangle([x, 1840, x + 110 * f, 1846], fill=GOLD + (255,))
    im.alpha_composite(ov)
    a = ap(t, DUR - 0.5, 0.5)
    if a > 0: im = Image.blend(im, Image.new('RGBA', (W, H), (6, 9, 16, 255)), a * 0.6)
    return im.convert('RGB')

if __name__ == '__main__':
    PV = os.environ.get('PREVIEW')
    if PV:
        for tt in [float(x) for x in PV.split(',')]:
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{tt:.3f}', '-i', SRC, '-frames:v', '1', f'{SC}/src.png'])
            frame(tt, Image.open(f'{SC}/src.png').convert('RGB')).save(f'{SC}/pv_{tt:05.1f}.jpg', quality=88)
        print('pv ok'); sys.exit()
    N = int(DUR * FPS)
    rd = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', SRC, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    wr = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', f'{SC}/v.mp4'], stdin=subprocess.PIPE)
    last = None
    for n in range(N):
        b = rd.stdout.read(720 * 1280 * 3)
        if len(b) == 720 * 1280 * 3: last = Image.frombytes('RGB', (720, 1280), b)
        wr.stdin.write(frame(n / FPS, last).tobytes())
        if n % 300 == 0: print(n, '/', N, flush=True)
    wr.stdin.close(); wr.wait(); rd.kill()
    A = f'{SC}/a.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-stream_loop', '-1', '-i', f'{D}/fon_muzigi.wav', '-filter_complex',
        f'[0:a]aresample=48000,highpass=f=80,acompressor,loudnorm=I=-16,apad=whole_dur={DUR},atrim=0:{DUR},asplit=2[v][sc];'
        f'[1:a]aresample=48000,atrim=0:{DUR},volume=-16dB,afade=t=in:d=1.5,afade=t=out:st={DUR-2}:d=2[m];'
        f'[m][sc]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=400[md];'
        f'[v][md]amix=inputs=2:normalize=0:duration=first,afade=t=out:st={DUR-0.6}:d=0.6,loudnorm=I=-14:TP=-1.5,aresample=48000', '-ar', '48000', A], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{SC}/v.mp4', '-i', A, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
                    '-t', str(DUR), '-movflags', '+faststart', f'{D}/feti_yildiz_kronik.mp4'], check=True)
    print('bitti')
