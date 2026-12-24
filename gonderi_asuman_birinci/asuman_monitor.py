"""Asuman Birinci – Tasarım 16 (Monitör). 60 sn kurgu (asuman_cerceve.py ile aynı kesitler). 9:16.
Kullanım: python3 asuman_monitor.py çıktı.mp4      PREVIEW=t1,t2 → kareler
"""
import sys, os, math, subprocess, wave
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
_argv = sys.argv; sys.argv = sys.argv[:1]
import asuman_cerceve as C
sys.argv = _argv

B, SC, FD = C.B, C.SC, C.FD
OUTF = sys.argv[1] if len(sys.argv) > 1 else f'{B}/asuman_monitor.mp4'
W, H, FPS = 1080, 1920, 30
BG = (4, 14, 16); GRID = (10, 34, 36); GR = (60, 255, 150); AM = (255, 190, 60); RD = (255, 70, 80); TX = (232, 255, 242); MUTE = (110, 160, 140)
CUTDUR = C.CUTDUR; END_HOLD = 3.4; DUR = round(CUTDUR + END_HOLD, 2); N = int(DUR * FPS)
SUBS = C.SUBS; CUT_STARTS = C.CUT_STARTS

@lru_cache(None)
def MS(w, s):
    f = ImageFont.truetype(FD + 'Montserrat.ttf', s); f.set_variation_by_name(w); return f
@lru_cache(None)
def CR(s, b=True): return ImageFont.truetype(FD + ('CourierPrime-Bold.ttf' if b else 'CourierPrime-Regular.ttf'), s)
def ease(x): x = max(0., min(1., x)); return 1 - (1 - x) ** 3
def ap(t, t0, d=0.3): return ease((t - t0) / d)
TL = lambda s, f: ImageDraw.Draw(Image.new('L', (1, 1))).textlength(s, font=f)
def txt(d, xy, s, f, col, a=1.0, anchor='la'):
    if a > 0: d.text(xy, s, font=f, fill=col + (int(255 * a),), anchor=anchor)

# geometri
VX, VY, VW, VH = 60, 470, 960, 800            # konuşmacı penceresi (kaynak 360x300 → 1.2 oran)
EY0, EY1 = 330, 450                           # EKG şeridi
BY0 = 1300; BW, BH, BG_ = 306, 128, 21          # değer kutuları 3x2
# kutular: (etiket, değer, renk, konuşmada geçtiği an)
def at(src):                                   # kaynak zamanı → kurgu zamanı
    v = C.to_edit(src); assert v is not None, src; return v
if C.GORUS:                                    # kısa kesit: tablo, kancadan sonra hızlıca dolar
    BT = [3.1, 3.4, 3.7, 4.0, 4.3, at(162.8)] if os.environ.get('KESIT') == 'son30' else [3.1, 3.4, 3.7, at(31.1), at(35.4), at(162.8)]   # özet + konuşmada geçtikçe
else:
    BT = [at(23.6), at(25.4), at(29.1), at(31.3), at(35.4), at(39.3)]
BOX = [('YEMEK BORUSU', 'YIRTIK', AM, BT[0]), ('BÖBREK', 'YETMEZLİK', AM, BT[1]), ('KARACİĞER', 'SORUNLAR', AM, BT[2]),
       ('MİDE KANAMASI', 'DEVAM EDİYOR', RD, BT[3]), ('HEMOGLOBİN', '6', RD, BT[4]), ('TEDAVİ', 'TAMAMLANMADI', RD, BT[5])]
ALARM = BOX[4][3]
BEAT = 0.86                                     # sn / atım

