# Gramer müfredatı — Aşama 2 kapanış raporu (24.12.2026, web sürümü v90)

Kapsam: Müfredat belgesinin §14 "Aşama 2 — pilot" bölümündeki 9 konunun tam ders taslağı, ders ekranı, alıştırma motoru ve testler. Dersler **taslaktır** (`status: draft`): asgari içerik eşiklerini karşılıyorlar ama bağımsız insan incelemesinden geçmediler. Bu yüzden hiçbiri `published` değil.

## Ne yapıldı
- `gramer-katalog/dersler/<ID>.json`: 9 tam ders, belgenin §10 veri sözleşmesine göre. `node tools/gramer_katalog_build.js` bunları `gramerdersler.js` dosyasına toplar ve katalogda `tam: 1` olarak işaretler.
- Ders ekranı (§13 sırası): hedefler → kural → örnekler (DE/TR/analiz, sesli dinleme) → tablo → karşılaştırma → sık hatalar → akılda tut → alıştırma → konuş ve yaz → tekrar kartları → kaynak ve inceleme. Türkçe çeviriler açılıp kapatılabiliyor.
- Alıştırma motoru:
  - Soru türleri: çoktan seçmeli, boşluk doldurma, cümle kurma (kelime kartları), dönüştürme, hata düzeltme, çeviri ve açık uçlu yeniden yazım (öğrenen kendi cevabını ölçütlere göre değerlendirir).
  - Her sorudan hemen sonra açıklama gelir; seçeneğe ya da sık yanlış cevaba özel geribildirim de verilir.
  - Kabul edilen alternatif cevaplar ayrı bir notla doğru sayılır.
- Cevap denetimi (§11):
  - Cevap NFC'ye çevrilir; fazla boşluk ve sondaki nokta önemsenmez.
  - Büyük/küçük harf, ä/ae, ö/oe, ü/ue, ß/ss ve virgül farkları gramer hatası sayılmaz. Cevap doğru kabul edilir ve ayrıca standart yazım gösterilir.
  - Gramer hatası yanlış sayılır.
  - Konuşma ve yazma görevleri otomatik puanlanmaz; örnek cevap ve ölçütler gösterilir.
- İlerleme `S.gkd[konuId]` altında tutuluyor.
  - Bütün sorular cevaplanınca konu "✓ Tamam" görünür. Sonuç ekranında yanlış soruların kimlikleri listelenir ve "yalnız yanlışları çöz" seçeneği sunulur.
  - Eski `S.lessons` kayıtlarına dokunulmadı.
- Tekrar kartları mevcut cümle ezberi motoruna "Gramer tekrar" destesi olarak eklenir; aynı cümle zaten varsa tekrar eklenmez. Ayrı bir tekrar motoru yazılmadı.
- Ders dosyası (123 KB) ilk tam ders açıldığında yüklenir. Service worker (v90) dosyayı önbelleğe aldığı için ders çevrimdışı da açılır.

## Pilot dersler

| ID | Konu | Örnek | Alıştırma (tür) | Karşılaştırma | Sık hata | Üretim | Tekrar | Sonuç |
|---|---|---|---|---|---|---|---|---|
| A1-12 | Akkusativ | 11 | 13 (5) | 3 | 5 | 2 | 5 | taslak, eşikler PASS |
| A2-11 | Wechselpräpositionen | 12 | 13 (6) | 3 | 5 | 2 | 5 | taslak, eşikler PASS |
| A2-21 | Nebensatz mit weil | 10 | 13 (6) | 2 | 5 | 2 | 5 | taslak, eşikler PASS |
| B1-13 | um … zu | 10 | 13 (6) | 3 | 5 | 2 | 5 | taslak, eşikler PASS |
| B1-25 | obwohl / obgleich | 10 | 13 (6) | 3 | 4 | 2 | 5 | taslak, eşikler PASS |
| B2-11 | Ersatzinfinitiv im Nebensatz | 11 | 13 (6) | 3 | 4 | 2 | 5 | taslak, eşikler PASS |
| B2-16 | Erweiterte Partizipialattribute | 10 | 13 (6) | 3 | 5 | 2 | 5 | taslak, eşikler PASS |
| C1-04 | Gerundiv | 10 | 13 (6) | 3 | 5 | 2 | 5 | taslak, eşikler PASS |
| C2-10 | Textsortengerechte Umformulierungen | 12 | 14 (5) | 3 | 4 | 2 | 5 | taslak, eşikler PASS |

