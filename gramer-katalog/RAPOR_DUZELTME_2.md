# Gramer düzeltme turu 2 — kapanış raporu (30.12.2026, v165)

Yeni bir dış bulgu dosyası gelmedi. Adaylar elle okuma ve otomatik taramayla bulundu. İçerik de bu kontrol de yapay zekâ ile yapıldı. **İnsan uzman incelemesi yapılmadı**; hiçbir kayıt `reviewed` ya da `published` olmadı.

Ne kadarına bakıldı:

- **Baştan sona okundu:** A1'in 28 dersi (A1-12 dahil) ve A2-11, A2-21, B1-13, B1-25, B2-11, B2-16, C1-04 pilotları; `index.html` içindeki 24 kısa ders.
- **Yalnız otomatik tarandı:** geri kalan 109 tam ders. Meslek adında artikel, Perfekt'te sein/haben, „gemöcht”, Dativ çoğul -n, um + özne ve „sich spazieren” arandı; gerçek hata çıkmadı.
- **Kısmen okundu:** Wegweiser'ın 16 anlatımından ilk 3'ü. Kalan 13'ü bu turda okunmadı.
- **Kapsam dışı:** C2-10. C2 v111'de uygulamadan kaldırıldı; tamamlanmış sayılmadı.

## Değişen dosyalar

| Dosya | Değişiklik |
|---|---|
| `gramer-katalog/kaynak/a1_06_11.js`, `a1_13_19.js`, `a1_20_24.js`, `a1_25_28.js` | 9 A1 dersi; düzeltilen derslerde `cv` bir arttı |
| `gramer-katalog/dersler/` (12 dosya) | 9 A1 dersi yeniden üretildi; A2-21, B1-13 ve B2-11 doğrudan düzenlendi |
| `gramerdersler_a1.js`, `_a2.js`, `_b1.js`, `_b2.js` | `node tools/gramer_katalog_build.js` |
| `index.html` | `a1-akkusativ` ve `a1-modal` kısa dersleri; yazma örneklerinde satır sonu görünüyor |
| `denetim/`, `inceleme/index.html` | Kaynak düzeltmeleri bittikten sonra yeniden üretildi |

### Düzeltmeler

| Kimlik | Ne değişti |
|---|---|
| A1-10-Q13, A1-11-Q13 | Yer öğesiyle başlayan doğru cevap da kabul ediliyor |
| A1-16-Q13 | „nicht rechtzeitig” ve „nicht pünktlich” kabul ediliyor |
| A1-17-Q13 | „neun Uhr fünfundvierzig” ve „9.45 Uhr” kabul ediliyor |
| A1-19-P01 | „um 22 Uhr leise sein” → „ab 22 Uhr leise sein” |
| A1-21-Q10 | „'möchten' ekle” → „Kibar istek biçimiyle yaz (ich möchte …)” |
| A1-25-Q12 | „Ich habe am 12. Mai Geburtstag” kabul ediliyor |
| A1-26-KR03, A1-26-ERR04 | „ich bin spät” → „ich habe wenig Zeit” (üslup düzeltmesi) |
| A1-27-Q13 | „schon 10 Uhr” ve „bereits zehn Uhr” kabul ediliyor |
| A2-21-P01, B1-13-P01, B2-11-P01 | „Mit freundlichen Grüßen” ve „Viele Grüße” sonrasındaki virgül kalktı |
| KD:a1-akkusativ, KD:a1-modal | „möchten” mastar gibi yazılmıştı; „möchte” oldu |

## Eşleme sayıları (reuse/revise/split/merge/new/needs_review)

| Kaynak | reuse | revise | split | merge | new | needs_review |
|---|---|---|---|---|---|---|
| Tam dersler (144) | 23 | 12 | 0 | 0 | 0 | 109 |
| Kısa dersler (24) | 5 | 2 | 17 | 0 | 0 | 0 |
| Wegweiser (16) | 2 | 0 | 0 | 14 | 0 | 0 |
| Tekrar grupları (742 grup, 1.788 kayıt) | 742 | 0 | 0 | 0 | 0 | 0 |

`split` ve `merge` Aşama 1'in planlama kararlarıdır; bu turda hiçbir ders bölünmedi ya da birleştirilmedi. Kayıt: `DUZELTME_2_ESLEME.json`.

## Seviyeye göre published/draft/planned dağılımı

| Seviye | draft | published | planned |
|---|---|---|---|
| A1 | 28 | 0 | 0 |
| A2 | 28 | 0 | 0 |
| B1 | 34 | 0 | 0 |
| B2 | 29 | 0 | 0 |
| C1 | 25 | 0 | 0 |

`levelBasis: "satzheft_proposed"` ve `sourceRefs` alanlarına dokunulmadı.

## Test sonuçları ve kalan eksik ID'ler (gerekçe + öncelik)

| Test | Sonuç |
|---|---|
| `node tests/gramer-denetim.test.js` | PASS (4.399 kontrol) |
| `node tests/gramer-dersler.test.js` | PASS (24.836 kontrol) |
| `node tests/gramer-katalog.test.js` | PASS (1.233 kontrol) |
| `node tests/soru-bankasi.test.js` | PASS (16.489 kontrol) |
| `node tests/a1-tekrar.test.js` (yeni) | PASS (12.021 kontrol) |
| Kalan 20 test dosyası | PASS |
| `okuma/validate.py`, `hikaye-pilot/validate.py` | PASS |
| İnsan uzman incelemesi | SKIPPED (yapılmadı) |

- **Mobil görünüm:** A1 Tekrarı 320, 360, 390 ve 1280 pikselde tarayıcıda baştan sona çözüldü; yatay taşma ve sayfa hatası yok.
- **Denetim paketi:** 7.539 kimliğin hepsi yeniden üretimden önceki kimliklerle aynı.
- **İlerleme:** konu ve soru kimlikleri değişmedi; eski kayıtlar geçerli. `sw.js` v165 olduğu için telefonlar yeni ders dosyalarını indirir.

| Öncelik | Kimlik | Gerekçe |
|---|---|---|
| 1 | B1-21-EX07, B1-21-Q08 | „Jedes Mal wenn …”: virgül gerekip gerekmediği için kesin kaynak bulunamadı. Metin değişmedi. |
| 2 | A2, B1, B2 ve C1'de pilot dışındaki 108 ders | Bu turda satır satır okunmadı. |
| 2 | Wegweiser'ın kalan 13 anlatımı | Bu turda okunmadı. |
| 3 | G-012, G-052, G-079, G-083, G-097, G-116, N-001, B1-22 X1, B1-34-Q04 | Önceki turdan kalan öğretmen kontrol listesi. |
