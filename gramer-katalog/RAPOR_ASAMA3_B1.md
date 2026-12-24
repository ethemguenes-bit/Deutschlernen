# Gramer müfredatı — Aşama 3, B1 partisi (24.12.2026, web sürümü v95)

Kapsam: B1 seviyesinin pilot dışındaki 32 konusu tam derse dönüştürüldü. Bunların 10'unun önceden hiçbir dersi yoktu ("planned"), 22'sinin kısa dersi vardı. B1-13 ve B1-25 2. aşamada yazılmıştı. Böylece B1'in 34 konusunun hepsinde tam ders var. Dersler **taslaktır** (`status: draft`) ve bağımsız insan incelemesinden geçmedi.

## Ne yapıldı
- 32 yeni ders: kaynak `gramer-katalog/kaynak/b1_*.js`, `node tools/ders_yaz.js` → JSON, uygulamada `gramerdersler_b1.js` (yalnız B1 açılınca iner).
- Her derste:
  - 3 kural ve en az bir tablo;
  - 10–11 örnek, 2–3 karşılaştırma, 4 sık hata;
  - 13 alıştırma (5–6 tür), 2 konuşma/yazma görevi, 4 tekrar kartı.
- Türkçe karşılaştırmalar:
  - ilgi cümleleri '-en/-an' (Nominativ) ve '-dığı' (Akkusativ);
  - Plusquamperfekt '-mişti';
  - edatlı fiillerde Türkçe hâl ekleri (beklemek → warten auf, korkmak → Angst haben vor);
  - ortaç sıfatlar '-en' / '-miş'.
- Sık yapılan hatalar derslere işlendi:
  - als / wenn / wann;
  - edilgende worden / geworden;
  - nachdem'de zaman kayması;
  - damit ile um … zu (farklı özne);
  - weder … noch'tan sonra ikinci olumsuzluk;
  - mich / mir;
  - n-çekimi (Kollegen, Herrn);
  - nämlich'in yeri.
- A2 derslerindeki yanlış B1 bağlantıları düzeltildi:
  - A2-23: als için B1-15 yerine B1-21.
  - A2-25: B1-19 yerine B1-16.
  - A2-28: B1-13 yerine B1-12.
- Test: `tests/gramer-dersler.test.js` artık A1, A2 ve B1'in bütün konularında tam ders olduğunu denetliyor.

## Dersler

| ID | Konu | Örnek | Alıştırma (tür) | Karşılaştırma | Sık hata | Üretim | Tekrar |
|---|---|---|---|---|---|---|---|
| B1-01 | Präteritum: weitere Verben | 11 | 13 (5) | 2 | 4 | 2 | 4 |
| B1-02 | Plusquamperfekt | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-03 | Futur I und Zukunft mit Präsens | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-04 | Genitiv bei Nomen | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-05 | Genitivpräpositionen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-06 | Adjektivdeklination vollständig | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-07 | N-Deklination | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-08 | Relativsätze im Nominativ | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-09 | Relativsätze im Akkusativ | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-10 | Relativsätze im Dativ | 10 | 13 (5) | 2 | 4 | 2 | 4 |
| B1-11 | Relativsätze mit Präposition | 10 | 13 (5) | 2 | 4 | 2 | 4 |
| B1-12 | Infinitiv mit zu: System | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-14 | Finalsätze mit damit | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-15 | ohne ... zu und statt ... zu | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-16 | Konjunktiv II: würde und synthetische Formen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-17 | Irreale Konditionalsätze und Wünsche | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-18 | Vorgangspassiv im Präsens | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-19 | Vorgangspassiv im Präteritum und Perfekt | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-20 | Passiv mit Modalverben | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-21 | Temporalsätze mit als und wenn | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-22 | Temporalsätze mit bevor und nachdem | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-23 | Temporalsätze mit während, seitdem, bis, sobald | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-24 | Kausal- und Konsekutivverbindungen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-26 | Zweiteilige Konnektoren | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-27 | Verben mit festen Präpositionen | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-28 | Pronominaladverbien | 10 | 13 (5) | 2 | 4 | 2 | 4 |
| B1-29 | Reflexive Verben: Akkusativ/Dativ | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-30 | Adverbien und Satzgliedstellung | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-31 | Negationsstellung und Fokus | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-32 | Wortbildung: Präfixe und Suffixe | 11 | 13 (5) | 2 | 4 | 2 | 4 |
| B1-33 | Partizipialadjektive: Einstieg | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B1-34 | Interpunktion in komplexen Sätzen | 11 | 13 (5) | 2 | 4 | 2 | 4 |

Toplam: 32 ders, 416 yeni alıştırma sorusu.

## Durum

| Ölçüt | Sonuç |
|---|---|
| B1 kapsamı | 34/34 konuda tam ders (taslak) |
| Seviyeye göre draft / planned | A1 28/0, A2 28/0, B1 34/0, B2 15/14, C1 6/19, C2 1/13. Published: hiçbiri |
| Dosya boyutları | `gramerdersler_a1.js` 252 KB, `_a2` 269 KB, `_b1` 335 KB; her biri yalnız o seviye açılınca iner |
| Otomatik testler | PASS: `gramer-dersler` (11458 kontrol), `gramer-katalog`, `surum`, `fiil-motoru`, `soru-kontrol`, `hikaye-pilot` |
| Tarayıcı testi | 94 tam dersin bütün soruları anahtar cevapla çözüldü. B1 derslerinin ders ve alıştırma ekranlarında 320 px açık ve koyu temada taşma yok |
| Dil incelemesi / kaynak / insan | Dil: öz denetim. Kaynak: grammis sayfaları açılıp kontrol edilmedi (`checkedOn: null`). İnsan incelemesi: yapılmadı |

## Bilinen sınırlar
- **B1-34 (noktalama):** Cevap denetimi virgül farkını hata saymıyor, yalnız ayrı bir yazım notu veriyor. Bu yüzden B1-34'ün hata düzeltme ve çeviri sorularında eksik virgül "doğru" sayılır ve not gösterilir. Asıl virgül denetimini çoktan seçmeli sorular yapıyor. Bu derste virgülü katı denetlemek alıştırma motorunda küçük bir değişiklik gerektirir (ayrı onay).
- **B1-30 ve A2-27 (cümle sırası):** Alıştırmalar nötr sırayı kabul ediyor. Vurgu için kurulmuş başka doğru sıralar reddedilebilir.
- **B1-17:** Geçmişe ait gerçek dışı koşul (hätte … gemacht) burada tanıtılıyor. Ayrıntılı işlenişi B2'de.

## Sıradaki
B2 partisi: 14 planned konu ve kısa dersi olan 13 konu (B2-11 ve B2-16 tam).
