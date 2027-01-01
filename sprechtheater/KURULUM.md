# SprechTheater: kurulum ve kullanım

Almanca cümleleri tiyatro repliği gibi ezberleten, sonra kendi cümlene çeviren Android uygulaması. Arayüz Türkçe, hedef dil Almanca (A1–C1). Android 8 ve üstü.

## 1. Telefona kurma

1. `app-arm64-v8a-release.apk` dosyasını telefona aktar. (Çok eski ya da 32 bit telefonda: `armeabi-v7a`. "Uygulama yüklenmedi" derse öbürünü dene.)
2. Dosyaya dokun, "Bilinmeyen kaynak" izni sorulursa dosya yöneticisine izin ver.
3. İlk konuşmada mikrofon izni istenir.
4. Almanca ses: uygulama uyarırsa **Ayarlar › Erişilebilirlik/Dil › Metin okuma › Google Speech Services › Ses verisini yükle › Almanca (Almanya)**.

Kurulumda internet, hesap ya da API anahtarı gerekmez.

## 2. Kullanım

**Haftanın metnini seç → Bu haftanın metni yap → 1. günden başla.**

| Gün | Ne yaparsın |
|---|---|
| 1 Anlama | Cümleyi, Türkçesini, kelimeleri, kalıbı ve alternatifleri oku, dinle |
| 2 Dinleme ve tekrar | 1× / 0,75× / 0,5× dinle, söyle, kendi kaydını dinle |
| 3 Ezberleme | Dört aşama: Metin → Boşluklu → Türkçesi → Sahne. Her an geri dönebilirsin |
| 4 Tiyatro provası | Sahneye gir, vurgulu kelimeleri belirgin söyle |
| 5 Cümle dönüştürme | Aynı kalıbı yeni kelime ve kişiyle söyle |
| 6 Serbest anlatım | Almancası gizli; alternatif doğru cümleler de kabul edilir |
| 7 Gerçek hayat | Karşındaki tek tek soru sorar |

**Konuşurken:** "Konuşmaya başla"ya bas ve acele etme. Susman, düşünmen, kelime araman kaydı bitirmez. Uygulama "Bitirdim, kontrol et"e basana kadar konuşmaz, puan vermez, ilerlemez. "Duraklat" ile ara verip aynı kayda devam edebilir, "Baştan" ile sıfırlayabilirsin. Kontrolden sonra da yeni cümleye yalnız sen geçersin.

**Kontrol sonucu:** Uygulama söylediğini yazıya döker ve metinle karşılaştırır; en çok iki hatayı kısa Türkçe açıklar. Bu bir telaffuz puanı değildir. Ses tanıma yanlış anlarsa "Ses tanıma yanıldı, doğru söyledim"e basabilirsin.

**Hata defterim** yanlış cümleleri kendiliğinden toplar; **Tekrar edilmesi gereken cümleler** 1, 3, 7, 14, 30 gün aralığıyla gelir, aralığı cümle başına değiştirebilirsin.

**Kendi metnimi ekle:** Almanca metni yapıştır, cümlelere ayır, düzenle, yedi günlük programa dönüştür.

| İş | İnternetsiz, ücretsiz | Ek gereken |
|---|---|---|
| Cümlelere ayırma, seviye tahmini, sık kalıplar, seslendirme, yedi gün | Evet (seviye kaba bir tahmindir) | – |
| Türkçe çeviri | Google ML Kit, telefonda | İlk seferde model indirmek için internet |
| Daha iyi çeviri, kelime analizi, alternatif, rol oyunu | – | Yapay zekâ API anahtarı (ücretli) |

## 3. Ücretli servisler (hepsi isteğe bağlı)

Anahtar yalnız telefonda, Android Keystore ile şifreli durur; kaynak kodda ve APK'da anahtar yoktur. **Ayarlar** ekranından girilir, servis sahibinin sayfasından alınır ve kullandıkça o servis ücret alır.

| Özellik | Servis | Ayar |
|---|---|---|
| Yapay zekâ partneri, farklı cümlelerin kontrolü, metin hazırlama | Anthropic (Claude) | Yapay zekâ › Anthropic, anahtar: platform.claude.com. Varsayılan model (Claude Opus 5.6) hesapta 30 günlük veri saklama ister |
| aynı | OpenAI ya da uyumlu bir servis (kendi sunucun dahil) | Yapay zekâ › OpenAI uyumlu, anahtar, model, servis adresi |
| Haricî transkripsiyon | OpenAI uyumlu `/audio/transcriptions` | Söylediklerim nasıl kontrol edilsin? › Haricî transkripsiyon |
| Telaffuz değerlendirmesi | Azure Speech | Azure anahtarı ve bölge (ör. `westeurope`) |

