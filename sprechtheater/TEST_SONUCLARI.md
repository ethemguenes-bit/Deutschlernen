# Test sonuçları, 2.7 (1 Ocak 2027)

**2.0 raporundaki hata:** `:core:test` satırı için 74 / 74 yazılmıştı, ama Gradle içerik dosyalarını test girdisi saymadığından bu sonuç güncel 251 sahneyle alınmamıştı. Yeniden koşunca 4 test kaldı (her birinde tek bir cümle ya da etiket). Hataların dördü de 2.1'de düzeltildi, testler artık her içerik değişikliğinde yeniden koşuyor.

Emülatör sonuçları 2.0 ile alındı; 2.1, 2.2, 2.3, 2.4, 2.5, 2.6 ve 2.7 emülatörde yeniden çalıştırılmadı. Bu sürümler yalnız görselleri, görselin gösterimini ve birkaç cümleyi değiştirdi, 2.7 bir sahne ekledi; birim ve ekran testlerinin tamamı 2.7 ile koştu.

## Özet

| Küme | Sonuç |
|---|---|
| `:core:test` kurallar, 251 sahne ve 250 kalıbın denetimi, gerçek Vosk modeliyle ses | 74 / 74 |
| `:providers:test` haricî servisler, sahte sunucuya karşı | 11 / 11 |
| `:app:testDebugUnitTest` ekranlar, akış, veritabanı geçişi, küçük ekran (Robolectric) | 43 / 43 |
| `androidTest`, Android 11 emülatörü: gerçek mikrofon yolu, TTS sistemi, Keystore, Vosk | 5 / 5 |
| Canlı API çağrıları | **yapılamadı** |

## 1.0'dan 2.0'a geçiş (Android 11 emülatörü)

Gerçek 1.0 APK'sı kurulup açıldı. Oluşturduğu veritabanına ve ayarlarına örnek veri yazıldı, sonra imzalı 2.0 APK'sı üstüne kuruldu. Veriler uygulama ekranından değil doğrudan dosyaya girildi.

| Veri | Sonuç |
|---|---|
| Üç günlük ilerleme, tekrar takvimi, denemeler, çalışma süresi | Korundu; "4. güne başla" açılıyor |
| Ses kaydı (dosya ve kaydı) | Korundu |
| Kendi metni | Korundu, Sahneler listesinin başında |
| Seviye, süre, haftanın metni | Korundu |
| Veritabanı sürümü | 1 → 2 |

## Bu sürümde elle denenenler (imzalı x86_64 paketi, Android 11, 360 dp, internetsiz)

| Durum | Sonuç |
|---|---|
| Beş bölüm, sahne sayfası, diyalog | Açılıyor, taşma yok |
| 50 sn sessiz kayıt | Kesilmedi; cümle "1 / 5"te kaldı, sonraki teklif edilmedi |
| Sessiz kaydı bitirince | "Ses algılanamadı"; hata yazılmadı, ilerlemedi |
| Almanca ses motoru yokken | Çökmedi, ne yapılacağını söyledi; konuşma çalışmaya devam etti |

Küçük ekran (320 × 568 dp, %130 yazı ve koyu tema) ve normal telefon ekranı Robolectric'te bütün ana ekranlarda gezildi.

## İçerik denetimi

- Üretici: 0 hata; 14 uyarı, hepsi iki sahnede birden geçen gündelik sözler.
- LanguageTool: bütün sahneler ve kalıplar tarandı; kalan uyarılar tek tek incelendi, özel ad ve üslup uyarıları.
- Kalıp etiketleri elle gözden geçirildi; yanlış eşleşenler kaldırıldı.
- Öğretmen incelemesi **yapılmadı**.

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

Telefona giden `arm64-v8a` ve `armeabi-v7a` paketleri aynı kaynaktan derlendi ama çalıştırılmadı.

Cihaz testlerinden önce paketin önceden derlenmesi gerekti (`adb shell cmd package compile -m speed -f …`): hızlandırmasız emülatörde kurulumdan sonraki ilk açılış 20 saniyeyi geçip "yanıt vermiyor" uyarısına takıldı.

## Denenmeyenler

- **Gerçek telefon.** Testler hızlandırmasız emülatörde yapıldı. Kontrol süresi orada dakikalar sürüyor; aynı işlem geliştirme bilgisayarında 34 sn kayıt için 1,4 sn. Telefondaki süre ölçülmedi.
- **Gerçek Almanca TTS sesi.** Emülatörde Almanca ses yok; ses kalitesi dinlenmedi.
- **Aksanlı ya da gürültülü konuşma** ile cihazdaki tanımanın isabeti.
- **Canlı yapay zekâ ve haricî transkripsiyon:** OpenAI çağrıları denendi, hesapta kredi olmadığı için 429 döndü. Anthropic ve Azure için anahtar yoktu. İstek ve cevap biçimleri yalnız sahte sunucuyla denendi. Kredi olunca: `SPRECHTHEATER_CANLI=1 ./gradlew :providers:test`.
- **ML Kit çevirisi:** derleniyor, çalıştırılmadı (emülatörde internet yok).
- **Android 8–10 ve 12 üstü** üzerinde çalıştırma.
- **Üç ayrı başarı ve mini dersler** kural testleriyle denendi; haftalar süren gerçek kullanımda izlenmedi.
- Sahnelerin öğretmen incelemesi.

## Testlerin bulduğu ve düzeltilen hatalar

**2.0:** yanlış cümleye bağlanan kalıp etiketleri · iki soru birden soran partner sözleri · yinelenen sahne başlıkları · rolü olmayan sahnede "Sen: Sen" yazısı · kapalıymış gibi görünen yan düğmeler.

**1.0:** Koyu temada ana yazıların siyah kalması · dersler yüklenmeden menüye basılınca haftanın metninin açılmaması · ses motoru yanıt vermeyince düğmelerin açıklamasız kaybolması · büyük yazıda bölünen düğmeler · ana ekran yüklenirken satırların kayması · kontrol sonucunun ses uyarısının altında kalması · uzun sessizliğin kontrolü geciktirmesi (3 sn'den uzun sessizliğin ortası artık çözülmüyor; kayıt dosyası değişmiyor).
