import sys, subprocess, math
import numpy as np
from PIL import Image, ImageDraw
import x3_v as X
from yardim import F, W, H, FPS, ap, va, eio, eo
RED, WHITE, YEL = X.RED, X.WHITE, X.YEL; rect = X.rect; T = X.T
CFG = dict(seg=[(30.03, 33.37), (13.55, 28.99), (49.83, 64.1), (87.44, 92.33)], end=1.6)
D = sum(b - a for a, b in CFG["seg"]) + CFG["end"]
STARTS = []; acc = 0
for a, b in CFG["seg"]: STARTS.append(acc); acc += b - a
# headlines keyed by source time: (tag, headline)
HL = [(30.03, "MECLİS'TE SERT ÇIKIŞ", "“HUKUKUN ÜSTÜNDE BAŞKA BİR GÜÇ MÜ VAR?”"),
      (13.55, "BERAAT VAR, İADE YOK", "KHK İLE İHRAÇ EDİLİP BERAAT EDENLER NEDEN GÖREVE DÖNEMİYOR?"),
      (49.83, "HÜKÜMETE ÇAĞRI", "“BERAAT EDENLERİ DEVLET KADEMELERİNDE DEĞERLENDİRİN”"),
      (61.4, "MECLİS'TE SERT ÇIKIŞ", "“AKSİ TAKDİRDE BURAYA HUKUK DEVLETİ DENMEZ”"),
      (87.44, "BÜTÜN BAKANLIKLARA ÇAĞRI", "“BERAAT EDENLERİ GÖREVLERİNE DÖNDÜRÜN”")]
TICK = "TBMM GENEL KURULU  •  KHK ile ihraç edilip beraat edenler ve takipsizlik kararı alanlar için göreve iade çağrısı  •  “Hukukun üstünde, yargının üstünde başka bir güç mü var?”  •  “Aksi takdirde buraya hukuk devleti denmez”  •  "
def orig(t):
    for i, (a, b) in enumerate(CFG["seg"]):
        if t < STARTS[i] + b - a: return a + t - STARTS[i], t - STARTS[i], i
    return CFG["seg"][-1][1] - 0.01, 99, len(CFG["seg"]) - 1
def hl_at(t):
    s, local, idx = orig(t); best = None
    for k, (h0, tag, txt) in enumerate(HL):
        a, b = CFG["seg"][idx]
        if a - 0.01 <= h0 <= s + 0.01 and h0 < b: best = (k, STARTS[idx] + h0 - a)
    return best
HL_T = sorted({hl_at(STARTS[i] + 0.01)[1] for i in range(len(STARTS))} | {STARTS[2] + 61.4 - 49.83})
def boost(a):
    f = a.astype(np.float32); gr = f.mean(axis=2, keepdims=True); f = gr + (f - gr) * 1.08; f = (f - 128) * 1.1 + 124; return np.clip(f, 0, 255).astype(np.uint8)
def wrap(d, txt, f, mw):
    lines = []; cu = ""
    for w in txt.split():
        if cu and d.textlength(cu + " " + w, font=f) > mw: lines.append(cu); cu = w
        else: cu = (cu + " " + w).strip()
    return lines + [cu]