Anahtar girmek yetmez: ses ve metin gönderimi için ayrı ayrı onay istenir, Gizlilik bölümünden geri alınır. Yeni sağlayıcı eklemek için `providers` modülündeki `ChatProvider`, `TranscriptionProvider` ya da `PronunciationProvider` arayüzünü uygula ve `ProviderFactory`'ye ekle; ekranlar değişmez.

## 4. Gizlilik

Kayıtlar yalnız uygulamanın kendi klasöründedir, başka uygulama okuyamaz, yedeğe girmez. Ayarlar › Ses kayıtlarım'dan tek tek ya da topluca silinir; "telefonda sakla" kapalıysa çalışmadan çıkınca silinir. Cihazdaki kontrol internetsiz çalışır.

## 5. Kaynaktan derleme

Gerekenler: JDK 17 ya da 21, Android SDK (platform 36). Android Studio'da **sprechtheater** klasörünü aç.

```sh
sh araclar/model-indir.sh                 # bir kez: ses modeli (46 MB), SHA-256 denetlenir
./gradlew :app:assembleRelease            # app/build/outputs/apk/release/
./gradlew :core:test :providers:test :app:testDebugUnitTest
./gradlew :app:connectedDebugAndroidTest  # takılı telefon ya da emülatör
```

Model indirilmezse uygulama derlenir ama "Cihazda kontrol" çalışmaz.

**İmza:** `imza.properties` (depoya girmez) yoksa yerel hata ayıklama anahtarı kullanılır. Güncellemenin eski sürümün üzerine, ilerlemeyi silmeden kurulabilmesi için hep aynı anahtar gerekir:

```properties
dosya=sprechtheater.jks
anahtar=sprechtheater
sifre=…
```

## 6. Modüller ve Satzheft'e bağlama

`core` saf Kotlin kuralları (susma, kontrol, tekrar takvimi) · `providers` haricî servisler · `feature` bütün ekranlar, veritabanı, ses · `app` yalnız ince kabuk.

Mevcut Satzheft Android paketi (`satzheft-android/`) Gradle kullanmadan `aapt`/`dx` ile derlenir; Compose içeren bir modül oraya doğrudan eklenemez. İki yol var:

1. **İki ayrı uygulama, tek düğme (Satzheft'in derlemesi değişmez):** SprechTheater kuruluysa Satzheft onu açar.
   ```java
   Intent i = new Intent().setClassName("com.ethemguenes.sprechtheater", "com.ethemguenes.sprechtheater.app.MainActivity")
       .putExtra("lesson", "a2-paket");   // isteğe bağlı: doğrudan bu ders
   startActivity(i);
   ```
   Satzheft'in manifestindeki `<queries>` içine `<package android:name="com.ethemguenes.sprechtheater" />` eklenir.
2. **Tek uygulama:** Satzheft önce Gradle projesine taşınır, sonra `core`, `providers`, `feature` modülleri eklenir:
   ```kotlin
   implementation(project(":feature"))
   startActivity(SprechTheaterActivity.intent(this, lessonId = "a2-paket"))
   ```
   Veritabanı, ayar ve dosya adları `sprechtheater` ile başlar, Satzheft verileriyle çakışmaz.

Bu iki yol belgelendi; Satzheft'in kendisinde henüz bir değişiklik yapılmadı.

## Uygulamanın JSON tanımı

`uygulama.json` uygulamanın tamamını tek dosyada anlatır: kurallar, ekranlar, ayarlar, veritabanı, servisler, test durumu ve bütün dersler. Uygulama bu dosyayı okumaz; ders değiştirmek için `dersler/` klasörü kullanılır. Kod ya da ders değişince `python3 araclar/uygulama-json.py` yeniden üretir.

## Lisanslar

Vosk ve Almanca model: Apache 2.0 · Literata ve Schibsted Grotesk: SIL OFL (`lisanslar/`). Ders metinleri yapay zekâyla yazıldı, öğretmen incelemesinden geçmedi. Ders dosyası biçimi: `feature/src/main/assets/dersler/README.md`.
