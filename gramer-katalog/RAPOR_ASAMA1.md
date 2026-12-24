# Gramer müfredatı — Aşama 1 kapanış raporu (24.12.2026, web sürümü v89)

Kaynak: `MUFREDAT_TR.md` (Satzheft Grammatik Master Curriculum 1.0). Bu aşama **katalog, eşleştirme ve gramer ekranıdır**; yeni tam ders yazılmadı. Katalog oluşturmak 158 tam ders hazırlamakla aynı iş değildir.

## Ne yapıldı
- `gramerkatalog.js`: 158 konunun tamamı. Alanlar: kimlik, seviye, sıra, DE/TR başlık, ön koşullar, alt konular, örnek (DE/TR), kategori, öğrenme aşaması, durum, bağlı içerik. `node tools/gramer_katalog_build.js` ile `MUFREDAT_TR.md` + `eslestirme.json` dosyasından üretilir.
- `eslestirme.json`: 24 kısa ders ve 16 Wegweiser gramer bölümünün müfredat kimlikleriyle eşleşmesi. Eski ders kimlikleri ve `S.lessons` ilerlemesi değişmedi.
- Gramer ekranı: seviye (A1–C2) → konu listesi → konu sayfası. Arama, "Yalnız hazır olanlar" filtresi, "Sıradaki" konu, ön koşul ve sonraki konu önerileri, hata bildirme. Henüz dersi olmayan konular soluk ve "Hazırlanıyor" etiketiyle görünür; bitmiş ders gibi gösterilmez.
- Kısa derslerde §12 kontrol listesine göre 9 düzeltme (aşağıda).

## Kabul ölçütleri

| Ölçüt | Sonuç |
|---|---|
| Müfredat kimlik kapsamı | Katalogda 158/158. İçerik bağlı (kısa ders veya Wegweiser): 79/158 |
| Mevcut ders eşleştirmesi | Kısa dersler: 18 split, 6 revise, 0 reuse, 0 merge. Wegweiser: 14 merge, 2 reuse. Konu düzeyinde 79 yeni (new) konu |
| Seviyeye göre published / draft / planned | published: hiçbiri (asgari ders standardını karşılayan ders yok). draft / planned: A1 18/10, A2 19/9, B1 23/11, B2 14/15, C1 5/20, C2 0/14 |
| Pilot dersler | Aşama 2'nin işi. Şimdiki durum: A1-12, A2-11, A2-21, B1-13, B2-16 draft (kısa ders veya Wegweiser var); B1-25, B2-11, C1-04, C2-10 planned |
| Otomatik testler | PASS: `node tests/gramer-katalog.test.js` (1345 kontrol), `tests/fiil-motoru`, `tests/soru-kontrol`, `tests/hikaye-pilot`. Arayüz (Playwright, Pixel 7 ve 320 px açık/koyu): yeni ekran, arama, filtre, konu → ders → geri, Wegweiser'a gidip dönüş, seviye kalıcılığı, taşma yok, sayfa hatası yok. Önceki arayüz testleri (hikâyeler, sınav aşamaları, geri dönüşler) PASS |
| Dil incelemesi / kaynak kontrolü / insan incelemesi | Kısa dersler §12 listesine göre tarandı, 9 düzeltme yapıldı. Kaynak bağlantıları açılıp doğrulanmadı; kaynak etiketi verilmedi. Bağımsız insan incelemesi yapılmadı |
| İlerleme ve önceki içeriğin korunması | Ders kimlikleri aynı; test: `S.lessons` kaydı çevrimdışı yeniden açılışta ve tekrar çevrimiçi olunca aynı. Bağlı kısa ders tamamlanınca konu "Tamam" görünür |
| Mobil, PWA, çevrimdışı, APK | Mobil görünüm PASS (360 px altı dahil). Service worker v89, `gramerkatalog.js` önbellekte; çevrimdışı açılış PASS (yerel sunucu + Chromium). Gerçek Android cihazda APK denenmedi |
| Kalan işler | Aşama 2: 9 pilot ders tam standartla. Aşama 3: planned 79 konu (liste aşağıda) ve draft konuların tam derse genişletilmesi |

## Kısa ders düzeltmeleri (§12)
1. a1-artikel: "Çoğul isimlerin belirli artikeli" sorusu Nominativ olarak belirtildi (Dativ çoğul den, Genitiv der).
2. a1-modal: tablo başlığı `möchte (mögen)`; möchte'nin mögen'in Konjunktiv II biçimi olduğu ve geçmişte wollen kullanıldığı eklendi.
3. a2-perfekt: yardımcı fiilin anlama göre değişmesi (Wir sind ausgezogen / Ich habe die Jacke ausgezogen; Ich bin gefahren / Ich habe das Auto gefahren).
4. b1-passiv: "Das Auto ___ repariert" sorusunda `ist` (Zustandspassiv, o da doğru) seçenekten çıkarıldı; zaman ipucu netleştirildi.
5. b1-passiv: "Hier darf nicht geraucht werden" çevirisi "Burada sigara içilmesine izin verilmiyor".
6. b1-konjunktiv2: Können/Könnten sorusunda hedef kip belirtildi.
7. b1-konjunktiv2: "Keşke burada olsan" (önceki "olsaydın" geçmişe işaret ediyordu).
8. b1-konjunktiv2: tek kelimelik biçimler eklendi (gäbe, wüsste, käme, bräuchte).
9. Wegweiser, soru bankası ve fiil motoru §12 kalıpları için tarandı; yeni hata bulunmadı (PR #84'te düzeltilenler yerinde).

## Planned konular (79)
- A1 (10): A1-01, A1-10, A1-11, A1-14, A1-17, A1-18, A1-24, A1-25, A1-26, A1-27
- A2 (9): A2-05, A2-08, A2-09, A2-12, A2-14, A2-19, A2-20, A2-27, A2-28
- B1 (11): B1-07, B1-21, B1-22, B1-23, B1-25, B1-29, B1-30, B1-31, B1-32, B1-33, B1-34
- B2 (15): B2-01, B2-10, B2-11, B2-13, B2-18, B2-19, B2-20, B2-21, B2-22, B2-24, B2-25, B2-26, B2-27, B2-28, B2-29
- C1 (20): C1-02, C1-04, C1-06, C1-07, C1-08, C1-09, C1-11, C1-12, C1-13, C1-15 … C1-25
- C2 (14): C2-01 … C2-14

## Bilinen sınırlar
- Kategori alanı başlıktan kurallarla atandı, 19 konu elle düzeltildi; insan incelemesiyle değişebilir.
- Bir kısa ders birden çok konuyu işlediğinde (split) ders tamamlanınca bağlı bütün konular "Tamam" görünür. Tam dersler yazıldıkça her konu kendi ilerlemesine geçecek.
- Wegweiser anlatımlarında ilerleme tutulmadığı için yalnız Wegweiser'a bağlı konular "Tamam" olamaz.
