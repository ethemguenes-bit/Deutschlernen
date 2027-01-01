# Test sonuçları (1 Ocak 2027)

## Özet

| Küme | Sonuç |
|---|---|
| `:core:test` kurallar, ders dosyaları, gerçek Vosk modeliyle ses | 55 / 55 |
| `:providers:test` haricî servisler, sahte sunucuya karşı | 11 / 11 |
| `:app:testDebugUnitTest` ekranlar ve akış (Robolectric; gerçek veritabanı, sahte mikrofon) | 19 / 19 |
| `androidTest`, Android 11 emülatörü: gerçek mikrofon yolu, TTS sistemi, Keystore, Vosk | 5 / 5 |
| Canlı API çağrıları | **yapılamadı** |

## Konuşma kuralları

| Durum | Nasıl denendi | Sonuç |
|---|---|---|
| Uzun duraksama | Cümle ortasına 30 sn sessizlik konmuş ses, gerçek Vosk; bilgisayarda ve Android 11'de | Bütün kelimeler yazıldı |
| Uzun duraksama, gürültülü oda ya da sonrasında kısık ses | Sentetik gürültü ve ses düzeyi %25; gerçek Vosk | Bütün kelimeler yazıldı |
| Kelime arama ("ähm", tekrar başlama) | Gerçek Vosk ve kurallar | Hata sayılmadı |
| Art arda üç tekrar | Gerçek Vosk | Tek deneme sayıldı |
| Yarım bırakılan cümle | Gerçek Vosk | Yalnız eksik bölüm söylendi |
| Yanlış artikel ("eine Paket") | Gerçek Vosk | Yakalandı |
| Sessizlikte kayıt durur mu | Android 11'de gerçek `AudioRecord`, 20 sn sessizlik, sonra duraklat ve devam | Kesilmedi, aynı dosyaya eklendi |
| Bitirmeden konuşma ya da ilerleme | Android 11'de uygulama açık, 40 sn sessizlik; ses motoruna giden istekler sayıldı | 0 istek, cümle "1 / 5"te kaldı |
| Aynı kural, 10 dakikalık sessizlik | Robolectric | Konuşmadı, ilerlemedi |
| Aynı kural, rastgele 200.000 olay | `PracticeMachineTest` | Kullanıcı onayı olmadan değerlendirme ya da geçiş hiç olmadı |
| Seslendirmede mikrofon | Kural ve ekran testleri | Önce mikrofon kapanıyor |
| 1× / 0,75× / 0,5× | Android 11'in TTS sistemi, ses üretmeyen test motoruyla | Doğru metin ve hız istendi |

Ses testlerindeki konuşmalar yapay sestir, gerçek bir öğrencinin sesi değildir.

**Teslim edilen sürüm** (küçültülmüş, imzalı, x86_64 eşi) Android 11'de kuruldu; açılış, hafta seçimi, kayıt ve Vosk ile kontrol çalıştı. Sessiz kayıt "Ses algılanamadı" dedi, hata yazmadı, ilerlemedi. Kayıt ve kontrol adımı, teslimden bir önceki derlemede denendi; aradaki tek fark ana ekranın yüklenişi ve sonuç kutusunun yeridir. Son derlemede açılış ve ders ekranı denendi. Telefona giden `arm64-v8a` ve `armeabi-v7a` paketleri aynı kaynaktan derlendi ama çalıştırılmadı.

Cihaz testlerinden önce paketin önceden derlenmesi gerekti (`adb shell cmd package compile -m speed -f …`): hızlandırmasız emülatörde kurulumdan sonraki ilk açılış 20 saniyeyi geçip "yanıt vermiyor" uyarısına takıldı.

## Denenmeyenler

- **Gerçek telefon.** Testler hızlandırmasız emülatörde yapıldı. Kontrol süresi orada dakikalar sürüyor; aynı işlem geliştirme bilgisayarında 34 sn kayıt için 1,4 sn. Telefondaki süre ölçülmedi.
- **Gerçek Almanca TTS sesi.** Emülatörde Almanca ses yok; ses kalitesi dinlenmedi.
- **Aksanlı ya da gürültülü konuşma** ile cihazdaki tanımanın isabeti.
- **Canlı yapay zekâ ve haricî transkripsiyon:** OpenAI çağrıları denendi, hesapta kredi olmadığı için 429 döndü. Anthropic ve Azure için anahtar yoktu. İstek ve cevap biçimleri yalnız sahte sunucuyla denendi. Kredi olunca: `SPRECHTHEATER_CANLI=1 ./gradlew :providers:test`.
- **ML Kit çevirisi:** derleniyor, çalıştırılmadı (emülatörde internet yok).
- **Android 8–10 ve 12 üstü** üzerinde çalıştırma.
- Ders metinlerinin öğretmen incelemesi.

## Testlerin bulduğu ve düzeltilen hatalar

Koyu temada ana yazıların siyah kalması · dersler yüklenmeden menüye basılınca haftanın metninin açılmaması · ses motoru yanıt vermeyince düğmelerin açıklamasız kaybolması · büyük yazıda bölünen düğmeler · ana ekran yüklenirken satırların kayması · kontrol sonucunun ses uyarısının altında kalması · uzun sessizliğin kontrolü geciktirmesi (3 sn'den uzun sessizliğin ortası artık çözülmüyor; kayıt dosyası değişmiyor).
