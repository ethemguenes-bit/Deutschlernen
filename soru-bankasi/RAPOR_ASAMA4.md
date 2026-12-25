# Aşama 4 raporu · Soru bankasının genişletilmesi

Hedef: her müfredat konusunda en az 30 soru. Sayıya banka soruları ve tam gramer derslerinin alıştırmaları birlikte giriyor. 158 konu × 30 = 4740.

İş seviye partileri hâlinde yapılıyor. Her parti ayrı PR olarak gelir ve bir sonraki parti onay bekler.

| Parti | Durum | Yeni soru | Kalan (başlangıç → şimdi) |
|---|---|---|---|
| A1 | **tamam (v99)** | 164 | 164 → 0 |
| A2 | **tamam (v100)** | 162 | 162 → 0 |
| B1 | **tamam (v101)** | 155 | 154 → 0 |
| B2 | **tamam** (1. parça v102, 2. parça v103) | 305 + 322 | 627 → 0 |
| C1 | **tamam (v104 + v105)** | 313 + 378 | 691 → 378 → 0 |
| C2 | **tamam (v107)** | 406 | 406 → 0 |

Toplamda hedefe kalan: 2204 → 2040 (A1) → 1878 (A2) → 1724 (B1) → 1419 (B2 1. parça) → 1097 (B2 2. parça) → 784 (C1 1. parça) → 406 (C1 2. parça) → **0** (C2). Hedef (158 konu × 30 = 4740) karşılandı.

## A1 partisi (v99)

- **Konular:** 22 A1 konusu 30 soruya tamamlandı. Kalan 6 konu (A1-03, A1-04, A1-08, A1-19, A1-20, A1-23) zaten 30'un üstündeydi.
- **En çok soru eklenenler:**
  - A1-11 Nominativ: 17
  - A1-28 Perfekt girişi: 17
  - A1-09 belirsiz artikel ve artikelsiz kullanım: 16
  - A1-13 Akkusativ şahıs zamirleri: 16
  - A1-21 Satzklammer: 16
  - A1-18 yüklem ve zarf görevinde sıfat: 15
- **Tipler:**
  - 100 çoktan seçmeli
  - 41 boşluk doldurma (yazarak)
  - 23 cümle kurma
- **Her soruda:** seviye, müfredat konusu, (varsa) alt konu, zorluk ve Türkçe açıklama var. Kuralı açıklama satırı veriyor; yanlış şıkların neden yanlış olduğu sorunun tipine göre açıklamada geçiyor.
- **Tekrar kontrolü:** Bankada birebir var olan 7 soru derleyici tarafından yakalandı ve farklı sorularla değiştirildi.
- **Doğrulama:**
  - Her soru uygulamada doğru cevapla çözüldü ve hepsi doğru sayıldı.
  - Yazılı cevapların hepsi kabul ediliyor.
  - Çoktan seçmelilerde doğru şık seçenekler arasında ve şıklar tekil.
  - Cümle kurma soruları tek bir doğru dizilime sahip ya da alternatif dizilim kabul ediliyor.
- **Kaynak dosya:** `soru-bankasi/yeni/A1-parti1.txt` (okunur metin). `tools/soru_bankasi_ekle.js` bu dosyayı bankaya ekler; aynı dosya iki kez eklenemez.

## A2 partisi (v100)

- **Konular:** 22 A2 konusu 30 soruya tamamlandı. Kalan 6 konu (A2-01, 02, 11, 12, 15, 26) zaten 30'un üstündeydi.
- **En çok soru eklenenler:**
  - A2-14 edatlı fiiller: 17
  - A2-27 orta alanda sözcük sırası: 17
  - A2-28 zu'lu mastar: 17
  - A2-07 Dativ artikel ve çoğul: 16
  - A2-23 wenn yan cümlesi: 14
  - A2-16 belirsiz artikelden sonra sıfat çekimi: 13
