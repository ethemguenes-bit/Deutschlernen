# Claude Code talimatı: Satzheft A1–B1 gramer içeriği

Satzheft projesinin kaynak kodunda çalışıyorsun. Ekli veri paketindeki `Satzheft_A1_B1_Gramer_80_Konu.json` dosyasını mevcut uygulamaya güvenli ve geri alınabilir biçimde entegre et. Projenin altyapısını tahmin etme; önce gerçekten kullanılan dosyaları, veri modellerini, ders ve soru bileşenlerini ve kayıt yapısını incele. Mevcut kullanıcı ilerlemesini veya içerikleri silme.

## 1. Dosyalar ve kapsam

- `Satzheft_A1_B1_Gramer_80_Konu.json`: UTF-8, önerilen `schemaVersion: 1.0.0`, 80 konu; A1: 25, A2: 23, B1: 32; 160 Almanca/Türkçe örnek; 240 tek seçimli test, 80 cümle düzeltme, 80 konuşma görevi, 35 tablo.
- `validate_satzheft_grammar.py`: bağımlılık gerektirmeyen veri bütünlüğü kontrolü. Proje platformu izin veriyorsa `python3 validate_satzheft_grammar.py Satzheft_A1_B1_Gramer_80_Konu.json` komutunu çalıştır.
- Bu talimat: entegrasyon gereksinimleri ve tamamlanma kontrolü.

Gramer kuralları ve konu kapsamı için kullanıcının yüklediği bir kaynak kitabın içindekiler bölümü incelenmiştir. Veri seti yeni anlatımlar, özgün örnekler ve özgün alıştırmalar içermektedir. Seviyeler ve modüller önerilen Satzheft gruplandırmasıdır. Kaynak kitaptan sayfa, ekran görüntüsü, alıştırma, hazır metin veya özgün tablo kopyalama. Bu işlem için kitabın PDF dosyasını uygulamaya ekleme. Bu veri bir hukukî izin veya telif garantisi sunmaz. İçeriği bağımsız öğretmen denetimine açılabilir tut.

## 2. Önce mevcut projeyi incele

1. `git status` çalıştır; kullanıcının mevcut değişikliklerine dokunma. Projenin talimat dosyalarını ve varsa veri şeması belgelerini oku.
2. Mevcut gramer dersleri, seviyeler, soru bankası, ders ekranları, kullanıcı ilerlemesi, favoriler, arama ve çevrimdışı içerik mekanizmalarını tespit et. Dosya yollarını ve kullanılan veri tiplerini raporla.
3. Yeni veri ile mevcut içerik arasında aynı dilbilgisi kazanımına sahip konuları belirle. Eşleştirmeyi sadece başlık metniyle değil `level`, `topicKey`, öğrenme hedefi ve içerikle yap. Çakışan dersleri ve soru kimliklerini listele.
4. Yeni içeriğin mevcut şemaya dönüşüm planını ve kaç konunun yeni/eşleşen olduğunu göster. Mevcut dersin üzerinden yazmak, içerik silmek veya ilerleme kayıtlarını değiştirmek gerekiyorsa önce kullanıcının onayını al. Güvenli varsayılan: yeni içeriği ayrı veri seti olarak ekle ve eşleşen derse ek pratik bağlantısı kur.

## 3. Alanların anlamı ve eşleme

| Alan | Uygulamadaki kullanım |
|---|---|
| `datasetId`, `schemaVersion` | Paket sürümü, göç ve tekrar içe aktarma kontrolü |
| `modules[].id`, `lessonIds` | Menü grupları ve ders sırası |
| `lessons[].id`, `topicKey`, `level` | Kalıcı kimlik, konu eşlemesi ve CEFR filtresi |
| `titleTr`, `titleDe`, `learningObjectiveTr` | Ders başlığı ve kazanım |
| `explanationTr`, `ruleSummaryTr` | Türkçe konu anlatımı ve kısa kural |
| `tables[].titleTr`, `columns`, `rows` | Kaydırılabilir veya mobil uyumlu gramer tablosu |
| `examples[].de`, `examples[].tr` | Örnek cümle ve açılır Türkçe çeviri |
| `commonMistake` | Yanlış/doğru örneği ve neden |
| `exercises[]` | Açıklamalı pratik veya mevcut soru bankası |
| `speakingTask` | Serbest konuşma görevi; otomatik kesin doğru/yanlış puanı yok |
| `reviewStatus`, `provenance` | AI üretimi ve insan incelemesi bekleniyor kaydı |

Paketin kimlikleri `shg_` önekiyle başlar. Uygulama farklı kimlik türü kullanıyorsa kaynağın ID'sini ayrı bir `externalId` veya eşdeğer alanda koru. Yeni veriye otomatik sıra numarası verip kimliği her içe aktarmada değiştirme. Tekrar aynı paketi eklemek mükerrer ders veya soru oluşturmamalı.

