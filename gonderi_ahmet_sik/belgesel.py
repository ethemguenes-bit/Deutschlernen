"""Ahmet Şık – 'Bu suç olamaz ki' kısa belgesel (9:16). Kaynak: Mikrofon Amerika röportajı, 27.09.2016."""
import os, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

D = os.path.dirname(os.path.abspath(__file__)); SRC = f'{D}/kaynak.mp4'; OUT = f'{D}/ahmet_sik_bu_suc_olamaz.mp4'
MUSIC = f'{D}/../gonderi_feti_yildiz/fon_muzigi.wav'
TMP = '/tmp/claude-0/s/176994638755/scratchpad/ask'; os.makedirs(TMP, exist_ok=True)
FD = '/tmp/claude-0/s/176994638755/scratchpad/kerem/fonts/'
W, H, FPS, SR = 1080, 1920, 30, 48000
RED = (206, 32, 41); PAPER = (236, 226, 204); INK = (34, 28, 24); GOLD = (214, 170, 92)

_fc = {}
def F(n, s, v=None):
    k = (n, s, v)
    if k not in _fc:
        f = ImageFont.truetype(FD + n, s)
        if v: f.set_variation_by_name(v)
        _fc[k] = f
    return _fc[k]
AN = lambda s: F('Anton-Regular.ttf', s); MS = lambda w, s: F('Montserrat.ttf', s, w)
CO = lambda s: F('CourierPrime-Bold.ttf', s); PF = lambda s: F('PlayfairI.ttf', s)

# ---------- kaynak kareleri ----------
CUT = 29.27
def _ld(ss, t, vf):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', SRC, '-t', str(t), '-vf', vf, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                         capture_output=True).stdout
    n = len(raw) // (760 * 536 * 3); return np.frombuffer(raw, np.uint8)[:n * 760 * 536 * 3].reshape(n, 536, 760, 3)
FA = _ld(0, CUT, 'crop=760:536:380:0'); FB = _ld(CUT, 36.5 - CUT, 'crop=500:353:722:45,scale=760:536:flags=lanczos')
def _cover(im, box, fs=30):
    reg = im.crop(box).filter(ImageFilter.GaussianBlur(30)); im.paste(reg, box[:2])
    d = ImageDraw.Draw(im); x0, y0, x1, y1 = box
    d.rectangle([x0 + 4, y0 + 18, x1, y0 + 22 + fs + 12], fill=(12, 11, 11))
    d.text((x0 + 10, y0 + 26), '27.09.2016', font=CO(fs), fill=(235, 225, 205))
    return im
def src(t):
    if t < CUT: return _cover(Image.fromarray(FA[min(len(FA) - 1, max(0, int(t * 30)))]), (612, 80, 760, 178), 22)
    return _cover(Image.fromarray(FB[min(len(FB) - 1, max(0, int((t - CUT) * 30)))]), (440, 52, 760, 192))

