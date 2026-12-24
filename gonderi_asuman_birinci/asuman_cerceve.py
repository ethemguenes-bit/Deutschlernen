"""Asuman Birinci – 60 sn kısa versiyon, 'Çerçeve' tasarımı. 9:16.
Altyazı metinleri asuman.py'den alınır. Kullanım: python3 asuman_cerceve.py çıktı.mp4   PREVIEW=t1,t2
"""
import sys, os, subprocess
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import asuman as A

B = A.B; SC = A.SC; FD = A.FD
OUTF = sys.argv[1] if len(sys.argv) > 1 else f'{B}/asuman_cerceve.mp4'
W, H, FPS = 1080, 1920, 30
CREAM = (238, 231, 218); INK = (24, 22, 28); RED = (196, 36, 44); WHITE = (248, 246, 242); GREY = (196, 190, 182); AMBER = (236, 188, 112)
END_HOLD = 3.2

GORUS = os.environ.get('KESIT') in ('gorus', 'gorus40', 'son30')      # "Bugün 23 Aralık" cümlesinden başlayan kısa kesit
CUTS = [(0.0, 5.49), (23.55, 36.94), (37.49, 46.47), (99.87, 115.31), (149.2, 152.13), (162.71, 164.56), (166.77, 175.96)]
if GORUS: CUTS = [(0.0, 5.49), (31.0, 36.94), (102.4, 118.3), (149.2, 152.13), (158.08, 164.56), (166.77, 175.96)]
if os.environ.get('KESIT') == 'son30': CUTS = [(0.0, 5.49), (102.4, 115.31), (149.2, 152.13), (162.71, 164.56), (166.77, 175.96)]   # 60 sn videonun 30. sn sonrası + tanıtım
if os.environ.get('KESIT') == 'gorus40': CUTS = [(0.0, 5.49), (31.0, 36.94), (102.4, 118.3), (149.2, 152.13), (162.71, 164.56), (166.77, 168.4), (171.4, 175.96)]
GSUB = [(0.0, 1.6, 'Ben Eyüp Birinci.'), (1.6, 5.49, 'Antalya L Tipi Ceza İnfaz Kurumu’nda bulunan Asuman Birinci’nin eşiyim.'),
        (31.0, 33.0, 'Mide kanaması devam ediyor.'), (33.3, 35.3, 'O günkü kan değerlerine bakıyoruz,'), (35.3, 36.94, 'hemoglobini 6’ya düşmüş.'),
        (102.4, 105.6, 'Bugün, 23 Aralık’ta görüşte eşimi gördüm.'), (105.6, 108.6, 'İyice erimiş, bitmiş durumda. Kemikleri çıkmış.'),
        (108.6, 111.2, 'İyice zayıflamış, bir şey yiyip içemiyor.'), (111.2, 114.0, 'Bir haşlanmış patates istiyor, haşlanmış patates bile'),
        (114.0, 115.6, 'vermiyorlar eşime.'), (115.6, 118.3, 'İlaçlarını vermemişler. Eşim bugün onu söyledi.'),
        (149.2, 152.13, 'Eşimin yaşaması için ne gerekiyorsa yapılsın.'),
        (158.08, 160.0, 'Tedaviyi reddetmiyoruz.'), (160.0, 162.1, 'Endişelerimizin giderilmesini, tedavi edilmesini istiyoruz.'),
        (162.71, 164.56, 'Adam gibi tedavinin tamamlanmasını istiyoruz.'),
        (166.77, 168.4, 'En doğal hakkı: yaşam hakkı.'), (168.8, 171.1, 'Yaşam hakkımızı elimizden alıyorlar.'),
        (171.4, 173.0, 'Hastaneye ulaşmak bir dert,'), (173.0, 174.5, 'doktora ulaşmak bir dert,'), (174.5, 175.96, 'ilaçlara ulaşmak bir dert.')]
OFF = []; acc = 0.0
for a, b in CUTS: OFF.append((a, b, acc)); acc += b - a
CUTDUR = acc; DUR = round(CUTDUR + END_HOLD, 2); N = int(DUR * FPS)
CUT_STARTS = [o for _, _, o in OFF]
def to_edit(ts):
    for a, b, o in OFF:
        if a - 0.01 <= ts <= b + 0.01: return o + min(max(ts, a), b) - a
    return None
EXTRA = [(23.55, 25.0, 'Yemek borusu yırtılmış.'), (43.25, 46.47, 'yine ceza infaz kurumuna taburcu ettiler.'), (114.0, 115.31, 'vermiyorlar eşime.'),
         (162.71, 164.56, 'Adam gibi tedavinin tamamlanmasını istiyoruz.'), (166.77, 168.4, 'En doğal hakkı: yaşam hakkı.'),
         (102.4, 105.6, 'Bugün, 23 Aralık’ta görüşte eşimi gördüm.')]
SUBS = []
for a, b, s in A.SUB + EXTRA:
    ea, eb = to_edit(a), to_edit(b)
    if ea is not None and eb is not None and eb - ea > 0.3 and (a, b, s) not in [(23.0, 25.0, 'Yemek borusu yırtılmış.'), (43.25, 46.0, 'yine ceza infaz kurumuna taburcu ettiler.'), (103.0, 105.6, 'Bugün, 23 Aralık’ta görüşte eşimi gördüm.')]:
        SUBS.append((ea, eb, s))
