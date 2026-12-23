"""Asuman Birinci – eşi Eyüp Birinci'nin anlatımı. Bantlı (ciddi) tarz, 9:16.
Kullanım: python3 asuman.py çıktı.mp4      PREVIEW=t1,t2 → kareler
"""
import sys, os, subprocess
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

B = os.path.dirname(os.path.abspath(__file__))
SC = '/tmp/claude-0/s/176994638755/scratchpad'
FD = f'{SC}/kerem/fonts/'
OUTF = sys.argv[1] if len(sys.argv) > 1 else f'{B}/asuman.mp4'
W, H, FPS = 1080, 1920, 30
NAVY = (11, 18, 32); RED = (200, 30, 42); WHITE = (246, 247, 250); GREY = (170, 180, 198); AMBER = (238, 190, 110)
VY0, VH = 330, 900          # konuşmacı penceresi
END_HOLD = 3.5

# kaynak videodan kullanılan bölümler (saniye)
CUTS = [(0.0, 5.49), (9.22, 36.94), (37.49, 55.09), (99.87, 118.62), (132.04, 145.95), (149.2, 152.13), (158.08, 175.96)]
# altyazılar: kaynak zamanı, kaynak bitiş, metin
SUB = [(0.0, 1.6, 'Ben Eyüp Birinci.'),
       (1.6, 5.49, 'Antalya L Tipi Ceza İnfaz Kurumu’nda bulunan Asuman Birinci’nin eşiyim.'),
       (9.22, 13.5, 'Eşim 8 Aralık 2026 tarihinde'), (13.5, 18.5, 'kan kustuğu için hastaneye sevk edilmiş.'),
       (18.5, 23.0, 'Antalya Şehir Hastanesi’ne 11 Aralık’ta yatışı veriliyor.'), (23.0, 25.0, 'Yemek borusu yırtılmış.'),
       (25.35, 29.0, 'Böbrek yetmezliği başlamış.'), (29.0, 31.2, 'Karaciğerinde sıkıntılar oluşmuş.'), (31.2, 33.0, 'Mide kanaması devam ediyor.'),
       (33.3, 35.3, 'O günkü kan değerlerine bakıyoruz,'), (35.3, 36.94, 'hemoglobini 6’ya düşmüş.'),
       (37.49, 39.2, '15 Aralık’ta çıkardılar.'), (39.2, 43.0, 'Çıkardıkları gün, doğru dürüst tam tedavi olmadan'),
       (43.25, 46.0, 'yine ceza infaz kurumuna taburcu ettiler.'), (46.0, 49.3, 'Doktorlara söyledim: Ceza infaz kurumunda iyi bakılmıyor,'),
       (49.3, 52.0, 'yemekler iyi çıkmıyor, yiyemiyor.'), (52.0, 55.09, 'Dokuz günden beri bir şey yememiş, içmemiş.'),
       (99.87, 103.0, 'Tekrar eşimi gönderdiler.'), (103.0, 105.6, 'Bugün, 23 Aralık’ta görüşte eşimi gördüm.'),
       (105.6, 108.6, 'İyice erimiş, bitmiş durumda. Kemikleri çıkmış.'), (108.6, 111.2, 'İyice zayıflamış, bir şey yiyip içemiyor.'),
       (111.2, 114.0, 'Bir haşlanmış patates istiyor, haşlanmış patates bile'), (114.0, 115.5, 'vermiyorlar eşime.'),
       (115.6, 118.62, 'İlaçlarını vermemişler. Eşim bugün onu söyledi.'),
       (132.04, 136.0, 'İdare ve Gözlem Kurulu karar verecekmiş.'), (136.0, 138.6, 'Birkaç gün içinde ilacı vereceklermiş.'),
       (138.6, 140.0, 'Verin, biz evde bakalım.'), (140.0, 141.7, 'İnfaz hâkimliğine müracaat ediyoruz:'),
       (141.7, 144.0, 'Tedavisi evde olsun.'), (144.0, 145.95, 'Ona da izin yok.'),
       (149.2, 152.13, 'Eşimin yaşaması için ne gerekiyorsa yapılsın.'),
       (158.08, 160.0, 'Tedaviyi reddetmiyoruz.'), (160.0, 162.4, 'Endişelerimizin giderilmesini, tedavi edilmesini istiyoruz.'),
       (162.5, 164.6, 'Adam gibi tedavinin tamamlanmasını istiyoruz.'),
       (166.7, 168.4, 'En doğal hakkı: yaşam hakkı.'), (168.8, 171.1, 'Yaşam hakkımızı elimizden alıyorlar.'),
       (171.4, 173.0, 'Hastaneye ulaşmak bir dert,'), (173.0, 174.5, 'doktora ulaşmak bir dert,'), (174.5, 175.96, 'ilaçlara ulaşmak bir dert.')]
