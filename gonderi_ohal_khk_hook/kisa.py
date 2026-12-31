"""Kısa versiyon (~50 sn): hook + en güçlü 4 bölüm + kapanış."""
import os, subprocess, numpy as np
from PIL import Image
import kurgu as K
OUT = f'{K.D}/ohal_khk_kursuden_kisa.mp4'
# (başlangıç, bitiş, konu no, üst satır, alt satır)
CL = [(0.0, 5.21, 0, 'HAMİLE KADINLAR', 'CEZAEVİNDE DOĞUM YAPTI'),
      (54.66, 66.25, 1, "EN AZ 140 KHK'LI", 'İNTİHAR ETTİ'),
      (78.70, 86.35, 2, 'İNSANLAR KAÇIRILDI', 'ÜÇÜ HÂLÂ YOK'),
      (91.11, 97.72, 2, 'İNSANLAR KAÇIRILDI', '"NE DİRİLERİ VAR, NE ÖLÜLERİ"'),
      (66.25, 70.51, 3, '"UMURUNUZDA DEĞİL"', 'BİNLERCE KEZ ANLATTI')]
TT = [0, 1, 2, 3]

DUR = [K.HOOK] + [c[1] - c[0] for c in CL] + [K.END]
B = np.cumsum([0] + DUR)
def frame_at(t):
    if t < B[1]: return K.hook_frame(t)
    for n, c in enumerate(CL):
        if t < B[n + 2]:
            lt = t - B[n + 1]; first = [m for m, x in enumerate(CL) if x[2] == c[2]][0]
            t0 = c[0] - (lt if False else 0) if n == first else c[0] - 10          # aynı konu devam ediyorsa animasyon tekrar etmesin
            return K.main_frame(c[0] + lt, (c[2], TT, t0, c[3], c[4]))
    return K.end_frame(t - B[-2])
def render():
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{K.W}x{K.H}', '-r', '30', '-i', '-',
                          '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{K.TMP}/vk.mp4'], stdin=subprocess.PIPE)
    N = int(B[-1] * 30); first = None; pts = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]
    for fi in range(N):
        t = fi / 30; im = frame_at(t)
        for b in B[1:-1]:
            if b <= t < b + 0.15: im = Image.blend(frame_at(b - 1 / 30), im, (t - b) / 0.15)
        if first is None: first = im
        for pt in pts:
            if int(pt * 30) == fi: im.save(f'{K.TMP}/k_{pt}.jpg', quality=85)
        p.stdin.write(im.tobytes())
    for _ in range(9): p.stdin.write(first.tobytes())
    p.stdin.close(); p.wait(); return N / 30 + 0.3
def audio(Tt):
    SR = K.SR
    def rd(args): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error'] + args + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
    n = int(Tt * SR); v = np.zeros((n, 2), np.float32); af = f'aresample={SR},highpass=f=70,loudnorm=I=-16:TP=-2'
    for (a, b), st in zip([(K.HK0, K.HK1)] + [c[:2] for c in CL], B[:-2]):
        x = rd(['-ss', str(a), '-t', str(b - a), '-i', K.SRC, '-af', af + f',afade=t=in:d=0.03,afade=t=out:st={b - a - 0.06}:d=0.06'])
        i = int(st * SR); L = min(len(x), n - i); v[i:i + L] = x[:L]
    m = rd(['-i', K.MUSIC]); m = np.tile(m, (n // len(m) + 1, 1))[:n] * 0.12
    e0 = int(B[-2] * SR); m[e0:] *= 2.4; fo = int(1.2 * SR); m[-fo:] *= np.linspace(1, 0, fo)[:, None]
    tt = np.arange(int(0.7 * SR)) / SR; hit = (np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 5) * 0.6)[:, None]
    for at in (0.0, B[1], B[-2]):
        j = int(at * SR); L = min(len(hit), n - j); m[j:j + L] += hit[:L]
    (v + m).astype(np.float32).tofile(f'{K.TMP}/mk.f32')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{K.TMP}/mk.f32',
                    '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5', '-ar', str(SR), f'{K.TMP}/mk.wav'], check=True)
if __name__ == '__main__':
    if os.environ.get('ONLY'):
        for t in os.environ['ONLY'].split(','): frame_at(float(t)).save(f'{K.TMP}/ko_{t}.jpg', quality=85)
    else:
        Tt = render(); audio(Tt)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{K.TMP}/vk.mp4', '-i', f'{K.TMP}/mk.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR := K.SR), '-shortest', OUT], check=True)
        print(OUT)
