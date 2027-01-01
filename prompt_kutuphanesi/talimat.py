import csv
OUT = "/home/user/Deutschlernen/prompt_kutuphanesi/"
COLS = ['ad','durum','platform','format','yon','sure','yayin_tarihi','baglanti','etiketler','gorsel_prompt','video_prompt','negatif_prompt','diger_prompt','arac','aciklama','hashtagler','muzik','notlar']
P = "Instagram Reels; TikTok; YouTube Shorts"
ORTAK_KURAL = "Her zaman: ilk karede hook · hızlı akış · ses 48 kHz · videoda hashtag yok · isim bandı baştan sona ekranda · yazılar yüzü kapatmaz · iddialar konuşmacıya atfedilir · açık muhalif hesap değilse başlıklar tarafsız · netleşmeyen kelimeler sorulur · eski kayıtta SON DAKİKA/CANLI yazılmaz."
KAPAK = lambda tarz, detay: f"""{tarz} tarzında bu videonun kapak görselini hazırla.
Boyut: 1080x1920 (dikey). Ayrıca X için 1600x900 yatay sürüm.
Kare: konuşmacının yüzünün net göründüğü, ağzı kapalı ya da vurgulu konuştuğu bir kare seç.
Başlık: [kapak başlığı] (boş bırakırsam videonun hook'unu kullan).
{detay}
Yüz yazıyla kapanmasın; yapay zekâ ile yüz üretme, sadece videodan gerçek kare kullan."""
SES = "Konuşma: highpass + kompresör, -16 LUFS. Müzik: -16 dB, konuşma altında ducking (sidechain). Efekt: kesimlerde hafif whoosh, vurguda alçak boom. Toplam: -14 LUFS, tepe -1,5 dB, 48 kHz."

