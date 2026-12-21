# Tasarım Talimatları

Her tasarım için: **Claude**, **Video (kurgu)**, **Görsel**, **Negatif**, **Paylaşım** (Instagram/TikTok/YouTube + X), **Müzik/Ses** ve **Diğer**.

Her zaman: ilk karede hook · hızlı akış · ses 48 kHz · videoda hashtag yok · isim bandı baştan sona ekranda · yazılar yüzü kapatmaz · iddialar konuşmacıya atfedilir · açık muhalif hesap değilse başlıklar tarafsız · netleşmeyen kelimeler sorulur · eski kayıtta SON DAKİKA/CANLI yazılmaz.

---

## Tasarım 1 – Bantlı Tarz
*Ciddi, sade; her hesapta güvenle kullanılır.*

### 1. Claude talimatı
```
Bantlı tarzda hazırla.
Video: [dosya]
Başlangıç/bitiş: [ör. "Teşekkürler Sayın Başkan"dan sonra başlat]
Konuşmacı: [Ad Soyad – Parti, İl Milletvekili]
Süre: [uzun ~45 sn / kısa ~15-20 sn / ikisi de]
Açılış hook'u: [üst satır / alt satır veya boş]
Damga kelimesi: [ör. UYGULANMIYOR veya boş]
Ton: [tarafsız / muhalif hesap için sert]
[İstersen: Önce yorum yap, onayımı bekle.]
```
### 2. Video (kurgu) talimatı
```
Kurgu talimatı (Bantlı):
- Format: 9:16, 1080x1920, 30 fps.
- 0. kare: üst siyah bantta 2 satır hook (üst beyaz, alt sarı #F5C828), altında ince kırmızı çizgi. Konuşma doğrudan en güçlü cümleyle başlar.
- Konuşmacı ortada kare pencerede; her kesimde %5 punch-in zoom; cümle aralarındaki boşluklar ~0,3 sn'ye kısaltılır.
- Üst başlık her 4-8 sn'de konuşmaya göre değişir (0,2 sn fade).
- Sol altta sürekli isim bandı: koyu kutu, kırmızı dikey çizgi, ad beyaz, parti/il sarı.
- Alt siyah bantta büyük kalın altyazı (en fazla 2 satır), kilit kelimeler sarı.
- Kritik cümlede kırmızı eğik damga + alçak boom.
- Son 2-3 sn: siyah zemin, tırnak içinde alıntı + "— Ad Soyad, TBMM" + "Kaynak: TBMM Genel Kurulu kaydı"; son 0,3 sn karartma.
- En altta sarı ilerleme çubuğu.
```
### 3. Görsel talimatı
```
Bantlı tarzında bu videonun kapak görselini hazırla.
Boyut: 1080x1920 (dikey). Ayrıca X için 1600x900 yatay sürüm.
Kare: konuşmacının yüzünün net göründüğü, ağzı kapalı ya da vurgulu konuştuğu bir kare seç.
Başlık: [kapak başlığı] (boş bırakırsam videonun hook'unu kullan).
Düzen: üstte siyah bant, 2 satır kalın başlık (beyaz + sarı), altında kırmızı çizgi; ortada kare; sol altta isim bandı.
Yüz yazıyla kapanmasın; yapay zekâ ile yüz üretme, sadece videodan gerçek kare kullan.
```
### 4. Paylaşım
**Instagram / TikTok / YouTube açıklaması:**
```
[Ad Soyad], TBMM Genel Kurulu'nda [konu] hakkında konuştu:
"[en güçlü alıntı]"
[1-2 cümle bağlam; rakam ve iddialar konuşmacıya atfedilerek: "...dedi", "...ifade etti"]
Siz ne düşünüyorsunuz? Yorumlara yazın.
```
**X (Twitter):**
```
[Ad Soyad] TBMM'de: "[en güçlü alıntı]"
[tek cümle bağlam]
```
**Hashtag'ler (sadece açıklamada, videoda değil):** `#TBMM #Meclis #[konu] #hukuk #adalet`

### 5. Müzik / ses
Hafif, gergin enstrümantal; konuşma altında kısık. Konuşma: highpass + kompresör, -16 LUFS. Müzik: -16 dB, konuşma altında ducking (sidechain). Efekt: kesimlerde hafif whoosh, vurguda alçak boom. Toplam: -14 LUFS, tepe -1,5 dB, 48 kHz.

### 6. Diğer
Kontrol listesi: hook ilk karede mi? · isim/parti doğru mu? · netleşmeyen kelime işaretlendi mi? · kesimlerde kelime kırpılmış mı? · ses 48 kHz mi? · videoda hashtag yok mu?
Kısa versiyon: tek bir vakaya/cümleye odaklan, 15-20 sn, aynı hook kuralı.

---

## Tasarım 2 – Haber Tarzı
*Sansasyonel, hızlı; televizyon haber kuşağı hissi.*