KEY = {'hemoglobini', '6’ya', 'Yemek', 'borusu', 'yırtılmış.', 'Böbrek', 'yetmezliği', 'kanaması', 'erimiş,', 'bitmiş', 'Kemikleri', 'çıkmış.',
       'yaşam', 'hakkı.', 'tamamlanmasını', 'izin', 'yok.', 'vermemişler.'}

# kaynak → kurgu zamanı
OFF = []; acc = 0.0
for a, b in CUTS: OFF.append((a, b, acc)); acc += b - a
CUTDUR = acc; DUR = round(CUTDUR + END_HOLD, 2); N = int(DUR * FPS)
def to_edit(ts):
    for a, b, o in OFF:
        if a - 0.01 <= ts <= b + 0.01: return o + min(max(ts, a), b) - a
    raise ValueError(ts)
SUBS = [(to_edit(a), to_edit(b), s) for a, b, s in SUB]
CUT_STARTS = [o for _, _, o in OFF]

@lru_cache(None)
def M(w, s):
    f = ImageFont.truetype(FD + 'Montserrat.ttf', s); f.set_variation_by_name(w); return f
def ease(x): x = max(0., min(1., x)); return 1 - (1 - x) ** 3
def ap(t, t0, d=0.4): return ease((t - t0) / d)
TL = lambda s, f: ImageDraw.Draw(Image.new('L', (1, 1))).textlength(s, font=f)
def wrap(s, f, maxw):
    out, cur = [], ''
    for w_ in s.split():
        c = (cur + ' ' + w_).strip()
        if TL(c, f) <= maxw: cur = c
        else: out.append(cur); cur = w_
    return out + [cur]
def box(d, xy, col, a=1.0): d.rectangle(xy, fill=col + (int(255 * a),))
def txt(d, xy, s, f, col, a=1.0, anchor='la', sh=True):
    if sh: d.text((xy[0] + 2, xy[1] + 3), s, font=f, fill=(0, 0, 0, int(160 * a)), anchor=anchor)
    d.text(xy, s, font=f, fill=col + (int(255 * a),), anchor=anchor)

# sabit katman: başlık, isim bandı, kaynak satırı
def static_layer():
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    f = M('ExtraBold', 28); w = TL('AİLENİN ÇAĞRISI', f)
    box(d, [60, 74, 60 + w + 36, 122], RED); txt(d, (78, 98), 'AİLENİN ÇAĞRISI', f, WHITE, anchor='lm', sh=False)
    txt(d, (60, 148), 'ASUMAN BİRİNCİ İÇİN', M('Black', 62), WHITE)
    txt(d, (60, 220), 'ACİL TEDAVİ ÇAĞRISI', M('Black', 62), RED)
    d.rectangle([0, VY0 - 6, W, VY0 - 2], fill=RED + (255,))
    # isim bandı (baştan sona)
    y = VY0 + VH + 26; f1 = M('ExtraBold', 44); w1 = TL('EYÜP BİRİNCİ', f1)
    box(d, [60, y, 60 + w1 + 50, y + 70], WHITE); box(d, [60, y, 72, y + 70], RED)
    txt(d, (92, y + 35), 'EYÜP BİRİNCİ', f1, NAVY, anchor='lm', sh=False)
    txt(d, (60, y + 84), 'Asuman Birinci’nin eşi · Antalya L Tipi Ceza İnfaz Kurumu', M('SemiBold', 28), GREY)
    txt(d, (60, 1846), 'Video: X / @avhaticeyldz', M('Medium', 26), GREY)
    return L
STATIC = static_layer()
GLOW = Image.new('RGBA', (W, H), (0, 0, 0, 0))
ImageDraw.Draw(GLOW).rectangle([0, VY0, W, VY0 + VH], outline=(0, 0, 0, 0))

def subtitle(d, t):
    for a, b, s in SUBS:
        if a <= t < b + 0.05:
            al = min(ap(t, a, 0.15), 1.0); f = M('Bold', 58); fk = M('ExtraBold', 58)
            lines = wrap(s, f, 960); y = 1440
            for k, ln in enumerate(lines):
                x = 60
                for w_ in ln.split():
                    ff, col = (fk, AMBER) if w_ in KEY else (f, WHITE)
                    txt(d, (x, y + k * 76), w_, ff, col, al); x += TL(w_ + ' ', ff)
            return

def hook(d, t):                 # 0. kare: güçlü alıntı, ilk 3 sn
    a = 1 - ap(t, 2.8, 0.4)
    if a <= 0: return
    L = [('“Mide kanaması devam ediyor,', WHITE), ('hemoglobini 6’ya düşmüş.”', AMBER)]
    y = VY0 + VH - 190
    box(d, [0, y - 30, W, y + 150], (8, 12, 22), 0.78 * a)
    for k, (s, c) in enumerate(L): txt(d, (W / 2, y + 30 + k * 72), s, M('ExtraBold', 52), c, a, anchor='mm')

