# ChatGPT'den gelen 3×3 tabloyu 9 kelime resmine böler: rehber/img/kelime/yz_NNN.webp (NNN = resimprompt.txt'deki sıra)
# Tablo: python3 araclar/resim_kes.py <tablo no> <resim>   ·   tek resim: python3 araclar/resim_kes.py '<kelime>' <resim>   ·   sonra: python3 araclar/resim_kes.py liste
import sys, os, json, re
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from resim_prompt import S, L
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(R, 'rehber/img/kelime')
def bantlar(im, eksen):  # beyaz ayırıcı çizgilerin arasındaki 3 aralık
    g = im.convert('L'); n = g.size[eksen]; m = g.size[1 - eksen]; px = g.load()
    beyaz = [sum((px[i, j] if eksen == 0 else px[j, i]) > 235 for j in range(0, m, 3)) > .93 * len(range(0, m, 3)) for i in range(n)]
    out, b = [], None
    for i in range(n + 1):
        w = i == n or beyaz[i]
        if not w and b is None: b = i
        if w and b is not None:
            if i - b > n * .2: out.append((b, i))
            b = None
    assert len(out) == 3 and max(y - x for x, y in out) - min(y - x for x, y in out) < n * .03, ('ızgara bulunamadı', out)
    return out
def kes(no, yol):
    im = Image.open(yol).convert('RGB'); X, Y = bantlar(im, 0), bantlar(im, 1)
    for i in range(9):
        (a, c), (b, d) = X[i % 3], Y[i // 3]; k = min(c - a, d - b) - 6; x, y = (a + c - k) // 2, (b + d - k) // 2
        im.crop((x, y, x + k, y + k)).resize((400, 400), Image.LANCZOS).save(os.path.join(OUT, f'yz_{(no - 1) * 9 + i + 1:03d}.webp'), 'WEBP', quality=80, method=6)
    print('tablo', no, ', '.join(S[no - 1]['kelimeler']))
def tek(w, yol):
    i = [x for x, _ in L].index(w); im = Image.open(yol).convert('RGB'); k = min(im.size)
    im.crop(((im.width - k) // 2, (im.height - k) // 2, (im.width + k) // 2, (im.height + k) // 2)).resize((480, 480), Image.LANCZOS).save(os.path.join(OUT, f'yz_{i + 1:03d}.webp'), 'WEBP', quality=80, method=6); print(f'yz_{i + 1:03d}', w)
def liste():
    m = {w: f'yz_{i + 1:03d}.webp' for i, (w, _) in enumerate(L) if os.path.exists(os.path.join(OUT, f'yz_{i + 1:03d}.webp'))}
    open(os.path.join(R, 'rehber/kelimebild3.js'), 'w', encoding='utf-8').write('// ÜRETİLDİ: araclar/resim_kes.py — elle düzenleme. Resimler yapay zekâ (ChatGPT) ile üretildi; bkz. img/kelime/LISANS.txt\nObject.assign(window.KELIME_BILD, ' + json.dumps(m, ensure_ascii=False, indent=0) + ');\n')
    p = os.path.join(R, 'sw.js'); t = open(p, encoding='utf-8').read(); yeni = '  ...`' + ' '.join(m.values()) + "`.split(' ').map(f => './rehber/img/kelime/' + f),\n"
    t = re.sub(r"  \.\.\.`yz_[^\n]*\n", '', t); i = t.index("\n", t.index("  ...`e_auf.webp")) + 1
    open(p, 'w', encoding='utf-8').write(t[:i] + yeni + t[i:])
    print(len(m), 'resim')
if __name__ == '__main__': liste() if sys.argv[1] == 'liste' else kes(int(sys.argv[1]), sys.argv[2]) if sys.argv[1].isdigit() else tek(sys.argv[1], sys.argv[2])
