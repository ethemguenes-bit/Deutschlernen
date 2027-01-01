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
| Uygulama | `index.html` (8.700 satır, 0,68 MB) | Ekran seçimi `render()`, geri tuşu `TAB_PARENT`, kayıt `S` |
| Günlük akış | `bugun.js` (kart oturumları), `gunplan.js` (günlük plan, Bugün ekranı), `menu.js` (menü ve bölüm sayfaları) | Kart sırası `bgBuild`, hedef `bgPlan()` = `S.settings.plan` |
| Tekrar | `tekrar.js`, `sorular.js`, `index.html` | Kelime 1-3-7-16-35 gün; gramer 1-3-7-14-30 gün; cümle SM-2 benzeri |
| Gramer | `gramerkatalog.js`, `gramerdersler_*.js` | 144 konu; kaynak `gramer-katalog/dersler/*.json`; seviye dosyası ilk açılışta iner |
| Rehber | `rehber.html`, `rehber/*.js` | Ayrı sayfa; cevapları kuyrukla ana kayda gelir |
| Çevrimdışı | `sw.js` | 72 kabuk dosyası, 4,7 MB; resim ve sesler ayrı önbellekte |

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

## Faz 2 raporu · v151

### Menü
- Telefonda altta beş sabit bölüm: Bugün, Gramer, Pratik, Sınav, Profil. Açılır (☰) menü kaldırıldı; menüdeki her ekran en çok iki dokunuş uzakta.
- Ara ve Cep kılavuzu üst çubukta. Arama artık bölüm adlarını ve 144 gramer konusunu da buluyor.
- Masaüstünde sol menü aynı beş grupla duruyor; yalnız açık bölümün grubu açık gelir.
- Alt çubuk, bölüm sayfaları ve sol menü tek listeden üretilir (`menu.js`).
- Yeni ekranlar: Öğrenme ilerlemesi (İstatistikler'den ayrıldı), Hata defterim, Favorilerim. Hiçbir eğitim içeriği silinmedi.
- Hafıza teknikleri ve Mesleki Almanca "hazırlanıyor" olarak görünür ve açılmaz (Faz 5).

### Günlük plan (`gunplan.js`)
- 15 dakikalık temel dağılım 5 gramer, 3 hata, 4 kelime, 3 konuşma. Süre, öncelik, bekleyen tekrar ve kart sayısı dağılımı değiştirir; toplam her zaman seçilen süredir.
- Bekleyen soru yoksa hata adımı zayıf konudan gelir; o da yoksa süre diğer adımlara kalır.
- Plan günde bir kez kurulur ve gün içinde değişmez. Adımlar gerçek cevaplardan işaretlenir. Seri ile günlük hedef ayrı gösterilir.
- Kelime ve konuşma ayrı oturumdur. Konuşma, tekrar takvimini değiştirmez.
- Akıllı tekrar ekranı ayrı bir plan hesaplamaz, bu planı gösterir.

### Kayıtlar
- Yeni anahtarlar: `satzheft.gun` (günün planı), `satzheft.plan.s` (konuşma oturumu), `satzheft.sgopen` (sol menü). `satzheft.goal` sayaçlarına `g` ve `h` eklendi. `S.settings.plan` içine isteğe bağlı `on` (öncelik) eklendi. Eski kayıtlar değiştirilmeden okunur.

### Çözülmeyenler
- Dakikalar tahmindir; adımlar süreyle değil cevap ve kart sayısıyla tamamlanır.
- Bir adım bittikten sonra süre değiştirilirse biten kart oturumu tamam kalır.
- Konuşma adımı söyleneni puanlamaz.
- Hata defteri verilen yanlış cevabın metnini göstermez, yalnız sayıyı ve bağlantıyı verir (Faz 4).
- "Tamamlandı" ölçütü hâlâ geniş (Faz 4).

## Faz 3 raporu · v152

### Dersler
- 144 dersin hepsinde günlük hayattan giriş ve cümle şeması var (408 şema). Şema yeni cümle eklemez; dersin kendi örneğini kullanır.
- Ortak sıra: giriş, hedefler, kural, cümle şeması, tablolar, örnekler ve çevirileri, karşılaştırma, hatalar, hafıza, alıştırma, konuşma ve yazma, tekrar kartları, kaynak.
- Renkler: özne mavi, fiil kırmızı, nesne yeşil, bağlaç turuncu, edat mor; her renkli öğenin altında adı yazar. 24 kısa ders de aynı renklere geçti.
- **Hızlı öğren:** kural, şema, 3 örnek, 5 alıştırma. **Ayrıntılı öğren:** dersin tamamı. Cevaplar aynı kayda yazılır.
- Yeni soru türü "fiilin yerini bul": 86 derste 148 soru. Tekrar takvimine girer, dersin tamamlanma sayısını değiştirmez.
- Defter: el yazısı ya da normal yazı, dört boyut, açık ya da koyu sayfa, kalınan yere dönüş.

### Kayıtlar
- Yeni ayarlar: `S.settings.gkMod` (ders modu), `S.settings.nb` (defter görünümü). Yeni anahtar: `satzheft.gkpos` (kalınan yer, son 40 ders). Ders ve soru kimlikleri değişmedi.

### Çözülmeyenler
- 144 giriş ve şema etiketleri yapay zekâyla yazıldı, insan incelemesinden geçmedi. Dersler "taslak" kalır; yeni içerik `denetim/` dosyalarında `_giris` ve `_cumle_semasi` alanlarındadır.
- 58 derste fiil yeri sorusu yok: konu fiilin yeriyle ilgili değil ya da cümlede birden fazla yer mümkün.
- Koyu temada defter artık varsayılan olarak koyu açılır; eski görünüm "Açık" seçeneğiyle geri gelir.

## Faz 4 raporu · v153

### Hata defteri
- Yanlışlar sekiz kategoride: Dativ ve Akkusativ, Artikel, Fiil çekimi, Cümle sırası, Bağlaçlar, Edatlar, Kelime seçimi, Yazım. Kategori soru tipinden ve konudan çıkar; 144 konunun eşlemesi `hata.js` içindedir.
- Her kayıtta verilen cevap, doğrusu, nedeni ve konu bağlantısı var. Yanlış bir kategori ya da ders halinde yeniden çözülebilir.
- Yanlıştan sonra aynı yapıdan farklı bir cümle sorulur (bir testte en çok 5 ek soru; puana katılmaz).
- "Cevabım da doğru olabilir": yazılan cevap kayıtlı cevaplarla eşleşmiyorsa ve bilinen bir hata değilse kayıt geri alınır, cevap ayrı listede durur.

### Kişisel öğrenme
- Konu durumu: çalışıldı, pekişti, tekrar et. Eski "tamam" kayıtları çalışıldı olarak kaldı. Pekişti: ders bitti, en az 10 farklı soru, son cevapların en az %80'i doğru.
- İsteğe bağlı seviye ve eksik konu testi: 5–25 soru, mevcut bankadan. Resmî sınav olmadığı ekranda yazar; tekrar takvimini ve hata defterini değiştirmez.
- Yedi hedef, haftalık öneri, haftalık rapor, 144 konuluk harita, 12 rozet, paylaşılabilir günün sorusu.
- Yedek içe aktarma: iki kayıt karşılaştırılır, onay istenir, eski kayıt saklanır ve geri dönülebilir.

### Bulunan ve düzeltilen hata
- İlk ziyarette açılan ders, service worker henüz devrede olmadığı için önbelleğe girmiyordu ve internetsiz açılmıyordu (v152'de de vardı). Ders dosyası artık ayrıca önbelleğe ekleniyor.

### Kayıtlar
- Yeni alanlar: `S.hata`, `S.tespit`, `S.rozet`, `S.settings.hedef`, `S.settings.tsGec`. Yeni anahtarlar: `satzheft.gunluk`, `satzheft.hafta`, `satzheft.gsoru` (yedeğe girer), `satzheft.yedek` (girmez). `S.gkd[..].r` değeri 2: itiraz edilen cevap.
- İlerlemeyi sıfırlama artık ders alıştırması cevaplarını da siler; önceden kalıyordu. Yazılan metinler kalır.

### Çözülmeyenler
- v153 öncesi yanlışlarda verilen cevap yok; yalnız soru, doğrusu ve nedeni görünür. Wegweiser mini testlerinden gelen yanlışlarda da öyle.
- Haftalık raporda cevap ve kelime sayıları v153'ten itibaren tutulur.
- Kategori konu düzeyindedir: bir konudaki tek tek soruların kategorisi elle incelenmedi.
- Testin seviye önerisi gerçek öğrencilerle ölçülmedi; seviye başına yalnız 5 soruya dayanır.

## Faz 5 raporu · v154

### Mesleki Almanca
- Sekiz modül: Kargo ve posta, Lojistik, Restoran, Market, İnşaat, Sağlık, İş görüşmesi, Resmî kurumlar. Her biri A1–B2; toplam 160 kelime, 128 konuşma kalıbı, 32 diyalog.
- Diyalog iki biçimde çalışılır: baştan sona dinleme (iki ayrı ses) ve rol yapma. Rol yaparken sıra gelince cümlenin yalnız Türkçesi görünür; mikrofonla ya da sesli söylenip cevap açılır.
- Her modül ilgili gramer konularına ve cep kılavuzundaki durumlara bağlanır. Kalıplar tek düğmeyle cümle tekrarına eklenir.

### Hafıza teknikleri
- 56 kart: kelime, artikel, çoğul, anlam, Türkçe çağrışım, komik hikâye, görsel, örnek cümle ve çevirisi, ses. Çağrışım ile gerçek okunuş ayrı kutudadır.
- Görsel, emoji sahnesidir; kelime resmi olanlarda resim de görünür. Gramer derslerine görsel eklenmedi.
- Hatırlama testi yalnız açılmış kartlardan sorar. Sonuç, kelime desteleriyle ortak tekrar takvimine (`wg.srs`) yazılır; ipucuyla bilinen cevap yazılmaz.

### Kayıtlar ve sesler
- Yeni alanlar: `S.mes`, `S.haf`. Kelime ve kalıp kartları `S.kil` içinde `mes:` önekiyle durur. Eski kayıtlar değişmedi.
- 483 cümle ve kelime için ses kaydı var (yaklaşık 12 MB). Ses ilk çalındığında iner, sonra internetsiz de çalar.
- `dhl/` klasörü yalnız yönlendirme sayfası olduğundan içerik kaynağı olarak kullanılamadı.

### Çözülmeyenler
- Diyalog, kalıp, çağrışım ve hikâyeleri yapay zekâ yazdı; öğretmen ya da meslek uzmanı incelemedi. Ekranlarda yazıyor.
- Okunuşlar yaklaşık Türkçe yazımdır; ölçü ses kaydıdır.
- Konuşma tanıma yalnız kayıtlı cümleyle karşılaştırır, telaffuzu puanlamaz; tarayıcı desteği ve internet ister.
- Hikâye metinlerinde sesi olmayan yaklaşık 900 eski cümlede cihazın sesi kullanılır.

## Faz 6 raporu · v155

Teknik plan ve kurulum adımları: [`sunucu/ogretmen/README.md`](sunucu/ogretmen/README.md).

### Durum
- Sunucu ve uygulama ekranı yazıldı, **sunucu kurulmadı**. `OGR_SUNUCU` boş olduğundan bölüm uygulamada görünmez; "hazırlanıyor" yazısı da yoktur.
- Açılması için Cloudflare ve Anthropic Console hesabı, API anahtarı ve aylık bütçe kararı gerekir.

### Hazır olanlar
- On durum: tanışma, günlük sohbet, restoran, market, doktor, ev görüşmesi, paket teslimi, iş görüşmesi, resmî kurum, sık hatalara göre pratik.
- Her yanıtta bir soru, düzeltilmiş cümle, Türkçe neden ve ilgili gramer dersi. Yazarak ya da mikrofonla cevap; tanınan metin göndermeden önce düzeltilebilir.
- Sık hatalar pratiği konularını hata defterinden ve öğretmenin son 30 gündeki düzeltmelerinden alır.
- Güvenlik: anahtar yalnız sunucuda, kişiye özel erişim kodu, günlük mesaj sınırı, çağrıdan önce ayrılan aylık bütçe, girdi ve çıktı denetimi, onay metni.
- Yeni kayıt alanı `S.ogr` yalnız konu kimliği ve tarih tutar. Servis çalışanı sunucu yanıtlarını önbelleğe almaz.

### Sınananlar
- `tests/ogretmen.test.js`: erişim, sınırlar, bütçe, hata durumları, depoda anahtar bulunmaması.
- Tarayıcı, yerel Worker ve **taklit** model uç noktasıyla uçtan uca deneme.

### Çözülmeyenler
- Gerçek modelle hiç denenmedi: düzeltmelerin doğruluğu, seviyeye uygunluk, yanıt süresi ve gerçek maliyet bilinmiyor.
- Android uygulamasında mikrofon izni yoktur; orada cevap yazılır.
- Mikrofon yalnız taklit konuşma tanımayla denendi.

## Faz 7 raporu · v156

### Erişilebilirlik ve eski cihazlar
- Klavye ve ekran okuyucu: içeriğe geç bağlantısı, ekran değişince başlığa ve cevaptan sonra geri bildirime odak, pencerede odak tuzağı ve kapanınca geri dönüş, ekrana göre sayfa başlığı, etiketsiz kutulara etiket, başlık düzeyleri.
- Kontrast: açık temada yeşil, kırmızı ve kehribar koyulaştırıldı. Doğru/yanlış artık ✓/✗ ile de gösterilir (kırmızı–yeşil renk körlüğü benzetimiyle bakıldı).
- Eski Safari'de sınav bölümlerini tümüyle durduran düzenli ifadeler kaldırıldı; `color-mix` bilmeyen tarayıcı için yedek renkler eklendi.
- Yazı tipleri uygulamanın içine alındı: çevrimdışı çalışır, Google'a istek gitmez.

### Açılış
- Hikâye ve okuma metinleri yalnız açıldığında yüklenir; yüklenemezse "Yeniden dene" çıkar. Yavaş telefon benzetiminde (işlemci 6 kat yavaş, yaklaşık 4 Mbit/s) ilk ziyaret 3,5–3,7 saniyeden 3,1–3,2 saniyeye indi. Asıl süreyi büyük `index.html` alır; onu bölmek ayrı bir iştir.

### Dil denetimi (yapay zekâ okuması; uzman onayı değildir)
- Baştan sona okunan: 25 özgün hikâye, 60 okuma metni, mesleki kalıp ve diyaloglar, hafıza kartlarının örnek cümleleri. Örneklem: 70 soru ve 5 ders (seviye başına 14 + 1).
- Düzeltilen: yaklaşık 30 yer. Önemlileri: OK-A2-15'te anlamı ters çeviri (Ona → Bana âşık); OK-B1-04'te tarih yanlışı (Doğu Berlin Sovyetler Birliği'nin parçası değildi); OK-A2-02'de Wabe/hücre karışması; bağlamı olmayan üç soru (SB-03103–03105); "Afedersiniz" yazımı; B2 ve C1 hikâyelerinde bozuk Türkçe cümleler.
- Öğretmen listesi (`inceleme/`): eski 15 ders ve 100 soru aynı kaldı, eski işaretler korunur; 26 yeni kart eklendi (okuma metni, mesleki diyalog ve kalıp, hafıza kartı).

### Kayıtlar
- Kayıt biçimi ve kimlikler değişmedi. v152 ve v155'ten v156'ya geçiş, ilerleme kaydıyla sınandı.

### Çözülmeyenler
- Hiçbir öğretmen ya da dil uzmanı içeriği incelemedi. 3877 sorunun ve 144 dersin bu turda yalnız örneklemi okundu.
- Gerçek ekran okuyucu (TalkBack, VoiceOver) ve gerçek eski telefon kullanılmadı; axe-core ve tarayıcı benzetimiyle bakıldı.
- Bazı bilgi metinlerindeki sayılar kaynağın tarihinden kalmadır (örneğin OK-B1-08'de internet kullanan kişi sayısı).
- Konuşma öğretmeni (Faz 6) hâlâ kapalı; sunucu kurulmadı.

---

## Sınav bölümü, adım 1 · v158

- Sınav kartı ve "Hemen soru çöz" (`sinavev.js`), Bugün ekranında ve Sınav bölümünde.
- Düzeltilen eski hata: DTZ Lesen Teil 2 ilanlarında şıklar karışıyordu, açıklama ise a/b harfini söylüyordu. Sıra artık sabit (`sinav2.js`).
- Sıradaki: Goethe B1 Lesen ve Hören içeriği (adım 2), daha çok DTZ seti (adım 3).

### Çözülmeyenler
- Goethe B1 Lesen ve Hören içeriği yok. DTZ havuzu 50 okuma ve 40 dinleme sorusudur; çok çözen kişide sorular tekrar eder.
- Dinleme, cihazın seslendirmesiyle okunur; kayıtlı ses yok. Gerçek telefonda denenmedi.

---

## Sınav bölümü, adım 2 · v159

- Goethe B1 Lesen ve Hören: ikişer set, 120 özgün soru (`goetheveri.js`). Biçim ve puan Goethe-Institut belgelerinden.

### Çözülmeyenler
- Almanca metinleri öğretmen ya da uzman incelemedi.
- Dinleme cihazın seslendirmesiyle okunur. Tartışmada üç kişi iki ses ve perde farkıyla ayrılır; cihazda tek Almanca ses varsa ayırt etmek zorlaşır.
- Goethe B1 Sprechen modül denemesi yok. Gerçek telefonda denenmedi.

---

## Sınav bölümü, adım 3 · v160

- DTZ Hören ve Lesen: Set 3, 4 ve 5, 135 özgün soru (`dtzveri.js`). "Hemen soru çöz" DTZ havuzu 90'dan 210 soruya çıktı.
- Sıradaki: telc B2 ve Goethe B2 (adım 4).

### Çözülmeyenler
- Çözüldü: iki deneme sınavı v161'de, Set 1 ve 2 v162'de resmî biçime getirildi. Eski sonuçlar kayıtta durur.
- Almanca metinleri öğretmen ya da uzman incelemedi. Dinleme cihazın sesiyle. Gerçek telefonda denenmedi.

---

## Testleri çalıştırma

Şu altı test veri dosyalarını yerinde yeniden üretir; birbirleriyle ya da başka testlerle aynı anda çalıştırılmamalı: `b1deneme`, `gramer-ek`, `gramer-katalog`, `hikaye-pilot`, `okuma`, `soru-bankasi`.

```sh
for f in tests/*.test.js; do node "$f" > /tmp/t.log 2>&1 && tail -1 /tmp/t.log || { echo "HATA: $f"; tail -20 /tmp/t.log; }; done
```

## v163 — Daha çok B1 sorusu

- Soru bankasına 238 özgün B1 sorusu eklendi: 34 konunun her birine 7 soru. B1 toplamı 806'dan 1.044'e, banka 3.877'den 4.115'e çıktı.
- Eski soruların metni, kimliği ve ilerleme kaydı değişmedi. Konu içi zorluk dağılımı otomatik hesaplandığı için bazı eski B1 sorularının kolay/orta/zor etiketi değişti.
- Sorular yapay zekâ ile yazıldı; öğretmen ya da dil uzmanı incelemedi.

## v164 — Goethe B1 Set 3

- Goethe B1 Lesen ve Hören için üçüncü set: 30 + 30 özgün soru (`goetheveri.js`). Toplam 3 set, 180 soru; "Hemen soru çöz" Goethe havuzuna kendiliğinden girer.
- Denetim: kanıt cümlesi, uzunluk, denge ve tekrar testleri; LanguageTool ile yazım ve dil bilgisi; ayrıca her soru tek tek yeniden okundu.
- Sınav bölümündeki DTZ satırlarında kalan "2 set" yazısı "5 set" oldu (v160'tan beri 5 set var).
- Metinler yapay zekâ ile yazıldı; öğretmen ya da dil uzmanı incelemedi.

## v165 — A1 Tekrarı ve gramer düzeltme turu 2

- **A1 Tekrarı** (Gramer bölümünde): kullanıcının yüklediği "Almanca A1 Alıştırma Kitapçığı"ndan 51 konu, 1.020 soru (`a1tekrarveri.js`, `a1tekrar.js`). Kitapçıkta hazırlayan ve kullanım hakkı bilgisi yazmıyor; kullanım hakkının kendisinde olduğunu uygulama sahibi bildirdi (2026-12-31).
- Kitapçıktan farklar: 12 sorunun cümlesi değişti (22-A5 "im Bus einsteigen" → "in den Bus"; 23-B'deki 10 cümle "Ich brauche ein Kind" yerine "Ich sehe …"; 27-A10 "bei dem Fenster" → "von dem Haus"), 4 soruya ipucu eklendi (4-B5, 8-B5, 20-B4, 46-A2), 2 Türkçe karşılık açıldı (34-A7, 36-A3); 22, 23, 40 ve 43. konunun kural notu tamamlandı; birden çok doğru cevabı olan sorulara ek cevaplar eklendi.
- Gramer düzeltme turu 2: 12 tam ders ve 2 kısa ders. Rapor: `gramer-katalog/RAPOR_DUZELTME_2.md`.
- Öğretmen ya da dil uzmanı incelemesi yapılmadı.

## v166 — A2 gramer dersleri satır satır okundu

- Önceki turda okunmamış 26 A2 dersi baştan sona okundu; 23 ders düzeltildi (A2-06, A2-15 ve A2-18'de değişiklik gerekmedi; A2-11 ve A2-21 önceki turda okunmuştu).
- Kural ve açıklama: "dönüşlü fiiller her zaman haben" kuralı (Wir sind uns begegnet), saatle schon/erst, ein'in cinsiyeti göstermediği hâller, miss- vurgusu, euer → eurem, mir gegenüber, sondaki "bitte"; "warum du so spät bist" → "kommst".
- Belirsiz sorular: A2-04, 07, 08, 09, 17, 22, 25 ve 28'de yönerge, ipucu ya da seçenek netleştirildi.
- 30 soruya 48 ek doğru cevap eklendi.
- Soru ve kayıt kimlikleri değişmedi. Öğretmen ya da dil uzmanı incelemesi yapılmadı; dersler `draft` durumunda.

## v167 — B1 gramer dersleri satır satır okundu

- 34 B1 dersinin tamamı okundu; 29 ders düzeltildi (B1-13, 18, 19, 25 ve 31'de değişiklik gerekmedi).
- Almanca örnekler: B1-10 örnek metnindeki yanlış ilgi zamiri bağlantısı ("eine zweite Familie, denen …") ve doğal olmayan "Die Kollegen …, sind wenige"; B1-05 "das Meeting erreichen", B1-07, B1-15 örnek metinleri.
- Kural ve açıklama: ich/er biçimlerinde eksizlik yalnız güçlü fiillerde (B1-01), um … zu / damit özne kuralı (B1-14), "würde sein" yanlış değil, üslup notu (B1-16), seitdem zarf olarak da kullanılır (B1-23); Türkçe akrabalık adı (B1-04).
- Belirsiz sorular: 14 derste yönerge, ipucu ya da cümle netleştirildi; var olmayan "altı çizili" yönergeleri kaldırıldı (biri A1-06'da).
- 36 soruya 48 ek doğru cevap eklendi.
- Soru ve kayıt kimlikleri değişmedi. Öğretmen ya da dil uzmanı incelemesi yapılmadı; dersler `draft` durumunda.

## v168 — B2 gramer dersleri satır satır okundu

- 29 B2 dersinin tamamı okundu; 23 ders düzeltildi (B2-11, 14, 15, 16, 17 ve 23'te değişiklik gerekmedi).
- Almanca örnekler: B2-02 "Laut Polizei sei …" (çift işaretleme) → "Die Polizei teilte mit, der Fahrer sei …" ve örnek haberdeki Indikativ cümle; B2-10 "Ich habe die Haare schneiden lassen" → "mir die Haare"; B2-29 "Unsere Freundschaft ist lang" → "hält schon lange".
- Gramer hatası gibi gösterilen ama mümkün olan 6 biçim üslup ya da bağlam notuna çevrildi (B2-01, 04, 20, 22, 27); B2-12, 18 ve 27'de konuşma dilinde ya da vurguyla mümkün biçimlerin "Hatayı düzelt" yönergesi değişti.
- Türkçe: "Masa kurulmuş" → "Sofra kurulmuş", "ertesi gün", "birçok kişi çıkıp gitti".
- 15 sorunun yönergesi ya da ipucu netleştirildi; 28 soruda kabul edilen cevap sayısı toplam 46 arttı.
- Soru ve kayıt kimlikleri değişmedi. Öğretmen ya da dil uzmanı incelemesi yapılmadı; dersler `draft` durumunda.

## v169 — C1 gramer dersleri satır satır okundu

- 25 C1 dersinin tamamı okundu; 22 ders düzeltildi (C1-04, 11 ve 18'de değişiklik gerekmedi).
- Almanca: C1-06 "Sie bat, ich möge …" → "Sie bat mich, …"; C1-07 "könnten sich die Kosten lohnen" → "könnte sich der Aufwand lohnen"; C1-10 "Vielleicht könnte er auch …" → "Er könnte aber auch …"; C1-23 tek başına kullanılan "letzterer/ersterer" büyük yazıldı (Duden, D 72).
- Kurallar: C1-06'da kural örneği kendi açıklamasıyla çelişiyordu ("ob ich Zeit habe" → "hätte"); C1-08'de yardımcı fiilin yeri ve küme okuma sırası, C1-10'da dürfte notu düzeltildi.
- Gramer hatası gibi gösterilen ama mümkün, bölgesel ya da yalnız belirsiz/üsluba aykırı olan 14 biçim üslup ya da bağlam notuna çevrildi.
- 10 sorunun yönergesi, ipucu ya da kaynak cümlesi netleştirildi; 25 soruya 39 doğru cevap eklendi.
- Soru ve kayıt kimlikleri değişmedi. Öğretmen ya da dil uzmanı incelemesi yapılmadı; dersler `draft` durumunda.

## v170 — A2 Tekrarı, 1. parça

- **A2 Tekrarı** (Gramer bölümünde, A1 Tekrarı'nın altında): ilk 10 konu, 200 soru (`a2tekrarveri.js`). Geçmiş zaman (6 konu) ve Dativ, Akkusativ, edatlar (4 konu). Plan: 40 konu, 800 soru, 10'ar konuluk dört parça.
- Sorular bu uygulama için yapay zekâ yardımıyla yazıldı (uygulamada da yazıyor). Soru Bankası, A1 Tekrarı ve A1–A2 dersleriyle aynı olan cümleler değiştirildi.
- `a1tekrar.js` iki seti birden gösterir; A1 soruları ve kayıtları değişmedi, iki setin puanı, yanlışları ve karışık testi ayrıdır.
- Öğretmen ya da dil uzmanı incelemesi yapılmadı.

## v171 — A2 Tekrarı, 2. parça

- 10 konu ve 200 soru daha (toplam 20 konu, 400 soru): sıfatlar ve karşılaştırma (4 konu), dönüşlü fiiller, weil, dass, wenn, dolaylı sorular, deshalb/trotzdem/dann/sonst.
- Soru Bankası, A1 Tekrarı ve A1–A2 dersleriyle aynı olan tam cümleler değiştirildi; "alt → älter" gibi tek sözcüklük biçim soruları ortak kalabilir.
- Öğretmen ya da dil uzmanı incelemesi yapılmadı.

## v172 — A2 Tekrarı, 3. parça

- 10 konu ve 200 soru daha (toplam 30 konu, 600 soru): zaman ifadeleri, Akkusativ ve Dativ edatları, edatlı fiiller, zu + mastar, kibar rica, welcher/dieser, jemand/niemand/etwas/nichts; günlük hayat: doktor ve eczane, ev arama ve komşular.
- Günlük hayat konularının tek bir gramer dersi olmadığı için ders bağlantısı yok.
- Öğretmen ya da dil uzmanı incelemesi yapılmadı.

## v173 — A2 Tekrarı, 4. ve son parça

- Son 10 konu ve 200 soru (toplam 40 konu, 800 soru): iş ve başvuru, resmî daire, alışveriş ve şikâyet, seyahat, randevu ve telefon, okul ve çocuk; als/wenn, sık yapılan hatalar, kısa mesaj okuma, genel tekrar.
- "Yeni konular hazırlanıyor" notu kaldırıldı; set tamamlandı.
- Öğretmen ya da dil uzmanı incelemesi yapılmadı.

## v174 — Cümle dönüştürme yönergeleri

- Kullanıcı bildirimi: "Cümlenin tamamını yaz" hangi dilde yazılacağını söylemiyordu. Artık çeviri istenmediği ve cevabın Almanca olduğu yazıyor; cevaptan önce kısa bir örnek var.
- A1 artikel sorularında "belirli/belirsiz artikel" yerine der/die/das ve ein/eine yazıyor. Soruların kendisi, cevaplar ve kimlikler değişmedi.

## v175 — B1 Tekrarı, 1. parça

- Gramer bölümüne B1 Tekrarı menüsü: 10 konu, 200 soru (plan: 40 konu, 800 soru). Konular: Präteritum, Plusquamperfekt, zaman bağlaçları, neden/sonuç, obwohl/trotzdem, ilgi cümleleri, um … zu/damit, ohne/statt … zu.
- `a1tekrar.js` artık üç set taşır; konu numaraları 1–51, 201–240, 301–. A1 ve A2 kayıtları değişmedi.
- Öğretmen ya da dil uzmanı incelemesi yapılmadı.

## v176 — B1 Tekrarı, 2. parça

- 10 konu ve 200 soru daha (toplam 20 konu, 400 soru): Konjunktiv II, gerçek dışı koşul, Passiv (2 konu), Genitiv, sıfat çekimi, n-Deklination, edatlı fiiller, darauf/worauf, Futur I.
- Öğretmen ya da dil uzmanı incelemesi yapılmadı.

## v177 — B1 Tekrarı, 3. parça

- 10 konu ve 200 soru daha (toplam 30 konu, 600 soru): ikili bağlaçlar, je … desto, was/wo ilgi cümlesi, lassen, kelime sırası, olumsuzluk, mich/mir, kelime yapımı; iş hayatı ve başvuru, sağlık ve sigorta.
- lassen ve günlük hayat konularının ayrı gramer dersi olmadığı için ders bağlantısı yok.
- Öğretmen ya da dil uzmanı incelemesi yapılmadı.

## v178 — B1 Tekrarı, 4. ve son parça

- Son 10 konu ve 200 soru (toplam 40 konu, 800 soru): ev ve kira, eğitim, medya, çevre ve trafik, resmî yazışma; görüş bildirme, mektup kalıpları, sık hatalar, kısa metin okuma, genel tekrar.
- "Yeni konular hazırlanıyor" notu kaldırıldı. Resmî sınav sorusu değildir; öğretmen ya da dil uzmanı incelemesi yapılmadı.

## v179 — Goethe B1 Sprechen modül denemesi

- 3 özgün set (`goethesprechveri.js`), ekranlar `goethesprech.js`: hazırlık 15 dk, Teil 1–3, resmî formdaki 10 ölçütle kendi puanlaması, örnek cevaplar, geçmiş.
- Biçim ve puanlar: Goethe-Institut B1 Modellsatz, Übungssatz (Sprechen – Bewertung, Bewertungskriterien) ve Durchführungsbestimmungen (1.9.2025).

### Çözülmeyenler
- Partner gerçek değildir: cümleleri hazırdır, söyleneni anlamaz. Konuşma otomatik puanlanmaz.
- Almanca metinleri öğretmen incelemedi. Gerçek telefonda denenmedi.

## v180 — APK'da mikrofon izni

- Android uygulamasında mikrofon izni hiç yoktu; kayıt düğmeleri (DTZ, B1 ve Goethe B1 konuşma, rehber) "izin verilmedi" diyordu. İzin ve WebView köprüsü eklendi; yalnız uygulamanın kendi sayfasına, yalnız ses için, ilk kayıtta sorularak.
- Gerçek telefonda denenmedi. Ses tanıma (söyleneni yazıya çevirme) APK'da çalışmaz.