### 1. Claude talimatı
```
Haber tarzında hazırla.
Video: [dosya]
Başlangıç/bitiş: [...]
Konuşmacı: [Ad Soyad – Parti, İl Milletvekili]
Süre: [uzun ~45 sn / kısa ~15-20 sn / ikisi de]
Manşetler: [sırayla istediğin manşetler veya boş]
Kayan bant metni: [veya boş]
Ton: [tarafsız / muhalif hesap için sert]
[İstersen: Önce yorum yap, onayımı bekle.]
```
### 2. Video (kurgu) talimatı
```
Kurgu talimatı (Haber):
- Format: 9:16, 1080x1920, 30 fps.
- Üstte yanıp sönen kırmızı GÜNDEM etiketi + beyaz TBMM KAYDI etiketi; altında sürekli isim bandı (beyaz kutuda AD SOYAD, koyu kutuda parti/il).
- Konuşmacı tam genişlikte; yüzün üstüne büyük yazı konmaz.
- Altta kelime kelime yanan büyük altyazı (2-3 kelimelik gruplar; aktif kelime sarı kutuda, vurgulu kelime kırmızı kutuda).
- Alt üçte birde haber kuşağı: kırmızı etiket (ör. MECLİS'TE KHK TARTIŞMASI) + beyaz manşet kutusu, siyah metin, alt kenar kırmızı. 0. karede ilk manşet görünür.
- Manşet her bölümde değişir: kırmızı çapraz geçiş şeridi + whoosh + boom, kutu soldan açılır.
- En altta koyu kayan haber bandı, solda sarı GÜNDEM bloğu.
- Kapanış: karartılmış kare üzerinde çağrı metni + "Kaynak: TBMM Genel Kurulu kaydı".
- Eski kayıtlarda SON DAKİKA/CANLI yazılmaz.
```
### 3. Görsel talimatı
```
Haber tarzında bu videonun kapak görselini hazırla.
Boyut: 1080x1920 (dikey). Ayrıca X için 1600x900 yatay sürüm.
Kare: konuşmacının yüzünün net göründüğü, ağzı kapalı ya da vurgulu konuştuğu bir kare seç.
Başlık: [kapak başlığı] (boş bırakırsam videonun hook'unu kullan).
Düzen: üstte GÜNDEM + TBMM KAYDI etiketleri; altta kırmızı etiketli beyaz manşet kutusu; kayan bant görünümü.
Yüz yazıyla kapanmasın; yapay zekâ ile yüz üretme, sadece videodan gerçek kare kullan.
```
### 4. Paylaşım
**Instagram / TikTok / YouTube açıklaması:**
```
MECLİS'TE GÜNDEM | [manşet]
[Ad Soyad] ([Parti] [İl] Milletvekili), TBMM Genel Kurulu'nda [konu] hakkında konuştu.
"[alıntı 1]"
"[alıntı 2]"
[rakam ve iddialar konuşmacıya atfedilerek]
Kaynak: TBMM Genel Kurulu kaydı
```
**X (Twitter):**
```
MECLİS'TE GÜNDEM | [manşet]
[Ad Soyad]: "[alıntı]"
```
**Hashtag'ler (sadece açıklamada, videoda değil):** `#TBMM #Meclis #Gündem #[konu]`

### 5. Müzik / ses
Haber kuşağı hissi veren gergin enstrümantal; manşet değişiminde whoosh + boom. Konuşma: highpass + kompresör, -16 LUFS. Müzik: -16 dB, konuşma altında ducking (sidechain). Efekt: kesimlerde hafif whoosh, vurguda alçak boom. Toplam: -14 LUFS, tepe -1,5 dB, 48 kHz.

### 6. Diğer
Kontrol listesi: manşetler konuşmacının sözüyle uyumlu mu? · tırnak içi alıntılar birebir mi? · kayıt eskiyse "SON DAKİKA/CANLI" yok mu? · yüz açık mı? · isim bandı sürekli mi?
Kısa versiyon: tek manşet, 15-20 sn.

---

## Tasarım 3 – Dosya Tarzı
*Belgesel, ağırbaşlı, düşündüren.*

### 1. Claude talimatı
```
Dosya tarzında hazırla.
Video: [dosya]
Başlangıç/bitiş: [...]
Konuşmacı: [Ad Soyad – Parti, İl Milletvekili]
Süre: [uzun ~50 sn / kısa ~15-20 sn / ikisi de]
Şema: [süreç: A → B → C → D / yıllar: 1960 → 1980 → 2016 / boş: sen seç]
Açılış hook'u: [üst satır / alt satır veya boş]
[İstersen: Önce yorum yap, onayımı bekle.]
```
### 2. Video (kurgu) talimatı
```
Kurgu talimatı (Dosya):
- Format: 9:16, 1080x1920, 30 fps.
- Zemin: krem gazete kâğıdı (#F3EEE4), hafif doku; üstte çift çizgili "MECLİS KÜRSÜSÜ" başlığı (serif).
- 0. kare: 2 satır serif manşet; üst satır koyu mürekkep (#1C1A18), alt satır kırmızı italik + soldan çizilen kırmızı alt çizgi.
- Ortada beyaz çerçeveli, gölgeli video; çerçevede kırmızı "TBMM · GENEL KURUL" etiketi, sol altta serif isim bandı.
- Altyazı: daktilo gibi kelime kelime yazılır; kilit kelimeler sarı fosforlu kalemle işaretlenir.
- Altta şema: süreç (ör. KHK ile ihraç → Beraat → 10 yıl → Özür·İade·Tazmin?) ya da yıl çizelgesi; adımlar konuşmacı söyledikçe kırmızı yanar.
- Manşet bölümlere göre değişir; yakın/geniş kadraj dönüşümlü.
- Kapanış: kâğıt zeminde serif alıntı + "— Ad Soyad" + "Kaynak: TBMM Genel Kurulu kaydı".
```
### 3. Görsel talimatı
```
Dosya tarzında bu videonun kapak görselini hazırla.
Boyut: 1080x1920 (dikey). Ayrıca X için 1600x900 yatay sürüm.
Kare: konuşmacının yüzünün net göründüğü, ağzı kapalı ya da vurgulu konuştuğu bir kare seç.
Başlık: [kapak başlığı] (boş bırakırsam videonun hook'unu kullan).
Düzen: krem kâğıt zemin, 'MECLİS KÜRSÜSÜ' serif başlık, 2 satır serif manşet (koyu + kırmızı italik, kırmızı alt çizgi), beyaz çerçeveli kare.
Yüz yazıyla kapanmasın; yapay zekâ ile yüz üretme, sadece videodan gerçek kare kullan.
```
### 4. Paylaşım
**Instagram / TikTok / YouTube açıklaması:**
```
[Ad Soyad], TBMM kürsüsünden [konu] meselesini anlattı.
[Süreç/yıllar: ör. İhraç → beraat → 10 yıl… cümlesiyle 1-2 satır bağlam]
"[en düşündürücü alıntı]"
Bu dosya kapanmadı. Siz ne düşünüyorsunuz?
Kaynak: TBMM Genel Kurulu kaydı
```
**X (Twitter):**
```
[Ad Soyad] TBMM'de [konu]: "[alıntı]"
[süreç tek satır: A → B → C]
```
**Hashtag'ler (sadece açıklamada, videoda değil):** `#TBMM #Meclis #[konu] #hukuk #insanhakları`

