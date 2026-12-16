import sys, subprocess
from PIL import Image, ImageDraw
import op_v as O
from yardim import F, W, H, FPS, ap, eio, eo, clamp
O.DUR = 1e9
YEL, WHITE, RED = O.YEL, O.WHITE, O.RED
T = O.T; SH = 3.77; B0 = 20.83; DUR = B0 + 25.23 + 1.2
def b(y): return B0 + y
# part A: original scenes from pepe up to the end of quote 6
SC = [(max(0, t0 - SH), ("A", i)) for i, (t0, k) in enumerate(O.SC) if i >= 1 and t0 < O.v(24.0)]
SC[0] = (0, SC[0][1])
SC += [(b(0), "uyari"), (b(4.95), "magdur"), (b(9.5), "hukuk"), (b(13.6), "makam"), (b(17.55), "ortak"), (b(22.7), "final")]
ctext, wraptext = O.ctext, O.wraptext
def later(t, t0, d=0.2): return ap(t, t0, d) if t > t0 else 0
def scene(i, t):
    t0, kind = SC[i]; t1 = SC[i + 1][0] if i + 1 < len(SC) else DUR; k = eio((t - t0) / (t1 - t0))
    if isinstance(kind, tuple): return O.scene(kind[1], t + SH)
    if kind == "uyari":
        fr = O.dark(); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 560, "Bu sözler", 92, WHITE, ap(t, t0, 0.15)); ctext(d, 680, "önemli bir uyarı.", 92, WHITE, ap(t, t0, 0.15))
        d.text((540, 900), "?", font=F("black", 220), fill=RED + (int(220 * later(t, b(2.6))),), anchor="mm")
        ctext(d, 1110, "Peki, bundan sonra", 92, YEL, later(t, b(2.7))); ctext(d, 1230, "ne olacak?", 120, YEL, later(t, b(3.6)))
        return fr
    if kind == "magdur":
        fr = O.bgimg("s1", k, 0.6, False); d = ImageDraw.Draw(fr, "RGBA")
        y = wraptext(d, 300, "Yıllardır mağduriyet yaşayan vatandaşların hakkı", 76, WHITE, ap(t, t0, 0.15))
        wraptext(d, y + 30, "nasıl iade edilecek?", 100, YEL, later(t, b(7.6)))
        return fr
    if kind == "hukuk":
        fr = O.bgimg("q2", k); d = ImageDraw.Draw(fr, "RGBA")
        y = wraptext(d, 1150, "Hukuka olan güveni yeniden sağlamak için", 76, WHITE, ap(t, t0, 0.15))
        wraptext(d, y + 40, "hangi adımlar atılacak?", 100, YEL, later(t, b(11.6)))
        return fr
    if kind == "makam":
        fr = O.bgimg("koltuk", k, 0.85); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 1300, "Makamlar geçicidir,", 92, WHITE, ap(t, t0 + 0.1, 0.2))
        ctext(d, 1460, "ADALET İSE", 116, YEL, later(t, b(15.85))); ctext(d, 1590, "KALICIDIR.", 116, YEL, later(t, b(16.4)))
        return fr
    if kind == "ortak":
        fr = O.bgimg("final", k, 0.55); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 1080, "Vatandaşın hakkı,", 92, WHITE, ap(t, t0 + 0.15, 0.2))
        ctext(d, 1220, "hangi partiden olursa olsun,", 72, YEL, later(t, b(18.9)))
        ctext(d, 1370, "hepimizin ortak değeridir.", 80, WHITE, later(t, b(20.4)))
        return fr
    if kind == "final":
        fr = O.bgimg("final", 1, 0.35); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 820, "Artık söz değil,", 100, WHITE, ap(t, b(22.9), 0.2))
        O.rect(fr, (470, 920, 610, 927), RED + (int(255 * later(t, b(23.6), 0.3)),)); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, 1060, "ÇÖZÜM", 170, YEL, later(t, b(24.15), 0.15)); ctext(d, 1220, "ZAMANI.", 120, WHITE, later(t, b(24.4), 0.2))
        return fr
def frame(t):
    i = max(j for j, s in enumerate(SC) if t >= s[0]); t0 = SC[i][0]; fr = scene(i, t).convert("RGBA")
    k = clamp((t - t0) / 0.25)
    if i > 0 and k < 1:
        s = 1.05 - 0.05 * eo(k); w, h = int(W / s), int(H / s)
        fr = fr.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
    d = ImageDraw.Draw(fr, "RGBA")
    if isinstance(SC[i][1], tuple) and isinstance(O.SC[SC[i][1][1]][1], tuple) and O.SC[SC[i][1][1]][1][0] == "q":
        d.text((540, 1858), "Osman Pepe'nin basına yansıyan açıklamalarından", font=F("med", 26), fill=(190, 190, 190, 160), anchor="mm")
    return fr