def frame(t, arr):
    s, local, idx = orig(t)
    z = 1.0 if idx % 2 == 0 else 1.14; z *= 1 + 0.03 * min(local, 15) / 15
    cw, ch = 607 / z, 1080 / z
    sub = boost(np.asarray(X.crop(arr, 905 - cw / 2, 500 - ch / 2 - (40 if idx % 2 else 0), cw, ch, int(cw), int(ch))))
    fr = Image.fromarray(sub).resize((W, H), Image.BILINEAR).convert("RGBA"); fr.alpha_composite(X.GRADT); fr.alpha_composite(X.GRADB)
    d = ImageDraw.Draw(fr, "RGBA")
    # top badges
    rect(fr, (50, 90, 345, 160), RED + (255,), 6); d = ImageDraw.Draw(fr, "RGBA")
    if int(t * 2) % 2 == 0: d.ellipse((72, 113, 96, 137), fill=WHITE + (255,))
    d.text((112, 125), "GÜNDEM", font=F("black", 42), fill=WHITE + (255,), anchor="lm")
    rect(fr, (345, 90, 715, 160), (245, 245, 245, 240), 6); d = ImageDraw.Draw(fr, "RGBA")
    d.text((367, 125), "TBMM KAYDI", font=F("black", 40), fill=(20, 20, 22, 255), anchor="lm")
    # cold-open giant headline
    if t < 3.34:
        a = va(t, 3.05, 0.28)
        for i, (txt, bg, fg, sz) in enumerate([("MECLİS'TE", RED, WHITE, 120), ("SERT ÇIKIŞ", WHITE, RED, 138)]):
            f = F("black", sz); tw = d.textlength(txt, font=f); y = 260 + i * 170; off = 0 if t < 0.05 else 0
            x0 = 540 - tw / 2 - 30
            rect(fr, (int(x0), y, int(x0 + tw + 60), y + sz + 40), bg + (int(250 * a),), 4); d = ImageDraw.Draw(fr, "RGBA")
            if a > 0.01: d.text((540, y + (sz + 40) / 2), txt, font=f, fill=fg + (int(255 * a),), anchor="mm")
    # captions
    if s < 92.3 and local < 90: X.karaoke(fr, s, y=1215); d = ImageDraw.Draw(fr, "RGBA")
    # lower third strap
    k, ht = hl_at(t); _, tag, txt = HL[k]; e = t - ht; wipe = 1 if t < 0.05 else eo(e / 0.3)
    f = F("black", 50); lines = wrap(d, txt, f, 920); bh = 40 + 62 * len(lines); y0 = 1630 - bh
    ft = F("black", 38); tw = d.textlength(tag, font=ft)
    rect(fr, (40, y0 - 64, int(40 + (tw + 50) * wipe), y0), RED + (255,)); d = ImageDraw.Draw(fr, "RGBA")
    rect(fr, (40, y0, int(40 + 1000 * wipe), 1630), (250, 250, 250, 255)); d = ImageDraw.Draw(fr, "RGBA")
    ta = ap(e, 0.15, 0.2) if t > 0.05 else 1
    if ta > 0.01:
        d.text((65, y0 - 32), tag, font=ft, fill=WHITE + (int(255 * ta),), anchor="lm")
        for i, ln in enumerate(lines): d.text((68, y0 + 22 + i * 62), ln, font=f, fill=(15, 15, 18, int(255 * ta)))
    rect(fr, (40, 1630, 1040, 1640), RED + (255,))
    # ticker
    rect(fr, (0, 1650, W, 1730), (14, 14, 18, 245)); d = ImageDraw.Draw(fr, "RGBA")
    fk = F("bold", 38); L = d.textlength(TICK, font=fk); x = 1080 - (t * 190) % L
    while x < 1080: d.text((x, 1690), TICK, font=fk, fill=WHITE + (240,), anchor="lm"); x += L
    rect(fr, (0, 1650, 230, 1730), YEL + (255,)); d = ImageDraw.Draw(fr, "RGBA"); d.text((115, 1690), "GÜNDEM", font=F("black", 40), fill=(15, 15, 18, 255), anchor="mm")
    # red diagonal stinger at headline changes
    for c in HL_T:
        if c > 0.1 and -0.18 <= t - c < 0.22:
            p = (t - c + 0.18) / 0.4; xc = -700 + p * 2500
            Ly = Image.new("RGBA", (W, H)); ImageDraw.Draw(Ly).polygon([(xc, 0), (xc + 420, 0), (xc + 420 - 900, H), (xc - 900, H)], fill=RED + (235,)); fr.alpha_composite(Ly)
    if t > 0.3 and local < 0.2:
        kk = eo(local / 0.2); sc = 1.06 - 0.06 * kk; w, h = int(W / sc), int(H / sc)
        fr = fr.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h)).resize((W, H), Image.BILINEAR)
    # end card
    if t >= D - CFG["end"]:
        e2 = t - (D - CFG["end"]); a = eo(e2 / 0.3); fr.alpha_composite(Image.new("RGBA", (W, H), (10, 10, 12, int(225 * a)))); d = ImageDraw.Draw(fr, "RGBA")
        X.ctext(d, 760, "BERAAT EDENLER", 86, WHITE, a); X.ctext(d, 870, "HÂLÂ GÖREV", 96, YEL, ap(e2, 0.25, 0.25) if e2 > 0.25 else 0); X.ctext(d, 980, "BEKLİYOR", 96, YEL, ap(e2, 0.25, 0.25) if e2 > 0.25 else 0)
        X.ctext(d, 1100, "Kaynak: TBMM Genel Kurulu kaydı", 34, (200, 200, 200), a)
    if t > D - 0.3: fr.alpha_composite(Image.new("RGBA", (W, H), (0, 0, 0, int(255 * eio((t - D + 0.3) / 0.3)))))
    d = ImageDraw.Draw(fr); d.rectangle((0, H - 10, int(W * t / D), H), fill=RED)
    return fr.convert("RGB")
