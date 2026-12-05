/* Cümle inşası: tek cümleyi adım adım büyüt.
   =id|emoji|başlık|alt başlık
   +büyüyen ana cümle
   !kural (Diz'de yanlışta ve Gör'de ipucu olarak gösterilir)
   örnek: de|tr|okunuş|not|şema|etiketler|bayrak
   de içinde: *kelime* = yeni/anahtar (kırmızı), _kelime_ = fiilin yeri (altı çizili), " / " = yan cümle satırı
   şema: vend · tl:now|fut|past|seit · tb:book:m|book:s|bot:m|bot:s · ar:ben:hedef · sc:a;b;c:seçili
   etiketler (zincir): "etiket1;etiket2;…" · bayrak: me = son parça "Kendimi tanıtıyorum"daki nedenden gelir */
window.INSA_RAW = `
=temel|🌱|Ana cümle|Çekimli fiil hep 2. yerde
+Ich lerne Deutsch.
!Ana cümlede çekimli fiil her zaman 2. yerdedir. Başa başka bir öğe (heute, jeden Tag…) gelirse özne fiilden sonraya geçer.
Ich *lerne* Deutsch.|Almanca öğreniyorum.|ih lerne doyç|Fiil 2. yerde
Ich *wohne* in Köln.|Köln'de oturuyorum.|ih vo:ne in köln|Fiil 2. yerde
*Heute* _lerne_ ich Deutsch.|Bugün Almanca öğreniyorum.|hoyte lerne ih doyç|Başa "heute" gelince: lerne ich
*Jeden Tag* _arbeite_ ich acht Stunden.|Her gün sekiz saat çalışıyorum.|ye:dın ta:k arbayte ih aht ştundın|Fiil yine 2. yerde, özne arkasında
*Am Wochenende* _spiele_ ich Fußball.|Hafta sonu futbol oynuyorum.|am vohınende şpi:le ih fu:sbal|Zaman başta → fiil, sonra özne

=weil|🔗|weil · dass · ob|Yan cümlede fiil sona gider
+Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.
!weil, dass ve ob ile başlayan yan cümlede çekimli fiil en sona gider.
Ich lerne Deutsch, / *weil* ich in Deutschland arbeiten _möchte_.|Almanca öğreniyorum, çünkü Almanya'da çalışmak istiyorum.|ih lerne doyç, vayl ih in doyçlant arbaytın möhte|Neden? → weil → fiil en sona|vend
Ich bin müde, / *weil* ich viel gearbeitet _habe_.|Yorgunum, çünkü çok çalıştım.|ih bin mü:de, vayl ih fi:l gearbaytet ha:be|Yardımcı fiil (habe) en sona
Ich glaube, / *dass* er morgen _kommt_.|Yarın geleceğini düşünüyorum.|ih glaube, das e:r morgın komt|dass = …dığını / …eceğini
Ich weiß nicht, / *ob* er _kommt_.|Gelip gelmeyeceğini bilmiyorum.|ih vays niht, op e:r komt|ob = …ıp …mayacağını
Weißt du, / *ob* der Laden heute offen _ist_?|Dükkânın bugün açık olup olmadığını biliyor musun?|vayst du:, op de:r la:dın hoyte ofın ist|Soru içinde soru: fiil yine sonda

=relativ|👤|der · die · das · den|"…olan" diye açıklamak
+Ich lerne Deutsch mit einer Lehrerin, die sehr gut erklärt.
!der / die / das ile başlayan açıklama cümlesinde de fiil en sona gider. Artikel, anlatılan ismin cinsine ve cümledeki görevine göre seçilir (kim? → der, kimi? → den).
Das ist der Mann, / *der* in Berlin _wohnt_.|Bu, Berlin'de oturan adam.|das ist de:r man, de:r in berli:n vo:nt|Oturan kim? Adam → der
Das ist der Mann, / *den* ich _kenne_.|Bu, tanıdığım adam.|das ist de:r man, de:n ih kene|Kimi tanıyorum? Adamı → den
Ich habe eine Lehrerin, / *die* sehr gut _erklärt_.|Çok iyi anlatan bir öğretmenim var.|ih ha:be ayne le:rerin, di: ze:r gu:t erkle:rt|die Lehrerin → die
Das ist das Buch, / *das* ich _lese_.|Bu, okuduğum kitap.|das ist das bu:h, das ih le:ze|das Buch → das
Wo ist der Bus, / *der* zum Bahnhof _fährt_?|İstasyona giden otobüs nerede?|vo: ist de:r bus, de:r tsum ba:nho:f fe:rt|Giden ne? Otobüs → der

=konj|⏳|hatte · hätte · könnte · würde|Geçmiş, nazik istek, "-ebilirdim"
+Ich könnte schneller Deutsch lernen, wenn ich mehr Zeit hätte.
!könnte, würde, möchte gibi fiiller 2. yerde durur; asıl fiil mastar hâlinde en sona gider. wenn ile başlayan yan cümlede çekimli fiil sondadır.
Ich *hatte* ein Auto.|Arabam vardı.|ih hate ayn auto|hatte = vardı (geçmiş)|tl:past
Ich *hätte* gern einen Kaffee.|Bir kahve rica ediyorum.|ih hete gern aynın kafe:|hätte gern = nazik istek
Ich *könnte* morgen _kommen_.|Yarın gelebilirim.|ih könte morgın komın|könnte = -ebilirdim; asıl fiil sonda
*Könntest* du mir _helfen_?|Bana yardım edebilir misin?|köntest du: mi:r helfın|Nazik rica
*Wenn* ich reich _wäre_, / *würde* ich ein Haus _kaufen_.|Zengin olsaydım bir ev alırdım.|ven ih rayh ve:re, vürde ih ayn haus kaufın|wenn … wäre → würde … mastar

=zaman|🕒|morgen · seit · vor|Zamanı söylemek
+Seit einem Jahr lerne ich jeden Tag Deutsch.
!Zaman ifadesi başa gelirse fiil yine 2. yerde kalır, özne fiilden sonraya geçer. seit + süre: hâlâ süren durum, fiil şimdiki zamanda.
Ich *kaufe* ein Auto.|Bir araba alıyorum.|ih kaufe ayn auto|Şimdi|tl:now
*Morgen* _kaufe_ ich ein Auto.|Yarın bir araba alıyorum.|morgın kaufe ih ayn auto|Gelecek için şimdiki zaman yeter|tl:fut
Ich wohne *seit zwei Jahren* in Berlin.|İki yıldır Berlin'de oturuyorum.|ih vo:ne zayt tsvay ya:rın in berli:n|seit = …dır (hâlâ sürüyor)|tl:seit
Ich habe *vor zwei Jahren* geheiratet.|İki yıl önce evlendim.|ih ha:be fo:r tsvay ya:rın gehayra:tet|vor = önce (bitti)|tl:past
*Seit einem Jahr* _lerne_ ich Deutsch.|Bir yıldır Almanca öğreniyorum.|zayt aynım ya:r lerne ih doyç|Başa gelince: lerne ich|tl:seit

=yer|📍|Nereye? Nerede?|legen/liegen · stellen/stehen
+Ich lege mein Deutschbuch jeden Abend auf den Tisch.
!Hareket varsa (Nereye?) den / die / das. Durum varsa (Nerede?) dem / der / dem. Yatay: legen / liegen, dik: stellen / stehen.
Ich *lege* das Buch auf *den* Tisch.|Kitabı masaya koyuyorum.|ih le:ge das bu:h auf de:n tiş|Nereye? Hareket → den|tb:book:m
Das Buch *liegt* auf *dem* Tisch.|Kitap masanın üstünde duruyor.|das bu:h li:kt auf de:m tiş|Nerede? Durum → dem|tb:book:s
Ich *stelle* die Flasche auf *den* Tisch.|Şişeyi masaya koyuyorum.|ih ştele di: flaşe auf de:n tiş|Dik koymak: stellen|tb:bot:m
Die Flasche *steht* auf *dem* Tisch.|Şişe masanın üstünde duruyor.|di: flaşe şte:t auf de:m tiş|Dik durmak: stehen|tb:bot:s
Ich gehe *in die* Stadt.|Şehre gidiyorum.|ih ge:e in di: ştat|Nereye? → in die
Ich bin *in der* Stadt.|Şehirdeyim.|ih bin in de:r ştat|Nerede? → in der

=refleks|🪞|mich · mir|Dönüşlü fiiller
+Ich nehme mir jeden Tag Zeit für Deutsch.
!Eylem kişinin kendisine dönüyorsa mich kullanılır. Cümlede ayrıca bir nesne varsa (die Hände, die Zähne) mir olur.
Ich wasche *das Auto*.|Arabayı yıkıyorum.|ih vaşe das auto|Yıkanan: araba|ar:ben:araba
Ich wasche *mich*.|Yıkanıyorum.|ih vaşe mih|Yıkanan: ben → mich|ar:ben:kendim
Ich wasche *mir* die Hände.|Ellerimi yıkıyorum.|ih vaşe mi:r di: hende|Yıkanan: ellerim → mir|ar:ben:ellerim
Ich ziehe *mich* an.|Giyiniyorum.|ih tsi:e mih an|Başka nesne yok → mich
Ich putze *mir* die Zähne.|Dişlerimi fırçalıyorum.|ih putse mi:r di: tse:ne|Nesne var (die Zähne) → mir

=praep|🤝|sich freuen über …|Edatıyla birlikte ezberlenen fiiller
+Ich interessiere mich sehr für die deutsche Sprache.
!Bazı fiiller hep aynı edatla kullanılır. Fiili edatıyla birlikte tek blok olarak ezberle: freuen über, warten auf, denken an…
Ich freue mich *über* das Geschenk.|Hediyeye seviniyorum.|ih froye mih ü:bır das geşenk|freuen über = olmuş şeye sevinmek
Ich freue mich *auf* den Urlaub.|Tatili dört gözle bekliyorum.|ih froye mih auf de:n u:rlaup|freuen auf = gelecek şeyi sabırsızlıkla beklemek
Ich warte *auf* den Bus.|Otobüsü bekliyorum.|ih varte auf de:n bus|warten auf
Ich interessiere mich *für* Musik.|Müziğe ilgi duyuyorum.|ih interesi:re mih fü:r muzi:k|sich interessieren für
Ich denke oft *an* meine Familie.|Sık sık ailemi düşünüyorum.|ih denke oft an mayne fami:liye|denken an

=karsi|⚖️|lieber · am liebsten|Karşılaştırma
+Am liebsten lerne ich Deutsch mit Liedern.
!gern → lieber → am liebsten; gut → besser → am besten. Sıfatlarda -er "daha", am …sten "en" demektir; karşılaştırmada als kullanılır.
Ich trinke *gern* Kaffee.|Kahve içmeyi severim.|ih trinke gern kafe:|gern = severek|sc:seviyorum;tercihim;en çok:0
Ich trinke *lieber* Tee.|Çayı tercih ederim.|ih trinke li:bır te:|lieber = tercihen|sc:seviyorum;tercihim;en çok:1
Ich trinke *am liebsten* Wasser.|En çok su içmeyi severim.|ih trinke am li:pstın vasır|am liebsten = en çok|sc:seviyorum;tercihim;en çok:2
Mein Auto ist *schneller* als dein Auto.|Arabam seninkinden daha hızlı.|mayn auto ist şnelır als dayn auto|-er + als = …den daha|sc:hızlı;daha hızlı;en hızlı:1
Heute geht es mir *besser*.|Bugün daha iyiyim.|hoyte ge:t es mi:r besır|gut → besser → am besten|sc:iyi;daha iyi;en iyi:1

=zu|🎯|zu + mastar · um … zu|"…meye", "…mek için"
+Ich lerne Deutsch, um in Deutschland zu arbeiten.
!zu + mastar cümlenin en sonuna gider. um … zu = …mek için. Modal fiillerden (muss, kann, will, möchte) sonra zu kullanılmaz.
Ich habe keine Zeit, / Deutsch *zu lernen*.|Almanca öğrenmeye vaktim yok.|ih ha:be kayne tsayt, doyç tsu lernın|Neye vaktim yok?
Ich habe vergessen, / die Tür *zu schließen*.|Kapıyı kapatmayı unuttum.|ih ha:be fergesın, di: tü:r tsu şli:sın|Neyi unuttum?
Ich lerne Deutsch, / *um* in Deutschland *zu arbeiten*.|Almanya'da çalışmak için Almanca öğreniyorum.|ih lerne doyç, um in doyçlant tsu arbaytın|Ne için? → um … zu
Ich spare Geld, / *um* ein Auto *zu kaufen*.|Araba almak için para biriktiriyorum.|ih şpa:re gelt, um ayn auto tsu kaufın|Araba almak için
Ich *muss* Deutsch _lernen_.|Almanca öğrenmem lazım.|ih mus doyç lernın|muss + mastar: zu yok

=bag|⚡|aber · obwohl · deshalb|Cümleleri bağlamak
+Obwohl ich wenig Zeit habe, lerne ich jeden Tag Deutsch.
!aber, und, oder sırayı değiştirmez. obwohl ve weil yan cümlesinde fiil sona gider; yan cümle başa gelirse ana cümle fiille başlar. deshalb'dan hemen sonra fiil gelir.
Ich möchte Deutsch lernen, / *aber* ich habe keine Zeit.|Almanca öğrenmek istiyorum ama vaktim yok.|ih möhte doyç lernın, a:bır ih ha:be kayne tsayt|aber: sıra değişmez
*Obwohl* ich wenig Zeit _habe_, / _lerne_ ich jeden Tag Deutsch.|Az vaktim olmasına rağmen her gün Almanca öğreniyorum.|o:pvo:l ih ve:nih tsayt ha:be, lerne ih ye:dın ta:k doyç|Yan cümle başta → ana cümle fiille başlar
Ich lerne jeden Tag, / *obwohl* ich müde _bin_.|Yorgun olmama rağmen her gün çalışıyorum.|ih lerne ye:dın ta:k, o:pvo:l ih mü:de bin|obwohl → fiil sonda
*Weil* ich in Deutschland _lebe_, / _lerne_ ich Deutsch.|Almanya'da yaşadığım için Almanca öğreniyorum.|vayl ih in doyçlant le:be, lerne ih doyç|Yan cümle başta → lerne ich
Ich habe morgen eine Prüfung, / *deshalb* _lerne_ ich heute.|Yarın sınavım var, bu yüzden bugün çalışıyorum.|ih ha:be morgın ayne prü:fung, deshalp lerne ih hoyte|deshalb + fiil

=zincir|🏆|Zincir|Hepsi bir arada
+Obwohl ich wenig Zeit habe, versuche ich jeden Tag Deutsch zu lernen, weil ich in Deutschland arbeiten möchte.
!Uzun cümle, öğrendiğin parçaların birleşimidir. Her parçada fiilin yerine ayrı ayrı dikkat et.
*Obwohl* ich wenig Zeit _habe_, / _versuche_ ich jeden Tag Deutsch *zu lernen*, / *weil* ich in Deutschland arbeiten _möchte_.|Az vaktim olmasına rağmen her gün Almanca öğrenmeye çalışıyorum, çünkü Almanya'da çalışmak istiyorum.|o:pvo:l ih ve:nih tsayt ha:be, fersu:he ih ye:dın ta:k doyç tsu lernın, vayl ih in doyçlant arbaytın möhte|Obwohl başta → ana cümle fiille başlar: versuche ich||karşıtlık · obwohl;girişim · zu + mastar;neden · weil|me
*Wenn* ich mehr Zeit _hätte_, / *würde* ich jeden Tag Deutsch _lernen_, / *um* schneller *zu sprechen*.|Daha çok vaktim olsaydı daha hızlı konuşmak için her gün Almanca öğrenirdim.|ven ih me:r tsayt hete, vürde ih ye:dın ta:k doyç lernın, um şnelır tsu şprehın|wenn → würde → um … zu||koşul · wenn;sonuç · würde;amaç · um … zu
Ich habe eine Lehrerin, / *die* sehr gut _erklärt_, / *deshalb* _lerne_ ich gern Deutsch.|Çok iyi anlatan bir öğretmenim var, bu yüzden Almancayı severek öğreniyorum.|ih ha:be ayne le:rerin, di: ze:r gu:t erkle:rt, deshalp lerne ih gern doyç|die → fiil sonda; deshalb → fiil hemen||ana cümle;açıklama · die;sonuç · deshalb
*Seit zwei Jahren* _wohne_ ich in Köln, / *aber* ich weiß nicht, / *ob* ich hier _bleibe_.|İki yıldır Köln'de oturuyorum ama burada kalıp kalmayacağımı bilmiyorum.|zayt tsvay ya:rın vo:ne ih in köln, a:bır ih vays niht, op ih hi:r blaybe|seit başta → wohne ich; ob → fiil sonda||zaman · seit;bağlaç · aber;soru · ob
`;
/* Zincirde son parça: "Kendimi tanıtıyorum"daki nedene göre (TANIT.neden id) */
window.INSA_NEDEN = {
  is: ['*weil* ich in Deutschland arbeiten _möchte_.', "Almanya'da çalışmak istiyorum.", 'vayl ih in doyçlant arbaytın möhte'],
  evlilik: ['*weil* ich hier mit meiner Familie _lebe_.', 'burada ailemle yaşıyorum.', 'vayl ih hi:r mit maynır fami:liye le:be'],
  aile: ['*weil* ich hier mit meiner Familie _lebe_.', 'burada ailemle yaşıyorum.', 'vayl ih hi:r mit maynır fami:liye le:be'],
  okul: ['*weil* ich hier studieren _möchte_.', 'burada üniversite okumak istiyorum.', 'vayl ih hi:r ştudi:rın möhte'],
  iltica: ['*weil* ich hier ein neues Leben _beginne_.', 'burada yeni bir hayata başlıyorum.', 'vayl ih hi:r ayn noyes le:bın begine'],
  dogma: ['*weil* ich mein Deutsch verbessern _möchte_.', 'Almancamı geliştirmek istiyorum.', 'vayl ih mayn doyç ferbesırn möhte']
};
