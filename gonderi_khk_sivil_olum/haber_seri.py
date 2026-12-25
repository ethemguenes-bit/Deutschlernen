"""KHK konuşması – 4 parçalık haber serisi ('KHK DOSYASI'). PART=1..4; NAME/ROLE env; PREVIEW=t1,t2."""
import os, sys, subprocess, numpy as np
sys.path.insert(0, '/home/user/Deutschlernen/gonderi_feti_yildiz')
from tasarim_ornekleri import MS, TL, W, H
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); SRC = f'{D}/kaynak.mp4'; FPS = 30
PART = int(os.environ.get('PART', '1'))
SC = f'/tmp/claude-0/s/176994638755/scratchpad/haber{PART}'; os.makedirs(SC, exist_ok=True)
NAME = os.environ.get('NAME', 'TBMM GENEL KURULU'); ROLE = os.environ.get('ROLE', 'DEM Parti · KHK mağdurları üzerine konuşma')
NAVY = (11, 31, 58); NAVY2 = (18, 44, 80); RED = (200, 30, 40); YEL = (255, 204, 0); WH = (255, 255, 255)
SERIES = 'KHK DOSYASI'
MANSET = {1: ['KHK İLE “BİR GECEDE”', 'HAYATLARINDAN KOPARILDILAR'], 2: ['İTİRAZ HAKKI YOK,', 'İSİMLER AİHM ÖNÜNDE'],
          3: ['“SİVİL ÖLÜME TERK EDİP', 'GÖRÜNMEZ KILMAK İSTİYORSUNUZ”'], 4: ['SIRRI SÜREYYA ÖNDER’İN', '“MAZLUMUN AHI” KONUŞMASI']}
ONCEKI = {2: 'KHK ile bir gecede işinden olanlar, beraat ettiği hâlde işine dönemeyenler',
          3: 'İrtibat-iltisak tanımları ve AİHM önündeki isimler', 4: '“Sivil ölüm” sözleri ve “KHK zulmüne son verilmeli” çağrısı'}