if GORUS: SUBS = [(to_edit(a), to_edit(b), s_) for a, b, s_ in GSUB if to_edit(a) is not None and to_edit(b) is not None]
SUBS.sort()

@lru_cache(None)
def M(w, s):
    f = ImageFont.truetype(FD + 'Montserrat.ttf', s); f.set_variation_by_name(w); return f
@lru_cache(None)
def P(w, s, it=False):
    f = ImageFont.truetype(FD + ('PlayfairI.ttf' if it else 'Playfair.ttf'), s)
    f.set_variation_by_name(('Italic' if w == 'Regular' else w + ' Italic') if it else w); return f
ease, ap, TL, wrap = A.ease, A.ap, A.TL, A.wrap
def txt(d, xy, s, f, col, a=1.0, anchor='la', sh=True):
    if a <= 0: return
    if sh: d.text((xy[0] + 2, xy[1] + 4), s, font=f, fill=(0, 0, 0, int(170 * a)), anchor=anchor)
    d.text(xy, s, font=f, fill=col + (int(255 * a),), anchor=anchor)

# çerçeve geometrisi
FW = 930; FH = int(FW * 300 / 360); FX = (W - FW) // 2; FY = 430; MAT = 22
def frame_static():
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rectangle([FX - MAT + 12, FY - MAT + 22, FX + FW + MAT + 12, FY + FH + MAT + 22], fill=(0, 0, 0, 170))
    L.alpha_composite(sh.filter(ImageFilter.GaussianBlur(24)))
    d = ImageDraw.Draw(L)
    d.rectangle([FX - MAT, FY - MAT, FX + FW + MAT, FY + FH + MAT], fill=CREAM + (255,))
    d.rectangle([FX - 3, FY - 3, FX + FW + 2, FY + FH + 2], fill=(150, 140, 124, 255))
    return L
FRAME = frame_static()

def labels():
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    # müze etiketi: isim kartı (çerçevenin alt kenarına iliştirilmiş, göğüs hizasında)
    y = FY + FH - 40; f1 = M('ExtraBold', 40); f2 = M('Medium', 26)
    w = max(TL('EYÜP BİRİNCİ', f1), TL('Asuman Birinci’nin eşi', f2)) + 64
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sh).rectangle([FX + 30 + 6, y + 10, FX + 30 + w + 6, y + 128], fill=(0, 0, 0, 150))
    L.alpha_composite(sh.filter(ImageFilter.GaussianBlur(10))); d = ImageDraw.Draw(L)
    d.rectangle([FX + 30, y, FX + 30 + w, y + 118], fill=WHITE + (255,)); d.rectangle([FX + 30, y, FX + 30 + w, y + 8], fill=RED + (255,))
    d.text((FX + 62, y + 52), 'EYÜP BİRİNCİ', font=f1, fill=INK + (255,), anchor='lm')
    d.text((FX + 62, y + 94), 'Asuman Birinci’nin eşi', font=f2, fill=(90, 86, 92, 255), anchor='lm')
    txt(d, (W / 2, 1858), 'Video: X / @avhaticeyldz', M('Medium', 26), GREY, 0.85, anchor='mm', sh=False)
    return L
LABELS = labels()

def title(d, t):
    a_h = 1 - ap(t, 2.9, 0.4); a_t = ap(t, 3.1, 0.5)
    if a_h > 0:                                    # 0. kare kancası
        h1, h2 = ('“İyice erimiş,', 'bitmiş durumda”') if GORUS else ('“Hemoglobini', '6’ya düşmüş”')
        txt(d, (W / 2, 175), h1, P('Bold', 86, True), WHITE, a_h, anchor='mm')
        txt(d, (W / 2, 280), h2, P('Bold', 86, True), AMBER, a_h, anchor='mm')
    if a_t > 0:
        f = M('Bold', 26); s = 'ACİL TEDAVİ ÇAĞRISI'; w = TL(s, f)
        d.line([(W / 2 - w / 2 - 90, 150), (W / 2 - w / 2 - 24, 150)], fill=RED + (int(255 * a_t),), width=3)
        d.line([(W / 2 + w / 2 + 24, 150), (W / 2 + w / 2 + 90, 150)], fill=RED + (int(255 * a_t),), width=3)
        txt(d, (W / 2, 150), s, f, RED, a_t, anchor='mm', sh=False)
        txt(d, (W / 2, 250), 'Asuman Birinci', P('Bold', 96), WHITE, a_t, anchor='mm')
        txt(d, (W / 2, 345), 'eşi Eyüp Birinci anlatıyor', P('Regular', 44, True), GREY, a_t, anchor='mm')

