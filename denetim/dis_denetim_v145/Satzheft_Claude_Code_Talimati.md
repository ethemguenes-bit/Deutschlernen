# Claude Code talimatı — Satzheft gramer düzeltmeleri

Satzheft Almanca öğrenme uygulamasının A1–C1 gramer içeriğini kaynak kod düzeyinde denetle ve düzelt. İki eşlik eden dosya, canlı v145 sürümünün 26.12.2026 tarihli denetiminden hazırlanmıştır:

- `Satzheft_Gramer_Bulgular_v145.json`: 119 yapılandırılmış bulgu; ders kimliği, öncelik, görülen metin, sorun, önerilen düzeltme ve kaynaklar.
- `Satzheft_Gramer_Denetim_v145.md`: ayrıntılı insan-okunabilir açıklama ve ders kapsamı indeksi.

Her iki dosyayı proje içinde erişilebilir bir denetim klasörüne yerleştir ve önce baştan sona oku. Kullanıcının amacı, öğretim içeriğini güvenilir hâle getirmektir. Arayüzü baştan tasarlama, özellik kaldırma veya unrelated kod değişiklikleri yapma.

## 1. Kaynak kodu ve güvenli değişiklik alanını belirle

1. Depodaki AGENTS.md, CLAUDE.md, README ve veri şeması belgelerini oku. Git çalışma durumunu kontrol et. Kullanıcının mevcut değişikliklerine dokunma. Gerekirse güvenli bir yerel çalışma dalı kullan.
2. Uygulamanın gerçekten yüklediği gramer veri kaynaklarını, oluşturma/derleme zincirini ve ders kimliği alanını belirle. Üretim JS paketi, APK, dışa aktarılmış denetim JSON'u veya cache gerçek kaynak değilse bunları elle düzeltme. Kaynağın kendisini değiştir ve çıktıları normal proje komutlarıyla yeniden oluştur.
3. Mevcut sürümde A1-01–A1-28, A2-01–A2-28, B1-01–B1-34, B2-01–B2-29 ve C1-01–C1-25 derslerini gerçek ID'leriyle eşleştir. Denetim JSON'unun şeması uygulama şeması değildir. Gerçek dosya ve alan adlarını tespit ederek eşleme yap. Bir dersin görünür etiketi değişmişse doğru dersi içerik ve sabit ID üzerinden bul. Yeni eklenen dersleri eski 144 dersin yerine sayma.
4. Başlamadan önce ders sayısını, veri dosyalarını, JSON/TS doğrulama durumunu ve mevcut test/build sonucunu kaydet. Çalışan özellikleri kırma. Veritabanında veya tarayıcı saklama alanında ilerleme, favori, tamamlanan ders, SRS kart, soru kimlikleri gibi bilgilerin dayandığı kimlik ve veri tiplerini koru.
5. Uygulamanın v145'ten sonraki değişikliklerini eski raporla geri alma. Her G-* satırını gerçek güncel içerikle karşılaştır. Bulgu önceden düzeltildiyse dokunma ve `already_fixed` olarak işaretle. Ders kaldırılmış veya değişmişse nedenini kaydet; otomatik yanlış eşleştirme yapma. Yerel düzenleme ve test yap; kullanıcının açık isteği yoksa uzak depoya push etme, GitHub Pages'e yayımlama veya APK dağıtma.

## 2. Bulguları uygula

JSON içindeki `findings` dizisini P0 → P1 → P2 önceliğiyle işle. P0 açık öğretim hataları, P1 eksik koşullar/yanıltıcı genellemeler, P2 pedagojik önerilerdir. Bunlar hata sayısı değil bulgu satırlarıdır: 20 P0, 68 P1, 31 P2. Bazı maddeler birden fazla dersi etkiler.