D = [
dict(no="1", ad="Tasarım 1 – Bantlı Tarz", durum="Hazır", sure="45", etiketler="Bantlı tarz; TBMM; Meclis konuşması; ciddi",
 ton="Ciddi, sade; her hesapta güvenle kullanılır.",
 claude="""Bantlı tarzda hazırla.
Video: [dosya]
Başlangıç/bitiş: [ör. "Teşekkürler Sayın Başkan"dan sonra başlat]
Konuşmacı: [Ad Soyad – Parti, İl Milletvekili]
Süre: [uzun ~45 sn / kısa ~15-20 sn / ikisi de]
Açılış hook'u: [üst satır / alt satır veya boş]
Damga kelimesi: [ör. UYGULANMIYOR veya boş]
Ton: [tarafsız / muhalif hesap için sert]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Bantlı):
- Format: 9:16, 1080x1920, 30 fps.
- 0. kare: üst siyah bantta 2 satır hook (üst beyaz, alt sarı #F5C828), altında ince kırmızı çizgi. Konuşma doğrudan en güçlü cümleyle başlar.
- Konuşmacı ortada kare pencerede; her kesimde %5 punch-in zoom; cümle aralarındaki boşluklar ~0,3 sn'ye kısaltılır.
- Üst başlık her 4-8 sn'de konuşmaya göre değişir (0,2 sn fade).
- Sol altta sürekli isim bandı: koyu kutu, kırmızı dikey çizgi, ad beyaz, parti/il sarı.
- Alt siyah bantta büyük kalın altyazı (en fazla 2 satır), kilit kelimeler sarı.
- Kritik cümlede kırmızı eğik damga + alçak boom.
- Son 2-3 sn: siyah zemin, tırnak içinde alıntı + "— Ad Soyad, TBMM" + "Kaynak: TBMM Genel Kurulu kaydı"; son 0,3 sn karartma.
- En altta sarı ilerleme çubuğu.""",
 gorsel=KAPAK("Bantlı", "Düzen: üstte siyah bant, 2 satır kalın başlık (beyaz + sarı), altında kırmızı çizgi; ortada kare; sol altta isim bandı."),
 negatif="", araclar="Claude Code (Python + ffmpeg)",
 aciklama="""[Ad Soyad], TBMM Genel Kurulu'nda [konu] hakkında konuştu:
"[en güçlü alıntı]"
[1-2 cümle bağlam; rakam ve iddialar konuşmacıya atfedilerek: "...dedi", "...ifade etti"]
Siz ne düşünüyorsunuz? Yorumlara yazın.""",
 x="""[Ad Soyad] TBMM'de: "[en güçlü alıntı]"
[tek cümle bağlam]""",
 hashtag="#TBMM #Meclis #[konu] #hukuk #adalet",
 muzik="Hafif, gergin enstrümantal; konuşma altında kısık. " + SES,
 diger="""Kontrol listesi: hook ilk karede mi? · isim/parti doğru mu? · netleşmeyen kelime işaretlendi mi? · kesimlerde kelime kırpılmış mı? · ses 48 kHz mi? · videoda hashtag yok mu?
Kısa versiyon: tek bir vakaya/cümleye odaklan, 15-20 sn, aynı hook kuralı.""",
 notlar="Üst siyah bant + 2 satır başlık (beyaz/sarı #F5C828), kırmızı çizgi. Kare pencerede konuşmacı. Sürekli isim bandı. Alt siyah bantta büyük altyazı, kilit kelime sarı. Kırmızı damga. Kapanış alıntı kartı + kaynak. Sarı ilerleme çubuğu."),
dict(no="2", ad="Tasarım 2 – Haber Tarzı", durum="Hazır", sure="45", etiketler="Haber tarzı; TBMM; Meclis konuşması; sansasyonel",
 ton="Sansasyonel, hızlı; televizyon haber kuşağı hissi.",
 claude="""Haber tarzında hazırla.
Video: [dosya]
Başlangıç/bitiş: [...]
Konuşmacı: [Ad Soyad – Parti, İl Milletvekili]
Süre: [uzun ~45 sn / kısa ~15-20 sn / ikisi de]
Manşetler: [sırayla istediğin manşetler veya boş]
Kayan bant metni: [veya boş]
Ton: [tarafsız / muhalif hesap için sert]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Haber):
- Format: 9:16, 1080x1920, 30 fps.
- Üstte yanıp sönen kırmızı GÜNDEM etiketi + beyaz TBMM KAYDI etiketi; altında sürekli isim bandı (beyaz kutuda AD SOYAD, koyu kutuda parti/il).
- Konuşmacı tam genişlikte; yüzün üstüne büyük yazı konmaz.
- Altta kelime kelime yanan büyük altyazı (2-3 kelimelik gruplar; aktif kelime sarı kutuda, vurgulu kelime kırmızı kutuda).
- Alt üçte birde haber kuşağı: kırmızı etiket (ör. MECLİS'TE KHK TARTIŞMASI) + beyaz manşet kutusu, siyah metin, alt kenar kırmızı. 0. karede ilk manşet görünür.
- Manşet her bölümde değişir: kırmızı çapraz geçiş şeridi + whoosh + boom, kutu soldan açılır.
- En altta koyu kayan haber bandı, solda sarı GÜNDEM bloğu.
- Kapanış: karartılmış kare üzerinde çağrı metni + "Kaynak: TBMM Genel Kurulu kaydı".
- Eski kayıtlarda SON DAKİKA/CANLI yazılmaz.""",
 gorsel=KAPAK("Haber", "Düzen: üstte GÜNDEM + TBMM KAYDI etiketleri; altta kırmızı etiketli beyaz manşet kutusu; kayan bant görünümü."),
 negatif="", araclar="Claude Code (Python + ffmpeg)",
 aciklama="""MECLİS'TE GÜNDEM | [manşet]
[Ad Soyad] ([Parti] [İl] Milletvekili), TBMM Genel Kurulu'nda [konu] hakkında konuştu.
"[alıntı 1]"
"[alıntı 2]"
[rakam ve iddialar konuşmacıya atfedilerek]
Kaynak: TBMM Genel Kurulu kaydı""",
 x="""MECLİS'TE GÜNDEM | [manşet]
[Ad Soyad]: "[alıntı]\"""",
 hashtag="#TBMM #Meclis #Gündem #[konu]",
 muzik="Haber kuşağı hissi veren gergin enstrümantal; manşet değişiminde whoosh + boom. " + SES,
 diger="""Kontrol listesi: manşetler konuşmacının sözüyle uyumlu mu? · tırnak içi alıntılar birebir mi? · kayıt eskiyse "SON DAKİKA/CANLI" yok mu? · yüz açık mı? · isim bandı sürekli mi?
Kısa versiyon: tek manşet, 15-20 sn.""",
 notlar="Kırmızı GÜNDEM + TBMM KAYDI etiketleri, sürekli isim bandı. Tam genişlik video. Kelime kelime yanan altyazı. Kırmızı etiket + beyaz manşet kutusu. Kayan haber bandı (sarı GÜNDEM bloğu). Kırmızı çapraz geçiş. Yüzü kapatan büyük yazı yok."),
dict(no="3", ad="Tasarım 3 – Dosya Tarzı", durum="Hazır", sure="50", etiketler="Dosya tarzı; TBMM; Meclis konuşması; belgesel",
 ton="Belgesel, ağırbaşlı, düşündüren.",
 claude="""Dosya tarzında hazırla.
Video: [dosya]
Başlangıç/bitiş: [...]
Konuşmacı: [Ad Soyad – Parti, İl Milletvekili]
Süre: [uzun ~50 sn / kısa ~15-20 sn / ikisi de]
Şema: [süreç: A → B → C → D / yıllar: 1960 → 1980 → 2016 / boş: sen seç]
Açılış hook'u: [üst satır / alt satır veya boş]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Dosya):
- Format: 9:16, 1080x1920, 30 fps.
- Zemin: krem gazete kâğıdı (#F3EEE4), hafif doku; üstte çift çizgili "MECLİS KÜRSÜSÜ" başlığı (serif).
- 0. kare: 2 satır serif manşet; üst satır koyu mürekkep (#1C1A18), alt satır kırmızı italik + soldan çizilen kırmızı alt çizgi.
- Ortada beyaz çerçeveli, gölgeli video; çerçevede kırmızı "TBMM · GENEL KURUL" etiketi, sol altta serif isim bandı.
- Altyazı: daktilo gibi kelime kelime yazılır; kilit kelimeler sarı fosforlu kalemle işaretlenir.
- Altta şema: süreç (ör. KHK ile ihraç → Beraat → 10 yıl → Özür·İade·Tazmin?) ya da yıl çizelgesi; adımlar konuşmacı söyledikçe kırmızı yanar.
- Manşet bölümlere göre değişir; yakın/geniş kadraj dönüşümlü.
- Kapanış: kâğıt zeminde serif alıntı + "— Ad Soyad" + "Kaynak: TBMM Genel Kurulu kaydı".""",
 gorsel=KAPAK("Dosya", "Düzen: krem kâğıt zemin, 'MECLİS KÜRSÜSÜ' serif başlık, 2 satır serif manşet (koyu + kırmızı italik, kırmızı alt çizgi), beyaz çerçeveli kare."),
 negatif="", araclar="Claude Code (Python + ffmpeg)",
 aciklama="""[Ad Soyad], TBMM kürsüsünden [konu] meselesini anlattı.
[Süreç/yıllar: ör. İhraç → beraat → 10 yıl… cümlesiyle 1-2 satır bağlam]
"[en düşündürücü alıntı]"
Bu dosya kapanmadı. Siz ne düşünüyorsunuz?
Kaynak: TBMM Genel Kurulu kaydı""",
 x="""[Ad Soyad] TBMM'de [konu]: "[alıntı]"
[süreç tek satır: A → B → C]""",
 hashtag="#TBMM #Meclis #[konu] #hukuk #insanhakları",
 muzik="Sakin, düşündüren piyano/ambiyans; konuşma altında kısık; daktilo efekti yok (dikkat dağıtır). " + SES,
 diger="""Kontrol listesi: şema adımları konuşmadaki sırayla mı yanıyor? · yıllar/rakamlar doğrulandı mı? · alıntılar birebir mi? · altyazı taşmıyor mu?
Şema önerisi yoksa: konuşmadaki tarih, rakam veya süreç adımlarından 3-5 düğüm çıkar.""",
 notlar="Krem kâğıt zemin, MECLİS KÜRSÜSÜ başlığı. Serif manşet (koyu + kırmızı italik, alt çizgi). Beyaz çerçeveli gölgeli video, çerçevede isim. Daktilo altyazı + fosforlu kalem. Altta süreç şeması/yıl çizelgesi. Serif alıntı kapanışı."),
dict(no="4", ad="Tasarım 4 – Çember Tarzı", durum="Fikir", sure="50", etiketler="Çember tarzı; TBMM; Meclis konuşması; duygusal; sinematik",
 ton="Duygusal, sinematik; görsellerle anlatım.",
 claude="""Çember tarzında hazırla.
Video: [dosya]
Başlangıç/bitiş: [...]
Konuşmacı: [Ad Soyad – Parti, İl Milletvekili]
Süre: [uzun ~50 sn / kısa ~20 sn / ikisi de]
Açılış başlığı: [ör. MAZLUMUN AHI / DEVİRİR ŞAHI veya boş]
İngilizce altyazı: [evet / hayır]
Alıntı etiketi: ["… sözleri" + hangi cümleler]
Görseller: [gönderiyorum / sahne listesi çıkar, ben üreteyim / görselsiz]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Çember):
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
Yavaş, sinematik dolly-in; [sahne, ör. boş bir amfide tozlu kürsü], loş sıcak ışık, toz zerreleri, insansız, 5 sn, 9:16, gerçekçi, film grenli.""",
 gorsel="""Arka plan görseli (ChatGPT / Gemini), her sahne için ayrı:
Sinematik, belgesel tarzı dikey (9:16) fotoğraf: [sahne]. İnsansız ya da yalnızca arkadan görünen tanınmaz figür. Loş, sıcak-soğuk kontrast ışık, hafif film grenli, gerçekçi, sığ alan derinliği. Kompozisyonun ortası sade bırakılsın (üstüne yuvarlak çerçeve gelecek). Yazı, logo, tanınabilir yüz yok.

Sahne örnekleri: gece boş bir çalışma masası · boş yemek masası · boş bir üniversite amfisi · kalabalık sokakta arkası dönük yalnız adam · tozlu arşivde yığılmış dosyalar · uzun okul koridoru · boş sınıf ve kara tahta.

""" + KAPAK("Çember", "Düzen: koyu atmosferik arka plan, ortada turuncu-turkuaz halkalı daire içinde konuşmacı, üstte dev dar harfli başlık (beyaz + turuncu)."),
 negatif="yazı, harf, logo, filigran, tanınabilir yüz, gerçek kişi, ünlü, bayrak, parti sembolü, kan, şiddet, silah, abartılı doygun renk, çizgi film, 3D render görünümü",
 araclar="ChatGPT; Gemini; Runway; Kling; Claude Code (Python + ffmpeg)",
 aciklama="""[açılış başlığı, ör. "Mazlumun ahı devirir şahı."]
[Ad Soyad], TBMM'de [konu] hakkında konuştu.
"[duygusal alıntı]"
[1-2 cümle insan hikâyesi bağlamı, konuşmacıya atfedilerek]
Bu konuşmayı izleyin ve paylaşın.
EN: "[alıntının İngilizcesi]" – [Ad Soyad], Turkish Parliament""",
 x="""[Ad Soyad] TBMM'de: "[duygusal alıntı]"
EN: "[İngilizcesi]\"""",
 hashtag="#TBMM #KHK #[konu] #insanhakları #HumanRights #Turkey",
 muzik="Duygusal, yavaş sinematik müzik (piyano + yaylılar); vurgu cümlelerinde müzik kısılır ya da durur. " + SES,
 diger="""Kontrol listesi: görsellerde tanınabilir yüz/gerçek kişi yok mu? · İngilizce çeviri doğru mu? · alıntı etiketi doğru kişiye mi? · daire konuşmacının yüzünü kesmiyor mu?
Görsel yoksa: video karesinden bulanık, koyu arka plan kullanılır (daha sade sonuç).""",
 notlar="Dev dar harfli açılış (beyaz + turuncu #F58C1E). Daire içinde konuşmacı, turuncu-turkuaz halkalar. Kelimeye göre değişen atmosferik arka plan. Vurguda tam ekran. Sürekli isim bandı (turuncu çizgi). Altyazı + turkuaz İngilizce çeviri. Mor alıntı etiketi, uçuşan soru işaretleri."),
dict(no="5", ad="Tasarım 5 – Tuğla & Harita Tarzı", durum="Hazır", sure="55", etiketler="Tuğla & Harita; ortak açıklama; baro; kurumsal bildiri; seslendirme; karusel",
 ton="Ağırbaşlı, kurumsal; ortak açıklamaları (barolar, STK'lar, meslek odaları) videoya ve karusele çevirir.",
 claude="""Tuğla & Harita tarzında hazırla.
Açıklama: [görseller / metin / bağlantı]
İmzacılar: [ör. 60 baro – liste görselde]
Kişi / dosya: [ör. Tayfun Kahraman – Gezi davası]
İstediklerim: [video uzun ~55 sn / kısa ~25 sn / karusel 5 slayt / hepsi]
Seslendirme: [metni sen yaz, ben ElevenLabs'ta okutayım / ses dosyası gönderiyorum / sessiz]
Arka plan görselleri: [prompt yaz, ben üreteyim / gönderiyorum / görselsiz]
Ton: [tarafsız / muhalif hesap için sert]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Tuğla & Harita):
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
5) Lacivert: "İMZALAYAN [SAYI] [KURUM]" + küçük harita + adları yazılı tuğla duvar""",
 gorsel="""Arka plan görselleri (ChatGPT / Gemini), her biri ayrı, dikey 9:16, hepsi lacivert + tuğla kırmızısı paletinde:
1. Açılış/kapanış: Sinematik, belgesel tarzı dikey (9:16) fotoğraf: loş bir odada ahşap askıda asılı duran boş, siyah bir Türk avukat cübbesi; yakası kırmızı, arka planda eski tuğla duvar. Tek bir yandan gelen sıcak, düşük ışık; geri kalanı koyu lacivert gölge. Hafif film greni, sığ alan derinliği, gerçekçi doku. İnsan yok. Üst üçte bir sade ve koyu bırakılsın.
2. Zaman çizelgesi: Sinematik dikey (9:16) fotoğraf: eski bir adliye binasının uzun, loş koridorunun sonunda kapalı, ağır, iki kanatlı ahşap kapı. Mermer zemin, soğuk lacivert tonlar, kapının altından sızan ince sıcak ışık. İnsansız. Üst ve alt kısımlar koyu ve sade.
3. Kanun maddesi: Sinematik dikey (9:16) yakın çekim: koyu ahşap masada açık duran kalın, eski bir kanun kitabı, yanında hâkim tokmağı. Masa lambasından sıcak ışık; arka plan koyu lacivert ve bulanık. Sayfalardaki yazı okunmaz. İnsan yok.
4. Talepler: Sinematik dikey (9:16) fotoğraf: alacakaranlıkta yeni örülmüş kırmızı-kahve tuğla duvar, hafif alt açı, en üst sıra yarım kalmış. Koyu lacivert gökyüzü, yandan sıcak son ışık. İnsan yok.
5. Vurgu (isteğe bağlı): Sütunlu adliye binası önünde tokmak ve eski dosya yığını, sıcak yan ışık, sığ alan derinliği. İnsan yok.

Kapak: videonun 0. karesi (hook) ya da karuselin 1. slaytı kullanılır. Kişi fotoğrafı yalnızca kullanıcının gönderdiği gerçek fotoğraftan; yapay zekâ ile yüz üretilmez.""",
 negatif="yazı, harf, logo, filigran, insan, yüz, el, tanınabilir kişi, bayrak, parti sembolü, Adalet heykeli, abartılı doygun renk, çizgi film, 3D render görünümü, kan, şiddet, kelepçe, parmaklık",
 araclar="Claude Code (Python + ffmpeg); ElevenLabs; ChatGPT; Gemini",
 aciklama="""[SAYI] [kurum] aynı metnin altına imza attı: "[açıklama başlığı]"
Ortak açıklamaya göre [olay özeti, tarihlerle].
[Kurumlar], [kanun maddesi]ni hatırlatıyor: [madde özeti]. Açıklamaya göre "[güçlü alıntı]".
Taleplerin özeti:
1. [talep]
2. [talep]
3. [talep]
Kaynak: İmzacı [SAYI] [kurum]un ortak açıklaması.""",
 x="""[SAYI] [kurum] tek sesle: "[açıklama başlığı]"
Açıklamaya göre [1-2 cümle olay özeti, tarihlerle].
[Kanun maddesi]: [kısa özet].""",
 hashtag="#hukukdevleti #AnayasaMahkemesi #AYM #AİHM #baro #[kişi] #adalet #insanhakları",
 muzik="Alçak, gergin, ağırbaşlı sinematik alt yapı (melodisi belirgin olmayan); damga ve kapanışta alçak boom, sahne geçişlerinde whoosh. Seslendirme: ElevenLabs, ciddi haber spikeri tonu (Stability ~50), metin tek paragraf, sayılar yazıyla. " + SES,
 diger="""Kontrol listesi: tarihler ve sayılar açıklamayla aynı mı? · imzacı listesi eksiksiz mi (harita + tuğla)? · her iddia "açıklamaya göre / barolara göre" diye atfedildi mi? · açıklamada olmayan bilgi eklenmedi mi? · seslendirme ile altyazı birebir mi (ASR ile kontrol)? · kişi fotoğrafı varsa gerçek mi?
Paylaşım: video Reels/TikTok/Shorts'a, karusel Instagram ve X'e; ikisi ayrı gönderi.
Kısa versiyon kuralı: ~25 sn; hook, harita, en kritik olay + damga, tek kanun maddesi, tek çağrı kartı.""",
 notlar="İmzacı kurumlar = tuğlalar; il haritası yanar, tuğlalar duvarı örer. Lacivert + tuğla + altın + krem. Sürekli kaynak bandı (isim bandı yerine). Seslendirmeye kilitli sahneler; damga, fosforlu madde, tuğla talep kartları. Örnek: Barolardan ortak açıklama (Tayfun Kahraman), Aralık 2026."),
dict(no="6", ad="Tasarım 6 – Kapı Tarzı", durum="Hazır", sure="43", etiketler="Kapı tarzı; ortak açıklama; baro; duygusal; kinetik yazı; seslendirme",
 ton="Duygusal, sinematik; tek bir metafor (kapalı kapı) üzerinden bekleyişi ve uygulanmayan kararları anlatır.",
 claude="""Kapı tarzında hazırla.
Konu: [açıklama / karar / dosya – görsel, metin ya da bağlantı]
Kişi / dosya: [ör. Tayfun Kahraman – Gezi davası]
Metafor cümlesi: [ör. "Kapı yine açılmadı." veya boş: sen seç]
Sayaç: [ör. 1.600+ gün veya boş]
Süre: [uzun ~43-49 sn / kısa ~24 sn / ikisi de]
Seslendirme: [sessiz (sentez ses yatağı) / metni sen yaz, ben ElevenLabs'ta okutayım / ses dosyası gönderiyorum]
Arka plan görselleri: [gönderiyorum / prompt yaz]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Kapı):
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
- Kısa sürüm (~24 sn): hook → sayaç → tek tarih → madde → sayı maskesi → kapanış.""",
 gorsel="""Arka plan görselleri (ChatGPT / Gemini), dikey 9:16, insansız:
1. Kapalı kapı: Sinematik dikey (9:16) fotoğraf: eski bir adliye koridorunun sonunda kapalı, ağır, iki kanatlı ahşap kapı; kapının altından sızan ince sıcak ışık, soğuk lacivert tonlar, film greni, insansız.
2. Cübbe: loş odada askıda boş avukat cübbesi, yandan sıcak ışık, koyu zemin.
3. Kanun kitabı + tokmak: koyu masada açık kitap, masa lambası ışığı, yazılar okunmaz.
Kapak: videonun 0. karesi (kapı + hook cümlesi).""",
 negatif="yazı, harf, logo, filigran, insan, yüz, el, tanınabilir kişi, bayrak, parti sembolü, Adalet heykeli, abartılı doygun renk, çizgi film, 3D render görünümü, kan, şiddet",
 araclar="Claude Code (Python + ffmpeg + numpy ses sentezi); ElevenLabs; ChatGPT; Gemini",
 aciklama="""İki kez "hakkı ihlal edildi" denildi. Kapı yine açılmadı.
[Kişi], [açıklamaya göre süre] özgürlüğünden yoksun.
[Kurumlar], [kanun maddesi]ni hatırlatıyor: "[alıntı]"
Kaynak: [açıklama]""",
 x="""İki kez "hakkı ihlal edildi" denildi. Kapı yine açılmadı.
[Kişi]: [N]+ gün. [Kurumlara göre] [tek cümle özet].
"[alıntı]" """,
 hashtag="#hukukdevleti #AnayasaMahkemesi #AYM #baro #[kişi] #adalet #insanhakları",
 muzik="Sessiz sürüm: numpy ile sentez yatak – A minör drone, hızlanan tik-tak, kalp atışı, çan notaları, kritik anlarda alçak boom. Sesli sürüm: aynı yatak %35'e kısılır, seslendirme önde. ElevenLabs: alçak, yavaş, kırgın ton; metin tek paragraf. " + SES,
 diger="""Kontrol listesi: hook ilk karede mi? · sayaç ve tarihler kaynakla aynı mı? · her iddia kaynağa atfedildi mi? · sesli sürümde yazılar seslendirmeyle eş zamanlı mı (ASR ile kontrol)? · videoda hashtag yok mu?
Kısa versiyon kuralı: ~24 sn; hook, sayaç, tek tarih + "Kapı açılmadı", madde, kapanış.""",
 notlar="Tek metafor: kapalı kapı. Siyah zemin + serif kinetik yazı, kırmızı 'Kapı açılmadı' vurguları, gün sayacı + tik-tak, sayı maskesi içinde imzacı adları. Sessiz ve sesli (ElevenLabs) sürüm. Örnek: Barolar ortak açıklaması (Tayfun Kahraman), Aralık 2026."),
dict(no="7", ad="Tasarım 7 – Nöbet (Anma) Tarzı", durum="Hazır", sure="53", etiketler="Nöbet tarzı; anma; KHK; cezaevi; duygusal; sitem; seslendirme",
 ton="Hüzünlü, ağır; bir kaybı hayat hikâyesiyle anlatır, sonunda karar vericilere yönelik partisiz bir sitemle biter.",
 claude="""Nöbet (anma) tarzında hazırla.
Kişi: [Ad Soyad, meslek, yaş, aile]
Olay: [haber metni / bağlantı]
Fotoğraf: [gönderiyorum – gerçek fotoğraf]
Seslendirme: [metni sen yaz, ben ElevenLabs'ta okutayım / ses dosyası gönderiyorum]
Arka plan görselleri: [prompt yaz, ben üreteyim / gönderiyorum / görselsiz: siyah zemin + fotoğraf]
Süre: [~50 sn]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Nöbet):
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
- Geçişler siyaha 0,15-0,35 sn; arka planlar yavaş zoom + vinyet; film greni.""",
 gorsel="""Arka plan görselleri (ChatGPT / Gemini), her biri ayrı, dikey 9:16, insansız:
1. Şapka: Sinematik, belgesel tarzı dikey (9:16) fotoğraf: loş, boş bir odada eski ahşap masanın üzerinde duran beyaz tepeli, siyah siperlikli resmi bir üniforma şapkası; yanında soğumuş bir çay bardağı. Pencereden süzülen soğuk mavi ışık, gerisi karanlık. Hafif film greni, sığ alan derinliği, insan yok, yazı ve logo yok.
2. Cezaevi koridoru: loş cezaevi koridoru, demir kapılar, parmaklıklı küçük pencereden tek ışık huzmesi, toz zerreleri, soğuk gri-mavi, insansız.
3. Hastane koridoru: gece, boş ve uzun hastane koridoru, titreyen floresan ışıklar, sonda kapalı kapı, soğuk yeşilimsi tonlar, insansız.
4. Bekleyen kapı: akşam, sade bir evin aralık giriş kapısı, içeriden sıcak sarı ışık, ıslak taş zemin, hafif yağmur, kimse yok.
5. Karanfil: koyu zemin üzerinde tek kırmızı karanfil, yağmur damlaları, yumuşak yan ışık, arka plan karanlık.
Kişi fotoğrafı: yalnızca kullanıcının gönderdiği gerçek fotoğraf, siyah-beyaz + yumuşak kenar; yapay zekâ ile yüz üretilmez.
Kapak: 0. kare (fotoğraf + CEZAEVİNDE / BİR ÖLÜM DAHA).""",
 negatif="insan, yüz, el, tanınabilir kişi, yazı, harf, logo, filigran, bayrak, parti sembolü, kan, şiddet, abartılı doygun renk, çizgi film, 3D render görünümü",
 araclar="Claude Code (Python + ffmpeg + numpy ses sentezi); ElevenLabs; ChatGPT; Gemini",
 aciklama="""Cezaevinde bir ölüm daha. 🖤
[meslek] [Ad Soyad] ([yaş]), haberlere göre [süre] [cezaevi]'nde tutuklu bulunuyordu. [ölüm koşulu]. [aile].
Daha kaç ölüm?
Allah rahmet eylesin, ailesine sabır versin.""",
 x="""Cezaevinde bir ölüm daha.
[meslek] [Ad Soyad] ([yaş]), haberlere göre [olay özeti]. [aile].
Daha kaç ölüm?""",
 hashtag="#[AdSoyad] #KHK #Adalet #İnsanHakları #HastaTutsaklar",
 muzik="Sentez ses yatağı (%35): D minör alçak drone, cezaevinde saat tıkırtısı, hastanede monitör bip → düz ton → sessizlik, sitemde kalp atışı, isim ve kapanışta çan; 'susanlar', 'son verin' ve 'Daha kaç ölüm?'de alçak boom. Seslendirme: ElevenLabs, alçak, yavaş, kırgın ton (Stability 35-40, hız 0,9; v3'te [sad] [pause] [voice breaking] gibi duygu etiketleri), metin tek paragraf. " + SES,
 diger="""Kontrol listesi: yaş/ceza/cezaevi bilgisi haberle aynı mı ve "haberlere göre" diye atfedildi mi? · kanıtlanmamış ölüm nedeni yazılmadı mı? · tarih bilinmiyorsa "bugün" kullanılmadı mı? · sitem partisiz mi? · seslendirmenin ilk kelimesi kesilmedi mi (ASR ile)? · fotoğraf gerçek mi? · yapay zekâ etiketi açık mı?
Kısa versiyon: Tasarım 8 (Anma Kartı) kullanılır.""",
 notlar="Polisin 'nöbet'i metaforu. Siyah-beyaz gerçek fotoğraf, 5 insansız arka plan (şapka, cezaevi, hastane, kapı, karanfil), EKG çizgisinin düzleşmesi, partisiz sitem bölümü, 'Daha kaç…' soruları. Örnek: Lokman Hekim Cinan, Aralık 2026."),
dict(no="8", ad="Tasarım 8 – Anma Kartı Tarzı", durum="Hazır", sure="23", etiketler="Anma kartı; anma; KHK; kısa video; görsel kart; seslendirme",
 ton="Sade, saygılı; tek bir anma kartını kısa videoya çevirir (seslendirmeli ya da seslendirmesiz).",
 claude="""Anma kartı tarzında hazırla.
Kişi: [Ad Soyad, meslek, yaş, aile]
Olay: [haber metni / bağlantı]
Fotoğraf: [gönderiyorum – gerçek fotoğraf]
İstediklerim: [kart 1080x1350 / video ~15 sn sessiz / video seslendirmeli ~23 sn / hepsi]
Seslendirme: [metni sen yaz (duygu etiketli) / ses dosyası gönderiyorum]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Anma Kartı):
- Format: 9:16, 1080x1920, 30 fps; seslendirmeli sürümde yazılar seslendirmeye kilitli.
- Siyah zemin + film greni; sağ üstte siyah yas kurdelesi.
- 0. kare (hook): üstte "CEZAEVİNDE" (beyaz) / "BİR ÖLÜM DAHA" (kırmızı), ortada yarı görünür siyah-beyaz fotoğraf (1,5 sn'de tam görünür, baştan sona yavaş yakınlaşma).
- Fotoğraf altında: ad (beyaz serif) → "meslek · yaş · aile" (sıcak krem) → gri bilgi satırları ("Haberlere göre…") → beyaz "hayatını kaybetti."
- Altta kalp monitörü çizgisi; "hayatını kaybetti"de kırmızıya dönüp düzleşir.
- Kapanış: bilgi satırları silinir, ad küçük kalır, dev serif italik "Daha kaç ölüm?"; son 0,9 sn karartma.
- Yazılar yüzün üstüne gelmez.

Kart (1080x1350): aynı düzen tek görselde – üstte başlık, ortada fotoğraf, altta ad, bilgi, "Daha kaç ölüm?".""",
 gorsel="""Arka plan görseli gerekmez. Yalnızca kullanıcının gönderdiği gerçek fotoğraf: siyah-beyaz, kontrast 1,08, yumuşak kenar maskesi, alt kısım siyaha kararır. Yapay zekâ ile yüz üretilmez.
Kapak: 0. kare ya da anma kartı (1080x1350).""",
 negatif="",
 araclar="Claude Code (Python + PIL + ffmpeg + numpy ses sentezi); ElevenLabs",
 aciklama="""Cezaevinde bir ölüm daha. 🖤
[meslek] [Ad Soyad] ([yaş]), haberlere göre [süre] [cezaevi]'nde tutuklu bulunuyordu. [ölüm koşulu]. [aile].
[tek cümle hayat özeti]
Daha kaç ölüm?
Allah rahmet eylesin, ailesine sabır versin.""",
 x="""Cezaevinde bir ölüm daha.
[meslek] [Ad Soyad] ([yaş]), haberlere göre [olay özeti]. [aile].
Daha kaç ölüm?""",
 hashtag="#[AdSoyad] #KHK #Adalet #İnsanHakları #HastaTutsaklar",
 muzik="Sentez ses yatağı: D minör alçak drone, kalp atışı, monitör bip → düz ton → sessizlik, 'Daha kaç ölüm?'de çan + alçak boom. Seslendirmeli sürümde yatak %35. ElevenLabs v3 duygu etiketleri: [sad] [slowly] [softly] [voice breaking] [long pause] [sighs] [quietly, with restrained anger]; metin tek paragraf. " + SES,
 diger="""Kontrol listesi: bilgiler haberle aynı ve "haberlere göre" diye atfedildi mi? · hook ilk karede mi? · EKG çizgisi yazıların üstüne binmiyor mu? · seslendirmenin ilk kelimesi kesilmedi mi? · videoda hashtag yok mu?
Not: ad seslendirmede söylenince belirir; isim bandının baştan sona kalması istenirse ad 0. kareden gösterilir.""",
 notlar="Tek kart → kısa video. Siyah zemin, siyah-beyaz gerçek fotoğraf, yas kurdelesi, EKG düzleşmesi, 'Daha kaç ölüm?' kapanışı. Sessiz (15 sn) ve seslendirmeli (23 sn) sürüm. Örnek: Lokman Hekim Cinan, Aralık 2026."),
]


