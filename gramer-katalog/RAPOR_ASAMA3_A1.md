# Gramer müfredatı — Aşama 3, A1 partisi (24.12.2026, web sürümü v92)

Kapsam: A1 seviyesinin pilot dışında kalan 27 konusu tam derse dönüştürüldü. A1-12 (Akkusativ) 2. aşamada yazılmıştı. Böylece A1'in 28 konusunun hepsinde tam ders var. Dersler **taslaktır** (`status: draft`): içerik eşiklerini karşılıyorlar ama bağımsız insan incelemesinden geçmediler.

## Ne yapıldı
- 27 yeni ders, 2. aşamadaki veri sözleşmesi ve ekranla. Uygulama kodunda değişiklik yok; yalnız dar ekranda tablo satır başlıklarının kırılması düzeltildi.
- Yazımı hızlandırmak için kısa bir kaynak biçimi eklendi:
  - Kaynak dosyalar `gramer-katalog/kaynak/*.js`.
  - `node tools/ders_yaz.js` bunlardan `gramer-katalog/dersler/<ID>.json` üretir. Seviye, sıra, başlık, ön koşul ve aşama katalogdan alınır; soru kimlikleri sırayla verilir.
  - Pilot derslerin JSON dosyalarına dokunulmadı.
- Her ders:
  - 2–3 hedef, 3 kural (sınır ve istisnalarıyla) ve en az bir tablo;
  - 10–11 örnek, 2–3 karşılaştırma, 4 sık hata, 2 akılda tutma ipucu;
  - 13 alıştırma (5–6 soru türü), 2 konuşma/yazma görevi, 4 tekrar kartı (hatırlama, tanıma, üretim, karşılaştırma).
- Türk öğrenenlere özgü noktalar derslere işlendi:
  - Özne zamirinin düşmemesi.
  - '-im var' yapısı → haben.
  - halb acht = 7.30.
  - Sayılarda birlerin önce gelmesi.
  - wo / wohin / woher ↔ -de / -e / -den.
  - nicht müssen ↔ nicht dürfen.
  - nach Hause / zu Hause.
  - in die Türkei.
  - gefallen yapısı.
- Test: `tests/gramer-dersler.test.js` artık A1'in bütün konularında tam ders olduğunu da denetliyor.

## Dersler

| ID | Konu | Örnek | Alıştırma (tür) | Karşılaştırma | Sık hata | Üretim | Tekrar |
|---|---|---|---|---|---|---|---|
| A1-01 | Personalpronomen im Nominativ | 11 | 13 (6) | 3 | 4 | 2 | 4 |
| A1-02 | sein, haben | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-03 | Präsens: regelmäßige Verben | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-04 | Präsens: häufige unregelmäßige Verben | 10 | 13 (6) | 3 | 4 | 2 | 4 |
| A1-05 | Aussagesatz und Verbzweitstellung | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-06 | W-Fragen | 11 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-07 | Ja-/Nein-Fragen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-08 | Genus und bestimmter Artikel | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-09 | Unbestimmter Artikel und Nullartikel | 10 | 13 (6) | 3 | 4 | 2 | 4 |
| A1-10 | Pluralbildung | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-11 | Nominativ | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-13 | Personalpronomen im Akkusativ | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-14 | Possessivartikel im Nom./Akk. | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-15 | Negation mit kein | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-16 | Negation mit nicht | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-17 | Zahlen, Uhrzeit und Mengen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-18 | Adjektive prädikativ und adverbial | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-19 | Modalverben: Einstieg | 10 | 13 (6) | 3 | 4 | 2 | 4 |
| A1-20 | Trennbare Verben | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-21 | Satzklammer im Hauptsatz | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-22 | Imperativ | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-23 | Dativ: Einstieg | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-24 | Lokale Präpositionen: Einstieg | 11 | 13 (5) | 3 | 4 | 2 | 4 |
| A1-25 | Temporale Präpositionen: Einstieg | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-26 | Konjunktionen im Hauptsatz | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-27 | es gibt und unpersönliches es | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| A1-28 | Perfekt: Einstieg | 10 | 13 (6) | 2 | 4 | 2 | 4 |

Toplam: 27 ders, 351 yeni alıştırma sorusu.

## Durum

| Ölçüt | Sonuç |
|---|---|
| A1 kapsamı | 28/28 konuda tam ders (taslak) |
| Seviyeye göre draft / planned | A1 28/0, A2 19/9, B1 24/10, B2 15/14, C1 6/19, C2 1/13. Published: hiçbiri |
| Otomatik testler | PASS: `gramer-dersler` (4343 kontrol), `gramer-katalog` (1345), `surum` (46), `fiil-motoru`, `soru-kontrol`, `hikaye-pilot` |
| Tarayıcı testi | 36 tam dersin (9 pilot + 27 A1) bütün soruları anahtar cevapla çözüldü ve hepsi doğru sayıldı. Her derste 10 bölüm görünüyor ve konu "Tamam" oluyor. A1 derslerinin ders ve alıştırma ekranlarında 320 px açık ve koyu temada taşma yok. Sayfa hatası yok |
| Dil incelemesi / kaynak / insan | Dil: öz denetim. Kaynak: grammis bölümleri adlandırıldı ama sayfalar açılıp kontrol edilmedi (`checkedOn: null`). İnsan incelemesi: yapılmadı |
| İlerleme | Yeni kayıtlar `S.gkd` altında; eski kısa ders kayıtları değişmedi |

## Bilinen sınırlar
- `gramerdersler.js` 36 dersle 377 KB oldu; ilk tam ders açılınca bir kez yükleniyor ve önbelleğe alınıyor. Bütün seviyeler bitince yaklaşık 1,6 MB olacak. Bu yüzden sonraki partilerden biriyle birlikte dosyanın seviye başına bölünmesi önerilir.
- Bazı kelime sıralama sorularında virgül kartı yok: virgülsüz cevap doğru sayılır ve virgüllü standart yazım ayrıca gösterilir.

## Sıradaki
A2 partisi: kalan 9 planned konu ve kısa dersi olan 18 konu (A2-11 ve A2-21 tam).