P = {
 1: dict(cuts=[(9.15, 14.45), (19.45, 49.6)],
    sent=[([(9.2, '…çünkü hukuksuzluklar son bulmadı.')], 11.05), ([(11.3, 'Yaşam hakkı ihlalleri, hak gaspları son bulmadı, bulmuyor.')], 14.4),
          ([(19.5, 'KHK ile bir gecede işinden, aşından, eşinden, ailesinden, toprağından,'), (24.45, 'arkadaşlarından, kürsüsünden koparılan,')], 27.4),
          ([(27.75, 'toplumdan dışlanan, şiddete maruz kalan'), (30.0, 'on binlerce insan')], 31.9),
          ([(32.1, 'yaşadıklarıyla'), (33.6, 'dünden bugüne'), (35.15, 'karşımızda dipdiri duruyorlar.')], 37.6),
          ([(38.0, 'KHK’lerin hukuksuzlukları bir yana,'), (40.65, 'adil yargılanma hakkı bir yana,')], 43.0),
          ([(43.2, 'hakkında herhangi bir yargı kararı olmayan ya da'), (46.2, 'beraat ettiği hâlde işine dönemeyen insanlar var.')], 49.6)],
    cards=[(30.0, 'ON BİNLERCE İNSAN', 31.9), (46.3, 'BERAAT ETTİ, İŞİNE DÖNEMEDİ', 49.55)]),
 2: dict(cuts=[(50.0, 63.3), (66.3, 71.6)],
    sent=[([(50.14, 'İrtibat ve iltisak kavramlarınız,'), (53.0, 'örgüte üye olmamakla birlikte örgüt adına suç işlemek tanımlarınız,')], 57.9),
          ([(58.37, 'sendika üyeliğinden tutun,'), (60.65, 'daha hakkında somut hiçbir gerekçe olmadan')], 63.25),
          ([(66.46, 'itiraz hakkı bile tanımadığınız isimler'), (69.3, 'bugün Avrupa İnsan Hakları Mahkemesi önünde.')], 71.6)],
    cards=[(58.4, 'SENDİKA ÜYELİĞİ BİLE', 60.5), (66.6, 'İTİRAZ HAKKI YOK', 69.2), (69.35, 'İSİMLER AİHM ÖNÜNDE', 71.6)]),
 3: dict(cuts=[(72.2, 83.45), (88.95, 99.5)],
    sent=[([(72.34, 'Kurum kanaati nedir Allah aşkına?')], 74.9),
          ([(75.2, 'Onları sivil ölüme terk edip'), (77.7, 'hayalete çevirip'), (79.45, 'görünmez kılmak istiyorsunuz.')], 81.6),
          ([(81.79, 'Ama öyle olmayacak.')], 83.45), ([(89.12, 'O yüzden hazır barış demişken,')], 91.5)],
    cards=[(72.5, '“KURUM KANAATİ NEDİR?”', 74.8), (75.3, 'SİVİL ÖLÜM', 79.3), (81.8, '“AMA ÖYLE OLMAYACAK”', 83.45)], talep=(91.55, 95.07)),
 4: dict(cuts=[(100.1, 108.65), (112.6, 120.75), (126.0, 130.75)], vend={2: 128.85},
    sent=[([(100.2, 'Sırrı Süreyya Önder’i saygıyla anıyorum.')], 102.45),
          ([(102.79, 'Bu kürsüde'), (104.04, '“Mazlumun ahı devirir şahı” diye başlayan bir konuşması vardı.')], 108.6),
          ([(112.78, '“Öğretim üyesi sizden olmayabilir.'), (114.98, 'Ne var bunda?'), (116.34, 'Size çok karşı da olabilirler.')], 118.2),
          ([(118.44, 'Siz bu ülkenin sahibi misiniz?”')], 120.75),
          ([(126.2, 'Tekrar tekrar bu konuşmayı izlemenizi tavsiye ediyorum.')], 130.75)],
    cards=[(104.1, '“MAZLUMUN AHI DEVİRİR ŞAHI”', 108.6), (118.5, '“SİZ BU ÜLKENİN SAHİBİ MİSİNİZ?”', 120.75)]),
}[PART]
CUTS = P['cuts']; OFF = []; acc = 0.0
for a, b in CUTS: OFF.append((a, b, acc)); acc += b - a
CUTDUR = acc; END = 2.8 if PART == 4 else 0.5; DUR = round(CUTDUR + END, 2)
def E(s):
    for a, b, o in OFF:
        if a - 0.3 <= s <= b + 0.3: return o + min(max(0, s - a), b - a)
    raise ValueError(s)
ease = lambda x: 0 if x <= 0 else 1 if x >= 1 else 1 - (1 - x) ** 3
ap = lambda t, a, d=0.3: ease((t - a) / d)
SENT = [([(E(s), c) for s, c in ch], E(e)) for ch, e in P['sent']]
CARDS = [(E(a), s, E(b)) for a, s, b in P['cards']]
TAL = [E(x) for x in P['talep']] if 'talep' in P else None
KEYS = {'gecede', 'işinden,', 'aşından,', 'eşinden,', 'binlerce', 'insan', 'dipdiri', 'beraat', 'dönemeyen', 'hukuksuzluklar', 'ihlalleri,', 'gaspları',
        'İrtibat', 'iltisak', 'sendika', 'somut', 'itiraz', 'Avrupa', 'İnsan', 'Hakları', 'Mahkemesi', 'sivil', 'ölüme', 'hayalete', 'görünmez', 'olmayacak.',
        '“Mazlumun', 'ahı', 'devirir', 'şahı”', 'sahibi', 'misiniz?”', 'barış'}