# ---------- Tasarım 9–16 (yeni örnekler, Aralık 2026) ----------
KAPAK_N = lambda tarz, detay: f"""{tarz} tarzında bu videonun kapak görselini hazırla.
Boyut: 1080x1920 (dikey). Ayrıca X için 1600x900 yatay sürüm.
{detay}
Konuşmacı varsa yalnızca videodan gerçek kare kullan; yapay zekâ ile yüz üretme; yüz yazıyla kapanmasın. "Temsili görsel" yazısı konmaz."""
ORNEK = "Örnek kare: prompt_kutuphanesi/tasarim_{n}_{k}.png (üretici: ornek_tasarimlar/ornekler.py)."
D += [
dict(no="9", ad="Tasarım 9 – Tutanak Tarzı", durum="Örnek", sure="40", etiketler="Tutanak; resmî kayıt; ortak açıklama; talepler; daktilo; ciddi",
 ton="Resmî, soğukkanlı; açıklamayı bir kayıt belgesi gibi sunar.",
 claude="""Tutanak tarzında hazırla.
Konu: [açıklama / karar / talepler]
Taraf ve tarih: [ör. 60 baro, 21 Aralık 2026]
Kaynak: [kurum / bağlantı]
Maddeler: [talepler veya bulgular]
Damga metni: [ör. ORTAK AÇIKLAMA]
Ses: [seslendirme dosyası / metni sen yaz / sessiz]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Tutanak):
- Format: 9:16, 1080x1920, 30 fps; seslendirmeye kilitli.
- Zemin: kirli beyaz kâğıt dokusu, çift ince çerçeve; yazı tipi daktilo (Courier Prime).
- 0. kare (hook): başlık "KAYIT" ve konu satırı hazır; ilk madde kırmızı ile görünür.
- Üst bilgi alanı: KONU / TARAF / TARİH / KAYNAK satırları.
- Maddeler seslendirmeyle eşzamanlı harf harf yazılır (daktilo sesi, satır sonunda zil); yanıp sönen imleç.
- Kamera kâğıt üzerinde yavaşça kayar; okunan satır hafif büyür.
- Kapanış: kırmızı mürekkep damgası "küt" diye iner (alçak boom) + soru cümlesi.
- Resmî kurum logosu, "T.C." ya da gerçek belge başlığı taklit edilmez; başlık "Adalet Terazisi · Kayıt".
- İsim/kaynak satırı baştan sona görünür.""",
 gorsel=KAPAK_N("Tutanak", "Düzen: kâğıt dokusu, daktilo başlığı, 3-4 madde, eğik kırmızı damga; en güçlü madde kırmızı."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg)",
 aciklama="""[Taraf], [tarih] tarihli açıklamasında [konu] ile ilgili şu talepleri sıraladı:
1. [...]
2. [...]
"[en güçlü cümle]"
Kaynak: [kurum, tarih]""",
 x="""[Taraf]: [konu] için [N] talep. "[en güçlü cümle]"
Kaynak: [kurum, tarih]""",
 hashtag="#[konu] #HukukDevleti #Barolar #Adalet",
 muzik="Minimal piyano ya da düşük drone; daktilo tıkırtısı, satır zili, damgada alçak boom. " + SES,
 diger="""Kontrol listesi: maddeler kaynaktaki metinle birebir mi? · tarih/kurum doğru mu? · gerçek resmî belge izlenimi yaratmıyor mu? · damga kaynağa atıflı mı?
Kısa versiyon: tek madde + damga, 15 sn.
""" + ORNEK.format(n=9, k="tutanak"),
 notlar="Kirli beyaz kâğıt, Courier Prime daktilo, KONU/TARAF/TARİH/KAYNAK satırları, harf harf yazılan maddeler, kırmızı damga. Örnek içerik: 60 Baro ortak açıklaması."),
dict(no="10", ad="Tasarım 10 – Rakam Tarzı", durum="Örnek", sure="30", etiketler="Rakam; veri; infografik; çarpıcı; hasta mahpus; istatistik",
 ton="Çarpıcı, sade; hikâyeyi tek bir dev sayı taşır.",
 claude="""Rakam tarzında hazırla.
Ana sayı: [ör. 6 – hemoglobin değeri] ve kaynağı: [kim söyledi / hangi rapor]
Yan veriler: [ör. 9 gün – yemek yiyemediği süre]
Konuşmacı videosu / seslendirme: [dosya]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Rakam):
- Format: 9:16, 1080x1920, 30 fps.
- Zemin siyah (#0A0A0C), tek vurgu rengi kırmızı (#E62832), yazı Montserrat Black.
- 0. kare (hook): ekranın yarısını kaplayan dev rakam + kısa etiket (ör. HEMOGLOBİN 6'ya düştü).
- Rakam 0'dan sayarak gelir (sayaç tıkırtısı), sonra hafif nabız.
- Alt satırlar sırayla: büyük değer + küçük açıklama + dolan kırmızı çubuk.
- Konuşmacı varsa üstte küçük pencere ya da rakamlar arasında tam ekran ara; isim bandı baştan sona.
- Her rakamın altında atıf satırı: "Eşinin aktardığına göre", "… raporuna göre".
- Kapanış: tek soru cümlesi + kaynak.""",
 gorsel=KAPAK_N("Rakam", "Düzen: siyah zemin, ekranın yarısında dev beyaz rakam, kırmızı etiket, altta 2-3 satır yan veri."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg)",
 aciklama="""[Kişi/olay]: [ana sayı ve anlamı].
[kaynağa göre] [yan veriler]
"[alıntı]"
[soru]""",
 x="""[ana sayı] [anlamı]. [Kişi] için [talep]. [kaynağa göre]""",
 hashtag="#[AdSoyad] #HastaMahpuslar #YaşamHakkı",
 muzik="Gergin, ritmik pulse; sayaçta tıkırtı, rakam oturunca alçak boom. " + SES,
 diger="""Kontrol listesi: her sayı kaynağa atıflı mı? · birim doğru mu? · tıbbi değer yorumlanmadan aktarıldı mı?
Kısa versiyon: yalnız ana sayı + tek alıntı, 12-15 sn.
""" + ORNEK.format(n=10, k="rakam"),
 notlar="Siyah zemin, dev Montserrat Black rakam, kırmızı vurgu, sayaç animasyonu, dolan çubuklar, her satırda atıf. Örnek içerik: Asuman Birinci."),
dict(no="11", ad="Tasarım 11 – Manifesto Tarzı", durum="Örnek", sure="15", etiketler="Manifesto; kinetik tipografi; slogan; kapanış; kısa video",
 ton="Güçlü, net; görsel yok, yalnızca kelimeler.",
 claude="""Manifesto tarzında hazırla.
Ana cümle: [ör. YAŞAM HAKKI ERTELENEMEZ.]
Vurgulanacak kelime: [ör. ERTELENEMEZ]
Alt alıntı ve sahibi: [alıntı — Ad Soyad]
Ses: [seslendirme / yalnızca müzik]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Manifesto):
- Format: 9:16, 1080x1920, 30 fps; 10-20 sn.
- Zemin kırık beyaz (#FAF8F2), yazı siyah Anton, tek kırmızı blok vurgu.
- 0. kare (hook): ilk kelime ekranı doldurur.
- Kelimeler ritimle tek tek "çarpar" (0,12 sn ölçek 1,2→1,0 + hafif sarsıntı); vurgulu kelimenin arkasına kırmızı blok soldan açılır.
- Son kelimede ekran 2 kare siyaha döner, sonra tam cümle sabit kalır.
- Altta küçük alıntı + atıf (kişi adı) baştan sona.
- Görsel yok; istenirse son 3 sn'de konuşmacı videosuna geçilir.""",
 gorsel=KAPAK_N("Manifesto", "Düzen: kırık beyaz zemin, 3-4 satır dev Anton yazı, bir kelime kırmızı blok üzerinde beyaz, altta küçük alıntı."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg)",
 aciklama="""[ANA CÜMLE]
"[alıntı]" — [Ad Soyad]
[tek cümle bağlam]""",
 x="""[ANA CÜMLE]
"[alıntı]" — [Ad Soyad]""",
 hashtag="#[konu] #YaşamHakkı #Adalet",
 muzik="Kelimelere kilitli vuruşlu perküsyon (her kelime bir vuruş); son kelimede sessizlik + alçak boom. " + SES,
 diger="""Kontrol listesi: slogan kaynağa ya da hesaba ait mi? · alıntı birebir mi? · kelime vuruşu müzikle eşleşiyor mu?
Uzun videoların kapanış kartı olarak da kullanılabilir.
""" + ORNEK.format(n=11, k="manifesto"),
 notlar="Kırık beyaz zemin, Anton dev yazı, kırmızı blok vurgu, kelime kelime çarpma animasyonu, altta atıflı alıntı."),
dict(no="12", ad="Tasarım 12 – Mektup Tarzı", durum="Örnek", sure="35", etiketler="Mektup; el yazısı; aile; cezaevi; duygusal; seslendirme",
 ton="Duygusal, sessiz; sözler çizgili kâğıda el yazısıyla dökülür.",
 claude="""Mektup tarzında hazırla.
Metin: [aile sözleri / gerçek mektup metni – kaynağıyla]
Kimin sözleri: [Ad Soyad, yakınlık]
Ses: [konuşma videosu / seslendirme / müzik]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Mektup):
- Format: 9:16, 1080x1920, 30 fps.
- Zemin koyu ahşap masa, kenarlar vinyet; ortada hafif eğik çizgili defter kâğıdı + ataç.
- Üstte serif italik başlık (ör. "Bir eşin sözleri") ve alt satır; isim baştan sona.
- 0. kare (hook): en güçlü cümle kâğıtta yazılı hâlde.
- Cümleler el yazısıyla (Caveat) satır satır yazılır; mürekkep akışı soldan sağa maske.
- Kâğıt çok yavaş yakınlaşır ve 1-2° sallanır.
- Konuşma videosu varsa kâğıdın üstünde küçük polaroid olarak oynar.
- Altta not: "Sözler [kaynak]tan alınmıştır." Gerçek mektup değilse mektup gibi sunulmaz.
- Kapanış: imza satırı "— Ad Soyad".""",
 gorsel=KAPAK_N("Mektup", "Düzen: koyu ahşap zemin, eğik çizgili kâğıt, el yazısıyla 4-6 satır, imza; üstte serif italik başlık."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg); ElevenLabs (isteğe bağlı)",
 aciklama="""[Ad Soyad], [yakınlık] [kişi] için konuştu:
"[alıntı]"
[tek cümle bağlam]""",
 x="""[Ad Soyad]: "[alıntı]"
[tek cümle bağlam]""",
 hashtag="#[AdSoyad] #[konu] #İnsanHakları",
 muzik="Yalın piyano ya da çello; kalem cızırtısı çok düşük. Seslendirme varsa ElevenLabs tek paragraf. " + SES,
 diger="""Kontrol listesi: metin kaynaktaki sözlerle birebir mi? · gerçek mektup değilse 'sözlerinden' diye belirtildi mi? · el yazısı Türkçe karakterleri doğru gösteriyor mu?
Kısa versiyon: tek cümle + imza, 10 sn.
""" + ORNEK.format(n=12, k="mektup"),
 notlar="Ahşap masa, çizgili kâğıt, Caveat el yazısı, ataç, satır satır yazım, serif italik başlık. Örnek: Eyüp Birinci'nin sözleri."),
dict(no="13", ad="Tasarım 13 – Pano Tarzı", durum="Örnek", sure="50", etiketler="Pano; soruşturma panosu; zaman çizelgesi; belgesel; olay zinciri",
 ton="Belgesel, merak uyandırıcı; olayları tarihli kartlar ve kırmızı iple bağlar.",
 claude="""Pano tarzında hazırla.
Dosya adı: [ör. ASUMAN BİRİNCİ DOSYASI]
Tarihli olaylar: [tarih – kısa olay; kaynakla]
Konuşmacı videosu: [dosya, başlangıç/bitiş, konuşmacı]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Pano):
- Format: 9:16, 1080x1920, 30 fps.
- Zemin mantar pano dokusu; üstte bantlı kâğıt şerit başlık (daktilo).
- Ortada polaroid: konuşma videosu bunun içinde oynar; altında el yazısıyla isim (baştan sona).
- Tarihli not kartları (kırmızı üst şerit, daktilo tarih, el yazısı olay) iğneyle tutturulur.
- 0. kare (hook): en çarpıcı kart yakın planda.
- Kamera kırmızı ipi takip ederek karttan karta kayar; her kart konuşmada ilgili an geldiğinde iğnelenir (tık sesi).
- İpler yüzün üzerinden geçmez (polaroidin alt kenarından çıkar).
- Kapanış: geniş plan bütün pano + soru kartı.""",
 gorsel=KAPAK_N("Pano", "Düzen: mantar pano, ortada gerçek kare polaroid, 3-4 tarihli kart, kırmızı ipler; başlık şeridi üstte."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg)",
 aciklama="""[Dosya adı]
📌 [tarih] – [olay]
📌 [tarih] – [olay]
"[alıntı]" — [Ad Soyad]
Kaynak: [...]""",
 x="""[tarih] [olay] → [tarih] [olay] → [tarih] [olay].
"[alıntı]" — [Ad Soyad]""",
 hashtag="#[AdSoyad] #[konu] #Adalet",
 muzik="Gerilimli belgesel altlığı; iğne tıkı, ip gerilme sesi, kart geçişlerinde hafif whoosh. " + SES,
 diger="""Kontrol listesi: her tarih kaynakla uyumlu mu? · ipler yüzü kesmiyor mu? · kart yazıları okunuyor mu?
Kısa versiyon: 3 kart + tek alıntı, 20 sn.
""" + ORNEK.format(n=13, k="pano"),
 notlar="Mantar pano, polaroid içinde konuşma, tarihli kartlar (Courier + Caveat), kırmızı ip, kamera ipi takip eder. Örnek: Asuman Birinci."),
dict(no="14", ad="Tasarım 14 – Karşılaştırma Tarzı", durum="Örnek", sure="30", etiketler="Karşılaştırma; bölünmüş ekran; karar ve uygulama; çelişki; VS",
 ton="Net, kışkırtıcı olmadan çelişkiyi gösterir; iki taraf da kaynağa atıflı.",
 claude="""Karşılaştırma tarzında hazırla.
Üst taraf (karar / söylenen): [başlık + 1 cümle + kaynak]
Alt taraf (uygulama / yaşanan): [başlık + 1 cümle + kaynak]
Görseller / video: [...]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Karşılaştırma):
- Format: 9:16, 1080x1920, 30 fps.
- Ekran yatay ikiye bölünür: üst yarı lacivert tonlu, alt yarı bordo tonlu; ortada beyaz çizgi ve "VS" dairesi.
- Başlıklar Anton (ör. KARAR / UYGULAMA), açıklama Montserrat; her tarafta atıf satırı.
- 0. kare (hook): iki başlık ve VS görünür.
- Önce üst yarı konuşur/açılır, sonra alt yarı soldan sağa silinerek açılır; VS dairesi her geçişte nabız atar.
- Konuşmacı varsa ilgili yarıda oynar; isim bandı o yarının altında.
- Kapanış: iki yarı birleşir, tek soru cümlesi.""",
 gorsel=KAPAK_N("Karşılaştırma", "Düzen: üst/alt bölünmüş, mavi ve bordo ton, ortada VS dairesi, iki Anton başlık."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg)",
 aciklama="""[ÜST BAŞLIK]: [cümle] ([kaynak])
[ALT BAŞLIK]: [cümle] ([kaynak])
[soru]""",
 x="""[Üst]: [...]
[Alt]: [...]
[soru] ([kaynak])""",
 hashtag="#[konu] #HukukDevleti #Adalet",
 muzik="İki tonlu altlık: üst yarıda sakin, alt yarıda gergin; VS'de alçak boom. " + SES,
 diger="""Kontrol listesi: her iki taraf da kaynağa atıflı mı? · tarafsız dil korundu mu? · yüzler bölme çizgisinin altında kalmıyor mu?
""" + ORNEK.format(n=14, k="karsilastirma"),
 notlar="Üst/alt bölünmüş ekran, lacivert/bordo tonlama, VS dairesi, Anton başlıklar. Örnek: 60 Baro – Karar / Uygulama."),
dict(no="15", ad="Tasarım 15 – Takvim Tarzı", durum="Örnek", sure="40", etiketler="Takvim; süreç; tarih; tutukluluk süresi; gün sayacı",
 ton="Sakin ama ağır; zamanın geçişini hissettirir.",
 claude="""Takvim tarzında hazırla.
Ay ve gün: [ör. Aralık 2026, bugün 23]
İşaretli günler: [tarih – olay; kaynakla]
Gün sayacı: [ör. tutukluluğun 412. günü veya boş]
Konuşmacı videosu / seslendirme: [...]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Takvim):
- Format: 9:16, 1080x1920, 30 fps.
- Zemin açık gri; üstte kırmızı başlıklı duvar takvimi yaprağı (dev gün rakamı + gün adı).
- 0. kare (hook): bugünün yaprağı ve kısa başlık.
- Yapraklar koparak (kâğıt yırtılma sesi) işaretli günlere atlar; her işaretli günde 1-2 cümle konuşma ya da bilgi kartı.
- Altta ay ızgarası: geçen günler kırmızı çarpı, işaretli günler kırmızı daire; altta açıklama listesi.
- İsim bandı / konu satırı baştan sona.
- Kapanış: bugünün yaprağı + soru.""",
 gorsel=KAPAK_N("Takvim", "Düzen: üstte duvar takvimi yaprağı (dev rakam), altta ay ızgarası ve işaretli günler listesi."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg)",
 aciklama="""📅 [tarih] – [olay]
📅 [tarih] – [olay]
📅 Bugün [tarih] – [durum]
"[alıntı]" — [Ad Soyad]""",
 x="""[tarih] [olay]. [tarih] [olay]. Bugün [tarih]: [durum]. "[alıntı]" """,
 hashtag="#[AdSoyad] #[konu] #Adalet",
 muzik="Saat tıkırtısı + sade piyano; yaprak koparken kâğıt sesi. " + SES,
 diger="""Kontrol listesi: gün adları doğru mu (takvimden kontrol)? · tarihler kaynakla uyumlu mu? · geçen günler doğru işaretli mi?
""" + ORNEK.format(n=15, k="takvim"),
 notlar="Duvar takvimi yaprağı, ay ızgarası (geçen günlere çarpı, işaretli günlere daire), yaprak koparma geçişi. Örnek: Asuman Birinci, Aralık 2026."),
dict(no="16", ad="Tasarım 16 – Monitör Tarzı", durum="Hazır", sure="40", etiketler="Monitör; hasta mahpus; sağlık; acil tedavi; EKG",
 ton="Acil, gergin; sağlık durumunu monitör ekranı estetiğiyle anlatır.",
 claude="""Monitör tarzında hazırla.
Kişi: [Ad Soyad, cezaevi]
Aktarılan sağlık bilgileri: [madde madde – kimin aktardığı]
Konuşmacı videosu / seslendirme: [...]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Monitör):
- Format: 9:16, 1080x1920, 30 fps.
- Zemin koyu petrol (#040E10) + ince ızgara; yeşil (#3CFF96) EKG çizgisi parlamalı akar.
- Üstte: "HASTA MAHPUS · ACİL TEDAVİ ÇAĞRISI", kişi adı, "[kişi]nin aktardığı bilgiler" (baştan sona).
- 0. kare (hook): kritik değer kutusu (ör. HEMOGLOBİN 6) kırmızı yanar.
- Değer kutuları konuşmayla eşzamanlı tek tek yanar: kritikler kırmızı, diğerleri amber.
- Konuşma videosu alt bölümde ya da tam ekran araya girer; altyazı monitör fontunda.
- Kapanış: EKG yavaşlar, tek alıntı + atıf; son 0,5 sn karartma.
- Gerçek hastane raporu ya da resmî belge gibi görünmez; her kutu "aktarılan bilgi" başlığı altındadır.""",
 gorsel=KAPAK_N("Monitör", "Düzen: koyu petrol zemin, yeşil EKG çizgisi, 2x3 değer kutusu (kırmızı/amber), altta alıntı."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg)",
 aciklama="""[Kişi] için acil tedavi çağrısı.
[Aktaran]'ın aktardığına göre:
🔴 [bilgi]
🔴 [bilgi]
"[alıntı]"
Kaynak: [...]""",
 x="""[Aktaran]: "[kişi]nin [sağlık bilgileri]. [talep]." """,
 hashtag="#[AdSoyad] #AcilTedavi #HastaMahpuslar #YaşamHakkı",
 muzik="Monitör bip sesi (konuşma altında çok kısık), gergin drone; kritik kutuda alarm tonu kısa. " + SES,
 diger="""Kontrol listesi: her bilgi aktarana atıflı mı? · tıbbi yorum eklenmedi mi? · gerçek rapor izlenimi yok mu? · ses 48 kHz mi?
Kısa versiyon: 3 kutu + tek alıntı, 20 sn.
""" + ORNEK.format(n=16, k="monitor"),
 notlar="Koyu petrol monitör ekranı, yeşil EKG, kırmızı/amber değer kutuları, aktarılan bilgi atfı. İlk kullanım: Asuman Birinci (Aralık 2026) – gonderi_asuman_birinci/asuman_monitor.py, 60 sn; kritik değerde alarm (kırmızı EKG + kenar parlaması), monitör bipleri sentezlenir."),
]

