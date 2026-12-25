# Kelime seslerini üretir: Microsoft Edge "Conrad" sesi (de-DE-ConradNeural), her kelime ayrı bir MP3.
#   pip install edge-tts
#   python3 tools/kelime_ses_uret.py
# Kelimeler: index.html → WORD_DATA (A1–B1) ve ileri.js → ILERI_KELIME (B2–C1), sırayla, her kelime bir kez.
# Çıktı: ses/conrad/NNNN.mp3 ve kelimeses.js (window.KELIME_SES: kelime → numara).
# Var olan dosyalar yeniden üretilmez; yeni kelime eklenince betiği tekrar çalıştırmak yeter.
# Kelime listesi değişir de numaralar kayarsa ses/conrad/ klasörünü silip baştan üretin.
import asyncio, json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SES_DIR = 'ses/conrad'
VOICE, RATE = 'de-DE-ConradNeural', '-10%'


def kelimeler():
    html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    ileri = open(os.path.join(ROOT, 'ileri.js'), encoding='utf-8').read()
    metinler = [re.search(r'const WORD_DATA\s*=\s*`([\s\S]*?)`;', html).group(1),
                re.search(r'window\.ILERI_KELIME\s*=\s*`([\s\S]*?)`', ileri).group(1)]
    out = []
    for t in metinler:
        for satir in t.split('\n'):
            s = satir.strip()
            if not s or s.startswith('#') or ';' not in s:
                continue
            w = s.split(';', 1)[0].strip()
            if w and w not in out:
                out.append(w)
    return out


async def uret(liste):
    import edge_tts
    proxy = os.environ.get('HTTPS_PROXY') or None
    sem = asyncio.Semaphore(8)
    hatalar = []

    async def bir(w, yol):
        if os.path.exists(yol) and os.path.getsize(yol) > 1000:
            return
        async with sem:
            for deneme in range(4):
                try:
                    await edge_tts.Communicate(w, VOICE, rate=RATE, proxy=proxy).save(yol)
                    if os.path.getsize(yol) > 1000:
                        return
                except Exception:
                    await asyncio.sleep(2 * (deneme + 1))
            hatalar.append(w)

    await asyncio.gather(*(bir(w, os.path.join(ROOT, SES_DIR, n + '.mp3')) for w, n in liste))
    return hatalar


def main():
    os.makedirs(os.path.join(ROOT, SES_DIR), exist_ok=True)
    liste = [(w, f'{i + 1:04d}') for i, w in enumerate(kelimeler())]
    if '--sadece-liste' not in sys.argv:
        hatalar = asyncio.run(uret(liste))
        if hatalar:
            print('Üretilemeyen kelimeler (tekrar çalıştırın):', hatalar)
            sys.exit(1)
    harita = {w: n for w, n in liste if os.path.exists(os.path.join(ROOT, SES_DIR, n + '.mp3'))}
    with open(os.path.join(ROOT, 'kelimeses.js'), 'w', encoding='utf-8') as f:
        f.write('// OTOMATİK ÜRETİLDİ: tools/kelime_ses_uret.py — elle düzenlemeyin. Kelime sesleri: ses/conrad/NNNN.mp3,\n')
        f.write('// Microsoft Edge "Conrad" sesi (de-DE-ConradNeural). Listede olan kelimelerde bu ses çalar; olmayanlarda tarayıcının Almanca sesi kullanılır.\n')
        f.write(f"window.KELIME_SES_DIR = '{SES_DIR}';\n")
        f.write('window.KELIME_SES = ' + json.dumps(harita, ensure_ascii=False) + ';\n')
    print('kelime:', len(liste), 'sesli:', len(harita))


if __name__ == '__main__':
    main()
