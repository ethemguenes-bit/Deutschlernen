import sys, subprocess
import numpy as np
from PIL import Image, ImageDraw
import nb_v as N, tb_v2 as TB
from yardim import W, H, FPS, eo, eio
nA, nM, nB = N.nA, N.nM, N.nB
SEG = [(0, nA(4.4)), (nA(6.95), nA(12.3)), (nA(12.6), nA(17.1)), (nA(17.1), nA(20.25)), (nA(27.6), nA(30.45)),
       (nM(7.5), nM(11.5)), (nM(16.7), nM(26.45)), (nB(36.65), nB(39.5)), (nB(44.25), nB(46.9)),
       (nB(50.3), nB(54.7)), (nB(56.85), nB(59.8)), (nB(66.7), N.DUR)]
LEN = sum(b - a for a, b in SEG); T = N.T
def orig(t):
    acc = 0
    for a, b in SEG:
        if t < acc + b - a: return a + t - acc, t - acc
        acc += b - a
    return SEG[-1][1] - 1 / FPS, 9
FINK = sum(b - a for a, b in SEG[:-1]) + (N.FIN - SEG[-1][0])
def frame(t, arr):
    Tm, local = orig(t)
    if Tm < N.FIN: N.FIN_SAVE = N.FIN
    fr = N.frame(Tm, arr).convert("RGBA")
    if 0.3 < t and local < 0.22 and Tm > 0.5:
        k = eo(local / 0.22); s = 1.05 - 0.05 * k; w, h = int(W / s), int(H / s)
        fr = fr.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
    d = ImageDraw.Draw(fr); d.rectangle((0, H - 8, W, H), fill=(0, 0, 0))
    if t < FINK: d.rectangle((0, H - 8, int(W * t / FINK), H), fill=N.YEL)
    return fr.convert("RGB")
if __name__ == "__main__":
    if len(sys.argv) > 1:
        ims = [frame(float(x), None).resize((270, 480)) for x in sys.argv[1].split(",")]
        Sx = Image.new("RGB", (270 * len(ims), 480)); [Sx.paste(im, (i * 270, 0)) for i, im in enumerate(ims)]; Sx.save(T + "prev.png"); sys.exit()
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p", T + "kisa_v.mp4"], stdin=subprocess.PIPE)
    for i in range(int(LEN * FPS)): ff.stdin.write(frame(i / FPS, None).tobytes())
    ff.stdin.close(); ff.wait()
    # audio: cut speech master, fresh music bed
    k = len(SEG); fc = [f"[1:a]asplit={k}" + "".join(f"[p{i}]" for i in range(k))]
    for i, (a, b) in enumerate(SEG):
        fc.append(f"[p{i}]atrim={a:.3f}:{b:.3f},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={b - a - 0.03:.3f}:d=0.03[c{i}]")
    mfade = FINK - (N.FIN - (nB(66.6)))
    fc.append("".join(f"[c{i}]" for i in range(k)) + f"concat=n={k}:v=0:a=1,atrim=end={LEN:.3f},asplit[vo][sc]")
    fc.append(f"[2:a]aresample=48000,atrim=end={LEN:.3f},volume=-14dB,afade=t=out:st={mfade:.3f}:d=1.0[m0];[m0][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[m]")
    ins = ["-i", T + "kisa_v.mp4", "-i", T + "speech.wav", "-i", "sevinc/music60.wav"]; lab = "[vo][m]"; j = 3
    for x in [round(i * 0.675, 3) for i in range(7)]:
        ins += ["-i", T + "tick.wav"]; fc.append(f"[{j}:a]volume=0.5,adelay={int(x*1000)}:all=1[e{j}]"); lab += f"[e{j}]"; j += 1
    acc = 0
    for a, b in SEG[:-1]:
        acc += b - a; ins += ["-i", "en/whoosh.wav"]; fc.append(f"[{j}:a]aresample=48000,lowpass=f=3000,volume=0.11,adelay={int(max(0, acc - 0.2)*1000)}:all=1[e{j}]"); lab += f"[e{j}]"; j += 1
    fc.append(f"anullsrc=r=48000:cl=stereo,atrim=end={LEN:.3f}[base];[base]{lab}amix=inputs={j}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]")
    subprocess.run(["ffmpeg", "-v", "error", "-y"] + ins + ["-filter_complex", ";".join(fc), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                    "-t", f"{LEN:.3f}", "-movflags", "+faststart", T + "kisa.mp4"], check=True)
    print(round(LEN, 2))
