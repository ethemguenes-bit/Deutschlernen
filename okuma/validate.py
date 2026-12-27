"""okuma/{A1,A2,B1}.json dosyalarını okuma/schema.json ile doğrular (JSON Schema 2020-12).
Çalıştırma: python3 okuma/validate.py   (gerekli paket: jsonschema>=4.18)"""
import json, pathlib, sys
from jsonschema import Draft202012Validator
D = pathlib.Path(__file__).resolve().parent
v = Draft202012Validator(json.loads((D / 'schema.json').read_text(encoding='utf-8')))
bad = 0
for lv in ('A1', 'A2', 'B1'):
    data = json.loads((D / f'{lv}.json').read_text(encoding='utf-8'))
    for e in sorted(v.iter_errors(data), key=lambda e: list(e.path)):
        bad += 1; print(f'{lv}.json', '/'.join(map(str, e.path)), e.message[:200])
    print(f'{lv}.json', len(data['texts']), 'metin', 'OK' if not bad else '')
print('PASS' if not bad else f'FAIL ({bad})'); sys.exit(1 if bad else 0)