- Her bulgunun `lesson_ids`, `area`, `observed_excerpt_or_summary`, `issue`, `proposed_correction`, `source_ids` alanlarını birlikte oku. Aynı sorunun geçtiği tüm dersleri ve ilgili soru/örnek alanlarını kontrol et.
- Mevcut METİN ile öneriyi karşılaştırıp dilbilgisi doğruluğunu bağımsız olarak doğrula. Kaynakları doğrudan aç, öneriye gerçekten destek verip vermediklerini kontrol et. Öncelikle Rat für deutsche Rechtschreibung, Leibniz-Institut für Deutsche Sprache (grammis), Duden; düzey hedefi için Goethe-Institut/GER belgeleri. Kaynakta olmayan iddiayı kaynaklı diye işaretleme. Kaynak bağlantısı bulunmayan veya yalnız destekleyici kaynak verilen maddeyi bağımsız incele. Çözülemeyen konuyu `needs_review` yap ve gerekçesiyle insan öğretmen kontrolüne bırak.
- Düzeltmeyi uygulamanın gerçek veri yapısına ve ilgili A1–C1 seviyesine uygula. A1 temel kuralı kısa, istisna notunu ayrı tut; ileri düzey derslerde nüans/kullanım bağlamı göster. Resmî yazım, günlük kullanım, bölgesel varyant, stil tercihi ve kesin gramer hatasını farklı etiketle. Geçerli cümleyi sırf başka bir cümle daha doğal diye yanlış gösterme.
- Kural değiştiğinde öğrenme hedefi, kural anlatımı, tablo, örnek cümle, Türkçe çevirisi, karşılaştırma, hafıza notu, hata örneği ve açıklamasını birlikte kontrol et. Aynı konunun cep kılavuzu, fiil, hikâye, sınav açıklaması, kart, ses metni ve soru verisindeki kopyaları varsa tutarlı düzelt. Her yinelenen metni gereksiz yere yeniden yazma.
- Önerilen Almanca örnekleri olduğu gibi kopyalamadan önce doğru anlamı taşıdığını, doğal olduğunu, düzeye uygun olduğunu ve Türkçe çevirisinin zaman/kip/olumsuzluğu koruduğunu doğrula. Uygulamadaki daha iyi doğru örneği koru. Yeni örneğe sahte kaynak atfetme.
- Tüm kaynak/lisans, yazar, OER atıf alanlarını koru; yeni eklenen metinleri özgün yaz. Başka ders kitaplarından korunan örnek setlerini toplu kopyalama. Yapay zekâ denetimini insan uzman tarafından onaylanmış gibi gösterme. GER/CEFR'nin beceri düzeyleri tanımladığını unutma; konu başlıklarının tek zorunlu düzey sırasına sahip olduğunu iddia etme.

## 3. Zorunlu regresyon kontrolleri

Aşağıdaki testleri gramer verisinde ve varsa otomatik test sisteminde örnekle. Bunlar tam bulgu listesinin yerine geçmez.