VY, VH_ = 200, 1216                      # video alanı
_tk = f'   {SERIES}  ·  4 bölümlük seri  ·  TBMM Genel Kurulu konuşması  ·  Görüntü: TBMM Genel Kurulu  ·'
_tf = MS('SemiBold', 30); TKW = ImageDraw.Draw(Image.new('L', (1, 1))).textbbox((0, 0), _tk, font=_tf)[2] + 40
TICKIMG = Image.new('RGBA', (TKW * 3, 85), (6, 16, 32, 255))
_one = Image.new('RGBA', (TKW, 85), (6, 16, 32, 255)); ImageDraw.Draw(_one).text((0, 42), _tk, font=_tf, fill=(200, 210, 225), anchor='lm')
for _k in range(3): TICKIMG.paste(_one, (_k * TKW, 0))
SF = MS('Bold', 50); SLH = 66

def subtitle(d, t):
    if t < 2.3 or t >= CUTDUR or (TAL and t >= TAL[0] - 0.05): return
    for ch, e in SENT:
        if ch[0][0] - 0.05 <= t < e: break
    else: return
    fade = ap(t, ch[0][0] - 0.05, 0.15) * (1 - ap(t, e - 0.12, 0.12))
    ws = [(w_, ct) for ct, c in ch for w_ in c.split()]; lines, cur = [], []
    for it in ws:
        if cur and TL(' '.join(x[0] for x in cur + [it]), SF) > 960: lines.append(cur); cur = []
        cur.append(it)
    lines.append(cur)
    y = 1715 - len(lines) * SLH // 2
    for ln in lines:
        x = (W - TL(' '.join(w_ for w_, _ in ln), SF)) / 2
        for w_, ct in ln:
            a = (0.35 + 0.65 * ap(t, ct, 0.2)) * fade; col = YEL if (w_ in KEYS and t >= ct) else WH
            d.text((x, y), w_, font=SF, fill=col + (int(255 * a),)); x += TL(w_ + ' ', SF)
        y += SLH

