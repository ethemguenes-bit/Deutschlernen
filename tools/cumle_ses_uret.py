# Cümle seslerini üretir: Microsoft Edge "Conrad" sesi (de-DE-ConradNeural), %10 yavaş, her cümle ayrı bir MP3.
#   pip install edge-tts      (Playwright ve Node da gerekli: cümleler tools/cumle_listesi.js ile alınır)
#   python3 tools/cumle_ses_uret.py
# Dosya adı cümlenin kendisinden üretilir (FNV-1a 64 bit, UTF-8): ses/cumle/<16 hex>.mp3.
# Böylece bir cümle düzeltilirse eski kayıt o cümleye bağlanmaz (uygulama tarayıcı sesine döner);
# betik tekrar çalıştırılınca yalnızca yeni/değişen cümleler üretilir, artık kullanılmayan kayıtlar silinir.
# Aynı anahtar ve hash index.html'deki cumleAnahtar()/cumleHash() ile hesaplanır; birini değiştirirseniz ötekini de değiştirin.
import asyncio, json, os, re, subprocess, sys, unicodedata

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SES_DIR = 'ses/cumle'
VOICE, RATE = 'de-DE-ConradNeural', '-10%'
KADIN = 'de-DE-KatjaNeural'  # mesleki diyaloglarda ikinci konuşan


def anahtar(t):
    return re.sub(r'\s+', ' ', unicodedata.normalize('NFC', t).strip())


def fnv64(s):
    h = 0xcbf29ce484222325
    for b in s.encode('utf-8'):
        h ^= b
        h = (h * 0x100000001b3) & 0xFFFFFFFFFFFFFFFF
    return f'{h:016x}'


def cumleler():
    js = subprocess.run(['node', os.path.join(ROOT, 'tools', 'cumle_listesi.js')], capture_output=True, text=True, check=True).stdout
    d = json.loads(js)
    out = {}
    global kadin
    kadin = set()
    for grup in ('deste', 'ornek', 'hikaye', 'hafiza', 'meslek'):
        for t in d[grup]:
            t, ses = t if isinstance(t, list) else (t, 'C')
            k = anahtar(t)
            if k and k not in out:
                out[k] = fnv64(k)
                if ses == 'K':
                    kadin.add(k)
    return out


async def uret(liste):
    import edge_tts
    proxy = os.environ.get('HTTPS_PROXY') or None
    sem = asyncio.Semaphore(8)
    hatalar = []

    async def bir(metin, yol):
        if os.path.exists(yol) and os.path.getsize(yol) > 1000:
            return
        async with sem:
            for deneme in range(4):
                try:
                    await edge_tts.Communicate(metin, KADIN if metin in kadin else VOICE, rate=RATE, proxy=proxy).save(yol)
                    if os.path.getsize(yol) > 1000:
                        return
                except Exception:
                    await asyncio.sleep(2 * (deneme + 1))
            if os.path.exists(yol):
                os.remove(yol)
            hatalar.append(metin)

    await asyncio.gather(*(bir(m, os.path.join(ROOT, SES_DIR, h + '.mp3')) for m, h in liste.items()))
    return hatalar


def main():
    d = os.path.join(ROOT, SES_DIR)
    os.makedirs(d, exist_ok=True)
    liste = cumleler()
    hashler = set(liste.values())
    assert len(hashler) == len(liste), 'hash çakışması'
    hatalar = asyncio.run(uret(liste))
    for f in os.listdir(d):
        if f.endswith('.mp3') and f[:-4] not in hashler:
            os.remove(os.path.join(d, f))
    var = sorted(h for h in hashler if os.path.exists(os.path.join(d, h + '.mp3')))
    with open(os.path.join(ROOT, 'cumleses.js'), 'w', encoding='utf-8') as f:
        f.write('// OTOMATİK ÜRETİLDİ: tools/cumle_ses_uret.py — elle düzenlemeyin. Cümle sesleri: ses/cumle/<hash>.mp3,\n')
        f.write('// Microsoft Edge "Conrad" sesi (mesleki diyaloglarda ikinci konuşan "Katja"). Hash index.html → cumleHash(); listede olmayan cümlelerde tarayıcının Almanca sesi kullanılır.\n')
        f.write("window.CUMLE_SES = new Set('" + ' '.join(var) + "'.split(' '));\n")
    print('cümle:', len(liste), 'sesli:', len(var))
    if hatalar:
        print('Üretilemeyen cümleler (tekrar çalıştırın):', len(hatalar), hatalar[:5])
        sys.exit(1)


if __name__ == '__main__':
    main()
