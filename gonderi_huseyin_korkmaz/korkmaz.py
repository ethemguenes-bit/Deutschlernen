"""Hüseyin Korkmaz – "Ülkem için üzgünüm" (Bantlı tarz, kısa örnek).
SRC, FONTS, MUSIC, WORK ortam değişkenleri. PREVIEW=t1,t2 → örnek kareler."""
import os, subprocess, numpy as np
from concurrent.futures import ProcessPoolExecutor
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
E = os.environ; HERE = os.path.dirname(os.path.abspath(__file__))
SRC, FD, MUSIC, SC = E['SRC'], E['FONTS'], E['MUSIC'], E['WORK']
OUT = f'{HERE}/huseyin_korkmaz_ulkem_icin_uzgunum.mp4'
W, H, FPS, SR = 1080, 1920, 30, 48000
RED, WH, GR = (226, 35, 45), (255, 255, 255), (125, 128, 138)
KEYS = {'üzgünüm.', 'ilkesel', 'tercihlerimin', 'sonucunu'}
@lru_cache(None)
def F(n, s, v=None):
    f = ImageFont.truetype(f'{FD}/{n}', s)
    if v: f.set_variation_by_name(v)
    return f
AN = lambda s: F('Anton-Regular.ttf', s); M = lambda v, s: F('Montserrat.ttf', s, v)
ap = lambda t, a, d: float(np.clip((t - a) / d, 0, 1))
# (kaynak başı, sonu, yakınlık, altyazı grupları: satırlar -> (kelime, kaynak saniyesi))
SEG = [
 (0.0, 1.42, 1.0, [[[('Ülkem', 0), ('için', .28), ('üzgünüm.', .46)]]]),
 (22.08, 31.25, 1.0, [
  [[('Herkes', 22.18), ('kendi', 22.9), ('dünyasında', 23.26)], [('esasında', 23.96), ('tercihini', 24.62), ('yaşıyor', 25.24)]],
  [[('benim', 25.62), ('gözümde.', 25.82)]],
  [[('Ben', 26.32), ('bir', 27.26), ('polis', 27.46), ('olarak', 27.78)], [('kendi', 27.92), ('ilkesel', 28.26)]],
  [[('tercihlerimin', 29.68)], [('sonucunu', 30.28), ('yaşıyorum.', 30.66)]]])]
T = []; t = 0.0
for a, b, z, g in SEG: T.append((a, b, z, g, t, t + b - a)); t += b - a
END0 = t; DUR = round(END0 + 4.2, 2)
CX, CY, CS = 350, 0, 900; WX, WY, WW = 40, 380, 1000   # kaynaktaki sarı bant kadraj dışında

def extract():
    for i, s in enumerate(T):
        d = f'{SC}/c{i}'; os.makedirs(d, exist_ok=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(s[0]), '-t', str(s[1] - s[0] + .1), '-i', SRC,
                        '-vf', f'fps={FPS},crop={CS}:{CS}:{CX}:{CY}', '-q:v', '2', f'{d}/%05d.jpg'], check=True)
def src(t):
    i = next((i for i, s in enumerate(T) if t < s[5]), len(T) - 1); s = T[i]; d = f'{SC}/c{i}'
    k = min(int(round((min(t, s[5]) - s[4]) * FPS)), len(os.listdir(d)) - 1)
    im = Image.open(f'{d}/{k + 1:05d}.jpg').convert('RGB')
    z = s[2] + 0.05 * ap(t, s[4], 9); c = CS / z; x = (CS - c) * .5; y = (CS - c) * .2
    return im.resize((WW, WW), Image.LANCZOS, box=(x, y, x + c, y + c)), s