| Ders(ler) | Beklenen kontrol |
|---|---|
| A2-28, B1-34 ve diğer mastar dersleri | 2024 Amtliches Regelwerk §73'ü esas al: genişletilmiş zu mastar yan cümlelerini virgülle ayır; yalın mastarın virgül seçeneğini ve çok parçalı yüklemin virgülsüz oluşunu ayrı açıkla. Örnek: Ich versuche, jeden Tag Deutsch zu lernen. / Ich versuche(,) abzunehmen. / Er scheint zu schlafen. um/ohne/statt/anstatt + zu yapıları ve Bezugswort/demonstratif işaretleyiciler için güncel §73'ü kontrol et. Artikel/isim bağlı yalın-uzatılmış ayrımını kaynak üzerinden incele. Bütün zu yapılarını ek istisnasız aynı kurala bağlama. |
| A1/A2, Wechselpräpositionen | Wo?/Wohin? öğretim ipucunun anlamını açıkla: Ich laufe im Park vs. Ich laufe in den Park. Salt hareket fiili = Akkusativ yanlış genellemesini kaldır. |
| A1 ve B1/ileri söz dizimi | Vorfeld'deki tek bileşen ile tek sözcük ayrımını koru. Morgen früh fahre ich zur Arbeit. Yan cümlede her koşulda son sözcük mutlaka çekimli fiil iddiasını Ersatzinfinitiv örnekleriyle düzelt. |
| B1-14 | Ich helfe dir, damit du nicht allein arbeiten musst. Geçerli olmalı. damit + müssen mutlak yasak değil. um … zu özne kontrolünü bağlamsal örnek ve farklı özne için damit ile açıkla. |
| B1-02, B1-22, B2-13, B2-26 | nachdem ve sobald anlam ilişkilerini zaman biçimlerinin mekanik eşleştirilmesinden ayır. Öncelik/sonralık ile zaman biçimi seçimini örneklendir, geçerli diğer kullanımları mutlak yanlış sayma. |
| B2-09 | Epistemik modal fiillerde %90, %75, %50 gibi sabit değerler kaldırılmalı; bağlama bağlı güven derecesi ve öznel kullanım açıklanmalı. |
| B2-18 | was/das kullanımındaki gerçek varyantları, tercih edilen standart biçimi ve zorunlu durumları güvenilir kaynağa göre ayır. Geçerli varyantı hatalı seçenek yapma. |
| B2-12, C1-02 | Fiil–isim edat yönetimi her zaman eşleşmez. sich für etwas interessieren / Interesse an etwas haben. Sözlükte ayrıca mümkün olan varyantı kontrol et. |
| C1-10 | Modal fiilin epistemik kullanımlarını sadece Präsens'e indirgeme. Er musste angekommen sein gibi yapıların bağlamını doğrula. |
| C1-22 | Ortak özne eksiltisini sadece ilk kelime özne olmasına bağlama. Gestern kam sie nach Hause und kochte. Ortak nesnenin iki fiilin hâl yönetimini koruması gerektiğini ayır. |
| C1-25 | Nicht alle Studenten haben bestanden = en az bir öğrenci geçemedi; bazılarının geçtiğini zorunlu olarak garanti etmez. Kein Student hat bestanden ve Einige haben bestanden, aber nicht alle. ifadeleri ayrılmalı. |

## 4. Bulguların ötesinde tamamlanacak denetim

Canlı denetim 144 kural/hafıza anlatımına ulaşmıştır; ancak her örnek, alıştırma, cevap anahtarı, sesli içerik ve soru bankası öğesi tek tek incelenmemiştir. 119 satırı işlemek tek başına bütün gramerin doğrulandığını göstermez.

- A1–C1 tüm derslerde gramer kuralı, örnek ve hedefin çelişmediğini yeniden tara. Bulgu kaydı bulunmayan dersleri otomatik geçmiş sayma. Yeni saptanan sorunlara N-001 gibi yeni denetim ID'leri ver.
- Çoktan seçmeli, boşluk doldurma, doğru/yanlış, kelime sıralama ve serbest cümle sorularında yalnız yanlışları yanlış say. Birden fazla geçerli seçenek varsa tümünü kabul et veya soru bağlamını tek cevaplı olacak biçimde netleştir. Aynı sorunun kuralına ters cevap/feedback kalmasın.
- Kısa çizgi, virgül, büyük harf, umlaut, ß, resmî hitap, ek sırası, fiil/edat hâl yönetimi, cümle sırası ve Türkçe karşılıkları kontrol et. Yazım normuna aykırı yazımı kabul edilebilir konuşma dilinden ayır.
- Kaynak doğrulama alanında kırık, eski, kapsam dışı veya alakası olmayan kaynakları işaretle ve düzelt. Kaynak doğrulanmış değilse açık durumunu koru. Görsel/işitsel içeriğin mevcut referanslarını koparma; metin değişince ses yeniden üretilmesi gerekiyorsa belgeleyerek ilgili kartı güncelle.
- Gramer anlatımlarının tamamında gereksiz tekrar veya çelişkili kural olmadığından emin ol; konu geçişleri ve önkoşulları kontrol et. Başka bölümlerdeki doğru bilgiyi eski denetim maddesiyle değiştirme.
- Kullanıcı ek soru sayısı ya da yeni hikâye istemediği için bu aşamada kapsam dışı içerik üretme. Gerekli ek örneği sadece pedagojik eksiği gidermek için ekle.