- **Tipler:** 99 çoktan seçmeli, 38 boşluk doldurma, 25 cümle kurma
- **Tekrar kontrolü:** Bankada birebir var olan 8 soru yakalandı ve değiştirildi.
- **Doğrulama:** 162 sorunun hepsi uygulamada doğru cevapla çözüldü ve doğru sayıldı.
- **Kaynak dosya:** `soru-bankasi/yeni/A2-parti1.txt`.

## B1 partisi (v101)

- **Konular:** 22 B1 konusu 30 soruya tamamlandı. Geri kalan 12 konu zaten 30'un üstündeydi.
- **En çok soru eklenenler:**
  - B1-31 olumsuzluğun yeri ve vurgu: 18
  - B1-34 karmaşık cümlelerde noktalama: 17
  - B1-10 Dativ'de ilgi cümlesi: 16
  - B1-09 Akkusativ'de ilgi cümlesi: 14
  - B1-22 bevor/nachdem: 12
  - B1-23 während, seitdem, bis, sobald: 10
  - B1-25 obwohl: 10
- **Tipler:** 104 çoktan seçmeli, 32 boşluk doldurma, 19 cümle kurma.
- **Noktalama soruları:** Yalnız çoktan seçmeli (yazarak cevapta virgül kontrolü yapılmıyor).
- **Tekrar kontrolü:** Bankada birebir var olan 3 soru yakalandı ve değiştirildi.
- **Doğrulama:** 155 sorunun hepsi uygulamada doğru cevapla çözüldü ve doğru sayıldı.
- **Kaynak dosya:** `soru-bankasi/yeni/B1-parti1.txt`.

## B2 partisi, 1. parça (v102)

- **Kapsam:** B2-01 – B2-14, toplam 14 konu; hepsi 30 soruya tamamlandı.
- **Konular:**
  - Futur II
  - Konjunktiv I ve dolaylı anlatım
  - Konjunktiv II geçmiş
  - als ob
  - Vorgangspassiv'in bütün zamanları
  - Zustandspassiv
  - Passiversatz
  - modal fiillerin öznel anlamı
  - Ersatzinfinitiv (ana cümle ve yan cümle)
  - Nominalisierung / Verbalisierung
  - Partizip I sıfat
- **En çok soru eklenenler:**
  - B2-06 Passiv zamanları: 30
  - B2-13 Verbalisierung: 30
  - B2-14 Partizip I: 29
  - B2-03 dolaylı anlatımda zaman: 27
  - B2-05 als ob: 25
- **Tipler:** 179 çoktan seçmeli, 80 boşluk doldurma, 46 cümle kurma.
- **Biçim varyantları:** Güney Almanca/Avusturya'da kabul gören "arbeiten hat müssen" sırası yanlış seçenek olarak kullanılmadı. Yanlış seçenekler açıkça hatalı biçimlerden seçildi.
- **Tekrar kontrolü:** Bankada birebir var olan 1 soru yakalandı ve değiştirildi.
- **Doğrulama:** 305 sorunun hepsi uygulamada doğru cevapla çözüldü ve doğru sayıldı.
- **Kaynak dosya:** `soru-bankasi/yeni/B2-parti1.txt`.
- **Kalan 2. parça:** B2-15 – B2-29, 322 soru.

## B2 partisi, 2. parça (v103)

- **Kapsam:** B2-15 – B2-29, toplam 15 konu. Böylece B2'nin 29 konusunun hepsi en az 30 soruya ulaştı.
- **Konular:**
  - Partizip II sıfat ve genişletilmiş sıfat öbekleri
  - Genitiv ilgi cümlesi (dessen/deren)
  - was/wo/wer ile ilgi cümlesi
  - indem / ohne … zu / statt … zu
  - so …, dass / zu …, um … zu
  - falls / sofern / vorausgesetzt
  - auch wenn / selbst wenn / zwar … aber
  - je … desto
  - Funktionsverbgefüge
  - edat ↔ bağlaç dönüşümleri
  - zaman sistemi
  - orta alan / Nachfeld sözcük sırası
  - metin bağlaçları
  - kelime türetme