def frame(t, sp):
    im = Image.new('RGBA', (W, H), NAVY + (255,)); im.paste(sp, (0, VY))
    d = ImageDraw.Draw(im)
    # üst bant
    d.rectangle([0, 0, W, VY], fill=NAVY + (255,)); d.rectangle([0, VY - 6, W, VY], fill=RED + (255,))
    tag = "TBMM’DEN · GÜNDEM"; tw = TL(tag, MS('ExtraBold', 30)); d.rectangle([50, 62, 50 + tw + 40, 112], fill=RED + (255,)); d.text((70, 87), tag, font=MS('ExtraBold', 30), fill=WH, anchor='lm')
    d.text((50, 150), SERIES, font=MS('Black', 40), fill=WH, anchor='lm')
    d.text((W - 50, 150), f'BÖLÜM {PART}/4', font=MS('Black', 40), fill=YEL, anchor='rm')
    for k in range(4):
        x = W - 50 - (4 - k) * 60 + 10; d.rectangle([x, 80, x + 44, 92], fill=(YEL if k < PART else (70, 90, 120)) + (255,))
    # isim bandı (baştan sona, yüzün altında)
    d.rectangle([40, 1262, 40 + 12, 1388], fill=RED + (255,))
    nw = max(TL(NAME, MS('Black', 46)), TL(ROLE, MS('SemiBold', 28))) + 60
    d.rectangle([52, 1262, 52 + nw, 1388], fill=(255, 255, 255, 240)); d.text((80, 1272), NAME, font=MS('Black', 46), fill=NAVY); d.text((80, 1336), ROLE, font=MS('SemiBold', 28), fill=(70, 80, 100))
    # manşet
    d.rectangle([0, 1415, W, 1600], fill=RED + (255,))
    for k, ln in enumerate(MANSET[PART]):
        f = MS('Black', 56)
        while TL(ln, f) > W - 100: f = MS('Black', f.size - 2)
        d.text((W / 2, 1462 + k * 76), ln, font=f, fill=WH, anchor='mm')
    # altyazı zemini
    d.rectangle([0, 1600, W, 1835], fill=NAVY2 + (255,))
    # kayan bant
    x0 = int((t * 110) % TKW); im.paste(TICKIMG.crop((x0, 0, x0 + W, 85)), (0, 1835))
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dd = ImageDraw.Draw(ov)
    subtitle(dd, t)
    # alıntı kartları (göğüs hizası, yüz üstünde değil)
    for a0, s, b0 in CARDS:
        if a0 <= t < b0:
            a = ap(t, a0, 0.2) * (1 - ap(t, b0 - 0.2, 0.2)); f = MS('Black', 54)
            while TL(s, f) > W - 200: f = MS('Black', f.size - 2)
            w_ = TL(s, f) + 80; x = (W - w_) / 2 + 30 * (1 - a); y = 1080
            dd.rectangle([x, y, x + w_, y + 110], fill=(255, 255, 255, int(245 * a))); dd.rectangle([x, y, x + 14, y + 110], fill=RED + (int(255 * a),))
            dd.text((x + 14 + (w_ - 14) / 2, y + 55), s, font=f, fill=NAVY + (int(255 * a),), anchor='mm')
    # önceki bölüm kartı
    if PART in ONCEKI and 2.3 <= t < 6.0:
        a = ap(t, 2.3, 0.3) * (1 - ap(t, 5.7, 0.3)); y = 1060
        dd.rectangle([60, y, W - 60, y + 160], fill=NAVY + (int(235 * a),)); dd.rectangle([60, y, W - 60, y + 8], fill=YEL + (int(255 * a),))
        dd.text((90, y + 28), 'ÖNCEKİ BÖLÜMDE', font=MS('ExtraBold', 28), fill=YEL + (int(255 * a),))
        tx = ONCEKI[PART]; f = MS('SemiBold', 34); words = tx.split(); l1 = ''
        while words and TL(l1 + ' ' + words[0], f) < W - 200: l1 = (l1 + ' ' + words.pop(0)).strip()
        dd.text((90, y + 72), l1, font=f, fill=WH + (int(255 * a),)); dd.text((90, y + 112), ' '.join(words), font=f, fill=WH + (int(255 * a),))
    # talepler (bölüm 3)
    if TAL:
        for k, (ts, s, c) in enumerate([(TAL[0], 'KHK ZULMÜNE SON VERİLMELİ', RED), (TAL[1], 'İNFAZ DÜZENLEMESİ KHK MAĞDURLARINI DA KAPSAMALI', YEL)]):
            a = ap(t, ts, 0.25)
            if a <= 0 or t >= CUTDUR: continue
            f = MS('Black', 44); ls = [s] if TL(s, f) < W - 140 else [' '.join(s.split()[:3]), ' '.join(s.split()[3:])]
            y = 1625 + (0 if k == 0 else 70) + int(20 * (1 - a))
            if k == 0 and t >= TAL[1]: y = 1615
            for j, ln in enumerate(ls): dd.text((W / 2, y + 30 + j * 54), ln, font=f, fill=(WH if k == 0 else YEL) + (int(255 * a),), anchor='mm')
    # 0. kare: açılış kartı
    a = 1 - ap(t, 2.0, 0.35)
    if a > 0:
        dd.rectangle([0, VY, W, 1415], fill=NAVY + (int(225 * a),))
        dd.text((W / 2, 560), SERIES, font=MS('Black', 110), fill=WH + (int(255 * a),), anchor='mm')
        dd.rectangle([W / 2 - 170, 640, W / 2 + 170, 700], fill=RED + (int(255 * a),)); dd.text((W / 2, 670), f'BÖLÜM {PART} / 4', font=MS('Black', 40), fill=WH + (int(255 * a),), anchor='mm')
        dd.text((W / 2, 790), 'TBMM Genel Kurulu’ndaki konuşmadan', font=MS('SemiBold', 36), fill=(200, 210, 225, int(255 * a)), anchor='mm')
    # kapanış kartı
    if t >= CUTDUR and PART == 4:
        a = ap(t, CUTDUR, 0.35); dd.rectangle([0, VY, W, 1415], fill=NAVY + (int(255 * a),)); al = int(255 * a)
        if PART < 4:
            dd.text((W / 2, 560), 'DEVAMI', font=MS('Black', 60), fill=YEL + (al,), anchor='mm')
            dd.text((W / 2, 660), f'{PART + 1}. BÖLÜMDE', font=MS('Black', 96), fill=WH + (al,), anchor='mm')
            for k, ln in enumerate(MANSET[PART + 1]):
                f = MS('ExtraBold', 44)
                while TL(ln, f) > W - 120: f = MS('ExtraBold', f.size - 2)
                dd.text((W / 2, 800 + k * 60), ln, font=f, fill=(210, 218, 230, al), anchor='mm')
        else:
            dd.text((W / 2, 420), f'{SERIES} · 4 BÖLÜM', font=MS('Black', 56), fill=YEL + (al,), anchor='mm')
            for k in range(4):
                y = 520 + k * 175; dd.rectangle([80, y, 140, y + 60], fill=RED + (al,)); dd.text((110, y + 30), str(k + 1), font=MS('Black', 40), fill=WH + (al,), anchor='mm')
                for j, ln in enumerate(MANSET[k + 1]):
                    f = MS('Bold', 34)
                    while TL(ln, f) > W - 220: f = MS('Bold', f.size - 2)
                    dd.text((170, y + j * 46), ln, font=f, fill=WH + (al,))
    im.alpha_composite(ov)
    a = min(1, (DUR - t) / 0.4)
    out = im.convert('RGB'); return out if a >= 1 else Image.blend(Image.new('RGB', (W, H), NAVY), out, a)