Belgedeki §12 hata listesinden derslere bilerek işlenen noktalar:
- Wechselpräpositionen'da "hareket var / yok" yanılgısı yerine Wo?/Wohin? ayrımı (im Park laufen / in den Park laufen).
- um … zu'da örtük özne; damit'in aynı özneyle de mümkün olduğu.
- weil cümlesinde B2 istisnasına işaret ve B2-11'de Ersatzinfinitiv (weil ich habe arbeiten müssen).
- Können/Könnten benzeri çift doğru seçeneklerden kaçınma.
- Doğru alternatif cevapları kabul etme.
- trotzdem'in yan cümle bağlacı gibi kullanımının bölgesel olarak etiketlenmesi.
- Bölgesel "dass er arbeiten müssen hat" sırasının yanlış değil, "standart yazıda önerilmez" diye etiketlenmesi.

## Kabul ölçütleri

| Ölçüt | Sonuç |
|---|---|
| Müfredat kimlik kapsamı | 158/158 katalogda. Tam ders taslağı: 9. İçerik bağlı (tam ders, kısa ders veya Wegweiser): 83/158 |
| Seviyeye göre published / draft / planned | published: hiçbiri. draft / planned: A1 18/10, A2 19/9, B1 24/10, B2 15/14, C1 6/19, C2 1/13 |
| Pilot derslerin içerik ve soru doğrulaması | 9/9 eşikleri karşılıyor. 118 sorunun her biri anahtar cevapla tarayıcıda çözüldü ve doğru sayıldı. Özel yanlış geribildirimleri ve alternatif cevaplar ayrıca test edildi |
| Otomatik testler | PASS: `node tests/gramer-dersler.test.js` (1056 kontrol), `tests/gramer-katalog` (1345), `tests/fiil-motoru`, `tests/soru-kontrol`, `tests/hikaye-pilot`. Playwright: 9 dersin bütün soruları çözüldü; yanlış, yazım, virgül ve alternatif geribildirimi; geri tuşu; tekrar kartları; çeviri aç/kapat; yeniden açılışta ilerleme ve üretim metni. Taşma yok (Pixel 7, 320 px açık/koyu). Önceki arayüz testleri PASS |
| Dil incelemesi / kaynak kontrolü / insan incelemesi | Dil: yazarın öz denetimi (`reviewStatus.linguistic: self_review`). Kaynak: grammis bölümleri adlandırıldı ama sayfalar açılıp kontrol edilmedi (`checkedOn: null`). İnsan incelemesi: yapılmadı |
| İlerleme ve önceki içeriğin korunması | `S.lessons` kayıtları çevrimdışı açılışta ve tekrar çevrimiçi olunca aynı kaldı. Yeni ilerleme `S.gkd` altında; kısa ders kimlikleri değişmedi |
| Mobil, PWA, çevrimdışı, APK | Mobil PASS. Service worker v90 ve `gramerdersler.js` önbellekte. Çevrimdışı tam ders açılışı ve alıştırma PASS (yerel sunucu + Chromium). Gerçek Android cihazda APK denenmedi |
| Kalan işler | Aşama 3: 75 planned konu ve draft konuların tam derse genişletilmesi. Pilot dersler için bağımsız dil incelemesi ve kaynak sayfalarının kontrolü yayın öncesi gerekli |

## Bilinen sınırlar
- Konuşma görevlerinde ses tanıma yok; öğrenen cevabını yazarak ya da sesli söyleyerek örnekle karşılaştırıyor.
- Tekrar kartları, mevcut cümle ezberi motorunun takvimini kullanıyor (Satzheft'in var olan ürün kararı); belgede örnek verilen 1-3-7-14-30 gün planı ayrıca uygulanmadı.
- "Zorlandığım konular" filtresi henüz yok; yanlış sorular konu kimliğiyle sonuç ekranında listeleniyor.