# ---------- Tasarım 17 (Aralık 2026) ----------
D += [
dict(no="17", ad="Tasarım 17 – Kronik Tarzı", durum="Hazır", sure="76", etiketler="Kronik; belgesel; konuşmacı köşede; bölümler; AİHM; hukuk devleti; meclis konuşması",
 ton="Belgesel, ağırbaşlı; uzun bir konuşmayı konu konu bölümlere ayırıp görsellerle anlatır.",
 claude="""Kronik tarzında hazırla.
Konuşmacı videosu: [dosya] – Ad, unvan: [Ad Soyad, parti/görev]
Konuşmacı: sağ üst köşede yalnızca baş (yuvarlak, altın halka).
Metni çözümle, konulara (6–8 bölüm) ayır; her bölüme görsel öner.
Görseller: [üretilen görseller / yer tutucu]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Kronik):
- Format: 9:16, 1080x1920, 30 fps; kaynak ses korunur.
- Konuşmacı: sağ üstte 290 px daire, altın (#D6B26E) halka + gölge; yalnızca baş. Kırpma yüz konumunu kare kare takip eder (yumuşatılmış); kaynak logo/altyazı daireye girmez.
- İsim bandı dairenin altında baştan sona: AD SOYAD (Montserrat ExtraBold) + unvan.
- Arka plan: her bölümde tam ekran sinematik görsel, yavaş yakınlaşma/uzaklaşma (Ken Burns), bölüm geçişinde 0,6 sn çapraz geçiş; üst ve alt koyu degrade.
- Sol üst: yalnızca konu başlığı (Playfair Bold 60, beyaz) + altında kısa altın çizgi; "BÖLÜM" etiketi YOK.
- 0. kare (hook): ortada koyu bant, "[Ad]:" + en güçlü cümle italik Playfair (ilk 3 sn).
- Bölüme özel grafikler konuşmayla eşzamanlı: alıntı kartı, kısaltma kartı (ör. AİHS → AİHM), kritik ifade için kırmızı vurgu, tarih çizelgesi (yıllar söylendikçe belirir), terazi (iki taraf dengelenir).
- Altyazı: altta cümlenin tamamı, söylenen kelimeler beyaza döner (henüz söylenmeyenler soluk), anahtar kelimeler altın; Montserrat SemiBold 54.
- Altta bölüm ilerleme çubuğu (8 parça, altın dolar).
- Kapanış: son 0,5 sn hafif karartma.""",
 gorsel=KAPAK_N("Kronik", "Düzen: tam ekran sinematik görsel, sağ üstte altın halkalı yuvarlak konuşmacı (gerçek kare), sol üstte konu başlığı, altta güçlü alıntı.") + """
Bölüm görselleri (ChatGPT/Gemini, 9:16): her konu için tek sahne; ortak ek: "Vertical 9:16, cinematic documentary photography, muted colors with warm gold highlights, deep navy shadows, soft volumetric light, shallow depth of field, ultra realistic, no people's faces, no text, no logos, no flags."
Örnek sahneler: eğik terazi ve yağmurlu pencere (adalet) · bebek eli yetişkin parmağını tutuyor (fıtrat) · boş yüksek mahkeme kürsüsü (yargı) · Avrupa mahkeme binası, mavi saat (AİHM) · yan yana iki karar dosyası, mühür (eşitlik) · boş sandalye ve kürsü (karar).""",
 negatif="faces, people looking at camera, text, letters, watermark, logo, flag, blood, gore, cartoon, illustration, oversaturated, distorted hands, extra fingers",
 araclar="Claude Code (Python + PIL + OpenCV yüz takibi + ffmpeg); ChatGPT/Gemini (bölüm görselleri)",
 aciklama="""[Parti]'li [Ad Soyad]: "[en güçlü cümle]"

[Ad Soyad] konuşmasında [ana fikir] dedi.

📌 [tarih/madde]
📌 [tarih/madde]

Yıldız'a göre / [Ad]'a göre [sonuç].

"[kapanış alıntısı]"

Sizce [soru]? Yorumlarda buluşalım.""",
 x="""[Parti]'li [Ad Soyad]: "[alıntı]"

[madde 1]
[madde 2]

"[ikinci alıntı]" """,
 hashtag="#[konu] #HukukDevleti #Adalet #İnsanHakları #[AdSoyad] #AdaletTerazisi",
 muzik="Sade, ağırbaşlı fon müziği (fon_muzigi.wav) -16 dB, konuşmaya sidechain ile kısılır; kaynakta müzik varsa ekleme. " + SES,
 diger="""Kontrol listesi: konuşmacı adı/unvanı kullanıcıdan mı? · yüz takibi tüm karelerde başı ortalıyor mu? · kaynak logo/altyazı daireye girmiyor mu? · bölüm grafiği sonraki bölüme taşmıyor mu? · altyazı kaynak altyazıyla aynı mı? · görsellerde yüz/yazı yok mu? · "Temsili görsel" yazısı yok mu?
Kısa versiyon: 4 bölüm (hook cümlesi, ana iddia, tarih/veri, sonuç), 35–40 sn.
Üretici: gonderi_feti_yildiz/kronik.py (yuz_takip.json). Örnek kare: prompt_kutuphanesi/tasarim_17_kronik.png.""",
 notlar="Belgesel bölümler, sinematik görseller, sağ üstte yüz takipli altın halkalı konuşmacı, kelime kelime aydınlanan altyazı, bölüm ilerleme çubuğu. İlk kullanım: MHP'li Feti Yıldız – AİHM kararları (Aralık 2026), 76 sn. Kullanıcı isteğiyle 'BÖLÜM I/II' etiketleri kaldırıldı, yalnız konu başlığı kalır."),
]