if __name__ == '__main__':
    cut = f'{SC}/cut.mkv'
    if not os.path.exists(cut):
        VE = P.get('vend', {})
        fc = ''.join((f'[0:v]trim={a}:{VE[i]},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={b - VE[i] + 0.1}[v{i}];' if i in VE else f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}];') + f'[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b-a-0.03}:d=0.03[a{i}];' for i, (a, b) in enumerate(CUTS))
        fc += ''.join(f'[v{i}][a{i}]' for i in range(len(CUTS))) + f'concat=n={len(CUTS)}:v=1:a=1[cv][ca];[cv]fps={FPS},crop=640:720:320:0,scale={W}:{VH_}:flags=lanczos,unsharp=5:5:0.6[vo]'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-filter_complex', fc, '-map', '[vo]', '-map', '[ca]', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-c:a', 'pcm_s16le', cut], check=True)
    def frames():
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', cut, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL); last = None
        for n in range(int(DUR * FPS)):
            b = p.stdout.read(W * VH_ * 3)
            if len(b) == W * VH_ * 3: last = Image.frombytes('RGB', (W, VH_), b)
            yield n / FPS, last
        p.kill()
    PV = os.environ.get('PREVIEW')
    if PV:
        want = sorted(float(x) for x in PV.split(','))
        for t, sp in frames():
            if want and t >= want[0] - 1e-6: frame(t, sp).save(f'{SC}/pv_{t:05.1f}.jpg', quality=85); want.pop(0)
            if not want: break
        print('pv ok'); sys.exit()
    wr = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', f'{SC}/v.mp4'], stdin=subprocess.PIPE)
    for t, sp in frames(): wr.stdin.write(frame(t, sp).tobytes())
    wr.stdin.close(); wr.wait()
    A = f'{SC}/a.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', cut, '-stream_loop', '-1', '-i', f'{D}/fon_muzigi.wav', '-filter_complex',
        f'[0:a]aresample=48000,highpass=f=80,afftdn=nf=-25,acompressor,loudnorm=I=-16,apad=whole_dur={DUR},atrim=0:{DUR},asplit=2[v][sc];'
        f'[1:a]aresample=48000,atrim=0:{DUR},volume=-16dB,afade=t=in:d=1,afade=t=out:st={DUR-2}:d=2[m];'
        f'[m][sc]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=400[md];'
        f'[v][md]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5,aresample=48000', '-ar', '48000', A], check=True)
    out = f'{D}/khk_dosyasi_bolum{PART}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{SC}/v.mp4', '-i', A, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
                    '-t', str(DUR), '-movflags', '+faststart', out], check=True)
    print('bitti', PART, DUR)