## 5. Teknik doğrulama

1. JSON/TS ve mevcut şema doğrulamasını, lint, typecheck, unit test ve proje build komutlarını çalıştır. Gerçek komutları package.json/README'den belirle; olmayan script veya test sonucunu uydurma.
2. Ders, soru, kart ID'lerinde çakışma ve beklenmeyen silinme olmadığını kontrol et. Metin, cevap, örnek ve ilgili kaynak alanlarının boş/undefined kalmadığını test et. Başlangıç ve son ders sayılarını karşılaştır; önceki 144 kimliğin her birinin durumunu açıkla. Yeni ders sayısı 144'ten fazla ise gerekçesiz silme yapma.
3. Uygulama içinde A1–C1 düzeylerinden en az bir ders ve yukarıdaki regresyon tablosundaki değişiklikleri tarayıcı/uygulama üzerinde denetle. Açıklamalar, tablolar, örnekler, soru geri bildirimi, navigasyon, ders ilerlemesi, Türkçe karakter ve Almanca özel karakterler görünür ve doğru olmalı.
4. Denetim dışa aktarım kodu varsa gerçek son kaynaklardan yeniden üret. Daha önce dışa aktarım /denetim/ bağlantısı 404 dönüyordu; yerelde dosyanın ve sayfanın doğru üretildiğini, bağımlı bağlantıların hedeflerini kontrol et. Yayımlamadan önce canlı linkin çalışacağını garanti etme.
5. Git diff'i inceleyerek yalnız ilgili değişiklikleri bırak. İmkân varsa yerel ve geri alınabilir commit oluştur; kullanıcıya commit/dosya adlarını bildir. Test başarısızsa nedeni açıkla, gizleme; yapılmamış testi geçmiş gösterme.

## 6. Teslimat

Proje içinde gerçek uygulama dosyalarındaki düzeltmeler yanında şu çıktıları üret:

- `denetim/Claude_Gramer_Duzeltme_Raporu.md`: hangi alan/ders ve hangi kaynak dosyasının değiştiği, önce/sonra kısa metin ve gerekçe, öncelik bazında sayılar, test komutları/çıktıları, açık kalan sorunlar, kaynak ve lisans durumu.
- `denetim/Claude_Gramer_Bulgu_Durumu.json`: G-001–G-119'un hepsi için bir kayıt (gerektiğinde ders bazında alt kayıt). Alanlar: id, lesson_ids, status (`fixed`, `already_fixed`, `needs_review`, `not_applicable`), files, before, after, source_urls, validation, reason. Kısmen çözülmüş çok dersli bulguyu bütünüyle fixed sayma. Yeni bulguları N-* ile ayrı kaydet.
- Güncel gerçek kaynak dosyalarına dayanan A1–C1 denetim çıktısı ve gerekiyorsa kırık linkleri düzeltme notu. Üretimden önce gerçek insan öğretmen incelemesi gerektiren maddeleri ayrı listele.

Bitirmeden önce bu kabul ölçütlerini kontrol et:
- 119 eski bulgu ID'sinin durumu belirli.
- 144 eski ders kimliği kayıp değil veya kayıp durumu gerekçeli.
- Her P0 çözüldü ya da kaynak/uzman doğrulaması beklediği açıkça belirtildi.
- Her değişen kuralın örnek, çeviri ve soru yanıtları çelişmiyor.
- Test ve build sonuçları gerçek komut çıktısına dayanıyor.
- İçerik güncellemesi veri şeması, ilerleme, navigasyon, erişilebilirlik ve lisans atıflarını bozmadı.
- Açık izin olmadan push, deployment veya APK dağıtımı yapılmadı.

Kullanıcıya sonunda kısa Türkçe rapor ver: düzeltme sayıları, tamamlanmamış kontroller, ilgili dosyalar, gerçek test sonuçları ve varsa insan uzman incelemesi gerektiren konular. "Tüm gramer %100 doğru" gibi doğrulanamaz bir iddia kullanma.