## 4. Etkileşimli soru davranışları

- `type: single_choice` sorularında `options` dizisindeki seçenekleri göster, seçimi `correctOptionId` ile değerlendir. `correctAnswer`, doğru seçenek metnini kontrol etmek içindir. Seçeneklerin yerini değiştirirsen ID eşleşmesini değiştirme. Kullanıcı cevap vermeden doğru yanıtı veya açıklamayı gösterme. `—` sembolü bu pakette artikelsiz kullanım seçeneğidir; veri kaybına uğratma.
- `type: sentence_correction` açık uçludur. `referenceAnswerDe` bir doğru örnektir, tüm olası doğru cevapların listesi değildir. `allowEquivalentAnswers: true`. Uygulamanın güvenli dil değerlendirmesi yoksa örnek yanıtı gösterip kullanıcının kendi kontrolünü yapmasına izin ver; yalnızca metin eşleşmedi diye kesin yanlış ilan etme. Ufak boşluk/noktalama normalizasyonu yapılabilir, ancak Almancadaki büyük harf veya Umlaut farklılıklarını anlamsız sayma.
- `speakingTask` kendi kontrolü veya öğretmen geri bildirimi içindir. Konuşma tanımanın gerçekten desteklendiği doğrulanırsa kullan; aksi takdirde metin yönergesini göster. Kullanıcının istemediği kayıt/servis ekleme.
- `commonMistake` dördüncü sorunun aynı dilbilgisi hatasını tekrar olarak kullanır. Ekranda ders anlatımı sırasında gösterilebilir; test modunda cevabı önceden ifşa etme. Bunu ayrı, yeni bir soru gibi ikinci kez sayma.

## 5. Menü ve görünüm

Satzheft'teki mevcut gramer menüsüne uyum sağla. A1, A2 ve B1 filtreleri ile `modules` grupları kullanılabilir. Modüller veri grubudur: mevcut arayüz tamamen farklıysa zorla yeniden tasarlama. Sınav hazırlık bölümü varsa bu dersleri CEFR pratik içeriği olarak tut; Goethe, telc veya DTZ'nin resmi sınav sorusu ya da onaylı müfredatı olarak etiketleme. Her ders için önce konu anlatımı, kural ve varsa tablolar, ardından örnekler, sık hata, pratik ve konuşma görevi gösterilebilir. Türkçe açıklamalar ve Almanca cümleler birbirinden ayırt edilebilir olmalı.

## 6. Doğrulama ve test

- JSON sözdizimi, benzersiz ders/soru/örnek ID'leri, modül referansları, seviyeler, sıralar, seçenek/cevap eşleşmeleri ve tablo sütunları kontrol edilmeli.
- Önce tek bir dersle deneme içe aktarımı yap. Örneğin `shg_a1_akkusativ` içindeki örneklerin, tüm soru türlerinin ve doğru/yanlış açıklamasının doğru göründüğünü kontrol et. Sonra bütün paketi içe aktar.
- Mevcut uygulamanın lint/typecheck/build/test komutlarını gerçekten çalıştır. Uygulamanın Android veya web yapısını destekliyorsa bir test cihazı/emülatör/yerel tarayıcı ile A1, A2 ve B1'den en az birer ders açarak kontrol et. Kullanılan komutları ve sonuçları raporla; çalıştıramadığın testi geçti olarak yazma.
- Tamamlanma ve favori kayıtlarının eski derslerde korunup korunmadığını test et. Yeni içeriği tekrar içe aktarmayı dene; ID'ler aynı, çoğaltma sıfır olmalı.
- Türkçe karakterleri, Almanca ß ve Umlaut karakterlerini, uzun tablo ve açıklamaları mobil ekranlarda kontrol et.
- İçeriği `ai_generated_pending_teacher_review` olarak sakla. `qualityStatus` bir insan uzman onayı değildir. Almanca dilbilgisi/çeviri hatası fark edersen kaynak ID'yi, eski/yeni değeri ve değişiklik nedenini kaydet; sessizce içerik değiştirme.

## 7. Bitirirken verilecek rapor

Değiştirilen dosyaları, mevcut/yeni/eşleşen konu ve soru sayılarını, açık kalan sorunları, çalıştırılmış testleri ve sonuçlarını, yeniden içe aktarma kontrolünü, varsa öğretmen incelemesi gereken maddeleri belirt. Geri alma veya ayrı veri setini kaldırma yöntemini açıkla. Kullanıcı istemedikçe dağıtım, sürüm yayımlama veya uzak Git deposuna push yapma.
