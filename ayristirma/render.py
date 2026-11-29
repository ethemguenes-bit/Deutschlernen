import math, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

U = "/root/.claude/uploads/f2fd100f-fab9-5dce-a9dc-45c6d788ab21/"
OUT = sys.argv[1]
W, H, FPS = 1080, 1920, 30

IMG = {k: Image.open(U + f).convert("RGB").resize((W, H), Image.LANCZOS) for k, f in {
    "hook": "5a5d8864-image.png", "ifade": "198ed66e-image.png", "tutuk": "ace37f69-image.png",
    "ev": "d5448b5c-image.png", "time": "ffd9bb37-image.png", "kermes": "2ed711b4-image.png",
    "soru": "015099a0-image.png"}.items()}

TEAL = (24, 74, 78); RED = (178, 66, 50); INK = (52, 46, 42); MUST = (214, 160, 40)
PAPER = IMG["soru"].getpixel((540, 200))

F = "/usr/share/fonts/opentype/inter/"
def font(n, s): return ImageFont.truetype(F + n, s)
F_HEAD = font("InterDisplay-Black.otf", 104)
F_HEAD_XL = font("InterDisplay-Black.otf", 190)
F_KICK = font("Inter-ExtraBold.otf", 44)
F_BODY = font("Inter-SemiBold.otf", 44)
F_BRAND = font("Inter-ExtraBold.otf", 30)
F_FOOT = font("Inter-SemiBold.otf", 26)
F_STAMP = font("InterDisplay-Black.otf", 96)
F_TL_D = font("InterDisplay-Black.otf", 60)
F_TL_L = font("Inter-ExtraBold.otf", 30)

def ease(x):  # easeOutCubic
    x = max(0.0, min(1.0, x)); return 1 - (1 - x) ** 3

def ease_back(x):
    x = max(0.0, min(1.0, x)); c = 1.70158
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2

def wrap(text, f, maxw):
    lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if f.getlength(t) <= maxw: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines

def paste_text(base, xy, text, f, color, alpha=1.0, dy=0):
    if alpha <= 0: return
    l = Image.new("RGBA", base.size, (0, 0, 0, 0))
    ImageDraw.Draw(l).text((xy[0], xy[1] + dy), text, font=f, fill=color + (int(255 * alpha),))
    base.alpha_composite(l)

def kenburns(img, t, dur, z0=1.0, z1=1.08, ax=0.5, ay=0.7):
    z = z0 + (z1 - z0) * (t / dur)
    cx, cy = W * ax, H * ay
    # inverse affine: output (x,y) -> input
    a = 1 / z
    return img.transform((W, H), Image.AFFINE, (a, 0, cx - cx * a, 0, a, cy - cy * a), Image.BICUBIC)

TOP_FADE = Image.new("RGBA", (W, H), (0, 0, 0, 0))
_d = ImageDraw.Draw(TOP_FADE)
for y in range(0, 760):
    a = 235 if y < 560 else int(235 * (1 - (y - 560) / 200))
    _d.line([(0, y), (W, y)], fill=PAPER + (a,))

def layout_head(text, f=F_HEAD, x=70, y=0, maxw=940, lh=1.02):
    words = []
    for i, line in enumerate(wrap(text, f, maxw)):
        cx = x
        for w in line.split():
            words.append((cx, y + i * int(f.size * lh), w))
            cx += f.getlength(w + " ")
    nlines = len(wrap(text, f, maxw))
    return words, y + nlines * int(f.size * lh)

def draw_block(base, t, kicker=None, head=None, body=None, color=TEAL, hf=F_HEAD, y0=190, delay=0.15):
    y = y0
    if kicker:
        a = ease((t - delay) / 0.35)
        paste_text(base, (70 - 30 * (1 - a), y), kicker, F_KICK, RED, a)
        y += 66
    if head:
        words, yend = layout_head(head, hf, y=y)
        for i, (wx, wy, w) in enumerate(words):
            st = delay + 0.25 + i * 0.13
            a = ease((t - st) / 0.28)
            paste_text(base, (wx, wy), w, hf, color, a, dy=int(40 * (1 - a)))
        y = yend + 18
        last = delay + 0.25 + len(words) * 0.13
    else:
        last = delay
    if body:
        a = ease((t - last - 0.15) / 0.4)
        for i, line in enumerate(wrap(body, F_BODY, 920)):
            paste_text(base, (70, y + i * 56), line, F_BODY, INK, a)

def stamp(base, t, text, cx, cy, start, rot=-9):
    if t < start: return
    p = (t - start) / 0.22
    s = 1.9 - 0.9 * ease(p); a = ease(p * 1.4)
    tw = F_STAMP.getlength(text); pad = 34
    l = Image.new("RGBA", (int(tw + pad * 2 + 20), 190), (0, 0, 0, 0))
    d = ImageDraw.Draw(l)
    d.rounded_rectangle([10, 10, l.width - 10, l.height - 10], radius=14, fill=PAPER + (235,), outline=RED + (255,), width=10)
    d.text((pad + 10, 30), text, font=F_STAMP, fill=RED + (255,))
    l = l.rotate(rot, expand=True, resample=Image.BICUBIC)
    l = l.resize((int(l.width * s), int(l.height * s)), Image.BICUBIC)
    al = l.getchannel("A").point(lambda v: int(v * a * 0.92)); l.putalpha(al)
    base.alpha_composite(l, (int(cx - l.width / 2), int(cy - l.height / 2)))

