# B1 Denemeleri: entegrasyon notları

**Satzheft B1 · Deneme 01 (özgün karma)**, `satzheft-b1-mock-001`. Satzheft'in kendi deneme sınavıdır. Goethe, telc veya DTZ bu sınavı hazırlamadı ve onaylamadı; resmî sınavlarla eşdeğer olduğu iddia edilmez. Paketteki format kaynakları uygulamada yalnız "format kaynağı" olarak gösterilir. Kurum logosu kullanılmaz.

## Dosyalar
| Dosya | Görev |
|---|---|
| `kaynak/Satzheft_B1_Deneme_01.json` | Paketin JSON dosyası. Değiştirilmeden saklanır ve tek gerçek kaynaktır. |
| `kaynak/duzeltmeler.json` | Paketin üstüne verilen kararlar: ek doğru cevap ve konuşmacı sesleri. |
| `kaynak/Claude_Code_Entegrasyon_Talimati.md` | Paketin talimatı. |
| `../tools/b1deneme_build.js` | JSON'u doğrulayıp iki dosya üretir. |
| `../b1denemeveri.js` | Aday görünümü. Cevap, açıklama, dinleme metni ve örnek cevap içermez. |
| `../b1denemeanahtar.js` | Cevaplar, açıklamalar, dinleme metinleri ve örnek cevaplar. Dinleme başlayınca ya da sonuç ekranında yüklenir. |
| `../b1deneme.js` | Ekranlar, dinleme oynatıcısı ve puanlama. |
| `../img/sinav/b1d01-sprechbild-reparatur.webp` | P02 görseli (yapay zekâ ile üretilmiş). PNG'den 1024×768 WebP'ye küçültüldü, 97 KB. `image_ref` ve alternatif metin korunur. |
| `../tests/b1deneme.test.js` | 72 kontrol. |

Yeni deneme eklemek için `kaynak/Satzheft_B1_Deneme_02.json` dosyasını koyup `node tools/b1deneme_build.js` komutunu çalıştırman yeterli.

**Güvenlik:** Cevap anahtarı cihazda durur. Bu yüzden bu güvenli bir sınav değildir; öğrenme ve pratik aracıdır. Uygulama ekranında da böyle yazar.

## İçerik denetimi (80 nesnel soru tek tek kontrol edildi)
- Bütün cevap anahtarları metinlerle tutarlı. Anahtarda hata bulunmadı.
- **G11 için ek doğru cevap eklendi.** Paketin cevabı `obwohl`. Ama „Seit die Firma schon vor einem Jahr neue Abstellplätze versprochen hat, ist … bis heute nichts passiert" cümlesi de dilbilgisi ve anlam bakımından doğru. `seit` başka bir boşlukta kullanılmadığı için `l` de doğru sayılır (`duzeltmeler.json`).
- **G07 (öğretmen notu):** Anahtar `seit` doğru. „für zwei Wochen einen neuen Job" dilbilgisi bakımından mümkün, ama metinle daha az uyumlu. Anahtar değiştirilmedi.
- **G12 (öğretmen notu):** `während` bu boşlukta tek başına uyar. Ancak her kelime bir kez kullanılabilir ve `während` G15 için gerekli. Bu yüzden G12'nin tek doğru cevabı `wegen`.
- G2'deki „Am Satzanfang ist die Großschreibung zu beachten." uyarısı korundu. Metin içinde seçilen kelime cümle başındaysa büyük harfle gösterilir.

## Dinleme
- Gerçek ses kaydı yok. Metinler cihazın konuşma motoruyla (TTS) okunur ve ekranda „Cihaz sesi (TTS) · gerçek kayıt değil" yazar.
- Konuşmacı sırası, her parçanın dinleme sayısı (`max_plays`), soruları okuma süresi (`preview_seconds`), iki dinleme arasındaki ara (`repeat_pause_seconds`) ve cevaplama süresi (`post_seconds`) paketteki gibi korunur.
- Diyaloglarda her konuşmacıya ayrı bir ses atanır. Cihazda tek ses varsa konuşmacılar ses perdesiyle ayrılır.
- Ses hatası ya da sessiz biten bir okuma dinleme sayılmaz. Uygulama yeniden denemeyi ya da metni bir okuyucuya göstermeyi önerir.
- Hiç dinlenemeyen bir parçanın soruları puanlanmaz ve Hören yüzdesi hesaplanmaz. Böylece ses sorunu puanı düşürmez.

## Puanlama
- Lesen, Sprachbausteine ve Hören: her soru 1 puan (30, 20 ve 30 üzerinden). Yanlış cevap ve boş soru ayrı gösterilir.
- Schreiben (40 + 40 + 20) ve Sprechen (15 + 25 + 30 + 30) sonuç ekranında rubrikle elle puanlanır. Örnek cevap tek doğru cevap değildir.
- Konuşma kaydı yalnız kullanıcı kayıt düğmesine basınca ve mikrofon izni verilince yapılır. Kayıt cihazda kalır, hiçbir yere yüklenmez.
- Genel yüzde, beş bölümün eşit ağırlıklı ortalamasıdır. Schreiben ve Sprechen puanları girilmeden hesaplanmaz.
- %60 resmî geçme kuralı değil, yalnız bir çalışma hedefidir. Uygulama „B1 geçti" demez.

## Pakette olup repoya eklenmeyenler
Soru PDF'i, cevap PDF'i ve bağımsız interaktif HTML dosyası repoya eklenmedi. Bunların içeriği JSON'da zaten var; büyük dosyaları tekrar saklamamak için dışarıda bırakıldı.
