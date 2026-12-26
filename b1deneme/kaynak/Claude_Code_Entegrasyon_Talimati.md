# Satzheft B1 01 — Claude Code entegrasyonu

## Paket ve format

Bu dosyalar, Satzheft için özgün karma B1 deneme sınavıdır; resmî Goethe, telc veya DTZ sınavı değildir. Goethe'nin dört beceri omurgası, telc'nin Sprachbausteine görev türü ve DTZ'nin günlük yaşam, kendini tanıtma ve görsel betimleme yaklaşımları birlikte kullanılmıştır.

- `Satzheft_B1_Deneme_01.json`: 87 görev, tüm cevap/puanlama bilgileri, 8 dinleme senaryosu, kaynaklar, Türkçe gerekçeler. Veri sözleşmesi öneridir, mevcut uygulamanın gerçek şeması değildir.
- `sprechbild_reparatur.png`: P02 için üretilen özgün görsel.
- `Satzheft_B1_Deneme_01_Sorular.pdf`: aday kitapçığı.
- `Satzheft_B1_Deneme_01_Cevaplar.pdf`: cevap anahtarı, metinler ve değerlendirme.
- `Satzheft_B1_Deneme_01_Interaktif.html`: tarayıcıda çalışan bağımsız örnek; sorular, cihaz TTS'si ve nesnel puanlama. Almanca sistem sesi yoksa kayıt yerine senaryoyu bir öğretmen okumalı. Üretim ortamında güvenli sınav mimarisi ve gerçek insan/kaliteli TTS ses kayıtları ayrıca hazırlanmalıdır.

## Claude Code'a görev

