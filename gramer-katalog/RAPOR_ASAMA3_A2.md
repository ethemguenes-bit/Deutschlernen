# Gramer müfredatı — Aşama 3, A2 partisi (24.12.2026, web sürümü v93)

Kapsam: A2 seviyesinin pilot dışındaki 26 konusu tam derse dönüştürüldü. A2-11 ve A2-21 2. aşamada yazılmıştı. Böylece A2'nin 28 konusunun hepsinde tam ders var. Dersler **taslaktır** (`status: draft`): bağımsız insan incelemesinden geçmediler.

## Ne yapıldı
- 26 yeni ders. Kaynak dosyalar `gramer-katalog/kaynak/a2_*.js`; `node tools/ders_yaz.js` bunlardan JSON üretir. Uygulama kodunda değişiklik yok.
- Her ders:
  - 2–3 hedef, 3 kural ve en az bir tablo;
  - 10–11 örnek, 2–3 karşılaştırma, 4 sık hata, 2 akılda tutma ipucu;
  - 13 alıştırma (5–6 tür), 2 konuşma/yazma görevi, 4 tekrar kartı.
- Türk öğrenenlere özgü noktalar derslere işlendi:
  - seit (-dir, Präsens) ile vor (önce) farkı.
  - schon / erst ve noch nicht / nicht mehr.
  - konnte / könnte (Umlaut farkı).
  - Siparişte will yerine hätte gern.
  - Modal fiilden sonra zu kullanılmaması.
  - wenn / ob, weil / deshalb ve dass / das.
  - sich freuen auf / über.
  - Mir ist kalt (Ich bin kalt değil).
- A1 derslerindeki birkaç yanlış "ilgili konu" bağlantısı ve metin içi konu numarası düzeltildi (ör. A1-20 → A2-05, A1-28 → A2-01/A2-02).
- Test: `tests/gramer-dersler.test.js` artık A1 ve A2'nin bütün konularında tam ders olduğunu denetliyor.

## Dersler

| ID | Konu | Örnek | Alıştırma (tür) | Karşılaştırma | Sık hata | Üretim | Tekrar |
|---|---|---|---|---|---|---|---|
| A2-01 | Partizip II | 11 | 13 (5) | 2 | 4 | 2 | 4 |
| A2-02 | Perfekt mit haben und sein | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-03 | Präteritum von sein und haben | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-04 | Präteritum der Modalverben | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-05 | Untrennbare Verben | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-06 | Personalpronomen im Dativ | 11 | 13 (6) | 3 | 4 | 2 | 4 |
| A2-07 | Dativartikel und Dativ Plural | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-08 | Verben mit Akkusativ und Dativ | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-09 | Akkusativpräpositionen | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-10 | Dativpräpositionen | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-12 | Temporale Präpositionen und Adverbien | 11 | 13 (6) | 3 | 4 | 2 | 4 |
| A2-13 | Reflexive Verben | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-14 | Verben mit Präpositionen: Einstieg | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-15 | Adjektivdeklination: bestimmter Artikel | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-16 | Adjektivdeklination: unbestimmter Artikel | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-17 | Komparativ und Vergleiche | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-18 | Superlativ | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-19 | Demonstrativ- und Frageartikel | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-20 | Indefinitpronomen | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-22 | Nebensatz mit dass | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-23 | Nebensatz mit wenn | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-24 | Indirekte Fragen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-25 | Konjunktiv II: höfliche Bitten | 10 | 13 (6) | 3 | 4 | 2 | 4 |
| A2-26 | Satzverbindungen: deshalb, dann, sondern | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-27 | Wortstellung im Mittelfeld: Grundlagen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A2-28 | Infinitiv mit zu: häufige Wendungen | 11 | 13 (6) | 2 | 4 | 2 | 4 |

Toplam: 26 ders, 338 yeni alıştırma sorusu.

## Durum

| Ölçüt | Sonuç |
|---|---|
| A2 kapsamı | 28/28 konuda tam ders (taslak) |
| Seviyeye göre draft / planned | A1 28/0, A2 28/0, B1 24/10, B2 15/14, C1 6/19, C2 1/13. Published: hiçbiri |
| Otomatik testler | PASS: `gramer-dersler` (7533 kontrol), `gramer-katalog`, `surum`, `fiil-motoru`, `soru-kontrol`, `hikaye-pilot` |
| Tarayıcı testi | 62 tam dersin bütün soruları anahtar cevapla çözüldü. A2 derslerinin ders ve alıştırma ekranlarında 320 px açık ve koyu temada taşma yok |
| Dil incelemesi / kaynak / insan | Dil: öz denetim. Kaynak: grammis sayfaları açılıp kontrol edilmedi (`checkedOn: null`). İnsan incelemesi: yapılmadı |

## Bilinen sınırlar
- `gramerdersler.js` 62 dersle yaklaşık 594 KB oldu. İlk tam ders açılınca bir kez yükleniyor ve önbelleğe alınıyor. Bütün seviyeler bitince 1,5 MB'ı geçecek. Bu yüzden B1 partisinden önce dosyanın seviye başına bölünmesi önerilir (ayrı onay gerekir).
- A2-27'deki TeKaMoLo bir eğilimdir. Alıştırmalarda nötr sıra kabul ediliyor; vurgu sırası olan başka doğru cevaplar reddedilebilir.

## Sıradaki
B1 partisi: kalan 10 planned konu ve kısa dersi olan 22 konu (B1-13 ve B1-25 tam).