# ---------- sabit katman ----------
def static():
    L = Image.new('RGBA', (W, H), BG + (255,)); d = ImageDraw.Draw(L)
    for x in range(0, W, 40): d.line([(x, 0), (x, H)], fill=GRID, width=1)
    for y in range(0, H, 40): d.line([(0, y), (W, y)], fill=GRID, width=1)
    d.ellipse([60, 92, 80, 112], fill=RD)
    txt(d, (94, 102), 'HASTA MAHPUS · ACİL TEDAVİ ÇAĞRISI', MS('Bold', 30), GR, anchor='lm')
    txt(d, (60, 136), 'Asuman Birinci', MS('ExtraBold', 82), TX)
    txt(d, (62, 240), 'Antalya L Tipi Ceza İnfaz Kurumu · eşinin aktardığı bilgiler', MS('Medium', 29), MUTE)
    d.rectangle([VX - 4, VY - 4, VX + VW + 3, VY + VH + 3], outline=GR + (255,), width=3)
    for i, (k, v, c, _) in enumerate(BOX):
        x = 60 + (i % 3) * (BW + BG_); y = BY0 + (i // 3) * (BH + 18)
        d.rectangle([x, y, x + BW, y + BH], outline=(30, 70, 66), width=2)
        txt(d, (x + 18, y + 18), k, MS('Bold', 24), (60, 100, 92))
        txt(d, (x + 18, y + 64), '— —', CR(40), (40, 80, 74))
    txt(d, (60, 1872), 'Video: X / @avhaticeyldz', MS('Medium', 24), MUTE, anchor='lm')
    txt(d, (W - 60, 1872), 'Bilgiler eşi Eyüp Birinci’nin anlatımıdır', MS('Medium', 24), MUTE, anchor='rm')
    return L
STATIC = static()

def ecg_y(ph):
    if 0.30 < ph < 0.33: return -14
    if 0.33 < ph < 0.36: return 50
    if 0.36 < ph < 0.40: return -58
    if 0.40 < ph < 0.43: return 14
    if 0.55 < ph < 0.65: return -10 * math.sin((ph - 0.55) / 0.1 * math.pi)
    return 0
def ecg(fr, t):
    beat = BEAT * (1.0 if t < CUTDUR else 1.0 + 0.9 * ap(t, CUTDUR, 2.5))
    alarm = ALARM <= t < ALARM + 2.0
    col = RD if alarm else GR
    head = (t / beat * 360) % W                  # tarama başı
    L = Image.new('RGBA', (W, EY1 - EY0 + 40), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    mid = (EY1 - EY0) / 2 + 20; pts = []
    for x in range(0, W, 3):
        dx = (head - x) % W                     # tarama başının ne kadar gerisinde
        tt = t - dx / 360 * beat
        pts.append((x, mid + ecg_y((tt / beat) % 1.0) * 1.0))
    for i in range(len(pts) - 1):
        dx = (head - pts[i][0]) % W
        if dx < 30: continue                    # tarama boşluğu
        a = max(0.15, 1 - dx / W)
        d.line([pts[i], pts[i + 1]], fill=col + (int(255 * a),), width=5)
    fr.alpha_composite(L.filter(ImageFilter.GaussianBlur(6)), (0, EY0 - 20)); fr.alpha_composite(L, (0, EY0 - 20))
    d = ImageDraw.Draw(fr)
    bpm = 'BPM  70' if t < CUTDUR else f'BPM  {int(70 - 30 * ap(t, CUTDUR, 2.5))}'
    txt(d, (W - 60, EY0 - 4), bpm, CR(30), col, anchor='rm')
    if alarm and int(t * 4) % 2 == 0:
        d.ellipse([60, EY0 - 14, 80, EY0 + 6], fill=RD); txt(d, (92, EY0 - 4), 'ALARM', CR(30), RD, anchor='lm')

def boxes(fr, t):
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    for i, (k, v, c, t0) in enumerate(BOX):
        a = ap(t, t0, 0.25)
        if a <= 0: continue
        x = 60 + (i % 3) * (BW + BG_); y = BY0 + (i // 3) * (BH + 18)
        blink = 1.0 if t - t0 > 1.2 else (0.55 + 0.45 * (int((t - t0) * 6) % 2))
        d.rectangle([x, y, x + BW, y + BH], fill=tuple(int(BG[j] * 0.8 + c[j] * 0.2) for j in range(3)) + (int(255 * a),), outline=c + (int(255 * a * blink),), width=3)
        txt(d, (x + 18, y + 18), k, MS('Bold', 24), c, a)
        if len(v) < 3: txt(d, (x + 18, y + BH - 12), v, MS('Black', 78), TX, a, anchor='ls')
        else:
            sz = 40
            while TL(v, MS('ExtraBold', sz)) > BW - 36: sz -= 2
            txt(d, (x + 18, y + 70), v, MS('ExtraBold', sz), TX, a)
    fr.alpha_composite(L)

def name_tag(d):
    y = VY + VH - 108; f1 = MS('ExtraBold', 38); f2 = MS('Medium', 24)
    w = max(TL('EYÜP BİRİNCİ', f1), TL('Asuman Birinci’nin eşi', f2)) + 52
    d.rectangle([VX, y, VX + w, y + 108], fill=(4, 14, 16, 225)); d.rectangle([VX, y, VX + 8, y + 108], fill=GR + (255,))
    txt(d, (VX + 28, y + 36), 'EYÜP BİRİNCİ', f1, TX, anchor='lm'); txt(d, (VX + 28, y + 80), 'Asuman Birinci’nin eşi', f2, MUTE, anchor='lm')

def hook(d, t):
    a = 1 - ap(t, 2.9, 0.35)
    if a <= 0: return
    x0, y = 60, BY0                                # boş kutu alanının üstünde, yüzden uzak
    d.rectangle([x0, y, W - 60, y + 274], fill=(30, 4, 8, int(255 * a)), outline=RD + (int(255 * a),), width=4)
    if C.GORUS:
        txt(d, (x0 + 34, y + 30), '23 ARALIK · GÖRÜŞ', MS('Bold', 34), AM, a)
        txt(d, (x0 + 34, y + 84), '“İyice erimiş,', MS('ExtraBold', 62), TX, a)
        txt(d, (x0 + 34, y + 156), 'bitmiş durumda”', MS('ExtraBold', 62), RD, a)
        txt(d, (W - 94, y + 238), 'eşi Eyüp Birinci', MS('Medium', 28), MUTE, a, anchor='rs')
        return
    txt(d, (x0 + 34, y + 30), 'HEMOGLOBİN', MS('Bold', 34), RD, a)
    txt(d, (x0 + 30, y + 250), '6', MS('Black', 210), TX, a, anchor='ls')
    txt(d, (x0 + 210, y + 150), '’ya düştü', MS('ExtraBold', 64), TX, a)
    txt(d, (x0 + 214, y + 214), 'eşi Eyüp Birinci’nin aktardığına göre', MS('Medium', 30), MUTE, a)

def subtitle(d, t):
    if t >= CUTDUR: return
    for a0, b0, s in SUBS:
        if a0 <= t < b0 + 0.05:
            f = CR(46); lines = C.wrap(s, f, 960); y = 1665 if len(lines) > 1 else 1695
            for k, ln in enumerate(lines[:3]):
                txt(d, (W / 2, y + k * 58), ln, f, TX, ap(t, a0, 0.12), anchor='mm')
            return

def end_card(fr, t):
    a = ap(t, CUTDUR - 0.1, 0.5)
    if a <= 0: return
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    d.rectangle([VX, VY, VX + VW, VY + VH], fill=BG + (int(230 * a),))
    for k, s in enumerate(['“Tedavinin', 'tamamlanmasını', 'istiyoruz.”']):
        txt(d, (W / 2, VY + 260 + k * 100), s, MS('ExtraBold', 82), GR if k == 2 else TX, ap(t, CUTDUR + 0.2 + 0.3 * k, 0.3), anchor='mm')
    txt(d, (W / 2, VY + 600), '— Eyüp Birinci, Asuman Birinci’nin eşi', MS('Medium', 32), MUTE, ap(t, CUTDUR + 1.1, 0.3), anchor='mm')
    fr.alpha_composite(L)

def frame(t, vf):
    fr = STATIC.copy()
    ci = max(k for k, s in enumerate(CUT_STARTS) if s <= t + 1e-6) if t < CUTDUR else len(CUT_STARTS) - 1
    z = 1.0 if ci % 2 == 0 else 1.07
    cw, ch = int(vf.width / z), int(vf.height / z); x0, y0 = (vf.width - cw) // 2, int((vf.height - ch) * 0.3)
    v = vf.crop((x0, y0, x0 + cw, y0 + ch)).resize((VW, VH), Image.BILINEAR)
    v = Image.blend(v, Image.new('RGB', v.size, (0, 40, 30)), 0.10)          # monitör tonu
    fr.paste(v, (VX, VY))
    sl = Image.new('RGBA', (VW, VH), (0, 0, 0, 0)); sd = ImageDraw.Draw(sl)     # ince tarama çizgileri
    for yy in range(0, VH, 4): sd.line([(0, yy), (VW, yy)], fill=(0, 0, 0, 22))
    fr.alpha_composite(sl, (VX, VY))
    if ALARM <= t < ALARM + 0.5:                                             # alarm anında kırmızı kenar parlaması
        g = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(g).rectangle([0, 0, W - 1, H - 1], outline=RD + (int(200 * (1 - (t - ALARM) / 0.5)),), width=26)
        fr.alpha_composite(g.filter(ImageFilter.GaussianBlur(14)))
    ecg(fr, t); boxes(fr, t)
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    name_tag(d); subtitle(d, t); hook(d, t); fr.alpha_composite(L); end_card(fr, t)
    out = fr.convert('RGB'); a = min(1.0, (DUR - t) / 0.6)
    return out if a >= 1 else Image.blend(Image.new('RGB', (W, H)), out, max(a, 0))

def sfx_track(path):                              # monitör bipleri + alarm (48 kHz mono)
    sr = 48000; y = np.zeros(int(DUR * sr), np.float32)
    def tone(t0, f, d, amp):
        n = int(d * sr); i0 = int(t0 * sr)
        if i0 >= len(y): return
        tt = np.arange(n) / sr; env = np.minimum(1, tt / 0.005) * np.minimum(1, (d - tt) / 0.02)
        seg = (np.sin(2 * np.pi * f * tt) * env * amp).astype(np.float32); y[i0:i0 + n] += seg[:len(y) - i0]
    t = 0.35 * BEAT
    while t < DUR - 0.8:
        beat = BEAT if t < CUTDUR else BEAT * (1 + 0.9 * min(1, (t - CUTDUR) / 2.5))
        tone(t, 1000, 0.07, 0.10); t += beat
    for k in range(4): tone(ALARM + k * 0.25, 1400 if k % 2 == 0 else 1100, 0.14, 0.12)
    for _, _, _, t0 in BOX: tone(t0, 660, 0.06, 0.08)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())

if __name__ == '__main__':
    cut = f"{SC}/ab_cut_{os.environ.get('KESIT')}.mkv" if C.GORUS else f'{SC}/ab_cut60.mkv'; VW0, VH0 = 1080, 900
    def frames():
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', cut, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
        last = None
        for i in range(N):
            buf = p.stdout.read(VW0 * VH0 * 3)
            if len(buf) == VW0 * VH0 * 3: last = Image.frombytes('RGB', (VW0, VH0), buf)
            yield i / FPS, last
        p.kill()
    if os.environ.get('PREVIEW'):
        want = [float(x) for x in os.environ['PREVIEW'].split(',')]
        for t, vf in frames():
            if any(abs(t - w) < 0.5 / FPS for w in want): frame(t, vf).save(f'{SC}/am_{t:05.1f}.jpg', quality=85)
            if t > max(want): break
        sys.exit()
    vid = f'{SC}/amv.mp4'
    if not os.environ.get('AUDIO_ONLY'):
      p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', vid], stdin=subprocess.PIPE)
      for t, vf in frames(): p.stdin.write(frame(t, vf).tobytes())
      p.stdin.close(); p.wait()
    sfx = f'{SC}/am_sfx.wav'; sfx_track(sfx)
    af = (f'[0:a]aresample=48000,highpass=f=80,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-16,apad=whole_dur={DUR},asplit=2[v][sc];'
          f'[1:a]aresample=48000,atrim=end={DUR},volume=-17dB,afade=t=out:st={DUR - 2.5}:d=2.5[m0];'
          f'[m0][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[m];'
          f'[2:a]aresample=48000,volume=0.5[s];'
          f'[v][m][s]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]')
    wav = f'{SC}/ammix.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', cut, '-stream_loop', '-1', '-i', f'{B}/fon_muzigi.wav', '-i', sfx, '-filter_complex', af,
                    '-map', '[a]', '-t', str(DUR), wav], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', str(DUR), '-movflags', '+faststart', OUTF], check=True)
    print('ok', OUTF, DUR)
