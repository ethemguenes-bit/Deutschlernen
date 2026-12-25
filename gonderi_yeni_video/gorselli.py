"""Bir annenin susmayan sesi – görselli sinematik sürüm (9:16).
Kurgu ve ses ses_gostergesi.py ile aynı (71 sn). Görseller tam ekran + Ken Burns; anne sağ üstte sesle atan halkalı dairede;
güçlü anlarda anne tam kadraj. PREVIEW=t1,t2 ile kare kaydeder."""
import os, sys, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ses_gostergesi as S
from PIL import Image, ImageDraw, ImageFilter, ImageOps

W, H, FPS = S.W, S.H, S.FPS
OFF, DUR, CUTDUR = S.OFF, S.DUR, S.CUTDUR
SC = '/tmp/claude-0/s/176994638755/scratchpad/sesg'
OUT = f'{S.HERE}/bir_annenin_susmayan_sesi_gorselli.mp4'
G = {i: Image.open(f'{S.HERE}/gorseller/g{i}.png').convert('RGB') for i in range(1, 9)}
# g1 ışıkta mikrofon · g2 sarılı mikrofon · g3 bank · g4 terazi · g5 eldivenli el · g6 cezaevi koridoru · g7 bina/çit · g8 boş sofra
o = S.o
SCN = [(0.0, OFF[1], 'img', 2), (OFF[1], OFF[2], 'img', 7),
       (OFF[2], o(21.29, 2), 'vid', None), (o(21.29, 2), OFF[3], 'img', 3),
       (OFF[3], o(39.00, 3), 'vid', None), (o(39.00, 3), OFF[4], 'img', 2),
       (OFF[4], OFF[5], 'img', 1),
       (OFF[5], o(70.37, 5), 'vid', None), (o(70.37, 5), OFF[6], 'img', 5),
       (OFF[6], o(92.37, 6), 'img', 4), (o(92.37, 6), OFF[7], 'img', 6),
       (OFF[7], OFF[8], 'img', 8),
       (OFF[8], OFF[9], 'vid', None),
       (OFF[9], DUR + 1, 'img', 1)]
XF = 0.3   # geçiş
RED, WH, BG = S.RED, S.WH, S.BG
CY = 1600; S.CY = CY

# Ken Burns: her sahnede yavaş yakınlaşma, yön sırayla değişir
BASE = {k: im.resize((int(W * 1.12), int(H * 1.12)), Image.LANCZOS) for k, im in G.items()}
def kb(k, p, idx):
    b = BASE[k]; z = 1.12 - 0.10 * p if idx % 2 else 1.02 + 0.10 * p
    cw, ch = W * 1.12 / z, H * 1.12 / z
    dx = (b.width - cw) * (0.5 + (0.25 if idx % 3 == 0 else -0.25) * (p - 0.5))
    dy = (b.height - ch) * 0.5
    return b.crop((int(dx), int(dy), int(dx + cw), int(dy + ch))).resize((W, H), Image.BILINEAR)

