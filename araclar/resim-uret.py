# Resimsiz kelimelere resim üretir: rehber/img/kelime/f_*.webp + rehber/kelimebild2.js, ayrıca sw.js içindeki liste.
# Çalıştırma: python araclar/resim-uret.py <fluent-emoji-3d paketinin assets klasörü>   (npm pack @lobehub/fluent-emoji-3d)
# Resimler: Microsoft Fluent Emoji (MIT). Sayı, renk, gün ve aylar burada çizilir. Eşleştirme: araclar/kelimeresim.txt
import sys, os, re, json, hashlib
from PIL import Image, ImageDraw, ImageFont
sys.stdout.reconfigure(encoding='utf-8')
SRC = sys.argv[1]; R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(R, 'rehber/img/kelime')
rd = lambda f: open(os.path.join(R, f), encoding='utf-8').read()
have = set(re.findall(r'^"([^"]+)": "', rd('rehber/kelimebild.js').split('KELIME_KAYNAK')[0], re.M))
words = []
for src in (rd('rehber/woerter.js').split('`')[1], rd('ileri.js').split('ILERI_KELIME = `')[1].split('`')[0]):
    for l in src.split('\n'):
        l = l.strip()
        if l and l[0] != '#' and ';' in l:
            de = l.split(';')[0].strip()
            if de not in have and de not in words: words.append(de)
bare = {}
for w in words: bare.setdefault(re.sub(r'^(der|die|das) ', '', w), []).append(w)

files = set(os.listdir(SRC))
def asset(e):
    cp = ['%04x' % ord(c) for c in e]
    for c in ('-'.join(cp), '-'.join(cp + ['fe0f']), '-'.join(x for x in cp if x != 'fe0f')):
        if c + '.webp' in files: return c
    return None
def split(s):  # resimlere ayır: bilinen en uzun dizi
    out, i = [], 0
    while i < len(s):
        for j in range(len(s), i, -1):
            a = asset(s[i:j])
            if a: out.append(a); i = j; break
        else: return None
    return out
S = 240
PAL = ['#fdf1e3', '#e8f3fb', '#eaf6ea', '#fbeaf0', '#f1edfb', '#fdf6dc']
def canvas(key):
    return Image.new('RGB', (S, S), PAL[int(hashlib.md5(key.encode()).hexdigest(), 16) % len(PAL)])