# ---------- Tasarım 18 (Aralık 2026) ----------
D += [
dict(no="18", ad="Tasarım 18 – Çift Tanık Tarzı", durum="Hazır", sure="50", etiketler="Çift Tanık; iki video birleşik; çifte standart; karşıtlık; sokak röportajı; uzman; KHK; iki dilli",
 ton="Sert ve sarsıcı; iki ayrı tanığın sözlerini tek bir adaletsizlik karşıtlığında birleştirir.",
 claude="""Çift Tanık tarzında hazırla.
Video 1: [dosya] – Konuşan: [Ad Soyad veya VATANDAŞ], rol: [ör. Sokak röportajı]
Video 2: [dosya] – Konuşan: [Ad Soyad], rol: [ör. Hukukçu, KHK'lı]
Karşıtlık: [A tarafı – ör. Eski bakana 19 gün] ↔ [B tarafı – ör. 1.300 dolar için 2 yıl]
Kapanış sorusu: [ör. Nerede bu kanun?]
İngilizce altyazı: [evet/hayır]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Çift Tanık):
- Format: 9:16, 1080x1920, 30 fps; toplam 40–55 sn. Sıra: Tanık 1 (≈%40) → Tanık 2 (≈%50) → karşıtlık kapanış kartı (3–4 sn).
- Zemin: konuya göre B-roll/görsel (kelepçe, tokmak, para destesi, saat, terazi), bulanık, koyu lacivert tonlu (renk doygunluğu düşük), yavaş hareket; vuruş anlarında beyaz kırık cam çizgileri belirir.
- Üst: lacivert (#0E1A34) kutu, altında ince kırmızı çizgi; içinde beyaz serif kalın BÜYÜK HARF başlık (Playfair Black). Her tanıkta 2 bölüm başlığı (ör. "ESKİ BAKAN 19 GÜNDE EV HAPSİNE ÇIKTI" → "14 YIL YATAN ADAM SORUYOR").
- Konuşmacı: ortada beyaz halkalı daire (≈420 px), yalnızca yüz/omuz; altında lacivert isim kutusu (AD SOYAD veya VATANDAŞ) + rol satırı ("Sokak röportajı", "Hukukçu, KHK'lı"). İsim bandı tanık boyunca sabit.
- Altyazı: ortada büyük beyaz serif (Playfair Black, siyah kontur), kelime/öbek akışı; vurucu kelime kırmızı (#CE1622) kutuda beyaz BÜYÜK HARF (19 GÜN, KALK İÇERİ!, 14 SENE, 1.300 $, BLOKE, 7 DEFA, MİLYARLAR). Altında küçük İngilizce çeviri satırı (serif, beyaz).
- 0. kare (hook): Tanık 1'in en çarpıcı rakamı kırmızı kutuda + başlık; kırık cam efekti.
- Geçiş: tanıklar arasında kısa beyaz flaş / kırık cam; başlık kutusu değişir.
- Kapanış kartı: konuşmacı yok; "[A]’ya / KIRMIZI KUTU / [B]’ye / KIRMIZI KUTU / [soru] / KIRMIZI KUTU" + İngilizce özet satırı.
- Sol altta hesap logosu (Adalet Terazisi) baştan sona.
- İki ayrı kaynaktan gelen ses: her biri ayrı normalize edilir, aralarında 0,2 sn boşluk; kaynak altyazı/logo kırpılır.""",
 gorsel=KAPAK_N("Çift Tanık", "Düzen: koyu lacivert bulanık zemin, üstte lacivert başlık kutusu, ortada iki tanığın yuvarlak kareleri (üst üste veya yan yana), altta kırmızı kutuda karşıtlık rakamları (ör. 19 GÜN ↔ 2 YIL).") + """
Zemin görselleri (ChatGPT/Gemini, 9:16): "Dark navy toned, blurred close-up of [handcuffs on a table / a judge's gavel / stacks of banknotes / an old wall clock / scales of justice], low saturation, cinematic, shallow depth of field, no people's faces, no text, no logos. """,
 negatif="faces, people, text, letters, watermark, logo, flag, bright colors, cartoon, oversaturated",
 araclar="Claude Code (Python + PIL + ffmpeg); ChatGPT/Gemini (zemin görselleri)",
 aciklama="""[A tarafı]: [süre/sonuç]. [B tarafı]: [süre/sonuç].

🎙 [Tanık 1]: "[alıntı]"
🎙 [Tanık 2]: "[alıntı]"

Nerede bu [adalet/kanun]?""",
 x="""[A]: [19 gün]. [B]: [2 yıl].
[Tanık 1]: "[alıntı]"
[Tanık 2]: "[alıntı]"
Nerede bu [adalet]?""",
 hashtag="#[konu] #ÇifteStandart #Adalet #KHK #HukukDevleti #AdaletTerazisi",
 muzik="Gergin, alçak tonlu fon müziği -16 dB (sidechain); kırmızı kutu ve kırık cam anlarında kısa darbe sesi (-9 dB); tanık geçişinde kısa 'whoosh'. " + SES,
 diger="""Kontrol listesi: iki tanığın adı/rolü kullanıcıdan veya videodaki yazıdan mı? · karşıtlık rakamları konuşmacıların sözleriyle aynı mı (atıflı)? · İngilizce çeviri doğru mu? · kaynak kanal logoları kırpıldı mı? · yazılar yüzü kapatmıyor mu? · "Temsili görsel" yok mu?
Kısa versiyon: her tanıktan tek vurucu cümle + kapanış kartı, 25–30 sn.
Referans: prompt_kutuphanesi/referans/ref_birlesik.mp4 (+ ref_birlesik_kareler.jpg). Örnek kare: prompt_kutuphanesi/tasarim_18_cift_tanik.png (üretici: ornek_tasarimlar/cift_tanik.py).""",
 notlar="İki ayrı videoyu (ör. sokak röportajı + uzman) tek bir çifte standart karşıtlığında birleştirir: lacivert başlık kutusu, beyaz halkalı yuvarlak konuşmacı, kırmızı kutulu vurucu kelimeler, serif büyük altyazı + İngilizce satır, kırık cam efekti, karşıtlık kapanış kartı. Referans: kullanıcının gönderdiği örnek (Aralık 2026)."),
]

