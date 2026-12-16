import sys, subprocess
from PIL import Image, ImageDraw
import op_v as O
from yardim import F, W, H, FPS, eio, ap
O.DUR = 1e9  # disable built-in progress bar / fade
v = O.v; L = O.L; YEL, WHITE, RED = O.YEL, O.WHITE, O.RED
HOLD = 0.7
VIDS = {
    1: dict(seg=[(v(3.92), v(17.05))], top=("AK PARTİ'NİN İÇİNDEN", "SERT ELEŞTİRİLER"), tail="DEVAMI 2. BÖLÜMDE →"),
    2: dict(seg=[(v(3.92), v(9.65)), (v(17.25), v(24.0)), (v(24.45), v(27.0))], top=("AK PARTİLİ ESKİ BAKAN:", "“SİSTEM BOZUK!”"), tail="DEVAMI 3. BÖLÜMDE →"),
    3: dict(seg=[(v(25.45), v(33.6)), (v(36.95), v(41.3)), (v(45.85), v(48.6))], top=("OSMAN PEPE'YE", "SORULARIMIZ VAR"), tail=None),
    4: dict(seg=[(v(3.92), v(48.6))], top=("AK PARTİ'NİN İÇİNDEN", "SERT ELEŞTİRİLER"), tail=None),
}
BOOM = [2.63, 10.95, 13.95, 16.25, 18.35, 20.9, 22.65]
WH = [3.9, 10.0, 13.05, 15.3, 17.4, 19.95, 21.7, 24.6, 27.45, 31.0, 34.05, 37.1, 41.85]
def mapt(seg, x):  # original VO time -> new time, or None
    T = x + L; acc = 0
    for a, b in seg:
        if a <= T < b: return acc + T - a
        acc += b - a
    return None
def total(seg): return sum(b - a for a, b in seg) + HOLD
def orig(seg, t):
    acc = 0
    for a, b in seg:
        if t < acc + (b - a): return a + t - acc, (t - acc < 0.25 and acc > 0)
        acc += b - a
    a, b = seg[-1]; return b - 1 / FPS, False
def frame(cfg, t):
    D = total(cfg["seg"]); T, cut = orig(cfg["seg"], t); fr = O.frame(T).convert("RGBA")
    if cut:  # settle-in zoom at our own cut points
        k = (t - sum(b - a for a, b in cfg["seg"][:[i for i, (a, b) in enumerate(cfg["seg"]) if a <= T < b or i == len(cfg["seg"]) - 1][0]]))
        k = max(0, min(1, k / 0.25)); s = 1.05 - 0.05 * (1 - (1 - k) ** 3); w, h = int(W / s), int(H / s)
        fr = fr.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
    d = ImageDraw.Draw(fr, "RGBA")
    if cfg["top"] and t < cfg["seg"][0][1] - cfg["seg"][0][0]:
        a = 1 if t < 2.6 else max(0, 1 - (t - 2.6) / 0.3)
        if cfg is VIDS[3]:
            O.rect(fr, (0, 1380, W, 1640), (10, 10, 12, int(200 * a))); d = ImageDraw.Draw(fr, "RGBA")
            O.ctext(d, 1450, cfg["top"][0], 70, WHITE, a); O.ctext(d, 1550, cfg["top"][1], 70, YEL, a)
        else:
            O.rect(fr, (0, 130, W, 430), (10, 10, 12, int(200 * a))); d = ImageDraw.Draw(fr, "RGBA")
            O.ctext(d, 220, cfg["top"][0], 84, WHITE, a); O.ctext(d, 335, cfg["top"][1], 96, YEL, a)
    if cfg["tail"] and t > D - HOLD - 0.2:
        a = ap(t, D - HOLD - 0.2, 0.25); O.rect(fr, (0, 1700, W, 1800), (200, 36, 42, int(235 * a))); d = ImageDraw.Draw(fr, "RGBA")
        O.ctext(d, 1750, cfg["tail"], 54, WHITE, a)
    if t > D - 0.35: fr.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * eio((t - D + 0.35) / 0.35)))))
    Lb = Image.new("RGBA", (W, 10)); ImageDraw.Draw(Lb).rectangle((0, 0, int(W * t / D), 9), fill=YEL + (230,)); fr.alpha_composite(Lb, (0, H - 10))
    return fr.convert("RGB")
def render(n):
    cfg = VIDS[n]; D = total(cfg["seg"]); out = O.T + f"k{n}_v.mp4"
    if len(sys.argv) > 2:
        ims = [frame(cfg, float(s)).resize((270, 480)) for s in sys.argv[2].split(",")]
        Sx = Image.new("RGB", (270 * len(ims), 480)); [Sx.paste(im, (i * 270, 0)) for i, im in enumerate(ims)]; Sx.save(O.T + "prev.png"); return
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
    for i in range(int(D * FPS)): ff.stdin.write(frame(cfg, i / FPS).tobytes())
    ff.stdin.close(); ff.wait()
    # audio: VO pieces concatenated
    ins = ["-i", out, "-i", O.T + "vo.mp3", "-i", "sevinc/music60.wav"]; fc = []; k = len(cfg["seg"])
    fc.append(f"[1:a]highpass=f=80,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-16:TP=-2,aresample=48000,asplit={k}" + "".join(f"[p{i}]" for i in range(k)))
    for i, (a, b) in enumerate(cfg["seg"]):
        a0, b0 = max(0, a - L), b - L; pre = L - a if a < L else 0
        fc.append(f"[p{i}]atrim={a0:.3f}:{b0:.3f},asetpts=N/SR/TB" + (f",adelay={int(pre*1000)}:all=1" if pre > 0 else "") + f",afade=t=in:d=0.02,afade=t=out:st={b0 - a0 + pre - 0.03:.3f}:d=0.03[c{i}]")
    fc.append("".join(f"[c{i}]" for i in range(k)) + f"concat=n={k}:v=0:a=1,apad,atrim=end={D:.3f},asplit[vo][sc]")
    fc.append(f"[2:a]aresample=48000,atrim=end={D:.3f},volume=-11dB,afade=t=out:st={D - 1.2:.3f}:d=1.2[m0];[m0][sc]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=300[m]")
    lab = "[vo][m]"; j = 3
    for x in BOOM:
        nt = mapt(cfg["seg"], x)
        if nt is not None: ins += ["-i", "yk/boom.wav"]; fc.append(f"[{j}:a]aresample=48000,lowpass=f=900,volume=0.3,adelay={int(nt*1000)}:all=1[e{j}]"); lab += f"[e{j}]"; j += 1
    cuts = [mapt(cfg["seg"], x) for x in WH] + [sum(b - a for a, b in cfg["seg"][:i]) for i in range(1, k)]
    for nt in sorted(set(round(c, 2) for c in cuts if c is not None and c > 0.3)):
        ins += ["-i", "en/whoosh.wav"]; fc.append(f"[{j}:a]aresample=48000,lowpass=f=3000,volume=0.15,adelay={int(max(0, nt - 0.2)*1000)}:all=1[e{j}]"); lab += f"[e{j}]"; j += 1
    fc.append(f"anullsrc=r=48000:cl=stereo,atrim=end={D:.3f}[base];[base]{lab}amix=inputs={j}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]")
    subprocess.run(["ffmpeg", "-v", "error", "-y"] + ins + ["-filter_complex", ";".join(fc), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                    "-t", f"{D:.3f}", "-movflags", "+faststart", O.T + f"kisa_{n}.mp4"], check=True)
    print(n, round(D, 2))
if __name__ == "__main__":
    for n in sys.argv[1].split(","): render(int(n))
