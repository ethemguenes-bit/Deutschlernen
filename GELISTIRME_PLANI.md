# Satzheft geliştirme planı

Başlangıç: v149, 27.12.2026. Her faz ayrı sürümdür. Yayına (`main`) yalnız onaydan sonra alınır; her fazın raporu bu dosyaya eklenir.

## Değişmez kurallar

- Ders (`A1-01`), soru (`SB-…`, `A1-01-Q01`), hikâye ve ek ders (`shg_…`) kimlikleri değişmez.
- Kullanıcı kaydı `satzheft.v1` yalnız genişletilir. Alan silinmez; yeni alanın varsayılanı `normalize()` içinde verilir.
- Aynı içerik ikinci bir dosyaya kopyalanmaz. Yeni ekranlar mevcut veriyi kimlikle okur.
- Sayaçlar veriden hesaplanır. Yapay zekâ üretimi ve öğretmen incelemesi bekleyen içerik etiketli kalır.
- `.js` dosyası değişince `node tools/surum_yukselt.js <sayı>` çalıştırılır (servis çalışanı önbelleği buna bağlı).

## Mevcut mimari

| Katman | Dosya | Not |
|---|---|---|
| Uygulama | `index.html` (8.700 satır, 0,68 MB) | Menü `SIDE_SEC`, ekran seçimi `render()`, geri tuşu `TAB_PARENT`, kayıt `S` |
| Günlük akış | `bugun.js` | Kart sırası `bgBuild`, hedef `bgPlan()` = `S.settings.plan` |
| Tekrar | `tekrar.js`, `sorular.js`, `index.html` | Kelime 1-3-7-16-35 gün; gramer 1-3-7-14-30 gün; cümle SM-2 benzeri |
| Gramer | `gramerkatalog.js`, `gramerdersler_*.js` | 144 konu; kaynak `gramer-katalog/dersler/*.json`; seviye dosyası ilk açılışta iner |
| Rehber | `rehber.html`, `rehber/*.js` | Ayrı sayfa; cevapları kuyrukla ana kayda gelir |
| Çevrimdışı | `sw.js` | 70 kabuk dosyası, 4,7 MB; resim ve sesler ayrı önbellekte |

Uygulama statik bir sitedir; sunucusu yoktur. Faz 6 bu yüzden ayrı altyapı ister.

---

## Faz 1 raporu · v150

### Bildirilen sorunlar

| Sorun | v149'da | Neden | Yapılan |
|---|---|---|---|
| Günlük planda gramer yok | Sürüyordu | Gramer yalnız Akıllı tekrar ekranındaki plandaydı | Ana sayfaya "Günün grameri / Kaldığın gramer dersi" ve bekleyen gramer soruları eklendi |
| Hedef A1 iken gramer C1 açılıyor | Sürüyordu | Gramer, hedefi değil Cümleler'deki seviyeyi ya da en son bakılan seviyeyi okuyordu | Gramer ve Soru bankası hedef seviyeyle açılır; başka seviye seçimi o oturumda geçerlidir |
| İlerlemede 24 ders | Sürüyordu | Sayaç yalnız 24 kısa dersi sayıyordu | 144 konu, seviye seviye; kısa dersler ayrı satırda |
| Ön ekli fiiller sınav menüsünde | Sürüyordu | Menü listesi | Öğren grubuna, Fiiller'in altına taşındı |
| Alıştırmaya ulaşmak zor | Sürüyordu (alıştırma 5–7 ekran aşağıda) | Ders tek uzun sayfa | Üstte sabit Kural · Örnekler · Alıştırma · Konuşma çubuğu |

İncelemede ayrıca düzeltilenler: "10 aşama, 200 cümle" yazan Poliglot sayacı (gerçekte 15 aşama, 300 cümle), "A1–B1" yazan ama A1–C1 sayan kelime satırı, artık olmayan "Oyun" sekmesine yönlendirme.

### Veri bütünlüğü

- 144 ders, 1.873 ders alıştırması: yinelenen kimlik yok, açıklamasız alıştırma yok, zorunlu bölümü eksik ders yok.
- 3.877 banka sorusu, 80 ek ders, 100 hikâye/okuma metni: derleyici ve testler hatasız; yeniden üretilen dosyalar depodakiyle aynı.
- 2.825 kelime ve 2.986 cümle kaydının ses dosyaları tam. Kabuk listesindeki 70 dosyanın hepsi var.
- 88 ekran, 360 px ve 1280 px: JS hatası ve yatay taşma yok. İki ekran (`kilkonu`, `kilkart`) yalnız konu seçilmeden zorla açılınca hata verdi; menüden bu duruma ulaşılmıyor.

Bu kontroller yapısaldır. Almanca ve Türkçe metinlerin dil doğruluğu bu fazda yeniden okunmadı.

### Çözülmeyenler

1. **"Tamamlandı" ölçüsü cömert.** Bir konu, bağlı kısa dersin 4 soruluk testi çözülünce ya da alıştırmaların hepsi yanlış cevaplansa bile tamam sayılıyor (58 konu kısa derse bağlı). Faz 4.
2. **Öğretmen incelemesi yok.** 144 dersin hepsi taslak. 298 kaynak kaydının 146'sı doğrulanmamış; her dersin en az bir doğrulanmış kaynağı var.
3. **Tam derslerde giriş örneği ve renkli cümle şeması yok.** Şema bileşeni yalnız 24 kısa derste kullanılıyor. Faz 3.
4. **Serbest cümle alıştırması** kodda destekleniyor, hiçbir derste yok; 6 derste kelime dizme yok (A2-01, B1-01, B1-10, B1-11, B1-28, B1-32). Faz 3.
5. **Yedek içe aktarma** mevcut kaydın yerine geçiyor; onay ya da otomatik yedek yok. Faz 4.
6. **Tek büyük dosya.** `index.html` her yeni özellikle büyüyor; yeni modüller ayrı `.js` dosyasına yazılacak.