1. Depodaki AGENTS.md/CLAUDE.md ile README'yi oku. Uygulamanın mevcut sınav hazırlığı menüsünü, veri şemasını, yönlendirme, depolama/ilerleme ve ses mimarisini tespit et; kullanıcı mevcut değişikliklerini koru. Yeni sayfa eklerken mevcut arayüzü baştan tasarlama. Diğer testleri, dersleri ve soru kimliklerini bozma.
2. Sınav hazırlığı bölümüne "B1 Denemeleri" altında "Satzheft B1 - Deneme 01 (özgün karma)" ekle. Resmî kurumların logo ve markalarını bir ortaklık/onay izlenimi yaratacak şekilde kullanma. Goethe/telc/DTZ için daha sonra ayrı tam formatlı özgün sınavlar yapılabilir.
3. JSON'daki sabit `exam_id`, bölüm, parça, soru, metin, ses ve konuşma görevi ID'lerini mevcut veri yapısına eşleştir. Görev dizilerini gerçek kaynak olarak kullan. JSON'daki cevaplar ve senaryoları aday görünümünden mantıksal olarak ayır; aynı client dosyasının içine koymanın güvenli/sızdırmaz bir sınav sistemi olmadığını unutma. Sadece öğrenme ve pratik amacıyla yerel cevap saklanıyorsa bu durumu açık belirt.
4. Türler: `single_choice`, `true_false`, `yes_no`, `matching`; hepsinde seçeneğin sabit ID'si ile karşılaştır. Eşleştirmelerde bir ilan/wortliste seçeneği en fazla bir kez kullanılabilir; X birden fazla kullanılabilir. Öğrenciyi uyarmak veya tekrar seçimleri engellemek için parça düzeyinde kural uygula. G2 kelime listesinde cümle başı büyük harf gösterimini doğru açıklamayı koru. Metne referanslı tüm sorularda ilgili stimulus aynı ekranda/erişilebilir olmalı.
5. Hören: her track için `speech_segments` konuşmacı ve metin sırası, `max_plays`, `preview_seconds`, `repeat_pause_seconds`, `post_seconds` kayıtlarını koru. Öğrenciye senaryoyu sınav bitmeden gösterme; seçenekleri önceden okuma süresini tanı; tekrarları sınırla. Mevcut uygulama ses API'sini kullan veya kullanıcı onaylı Almanca TTS/insan kaydı üret. Birçok cihaz Web Speech API ve Almanca ses desteğinde farklı davranır. Gerçek ses kaydı yoksa TTS olduğunu açıkça göster; ses yokken sessiz "başarılı oynatma" sayma. Diyalogda ayrı, tutarlı Almanca sesleri kullanmaya çalış; kayıtları tam metin ve süre açısından dinleyerek doğrula. Ses başarısız olursa sınav puanı düşürme; yeniden dinleme veya öğretmen okuması kolaylığı sağla.
6. L, G, H nesnel cevapları doğruysa 1, yanlış/boşsa 0 puan. Bölüm paydaları 30, 20, 30. Yazma 40+40+20, konuşma 15+25+30+30. Yazma/konuşma rubrikli MANUEL değerlendirme ister: örnek cevap, tek geçerli cevap değildir. Ses kaydı gerekiyorsa kullanıcı mikrofon izniyle açıkça başlatılmalı; izinsiz gönderim yapma. Manuel puanlar verilmeden genel not hesaplama veya "B1 geçti" deme. Her bölüm yüzdeye çevrilir; beş bölümün eşit ağırlıklı ortalaması yalnız pratik göstergesidir. Hem genel hem bölüm ≥60 çalışma hedefidir, resmî geçme şartı değildir.
7. Sınav modu: bölüm süreleri öneridir (65+30+40+60+15 dakika; sunum hazırlığı en çok 10 dk ayrıca). İsteğe bağlı alıştırma modunda zaman sınırsız. Kalan süre, ilerleme, kaydetme/geri dönme ve bitirme, boş cevap uyarısı, sınav sonrası Türkçe açıklamalar ve bölüm bazlı sonuç. Aday verilerini kullanıcı izni/uygulama gizlilik düzeni dışında sunucuya gönderme.
8. P02 görselini yerel varlık dizinine koy; `image_ref` ve alternatif metni koru. Görsel AI üretimidir. PDF'deki orijinal boyutu koruma zorunluluğu yok; uygun görüntü formatı/ölçüsüyle optimize edebilirsin.
9. Puan, eşleştirme ve sıralama testleri: 80 nesnel soru tüm doğru → L=30/30, G=20/20, H=30/30. Tüm boş → 0/30, 0/20, 0/30. Aynı cevaba tekrar tıklama puanı artırmamalı. Yanlış/boş durumlarını ayır; bölümde seçenek değişikliği, iki kez/tek kez ses, ses hatası, ekran yenileme, telefon ekranı, görsel ve geri bildirimleri test et. W/P puanları girilmediyse genel yüzde yok. W toplam 100, P toplam 100; P ağırlıkları her görev için 0,40 + 0,20 + 0,25 + 0,15 = 1. Sınav sıralamasını kontrol et.
10. Tüm gramer ve örnekleri bağımsız olarak kontrol et, cevap anahtarında birden fazla makul doğru seçenek var mı incele; görev zorluğunu deneyimli Almanca öğretmeniyle ve gerçek adaylarla pilotla. Resmî kurumların gerçek sınav sonuçlarıyla eşdeğerlik iddiası yapma. Kaynakları format kaynakları olarak göster; soru ve metinler özgün. Kullanıcının uygulamada mevcut OER lisans bilgilerini koru.
11. Mevcut test/lint/build komutlarını çalıştır, gerçek sonuçları ve değişen dosyaları raporla. İzin verilmeden uzak depoya push/deploy yapma.

## Paket durumu

JSON yapısı tutarlılık kontrolünden geçirilmiştir: 87 benzersiz görev ID'si, 80 nesnel soru, 8 track; bütün doğru cevap ID'leri mevcut seçeneklerle ve stimulus/track referanslarıyla eşleşir. PDF'ler oluşturulmuş ve sayfaları görsel olarak kontrol edilmiştir. HTML gerçek browser ve Almanca ses üzerinde ayrıca denenmelidir; bağımsız öğretmen ve psikometrik doğrulama yapılmamıştır.