VBG = G[7].resize((W // 4, H // 4)).filter(ImageFilter.GaussianBlur(8)).resize((W, H))
VBG = Image.blend(VBG, Image.new('RGB', (W, H), BG), 0.72)
GRAD = Image.new('L', (1, H))
for y in range(H): GRAD.putpixel((0, y), int(255 * min(1, max(0, (y - 1150) / 520)) ** 1.2 * 0.92 + 255 * max(0, (330 - y) / 330) * 0.75))
GRAD = GRAD.resize((W, H))
BLACK = Image.new('RGB', (W, H), (0, 0, 0))
CIRC = 340; CX0, CY0 = W - CIRC - 46, 236
MASK = Image.new('L', (CIRC * 4, CIRC * 4), 0); ImageDraw.Draw(MASK).ellipse([0, 0, CIRC * 4 - 1, CIRC * 4 - 1], fill=255)
MASK = MASK.resize((CIRC, CIRC), Image.LANCZOS)

def scene_at(t):
    for i, (a, b, k, g) in enumerate(SCN):
        if a <= t < b: return i
    return len(SCN) - 1

def base_img(i, t, fr):
    a, b, k, g = SCN[i]; p = (t - a) / max(0.1, b - a)
    if k == 'img': return kb(g, min(1, max(0, p)), i)
    im = VBG.copy(); seg, src = S.s_of(min(t, CUTDUR - 0.001))
    x0 = S.crop_x(src); z = 1.0 + 0.05 * p; cw = 720 / z
    v = fr.crop((int(x0 + (720 - cw) / 2), 0, int(x0 + (720 + cw) / 2), int(cw))).resize((1000, 1000), Image.BILINEAR)
    im.paste(v, (40, 300)); return im

def frame(t, fr, V, LV):
    fi = min(int(t * FPS), len(LV) - 1); lv = LV[fi]
    i = scene_at(t); a, b, k, g = SCN[i]
    im = base_img(i, t, fr)
    if i > 0 and t < a + XF:   # çapraz geçiş
        im = Image.blend(base_img(i - 1, t, fr), im, S.ease((t - a) / XF))
    im = Image.composite(BLACK, im, GRAD)
    after = t >= CUTDUR
    if after: im = Image.blend(im, BLACK, 0.45 * S.ap(t, CUTDUR, 0.6))
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    vid_scene = k == 'vid' and not (i > 0 and t < a + XF and SCN[i - 1][2] == 'img')
    if k == 'vid':
        bw = int(4 + 8 * lv); d.rectangle([40 - bw, 300 - bw, 1040 + bw - 1, 1300 + bw - 1], outline=RED + (255,), width=bw)
    # anne dairesi (görsel sahnelerinde)
    if k == 'img' and not after:
        seg, src = S.s_of(min(t, CUTDUR - 0.001)); x0 = S.crop_x(src)
        c = fr.crop((x0 + 60, 0, x0 + 660, 600)).resize((CIRC, CIRC), Image.BILINEAR)
        al = S.ease(S.ap(t, a, 0.3))
        r = int(6 + 16 * lv)
        d.ellipse([CX0 - r, CY0 - r, CX0 + CIRC + r, CY0 + CIRC + r], fill=RED + (int(110 * al),))
        d.ellipse([CX0 - 6, CY0 - 6, CX0 + CIRC + 6, CY0 + CIRC + 6], fill=WH + (int(255 * al),))
        ov.paste(Image.new('RGBA', (CIRC, CIRC), (0, 0, 0, 0)), (CX0, CY0))
        cm = Image.new('RGBA', (CIRC, CIRC)); cm.paste(c, (0, 0)); cm.putalpha(MASK.point(lambda v: int(v * al)))
        ov.alpha_composite(cm, (CX0, CY0))
    # üst bant (baştan sona)
    d.rectangle([40, 78, 60, 98], fill=RED + (255,))
    d.text((74, 88), S.TU(S.NAME), font=S.M('Black', 56), fill=WH + (255,), anchor='lm')
    d.text((40, 156), S.ROLE, font=S.M('Medium', 32), fill=(214, 214, 220, 255), anchor='lm')
    # özel anlar
    if t < OFF[1]:
        S.big_lines(d, ['BEN ARTIK', 'SUSMAYACAĞIM.'], [WH, RED], -1, t, 170, cy=1060)
    if S.STAMP <= t < OFF[4]:
        aa = S.ease(S.ap(t, S.STAMP, 0.14)); sc = 1.5 - 0.5 * aa
        f = S.AN(int(92 * sc)); s = 'AÇIKLAMA YAPTIRILMADI'; tw = S.TL(s, f)
        st = Image.new('RGBA', (int(tw + 60), int(f.size * 1.5)), (0, 0, 0, 0)); sd = ImageDraw.Draw(st)
        sd.rectangle([4, 4, st.width - 5, st.height - 5], outline=RED + (int(245 * aa),), width=9)
        sd.text((st.width / 2, st.height / 2), s, font=f, fill=RED + (int(245 * aa),), anchor='mm')
        st = st.rotate(5, expand=True, resample=Image.BICUBIC)
        ov.alpha_composite(st, (int(W / 2 - st.width / 2), int(1320 - st.height / 2)))
    if S.BIG[0] <= t < S.BIG[1]:
        S.big_lines(d, ['3 YILDIR', 'BANGIR BANGIR'], [WH, RED], S.BIG[0], t, 150, cy=CY)
    if S.COUNT[0] <= t < S.COUNT[1]:
        aa = S.ease(S.ap(t, S.COUNT[0], 1.3)); s = f'{11.5 * aa:.1f}'.replace('.', ',') + ' YIL'
        d.text((W / 2, 1080), s, font=S.AN(230), fill=RED + (255,), anchor='mm', stroke_width=6, stroke_fill=(0, 0, 0, 255))
        d.text((W / 2, 1230), 'anneye göre · cezaevinde', font=S.M('SemiBold', 36), fill=(225, 225, 230, 255), anchor='mm')
    if S.CALL[0] <= t < S.CALL_END:
        cw = 1000 / 4
        for j, lab in enumerate(S.CALL_LBL):
            on = S.ap(t, S.CALL[j], 0.25); x = 40 + cw * j
            d.rounded_rectangle([x + 8, 1350, x + cw - 8, 1420], radius=8, fill=(RED if on > 0 else (40, 40, 46)) + (int(255),))
            d.text((x + cw / 2, 1385), lab, font=S.M('Black', 24), fill=(WH if on > 0 else (150, 150, 156)) + (255,), anchor='mm')
    if after:
        aa = S.ease(S.ap(t, CUTDUR + 0.15, 0.4))
        d.text((W / 2, CY - 60), 'Sesi kısılmak istenen', font=S.M('Black', 68), fill=WH + (int(255 * aa),), anchor='mm')
        d.text((W / 2, CY + 22), 'bir anne.', font=S.M('Black', 68), fill=RED + (int(255 * aa),), anchor='mm')
        a2 = S.ease(S.ap(t, CUTDUR + 0.8, 0.4))
        d.text((W / 2, CY + 124), 'Siz de duyun.', font=S.M('SemiBold', 44), fill=(220, 220, 225, int(255 * a2)), anchor='mm')
    elif not (t < OFF[1] or S.BIG[0] <= t < S.BIG[1]):
        S.caption(d, t)
    d.rectangle([0, H - 14, int(W * t / DUR), H - 6], fill=RED + (255,))
    im = Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB')
    if S.BREAK <= t < S.BREAK + 0.16:
        im = Image.blend(im, Image.new('RGB', im.size, WH), 0.5 * (1 - S.ap(t, S.BREAK, 0.16)))
    if t > DUR - 0.5: im = Image.blend(im, BLACK, S.ap(t, DUR - 0.5, 0.5))
    return im

if __name__ == '__main__':
    cut, VW_ = f'{SC}/cut.mkv', f'{SC}/voice.wav'
    assert os.path.exists(cut) and os.path.exists(VW_), 'önce ses_gostergesi.py çalıştırılmalı'
    V, LV = S.spectrum(VW_)
    prev = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]
    dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', cut, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    nf = int(round(DUR * FPS)); fsz = 1280 * 720 * 3; last = None
    if prev:
        want = {int(p * FPS): p for p in prev}
        for f in range(nf):
            buf = dec.stdout.read(fsz)
            if len(buf) == fsz: last = Image.frombytes('RGB', (1280, 720), buf)
            if f in want: frame(f / FPS, last, V, LV).save(f'{SC}/gv_{want[f]:05.1f}.jpg', quality=85)
            if f > max(want): break
        dec.kill(); sys.exit()
    VO = f'{SC}/gv.mp4'
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                            '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', VO], stdin=subprocess.PIPE)
    for f in range(nf):
        buf = dec.stdout.read(fsz)
        if len(buf) == fsz: last = Image.frombytes('RGB', (1280, 720), buf)
        enc.stdin.write(frame(f / FPS, last, V, LV).tobytes())
        if f % 300 == 0: print(f'{f}/{nf}', flush=True)
    enc.stdin.close(); enc.wait(); dec.kill()
    IMP = f'{SC}/imp2.wav'; S.impacts(IMP, [(S.BREAK, 1.0), (S.STAMP, 0.7), (0.02, 0.6)])
    mus = '/home/user/Deutschlernen/gonderi_khk_sivil_olum/fon_muzigi.wav'
    fc = (f'[0:a]asplit=2[v][sc];'
          f'[1:a]aresample=48000,volume=-16dB,afade=t=in:d=0.6,afade=t=out:st={DUR - 1.6}:d=1.6,atrim=0:{DUR}[m];'
          f'[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[md];'
          f'[2:a]aresample=48000,volume=-9dB[fx];'
          f'[v][md][fx]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VW_, '-stream_loop', '-1', '-i', mus, '-i', IMP, '-i', VO,
                    '-filter_complex', fc, '-map', '3:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
                    '-shortest', '-movflags', '+faststart', OUT], check=True)
    print('ok', OUT)