### 5. Müzik / ses
Sakin, düşündüren piyano/ambiyans; konuşma altında kısık; daktilo efekti yok (dikkat dağıtır). Konuşma: highpass + kompresör, -16 LUFS. Müzik: -16 dB, konuşma altında ducking (sidechain). Efekt: kesimlerde hafif whoosh, vurguda alçak boom. Toplam: -14 LUFS, tepe -1,5 dB, 48 kHz.

### 6. Diğer
Kontrol listesi: şema adımları konuşmadaki sırayla mı yanıyor? · yıllar/rakamlar doğrulandı mı? · alıntılar birebir mi? · altyazı taşmıyor mu?
Şema önerisi yoksa: konuşmadaki tarih, rakam veya süreç adımlarından 3-5 düğüm çıkar.

---

## Tasarım 4 – Çember Tarzı
*Duygusal, sinematik; görsellerle anlatım.*

### 1. Claude talimatı
```
Çember tarzında hazırla.
Video: [dosya]
Başlangıç/bitiş: [...]
Konuşmacı: [Ad Soyad – Parti, İl Milletvekili]
Süre: [uzun ~50 sn / kısa ~20 sn / ikisi de]
Açılış başlığı: [ör. MAZLUMUN AHI / DEVİRİR ŞAHI veya boş]
İngilizce altyazı: [evet / hayır]
Alıntı etiketi: ["… sözleri" + hangi cümleler]
Görseller: [gönderiyorum / sahne listesi çıkar, ben üreteyim / görselsiz]
[İstersen: Önce yorum yap, onayımı bekle.]
```
### 2. Video (kurgu) talimatı
```
Kurgu talimatı (Çember):
- Format: 9:16, 1080x1920, 30 fps.
- 0-2,5 sn: dev dar harfli açılış başlığı (beyaz satır + turuncu #F58C1E satır), sonra kaybolur.
- Konuşmacı ortada daire içinde; etrafında turuncu ve turkuaz halkalar (yavaş döner).
- Dairenin arkasında kelimeye göre değişen atmosferik görseller (4-8 sn'de bir, yavaş zoom/pan, koyu filtre).
- En güçlü 2-3 cümlede daire kalkar: konuşmacı tam ekran, alt kısım kararır, cümle dev dar harflerle.
- Dairenin altında sürekli isim bandı: koyu kutu, solda turuncu çizgi, ad beyaz, parti/il turuncu.
- Altyazı 2-3 kelime, beyaz kalın, bir kelime turuncu; altında turkuaz İngilizce çeviri.
- Başkasının sözünde mor etiket ("… sözleri"); soru cümlelerinde uçuşan turuncu/mor/turkuaz soru işaretleri.
- Kapanış: boş mekân görseli üzerinde son cümle.

B-roll video promptu (Runway / Kling, isteğe bağlı):
Yavaş, sinematik dolly-in; [sahne, ör. boş bir amfide tozlu kürsü], loş sıcak ışık, toz zerreleri, insansız, 5 sn, 9:16, gerçekçi, film grenli.
```
### 3. Görsel talimatı
```
Arka plan görseli (ChatGPT / Gemini), her sahne için ayrı:
Sinematik, belgesel tarzı dikey (9:16) fotoğraf: [sahne]. İnsansız ya da yalnızca arkadan görünen tanınmaz figür. Loş, sıcak-soğuk kontrast ışık, hafif film grenli, gerçekçi, sığ alan derinliği. Kompozisyonun ortası sade bırakılsın (üstüne yuvarlak çerçeve gelecek). Yazı, logo, tanınabilir yüz yok.

Sahne örnekleri: gece boş bir çalışma masası · boş yemek masası · boş bir üniversite amfisi · kalabalık sokakta arkası dönük yalnız adam · tozlu arşivde yığılmış dosyalar · uzun okul koridoru · boş sınıf ve kara tahta.

Çember tarzında bu videonun kapak görselini hazırla.
Boyut: 1080x1920 (dikey). Ayrıca X için 1600x900 yatay sürüm.
Kare: konuşmacının yüzünün net göründüğü, ağzı kapalı ya da vurgulu konuştuğu bir kare seç.
Başlık: [kapak başlığı] (boş bırakırsam videonun hook'unu kullan).
Düzen: koyu atmosferik arka plan, ortada turuncu-turkuaz halkalı daire içinde konuşmacı, üstte dev dar harfli başlık (beyaz + turuncu).
Yüz yazıyla kapanmasın; yapay zekâ ile yüz üretme, sadece videodan gerçek kare kullan.
```
### Negatif prompt
```
yazı, harf, logo, filigran, tanınabilir yüz, gerçek kişi, ünlü, bayrak, parti sembolü, kan, şiddet, silah, abartılı doygun renk, çizgi film, 3D render görünümü
```
### 4. Paylaşım
**Instagram / TikTok / YouTube açıklaması:**
```
[açılış başlığı, ör. "Mazlumun ahı devirir şahı."]
[Ad Soyad], TBMM'de [konu] hakkında konuştu.
"[duygusal alıntı]"
[1-2 cümle insan hikâyesi bağlamı, konuşmacıya atfedilerek]
Bu konuşmayı izleyin ve paylaşın.
EN: "[alıntının İngilizcesi]" – [Ad Soyad], Turkish Parliament
```
**X (Twitter):**
```
[Ad Soyad] TBMM'de: "[duygusal alıntı]"
EN: "[İngilizcesi]"
```
**Hashtag'ler (sadece açıklamada, videoda değil):** `#TBMM #KHK #[konu] #insanhakları #HumanRights #Turkey`