# ---------- Tasarım 19–20 (Aralık 2026) ----------
D += [
dict(no="19", ad="Tasarım 19 – Liste Tarzı", durum="Hazır", sure="60", etiketler="Liste; sivil ölüm; KHK; ihraç; damga; hayalet efekti; meclis konuşması",
 ton="Soğuk ve ürpertici; insanları isimsiz bir listeye indirgeyen düzeni görünür kılar.",
 claude="""Liste tarzında hazırla.
Konuşmacı videosu: [dosya] – Ad, unvan: [Ad Soyad, parti] (yoksa TBMM GENEL KURULU)
Konu satırı: [ör. KHK · SİVİL ÖLÜM]
Damgalar (konuşmada geçtikçe): [ör. ON BİNLERCE İNSAN, BERAAT ETTİ, İTİRAZ HAKKI YOK]
Hayalet anı: [ör. "hayalete çevirip görünmez kılmak"]
Talepler (kapanış): [1–2 cümle]
Süre: [ör. 60 sn]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Liste):
- Format: 9:16, 1080x1920, 30 fps; kaynak ses korunur.
- Zemin: açık kâğıt (#EEEBE3) üzerinde sonsuz akan numaralı liste (Courier numara + gri bantlar, İSİM YOK; resmî belge taklidi değil), yavaş yukarı kayar.
- Üst (baştan sona isim bandı): kırmızı kare + "KHK · SİVİL ÖLÜM" (Montserrat Bold, #C41E24), altında AD SOYAD (Montserrat Black 62) + unvan.
- Konuşmacı: ortada beyaz çerçeveli fotoğraf kartı (900x960, gölge).
- 0. kare (hook): altta siyah bantta en çarpıcı alıntı, son kelime kırmızı.
- Damgalar: konuşmacı ilgili sözü söylediği an kırmızı lastik damga (Montserrat Black, pürüzlü doku, hafif eğik) kartın alt kısmına "basılır" (1,5x → 1x, 0,12 sn); yüzü kapatmaz.
- Hayalet anı: konuşmacı 1,4 sn'de griye döner ve %70 saydamlaşıp listenin içinde kaybolur, liste hızlanır; karşı cümlede ("Ama öyle olmayacak") beyaz parlama ile renkli geri gelir.
- Altyazı: koyu mürekkep Montserrat ExtraBold 58; söylenen kelime koyulaşır, anahtar kelimelerin altında kırmızı vurgu bloğu (yazı beyaz).
- Kapanış: talepler siyah ve kırmızı kartlarda sırayla; atıf satırı; son 0,5 sn kâğıt rengine sönme.
- Belirsiz kelime içeren cümleler kurguya alınmaz (kullanıcıya sorulur).""",
 gorsel=KAPAK_N("Liste", "Düzen: kâğıt zemin, numaralı isimsiz liste, ortada çerçeveli konuşmacı karesi (gerçek kare), üstüne kırmızı damga (ör. BERAAT ETTİ), altta alıntı."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg)",
 aciklama="""[Ad Soyad / Konuşmacı], TBMM'de [konu] hakkında konuştu.

"[en çarpıcı alıntı]"

📌 [madde]
📌 [madde]

"[talep]"
Görüntü: TBMM Genel Kurulu""",
 x="""[Konuşmacı]: "[alıntı]"
"[ikinci alıntı]"
"[talep]" """,
 hashtag="#KHK #SivilÖlüm #KHKMağdurları #HukukDevleti #AdaletTerazisi",
 muzik="Sade, ağır fon müziği -16 dB, konuşmaya sidechain; damga anlarında istenirse kısa kuru 'tak' sesi. " + SES,
 diger="""Kontrol listesi: listede gerçek isim yok mu? · damgalar konuşmacının sözleriyle aynı/atıflı mı? · damga yüzü kapatıyor mu? · hayalet efekti doğru cümlede mi? · kesimler cümle sonunda mı? · isim bandı baştan sona mı?
Kısa versiyon: hook + 2 damga + hayalet + talep, 30 sn.
Üretici: gonderi_khk_sivil_olum/liste.py. Örnek kare: prompt_kutuphanesi/tasarim_19_liste.png.""",
 notlar="Kâğıt zeminde akan isimsiz numaralı liste, çerçeveli konuşmacı kartı, kırmızı lastik damgalar, hayalet (kaybolup geri gelme) efekti, talep kartları. İlk kullanım: TBMM KHK konuşması (DEM Parti), Aralık 2026, 60 sn."),
dict(no="20", ad="Tasarım 20 – Sansasyonel Haber Serisi Tarzı", durum="Hazır", sure="20-40 (her bölüm)", etiketler="Sansasyonel; haber; seri; bölüm bölüm; çarpan bant; darbe sesi; siyah-kırmızı; KHK",
 ton="Sert, yüksek tempolu, sarsıcı; uzun bir konuşmayı konu bütünlüğünü bozmadan numaralı bir seriye böler.",
 claude="""Sansasyonel haber serisi tarzında hazırla.
Konuşmacı videosu: [dosya] – Ad, parti: [Ad Soyad, parti] (yoksa TBMM GENEL KURULU)
Seri adı: [ör. KHK DOSYASI]
Bölüm sayısı: [ör. 4] – her bölüm cümle sonunda bitsin, konu bütünlüğü bozulmasın.
Her bölüm için manşet ve kanca cümlesi öner.
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Sansasyonel Haber Serisi):
- Format: 9:16, 1080x1920, 30 fps; her bölüm 20–40 sn, cümle sonunda biter. "Devamı X. bölümde" kartı YOK (kullanıcı isteği); son bölüm 4 başlığın listesiyle kapanır.
- Renk: siyah (#08080A) + kırmızı (#DE1220) + sarı (#FFD600); yazı Anton (Türkçe büyük harf: i→İ, ı→I).
- Üst: kırmızı kutuda seri adı (Anton 64), sağda sarı "BÖLÜM X/N"; altında nabız gibi yanıp sönen kırmızı çizgi.
- Video: 1080x1296 (y 170), kenar karartma, sürekli yavaş itme; vuruş anlarında %7 yakınlaşma.
- İsim bandı baştan sona: kırmızı blokta AD SOYAD (Anton) + altında siyah satırda parti/konu.
- 0. kare (hook): video kırmızıya boyanır, dev Anton harflerle bölümün en sert cümlesi (son satır sarı); başkasına ait sözse altında atıf satırı.
- Altyazı: videonun altında siyah alanda dev Anton (118), üçer kelimelik gruplar; söylenen kelime sarı, anahtar kelime kırmızı, siyah kontur.
- Çarpan bantlar: kritik ifadede kırmızı bant (Anton beyaz, siyah kenar şeritleri, -3° eğik) 1,35x → 1x çarpar, hafif sarsıntı, 0,18 sn kırmızı ekran parlaması + darbe sesi.
- "Önceki bölümde" kartı (bölüm 2+): üstte 3 sn, tek satır özet.
- Talepler: dev kırmızı/sarı Anton satırları altyazı alanında.
- Kayıt eskiyse SON DAKİKA/CANLI yazılmaz; manşetler konuşmacıya atıflı.""",
 gorsel=KAPAK_N("Sansasyonel Haber Serisi", "Düzen: siyah zemin, kırmızıya boyanmış gerçek kare, dev Anton harflerle kanca cümlesi, üstte seri adı ve BÖLÜM X/N. Seri kapakları Instagram ızgarasında yan yana durur."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg; darbe sesi numpy ile sentezlenir)",
 aciklama="""[SERİ ADI] · Bölüm [X]/[N]

[Konuşmacı]: "[kanca cümlesi]"

[1–2 cümle bağlam]

Diğer bölümler profilde.""",
 x="""[SERİ ADI] [X]/[N] – [Konuşmacı]: "[kanca cümlesi]" """,
 hashtag="#[konu] #[SeriAdı] #Adalet #HukukDevleti #AdaletTerazisi",
 muzik="Fon müziği -14 dB (sidechain); çarpan bantlarda sentez darbe sesi (55 Hz düşen ton + çatırtı, öncesinde kısa 'whoosh') -9 dB; konuşmayı bastırmaz. " + SES,
 diger="""Kontrol listesi: her bölüm cümle sonunda mı bitiyor? · manşet/kanca konuşmacının sözü ya da atıflı özet mi? · Türkçe büyük harf (İ) doğru mu? · çarpan bant yüzü kapatmıyor mu? · darbe sesi konuşmayı bastırmıyor mu? · SON DAKİKA yok mu?
Kısa versiyon: tek bölüm, 1 kanca + 2 çarpan bant, 20 sn.
Üretici: gonderi_khk_sivil_olum/sansasyonel.py (veri: haber_seri.py). Örnek kare: prompt_kutuphanesi/tasarim_20_sansasyonel.png.""",
 notlar="Siyah-kırmızı sansasyonel tema, dev Anton altyazı, kırmızıya boyanmış kanca karesi, çarpan bantlar + parlama + darbe sesi, numaralı seri (Devamı kartı yok). İlk kullanım: KHK DOSYASI 4 bölüm (DEM Parti TBMM konuşması), Aralık 2026."),
dict(no="21", ad="Tasarım 21 – Konuşma Zinciri Tarzı", durum="Hazır", sure="45-60", etiketler="Zincir; derleme; ayrı sesler; gerçek konuşmalar; tek mesaj; isim bandı; zincir göstergesi; kapanış sorusu",
 ton="Ağırbaşlı ve birleştirici; farklı videolardaki gerçek konuşmalardan alınan birer ikişer cümleyi arka arkaya dizerek tek bir mesaj kurar.",
 claude="""Konuşma zinciri tarzında hazırla.
Videolar: [dosya 1, dosya 2, …] – her konuşmacının adı/unvanı: [ad veya "Milletvekili"]
Ana mesaj: [ör. insanlara yapılan adaletsizlikler]
Her videodan 1–2 cümle seç; sıra bir hikâye kursun (sorun → mağduriyet → soru → umut/direniş).
Her kesit için kısa konu etiketi öner (ör. BİR GECEDE, SİVİL ÖLÜM).
Kapanış sorusu: [ör. ADALET NEREDE?]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Konuşma Zinciri):
- Format: 9:16, 1080x1920, 30 fps; 45–60 sn; seslendirme yok, yalnızca gerçek konuşmalar.
- Seçim: her videodan 1–2 tam cümle; kesimler sessizlik/enerji çukurunda; her kesit otomatik dökümle kontrol edilir (kırpık kelime yok). Net olmayan kelimeler işaretlenir, kullanıcıya sorulur.
- Sıra (örnek): bir gecede ihraç → fişleme zulümdür → beraat ama dönemedi → hasta mahpus → annesiz çocuk → sivil ölüm → hangi adalet? → susmayan anne.
- Zemin: aktif klibin bulanık, koyu (parlaklık %28, doygunluk %40) hâli.
- Üst bant (sabit): "AYRI SESLER" (Anton 82, beyaz) + "AYNI SORU: ADALET NEREDE?" (Montserrat Black 40, kırmızı #E21E28).
- Pencere: 940 px genişlik, x 70, y 300; konuşmacı yüzü ortada; kaynak videonun kendi yazı/bantları kırpılarak dışarıda bırakılır; beyaz 4 px çerçeve.
- Konu etiketi: pencerenin üstünde kırmızı kutu "01 · BİR GECEDE" (Montserrat Black 34).
- İsim bandı (klip boyunca): pencerenin altında kırmızı şerit + siyah kutu; ad (Black 38) + unvan/konu (Medium 28). Ad yalnızca kullanıcıdan, videodaki yazıdan ya da oturum başkanının hitabından; yoksa "Milletvekili".
- Altyazı: isim bandının altında Montserrat ExtraBold 60, kelime kelime griden beyaza; anahtar kelimeler kırmızı kutuda. Son kesitte dev Anton iki satır (beyaz/kırmızı).
- Zincir göstergesi: altta (y 1810) noktalar ve çizgi; geçilen kesitler kırmızı, aktif olan büyük.
- Geçiş: 0,32 sn; yeni pencere aşağıdan kayarak gelir, 0,14 sn kırmızı parlama + darbe sesi (aynı konuşmacıda parlama yok).
- Kapanış (4 sn, siyah): "Ayrı ayrı hayatlar." / "Ayrı ayrı sesler." / "Aynı soru:" / dev Anton kırmızı "ADALET NEREDE?" + küçük "Adalet Terazisi".
- Videoda hashtag yok; eski kayıtta SON DAKİKA/CANLI yok.""",
 gorsel=KAPAK_N("Konuşma Zinciri", "Düzen: üstte AYRI SESLER / AYNI SORU bandı, ortada son konuşmacının gerçek karesi, altta dev Anton kapanış cümlesi (ör. BEN ARTIK SUSMAYACAĞIM). Alternatif: 4 konuşmacının gerçek kareleri 2x2 ızgara + ortada kırmızı soru."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg; yerel otomatik döküm ile kesim kontrolü; darbe sesi numpy ile sentezlenir)",
 aciklama="""Ayrı sesler. Aynı soru. ⚖️

Bu videoda [N] farklı konuşmadan birer ikişer cümle var. Arka arkaya dinleyince tek bir hikâye anlatıyorlar:

▪️ "[cümle 1]" ([konuşmacı 1])
▪️ "[cümle 2]" ([konuşmacı 2])
…

Her cümlenin arkasında bir hayat var.
Sizce [kapanış sorusu]? Yorumlara yazın.

İfadeler konuşmacılara aittir. Kaynaklar ilk yorumda.""",
 x="""[kısa tekrar eden satırlar: Bir gecede işinden edilen. / Beraat edip göreve dönemeyen. / …]

[N] ayrı konuşma, [N] ayrı hayat.
Hepsinin sorduğu tek soru:

[Kapanış sorusu]""",
 hashtag="#Adalet #İnsanHakları #HukukDevleti #[konu] #Vicdan #AdaletTerazisi",
 muzik="Fon müziği -17 dB, konuşmalar altında %60 ducking; kapanışta yükselip söner. Kesit geçişlerinde sentez darbe sesi (55 Hz düşen ton + çatırtı), kapanış sorusunda güçlü darbe. Her kesit: highpass 80 Hz + gürültü azaltma + kompresör + -16 LUFS. " + SES,
 diger="""Kontrol listesi: her kesit tam cümle mi (otomatik dökümle kontrol)? · sıra anlamlı bir hikâye kuruyor mu? · her ad doğru kaynaktan mı (yüzden tanımlama yok)? · kaynak videonun bantları/altyazıları kırpıldı mı? · net olmayan kelimeler işaretlendi mi? · yazılar yüzü kapatmıyor mu? · hashtag/SON DAKİKA yok mu?
Kısa versiyon: 4 kesit (hook + 2 mağduriyet + susmayan ses) + kapanış, 25–30 sn.
Üretici: gonderi_adalet_zinciri/zincir.py (kesit listesi C, kırpma CROP). Örnek kare: prompt_kutuphanesi/tasarim_21_konusma_zinciri.png.""",
 notlar="Farklı videolardan gerçek cümlelerle tek mesaj: bulanık zemin, çerçeveli pencere, konu etiketi, sabit isim bandı, karaoke altyazı, alt zincir göstergesi, kapanış sorusu. İlk kullanım: Ayrı Sesler, Aynı Soru (8 konuşmacı, 56,5 sn), Aralık 2026."),
dict(no="22", ad="Tasarım 22 – Nabız Tarzı", durum="Hazır", sure="45-55", etiketler="Nabız; derleme; mozaik; EKG; kalp monitörü; gerilim eğrisi; gerçek konuşmalar; sessizlik; final dalgası",
 ton="Gerilimi kalp atışıyla kuran derleme: arşivdeki yüzlerden oluşan mozaik nabızla hızlanır, alarmla doruğa çıkar, bir saniyelik sessizlikten sonra dinginleşir ve EKG'nin tavan yapmasıyla biter.",
 claude="""Nabız tarzında bir derleme hazırla.
Kare havuzu: [klasörler / videolar] – yalnızca mağdurlar ve aileleri; siyasetçi kareleri çıkarılsın.
Gerçek konuşmalar (5–6 kesit): [dosya + kabaca saniye] – seslendirme yok.
Süre: [ör. 50 sn] – konuşmalar arası boşluk en fazla 2 sn.
Sembolik grafik: [ör. ekonomi çizgisi, rakamsız]
Kapanış cümlesi: [ör. Her karenin arkasında bir hayat var.]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Nabız):
- Format: 9:16, 1080x1920, 30 fps; 45–55 sn. Seslendirme yok, yalnızca gerçek konuşmalar; her kesit otomatik dökümle kontrol edilir (kırpık kelime yok).
- Zemin: 5 kolon 200 px kare mozaik (yüz merkezli kırpılmış video kareleri + gerçek fotoğraflar + atmosfer görselleri), kolonlar zıt yönlerde akar; hız nabza bağlı (başta 70 px/sn → yükselişte 120 → alarmda 125 + vuruşta sıçrama). Doygunluk gerilimle artar.
- Zaman çizelgesi (51 sn örneği): hook 0–4,7 (konuşma ilk karede) · yükseliş 4,8–26 (nabız 92→126, her vuruşta 1–2 kare büyüyüp küçülür, kırmızı sembolik çizgi tırmanır) · alarm 26–36 (nabız 140+, ekran kırmızı nabız atar, vuruşta sarsıntı, ALARM yazısı) · 36–37 siyah tam sessizlik · dinginlik 37–47 (nabız 52–60, sıcak ton, kapanış cümlesi) · final dalgası 47–51 (EKG canlanır, tepe ekranın üstüne kadar çıkar, kareler renklenir, beyaz parlama → siyah).
- Konuşma kesitleri: mozaikteki bir karenin büyüyüp ortaya gelmesiyle başlar (0,45 sn), konuşma boyunca 760–860 px pencerede oynar, bitince yerine döner. Pencere üstünde kırmızı etiket: konuşmacı · yer. Altında karaoke altyazı (Montserrat ExtraBold 58, anahtar kelime kırmızı kutu); doruk cümlesi dev Anton iki satır.
- Konuşmalar arası boşluk 1,5–2 sn (izleyici geri bildirimi: boşluklar kısa, baş kısım hızlı).
- Üst bant: kırmızı kare + NABIZ (Montserrat Black 54) + "Mağduriyetlerin kalp atışı"; sağda yanıp sönen nokta + HR + nabız değeri (Courier, yeşil; alarmda kırmızı).
- Alt bant: kayan EKG çizgisi (PQRST şablonu, parlama izi), yeşil → alarmda kırmızı → finalde açık yeşil.
- Sembolik grafik rakamsızdır; yazılar yüzü kapatmaz; videoda hashtag yok.""",
 gorsel=KAPAK_N("Nabız", "Düzen: koyu mozaik zemin, ortada büyümüş gerçek bir konuşmacı karesi, altta dev Anton doruk cümlesi, en altta EKG çizgisi tepe yapmış hâlde, üstte NABIZ + HR değeri."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg; kalp atışı, drone, alarm, piyano ve darbe sesleri numpy ile sentezlenir; yerel otomatik döküm ile kesim kontrolü)",
 aciklama="""Her karenin arkasında bir hayat var. 🫀

Bu videoda yıllardır anlattığımız mağduriyetlerin yüzleri ve sesleri var: [kısa liste].

"[doruk cümlesi]" ([konuşmacı])

İfadeler konuşmacılara aittir.""",
 x="""Bir nabız gibi: önce yavaş, sonra alarm, sonra sessizlik.
Her karenin arkasında bir hayat var.

"[doruk cümlesi]" """,
 hashtag="#Adalet #İnsanHakları #[konu] #AdaletNöbeti #Vicdan #AdaletTerazisi",
 muzik="Tamamen sentez ses: nabız eğrisine bağlı kalp atışı (lub-dub) + monitör bipi, gerilimle artan drone, alarm bölümünde üçlü bip ve yükselen gürültü, sessizlikten sonra yumuşak piyano akorları, finalde güçlü darbe. Konuşmalar altında %55 ducking. Son: iki geçişli loudnorm + limiter. " + SES,
 diger="""Kontrol listesi: mozaikte siyasetçi karesi yok mu? · konuşmalar arası boşluk ≤2 sn mi? · ilk 5 sn hızlı mı? · her kesit tam cümle mi (otomatik döküm)? · grafik rakamsız mı? · sessizlik gerçekten sessiz mi? · EKG finalde tavan yapıyor mu? · −14 LUFS, tepe −1,5 dB?
Kısa versiyon: hook + 2 konuşma + alarm + sessizlik + final, 25–30 sn.
Üretici: gonderi_nabiz/nabiz.py (A2/A3/S0/S1/SG zaman sabitleri, Q konuşma listesi). Örnek kare: prompt_kutuphanesi/tasarim_22_nabiz.png.""",
 notlar="Mozaik + büyüyüp küçülen kareler + kalp monitörü EKG + nabız eğrisine bağlı gerilim + 1 sn sessizlik + tavan yapan final. İlk kullanım: NABIZ – mağduriyetlerin kalp atışı (75 sn → izleyici yorumuyla 51 sn sıkı sürüm), Aralık 2026."),
dict(no="23", ad="Tasarım 23 – Sayaç Monitör Tarzı", durum="Hazır", sure="45-60 (bölünürse 20-35)", etiketler="Sayaç; rakam; monitör; EKG; hasta mahpus; damga; talepler kartı; acil çağrı; iki bölüm",
 ton="Acil ve ağırbaşlı; konuşmacının verdiği rakamı ilk karede sayarak gösterir, konuşmayı zayıf atan bir kalp çizgisi eşliğinde akıtır, talepler kartıyla biter.",
 claude="""Sayaç Monitör tarzında hazırla.
Konuşmacı videosu: [dosya] – Ad, unvan: [Ad Soyad, parti/görev] (yoksa "Milletvekili")
Sayaç rakamları: [ör. 1.400 hasta mahpus / 335 ağır hasta] – konuşmacının söylediği rakamlar.
Damgalar: [ör. ÖLÜMÜ BEKLENEN İNSANLAR, TAHLİYE]
Talepler kartı: [3 madde + kırmızı dev çağrı]
Süre: [ör. 50 sn]; [İstersen: anlam bütünlüğü bozulmadan iki bölüme böl.]""",
 video="""Kurgu talimatı (Sayaç Monitör):
- Format: 9:16, 1080x1920, 30 fps; 45–60 sn (iki bölüm: 20–35 sn). Seslendirme yok; konuşmadan tam cümleler, kesimler sessizlikte, her kesit otomatik dökümle kontrol (kırpık kelime yok).
- Zemin: aktif karenin bulanık, koyu hâli.
- Üst panel (0. kare hook): iki sayaç yan yana (Anton 120): sol beyaz [rakam 1] + etiket, sağ kırmızı [rakam 2] + etiket; ilk karede rakam görünür, 1,3 sn içinde tamamlanır; altında "Konuşmacının aktardığı istatistik" (bölünürse "BÖLÜM X/2 · …").
- Pencere: 1000x1000 (x 40, y 380), konuşmacı merkezli kırpma; geniş/yakın çekim geçişinde kırpma yumuşakça değişir; beyaz çerçeve.
- Damga: kritik cümlede pencerenin sol altında kırmızı çerçeveli Anton damga (1,4x → 1x, 3° eğik) + alçak darbe sesi.
- İsim bandı (baştan sona): pencerenin altında kırmızı şerit + siyah kutu; AD (Black 40) + parti · yer (Medium 26).
- Altyazı: Montserrat ExtraBold 58, kelime kelime griden beyaza; anahtar kelime kırmızı kutu.
- Alt: zayıf ve düzensiz atan kırmızı EKG çizgisi (rakam yok).
- Kesitler arası 0,12 sn beyaz parlama.
- Kapanış (6 sn, siyah): sayaç rakamları + "Basın toplantısındaki talepler:" 3 madde + kırmızı/beyaz dev çağrı (ör. İNSAN HAYATI / ESAS ALINSIN). Bölünmüş 1. bölümde talepler yerine en güçlü alıntı + konuşmacı adı + kısa çağrı.
- Varyant (tek kişi tanıklığı, ör. Asuman Birinci'ye Nefes Ol): sayaç yok, tam ekran dikey video, açılışta dev Anton iki satır, kapanışta kişi kartı + "TEDAVİSİ YAPILSIN."
- Videoda hashtag yok; kayıt eskiyse SON DAKİKA/CANLI yok.""",
 gorsel=KAPAK_N("Sayaç Monitör", "Düzen: üstte iki sayaç (beyaz/kırmızı), ortada konuşmacının gerçek karesi, sol altta kırmızı damga, altta kalp çizgisi."),
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg; monitör bipi ve darbe sesi numpy ile; yerel otomatik döküm ile kesim kontrolü)",
 aciklama="""[Rakam 1]. [Rakam 2]. 🫀

[Ad, unvan], [yer]de [konu] anlattı:
▪️ "[alıntı 1]"
▪️ "[alıntı 2]"

Talepleri:
✔️ [talep 1]
✔️ [talep 2]
✔️ [talep 3]

İfadeler konuşmacıya aittir.""",
 x="""[Rakam cümlesi].

[Ad]: "[en güçlü alıntı]"

[talepler, kısa] @[ilgili kurum]""",
 hashtag="#HastaMahpuslar #İnsanHakları #[kişi] #YaşamHakkı #AdaletTerazisi",
 muzik="Fon müziği -18 dB, konuşma altında %55 ducking; her ~0,95 sn hafif monitör bipi; damgalarda 55 Hz darbe; kapanışta müzik yükselir. Son: limiter + loudnorm, gerekirse ses seviyesi düzeltmesi. " + SES,
 diger="""Kontrol listesi: rakamlar konuşmacının söylediği mi, atıf satırı var mı? · ad doğru kaynaktan mı? · her kesit tam cümle mi (otomatik döküm)? · damga yüzü kapatmıyor mu? · kalp çizgisinde sahte değer yok mu? · −14 LUFS?
Kısa versiyon / bölme: 1. bölüm rakamlar + durum (20–25 sn), 2. bölüm sonuçlar + talepler (30–35 sn); her bölüm kendi kapanış kartıyla, "Devamı" kartı yok.
Üretici: gonderi_335_hasta_mahpus/hasta_mahpus.py (PART=1/2); varyant: gonderi_asuman_nefes/nefes.py. Örnek kare: prompt_kutuphanesi/tasarim_23_sayac_monitor.png.""",
 notlar="Sayaçlı üst panel + konuşmacı penceresi + damgalar + zayıf kalp çizgisi + talepler kartı; iki bölüme bölünebilir. İlk kullanım: 335 ağır hasta mahpus (Prof. Dr. Mühip Kanko, Aralık 2026); varyant: Asuman Birinci'ye Nefes Ol."),
