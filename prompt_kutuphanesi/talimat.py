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