def footer(base, text):
    tw = F_FOOT.getlength(text)
    l = Image.new("RGBA", base.size, (0, 0, 0, 0)); d = ImageDraw.Draw(l)
    d.rounded_rectangle([60, 1832, 60 + tw + 40, 1880], radius=24, fill=PAPER + (215,))
    d.text((80, 1840), text, font=F_FOOT, fill=INK + (255,))
    base.alpha_composite(l)

SCENES = []  # (name, dur, fn)
def scene(name, dur):
    def deco(fn): SCENES.append((name, dur, fn)); return fn
    return deco

CLIP_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "clip")
CLIP = [Image.open(os.path.join(CLIP_DIR, f)).convert("RGB") for f in sorted(os.listdir(CLIP_DIR))]

def footage(base, t):
    """Referans videodaki gercek goruntu: ekranin tam ortasinda, sonra kuculerek yavasca kaybolur."""
    HOLD, END = 1.8, 3.9
    if t >= END: return
    if t < HOLD:
        s, a = 1.0 - 0.04 * (t / HOLD), 1.0
    else:
        p = (t - HOLD) / (END - HOLD)
        e = p * p * (3 - 2 * p)  # smoothstep
        s, a = 0.96 - 0.78 * e, 1.0 - e
    fr = CLIP[min(int(t * FPS), len(CLIP) - 1)]
    w = int(960 * s); h = int(w * fr.height / fr.width)
    if w < 8: return
    bw = max(2, int(16 * s))
    card = Image.new("RGBA", (w + 2 * bw, h + 2 * bw), (250, 245, 236, 255))
    card.paste(fr.resize((w, h), Image.LANCZOS), (bw, bw))
    sh = Image.new("RGBA", (card.width + 80, card.height + 80), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle([40, 50, 40 + card.width, 50 + card.height], radius=8, fill=(30, 20, 10, 110))
    sh = sh.filter(ImageFilter.GaussianBlur(18))
    sh.alpha_composite(card, (40, 40))
    if a < 1: sh.putalpha(sh.getchannel("A").point(lambda v: int(v * a)))
    base.alpha_composite(sh, (int(W / 2 - sh.width / 2), int(H / 2 - sh.height / 2 + 5)))

@scene("hook", 4.2)
def s_hook(t, d):
    b = kenburns(IMG["hook"], t, d, 1.12, 1.0, 0.5, 0.75).convert("RGBA")
    b.alpha_composite(TOP_FADE)
    footage(b, t)
    draw_block(b, t, "BU KADIN", "NEDEN GÖTÜRÜLÜYOR?", "Görüntüdeki işlemin gerekçesi teyit edilemedi.", delay=0.05)
    footer(b, "Görüntü: X / @YucelGokce25 · Çizimler temsilidir")
    return b

@scene("kermes", 4.6)
def s_kermes(t, d):
    b = kenburns(IMG["kermes"], t, d, 1.0, 1.08, 0.45, 0.75).convert("RGBA")
    b.alpha_composite(TOP_FADE)
    draw_block(b, t, "KERMESE KATILMAK,", "YARDIM ETMEK SUÇ MU?",
               "Öğrenciler için çörek satmak ya da KHK'lı birine destek olmak?")
    footer(b, "Temsili çizim")
    return b

@scene("card", 1.8)
def s_card(t, d):
    b = Image.new("RGBA", (W, H), PAPER + (255,))
    b.alpha_composite(IMG["soru"].crop((0, 0, W, 700)).resize((W, H)).convert("RGBA"))
    a = ease(t / 0.4)
    paste_text(b, (70, 760), "Aynı ülkede,", F_BODY.font_variant(size=70), INK, a, dy=int(30 * (1 - a)))
    a2 = ease((t - 0.45) / 0.4)
    paste_text(b, (70, 860), "başka bir dosya…", F_HEAD, RED, a2, dy=int(30 * (1 - a2)))
    return b

@scene("ifade", 3.9)
def s_ifade(t, d):
    b = kenburns(IMG["ifade"], t, d, 1.0, 1.07, 0.5, 0.7).convert("RGBA")
    b.alpha_composite(TOP_FADE)
    draw_block(b, t, "7 EKİM 2026", "İLK İFADE",
               "Eski bakan Fatma Betül Sayan Kaya fon soruşturmasında ifade verdi.")
    footer(b, "Temsili çizim · Kaynak: DW Türkçe / Euronews Türkçe")
    return b

@scene("tutuk", 3.6)
def s_tutuk(t, d):
    b = kenburns(IMG["tutuk"], t, d, 1.0, 1.07, 0.3, 0.7).convert("RGBA")
    b.alpha_composite(TOP_FADE)
    draw_block(b, t, "6 KASIM 2026", "BİR AY SONRA", "İlk ifadesinden yaklaşık bir ay sonra…")
    stamp(b, t, "TUTUKLANDI", 500, 900, 1.3)
    footer(b, "Temsili çizim · Kaynak: DW Türkçe / Euronews Türkçe")
    return b

@scene("ev", 3.8)
def s_ev(t, d):
    b = kenburns(IMG["ev"], t, d, 1.0, 1.07, 0.5, 0.75).convert("RGBA")
    b.alpha_composite(TOP_FADE)
    draw_block(b, t, "24 KASIM 2026", "EV HAPSİYLE TAHLİYE", "Tutukluluğunun 19. gününde.")
    footer(b, "Temsili çizim · Kaynak: DW Türkçe / Euronews Türkçe")
    return b

@scene("time", 4.0)
def s_time(t, d):
    b = IMG["time"].convert("RGBA")
    draw_block(b, t, "İLK İFADEDEN EV HAPSİNE", "48 GÜN", None, color=RED, hf=F_HEAD_XL)
    s = W / 941
    xs = [170 * s, 470 * s, 795 * s]
    for i, (dt, lb) in enumerate([("07.10", "İLK İFADE"), ("06.11", "TUTUKLAMA"), ("24.11", "TAHLİYE")]):
        a = ease((t - 0.9 - i * 0.35) / 0.35)
        dw = F_TL_D.getlength(dt); lw = F_TL_L.getlength(lb)
        paste_text(b, (xs[i] - dw / 2, 1300), dt, F_TL_D, TEAL, a, dy=int(20 * (1 - a)))
        paste_text(b, (xs[i] - lw / 2, 1375), lb, F_TL_L, RED if i == 1 else INK, a)
    a = ease((t - 2.3) / 0.4)
    msg = "Tutuklulukta geçen süre: 19 gün"
    paste_text(b, ((W - F_BODY.getlength(msg)) / 2, 1500), msg, F_BODY, INK, a)
    footer(b, "Kaynak: DW Türkçe / Euronews Türkçe")
    return b

@scene("soru", 4.8)
def s_soru(t, d):
    base = IMG["soru"]
    pulse = 1 + 0.025 * math.sin(t * 2 * math.pi / 1.6) if t > 1.6 else 1 + 0.15 * (1 - ease_back(t / 0.6))
    b = kenburns(base, 0, 1, pulse, pulse, 0.5, 0.68).convert("RGBA")
    draw_block(b, t, "AYNI ÜLKEDE", "TUTUKLAMA ÖLÇÜSÜ HERKES İÇİN AYNI MI?", None, delay=0.1)
    return b

import os
if os.environ.get("REF"):  # referans videonun kesim noktalarina birebir uy (seslendirme senkronu)
    _m = {n: fn for n, _, fn in SCENES}
    SCENES[:] = [(n, d, _m[n]) for n, d in
                 [("hook", 4.0), ("ifade", 4.0), ("tutuk", 3.5), ("ev", 4.0), ("kermes", 4.5), ("soru", 5.6)]]

XF = 0.35  # crossfade
total = sum(d for _, d, _ in SCENES)
starts = []; acc = 0
for n, d, fn in SCENES: starts.append(acc); acc += d

def chrome(img, gt):
    d = ImageDraw.Draw(img)
    d.rectangle([60, 92, 68, 124], fill=RED)
    d.text((84, 90), "KHK DAYANIŞMA ATÖLYESİ", font=F_BRAND, fill=TEAL)
    n = len(SCENES); gap = 10; sw = (W - 120 - gap * (n - 1)) / n
    for i in range(n):
        x = 60 + i * (sw + gap)
        d.rectangle([x, 145, x + sw, 150], fill=(200, 188, 170))
        p = max(0, min(1, (gt - starts[i]) / SCENES[i][1]))
        if p > 0: d.rectangle([x, 145, x + sw * p, 150], fill=RED)
    return img

def frame(gt):
    for i, (n, d, fn) in enumerate(SCENES):
        if starts[i] <= gt < starts[i] + d or i == len(SCENES) - 1:
            lt = gt - starts[i]
            img = fn(lt, d)
            if i + 1 < len(SCENES) and lt > d - XF:
                nxt = SCENES[i + 1][2](lt - d + XF * 0 - 0, SCENES[i + 1][1]) if False else SCENES[i + 1][2](0, SCENES[i + 1][1])
                img = Image.blend(img, nxt, (lt - (d - XF)) / XF)
            return chrome(img, gt).convert("RGB")

nframes = int(total * FPS)
if len(sys.argv) > 2:  # preview stills
    for s in sys.argv[2:]:
        frame(float(s)).save(f"{OUT}_{s}.png")
    sys.exit()
p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                      "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
                      "-pix_fmt", "yuv420p", OUT], stdin=subprocess.PIPE)
for k in range(nframes):
    p.stdin.write(frame(k / FPS).tobytes())
p.stdin.close(); p.wait()
print("frames", nframes, "dur", total, "starts", starts)