def frame(t):
    im, s = src(t)
    bg = im.resize((90, 160)).filter(ImageFilter.GaussianBlur(5)).resize((W, H), Image.BICUBIC)
    base = ImageEnhance.Brightness(bg).enhance(.25); d = ImageDraw.Draw(base)
    d.text((W / 2, 92), 'HÜSEYİN KORKMAZ · SON RÖPORTAJINDAN', font=M('Bold', 30), fill=RED, anchor='mm')
    d.text((W / 2, 205), '"ÜLKEM İÇİN ÜZGÜNÜM"', font=AN(104), fill=WH, anchor='mm')
    d.text((W / 2, 315), '“Kendi ilkesel tercihlerimin sonucunu yaşıyorum”', font=M('SemiBold', 34), fill=(220, 220, 226), anchor='mm')
    d.rectangle((WX - 5, WY - 5, WX + WW + 4, WY + WW + 4), fill=WH); base.paste(im, (WX, WY))
    x0, y0 = 40, 1400; d.rectangle((x0, y0, x0 + 700, y0 + 108), fill=(0, 0, 0)); d.rectangle((x0, y0, x0 + 10, y0 + 108), fill=RED)
    d.text((x0 + 32, y0 + 12), 'Hüseyin Korkmaz', font=M('Black', 42), fill=WH)
    d.text((x0 + 32, y0 + 64), 'Eski polis · 17 Aralık soruşturması', font=M('Medium', 27), fill=(215, 215, 220))
    d.text((W - 40, 1424), 'Görüntü: BOLD', font=M('Medium', 24), fill=(170, 172, 180), anchor='ra')
    if t < END0:
        st = s[0] + t - s[4]; g = [g for g in s[3] if g[0][0][1] <= st + .1] or s[3][:1]
        f = M('ExtraBold', 62)
        for li, line in enumerate(g[-1]):
            x = W / 2 - d.textlength(' '.join(w for w, _ in line), font=f) / 2
            for w, ws in line:
                col = GR if st + .04 < ws else RED if w in KEYS else WH
                d.text((x, 1590 + li * 82), w, font=f, fill=col, stroke_width=3, stroke_fill=(0, 0, 0)); x += d.textlength(w + ' ', font=f)
    else:
        base = Image.blend(base, Image.new('RGB', (W, H)), ap(t, END0, .35)); ov = Image.new('RGBA', (W, H)); o = ImageDraw.Draw(ov)
        for dl, y, tx, f, c in [(.2, 760, 'ÜLKEM İÇİN', AN(150), WH), (.5, 940, 'ÜZGÜNÜM.', AN(150), RED),
                                (1.1, 1120, 'Hüseyin Korkmaz', M('Bold', 46), WH),
                                (1.3, 1185, 'Ocak 2025’te hayatını kaybetti.', M('Medium', 34), (205, 205, 212)),
                                (1.7, 1300, 'Bu söz sana ne düşündürüyor?', M('SemiBold', 38), WH)]:
            b = ap(t, END0 + dl, .3); o.text((W / 2, y + 20 * (1 - b)), tx, font=f, fill=c + (int(255 * b),), anchor='mm')
        base = base.convert('RGBA'); base.alpha_composite(ov); base = base.convert('RGB')
    return base

def part(a):
    i, k0, k1 = a; v = f'{SC}/p{i}.mp4'
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
        '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-threads', '1', '-pix_fmt', 'yuv420p', v], stdin=subprocess.PIPE)
    for k in range(k0, k1): p.stdin.write(frame(k / FPS).tobytes())
    p.stdin.close(); assert p.wait() == 0
    return v

if __name__ == '__main__':
    extract()
    if E.get('PREVIEW'):
        for x in E['PREVIEW'].split(','): frame(float(x)).save(f'{SC}/pv_{float(x):05.1f}.jpg')
        print(DUR); raise SystemExit
    n = round(DUR * FPS); b = np.linspace(0, n, 5).astype(int)
    with ProcessPoolExecutor(4) as ex: vs = list(ex.map(part, [(i, int(b[i]), int(b[i + 1])) for i in range(4)]))
    open(f'{SC}/l.txt', 'w').write(''.join(f"file '{v}'\n" for v in vs))
    fc = ''.join(f"[0:a]atrim={s[0]}:{s[1]},asetpts=PTS-STARTPTS,aresample={SR},aformat=channel_layouts=mono,highpass=f=80,"
                 f"afade=t=in:d=0.02,afade=t=out:st={s[1] - s[0] - .06:.2f}:d=0.06[a{i}];" for i, s in enumerate(T))
    fc += f"[a0][a1]concat=n=2:v=0:a=1,loudnorm=I=-16:TP=-2,aresample={SR},apad=whole_dur={DUR}[sp];"
    fc += (f"[1:a]aresample={SR},aformat=channel_layouts=mono,atrim=2:{2 + DUR},asetpts=PTS-STARTPTS,loudnorm=I=-20,aresample={SR},"
           f"volume='if(lt(t,{END0}),0.28,0.28+0.6*min(1,(t-{END0})/1.5))':eval=frame[m];")
    fc += f"[sp][m]amix=2:normalize=0,afade=t=out:st={DUR - .8}:d=0.8,loudnorm=I=-14:TP=-1.5:LRA=9,aresample={SR}[o]"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-i', MUSIC, '-f', 'concat', '-safe', '0', '-i', f'{SC}/l.txt', '-filter_complex', fc,
        '-map', '2:v', '-map', '[o]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', str(DUR), '-movflags', '+faststart', OUT], check=True)
    print('ok', DUR)
