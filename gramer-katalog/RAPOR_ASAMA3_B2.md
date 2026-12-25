# Gramer müfredatı — Aşama 3, B2 partisi (25.12.2026, web sürümü v106)

Kapsam: B2 seviyesinin 27 konusu tam derse dönüştürüldü. Bunların 14'ünün önceden hiçbir dersi yoktu ("planned"), 13'ünün kısa dersi vardı. B2-11 ve B2-16 2. aşamada yazılmıştı. Böylece B2'nin 29 konusunun hepsinde tam ders var. Dersler **taslaktır** (`status: draft`) ve bağımsız insan incelemesinden geçmedi.

## Ne yapıldı
- 27 yeni ders: kaynak `gramer-katalog/kaynak/b2_*.js`, `node tools/ders_yaz.js` → JSON, uygulamada `gramerdersler_b2.js` (yalnız B2 açılınca iner).
- Her derste:
  - 3 kural ve bir tablo;
  - 10 örnek, 2 karşılaştırma, 4 sık hata;
  - 13 alıştırma (6 tür), 2 konuşma/yazma görevi, 4 tekrar kartı.
- Türkçe karşılaştırmalar:
  - Futur II '-miş olacak', öznel modal 'herhalde …-mıştır';
  - Konjunktiv I ve dolaylı anlatımda '-mış (duyum)';
  - Konjunktiv II geçmiş '-saydı … -ırdı', als ob '-mış gibi';
  - Partizip I '-en/-an', Partizip II '-miş/-ılmış';
  - indem '-arak', ohne … zu '-madan', je … desto 'ne kadar … o kadar'.
- Sık yapılan hatalar derslere işlendi:
  - edilgende worden / geworden;
  - sein ile çekilen fiillerde Futur II ve öznel modalda haben yerine sein;
  - ikame mastarında gemusst yerine müssen;
  - dessen / deren seçimi ve arkasındaki artikelin düşmesi;
  - alles/nichts/das Beste'den sonra das yerine was;
  - trotz/wegen (edat) ile obwohl/weil (bağlaç) karışıklığı;
  - desto, trotzdem, folglich, außerdem'den sonra V2;
  - Funktionsverbgefüge'de yanlış fiil (eine Entscheidung *machen).
- Test: `tests/gramer-dersler.test.js` artık A1, A2, B1 ve B2'nin bütün konularında tam ders olduğunu denetliyor. `tests/soru-bankasi.test.js` dizindeki tam ders alıştırma sayısını sabit bir sayıyla değil, ders dosyalarındaki toplamla karşılaştırıyor (1.223 → 1.574).

## Dersler

| ID | Konu | Örnek | Alıştırma (tür) | Karşılaştırma | Sık hata | Üretim | Tekrar |
|---|---|---|---|---|---|---|---|
| B2-01 | Futur II | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-02 | Konjunktiv I | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-03 | Indirekte Rede: Tempus und Ersatzformen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-04 | Konjunktiv II der Vergangenheit | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-05 | Irreale Vergleiche mit als ob | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-06 | Vorgangspassiv: alle relevanten Zeiten | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-07 | Zustandspassiv | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-08 | Passiversatzformen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-09 | Modalverben: subjektive Bedeutung | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-10 | Modalverben im Perfekt und Ersatzinfinitiv | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-12 | Nominalisierung | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-13 | Verbalisierung | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-14 | Partizip I als Attribut | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-15 | Partizip II als Attribut | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-17 | Relativsatz im Genitiv | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-18 | Relativsätze mit was und wo | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-19 | Modalsätze | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-20 | Konsekutivsätze | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-21 | Konditionalsätze: falls, sofern, vorausgesetzt | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-22 | Konzessivsätze: auch wenn, selbst wenn | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-23 | Je ... desto/umso | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-24 | Funktionsverbgefüge: Einstieg | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-25 | Präpositionen und Konnektoren: Umformungen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-26 | Temporalsystem und Zeitbeziehungen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-27 | Wortstellung: Mittelfeld und Nachfeld | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-28 | Textkonnektoren | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| B2-29 | Wortbildung: komplexe Zusammensetzungen | 10 | 13 (6) | 2 | 4 | 2 | 4 |

Toplam: 27 ders, 351 yeni alıştırma sorusu.

## Durum

| Ölçüt | Sonuç |
|---|---|
| B2 kapsamı | 29/29 konuda tam ders (taslak) |
| Seviyeye göre draft / planned | A1 28/0, A2 28/0, B1 34/0, B2 29/0, C1 6/19, C2 1/13. Published: hiçbiri |
| Dosya boyutu | `gramerdersler_b2.js` 293 KB; yalnız B2 açılınca iner |
| Otomatik testler | PASS: `gramer-dersler` (14780 kontrol), `gramer-katalog`, `surum`, `fiil-motoru`, `soru-kontrol`, `hikaye-pilot`, `menu`, `akilli-tekrar` |
| Tarayıcı testi | B2'nin 29 tam dersinin bütün alıştırmaları uygulama ekranında anahtar cevapla çözüldü: hepsi 13/13. Ders sayfalarında 320 px açık ve koyu temada taşma yok; konsol hatası yok |
| Dil incelemesi / kaynak / insan | Dil: öz denetim. Kaynak: grammis sayfaları açılıp kontrol edilmedi (`checkedOn: null`). İnsan incelemesi: yapılmadı |

## Bilinen sınırlar
- **B2-27 (cümle alanları):** Alıştırmalar nötr sırayı kabul ediyor. Vurgu için kurulmuş başka doğru sıralar (ör. karşılaştırmanın orta alanda kalması) reddedilebilir; bu yüzden böyle sıralar "hata" örneği yapılmadı.
- **B2-03, B2-02 (dolaylı anlatım):** Günlük konuşmada Indikativ ya da würde ile aktarım da yaygındır. Alıştırmalar yazı dilindeki Konjunktiv I/II biçimini bekliyor; birkaç yerde iki biçim de kabul ediliyor.
- **B2-09 (öznel modal):** Olasılık yüzdeleri yaklaşık bir sıralamadır, kesin değer değildir.

## Sıradaki
C1 partisi: 19 planned konu ve kısa dersi olan 5 konu (C1-04 tam).

## Sonraki karar (v108)

- C2 tam dersleri iptal edildi; C2-10 pilot dersi de kaldırıldı (`gramer-katalog/dersler/C2-10.json`, `gramerdersler_c2.js`).
- Pilot listesi 9'dan 8'e indi.
- Uygulamada C2 konuları "Ders yok" etiketiyle görünüyor. Konu sayfasında örnek, alt konular ve soru bankası testi duruyor.
- Aşama 3'te kalan iş yalnızca C1'in 24 konusu.