if __name__ == "__main__":
    if len(sys.argv) > 1:
        ims = [frame(float(x), X.grab(orig(float(x))[0])).resize((270, 480)) for x in sys.argv[1].split(",")]
        Sx = Image.new("RGB", (270 * len(ims), 480)); [Sx.paste(im, (i * 270, 0)) for i, im in enumerate(ims)]; Sx.save(T + "prevH.png"); sys.exit()
    out = T + "vH.mp4"
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
    readers = [X.reader(a, b) for a, b in CFG["seg"]]; last = None
    for i in range(int(D * FPS)):
        t = i / FPS; s, local, idx = orig(t)
        if local < 90: last = next(readers[idx], last)
        ff.stdin.write(frame(t, last).tobytes())
    ff.stdin.close(); ff.wait()
    k = len(CFG["seg"]); fc = [f"[1:a]highpass=f=80,acompressor=threshold=-22dB:ratio=3,aresample=48000,asplit={k}" + "".join(f"[p{i}]" for i in range(k))]
    for i, (a, b) in enumerate(CFG["seg"]): fc.append(f"[p{i}]atrim={a:.3f}:{b:.3f},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={b - a - 0.04:.3f}:d=0.04[c{i}]")
    fc.append("".join(f"[c{i}]" for i in range(k)) + f"concat=n={k}:v=0:a=1,loudnorm=I=-16:TP=-2,aresample=48000,apad,atrim=end={D:.3f},asplit[vo][sc]")
    fc.append(f"[2:a]aresample=48000,atrim=end={D:.3f},volume=-16dB,afade=t=out:st={D - 1.3:.3f}:d=1.3[m0];[m0][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[m]")
    ins = ["-i", out, "-i", X.SRC, "-i", "sevinc/music60.wav"]; lab = "[vo][m]"; j = 3
    for c in [0.0] + HL_T[1:]:
        ins += ["-i", "yk/boom.wav"]; fc.append(f"[{j}:a]aresample=48000,lowpass=f=900,volume=0.32,adelay={int(c*1000)}:all=1[e{j}]"); lab += f"[e{j}]"; j += 1
        if c > 0: ins += ["-i", "en/whoosh.wav"]; fc.append(f"[{j}:a]aresample=48000,lowpass=f=3500,volume=0.14,adelay={int(max(0, c - 0.2)*1000)}:all=1[e{j}]"); lab += f"[e{j}]"; j += 1
    fc.append(f"anullsrc=r=48000:cl=stereo,atrim=end={D:.3f}[base];[base]{lab}amix=inputs={j}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000[a]")
    subprocess.run(["ffmpeg", "-v", "error", "-y"] + ins + ["-filter_complex", ";".join(fc), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                    "-t", f"{D:.3f}", "-movflags", "+faststart", T + "finalH.mp4"], check=True)
    print(round(D, 2), HL_T)