dict(no="24", ad="Tasarım 24 – Kürsüden Karikatür Tarzı", durum="Hazır", sure="45 (kısa) / 137 (uzun)", etiketler="Karikatür; TBMM; Meclis konuşması; konuşmacı köşede; yüz takibi; konuşma balonu; sayfa çevirme; illüstrasyon",
 ton="Ağır bir kürsü konuşmasını, konuşmanın seyrine göre akan karikatür sahneleriyle anlatan; ciddi ama alışılmışın dışında, göz alıcı bir tarz.",
 claude="""Kürsüden Karikatür tarzında hazırla.
Kaynak video: [dosya] · Konuşmacı: [ad, unvan] (ad yalnızca senden / ekrandaki yazıdan)
Sahne listesi: konuşmayı konulara böl, her konu için bir karikatür promptu yaz (K1…Kn), ortak stil bloğuyla.
Görselleri ben üretip göndereceğim; eksik olanın yerine en yakın sahneyi farklı kadrajla kullan.
Kısa versiyon: [ör. 45 sn, en güçlü 4–5 konu + hook]; uzun versiyon: konuşmanın tamamı.
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Kürsüden Karikatür):
- Format: 9:16, 1080x1920, 30 fps. Zemin tam ekran karikatür (Ken Burns: yavaş zoom + kaydırma), sahne değişiminde sayfa çevirme geçişi + kâğıt hışırtısı.
- Konuşmacı: sağ üst köşede daire pencere (r≈165 px), yüz takibiyle (YuNet, 5 fps, süreklilik kuralı: önceki konuma en yakın yüz) ortalanır; yüz bulunamazsa son koordinatta canlı kare akar (asla donmaz). Daire altında "TBMM GENEL KURULU KAYDI" (CANLI yazılmaz).
- İsim şeridi baştan sona: AD SOYAD / unvan · konuşma yeri.
- Konuşma balonu: el yazısı font (PatrickHand 86), anahtar kelimeler kırmızı; konu başlığı sarı kutuda iki satır (ör. EN AZ 140 KHK'LI / İNTİHAR ETTİ).
- 0. kare hook: konuşmanın en sarsıcı cümlesi + ona ait karikatür.
- Kesitler tam cümle: her sınır otomatik dökümle kontrol edilir, önceki cümlenin son kelimesi sızmaz, kapanış cümlesi yarım kalmaz.
- Kapanış kartı (~3 sn): son karikatür + dev soru (ör. BU SESİ / DUYAN OLDU MU?), daire pencere söner, müzik yükselir.
- Kontrol: freezedetect ve silencedetect temiz; daire bölgesinde 1 sn'den uzun sabit kare yok. Videoda hashtag yok.""",
 gorsel="""Karikatür sahneleri (ChatGPT / Gemini, 9:16), her biri konuşmadaki bir konu için.
Ortak stil: Editorial cartoon illustration, warm cream paper background, ink outlines with watercolor wash, muted red and ochre accents, expressive but respectful figures, no text, no speech bubbles, vertical 9:16.
Kaçın: no text, no letters, no real politician likeness, no party logos, no gore, no photorealism.
Örnek sahneler: cezaevinde bebek beşiği yanında hamile kadın · yağmurda çocuk pantolonuna bakan baba · uzun boş sofra · duymayan kulaklar sırası (meclis sıraları) · terazi ve ip.
Kapak: videodan gerçek kare (karikatür + daire içinde konuşmacının gerçek karesi + başlık kutusu); yapay zekâ yüzü yok.""",
 negatif="text, letters, watermark, logos, real politician faces, gore, blood, photorealistic, 3D render",
 araclar="ChatGPT/Gemini (karikatürler, kullanıcı üretir) + Claude Code (Python + PIL + ffmpeg; OpenCV YuNet yüz takibi; yerel otomatik döküm ile kesim kontrolü)",
 aciklama="""“[En sarsıcı alıntı].” 💔

[Ad], TBMM kürsüsünden [konu] döneminde yaşananları tek tek saydı:
• "[alıntı 1]"
• "[alıntı 2]"
• "[alıntı 3]"

[Kapanış sorusu] 👇
İfadeler konuşmacıya aittir. Kaynak: [kaynak hesap].""",
 x="""“[En sarsıcı alıntı].”

[Soyad] TBMM kürsüsünden:
"[alıntı 1]"
"[alıntı 2]"

[Kapanış sorusu]""",
 hashtag="#[Konuşmacı] #KHK #OHAL #İnsanHakları #AdaletTerazisi",
 muzik="Piyano + yumuşak yaylı fon -18 dB, konuşma altında ducking; sayfa çevirmede kâğıt hışırtısı, başlık kutusunda hafif tık; kapanışta müzik ×3 yükselir. " + SES,
 diger="""Kontrol listesi: konuşmacı adı doğru kaynaktan mı? · yüz takibi sağ/sol geçişlerde kaçırıyor mu (tam kare tara)? · donma yok mu (freezedetect, daire bölgesi farkı)? · her kesit tam cümle mi, sınırda kelime sızıyor mu? · CANLI/SON DAKİKA yok mu? · −14 LUFS?
Kısa versiyon: hook + 4 konu + kapanış cümlesi, ~45 sn.
Üretici: gonderi_ohal_khk_hook/karikatur/karikatur.py (kisa|uzun), yuz_takip.py, uzun_zaman.py; promptlar: karikatur/talimat.md. Örnek kare: prompt_kutuphanesi/tasarim_24_kursuden_karikatur.png.""",
 notlar="Tam ekran karikatür + sağ üstte yüz takipli konuşmacı dairesi + el yazısı balon + sayfa çevirme. İlk kullanım: Ömer Faruk Gergerlioğlu OHAL-KHK kürsü konuşması (Aralık 2026)."),
