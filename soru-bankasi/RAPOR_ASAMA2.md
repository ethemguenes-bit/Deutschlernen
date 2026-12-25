# Aşama 2 raporu · Merkezî soru bankası

Tarih: Aralık 2026 · Sürüm v97

## Ne yapıldı

Uygulamadaki bütün gramer soruları tek bir kaynakta toplandı. Modüller soru metnini artık kendileri saklamıyor, bankadaki kalıcı kimliği (`SB-00000`) çağırıyor.

| Önceki yer | Soru | Şimdi |
|---|---|---|
| Soru bankası (`sorular.js` içindeki metin) | 1248 | `soru-bankasi/kaynak/*.json` |
| Kısa derslerin mini testleri (`index.html` LESSONS) | 96 | Dersin `quiz` alanında yalnız banka kimlikleri |
| Wegweiser gramer anlatımlarının mini testleri (`rehber/*.js`) | 54 | `{ quiz: ['SB-…'] }` |
| Eski 15 hikâyenin mini alıştırması (`hikaye.js` `&q`) | 60 | `&q|SB-…` |
| Pilot hikâyelerin boşluk ve çeviri soruları (`hikaye-pilot/*.json`) | 50 | Bankada `ithal` kaydı; metin pakette bir kez durur, `hikayepilot.js` yalnız `sb` kimliği taşır |
| **Toplam bulunan** | **1508** | |

- **Tekil soru: 1502.** Birebir aynı 6 soru (aynı tip, aynı soru metni, aynı cevap) birleştirildi; birleşenin eski yeri `ayni` alanında kayıtlı, modül bankadaki tek kaydı çağırıyor:
  - a1-modal#0 → SB-00061
  - a1-modal#3 → SB-01271 (hikâye syb7ksl#1 ile aynı)
  - a2-reflexiv#3 → SB-00713
  - zeitformen#3 → SB-00817
  - zeitformen#7 → SB-00390
  - s14gsmxy#2 → SB-00219
- **Varyantlar korundu.** Soru metni ya da cevabı farklı olan benzer sorular ayrı kayıt olarak kaldı.
- **Hikâye sorularının bağlantısı korundu.** Her hikâye sorusunda `hikaye` alanı var.
- **Pilot hikâyelerdeki 50 soru korundu.** Bu boşluk ve çeviri sorularının paketteki kimlikleri (örn. A1-01-q04) `eski` alanında duruyor.
- **Tam gramer dersleri bankaya kopyalanmadı.** 94 dersteki 1223 alıştırma kendi kimlikleriyle (örn. A1-01-Q01) ders dosyalarında kalıyor. Dizin, her müfredat konusu için bu alıştırmaların sayısını tutuyor, böylece hiçbir soru iki yerde saklanmıyor.

## Sınıflandırma

Her soruda şu alanlar var:

- `lv`: seviye
- `gk`: 158 konuluk müfredattaki konu
- `alt`: Soru bankasının 109 alt konusu
- `tip`: mc, gap, order, tr_de
- `zor`: zorluk, 1–3
- `acik`: Türkçe açıklama

Zorluk otomatik atanıyor: çoktan seçmeli 1, boşluk ve cümle kurma 2, çeviri 3; B2 ve üstünde +1.

**Yeni Türkçe açıklama: 260.** Kısa derslerin, Wegweiser testlerinin ve hikâye sorularının daha önce açıklaması yoktu; artık yanlış cevaptan sonra gösteriliyor. Soru bankasının 1248 sorusunun açıklaması zaten vardı.

## Yükleme, çevrimdışı ve ilerleme

- **`sorudizin.js` (89 KB)** hemen yüklenir. İçinde konu listesi, kurallar, kimlik listeleri ve eski kimlik → yeni kimlik tablosu var.
- **`sorubankasi.js` (283 KB)** ilk soru açılınca yüklenir. İki dosya da service worker önbelleğinde durur; uygulama internetsiz de çalışır (sınandı). Dosya yüklenemezse "Yeniden dene" düğmesi çıkar.
- **İlerleme taşınıyor.** Soru bankası ilerlemesi (`S.soru`) eski kimliklerle (g…) tutuluyordu. Uygulama açılınca, buluttan veri gelince ve yedekten geri yükleyince bu kayıtlar yeni kimliklere taşınır. Aynı soruya düşen iki kayıt birleştirilir. Kısa ders sonuçları ders kimliğiyle tutulduğu için olduğu gibi kaldı.
- **Gramer konu sayfasında yeni "Soru bankası" kutusu:** "Bu konuya bağlı N soru" ve "Bu konuda test çöz". Test bitince ya da kapatılınca konuya dönülür.

## Dağılım

Seviye, kaynak, tip, zorluk ve 158 konunun tek tek sayıları için: `soru-bankasi/ISTATISTIK.md` (`node tools/soru_bankasi_build.js` her çalıştığında yenilenir).