def end_card(d, t):
    a = ap(t, CUTDUR - 0.1, 0.6)
    if a <= 0: return
    box(d, [0, 0, W, H], NAVY, 0.88 * a)
    L = [('“Tedavinin', WHITE), ('tamamlanmasını', WHITE), ('istiyoruz.”', RED)]
    for k, (s, c) in enumerate(L): txt(d, (W / 2, 760 + k * 120), s, M('Black', 96), c, ap(t, CUTDUR + 0.1 + 0.3 * k, 0.4), anchor='mm')
    txt(d, (W / 2, 1150), 'Eyüp Birinci, Asuman Birinci’nin eşi', M('SemiBold', 36), GREY, ap(t, CUTDUR + 1.0, 0.4), anchor='mm')

BG = Image.new('RGB', (W, H), NAVY)
def frame(t, vf):
    im = BG.copy()
    ci = max(k for k, s in enumerate(CUT_STARTS) if s <= t + 1e-6) if t < CUTDUR else len(CUTS) - 1
    z = 1.0 if ci % 2 == 0 else 1.07              # atlama kesmelerini gizlemek için dönüşümlü yakınlık
    if z != 1.0:
        cw, ch = int(W / z), int(VH / z); x0, y0 = (W - cw) // 2, int((VH - ch) * 0.35)
        vf = vf.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, VH), Image.BILINEAR)
    im.paste(vf, (0, VY0)); fr = im.convert('RGBA')
    if t >= CUTDUR: fr = Image.blend(fr, fr.filter(ImageFilter.GaussianBlur(10)), ap(t, CUTDUR, 0.5))
    fr.alpha_composite(STATIC)
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    hook(d, t); subtitle(d, t); end_card(d, t)
    fr.alpha_composite(L)
    out = fr.convert('RGB')
    a = min(1.0, (DUR - t) / 0.5)
    return out if a >= 1 else Image.blend(Image.new('RGB', (W, H)), out, max(a, 0))

def cut_filter(src_idx=0):
    v, a = [], []
    for k, (s, e) in enumerate(CUTS):
        v.append(f'[{src_idx}:v]trim={s}:{e},setpts=PTS-STARTPTS[v{k}]')
        a.append(f'[{src_idx}:a]atrim={s}:{e},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={e - s - 0.04}:d=0.04[a{k}]')
    n = len(CUTS)
    return ';'.join(v + a + [''.join(f'[v{k}][a{k}]' for k in range(n)) + f'concat=n={n}:v=1:a=1[cv][ca]'])

if __name__ == '__main__':
    src = f'{B}/kaynak.mp4'; cut = f'{SC}/ab_cut.mp4'
    if not os.path.exists(cut):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-filter_complex',
                        cut_filter() + f';[cv]crop=360:300:0:142,scale={W}:{VH}:flags=lanczos,unsharp=5:5:0.8,fps={FPS}[vo]',
                        '-map', '[vo]', '-map', '[ca]', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-c:a', 'pcm_s16le', cut.replace('.mp4', '.mkv')], check=True)
        os.rename(cut.replace('.mp4', '.mkv'), cut)
    def frames():
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', cut, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
        last = None
        for i in range(N):
            buf = p.stdout.read(W * VH * 3)
            if len(buf) == W * VH * 3: last = Image.frombytes('RGB', (W, VH), buf)
            yield i / FPS, last
    if os.environ.get('PREVIEW'):
        want = [float(x) for x in os.environ['PREVIEW'].split(',')]
        for t, vf in frames():
            if any(abs(t - w) < 0.5 / FPS for w in want): frame(t, vf).save(f'{SC}/as_{t:05.1f}.jpg', quality=85)
            if t > max(want): break
        sys.exit()
    vid = f'{SC}/asv.mp4'
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', vid], stdin=subprocess.PIPE)
    for t, vf in frames(): p.stdin.write(frame(t, vf).tobytes())
    p.stdin.close(); p.wait()
    af = (f'[0:a]aresample=48000,highpass=f=80,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-16,apad=whole_dur={DUR},asplit=2[v][sc];'
          f'[1:a]aresample=48000,atrim=end={DUR},volume=-15dB,afade=t=out:st={DUR - 2.5}:d=2.5[m0];'
          f'[m0][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[m];'
          f'[m][v]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]')
    wav = f'{SC}/asmix.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', cut, '-stream_loop', '-1', '-i', f'{B}/fon_muzigi.wav', '-filter_complex', af,
                    '-map', '[a]', '-t', str(DUR), wav], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', str(DUR), '-movflags', '+faststart', OUTF], check=True)
    print('ok', OUTF, DUR)