dict(no="25", ad="Tasarım 25 – Belgesel Anlatım Tarzı", durum="Hazır", sure="90", etiketler="Belgesel; anlatıcı sesi; röportaj; bölüm kartları; arşiv; tarih etiketi; hakkaniyet",
 ton="Ağırbaşlı belgesel: anlatıcı sesi bağlamı kurar, asıl konuşma bölümler hâlinde akar, tarafsız ama etkileyici.",
 claude="""Belgesel Anlatım tarzında hazırla.
Kaynak video: [dosya, tarih, kaynak] · Konuşmacı: [ad, kısa tanıtım]
Anlatım: 2–3 bölüm metni yaz (ElevenLabs, tek paragraf); hassas ifadeleri (yer adı, tarih çağrışımı) çıkar.
Bölümler: [ör. Giriş · Konuşma · Kapanış]
[İstersen: Önce yorum yap, onayımı bekle.]""",
 video="""Kurgu talimatı (Belgesel Anlatım):
- Format: 9:16, 30 fps, ~90 sn. 0. kare hook (1–1,5 sn): konuşmanın en güçlü cümlesi, dev yazı.
- Akış: hook → anlatım 1 (bağlam, arşiv görünümü, tarih kartı) → konuşma (kaynak video kutuda, çekime göre ayrı kırpma, yavaş zoom) → anlatım 3 (kapanış, anahtar sözcük kartı).
- Bölüm kartları: "27 EYLÜL 2016 / Bir röportajdan" gibi; tarih etiketi "TARİH · KAYNAK: …". Kaynak videoda yanıltıcı/istenmeyen yakılmış yazı varsa bulanıklaştırıp koyu kutuyla örtülür.
- Altyazı: konuşma boyunca, anahtar kelime vurgulu; isim bandı baştan sona.
- Kırpma sınırı taşmaz (siyah şerit kontrolü); videoda hashtag yok.""",
 gorsel=KAPAK_N("Belgesel Anlatım", "Düzen: koyu arşiv zemin, ortada konuşmacının gerçek karesi, üstte tarih etiketi, altta dev alıntı."),
 negatif="", araclar="ElevenLabs (anlatıcı sesi) + Claude Code (Python + PIL + ffmpeg; otomatik döküm ile kesim kontrolü)",
 aciklama="""[Tarih]. [Konuşmacı] bir röportajda şunu söyledi:
"[alıntı]"

[1–2 cümle bağlam]
İfadeler konuşmacıya aittir. Kaynak: [kaynak].""",
 x="""[Tarih], [konuşmacı]:
"[alıntı]"

[tek cümle bağlam]""",
 hashtag="#[Konuşmacı] #Hukuk #Adalet #Belgesel #AdaletTerazisi",
 muzik="Belgesel tonu: düşük yaylı + piyano -18 dB, anlatım ve konuşma altında ducking. Anlatıcı sesi -16 LUFS. " + SES,
 diger="""Kontrol listesi: hassas çağrışımlı ifadeler çıkarıldı mı (yer adı, tarih)? · kaynak videodaki yakılmış yazı örtüldü mü? · kırpmada siyah şerit yok mu? · anlatım tek paragraf mı? · −14 LUFS?
Kısa versiyon: hook + konuşmanın en güçlü 20 sn'si + kapanış anlatımı, 35–40 sn.
Üretici: gonderi_ahmet_sik/belgesel.py (SEGS, N1CUT, _cover).""",
 notlar="Anlatıcı sesi + bölüm kartları + kutudaki arşiv konuşması. İlk kullanım: Ahmet Şık – \"Bu suç olamaz\" (Aralık 2026)."),
dict(no="26", ad="Tasarım 26 – Yıl Dönümü (Veda & Dilek) Tarzı", durum="Hazır", sure="50-60", etiketler="Yılbaşı; veda; dilek; geri sayım; derleme; arşiv görselleri; iki ses; soğuk-sıcak renk",
 ton="Yılın mağduriyetlerini hızla hatırlatan soğuk bir geri sayım, gece yarısıyla umutlu ve sıcak dileklere dönüşür.",
 claude="""Yıl Dönümü tarzında hazırla: [eski yıl]'a veda, [yeni yıl]'a giriş.
Görsel havuzu: sistemde kayıtlı görseller ve gerçek kareler.
Mağduriyet başlıkları: [8–9 başlık] · Dilekler: [5–6 dilek]
Seslendirme: [tek ses / iki ses – geri sayıma kadar ses 1, sonrası ses 2]""",
 video="""Kurgu talimatı (Yıl Dönümü):
- Format: 9:16, 30 fps, 50–60 sn. Üstte saat bandı (31 ARALIK · 23:59:ss, ilerleme çubuğu, son saniyelerde kırmızı); geri sayımda saniyeler 57-58-59.
- Bölüm 1 (soğuk): 0. kare "[YIL] / ADALETSİZLİK YILI" damgası; her başlık 3 görsel, görsel başına 0,7–1,2 sn, kesmede zoom punch + beyaz flaş; görseller soluk ve soğuk renkli. Başlık iki satır (beyaz + kırmızı), zıplayarak gelir.
- Geri sayım: siyah ekran dev 3-2-1.
- Gece yarısı: beyaz flaş → gün doğumu; eski yılın son rakamı düşer, yenisi altın sarısı yükselir, "HOŞ GELDİN".
- Bölüm 2 (sıcak): her dilek bir sıcak görselde, italik serif iki satır, ışık sızması.
- Kapanış: "[YIL] ADALET YILI OLSUN" + hesap adı.
- Seslendirme varsa her başlık/dilek söylendiği anda gelir. Gerçek fotoğraf kullanılırsa polaroid çerçevede adıyla. "Temsili görsel" yazısı konmaz.""",
 gorsel="Sistemde kayıtlı görseller (karikatürler, sahne görselleri) + gerçek kareler; yeni görsel gerekmez. Kapak: videodan gerçek kare (ör. 2027 rakam dönüşümü).",
 negatif="", araclar="Claude Code (Python + PIL + ffmpeg; müzik numpy ile bestelenir) + ElevenLabs (isteğe bağlı iki ses)",
 aciklama="""[Eski yıl]… Unutmamak için. 🕯️

[başlık 1].
[başlık 2].
…

[Yeni yıl]'de [dilek 1].
[dilek 2].
Herkes evine dönsün.

[Yeni yıl] adalet yılı olsun. 🤍""",
 x="""[Eski yıl]: [3–4 başlık].

[Yeni yıl]'de [2–3 dilek].

[Yeni yıl] adalet yılı olsun.""",
 hashtag="#[YeniYıl] #YeniYıl #Adalet #İnsanHakları #AdaletTerazisi",
 muzik="Numpy ile özgün müzik: eski yıl bölümü minör (Am-F-C-G), nabız vuruşu + saat tıkırtısı; geri sayımda tık + yükselen ton; gece yarısı çan + darbe; yeni yıl bölümü majör (C-G-Am-F), arpej. Seslendirme altında sidechain. " + SES,
 diger="""Kontrol listesi: 0. kare güçlü mü? · geri sayım rakamı ile saat uyumlu mu? · seslendirme geçişleri doğru yerde mi? · "Temsili görsel" yazısı yok mu? · −14 LUFS?
Kısa versiyon: 5 başlık + geri sayım + 3 dilek, ~30 sn.
Üretici: gonderi_yilbasi_2027/veda.py (ST/CDT/WT zamanları, VO karışımı).""",
 notlar="Saat bandı + soğuk hızlı derleme + 3-2-1 + rakam dönüşümü + sıcak dilekler. İlk kullanım: 2026'ya veda, 2027'ye giriş (31 Aralık 2026)."),
dict(no="27", ad="Tasarım 27 – Çifte Söylem Tarzı", durum="Hazır", sure="35-45", etiketler="Çifte söylem; bölünmüş ekran; eleştirel; veri; resmî söylem; alıntı; illüstrasyon; iki ses",
 ton="Eleştirel ve tempolu: resmî söylemle kayıtları yan yana koyar, veriyi kaynağıyla verir, soruyu izleyiciye bırakır.",
 claude="""Çifte Söylem tarzında hazırla.
Söylem: [ör. Köprüde Gazze yürüyüşü / resmî açıklama] · Kayıt: [veri, kaynak, uyarı notu]
Alıntı: [konuşmacı, unvan, cümle]
Seslendirme: [yok / tek ses / iki ses: olgular – sorular]
Görseller: [düz illüstrasyon / kullanıcı görselleri]""",
 video="""Kurgu talimatı (Çifte Söylem):
- Format: 9:16, 30 fps, 35–45 sn. 0. kare: yatay bölünmüş ekran – üstte söylem sahnesi, altta kayıt sahnesi, ortada kırmızı bant (ör. AYNI İKTİDAR.), sayaç 0→rakam.
- Resmî söylem kartı (krem kart, lacivert yazı) + eğik kırmızı damga (PEKİ KAYITLAR?).
- Veri: simge ızgarası (ör. 64 gemi, 54'ü kırmızıya döner), kaynak belgeden gerçek liste hızla akar; altta sabit kaynak bandı (Kaynak: … · doğrulanmamış kısım).
- Alıntı: daktilo efektiyle italik serif, isim bandı (kırmızı/siyah).
- Final: iki sahne hızla yer değiştirir (KÖPRÜDE SLOGAN / LİMANDA GEMİ), kapanış sorusu (PROTESTO MU, TİCARET Mİ?).
- Seslendirmeli sürümde her vurgu söylendiği anda gelir. Kaynak görseldeki "Temsili görsel" yazısı kırpılır.""",
 gorsel="""Temsili görseller (ChatGPT / Gemini, 9:16) – yoksa PIL ile düz illüstrasyon.
Ortak stil: Flat vector editorial illustration, muted dusk palette (navy, brick red, warm grey), faceless simplified figures, no text, no logos, no real people.
Sahneler: söylem sahnesi (ör. köprüde bayraklı kalabalık) · kayıt sahnesi (ör. gece limanı, vinçler, konteyner gemisi) · ikiye bölünmüş kompozisyon · kayıt defteri yakın plan · pankart ve halat.""",
 negatif="text, letters, watermark, logos, party flags, recognizable faces, photorealism",
 araclar="Claude Code (Python + PIL ile çizim + ffmpeg; müzik numpy) + ElevenLabs (iki ses, v3 duygu etiketleri) + isteğe bağlı ChatGPT/Gemini görselleri",
 aciklama="""[Söylem]. [Kayıt]. 🚢

[Kaynak] araştırmasına göre:
▪️ [veri 1]
▪️ [veri 2]
▪️ [doğrulanmamış kısım]

Resmî söylem: [söylem].

[Konuşmacı, unvan]: "[alıntı]"

[Kapanış sorusu] 👇""",
 x="""[Söylem].
[Kayıt].

[Kaynak]: [veri]. [uyarı].

[Konuşmacı]: "[alıntı]"

[Kapanış sorusu]""",
 hashtag="#[Konu] #[Konuşmacı] #AdaletTerazisi",
 muzik="Numpy gerilim müziği: koyu drone + 0,5 sn vuruş + tık; bölüm geçişlerinde whoosh + darbe, damgada çan; finalde her değişimde darbe. Seslendirme altında sidechain. " + SES,
 diger="""Kontrol listesi: her veri kaynağa atfedildi mi? · doğrulanmamış kısım ekranda ve metinde mi? · resmî söylem kartının dayanağı kontrol edildi mi? · "ikiyüzlülük" gibi yargılar konuşmacıya mı ait? · −14 LUFS?
Seslendirme (iki ses): ses 1 olgular/veriler (ciddi, veri vurgulu), ses 2 sorular/kapanış (alaycı → coşkulu → ağır); v3 etiketleri: [serious] [emphasized] [ironic] [passionate] [slow, grave].
Kısa versiyon: hook + söylem + veri + kapanış sorusu, ~25 sn.
Üretici: gonderi_gazze_gemi/gemi.py (T_* zamanları, VO listesi).""",
 notlar="Bölünmüş ekran + resmî söylem kartı + kaynaklı veri + alıntı + hızlı karşıtlık + soru. İlk kullanım: Köprüde slogan, limanda gemi (Ocak 2027)."),
]

# ---------- Markdown ----------
md = ["# Tasarım Talimatları", "", "Her tasarım için: **Claude**, **Video (kurgu)**, **Görsel**, **Negatif**, **Paylaşım** (Instagram/TikTok/YouTube + X), **Müzik/Ses** ve **Diğer**.", "", ORTAK_KURAL, ""]
for d in D:
    md += [f"---", "", f"## {d['ad']}", f"*{d['ton']}*", "",
           "### 1. Claude talimatı", "```", d["claude"], "```",
           "### 2. Video (kurgu) talimatı", "```", d["video"], "```",
           "### 3. Görsel talimatı", "```", d["gorsel"], "```"]
    if d["negatif"]: md += ["### Negatif prompt", "```", d["negatif"], "```"]
    md += ["### 4. Paylaşım", "**Instagram / TikTok / YouTube açıklaması:**", "```", d["aciklama"], "```",
           "**X (Twitter):**", "```", d["x"], "```", f"**Hashtag'ler (sadece açıklamada, videoda değil):** `{d['hashtag']}`", "",
           "### 5. Müzik / ses", d["muzik"], "", "### 6. Diğer", d["diger"], ""]
open(OUT + "tasarim_talimatlari.md", "w").write("\n".join(md))

# ---------- CSV ----------
with open(OUT + "tasarimlar.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=COLS, lineterminator="\r\n"); w.writeheader()
    for d in D:
        w.writerow(dict(ad=d["ad"], durum=d["durum"], platform=P, format="9:16", yon="Dikey", sure=d["sure"], yayin_tarihi="", baglanti="", etiketler=d["etiketler"],
            gorsel_prompt=d["gorsel"], video_prompt=d["video"], negatif_prompt=d["negatif"],
            diger_prompt="CLAUDE TALİMATI:\n" + d["claude"] + "\n\nX (TWITTER) METNİ:\n" + d["x"] + "\n\nDİĞER:\n" + d["diger"],
            arac=d["araclar"], aciklama=d["aciklama"], hashtagler=d["hashtag"], muzik=d["muzik"], notlar=d["ton"] + "\n" + d["notlar"] + "\n" + ORTAK_KURAL))
print("ok")