def subtitle(d, t):
    if t >= CUTDUR: return
    for a, b, s in SUBS:
        if a <= t < b + 0.05:
            al = ap(t, a, 0.15); f = M('SemiBold', 54); fk = M('ExtraBold', 54)
            lines = wrap(s, f, 940); y0 = 1500 - (len(lines) - 1) * 36
            for k, ln in enumerate(lines):
                ws = ln.split(); tot = sum(TL(w_ + ' ', fk if w_ in A.KEY else f) for w_ in ws) - TL(' ', f); x = W / 2 - tot / 2
                for w_ in ws:
                    ff, col = (fk, AMBER) if w_ in A.KEY else (f, WHITE)
                    txt(d, (x, y0 + k * 72), w_, ff, col, al, anchor='lm'); x += TL(w_ + ' ', ff)
            return

def end_card(fr, t):
    a = ap(t, CUTDUR - 0.1, 0.6)
    if a <= 0: return
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    d.rectangle([FX, FY, FX + FW, FY + FH], fill=(14, 12, 16, int(215 * a)))
    for k, s in enumerate(['“Tedavinin', 'tamamlanmasını', 'istiyoruz.”']):
        txt(d, (W / 2, FY + FH / 2 - 120 + k * 112), s, P('Bold', 92, True), AMBER if k == 2 else WHITE, ap(t, CUTDUR + 0.1 + 0.3 * k, 0.4), anchor='mm')
    txt(d, (W / 2, 1500), 'Ailesi, Asuman Birinci’nin tedavisinin', M('Medium', 40), WHITE, ap(t, CUTDUR + 1.0, 0.4), anchor='mm')
    txt(d, (W / 2, 1556), 'tamamlanmasını istiyor.', M('Medium', 40), WHITE, ap(t, CUTDUR + 1.0, 0.4), anchor='mm')
    fr.alpha_composite(L)

def frame(t, vf):
    ci = max(k for k, s in enumerate(CUT_STARTS) if s <= t + 1e-6) if t < CUTDUR else len(CUTS) - 1
    bg = vf.resize((54, 45), Image.BILINEAR).filter(ImageFilter.GaussianBlur(3))
    s = max(W / 54, H / 45); bg = bg.resize((int(54 * s), int(45 * s)), Image.BILINEAR)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    im = Image.blend(bg, Image.new('RGB', (W, H), (16, 12, 14)), 0.72).convert('RGBA')
    im.alpha_composite(FRAME)
    z = 1.0 if ci % 2 == 0 else 1.08
    cw, ch = int(vf.width / z), int(vf.height / z); x0, y0 = (vf.width - cw) // 2, int((vf.height - ch) * 0.3)
    im.paste(vf.crop((x0, y0, x0 + cw, y0 + ch)).resize((FW, FH), Image.BILINEAR), (FX, FY))
    im.alpha_composite(LABELS)
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    title(d, t); subtitle(d, t); im.alpha_composite(L); end_card(im, t)
    out = im.convert('RGB'); a = min(1.0, (DUR - t) / 0.5)
    return out if a >= 1 else Image.blend(Image.new('RGB', (W, H)), out, max(a, 0))

if __name__ == '__main__':
    src = f'{B}/kaynak.mp4'; cut = f"{SC}/ab_cut_{os.environ.get('KESIT')}.mkv" if GORUS else f'{SC}/ab_cut60.mkv'; VW, VH = 1080, 900
    A.CUTS[:] = CUTS
    if not os.path.exists(cut):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-filter_complex',
                        A.cut_filter() + f';[cv]crop=360:300:0:142,scale={VW}:{VH}:flags=lanczos,unsharp=5:5:0.8,fps={FPS}[vo]',
                        '-map', '[vo]', '-map', '[ca]', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-c:a', 'pcm_s16le', cut], check=True)
    def frames():
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', cut, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
        last = None
        for i in range(N):
            buf = p.stdout.read(VW * VH * 3)
            if len(buf) == VW * VH * 3: last = Image.frombytes('RGB', (VW, VH), buf)
            yield i / FPS, last
        p.kill()
    if os.environ.get('PREVIEW'):
        want = [float(x) for x in os.environ['PREVIEW'].split(',')]
        for t, vf in frames():
            if any(abs(t - w) < 0.5 / FPS for w in want): frame(t, vf).save(f'{SC}/ac_{t:05.1f}.jpg', quality=85)
            if t > max(want): break
        sys.exit()
    vid = f'{SC}/acv.mp4'
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', vid], stdin=subprocess.PIPE)
    for t, vf in frames(): p.stdin.write(frame(t, vf).tobytes())
    p.stdin.close(); p.wait()
    af = (f'[0:a]aresample=48000,highpass=f=80,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-16,apad=whole_dur={DUR},asplit=2[v][sc];'
          f'[1:a]aresample=48000,atrim=end={DUR},volume=-15dB,afade=t=out:st={DUR - 2.5}:d=2.5[m0];'
          f'[m0][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[m];'
          f'[m][v]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]')
    wav = f'{SC}/acmix.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', cut, '-stream_loop', '-1', '-i', f'{B}/fon_muzigi.wav', '-filter_complex', af,
                    '-map', '[a]', '-t', str(DUR), wav], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', str(DUR), '-movflags', '+faststart', OUTF], check=True)
    print('ok', OUTF, DUR)