---

## Faz 2 · Menü ve günlük ekran

- Alt menü beş bölüm: **Bugün · Gramer · Pratik · Sınav · Profil**. Pratik, Sınav ve Profil birer merkez sayfası olur. Ara ve Cep kılavuzu üst çubuğa gelir.
- Talimatta yeri yazmayanlar: Soru bankası → Gramer ("Ek alıştırmalar"), Akıllı tekrar → Bugün. Masaüstü menüsü aynı beş gruba iner; menü ve alt çubuk tek listeden üretilir.
- Bugün: hedef, süre, kalınan ders, gramer ilerlemesi, bekleyen tekrar, zayıf konular, seri, haftalık gelişim.
- Günlük plan `kisiselPlan` ile `bgBuild` birleştirilerek kurulur. 15 dakika: 5 gramer, 3 hata, 4 kelime, 3 konuşma; diğer süreler aynı oranla, tekrar biriktiyse hata payı artar.
- **Bitti sayılması için:** her eski ekrana en çok iki dokunuşla ulaşılır; eski adresler ve geri tuşu çalışır.

## Faz 3 · Gramer dersleri

- Tek veri, iki görünüm: **Hızlı** (kısa kural, 3 örnek, 5 alıştırma) ve **Ayrıntılı** (tamamı).
- Şemaya isteğe bağlı iki alan: `intro` (günlük hayattan giriş) ve `schema` (renkli cümle dizilimi). Alan yoksa ders bugünkü gibi açılır.
- Renkler: özne mavi, fiil kırmızı, nesne yeşil, bağlaç turuncu, edat mor; her zaman yazılı etiketle. Bugün özne yeşil, fiil mavi: 24 kısa ders de aynı anda değişir. Defterde kırmızı hata, yeşil doğru demek olduğundan hatalar ayrıca ✗/✓ ve üstü çizili gösterilir.
- Yeni soru türü: fiilin yerini seçme. Var olanlar: sıralama, düzeltme, dönüştürme, boşluk, çeviri.
- Defter: normal yazı tipi, yazı boyutu, koyu sayfa, kalınan yeri hatırlama.
- İçerik partileri: önce `weil / denn / deshalb` pilotu, sonra A1 → C1. Her parti kural ve cevap anahtarı denetiminden geçer, "taslak" kalır.

## Faz 4 · Kişisel öğrenme

- Hata kaydı: verilen cevap, doğru cevap, neden, konu ve kategori. Mevcut `S.soru` ve `S.gkt` takvimleri korunur; kayıt ayrı alanda ve sınırlı sayıda tutulur.
- Hata defteri 8 kategori; kategori konu kimliğinden çıkar, tek yerde eşlenir. Yanlıştan sonra aynı konudan farklı bir soru gelir.
- "Cevabım da doğru olabilir" seçeneği: listede olmayan cevap hata defterine kesin yanlış olarak yazılmaz.
- Tamamlama ölçüsü: **çalışıldı** ve **pekişti** ayrılır; eski "tamam" kayıtları çalışıldı olarak kalır.
- İsteğe bağlı kısa tespit testi (resmî seviye sınavı değildir), hedef seçimi, haftalık öneri ve rapor, rozetler. Günlük hedef ile seri ayrı hesaplanır.
- İçe aktarmadan önce otomatik yedek ve onay.

## Faz 5 · Hafıza teknikleri ve mesleki Almanca

- Hafıza kartı mevcut kelimeye bağlanır (artikel, çoğul, resim, ses yeniden yazılmaz). Eklenenler: ses benzerliği, hikâye, hatırlama testi. "Türkçe çağrışım" ile "gerçek okunuş" ayrı kutudadır.
- Mesleki modüller: önce Kargo ve posta pilotu, sonra lojistik, restoran, market, inşaat, sağlık, iş görüşmesi, resmî kurumlar. Cep kılavuzundaki uygun cümleler kimlikle kullanılır. Depodaki ayrı DHL uygulaması (`dhl/`) içerik kaynağı olarak incelenir.

## Faz 6 · Yapay zekâ konuşma öğretmeni

- Önce teknik plan: küçük bir sunucu işlevi (anahtar yalnız sunucuda), kullanıcı başına sınır, aylık bütçe tavanı, saklanan veri ve onay metni.
- Barındırma ve ödeme hesabı açılmadan uygulamada çalışan özellik gibi gösterilmez.

## Faz 7 · Son denetim

- Açılış süresi, klavye ve ekran okuyucu, kontrast, renk körlüğü, 320 px, eski cihazlar, sürüm geçişi.
- Seviye başına örneklemle dil denetimi (`inceleme/` listesi) ve öğretmen incelemesi için dışa aktarım.

---

## Testleri çalıştırma

Şu altı test veri dosyalarını yerinde yeniden üretir; birbirleriyle ya da başka testlerle aynı anda çalıştırılmamalı: `b1deneme`, `gramer-ek`, `gramer-katalog`, `hikaye-pilot`, `okuma`, `soru-bankasi`.

```sh
for f in tests/*.test.js; do node "$f" > /tmp/t.log 2>&1 && tail -1 /tmp/t.log || { echo "HATA: $f"; tail -20 /tmp/t.log; }; done
```