- **Tipler:** 217 çoktan seçmeli, 65 boşluk doldurma, 40 cümle kurma.
- **Tekrar kontrolü:** Bankada birebir var olan 8 soru yakalandı ve değiştirildi.
- **Doğrulama:** 322 sorunun hepsi uygulamada doğru cevapla çözüldü ve doğru sayıldı.
- **Kaynak dosya:** `soru-bankasi/yeni/B2-parti2.txt`.

## C1 partisi, 1. parça (v104)

- **Kapsam:** C1-01 – C1-12, toplam 12 konu; hepsi 30 soruya tamamlandı.
- **Konular:**
  - nominal ↔ fiilli üslup
  - karmaşık isim öbekleri (isimlerin sabit edatları dahil)
  - Partizip öbekleri
  - Gerundiv
  - modal anlamlı mastar yapıları (sein/haben + zu, scheinen, brauchen, pflegen, drohen)
  - karmaşık dolaylı anlatım
  - Konjunktiv II'nin kibarlık/yumuşatma işlevleri
  - karmaşık fiil öbekleri (Passiv + modal + geçmiş)
  - öznesiz Passiv
  - öznel modallık (angeblich, anscheinend/scheinbar …)
  - modal parçacıklar
  - odak parçacıkları ve etki alanları
- **Tipler:** 208 çoktan seçmeli, 70 boşluk doldurma, 35 cümle kurma.
- **Kurgu:** Belirsiz ya da birden çok doğru cevabı olabilecek seçeneklerden kaçınıldı. Örneğin dolaylı anlatımda Konjunktiv II'nin yedek olarak kabul edildiği yerlerde o biçim yanlış seçenek yapılmadı.
- **Doğrulama:** 313 sorunun hepsi uygulamada doğru cevapla çözüldü ve doğru sayıldı.
- **Tekrar kontrolü:** Bankada birebir tekrar yok.
- **Kaynak dosya:** `soru-bankasi/yeni/C1-parti1.txt`.
- **Kalan 2. parça:** C1-13 – C1-25, 378 soru.

## C1 partisi, 2. parça (v105)