# ---------- doku ----------
rng = np.random.default_rng(7)
def make_bg():
    n = rng.normal(0, 1, (H // 4, W // 4)); im = Image.fromarray(np.uint8(np.clip(128 + n * 30, 0, 255))).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))
    a = np.asarray(im, np.float32) / 255
    base = np.array([18, 16, 15], np.float32); out = base + (a[..., None] - 0.5) * 14
    yy, xx = np.mgrid[0:H, 0:W]; vig = 1 - 0.55 * (((xx - W / 2) / W) ** 2 + ((yy - H / 2) / H) ** 2) * 2.2
    return Image.fromarray(np.uint8(np.clip(out * vig[..., None], 0, 255)))
BG = make_bg()
def make_paper(w, h):
    n = rng.normal(0, 1, (h // 3, w // 3)); im = Image.fromarray(np.uint8(np.clip(128 + n * 40, 0, 255))).resize((w, h), Image.BICUBIC)
    a = np.asarray(im, np.float32)[..., None] / 255
    return Image.fromarray(np.uint8(np.clip(np.array(PAPER, np.float32) + (a - 0.5) * 22, 0, 255)))

def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3
def ctext(d, txt, y, f, c, x=W // 2): d.text((x, y), txt, font=f, fill=c, anchor='ma')
def wrap(d, txt, f, maxw):
    out, cur = [], ''
    for w in txt.split():
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw: cur = t
        else: out.append(cur); cur = w
    out.append(cur); return out

def stamp(im, txt, cx, cy, size, k, rot=-8, col=RED):
    if k <= 0: return
    f = AN(size); tw = int(ImageDraw.Draw(im).textlength(txt, font=f)) + 60; th = int(size * 1.35)
    st = Image.new('RGBA', (tw, th), (0, 0, 0, 0)); d = ImageDraw.Draw(st)
    d.rounded_rectangle([4, 4, tw - 4, th - 4], 14, outline=col + (255,), width=8)
    d.text((tw // 2, th // 2), txt, font=f, fill=col + (255,), anchor='mm')
    nz = Image.fromarray(np.uint8((rng.random((th, tw)) > 0.18) * 255)); a = st.split()[3]
    st.putalpha(Image.fromarray(np.minimum(np.asarray(a), np.asarray(nz))))
    sc = 1.6 - 0.6 * ease(k * 1.6); st = st.resize((int(tw * sc), int(th * sc))).rotate(rot, expand=True, resample=Image.BICUBIC)
    alpha = min(1, k * 4); st.putalpha(st.split()[3].point(lambda v: int(v * alpha)))
    im.paste(st, (cx - st.width // 2, cy - st.height // 2), st)

# ---------- ortak katmanlar ----------
def band(im):
    d = ImageDraw.Draw(im); d.rectangle([0, 0, W, 196], fill=(10, 9, 9)); d.rectangle([0, 196, W, 202], fill=RED)
    d.text((48, 34), 'AHMET ŞIK', font=AN(70), fill='white')
    d.text((50, 122), "Gazeteci, 'İmamın Ordusu' kitabının yazarı", font=MS('SemiBold', 31), fill=(225, 225, 225))
    d.text((50, 158), 'Bugün TİP İstanbul Milletvekili', font=MS('Medium', 27), fill=GOLD)
def videobox(im, t, zoom=1.0, y=300):
    fr = src(t); w, h = 1000, int(1000 * 536 / 760)
    if zoom != 1.0:
        cw, ch = int(760 / zoom), int(536 / zoom); x0 = min(760 - cw, (760 - cw) // 2 + 60); y0 = int((536 - ch) * 0.35); fr = fr.crop((x0, y0, x0 + cw, y0 + ch))
    fr = fr.resize((w, h), Image.LANCZOS); x = (W - w) // 2
    d = ImageDraw.Draw(im); d.rectangle([x - 10, y - 10, x + w + 10, y + h + 10], fill=(232, 225, 210))
    im.paste(fr, (x, y)); return y + h
def datetag(im, y):
    d = ImageDraw.Draw(im); d.text((48, y), '27.09.2016 · KAYNAK: MİKROFON AMERİKA RÖPORTAJI', font=CO(25), fill=(170, 160, 145))
def chapter(im, n, title, k):
    d = ImageDraw.Draw(im); a = ease(k * 3)
    d.text((48, 232), f'BÖLÜM {n}/4', font=CO(28), fill=tuple(int(v * a) for v in GOLD))
    d.text((250, 222), title, font=AN(44), fill=tuple(int(v * a) for v in (255, 255, 255)))
    for i in range(4):
        d.rectangle([W - 48 - (4 - i) * 46, 238, W - 48 - (4 - i) * 46 + 36, 246], fill=RED if i < n else (70, 70, 70))
def caption(im, txt, y, k=1.0, maxw=980, size=46, hl=()):
    d = ImageDraw.Draw(im); f = MS('Bold', size); lines = wrap(d, txt, f, maxw)
    for ln in lines:
        x = (W - d.textlength(ln, font=f)) / 2
        for w in ln.split(' '):
            c = (255, 214, 92) if w.strip('.,?!"\'').lower() in hl else (245, 245, 245)
            d.text((x, y), w, font=f, fill=c); x += d.textlength(w + ' ', font=f)
        y += int(size * 1.32)
    return y

# ---------- konuşma zamanları (kaynak saniyesi) ----------
SUBS = [(0.0, 6.1, 'Gülen cemaati mensubu olmak ya da Gülen cemaati ile ilişkilenmiş olmak bir kere suç değil, bana sorarsanız.'),
        (6.1, 12.9, 'Eğer bir insanı darbeci diye suçluyorsanız, onun somut ve inandırıcı delillerini ortaya koyabilmelisiniz.'),
        (12.9, 17.6, 'Öte yandan, velev ki gerçekten Gülen cemaati bu darbe kalkışmasını organize etmiş olsun,'),
        (17.6, 22.0, 'içinde yer almış olsun, her şeyi o planlamış olsun.'),
        (22.0, 29.3, 'Buna rağmen bile Gülen cemaati mensubu olmak ya da o yapının gazetelerinde, televizyonunda çalışmak,'),
        (29.3, 35.2, 'kurumsal ilişki kurmak, okullarına gitmek, öğretmenlik yapmak ya da himmete bağış yapmak…'),
        (35.2, 36.45, 'Bu suç olamaz ki.')]
CHAP = [(0.0, 1, 'SUÇ NEDİR?'), (6.1, 2, 'DELİL NEREDE?'), (12.9, 3, 'VELEV Kİ…'), (22.0, 4, 'BUNA RAĞMEN BİLE')]
KEY = [(0.0, 6.1, ['SUÇ DEĞİL'], ['suç', 'değil,']), (6.1, 12.9, ['SOMUT VE İNANDIRICI', 'DELİL'], ['somut', 'inandırıcı', 'delillerini']),
       (12.9, 22.0, ['VELEV Kİ…'], ['velev', 'ki'])]
LIST = [(22.0, 'Cemaat mensubu olmak'), (24.9, 'Gazetelerinde, televizyonunda çalışmak'), (29.5, 'Kurumsal ilişki kurmak'),
        (31.0, 'Okullarına gitmek'), (32.3, 'Öğretmenlik yapmak'), (33.8, 'Himmete bağış yapmak')]

def speech_frame(st, lt):
    im = BG.copy(); band(im)
    ch = max(c for c in CHAP if c[0] <= st + 1e-6); chapter(im, ch[1], ch[2], (st - ch[0]))
    z = 1.0 + 0.06 * ((st - ch[0]) / 8)
    if ch[1] == 4: z = 1.0 + 0.04 * ((st - 22) / 14)
    yb = videobox(im, st, min(z, 1.12)); datetag(im, yb + 22)
    d = ImageDraw.Draw(im)
    sub = [s for s in SUBS if s[0] <= st < s[1] + 0.001]
    if ch[1] < 4:
        kk = [k for k in KEY if k[0] <= st < k[1]][0]; a = ease((st - kk[0]) * 2.2)
        y = 1140
        for ln in kk[2]:
            ctext(d, ln, y, AN(118 if len(ln) < 14 else 96), tuple(int(v * a) for v in (RED if ln == kk[2][-1] else (255, 255, 255)))); y += 132
        if sub: caption(im, sub[0][2], 1520, hl=kk[3])
    else:
        y0 = 1105
        for i, (t0, txt) in enumerate(LIST):
            if st < t0: break
            a = ease((st - t0) * 4); x = 90 - int(40 * (1 - a)); yy = y0 + i * 70
            col = tuple(int(v * a) for v in (240, 240, 240))
            d.rectangle([x, yy + 12, x + 26, yy + 38], outline=col, width=4)
            if st >= 35.2: d.line([x + 4, yy + 25, x + 12, yy + 34, x + 30, yy + 6], fill=RED, width=6)
            d.text((x + 50, yy), txt, font=MS('Bold', 42), fill=col)
        if st >= 35.2: stamp(im, 'SUÇ DEĞİL', W // 2, 1730, 120, (st - 35.2) / 0.5, rot=-10)
        if sub: caption(im, sub[0][2], 1560, size=42)
    return im

def hook_frame(lt):
    st = 35.2 + lt; im = BG.copy(); band(im)
    d = ImageDraw.Draw(im)
    ctext(d, 'CEMAATİ ELEŞTİREN KİTABI NEDENİYLE', 236, MS('ExtraBold', 38), GOLD); ctext(d, 'TUTUKLANAN GAZETECİ:', 284, MS('ExtraBold', 38), GOLD)
    yb = videobox(im, st, 1.06, 360)
    ctext(d, '"BU SUÇ', yb + 60, AN(190), 'white'); ctext(d, 'OLAMAZ Kİ."', yb + 270, AN(190), RED)
    ctext(d, 'Neyin suç olmadığını kendisinden dinleyin.', yb + 520, MS('SemiBold', 36), (210, 210, 210))
    return im

NL = 0.15   # anlatım ses gecikmesi
N1S = [(0.0, 3.0, '27 Eylül 2016.'), (3.0, 10.3, "Darbe girişiminin üzerinden 74 gün geçmişti ve Türkiye'de on binlerce kişi gözaltına alınmıştı."),
       (10.3, 13.9, 'Kameranın karşısındaki isim cemaat mensubu değildi.'),
       (13.9, 22.2, "Aksine, cemaat üzerine yazdığı 'İmamın Ordusu' kitabı nedeniyle yargılanmış ve tutuklanmış bir gazeteciydi: Ahmet Şık.")]
N2S = [(0.0, 5.8, 'Ardından en zor ihtimali ele aldı. Ya darbeyi gerçekten onlar planladıysa?')]
N3S = [(0.0, 7.6, 'Bu sözlerin ardından geçen yıllarda, saydığı eylemlerin çoğu davalarda örgüt üyeliği delili olarak gösterildi.'),
       (7.6, 12.1, 'Bir bankadaki hesap, bir okula kayıt, bir gazeteye abonelik.'),
       (12.1, 22.1, "Avrupa İnsan Hakları Mahkemesi Büyük Dairesi, 2023'teki Yalçınkaya kararında bu tür delillere dayanan mahkûmiyetin hak ihlali olduğuna hükmetti."),
       (22.1, 26.6, 'Ahmet Şık bugün Türkiye İşçi Partisi İstanbul milletvekili.'), (26.6, 29.3, 'Sorusu ise hâlâ cevap bekliyor.')]

def nsub(im, subs, at, y=1640):
    cur = [x for x in subs if x[0] <= at < x[1]]
    if not cur: return
    d = ImageDraw.Draw(im); f = PF(44); yy = y
    for ln in wrap(d, cur[0][2], f, 960): ctext(d, ln, yy, f, (226, 206, 160)); yy += 58
def narr_tag(im):
    d = ImageDraw.Draw(im); d.text((48, 232), 'ANLATIM', font=CO(28), fill=(150, 140, 125))
def dim_still(t, blur=10, br=0.32):
    fr = src(t).resize((int(760 * 1920 / 536), 1920), Image.LANCZOS); x = (fr.width - W) // 2
    return ImageEnhance.Brightness(fr.crop((x, 0, x + W, H)).filter(ImageFilter.GaussianBlur(blur))).enhance(br)

_PAPER = {}
def paper(w, h):
    if (w, h) not in _PAPER: _PAPER[(w, h)] = make_paper(w, h)
    return _PAPER[(w, h)].copy()
def put_paper(im, p, px, py, rot=-1.5):
    pr = p.rotate(rot, expand=True, resample=Image.BICUBIC, fillcolor=(0, 0, 0)); m = pr.convert('L').point(lambda v: 255 if v > 3 else 0)
    sh = Image.new('L', im.size, 0); sh.paste(m, (px + 16, py + 22)); sh = sh.filter(ImageFilter.GaussianBlur(18))
    im.paste((0, 0, 0), (0, 0), sh.point(lambda v: int(v * .7))); im.paste(pr, (px, py), m)

def n1_frame(lt):
    at = lt - NL + N1CUT
    if at < 3.0:
        im = dim_still(5.0, 12, 0.3 + 0.05 * lt); band(im); narr_tag(im); d = ImageDraw.Draw(im); a = ease(lt * 1.5)
        ctext(d, '27 EYLÜL 2016', 700, AN(150), tuple(int(v * a) for v in RED))
        ctext(d, 'Bir röportajdan', 950, MS('SemiBold', 36), tuple(int(v * a) for v in (200, 200, 200)))
    elif at < 10.3:
        k = at - 3.0; im = dim_still(5.0, 16, 0.22); band(im); narr_tag(im); d = ImageDraw.Draw(im)
        ctext(d, '15 TEMMUZ 2016', 470, CO(52), (200, 190, 170)); ctext(d, '↓', 540, MS('Bold', 60), (150, 140, 125))
        ctext(d, '27 EYLÜL 2016', 620, CO(52), (200, 190, 170))
        n = int(round(74 * ease(k / 1.6))); ctext(d, f'{n}', 720, AN(300), 'white'); ctext(d, 'GÜN', 1075, AN(90), RED)
        if k > 3.2:
            a = ease((k - 3.2) * 2); ctext(d, 'On binlerce kişi', 1220, AN(84), tuple(int(v * a) for v in (255, 255, 255)))
            ctext(d, 'gözaltına alınmıştı.', 1320, AN(84), tuple(int(v * a) for v in (255, 255, 255)))
    else:
        k = at - 10.3; im = BG.copy(); band(im); narr_tag(im)
        pw, ph = 920, 820; p = paper(pw, ph); pd = ImageDraw.Draw(p)
        pd.text((50, 44), 'DOSYA', font=CO(40), fill=RED); pd.line([50, 100, pw - 50, 100], fill=INK, width=3)
        rows = [('AD', 'Ahmet Şık'), ('MESLEK', 'Araştırmacı gazeteci'), ('CEMAAT', 'Mensubu değil'), ('KİTAP', "'İmamın Ordusu' (cemaat üzerine)"),
                ('SONUÇ', 'Yargılandı, tutuklandı'), ('ÖDÜL', '2014 UNESCO Dünya Basın Özgürlüğü Ödülü'), ('BUGÜN', 'TİP İstanbul Milletvekili')]
        times = [0.0, 0.6, 1.2, 4.0, 6.5, 8.6, 9.6]
        y = 140
        for (a_, b_), t0 in zip(rows, times):
            if k < t0: break
            pd.text((50, y), a_, font=CO(30), fill=(120, 100, 85)); yy = y
            for ln in wrap(pd, b_, CO(38), pw - 300): pd.text((250, yy), ln, font=CO(38), fill=RED if a_ == 'CEMAAT' else INK); yy += 48
            y = max(y + 82, yy + 34)
        put_paper(im, p, (W - pw) // 2, 320)
        stamp(im, '27.09.2016', W - 250, 380, 60, k / 0.4, rot=8)
        if k > 10.6: stamp(im, 'AHMET ŞIK', W // 2, 1300, 120, (k - 10.6) / 0.45, rot=-6)
    nsub(im, N1S, at); return im

def n2_frame(lt):
    at = lt - NL; im = dim_still(14.5, 8, 0.28); band(im); narr_tag(im); d = ImageDraw.Draw(im); a = ease(lt * 2)
    ctext(d, 'EN ZOR İHTİMAL', 640, AN(130), tuple(int(v * a) for v in (255, 255, 255)))
    if at > 2.5:
        b = ease((at - 2.5) * 2)
        ctext(d, 'Ya darbeyi gerçekten', 860, AN(90), tuple(int(v * b) for v in GOLD)); ctext(d, 'onlar planladıysa?', 970, AN(90), tuple(int(v * b) for v in GOLD))
    nsub(im, N2S, at); return im

def n3_frame(lt):
    at = lt - NL; im = BG.copy(); band(im); narr_tag(im); d = ImageDraw.Draw(im)
    if at < 7.6:
        y0 = 430
        for i, (_, txt) in enumerate(LIST):
            yy = y0 + i * 80; d.rectangle([90, yy + 12, 116, yy + 38], outline=(200, 200, 200), width=4); d.text((140, yy), txt, font=MS('Bold', 44), fill=(225, 225, 225))
        ctext(d, 'SONRAKİ DAVALARDA:', 330, CO(40), GOLD)
        if at > 3.0: stamp(im, '"ÖRGÜT ÜYELİĞİ" DELİLİ', W // 2, 1150, 80, (at - 3.0) / 0.5, rot=-7)
    elif at < 12.1:
        k = at - 7.6; ctext(d, 'DELİL OLARAK GÖSTERİLENLER', 330, CO(40), GOLD)
        for i, (t0, txt) in enumerate([(0.0, 'BANKA HESABI'), (1.4, 'OKUL KAYDI'), (2.6, 'GAZETE ABONELİĞİ')]):
            if k < t0: continue
            a = ease((k - t0) * 3); yy = 470 + i * 280; x0 = 110 + int(60 * (1 - a))
            d.rectangle([x0, yy, W - 110, yy + 210], outline=tuple(int(v * a) for v in RED), width=6)
            ctext(d, txt, yy + 52, AN(100), tuple(int(v * a) for v in (255, 255, 255)), x=(x0 + W - 110) // 2)
    elif at < 22.1:
        k = at - 12.1; pw, ph = 900, 900; p = paper(pw, ph); pd = ImageDraw.Draw(p)
        pd.text((pw // 2, 60), 'AVRUPA İNSAN HAKLARI MAHKEMESİ', font=CO(38), fill=INK, anchor='ma')
        pd.text((pw // 2, 120), 'BÜYÜK DAİRE', font=CO(38), fill=INK, anchor='ma'); pd.line([60, 190, pw - 60, 190], fill=INK, width=3)
        if k > 1.0: pd.text((pw // 2, 260), 'Yalçınkaya – Türkiye', font=PF(70), fill=INK, anchor='ma')
        if k > 1.8: pd.text((pw // 2, 380), '2023', font=AN(120), fill=INK, anchor='ma')
        if k > 3.5:
            yy = 580
            for ln in ['Bu tür delillere dayanan', 'mahkûmiyet:']: pd.text((pw // 2, yy), ln, font=CO(40), fill=INK, anchor='ma'); yy += 56
        put_paper(im, p, (W - pw) // 2, 330, 1.2)
        if k > 5.6: stamp(im, 'HAK İHLALİ', W // 2, 1175, 120, (k - 5.6) / 0.5, rot=-8)
    elif at < 26.6:
        k = at - 22.1; yb = videobox(im, 8.0 + k * 0.5, 1.0 + 0.02 * k, 330); d = ImageDraw.Draw(im); a = ease(k * 2)
        ctext(d, 'BUGÜN', 1220, CO(44), tuple(int(v * a) for v in GOLD)); ctext(d, 'TİP İSTANBUL MİLLETVEKİLİ', 1290, AN(100), tuple(int(v * a) for v in (255, 255, 255)))
    else:
        k = at - 26.6; a = ease(k * 2)
        ctext(d, 'Sorusu hâlâ', 560, PF(80), tuple(int(v * a) for v in (230, 230, 230))); ctext(d, 'cevap bekliyor.', 660, PF(80), tuple(int(v * a) for v in (230, 230, 230)))
        if k > 1.6:
            b = ease((k - 1.6) * 2); ctext(d, '"BU SUÇ OLAMAZ Kİ."', 880, AN(110), tuple(int(v * b) for v in RED))
            ctext(d, 'Sizce bunlar suç mu?', 1080, AN(96), tuple(int(v * b) for v in GOLD))
    nsub(im, N3S, at); return im

HOOK = 1.25
N1CUT = 0.95   # anlatım 1'in başındaki 'Washington' kelimesi kesildi
SEGS = [('hook', HOOK, 0), ('n1', 22.6 - N1CUT, 0), ('speech', 36.45, 0.0), ('n3', 32.5, 0)]
XF = 0.25

def frame_at(t):
    acc = 0
    for i, (nm, du, ss) in enumerate(SEGS):
        if t < acc + du or i == len(SEGS) - 1:
            lt = t - acc
            if nm == 'hook': return hook_frame(lt)
            if nm == 'n1': return n1_frame(lt)
            if nm == 'n2': return n2_frame(lt)
            if nm == 'n3': return n3_frame(lt)
            return speech_frame(min(ss + lt, 36.44), lt)
        acc += du

def render():
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'{TMP}/v.mp4'], stdin=subprocess.PIPE)
    total = sum(x[1] for x in SEGS); N = int(total * FPS); bounds = np.cumsum([0] + [x[1] for x in SEGS])
    pts = [float(x) for x in os.environ.get('PREVIEW', '').split(',') if x]; first = None
    for fi in range(N):
        t = fi / FPS; im = frame_at(t)
        for b in bounds[1:-1]:
            if b <= t < b + XF: im = Image.blend(frame_at(b - 1 / FPS), im, (t - b) / XF)
        if first is None: first = im
        for pt in pts:
            if int(pt * FPS) == fi: im.save(f'{TMP}/p_{pt}.jpg', quality=85)
        p.stdin.write(im.tobytes())
    for _ in range(int(0.3 * FPS)): p.stdin.write(first.tobytes())
    p.stdin.close(); p.wait(); return N / FPS + 0.3

def audio(Tt):
    def rd(args): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error'] + args + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
    n = int(Tt * SR); voice = np.zeros((n, 2), np.float32)
    af = f'aresample={SR},highpass=f=80,afade=t=in:d=0.03,loudnorm=I=-16:TP=-2'
    hk = rd(['-ss', '35.2', '-t', str(HOOK), '-i', SRC, '-af', af]); voice[:len(hk)] = hk[:n]
    acc = 0; hits = [0.0]
    for nm, du, ss in SEGS:
        if nm == 'speech':
            sp = rd(['-ss', str(ss), '-t', str(du), '-i', SRC, '-af', af + f',afade=t=out:st={du - 0.08}:d=0.08']); i = int(acc * SR); voice[i:i + len(sp)] = sp[:n - i]
        elif nm.startswith('n'):
            v = rd((['-ss', str(N1CUT)] if nm == 'n1' else []) + ['-i', f'{D}/anlatim{nm[1]}.mp3', '-af', f'aresample={SR},highpass=f=60,loudnorm=I=-16:TP=-2']) * 0.95
            i = int((acc + NL) * SR); L = min(len(v), n - i); voice[i:i + L] = v[:L]; hits.append(acc)
        acc += du
    m = rd(['-i', MUSIC]); m = np.tile(m, (n // len(m) + 1, 1))[:n] * 0.30
    env = np.convolve(np.abs(voice).mean(1), np.ones(int(0.3 * SR)) / int(0.3 * SR), 'same'); m *= (1 - 0.65 * np.clip(env / 0.04, 0, 1))[:, None]
    fo = int(1.0 * SR); m[-fo:] *= np.linspace(1, 0, fo)[:, None]
    tt = np.arange(int(0.7 * SR)) / SR; hit = (np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 5) * 0.55)[:, None]
    for at in hits:
        i = int(at * SR); L = min(len(hit), n - i); m[i:i + L] += hit[:L]
    (voice + m).astype(np.float32).tofile(f'{TMP}/mix.f32')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{TMP}/mix.f32',
                    '-af', 'alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1.5', '-ar', str(SR), f'{TMP}/mix.wav'], check=True)

if __name__ == '__main__':
    if os.environ.get('ONLY'):
        for t in os.environ['ONLY'].split(','): frame_at(float(t)).save(f'{TMP}/o_{t}.jpg', quality=85)
    else:
        Tt = render(); audio(Tt)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/v.mp4', '-i', f'{TMP}/mix.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', str(SR), '-shortest', OUT], check=True)
        print(OUT)
