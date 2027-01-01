# SprechTheater: değişiklik raporu

## 2.7

- Yeni sahne: "Musluk tamiri" (Der Klempner ist da, A2), görseliyle. Toplam 251 sahne, 89 görsel.
- Sahnelerdeki dil bilgisi etiketleri düzeltildi. Örneğin "Ja, das ist …" gibi cümleler yüzünden 94 sahnede ilgi cümlesi yazıyordu; gerçekte 17 sahnede var.

## 2.6

- Ev ve komşuluk konusuna 6 sahne görseli eklendi (toplam 88).

## 2.5

- 7 sahne görseli eklendi: resmî kurumlarda 5, ev ve komşulukta 2 (toplam 82; resmî kurumlarda 1 sahne kaldı).
- Hiçbir sahneye uymayan lavabo tamiri görseli `icerik/gorsel-yedek/` içinde, uygulamada değil.

## 2.4

- 22 sahne görseli eklendi: telefon konusunda 19, ev ve komşulukta 3 (toplam 75; telefonda 1 sahne kaldı).

## 2.3

- Resmî kurumlar konusuna 19 sahne görseli eklendi (toplam 53; bu konuda 6 sahne kaldı).

## 2.2

- 24 sahne görseli eklendi; sağlık konusundaki 25 sahnenin hepsi artık görselli (toplam 34).
- `araclar/gorsel-ayir.py`: tek dosyada üç sahne olan görselleri ayırır.

## 2.1

- İlk 10 sahne görseli eklendi: süpermarket (üç sahne), pazar, ayakkabı mağazası, ürün değiştirme, kan aldırma, çalışma koşulları toplantısı, geciken proje, çalışma belgesi.
- Dört içerik hatası düzeltildi: iki sahnede birden ezberletilen cümle, öbür seçenekle karışan dal, doğru sayılmayan bir alternatif, dil bilgisi etiketi boş kalan sahne.
- İçerik testleri artık her içerik değişikliğinde yeniden koşar; 2.0'da eski sonuç tekrar gösteriliyordu.
- Sahne sayfasında görsel kesilmeden, 4:3 gösterilir.

# 2.0

## Arayüz

- Uzun menü yerine altta beş bölüm: **Bugün, Sahneler, Stüdyo, Tekrar, Gelişim**.
- Material 3; koyu petrol yeşili, kırık beyaz, yumuşak yeşil. Açık ve koyu tema. Büyük yazı ve ekran okuyucu desteklenir.
- Konuşma ekranında yalnız o an gereken düğmeler var; mikrofon düğmesi büyük ve başparmağın ulaştığı yerde.
- **Programımı kur:** seviye, günlük süre, meslek ve konular. Yalnız sıralamayı değiştirir.

## İçerik

| | 1.0 | 2.0 |
|---|---|---|
| Sahne | 19 | 250 (A1 34, A2 92, B1 96, B2 21, C1 7) |
| Ezber cümlesi | 111 | 1270 |
| Cümle kalıbı | – | 250, her biri 10 örnekle |
| Diyalog satırı | – | 2813 |
| Dallanan diyalog | – | 250 (her sahnede bir) |
| Partnerin ek ve beklenmedik soruları | 115 | 371 |

Günlük yaşam 40 · iş 35 · alışveriş 20 · sağlık 25 · resmî kurumlar 25 · telefon 20 · konut 20 · ulaşım 20 · sosyal 25 · sorun çözme 20.

Meslek paketleri: perakende 20, lojistik 14, bakım 12, üretim 11, paket dağıtımı 11, gastronomi 9 sahne.

Eski 19 ders dosyası değişmedi; kimlikleri ve cümle sıraları aynı, yanlarına diyalog ve dal eklendi.

## Yeni çalışmalar

- **Duyma:** shadowing (sesle birlikte söyleme), dinlediğini anlama, ilk ve son kaydı karşılaştırma.
- **Ezber:** parça parça, sondan başa, kademeli gizleme.
- **Kurma:** Türkçeden Almancaya, kalıplarla cümle kurma.
- **Diyalog:** rol değiştirme, cevabına göre ayrılan diyalog, beklenmedik sorular.
- **Hatalar:** artikel, fiil çekimi, kelime sırası, eksik ve yanlış kelime ayrı ayrı sayılır; tekrar eden türe mini ders açılır.
- **Gelişim:** ezber, serbest konuşma ve dinleme üç ayrı başarıdır. Otomatik kontrolün sonucu ile senin "doğruydu" kararın ayrı tutulur.
- **Kendi sahnelerin:** diyaloğu satır satır yazma, JSON dosyası olarak dışa ve içe aktarma.
- **Ücretli servisler:** aylık istek sınırı.

## Değişmeyen temel kural

"Bitirdim, kontrol et" denmeden uygulama konuşmaz, değerlendirmez, ilerlemez. Sessizliğin hiçbir etkisi yoktur. Yeni çalışmaların hepsi aynı kurala bağlıdır. Ses tanımadan telaffuz puanı üretilmez.

## Teknik

- Sürüm 2.0 (kod 2), aynı imza anahtarı: 1.0'ın üstüne kurulur.
- Veritabanı 1 → 2: yalnız ekleme yapılır, hiçbir satır silinmez.
- Sahne şeması 2; eski dersler şema 1 olarak okunmaya devam eder.
- `icerik/` + `araclar/icerik-uret.py`: içerik kısa bir yazımdan üretilir; yinelenen cümle, eksik çeviri, kopuk dal ve karışık dil otomatik bulunur. Almanca ayrıca LanguageTool ile tarandı.
- Kalıp etiketi yalnız eşleşme kesinse gösterilir; 18 sahnede hiçbir cümlenin etiketi yok.

## Bilinen sınırlar

- Sahneler ve çeviriler yapay zekâyla yazıldı, **bir öğretmen incelemedi**.
- 251 sahnenin 89'unun görseli var; öbürlerinde konu simgesi görünür. Kalan promptlar `GORSEL_PROMPTLARI.md` içinde.
- Neyin denenip neyin denenmediği: `TEST_SONUCLARI.md`.