- **Kapsam:** C1-13 – C1-25, toplam 13 konu; hepsi 30 soruya tamamlandı.
- **Konular:**
  - Funktionsverbgefüge (etken/edilgen anlamlı kalıplar)
  - karmaşık bağlaçlar (sowohl … als auch, weder … noch, zumal, wohingegen, insofern als …)
  - kısıtlama ve istisna (außer, bis auf, abgesehen von, es sei denn …)
  - devam ettiren ilgi cümleleri (was, wo(r)- + edat, weshalb)
  - bağlaçsız yan cümleler (fiil başta koşul, dass'sız yan cümle)
  - isim açıklayan yan cümleler ve Apposition
  - konumsal alanlar (Vorfeld, cümle parantezi, Mittelfeld, Nachfeld)
  - bilgi yapısı (Thema–Rhema)
  - sola/sağa taşıma (Links-/Rechtsversetzung)
  - eksiltme ve eşgüdüm
  - metin bağdaşıklığı ve gönderme
  - resmî yazı dili (alt konu „brief“)
  - gramer kaynaklı belirsizlik
- **Tipler:** 274 çoktan seçmeli, 67 boşluk doldurma, 37 cümle kurma.
- **Kurgu:** Belirsizlik konusunda (C1-25) doğru cevap, belirsizliğin kendisini ya da onu gideren biçimi gösterir. Yanlış seçenekler tek anlamlı ve açıkça hatalı tutuldu. Konuşma dilinde geçerli olan biçimler (ör. Ausklammerung, Linksversetzung) yalnızca adlandırma sorularında kullanıldı; "yanlış" diye işaretlenmedi.
- **Doğrulama:** 378 sorunun hepsi uygulamada doğru cevapla çözüldü ve doğru sayıldı.
- **Tekrar kontrolü:** Bankada birebir tekrar yok.
- **Kaynak dosya:** `soru-bankasi/yeni/C1-parti2.txt`.
- **Kalan:** yalnız C2, 406 soru.

## C2 partisi (v107)

- **Kapsam:** C2-01 – C2-14, toplam 14 konu. Hepsi 30 soruya tamamlandı; C2-10'da ders alıştırmaları sayıldığı için 16 soru eklendi.
- **Konular:**
  - zaman ve görünüş seçimi
  - bilgi kaynağı ve mesafe (soll/will, Konj. I, laut, angeblich)
  - valans ve yapı dönüşümleri
  - anlamsal roller ve bakış açısı
  - niteleme yoğunluğu ve okunabilirlik
  - yan ve ana cümle ağları (Korrelat)
  - bağlayıcıların ince farkları
  - odak ve örtük anlam
  - bölgesel ve üslupsal varyasyon
  - metin türüne uygun yeniden yazım
  - metin tutarlılığı ve gönderim
  - hata teşhisi ve redaksiyon
  - bütünleşik üretim
  - öz düzeltme ve gerekçeli seçim
- **Tipler:** 270 çoktan seçmeli, 95 boşluk doldurma, 41 cümle kurma.
- **Kurgu:**
  - Bölgesel standart biçimler (ör. güneyde „ich bin gesessen“, Avusturya'da „Jänner“) ve konuşma dili biçimleri (wegen dem, weil + V2) hata diye işaretlenmedi; soru, bağlam ve register farkını soruyor.
  - Redaksiyon sorularında üslup tercihi mutlak kural olarak sunulmadı.
  - Bazı sorular bir yorum ya da değerlendirme istiyor (ör. örtük anlam). Doğru seçenek, Almanca dilbilgisi kaynaklarında yaygın kabul gören okumadır; bağlama göre başka okumalar da mümkün olabilir.
- **Doğrulama:** 406 sorunun hepsi uygulamada doğru cevapla çözüldü ve doğru sayıldı.
- **Tekrar kontrolü:** Bankada birebir tekrar yok.
- **Kaynak dosyalar:** `soru-bankasi/yeni/C2-parti1.txt`, `C2-parti2.txt`.

## C2-10 tamamlama (v108)

- C2 gramer dersleri iptal edildi ve C2-10 pilot dersi kaldırıldı. Bu yüzden o dersin 14 alıştırması artık C2-10'un sayısına girmiyor.
- C2-10'un yeniden 30'a ulaşması için 14 soru eklendi (SB-03708 – SB-03721): 7 çoktan seçmeli, 5 boşluk doldurma, 2 cümle kurma.
- Kaynak dosya: `soru-bankasi/yeni/C2-parti3.txt`.
- Hedefe kalan yine 0.

## Uygulamadaki değişiklikler

- **Karışık testler alt konusu olmayan soruları da içeriyor.** Seviye testinde ve "bütün seviyeler" testinde artık o seviyenin bütün banka soruları var.
- **Soru bankası ekranında yeni "Diğer müfredat konuları" bölümü.** O seviyede hiçbir alt konunun kapsamadığı müfredat konuları burada listeleniyor (A1: Nominativ, yüklemde sıfat, bağlaçlar, Perfekt).

## Doğruluk notu

Sorular Satzheft'in kendi içeriği. Kurallar GER (Avrupa Ortak Başvuru Metni) A1 düzeyi ve yaygın A1 ders programlarındaki gramer kapsamına göre hazırlandı; resmî bir soru havuzu değil.

İnsan (öğretmen) incelemesi yapılmadı. Kullanıcılar her sorunun altındaki "Hata bildir" ile sorun bildirebilir.