| Seviye | Banka | Ders alıştırması | Toplam | Sorusu olan konu | 30+ sorulu konu |
|---|---|---|---|---|---|
| A1 | 311 | 364 | 675 | 28 / 28 | 6 |
| A2 | 404 | 364 | 768 | 28 / 28 | 6 |
| B1 | 441 | 442 | 883 | 34 / 34 | 12 |
| B2 | 335 | 26 | 361 | 23 / 29 | 0 |
| C1 | 11 | 13 | 24 | 4 / 25 | 0 |
| C2 | 0 | 14 | 14 | 1 / 14 | 0 |

Banka soruları tipe göre şöyle:

| Tip | Soru |
|---|---|
| Çoktan seçmeli | 850 |
| Boşluk doldurma | 429 |
| Cümle kurma | 198 |
| Türkçeden Almancaya çeviri | 25 |

Serbest çeviri otomatik puanlanamadığı için testlere girmez, yalnız hikâyede gösterilir.

Konu başına 30 soru hedefine (158 × 30 = 4740) **2204 soru** kalıyor. 38 konunun hiç sorusu yok; bunlar çoğunlukla B2 sonu, C1 ve C2 konuları.

## Düzeltilen hatalar

- **Hikâye mini alıştırmalarında doğru cevap hep ilk şıktaydı.** 60 sorunun hepsinde böyleydi ve şıklar karıştırılmıyordu. Doğru şıkkın yeri değiştirildi.
- **Birleştirmede 2 hikâye sorusunun Türkçe çevirisi düşmüştü.** Doğrulama testi bunu yakaladı ve çeviriler geri eklendi (SB-00219, SB-01271).
- **Konu dışı bir testin sonunda "Sıradaki konu" düğmesi yanlış konuyu (ilk konuyu) gösterebiliyordu.** Düzeltildi.
- **Doğrulayıcı başka hata bulmadı.** Kontrol ettikleri: kimliklerin benzersiz olması, doğru şıkkın seçenekler arasında bulunması, şıkların tekil olması, her cevabın kabul edilmesi, açıklamaların bulunması, müfredat konularının var olması. Bunun dışında 2624 test sorusu, 24 kısa ders, 15 hikâye alıştırması ve 25 pilot sınavı tarayıcıda doğru cevaplarla baştan sona çözüldü; hepsi doğru sayıldı.

## Bilinen eksikler (sonraki aşamalar)

- **Seviye uyuşmazlıkları elle bakılmayı bekliyor.** Bazı soruların seviyesi bağlı olduğu müfredat konusunun seviyesinden farklı (örn. B2 gerundiv → C1-04, A2 partikel → C1-11). Kayıtlar korunuyor. **→ v115'te düzeltildi:** 357 sorunun ve 28 alt konunun seviyesi bağlı olduğu müfredat konusunun seviyesine çekildi. Soru içeriği değişmedi, hiçbir soru silinmedi.
- **Yeni soru tipleri henüz bankada yok.** Hata düzeltme, dönüştürme, artikel/edat odaklı ayrı tipler ve metin tamamlama şimdilik yalnız tam derslerde var. Bankada çoktan seçmeli, boşluk, cümle kurma ve çeviri bulunuyor.
- **Akıllı tekrar yapılmadı (Aşama 3).** Yanlış soruların aralıklı tekrarı, zayıf konular ve kişisel plan, tam ders alıştırmalarıyla ortak ilerleme bu aşamada yok.
- **Genişletme yapılmadı (Aşama 4+).** Konu başına 30 soru ve doğrulanmış yeni içerik sonraki aşamada.
- Pilot C1-05 çeviri örneğindeki "Spannung entlassen" ifadesi biraz yapay; içerik paketine dokunulmadı.

## Dosyalar

- **Yeni:**
  - `soru-bankasi/kaynak/A1–C1.json`
  - `soru-bankasi/konular.json`
  - `soru-bankasi/ISTATISTIK.md`
  - `soru-bankasi/RAPOR_ASAMA2.md`
  - `tools/soru_bankasi_build.js`
  - `sorudizin.js`
  - `sorubankasi.js`
  - `tests/soru-bankasi.test.js`
- **Değişen:**
  - `sorular.js`: soru metni çıkarıldı, bankadan okuyor
  - `index.html`
  - `rehber.html`
  - `rehber/grammatik.js`, `rehber/b2.js`, `rehber/b2extra.js`, `rehber/c1.js`, `rehber/c1extra.js`
  - `hikaye.js`
  - `tools/pilot_build.js`
  - `hikayepilot.js`
  - `sw.js`
  - testler: `soru-kontrol`, `hikaye-pilot`, `gramer-katalog`
  - `README.md`
- **Soru ekleme ya da düzeltme sırası:**
  1. `soru-bankasi/kaynak/<seviye>.json` dosyasını düzenle.
  2. `node tools/soru_bankasi_build.js`
  3. Pilot paketi değiştiyse `node tools/pilot_build.js`
  4. `node tests/soru-bankasi.test.js`
- **Kural:** kimlikler değiştirilmez ve yeniden kullanılmaz. Silinen sorunun kimliği boş kalır.