# ---- cutter (segments in master time) ----
HOLD = 0.7
BOOM = [O.v(x) - SH for x in [10.95, 13.95, 16.25, 18.35, 20.9, 22.65]] + [b(4.0), b(8.0), b(16.0), b(24.3)]
VIDS = {"uzun": dict(seg=[(0, b(25.1))], top=("AK PARTİ'NİN İÇİNDEN", "SERT ELEŞTİRİLER", "top"), tail=None),
        "kisa_3": dict(seg=[(b(2.55), b(4.8)), (b(4.95), b(9.3)), (b(17.55), b(25.1))], top=("AK PARTİLİ ESKİ BAKANIN", "UYARISI", "bot"), tail=None)}
def total(seg): return sum(e - a for a, e in seg) + HOLD
def orig(seg, t):
    acc = 0
    for a, e in seg:
        if t < acc + e - a: return a + t - acc, t - acc
        acc += e - a
    return seg[-1][1] - 1 / FPS, 9
def out_frame(cfg, t):
    D = total(cfg["seg"]); Tm, local = orig(cfg["seg"], t); fr = frame(Tm)
    if 0 < t and local < 0.25 and t > 0.3:
        kk = eo(local / 0.25); s = 1.05 - 0.05 * kk; w, h = int(W / s), int(H / s)
        fr = fr.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
    top = cfg["top"]
    if top and t < 2.9:
        a = 1 if t < 2.6 else 1 - (t - 2.6) / 0.3
        y0 = 130 if top[2] == "top" else 1440
        O.rect(fr, (0, y0, W, y0 + 300), (10, 10, 12, int(200 * a))); d = ImageDraw.Draw(fr, "RGBA")
        ctext(d, y0 + 90, top[0], 80, WHITE, a); ctext(d, y0 + 205, top[1], 92, YEL, a)
    if t > D - 0.35: fr.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * eio((t - D + 0.35) / 0.35)))))
    Lb = Image.new("RGBA", (W, 10)); ImageDraw.Draw(Lb).rectangle((0, 0, int(W * t / D), 9), fill=YEL + (230,)); fr.alpha_composite(Lb, (0, H - 10))
    return fr.convert("RGB")
def mapt(seg, Tm):
    acc = 0
    for a, e in seg:
        if a <= Tm < e: return acc + Tm - a
        acc += e - a
def render(name):
    cfg = VIDS[name]; D = total(cfg["seg"]); seg = cfg["seg"]; vout = T + name + "_v.mp4"
    if len(sys.argv) > 2:
        ims = [out_frame(cfg, float(s)).resize((270, 480)) for s in sys.argv[2].split(",")]
        Sx = Image.new("RGB", (270 * len(ims), 480)); [Sx.paste(im, (i * 270, 0)) for i, im in enumerate(ims)]; Sx.save(T + "prev.png"); return
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p", vout], stdin=subprocess.PIPE)
    for i in range(int(D * FPS)): ff.stdin.write(out_frame(cfg, i / FPS).tobytes())
    ff.stdin.close(); ff.wait()
    k = len(seg); ins = ["-i", vout, "-i", T + "vo_master.wav", "-i", "sevinc/music60.wav"]
    fc = [f"[1:a]highpass=f=80,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-16:TP=-2,aresample=48000,asplit={k}" + "".join(f"[p{i}]" for i in range(k))]
    for i, (a, e) in enumerate(seg):
        fc.append(f"[p{i}]atrim={a:.3f}:{e:.3f},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={e - a - 0.03:.3f}:d=0.03[c{i}]")
    fc.append("".join(f"[c{i}]" for i in range(k)) + f"concat=n={k}:v=0:a=1,apad,atrim=end={D:.3f},asplit[vo][sc]")
    fc.append(f"[2:a]aresample=48000,atrim=end={D:.3f},volume=-11dB,afade=t=out:st={D - 1.3:.3f}:d=1.3[m0];[m0][sc]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=300[m]")
    lab = "[vo][m]"; j = 3
    for x in BOOM:
        nt = mapt(seg, x)
        if nt is not None: ins += ["-i", "yk/boom.wav"]; fc.append(f"[{j}:a]aresample=48000,lowpass=f=900,volume=0.3,adelay={int(nt*1000)}:all=1[e{j}]"); lab += f"[e{j}]"; j += 1
    cuts = set()
    for t0, _ in SC[1:]:
        nt = mapt(seg, t0)
        if nt is not None and nt > 0.3: cuts.add(round(nt, 2))
    acc = 0
    for a, e in seg[:-1]: acc += e - a; cuts.add(round(acc, 2))
    for nt in sorted(cuts):
        ins += ["-i", "en/whoosh.wav"]; fc.append(f"[{j}:a]aresample=48000,lowpass=f=3000,volume=0.15,adelay={int(max(0, nt - 0.2)*1000)}:all=1[e{j}]"); lab += f"[e{j}]"; j += 1
    fc.append(f"anullsrc=r=48000:cl=stereo,atrim=end={D:.3f}[base];[base]{lab}amix=inputs={j}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]")
    subprocess.run(["ffmpeg", "-v", "error", "-y"] + ins + ["-filter_complex", ";".join(fc), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                    "-t", f"{D:.3f}", "-movflags", "+faststart", T + name + ".mp4"], check=True)
    print(name, round(D, 2))
if __name__ == "__main__":
    for n in sys.argv[1].split(","): render(n)
