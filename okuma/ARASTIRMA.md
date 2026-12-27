# Okuma kütüphanesi – Aşama 1–2 araştırma notu (taslak)

Erişim tarihi: 2026-12-27 · Durum: **taslak, uygulamaya henüz hiçbir şey eklenmedi**

## Aşama 1 – Proje incelemesi

- Geri dönüş noktası: yerel git etiketi `okuma-kutuphanesi-oncesi` (v148, c61e920).
- Mevcut okuma bölümü: **Hikâyeler** (`hikaye.js` 15 hikâye + `hikayepilot.js` 25 pilot hikâye, A1–C1).
- Pilot hikâye şeması (`hikaye-pilot/story_level.schema.json`, JSON Schema 2020-12) talimattaki alanların çoğunu zaten içeriyor:
  cümle cümle TR, gramer analizi, kelimeler, hafıza çağrışımları, görsel komutu, alıştırmalar, cevap anahtarı, konuşma soruları, kaynak doğrulaması.
- Okuyucudaki mevcut özellikler (yeniden yapılmayacak): kelimeye dokunma, cümle çevirisi aç/kapa, Dinle (TTS), 1x/0.75x hız,
  cümleyi karta ekle (SRS), favori, “Öğrenildi”, 4 adımlı ilerleme, seviye düğmeleri, favori/yeni filtresi.
- **Eksikler:** kategori filtresi, metin türü filtresi, metin başına lisans alanları
  (kaynak, yazar, lisans, lisans URL, kaynak URL, erişim tarihi, değişiklikler, doğrulama durumu).

## Aşama 2 – Kaynak ve lisans envanteri

| Kaynak | Lisans (nereden doğrulandı) | Erişim | Okuma metni için uygunluk |
|---|---|---|---|
| ZUM Deutsch Lernen (H5P alıştırmaları) | Her alıştırmanın kendi H5P meta verisi: 638 içerikten 570 CC BY-SA 4.0, 10 CC BY 4.0, 3 CC0, 1 PD; **4 CC BY-NC-SA ve 50 lisanssız → hariç** | ✅ | Sınırlı: çoğu boşluk doldurma/eşleştirme. Bağlantılı metin içeren 42 aday seçildi (`zum-adaylar.json`), çoğu 55–330 kelime |
| MiniKlexikon | CC BY-SA 4.0 (sayfa altbilgisindeki lisans bağlantısı) · 1512 madde | ✅ | **A1–A2 için çok uygun**: kısa cümleli, 140–200 kelimelik bilgi metinleri (hayvanlar, şehirler, doğa…) |
| Klexikon | CC BY-SA 4.0 (sayfa altbilgisi) · 989 madde | ✅ | **B1 için uygun** (400–1000 kelime → kısaltılarak uyarlanmalı; uyarlama da CC BY-SA kalır) |
| Wikisource (de) | Site: CC BY-SA 4.0; eserlerin kendisi kamu malı (ör. Grimm masalları) | ✅ | Eski dil (1812–1850) → A2/B1 için sadeleştirilmiş uyarlama gerekir |
| Project Gutenberg | Eserlerin çoğu ABD'de kamu malı; Gutenberg markası/başlığı kaldırılmalı | ✅ | Wikisource ile aynı: eski metinler, uyarlama gerekir |
| Deutsch im Blick (COERLL) | Altbilgideki etkin rozet **CC BY 4.0**; ama sayfa kaynağında yoruma alınmış eski “CC BY-NC-ND 3.0” metni var | ✅ | **Belirsiz** → her sayfa ayrı doğrulanana kadar kullanılmayacak |
| Hurraki | – | ❌ site otomatik erişimi 403 ile reddediyor | Lisans doğrulanamadı → kullanılmayacak |
| ONDAZ | – | ❌ 403 | Lisans doğrulanamadı → kullanılmayacak |

Yazar bilgileri: ZUM'da H5P meta verisindeki `authors`; Klexikon/MiniKlexikon'da sayfa katkıcıları (API `prop=contributors`).
Hiçbir yazar/lisans bilgisi tahminle doldurulmadı.

## Gerçekçi sayı tahmini

- Açık lisanslı **hazır** metinlerle 300'e ulaşmak mümkün değil; ZUM metinleri çok kısa ve alıştırma biçiminde.
- Yeterli malzeme veren kaynaklar: MiniKlexikon (A1–A2) ve Klexikon (B1), konusu bilgi metinleri (bilim, doğa, tarih, kültür, Almanya).
- Günlük yaşam, diyalog, e-posta, ilan, resmî işlemler gibi kategoriler için hazır açık lisanslı metin az. Bunlar
  **“yapay zekâ tarafından yazılmış özgün metin”** olarak ayrı etiketlenmeli (talimattaki ayrım kuralı).

## Önerilen entegrasyon (onay bekliyor)

1. Mevcut pilot hikâye şemasını genişlet: `source`, `author`, `license`, `licenseUrl`, `sourceUrl`, `accessedAt`,
   `modifications`, `verificationStatus`, `textType`, `origin` (`acik-lisans-uyarlama` | `ozgun-ai`).
2. Okuma metinlerini mevcut **Hikâyeler** listesine ekle; yeni menü açma. Listeye kategori ve metin türü filtresi ekle.
3. Her metin için ATTRIBUTION kaydı; CC BY-SA uyarlamaları CC BY-SA 4.0 olarak işaretlenir.
4. Pilot: 15 metin (seviye başına 5).