### 5. Müzik / ses
Duygusal, yavaş sinematik müzik (piyano + yaylılar); vurgu cümlelerinde müzik kısılır ya da durur. Konuşma: highpass + kompresör, -16 LUFS. Müzik: -16 dB, konuşma altında ducking (sidechain). Efekt: kesimlerde hafif whoosh, vurguda alçak boom. Toplam: -14 LUFS, tepe -1,5 dB, 48 kHz.

### 6. Diğer
Kontrol listesi: görsellerde tanınabilir yüz/gerçek kişi yok mu? · İngilizce çeviri doğru mu? · alıntı etiketi doğru kişiye mi? · daire konuşmacının yüzünü kesmiyor mu?
Görsel yoksa: video karesinden bulanık, koyu arka plan kullanılır (daha sade sonuç).

---

## Tasarım 5 – Tuğla & Harita Tarzı
*Ağırbaşlı, kurumsal; ortak açıklamaları (barolar, STK'lar, meslek odaları) videoya ve karusele çevirir.*

### 1. Claude talimatı
```
Tuğla & Harita tarzında hazırla.
Açıklama: [görseller / metin / bağlantı]
İmzacılar: [ör. 60 baro – liste görselde]
Kişi / dosya: [ör. Tayfun Kahraman – Gezi davası]
İstediklerim: [video uzun ~55 sn / kısa ~25 sn / karusel 5 slayt / hepsi]
Seslendirme: [metni sen yaz, ben ElevenLabs'ta okutayım / ses dosyası gönderiyorum / sessiz]
Arka plan görselleri: [prompt yaz, ben üreteyim / gönderiyorum / görselsiz]
Ton: [tarafsız / muhalif hesap için sert]
[İstersen: Önce yorum yap, onayımı bekle.]
```
### 2. Video (kurgu) talimatı
```
Kurgu talimatı (Tuğla & Harita):
- Format: 9:16, 1080x1920, 30 fps; seslendirme üzerine kurgu, sahneler cümlelere kilitli.
- Renkler: lacivert #101B30, tuğla #A8462C / #C45C3A, altın #D6B062, krem #F3EEE4.
- Üstte baştan sona kaynak bandı: tuğla renkli çizgi + "[KURUM]LARDAN ORTAK AÇIKLAMA" (altın).
- 0. kare (hook): 1. arka plan üzerinde dev "[SAYI] [KURUM] / TEK SESLE:" + tuğla renginde alıntı başlık.
- Harita: Türkiye il haritası, imzacı iller batıdan doğuya tek tek yanar (tuğla rengi + parıltı), sayaç 0→[SAYI]; ardından kilit bilgi kartları (ör. "4,5 YIL", "2 İHLAL KARARI").
- Zaman çizelgesi: tarihler sesle eş zamanlı açılır; kritik olayda kırmızı eğik damga (ör. TANINMADI) + alçak boom.
- Kanun maddesi: serif "Madde [no]", madde metni satır satır, seslendirmeyle fosforlu kalem işaretleme.
- Vurgu: "BİR TERCİH DEĞİL, / ANAYASAL BİR ZORUNLULUK." gibi dev cümle (beyaz + tuğla).
- Talepler: her talep bir tuğla kart, sırayla düşer.
- Kapanış: imzacıların adları tuğlalara yazılı, tuğlalar düşerek duvarı alttan örer (en üst sıra yarım kalır); üstte küçük harita; ortada alıntı + "Kaynak: imzacıların ortak metni".
- Altyazı baştan sona: 3-5 kelimelik parçalar, koyu kutuda beyaz, kilit kelimeler altın.
- Her sahne geçişinde whoosh; arka plan görselleri yavaş zoom, koyu filtre, üst/alt kararma.
- En altta tuğla renkli ilerleme çubuğu; son 0,35 sn karartma.
- Kısa versiyon (~25 sn): hook → harita → zaman çizelgesi + damga → madde → duvar + "KARARLAR DERHAL UYGULANSIN." kartı.

Karusel (1080x1350, 5 slayt):
1) Lacivert tuğla desenli zemin, "[SAYI] [KURUM] TEK SESLE:" + alıntı + yanan harita, "Kaydır →"
2) Krem kâğıt: serif manşet ("2 ihlal kararı, / uygulama yok."), zaman çizelgesi, lacivert sayaç kutusu
3) Krem kâğıt: "ANAYASA Madde [no]", madde metni sarı işaretli; ek maddeler; alıntı
4) Lacivert: "Tarihe not düşüyoruz." + 3 talep tuğla kart
5) Lacivert: "İMZALAYAN [SAYI] [KURUM]" + küçük harita + adları yazılı tuğla duvar
```
### 3. Görsel talimatı
```
Arka plan görselleri (ChatGPT / Gemini), her biri ayrı, dikey 9:16, hepsi lacivert + tuğla kırmızısı paletinde:
1. Açılış/kapanış: Sinematik, belgesel tarzı dikey (9:16) fotoğraf: loş bir odada ahşap askıda asılı duran boş, siyah bir Türk avukat cübbesi; yakası kırmızı, arka planda eski tuğla duvar. Tek bir yandan gelen sıcak, düşük ışık; geri kalanı koyu lacivert gölge. Hafif film greni, sığ alan derinliği, gerçekçi doku. İnsan yok. Üst üçte bir sade ve koyu bırakılsın.
2. Zaman çizelgesi: Sinematik dikey (9:16) fotoğraf: eski bir adliye binasının uzun, loş koridorunun sonunda kapalı, ağır, iki kanatlı ahşap kapı. Mermer zemin, soğuk lacivert tonlar, kapının altından sızan ince sıcak ışık. İnsansız. Üst ve alt kısımlar koyu ve sade.
3. Kanun maddesi: Sinematik dikey (9:16) yakın çekim: koyu ahşap masada açık duran kalın, eski bir kanun kitabı, yanında hâkim tokmağı. Masa lambasından sıcak ışık; arka plan koyu lacivert ve bulanık. Sayfalardaki yazı okunmaz. İnsan yok.
4. Talepler: Sinematik dikey (9:16) fotoğraf: alacakaranlıkta yeni örülmüş kırmızı-kahve tuğla duvar, hafif alt açı, en üst sıra yarım kalmış. Koyu lacivert gökyüzü, yandan sıcak son ışık. İnsan yok.
5. Vurgu (isteğe bağlı): Sütunlu adliye binası önünde tokmak ve eski dosya yığını, sıcak yan ışık, sığ alan derinliği. İnsan yok.

Kapak: videonun 0. karesi (hook) ya da karuselin 1. slaytı kullanılır. Kişi fotoğrafı yalnızca kullanıcının gönderdiği gerçek fotoğraftan; yapay zekâ ile yüz üretilmez.
```
### Negatif prompt
```
yazı, harf, logo, filigran, insan, yüz, el, tanınabilir kişi, bayrak, parti sembolü, Adalet heykeli, abartılı doygun renk, çizgi film, 3D render görünümü, kan, şiddet, kelepçe, parmaklık
```
### 4. Paylaşım
**Instagram / TikTok / YouTube açıklaması:**
```
[SAYI] [kurum] aynı metnin altına imza attı: "[açıklama başlığı]"
Ortak açıklamaya göre [olay özeti, tarihlerle].
[Kurumlar], [kanun maddesi]ni hatırlatıyor: [madde özeti]. Açıklamaya göre "[güçlü alıntı]".
Taleplerin özeti:
1. [talep]
2. [talep]
3. [talep]
Kaynak: İmzacı [SAYI] [kurum]un ortak açıklaması.
```
**X (Twitter):**
```
[SAYI] [kurum] tek sesle: "[açıklama başlığı]"
Açıklamaya göre [1-2 cümle olay özeti, tarihlerle].
[Kanun maddesi]: [kısa özet].
```
**Hashtag'ler (sadece açıklamada, videoda değil):** `#hukukdevleti #AnayasaMahkemesi #AYM #AİHM #baro #[kişi] #adalet #insanhakları`

### 5. Müzik / ses
Alçak, gergin, ağırbaşlı sinematik alt yapı (melodisi belirgin olmayan); damga ve kapanışta alçak boom, sahne geçişlerinde whoosh. Seslendirme: ElevenLabs, ciddi haber spikeri tonu (Stability ~50), metin tek paragraf, sayılar yazıyla. Konuşma: highpass + kompresör, -16 LUFS. Müzik: -16 dB, konuşma altında ducking (sidechain). Efekt: kesimlerde hafif whoosh, vurguda alçak boom. Toplam: -14 LUFS, tepe -1,5 dB, 48 kHz.

### 6. Diğer
Kontrol listesi: tarihler ve sayılar açıklamayla aynı mı? · imzacı listesi eksiksiz mi (harita + tuğla)? · her iddia "açıklamaya göre / barolara göre" diye atfedildi mi? · açıklamada olmayan bilgi eklenmedi mi? · seslendirme ile altyazı birebir mi (ASR ile kontrol)? · kişi fotoğrafı varsa gerçek mi?
Paylaşım: video Reels/TikTok/Shorts'a, karusel Instagram ve X'e; ikisi ayrı gönderi.
Kısa versiyon kuralı: ~25 sn; hook, harita, en kritik olay + damga, tek kanun maddesi, tek çağrı kartı.

---

## Tasarım 6 – Kapı Tarzı
*Duygusal, sinematik; tek bir metafor (kapalı kapı) üzerinden bekleyişi ve uygulanmayan kararları anlatır.*

### 1. Claude talimatı
```
Kapı tarzında hazırla.
Konu: [açıklama / karar / dosya – görsel, metin ya da bağlantı]
Kişi / dosya: [ör. Tayfun Kahraman – Gezi davası]
Metafor cümlesi: [ör. "Kapı yine açılmadı." veya boş: sen seç]
Sayaç: [ör. 1.600+ gün veya boş]
Süre: [uzun ~43-49 sn / kısa ~24 sn / ikisi de]
Seslendirme: [sessiz (sentez ses yatağı) / metni sen yaz, ben ElevenLabs'ta okutayım / ses dosyası gönderiyorum]
Arka plan görselleri: [gönderiyorum / prompt yaz]
[İstersen: Önce yorum yap, onayımı bekle.]
```
### 2. Video (kurgu) talimatı
```
Kurgu talimatı (Kapı):
- Format: 9:16, 1080x1920, 30 fps. Sessiz sürüm sentez ses yatağıyla; sesli sürüm seslendirmeye kilitli (ASR + sessizlik tespiti ile zaman eşleme).
- Renkler: siyah zemin, beyaz serif, sıcak krem #ECC48C, kırmızı #E8483A, altın #D6B062.
- Üstte baştan sona kaynak bandı (ör. "BAROLARDAN ORTAK AÇIKLAMA").
- 0. kare (hook): kapalı kapı görseli üzerinde serif cümle; 2. saniyede kırmızı "Kapı yine açılmadı." + alçak boom.
- Gün sayacı: siyah zeminde dev sayı 0→[N]+ "GÜN"; tik-tak sesi hızlanarak sayaca eşlik eder.
- Zaman çizelgesi: 3 tarih alt alta, her biri altında kırmızı "Kapı açılmadı." (boom ile).
- Kanun maddesi: kelime kelime belirir; kilit kelime dev puntoyla tek başına (ör. "HERKESİ.").
- Sayı maskesi: dev sayı (ör. "60") içini imzacı adları doldurur + serif alıntı.
- Kapanış: kapı görseli yavaş zoom, "Kapı / hâlâ kapalı." + kaynak satırı; son 0,8 sn karartma.
- Sahne geçişleri siyaha 0,25 sn; arka planlar yavaş zoom, vinyet, koyu filtre; film greni.
- Kısa sürüm (~24 sn): hook → sayaç → tek tarih → madde → sayı maskesi → kapanış.
```
### 3. Görsel talimatı
```
Arka plan görselleri (ChatGPT / Gemini), dikey 9:16, insansız:
1. Kapalı kapı: Sinematik dikey (9:16) fotoğraf: eski bir adliye koridorunun sonunda kapalı, ağır, iki kanatlı ahşap kapı; kapının altından sızan ince sıcak ışık, soğuk lacivert tonlar, film greni, insansız.
2. Cübbe: loş odada askıda boş avukat cübbesi, yandan sıcak ışık, koyu zemin.
3. Kanun kitabı + tokmak: koyu masada açık kitap, masa lambası ışığı, yazılar okunmaz.
Kapak: videonun 0. karesi (kapı + hook cümlesi).
```
### Negatif prompt
```
yazı, harf, logo, filigran, insan, yüz, el, tanınabilir kişi, bayrak, parti sembolü, Adalet heykeli, abartılı doygun renk, çizgi film, 3D render görünümü, kan, şiddet
```
### 4. Paylaşım
**Instagram / TikTok / YouTube açıklaması:**
```
İki kez "hakkı ihlal edildi" denildi. Kapı yine açılmadı.
[Kişi], [açıklamaya göre süre] özgürlüğünden yoksun.
[Kurumlar], [kanun maddesi]ni hatırlatıyor: "[alıntı]"
Kaynak: [açıklama]
```
**X (Twitter):**
```
İki kez "hakkı ihlal edildi" denildi. Kapı yine açılmadı.
[Kişi]: [N]+ gün. [Kurumlara göre] [tek cümle özet].
"[alıntı]" 
```
**Hashtag'ler (sadece açıklamada, videoda değil):** `#hukukdevleti #AnayasaMahkemesi #AYM #baro #[kişi] #adalet #insanhakları`

### 5. Müzik / ses
Sessiz sürüm: numpy ile sentez yatak – A minör drone, hızlanan tik-tak, kalp atışı, çan notaları, kritik anlarda alçak boom. Sesli sürüm: aynı yatak %35'e kısılır, seslendirme önde. ElevenLabs: alçak, yavaş, kırgın ton; metin tek paragraf. Konuşma: highpass + kompresör, -16 LUFS. Müzik: -16 dB, konuşma altında ducking (sidechain). Efekt: kesimlerde hafif whoosh, vurguda alçak boom. Toplam: -14 LUFS, tepe -1,5 dB, 48 kHz.

### 6. Diğer
Kontrol listesi: hook ilk karede mi? · sayaç ve tarihler kaynakla aynı mı? · her iddia kaynağa atfedildi mi? · sesli sürümde yazılar seslendirmeyle eş zamanlı mı (ASR ile kontrol)? · videoda hashtag yok mu?
Kısa versiyon kuralı: ~24 sn; hook, sayaç, tek tarih + "Kapı açılmadı", madde, kapanış.

---

## Tasarım 7 – Nöbet (Anma) Tarzı
*Hüzünlü, ağır; bir kaybı hayat hikâyesiyle anlatır, sonunda karar vericilere yönelik partisiz bir sitemle biter.*

### 1. Claude talimatı
```
Nöbet (anma) tarzında hazırla.
Kişi: [Ad Soyad, meslek, yaş, aile]
Olay: [haber metni / bağlantı]
Fotoğraf: [gönderiyorum – gerçek fotoğraf]
Seslendirme: [metni sen yaz, ben ElevenLabs'ta okutayım / ses dosyası gönderiyorum]
Arka plan görselleri: [prompt yaz, ben üreteyim / gönderiyorum / görselsiz: siyah zemin + fotoğraf]
Süre: [~50 sn]
[İstersen: Önce yorum yap, onayımı bekle.]
```
### 2. Video (kurgu) talimatı
```
Kurgu talimatı (Nöbet):
- Format: 9:16, 1080x1920, 30 fps; seslendirmeye kilitli (ASR + sessizlik tespiti; seslendirmenin başı kırpılmaz, ilk kelime kontrol edilir).
- Üstte baştan sona isim bandı: kırmızı dikey çizgi, ad (beyaz serif), "meslek · yaş · aile" (sıcak krem #ECC48C); sağ üstte siyah yas kurdelesi.
- 0. kare (hook): siyah zemin, yarı görünür siyah-beyaz fotoğraf, "CEZAEVİNDE" (beyaz) / "BİR ÖLÜM DAHA" (kırmızı #D6342C).
- Hayatı: üniforma şapkası görseli – "Yıllarca başkalarının huzuru için / nöbet tuttu."; kırmızı italik "bir kararnameyle".
- Cezaevi: koridor görseli – "6 yıl 3 ay", "Ordu Cezaevi'nde", kırmızı "Kalbi rahatsızdı."; saat tıkırtısı.
- Hastane: koridor görseli + kalp monitörü çizgisi; "hayatını kaybetti"de çizgi kırmızılaşıp düzleşir, görüntü griye döner; bip → düz ton → sessizlik.
- İsim: fotoğraf tam görünür, "Adı … 'dı." + "Üç çocuk babasıydı."
- Evlatlar: aralık kapı görseli – "artık hiç / beklemeyecek."
- Sitem: siyah zemin, satırlar sırayla düşer: "Kürsülerde adaletten söz edenler… / Kararı verenler, / imzayı atanlar… / ve susanlar…" (son satır kırmızı, boom). Parti/isim anılmaz.
- Sorular: "Daha kaç mezarla bitecek?", "Daha kaç çocuk babasız kalacak?", "Daha kaç anne … bekleyecek?" – her biri ayrı arka planda.
- Çağrı: karanfil görseli – "Bu hukuksuzluğa / artık son verin.", "Çünkü adalet geciktiğinde… / bazen hiç gelmiyor."
- Kapanış: fotoğraf + "Daha kaç ölüm?"; son 0,7 sn karartma. (Kaynak satırı kullanıcı isteğine bağlı.)
- Geçişler siyaha 0,15-0,35 sn; arka planlar yavaş zoom + vinyet; film greni.
```
### 3. Görsel talimatı
```
Arka plan görselleri (ChatGPT / Gemini), her biri ayrı, dikey 9:16, insansız:
1. Şapka: Sinematik, belgesel tarzı dikey (9:16) fotoğraf: loş, boş bir odada eski ahşap masanın üzerinde duran beyaz tepeli, siyah siperlikli resmi bir üniforma şapkası; yanında soğumuş bir çay bardağı. Pencereden süzülen soğuk mavi ışık, gerisi karanlık. Hafif film greni, sığ alan derinliği, insan yok, yazı ve logo yok.
2. Cezaevi koridoru: loş cezaevi koridoru, demir kapılar, parmaklıklı küçük pencereden tek ışık huzmesi, toz zerreleri, soğuk gri-mavi, insansız.
3. Hastane koridoru: gece, boş ve uzun hastane koridoru, titreyen floresan ışıklar, sonda kapalı kapı, soğuk yeşilimsi tonlar, insansız.
4. Bekleyen kapı: akşam, sade bir evin aralık giriş kapısı, içeriden sıcak sarı ışık, ıslak taş zemin, hafif yağmur, kimse yok.
5. Karanfil: koyu zemin üzerinde tek kırmızı karanfil, yağmur damlaları, yumuşak yan ışık, arka plan karanlık.
Kişi fotoğrafı: yalnızca kullanıcının gönderdiği gerçek fotoğraf, siyah-beyaz + yumuşak kenar; yapay zekâ ile yüz üretilmez.
Kapak: 0. kare (fotoğraf + CEZAEVİNDE / BİR ÖLÜM DAHA).
```
### Negatif prompt
```
insan, yüz, el, tanınabilir kişi, yazı, harf, logo, filigran, bayrak, parti sembolü, kan, şiddet, abartılı doygun renk, çizgi film, 3D render görünümü
```
### 4. Paylaşım
**Instagram / TikTok / YouTube açıklaması:**
```
Cezaevinde bir ölüm daha. 🖤
[meslek] [Ad Soyad] ([yaş]), haberlere göre [süre] [cezaevi]'nde tutuklu bulunuyordu. [ölüm koşulu]. [aile].
Daha kaç ölüm?
Allah rahmet eylesin, ailesine sabır versin.
```
**X (Twitter):**
```
Cezaevinde bir ölüm daha.
[meslek] [Ad Soyad] ([yaş]), haberlere göre [olay özeti]. [aile].
Daha kaç ölüm?
```
**Hashtag'ler (sadece açıklamada, videoda değil):** `#[AdSoyad] #KHK #Adalet #İnsanHakları #HastaTutsaklar`

### 5. Müzik / ses
Sentez ses yatağı (%35): D minör alçak drone, cezaevinde saat tıkırtısı, hastanede monitör bip → düz ton → sessizlik, sitemde kalp atışı, isim ve kapanışta çan; 'susanlar', 'son verin' ve 'Daha kaç ölüm?'de alçak boom. Seslendirme: ElevenLabs, alçak, yavaş, kırgın ton (Stability 35-40, hız 0,9; v3'te [sad] [pause] [voice breaking] gibi duygu etiketleri), metin tek paragraf. Konuşma: highpass + kompresör, -16 LUFS. Müzik: -16 dB, konuşma altında ducking (sidechain). Efekt: kesimlerde hafif whoosh, vurguda alçak boom. Toplam: -14 LUFS, tepe -1,5 dB, 48 kHz.

### 6. Diğer
Kontrol listesi: yaş/ceza/cezaevi bilgisi haberle aynı mı ve "haberlere göre" diye atfedildi mi? · kanıtlanmamış ölüm nedeni yazılmadı mı? · tarih bilinmiyorsa "bugün" kullanılmadı mı? · sitem partisiz mi? · seslendirmenin ilk kelimesi kesilmedi mi (ASR ile)? · fotoğraf gerçek mi? · yapay zekâ etiketi açık mı?
Kısa versiyon: Tasarım 8 (Anma Kartı) kullanılır.

---

## Tasarım 8 – Anma Kartı Tarzı
*Sade, saygılı; tek bir anma kartını kısa videoya çevirir (seslendirmeli ya da seslendirmesiz).*

### 1. Claude talimatı
```
Anma kartı tarzında hazırla.
Kişi: [Ad Soyad, meslek, yaş, aile]
Olay: [haber metni / bağlantı]
Fotoğraf: [gönderiyorum – gerçek fotoğraf]
İstediklerim: [kart 1080x1350 / video ~15 sn sessiz / video seslendirmeli ~23 sn / hepsi]
Seslendirme: [metni sen yaz (duygu etiketli) / ses dosyası gönderiyorum]
[İstersen: Önce yorum yap, onayımı bekle.]
```
### 2. Video (kurgu) talimatı
```
Kurgu talimatı (Anma Kartı):
- Format: 9:16, 1080x1920, 30 fps; seslendirmeli sürümde yazılar seslendirmeye kilitli.
- Siyah zemin + film greni; sağ üstte siyah yas kurdelesi.
- 0. kare (hook): üstte "CEZAEVİNDE" (beyaz) / "BİR ÖLÜM DAHA" (kırmızı), ortada yarı görünür siyah-beyaz fotoğraf (1,5 sn'de tam görünür, baştan sona yavaş yakınlaşma).
- Fotoğraf altında: ad (beyaz serif) → "meslek · yaş · aile" (sıcak krem) → gri bilgi satırları ("Haberlere göre…") → beyaz "hayatını kaybetti."
- Altta kalp monitörü çizgisi; "hayatını kaybetti"de kırmızıya dönüp düzleşir.
- Kapanış: bilgi satırları silinir, ad küçük kalır, dev serif italik "Daha kaç ölüm?"; son 0,9 sn karartma.
- Yazılar yüzün üstüne gelmez.

Kart (1080x1350): aynı düzen tek görselde – üstte başlık, ortada fotoğraf, altta ad, bilgi, "Daha kaç ölüm?".
```
### 3. Görsel talimatı
```
Arka plan görseli gerekmez. Yalnızca kullanıcının gönderdiği gerçek fotoğraf: siyah-beyaz, kontrast 1,08, yumuşak kenar maskesi, alt kısım siyaha kararır. Yapay zekâ ile yüz üretilmez.
Kapak: 0. kare ya da anma kartı (1080x1350).
```
### 4. Paylaşım
**Instagram / TikTok / YouTube açıklaması:**
```
Cezaevinde bir ölüm daha. 🖤
[meslek] [Ad Soyad] ([yaş]), haberlere göre [süre] [cezaevi]'nde tutuklu bulunuyordu. [ölüm koşulu]. [aile].
[tek cümle hayat özeti]
Daha kaç ölüm?
Allah rahmet eylesin, ailesine sabır versin.
```
**X (Twitter):**
```
Cezaevinde bir ölüm daha.
[meslek] [Ad Soyad] ([yaş]), haberlere göre [olay özeti]. [aile].
Daha kaç ölüm?
```
**Hashtag'ler (sadece açıklamada, videoda değil):** `#[AdSoyad] #KHK #Adalet #İnsanHakları #HastaTutsaklar`

### 5. Müzik / ses
Sentez ses yatağı: D minör alçak drone, kalp atışı, monitör bip → düz ton → sessizlik, 'Daha kaç ölüm?'de çan + alçak boom. Seslendirmeli sürümde yatak %35. ElevenLabs v3 duygu etiketleri: [sad] [slowly] [softly] [voice breaking] [long pause] [sighs] [quietly, with restrained anger]; metin tek paragraf. Konuşma: highpass + kompresör, -16 LUFS. Müzik: -16 dB, konuşma altında ducking (sidechain). Efekt: kesimlerde hafif whoosh, vurguda alçak boom. Toplam: -14 LUFS, tepe -1,5 dB, 48 kHz.

### 6. Diğer
Kontrol listesi: bilgiler haberle aynı ve "haberlere göre" diye atfedildi mi? · hook ilk karede mi? · EKG çizgisi yazıların üstüne binmiyor mu? · seslendirmenin ilk kelimesi kesilmedi mi? · videoda hashtag yok mu?
Not: ad seslendirmede söylenince belirir; isim bandının baştan sona kalması istenirse ad 0. kareden gösterilir.
