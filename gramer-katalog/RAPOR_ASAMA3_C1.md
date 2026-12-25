# Gramer müfredatı — Aşama 3, C1 partisi (25.12.2026, web sürümü v109)

Kapsam: C1 seviyesinin 24 konusu tam derse dönüştürüldü (C1-04 2. aşamada yazılmıştı). Böylece C1'in 25 konusunun hepsinde tam ders var. Dersler **taslaktır** (`status: draft`) ve bağımsız insan incelemesinden geçmedi.

C2 tam dersleri kullanıcı kararıyla iptal edildi (v108); C2 konuları uygulamada "Ders yok" etiketiyle görünür, konu sayfasında örnek, alt konular ve soru bankası testi kalır. Böylece Aşama 3 tamamlandı: A1–C1'in 144 konusunun hepsinde tam ders var.

## Ne yapıldı
- 24 yeni ders: kaynak `gramer-katalog/kaynak/c1_*.js`, `node tools/ders_yaz.js` → JSON, uygulamada `gramerdersler_c1.js` (yalnız C1 açılınca iner).
- Her derste:
  - 3–4 kural ve bir tablo;
  - 10 örnek, 2 karşılaştırma, 4 sık hata;
  - 13 alıştırma (6 tür), 2 konuşma/yazma görevi, 4 tekrar kartı.
- Konular: Nominalstil, karmaşık isim grupları, ortaçlı yapılar, kiplik mastarlar (sein/haben + zu), karmaşık dolaylı anlatım, Konjunktiv II işlevleri, fiil kümeleri ve Oberfeld, kişisiz edilgen, öznel modal fiiller, kiplik ve odak parçacıkları, isim-fiil kalıpları, ileri bağlayıcılar, sınırlama/istisna, önermeye gönderen ilgi cümleleri, bağlaçsız yan cümleler, niteleyici cümleler ve apozisyon, cümle alanları, bilgi yapısı, sola/sağa ayırma, eksiltme, metin bağlaşıklığı, kayıt (register) ve gramer kaynaklı belirsizlik.
- Konuşma diline özgü yapılar (sola/sağa ayırma, kiplik parçacıkları, weil + V2) hata olarak değil, kayıt farkı olarak sunuldu; dersler yazı dilindeki karşılıklarını da veriyor.
- Test: `tests/gramer-dersler.test.js` artık C1'in de bütün konularında tam ders olduğunu denetliyor. `tests/soru-bankasi.test.js` dizindeki tam ders alıştırma sayısının alt sınırı 1.872.

## Dersler

| ID | Konu | Örnek | Alıştırma (tür) | Karşılaştırma | Sık hata | Üretim | Tekrar |
|---|---|---|---|---|---|---|---|
| C1-01 | Nominalstil und Verbalstil | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-02 | Komplexe Nominalphrasen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-03 | Partizipialkonstruktionen: Vertiefung | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-05 | Modale Infinitivkonstruktionen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-06 | Komplexe indirekte Rede | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-07 | Konjunktiv II: differenzierte Funktionen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-08 | Komplexe Verbalkomplexe | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-09 | Unpersönliches Passiv | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-10 | Subjektive Modalität: Differenzierung | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-11 | Modalpartikeln | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-12 | Fokuspartikeln und Skopus | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-13 | Funktionsverbgefüge: Vertiefung | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-14 | Komplexe Konnektoren | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-15 | Restriktion und Ausnahme | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-16 | Weiterführende Relativsätze | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-17 | Uneingeleitete Nebensätze | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-18 | Attributsätze und Appositionen | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-19 | Topologische Felder | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-20 | Informationsstruktur und Thema-Rhema | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-21 | Links- und Rechtsversetzung | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-22 | Ellipsen und Koordination | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-23 | Textkohäsion und Referenz | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-24 | Registergerechte Grammatik | 10 | 13 (6) | 2 | 4 | 2 | 4 |
| C1-25 | Grammatische Mehrdeutigkeit | 10 | 13 (6) | 2 | 4 | 2 | 4 |

Toplam: 24 ders, 312 yeni alıştırma sorusu.

## Durum

| Ölçüt | Sonuç |
|---|---|
| C1 kapsamı | 25/25 konuda tam ders (taslak) |
| Seviyeye göre draft / planned | A1 28/0, A2 28/0, B1 34/0, B2 29/0, C1 25/0, C2 0/14 (tam ders yok, iptal). Published: hiçbiri |
| Dosya boyutu | `gramerdersler_c1.js` 251 KB; yalnız C1 açılınca iner |
| Otomatik testler | PASS: bütün 9 test dosyası (`gramer-dersler` 17542 kontrol) |
| Tarayıcı testi | 24 yeni C1 dersinin bütün alıştırmaları uygulama ekranında anahtar cevapla çözüldü: hepsi 13/13. Ders sayfalarında 320 px açık ve koyu temada taşma yok; konsol hatası yok |
| Dil incelemesi / kaynak / insan | Dil: öz denetim. Kaynak: grammis sayfaları açılıp kontrol edilmedi (`checkedOn: null`). İnsan incelemesi: yapılmadı |

## Bilinen sınırlar
- **C1-19, C1-20 (cümle alanları, bilgi yapısı):** Bağlama göre birden çok doğru sıra mümkündür. Alıştırmalar soruda istenen sırayı bekliyor; başka doğal sıralar reddedilebilir.
- **C1-11, C1-12 (parçacıklar):** Parçacıkların anlamı tonlamaya ve bağlama bağlıdır; verilen Türkçe karşılıklar yaklaşıktır.
- **C1-25 (belirsizlik):** Varsayılan okumalar (ör. zamirin özneye gönderme eğilimi) bir eğilimdir, kural değildir.
- **C1-21 (sola/sağa ayırma):** Konuşma diline özgüdür; resmî yazıda önerilmez.