def save(im, name): im.save(os.path.join(OUT, name), 'WEBP', quality=80, method=6)
def emo(parts):
    name = 'f_' + '_'.join(parts) + '.webp'; im = canvas(name)
    n = len(parts); k = 184 if n == 1 else 128
    pos = [((S - k) // 2,) * 2] if n == 1 else [(6, 22), (S - k - 6, S - k - 22)] if n == 2 else [(0, 80), (80, 80), (160, 80)]
    if n == 3: k = 80
    for p, xy in zip(parts, pos):
        e = Image.open(os.path.join(SRC, p + '.webp')).convert('RGBA').resize((k, k), Image.LANCZOS); im.paste(e, xy, e)
    save(im, name); return name
font = lambda s: ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', s)
def text(d, y, t, size, fill):
    f = font(size); w = d.textlength(t, font=f)
    while w > S - 40: size -= 4; f = font(size); w = d.textlength(t, font=f)
    d.text((S / 2, y), t, font=f, fill=fill, anchor='mm')

M, used, bad = {}, set(), []
for l in rd('araclar/kelimeresim.txt').split('\n'):
    if not l.strip() or l[0] == '#' or ': ' not in l: continue
    e, ws = l.split(': ', 1); ps = split(e.strip())
    if not ps: bad.append(e); continue
    hit = [(w, f) for w in (x.strip() for x in ws.split(',')) for f in bare.get(w, [])]
    for w in (x.strip() for x in ws.split(',')):
        if w not in bare and not any(re.sub(r'^(der|die|das) ', '', h) == w for h in have): used.add(w)
    if hit:
        n = emo(ps)
        for w, f in hit: M.setdefault(f, n)
# Sayılar
for i, w in {**dict(enumerate('null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn'.split())), 20: 'zwanzig', 30: 'dreißig', 40: 'vierzig', 50: 'fünfzig', 60: 'sechzig', 70: 'siebzig', 80: 'achtzig', 90: 'neunzig', 100: 'hundert', 1000: 'tausend'}.items():
    if w in bare: n = f'z_{i}.webp'; im = canvas(n); text(ImageDraw.Draw(im), S / 2, str(i), 130, '#1f2a56'); save(im, n); M[w] = n
for w, t in (('erste', '1.'), ('zweite', '2.'), ('dritte', '3.'), ('die Million', '1 000 000'), ('die Hälfte', '½'), ('halb', '½'), ('das Viertel', '¼')):
    if w in words: n = 'z_' + {'1.': '1st', '2.': '2nd', '3.': '3rd', '½': 'halb', '¼': 'viertel'}.get(t, 'million') + '.webp'; im = canvas(n); text(ImageDraw.Draw(im), S / 2, t, 120, '#1f2a56'); save(im, n); M[w] = n
# Renkler
for w, c in dict(rot='#e02b2b', blau='#2257d6', grün='#25a244', gelb='#ffd21f', schwarz='#151515', weiß='#ffffff', grau='#8f949b', braun='#7b4a24', orange='#ff8a1c', rosa='#ff8fb8', lila='#8b45c9').items():
    if w in bare: n = 'r_' + c[1:] + '.webp'; im = Image.new('RGB', (S, S), '#eef1f5'); d = ImageDraw.Draw(im); d.ellipse((36, 36, S - 36, S - 36), fill=c, outline='#c8ced8', width=3); save(im, n); M[w] = n
# Yer edatları: kutu ve top
def prep(w, balls, boxes=((70, 90, 170, 190),), front=True):
    n = 'e_' + w + '.webp'; im = canvas(n); d = ImageDraw.Draw(im)
    def box():
        for b in boxes: d.rounded_rectangle(b, 10, fill='#c58f5a', outline='#8a5a2b', width=4); d.line((b[0], b[1] + 24, b[2], b[1] + 24), fill='#8a5a2b', width=4)
    def ball():
        for x, y, r in balls: d.ellipse((x - r, y - r, x + r, y + r), fill='#e0343f', outline='#9c1b25', width=4)
    (box(), ball()) if front else (ball(), box())
    save(im, n.replace('ü', 'ue')); M[w] = n.replace('ü', 'ue')
prep('auf', [(120, 62, 28)]); prep('unter', [(120, 202, 26)], ((50, 70, 190, 110), (54, 110, 70, 224), (170, 110, 186, 224))); prep('neben', [(204, 164, 26)], ((40, 90, 150, 190),))
prep('vor', [(120, 170, 40)]); prep('hinter', [(120, 84, 38)], front=False); prep('zwischen', [(120, 164, 24)], ((14, 100, 88, 190), (152, 100, 226, 190)))
# Günler ve aylar: takvim yaprağı (Almanca adı yazmaz, cevabı vermez)
def leaf(n, big, sub):
    im = canvas(n); d = ImageDraw.Draw(im); d.rounded_rectangle((34, 30, S - 34, S - 26), 22, fill='#ffffff', outline='#d5dbe6', width=3)
    d.rounded_rectangle((34, 30, S - 34, 84), 22, fill='#d7373f'); d.rectangle((34, 62, S - 34, 84), fill='#d7373f'); text(d, 57, sub, 26, '#ffffff'); text(d, 146, big, 84, '#1f2a56'); save(im, n); return n
for i, (w, t) in enumerate(zip('Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag'.split(), 'Pzt Sal Çar Per Cum Cmt Paz'.split())): M['der ' + w] = leaf(f'g_{i+1}.webp', t, f'{i+1}. gün')
for i, w in enumerate('Januar Februar März April Mai Juni Juli August September Oktober November Dezember'.split()): M['der ' + w] = leaf(f'm_{i+1}.webp', str(i + 1), f'{i+1}. ay')
M = {w: M[w] for w in words if w in M}
keep = set(M.values())
for f in os.listdir(OUT):
    if re.match(r'^[fzrgme]_', f) and f not in keep: os.remove(os.path.join(OUT, f))
open(os.path.join(R, 'rehber/kelimebild2.js'), 'w', encoding='utf-8', newline='\n').write('// ÜRETİLDİ: araclar/resim-uret.py — elle düzenleme. Çizimler: Microsoft Fluent Emoji (MIT lisansı, © Microsoft Corporation)\nObject.assign(window.KELIME_BILD, {\n' + ',\n'.join(json.dumps(k, ensure_ascii=False) + ': ' + json.dumps(v) for k, v in M.items()) + '\n});\n')
sw = rd('sw.js'); lst = '  ...`' + ' '.join(sorted(keep)) + "`.split(' ').map(f => './rehber/img/kelime/' + f), // resim-uret.py\n"
sw = re.sub(r"^  \.\.\.`[^`]*`[^\n]*// resim-uret\.py\n", '', sw, flags=re.M); i = sw.index('];', sw.index('const IMAGES')); sw = sw[:i] + lst + sw[i:]
open(os.path.join(R, 'sw.js'), 'w', encoding='utf-8', newline='\n').write(sw)
print('resimli yeni kelime', len(M), '/', len(words), '· dosya', len(keep), '· KB', sum(os.path.getsize(os.path.join(OUT, f)) for f in keep) // 1024)
print('bulunamayan resim:', bad); print('listede olmayan kelime:', sorted(used))
for L, src in (('A1-B1', rd('rehber/woerter.js')),):
    lv = ''; st = {}
    for l in src.split('`')[1].split('\n'):
        l = l.strip()
        if l[:1] == '#': lv = l[1:3]
        elif ';' in l:
            a = st.setdefault(lv, [0, 0]); a[0] += 1; a[1] += (l.split(';')[0].strip() in M or l.split(';')[0].strip() in have)
    print(st)
