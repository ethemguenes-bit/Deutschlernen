/* Cümle inşası: tek cümleyi adım adım büyüt.
   =id|emoji|başlık|alt başlık
   +büyüyen ana cümle
   !kural (Diz'de yanlışta ve Gör'de ipucu olarak gösterilir)
   örnek: de|tr|okunuş|not|şema|etiketler|bayrak
   de içinde: *kelime* = yeni/anahtar (kırmızı), _kelime_ = fiilin yeri (altı çizili), " / " = yan cümle satırı
   şema: vend · tl:now|fut|past|seit · tb:book:m|book:s|bot:m|bot:s · ar:ben:hedef · sc:a;b;c:seçili
   etiketler (zincir): "etiket1;etiket2;…" · bayrak: x = ek cümle (yalnız Diz ve Söyle'de çıkar) · me = son parça "Kendimi tanıtıyorum"daki nedenden gelir */
window.INSA_RAW = `
=temel|🌱|Ana cümle|Çekimli fiil hep 2. yerde
+Ich lerne Deutsch.
!Ana cümlede çekimli fiil her zaman 2. yerdedir. Başa başka bir öğe (heute, jeden Tag…) gelirse özne fiilden sonraya geçer.
Ich *lerne* Deutsch.|Almanca öğreniyorum.|ih lerne doyç|Fiil 2. yerde
Ich *wohne* in Köln.|Köln'de oturuyorum.|ih vo:ne in köln|Fiil 2. yerde
*Heute* _lerne_ ich Deutsch.|Bugün Almanca öğreniyorum.|hoyte lerne ih doyç|Başa "heute" gelince: lerne ich
*Jeden Tag* _arbeite_ ich acht Stunden.|Her gün sekiz saat çalışıyorum.|ye:dın ta:k arbayte ih aht ştundın|Fiil yine 2. yerde, özne arkasında
*Am Wochenende* _spiele_ ich Fußball.|Hafta sonu futbol oynuyorum.|am vohınende şpi:le ih fu:sbal|Zaman başta → fiil, sonra özne
Ich *arbeite* in einem Krankenhaus.|Bir hastanede çalışıyorum.|ih arbayte in aynım krankınhaus|Fiil 2. yerde|||x
Morgen _habe_ ich einen Termin beim Arzt.|Yarın doktorda randevum var.|morgın ha:be ih aynın termi:n baym artst|Morgen başta → habe ich|||x
Meine Frau *kocht* jeden Abend.|Karım her akşam yemek pişiriyor.|mayne frau koht ye:dın a:bınt|Özne iki kelime ama fiil yine 2. yerde|||x
Im Supermarkt _kaufe_ ich Obst und Gemüse.|Süpermarketten meyve ve sebze alıyorum.|im zu:pırmarkt kaufe ih o:pst unt gemü:ze|Yer başta → fiil, sonra özne|||x
Am Montag _gehe_ ich zum Jobcenter.|Pazartesi Jobcenter'a gidiyorum.|am mo:nta:k ge:e ih tsum jopsentır|Gün başta → gehe ich|||x
Mein Sohn *spielt* gern Fußball.|Oğlum futbol oynamayı sever.|mayn zo:n şpi:lt gern fu:sbal|Fiil 2. yerde|||x
Nach der Arbeit _trinke_ ich einen Tee.|İşten sonra bir çay içiyorum.|na:h de:r arbayt trinke ih aynın te:|Zaman başta → trinke ich|||x

=weil|🔗|weil · dass · ob|Yan cümlede fiil sona gider
+Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.
!weil, dass ve ob ile başlayan yan cümlede çekimli fiil en sona gider.
Ich lerne Deutsch, / *weil* ich in Deutschland arbeiten _möchte_.|Almanca öğreniyorum, çünkü Almanya'da çalışmak istiyorum.|ih lerne doyç, vayl ih in doyçlant arbaytın möhte|Neden? → weil → fiil en sona|vend
Ich bin müde, / *weil* ich viel gearbeitet _habe_.|Yorgunum, çünkü çok çalıştım.|ih bin mü:de, vayl ih fi:l gearbaytet ha:be|Yardımcı fiil (habe) en sona
Ich glaube, / *dass* er morgen _kommt_.|Yarın geleceğini düşünüyorum.|ih glaube, das e:r morgın komt|dass = …dığını / …eceğini
Ich weiß nicht, / *ob* er _kommt_.|Gelip gelmeyeceğini bilmiyorum.|ih vays niht, op e:r komt|ob = …ıp …mayacağını
Weißt du, / *ob* der Laden heute offen _ist_?|Dükkânın bugün açık olup olmadığını biliyor musun?|vayst du:, op de:r la:dın hoyte ofın ist|Soru içinde soru: fiil yine sonda
Ich gehe zum Arzt, / *weil* ich Fieber _habe_.|Doktora gidiyorum, çünkü ateşim var.|ih ge:e tsum artst, vayl ih fi:bır ha:be|weil → fiil sonda|||x
Ich komme heute nicht, / *weil* mein Kind krank _ist_.|Bugün gelmiyorum, çünkü çocuğum hasta.|ih kome hoyte niht, vayl mayn kint krank ist|weil → ist sonda|||x
Ich hoffe, / *dass* ich die Prüfung _bestehe_.|Sınavı geçeceğimi umuyorum.|ih hofe, das ih di: prü:fung beşte:e|dass → fiil sonda|||x
Der Arzt sagt, / *dass* ich viel Wasser trinken _soll_.|Doktor bol su içmem gerektiğini söylüyor.|de:r artst za:kt, das ih fi:l vasır trinkın zol|Modal fiil (soll) en sona|||x
Ich weiß, / *dass* die Wohnung teuer _ist_.|Dairenin pahalı olduğunu biliyorum.|ih vays, das di: vo:nung toyır ist|dass → ist sonda|||x
Können Sie mir sagen, / *ob* der Zug pünktlich _ist_?|Trenin zamanında olup olmadığını söyleyebilir misiniz?|könın zi: mi:r za:gın, op de:r tsu:k pünktlih ist|Nazik soru: ob → fiil sonda|||x
Ich frage meinen Chef, / *ob* ich morgen frei _habe_.|Şefime yarın izinli olup olmadığımı soruyorum.|ih fra:ge maynın şef, op ih morgın fray ha:be|ob → habe sonda|||x

=relativ|👤|der · die · das · den|"…olan" diye açıklamak
+Ich lerne Deutsch mit einer Lehrerin, die sehr gut erklärt.
!der / die / das ile başlayan açıklama cümlesinde de fiil en sona gider. Artikel, anlatılan ismin cinsine ve cümledeki görevine göre seçilir (kim? → der, kimi? → den).
Das ist der Mann, / *der* in Berlin _wohnt_.|Bu, Berlin'de oturan adam.|das ist de:r man, de:r in berli:n vo:nt|Oturan kim? Adam → der
Das ist der Mann, / *den* ich _kenne_.|Bu, tanıdığım adam.|das ist de:r man, de:n ih kene|Kimi tanıyorum? Adamı → den
Ich habe eine Lehrerin, / *die* sehr gut _erklärt_.|Çok iyi anlatan bir öğretmenim var.|ih ha:be ayne le:rerin, di: ze:r gu:t erkle:rt|die Lehrerin → die
Das ist das Buch, / *das* ich _lese_.|Bu, okuduğum kitap.|das ist das bu:h, das ih le:ze|das Buch → das
Wo ist der Bus, / *der* zum Bahnhof _fährt_?|İstasyona giden otobüs nerede?|vo: ist de:r bus, de:r tsum ba:nho:f fe:rt|Giden ne? Otobüs → der
Das ist die Ärztin, / *die* mir _geholfen hat_.|Bu, bana yardım eden doktor.|das ist di: e:rtstin, di: mi:r geholfın hat|Perfekt: hat en sona|||x
Ich suche eine Wohnung, / *die* nicht so teuer _ist_.|Çok pahalı olmayan bir daire arıyorum.|ih zu:he ayne vo:nung, di: niht zo: toyır ist|die Wohnung → die|||x
Das ist der Kollege, / *den* ich jeden Tag _sehe_.|Bu, her gün gördüğüm iş arkadaşı.|das ist de:r kole:ge, de:n ih ye:dın ta:k ze:e|Kimi görüyorum? → den|||x
Wo ist das Formular, / *das* ich ausfüllen _muss_?|Doldurmam gereken form nerede?|vo: ist das formula:r, das ih ausfülın mus|das Formular → das; muss sonda|||x
Ich kenne den Mann, / *der* dort _steht_.|Orada duran adamı tanıyorum.|ih kene de:n man, de:r dort şte:t|Duran kim? Adam → der|||x
Das ist die Frau, / *die* neben uns _wohnt_.|Bu, yanımızda oturan kadın.|das ist di: frau, di: ne:bın uns vo:nt|die Frau → die|||x
Hast du den Brief, / *den* ich dir _geschickt habe_?|Sana gönderdiğim mektup sende mi?|hast du: de:n bri:f, de:n ih di:r geşikt ha:be|den Brief → den; habe sonda|||x

=konj|⏳|hatte · hätte · könnte · würde|Geçmiş, nazik istek, "-ebilirdim"
+Ich könnte schneller Deutsch lernen, wenn ich mehr Zeit hätte.
!könnte, würde, möchte gibi fiiller 2. yerde durur; asıl fiil mastar hâlinde en sona gider. wenn ile başlayan yan cümlede çekimli fiil sondadır.
Ich *hatte* ein Auto.|Arabam vardı.|ih hate ayn auto|hatte = vardı (geçmiş)|tl:past
Ich *hätte* gern einen Kaffee.|Bir kahve rica ediyorum.|ih hete gern aynın kafe:|hätte gern = nazik istek
Ich *könnte* morgen _kommen_.|Yarın gelebilirim.|ih könte morgın komın|könnte = -ebilirdim; asıl fiil sonda
*Könntest* du mir _helfen_?|Bana yardım edebilir misin?|köntest du: mi:r helfın|Nazik rica
*Wenn* ich reich _wäre_, / *würde* ich ein Haus _kaufen_.|Zengin olsaydım bir ev alırdım.|ven ih rayh ve:re, vürde ih ayn haus kaufın|wenn … wäre → würde … mastar
Ich *hatte* gestern Kopfschmerzen.|Dün başım ağrıyordu.|ih hate gestırn kopfşmertsın|hatte = vardı|tl:past||x
Ich *war* letztes Jahr in der Türkei.|Geçen yıl Türkiye'deydim.|ih va:r letstes ya:r in de:r türkay|war = idi (sein)|tl:past||x
Ich *hätte* gern einen Termin.|Bir randevu almak isterdim.|ih hete gern aynın termi:n|hätte gern = nazik istek|||x
*Könnten* Sie das bitte _wiederholen_?|Lütfen tekrar eder misiniz?|köntın zi: das bite vi:dırho:lın|Nazik rica: asıl fiil sonda|||x
Ich *würde* gern in Berlin _wohnen_.|Berlin'de oturmak isterdim.|ih vürde gern in berli:n vo:nın|würde + mastar|||x
*Wenn* ich Zeit _hätte_, / *würde* ich mehr _lesen_.|Vaktim olsaydı daha çok okurdum.|ven ih tsayt hete, vürde ih me:r le:zın|wenn … hätte → würde … mastar|||x
An deiner Stelle *würde* ich zum Arzt _gehen_.|Senin yerinde olsam doktora giderdim.|an daynır ştele vürde ih tsum artst ge:ın|Tavsiye: würde + mastar|||x

=zaman|🕒|morgen · seit · vor|Zamanı söylemek
+Seit einem Jahr lerne ich jeden Tag Deutsch.
!Zaman ifadesi başa gelirse fiil yine 2. yerde kalır, özne fiilden sonraya geçer. seit + süre: hâlâ süren durum, fiil şimdiki zamanda.
Ich *kaufe* ein Auto.|Bir araba alıyorum.|ih kaufe ayn auto|Şimdi|tl:now
*Morgen* _kaufe_ ich ein Auto.|Yarın bir araba alıyorum.|morgın kaufe ih ayn auto|Gelecek için şimdiki zaman yeter|tl:fut
Ich wohne *seit zwei Jahren* in Berlin.|İki yıldır Berlin'de oturuyorum.|ih vo:ne zayt tsvay ya:rın in berli:n|seit = …dır (hâlâ sürüyor)|tl:seit
Ich habe *vor zwei Jahren* geheiratet.|İki yıl önce evlendim.|ih ha:be fo:r tsvay ya:rın gehayra:tet|vor = önce (bitti)|tl:past
*Seit einem Jahr* _lerne_ ich Deutsch.|Bir yıldır Almanca öğreniyorum.|zayt aynım ya:r lerne ih doyç|Başa gelince: lerne ich|tl:seit
*Gestern* _war_ ich beim Arzt.|Dün doktordaydım.|gestırn va:r ih baym artst|Gestern başta → war ich|tl:past||x
*Nächste Woche* _beginnt_ mein Kurs.|Kursum gelecek hafta başlıyor.|ne:hste vohe beginnt mayn kurs|Gelecek: şimdiki zaman yeter|tl:fut||x
Ich arbeite *seit drei Monaten* hier.|Üç aydır burada çalışıyorum.|ih arbayte zayt dray mo:natın hi:r|seit + süre = …dır|tl:seit||x
Ich bin *vor einer Woche* umgezogen.|Bir hafta önce taşındım.|ih bin fo:r aynır vohe umgetso:gın|vor = önce|tl:past||x
*Seit Montag* _habe_ ich Husten.|Pazartesiden beri öksürüğüm var.|zayt mo:nta:k ha:be ih hu:stın|Başa gelince: habe ich|tl:seit||x
*In zwei Wochen* _fliege_ ich in die Türkei.|İki hafta sonra Türkiye'ye uçuyorum.|in tsvay vohın fli:ge ih in di: türkay|in + süre = …sonra|tl:fut||x
*Jeden Morgen* _stehe_ ich um sechs Uhr auf.|Her sabah saat altıda kalkıyorum.|ye:dın morgın şte:e ih um zeks u:r auf|Ayrılan fiil: auf en sona|tl:now||x

=yer|📍|Nereye? Nerede?|legen/liegen · stellen/stehen
+Ich lege mein Deutschbuch jeden Abend auf den Tisch.
!Hareket varsa (Nereye?) den / die / das. Durum varsa (Nerede?) dem / der / dem. Yatay: legen / liegen, dik: stellen / stehen.
Ich *lege* das Buch auf *den* Tisch.|Kitabı masaya koyuyorum.|ih le:ge das bu:h auf de:n tiş|Nereye? Hareket → den|tb:book:m
Das Buch *liegt* auf *dem* Tisch.|Kitap masanın üstünde duruyor.|das bu:h li:kt auf de:m tiş|Nerede? Durum → dem|tb:book:s
Ich *stelle* die Flasche auf *den* Tisch.|Şişeyi masaya koyuyorum.|ih ştele di: flaşe auf de:n tiş|Dik koymak: stellen|tb:bot:m
Die Flasche *steht* auf *dem* Tisch.|Şişe masanın üstünde duruyor.|di: flaşe şte:t auf de:m tiş|Dik durmak: stehen|tb:bot:s
Ich gehe *in die* Stadt.|Şehre gidiyorum.|ih ge:e in di: ştat|Nereye? → in die
Ich bin *in der* Stadt.|Şehirdeyim.|ih bin in de:r ştat|Nerede? → in der
Ich *hänge* das Bild an *die* Wand.|Resmi duvara asıyorum.|ih henge das bilt an di: vant|Nereye? → an die (hareket)|||x
Das Bild *hängt* an *der* Wand.|Resim duvarda asılı.|das bilt hengt an de:r vant|Nerede? → an der (durum)|||x
Ich *lege* den Schlüssel in *die* Tasche.|Anahtarı çantaya koyuyorum.|ih le:ge de:n şlüsıl in di: taşe|Nereye? → in die|tb:book:m||x
Der Schlüssel *liegt* in *der* Tasche.|Anahtar çantada duruyor.|de:r şlüsıl li:kt in de:r taşe|Nerede? → in der|tb:book:s||x
Ich *stelle* das Auto vor *das* Haus.|Arabayı evin önüne park ediyorum.|ih ştele das auto fo:r das haus|Nereye? → vor das|||x
Das Auto *steht* vor *dem* Haus.|Araba evin önünde duruyor.|das auto şte:t fo:r de:m haus|Nerede? → vor dem|||x
Ich *setze* mich auf *das* Sofa.|Kanepeye oturuyorum.|ih zetse mih auf das zo:fa|Nereye? → auf das (hareket)|||x

=refleks|🪞|mich · mir|Dönüşlü fiiller
+Ich nehme mir jeden Tag Zeit für Deutsch.
!Eylem kişinin kendisine dönüyorsa mich kullanılır. Cümlede ayrıca bir nesne varsa (die Hände, die Zähne) mir olur.
Ich wasche *das Auto*.|Arabayı yıkıyorum.|ih vaşe das auto|Yıkanan: araba|ar:ben:araba
Ich wasche *mich*.|Yıkanıyorum.|ih vaşe mih|Yıkanan: ben → mich|ar:ben:kendim
Ich wasche *mir* die Hände.|Ellerimi yıkıyorum.|ih vaşe mi:r di: hende|Yıkanan: ellerim → mir|ar:ben:ellerim
Ich ziehe *mich* an.|Giyiniyorum.|ih tsi:e mih an|Başka nesne yok → mich
Ich putze *mir* die Zähne.|Dişlerimi fırçalıyorum.|ih putse mi:r di: tse:ne|Nesne var (die Zähne) → mir
Ich *freue* mich.|Seviniyorum.|ih froye mih|Başka nesne yok → mich|||x
Ich *dusche* mich jeden Morgen.|Her sabah duş alıyorum.|ih du:şe mih ye:dın morgın|Kendimi yıkıyorum → mich|ar:ben:kendim||x
Ich kämme *mir* die Haare.|Saçlarımı tarıyorum.|ih keme mi:r di: ha:re|Nesne var (die Haare) → mir|ar:ben:saçlarım||x
Ich ziehe *mir* die Jacke an.|Ceketimi giyiyorum.|ih tsi:e mi:r di: yake an|Nesne var (die Jacke) → mir|||x
Ich setze *mich* hin.|Oturuyorum.|ih zetse mih hin|mich|||x
Ich habe *mir* den Arm gebrochen.|Kolumu kırdım.|ih ha:be mi:r de:n arm gebrohın|Nesne var (den Arm) → mir|||x
Ich muss *mich* beeilen.|Acele etmem lazım.|ih mus mih be:aylın|sich beeilen → mich|||x

=praep|🤝|sich freuen über …|Edatıyla birlikte ezberlenen fiiller
+Ich interessiere mich sehr für die deutsche Sprache.
!Bazı fiiller hep aynı edatla kullanılır. Fiili edatıyla birlikte tek blok olarak ezberle: freuen über, warten auf, denken an…
Ich freue mich *über* das Geschenk.|Hediyeye seviniyorum.|ih froye mih ü:bır das geşenk|freuen über = olmuş şeye sevinmek
Ich freue mich *auf* den Urlaub.|Tatili dört gözle bekliyorum.|ih froye mih auf de:n u:rlaup|freuen auf = gelecek şeyi sabırsızlıkla beklemek
Ich warte *auf* den Bus.|Otobüsü bekliyorum.|ih varte auf de:n bus|warten auf
Ich interessiere mich *für* Musik.|Müziğe ilgi duyuyorum.|ih interesi:re mih fü:r muzi:k|sich interessieren für
Ich denke oft *an* meine Familie.|Sık sık ailemi düşünüyorum.|ih denke oft an mayne fami:liye|denken an
Ich warte *auf* meine Frau.|Karımı bekliyorum.|ih varte auf mayne frau|warten auf|||x
Ich habe Angst *vor* dem Zahnarzt.|Dişçiden korkuyorum.|ih ha:be angst fo:r de:m tsa:nartst|Angst haben vor|||x
Ich kümmere mich *um* meine Kinder.|Çocuklarımla ilgileniyorum.|ih kümıre mih um mayne kindır|sich kümmern um|||x
Ich bewerbe mich *um* eine Stelle.|Bir iş için başvuruyorum.|ih beverbe mih um ayne ştele|sich bewerben um|||x
Ich spreche *mit* meinem Chef.|Şefimle konuşuyorum.|ih şprehe mit maynım şef|sprechen mit|||x
Ich träume *von* einem eigenen Haus.|Kendi evimin hayalini kuruyorum.|ih troyme fon aynım aygenın haus|träumen von|||x
Ich bedanke mich *für* Ihre Hilfe.|Yardımınız için teşekkür ederim.|ih bedanke mih fü:r i:re hilfe|sich bedanken für|||x

=karsi|⚖️|lieber · am liebsten|Karşılaştırma
+Am liebsten lerne ich Deutsch mit Liedern.
!gern → lieber → am liebsten; gut → besser → am besten. Sıfatlarda -er "daha", am …sten "en" demektir; karşılaştırmada als kullanılır.
Ich trinke *gern* Kaffee.|Kahve içmeyi severim.|ih trinke gern kafe:|gern = severek|sc:seviyorum;tercihim;en çok:0
Ich trinke *lieber* Tee.|Çayı tercih ederim.|ih trinke li:bır te:|lieber = tercihen|sc:seviyorum;tercihim;en çok:1
Ich trinke *am liebsten* Wasser.|En çok su içmeyi severim.|ih trinke am li:pstın vasır|am liebsten = en çok|sc:seviyorum;tercihim;en çok:2
Mein Auto ist *schneller* als dein Auto.|Arabam seninkinden daha hızlı.|mayn auto ist şnelır als dayn auto|-er + als = …den daha|sc:hızlı;daha hızlı;en hızlı:1
Heute geht es mir *besser*.|Bugün daha iyiyim.|hoyte ge:t es mi:r besır|gut → besser → am besten|sc:iyi;daha iyi;en iyi:1
Ich spiele *gern* Tennis.|Tenis oynamayı severim.|ih şpi:le gern tenis|gern = severek|sc:seviyorum;tercihim;en çok:0||x
Ich fahre *lieber* mit dem Bus.|Otobüsle gitmeyi tercih ederim.|ih fa:re li:bır mit de:m bus|lieber = tercihen|sc:seviyorum;tercihim;en çok:1||x
*Am liebsten* esse ich Döner.|En çok döner yemeyi severim.|am li:pstın ese ih dönır|Başa gelince: esse ich|sc:seviyorum;tercihim;en çok:2||x
Berlin ist *größer* als Köln.|Berlin, Köln'den daha büyük.|berli:n ist grö:sır als köln|groß → größer (ö)|sc:büyük;daha büyük;en büyük:1||x
Der Zug ist *am schnellsten*.|Tren en hızlısı.|de:r tsu:k ist am şnelstın|am …sten = en|sc:hızlı;daha hızlı;en hızlı:2||x
Mein Bruder ist *älter* als ich.|Erkek kardeşim benden büyük.|mayn bru:dır ist eltır als ih|alt → älter|sc:yaşlı;daha yaşlı;en yaşlı:1||x
Das ist *die beste* Lösung.|Bu en iyi çözüm.|das ist di: beste lö:zung|gut → besser → beste|sc:iyi;daha iyi;en iyi:2||x

=zu|🎯|zu + mastar · um … zu|"…meye", "…mek için"
+Ich lerne Deutsch, um in Deutschland zu arbeiten.
!zu + mastar cümlenin en sonuna gider. um … zu = …mek için. Modal fiillerden (muss, kann, will, möchte) sonra zu kullanılmaz.
Ich habe keine Zeit, / Deutsch *zu lernen*.|Almanca öğrenmeye vaktim yok.|ih ha:be kayne tsayt, doyç tsu lernın|Neye vaktim yok?
Ich habe vergessen, / die Tür *zu schließen*.|Kapıyı kapatmayı unuttum.|ih ha:be fergesın, di: tü:r tsu şli:sın|Neyi unuttum?
Ich lerne Deutsch, / *um* in Deutschland *zu arbeiten*.|Almanya'da çalışmak için Almanca öğreniyorum.|ih lerne doyç, um in doyçlant tsu arbaytın|Ne için? → um … zu
Ich spare Geld, / *um* ein Auto *zu kaufen*.|Araba almak için para biriktiriyorum.|ih şpa:re gelt, um ayn auto tsu kaufın|Araba almak için
Ich *muss* Deutsch _lernen_.|Almanca öğrenmem lazım.|ih mus doyç lernın|muss + mastar: zu yok
Ich versuche, / jeden Tag Deutsch *zu sprechen*.|Her gün Almanca konuşmaya çalışıyorum.|ih fersu:he, ye:dın ta:k doyç tsu şprehın|Neyi deniyorum?|||x
Es ist wichtig, / pünktlich *zu sein*.|Dakik olmak önemlidir.|es ist vihtih, pünktlih tsu zayn|Es ist + sıfat + zu|||x
Ich habe vor, / einen Deutschkurs *zu machen*.|Bir Almanca kursuna gitmeyi planlıyorum.|ih ha:be fo:r, aynın doyçkurs tsu mahın|vorhaben + zu|||x
Hast du Lust, / ins Kino *zu gehen*?|Sinemaya gitmeye canın var mı?|hast du: lust, ins ki:no tsu ge:ın|Lust haben + zu|||x
Ich gehe zum Amt, / *um* einen Antrag *zu stellen*.|Başvuru yapmak için daireye gidiyorum.|ih ge:e tsum amt, um aynın antra:k tsu ştelın|um … zu = …mek için|||x
Ich arbeite viel, / *um* meiner Familie *zu helfen*.|Aileme yardım etmek için çok çalışıyorum.|ih arbayte fi:l, um maynır fami:liye tsu helfın|um … zu|||x
Ich *kann* gut Deutsch _verstehen_.|Almancayı iyi anlayabiliyorum.|ih kan gu:t doyç ferşte:ın|kann + mastar: zu yok|||x

=bag|⚡|aber · obwohl · deshalb|Cümleleri bağlamak
+Obwohl ich wenig Zeit habe, lerne ich jeden Tag Deutsch.
!aber, und, oder sırayı değiştirmez. obwohl ve weil yan cümlesinde fiil sona gider; yan cümle başa gelirse ana cümle fiille başlar. deshalb'dan hemen sonra fiil gelir.
Ich möchte Deutsch lernen, / *aber* ich habe keine Zeit.|Almanca öğrenmek istiyorum ama vaktim yok.|ih möhte doyç lernın, a:bır ih ha:be kayne tsayt|aber: sıra değişmez
*Obwohl* ich wenig Zeit _habe_, / _lerne_ ich jeden Tag Deutsch.|Az vaktim olmasına rağmen her gün Almanca öğreniyorum.|o:pvo:l ih ve:nih tsayt ha:be, lerne ih ye:dın ta:k doyç|Yan cümle başta → ana cümle fiille başlar
Ich lerne jeden Tag, / *obwohl* ich müde _bin_.|Yorgun olmama rağmen her gün çalışıyorum.|ih lerne ye:dın ta:k, o:pvo:l ih mü:de bin|obwohl → fiil sonda
*Weil* ich in Deutschland _lebe_, / _lerne_ ich Deutsch.|Almanya'da yaşadığım için Almanca öğreniyorum.|vayl ih in doyçlant le:be, lerne ih doyç|Yan cümle başta → lerne ich
Ich habe morgen eine Prüfung, / *deshalb* _lerne_ ich heute.|Yarın sınavım var, bu yüzden bugün çalışıyorum.|ih ha:be morgın ayne prü:fung, deshalp lerne ih hoyte|deshalb + fiil
Ich bin müde, / *aber* ich muss noch arbeiten.|Yorgunum ama hâlâ çalışmam lazım.|ih bin mü:de, a:bır ih mus noh arbaytın|aber: sıra değişmez|||x
Ich trinke Tee, / *und* meine Frau trinkt Kaffee.|Ben çay içiyorum, karım da kahve içiyor.|ih trinke te:, unt mayne frau trinkt kafe:|und: sıra değişmez|||x
*Obwohl* es _regnet_, / _gehe_ ich spazieren.|Yağmur yağmasına rağmen yürüyüşe çıkıyorum.|o:pvo:l es re:gnet, ge:e ih şpatsi:rın|Yan cümle başta → gehe ich|||x
Ich gehe zur Arbeit, / *obwohl* ich krank _bin_.|Hasta olmama rağmen işe gidiyorum.|ih ge:e tsu:r arbayt, o:pvo:l ih krank bin|obwohl → fiil sonda|||x
Der Bus kommt nicht, / *deshalb* _nehme_ ich ein Taxi.|Otobüs gelmiyor, bu yüzden taksiye biniyorum.|de:r bus komt niht, deshalp ne:me ih ayn taksi|deshalb + fiil|||x
*Wenn* ich Zeit _habe_, / _besuche_ ich meine Eltern.|Vaktim olunca annemleri ziyaret ediyorum.|ven ih tsayt ha:be, bezu:he ih mayne eltırn|Yan cümle başta → besuche ich|||x
Ich kann nicht kommen, / *denn* ich habe einen Termin.|Gelemiyorum, çünkü bir randevum var.|ih kan niht komın, den ih ha:be aynın termi:n|denn: sıra değişmez (weil'den farklı)|||x

=zincir|🏆|Zincir|Hepsi bir arada
+Obwohl ich wenig Zeit habe, versuche ich jeden Tag Deutsch zu lernen, weil ich in Deutschland arbeiten möchte.
!Uzun cümle, öğrendiğin parçaların birleşimidir. Her parçada fiilin yerine ayrı ayrı dikkat et.
*Obwohl* ich wenig Zeit _habe_, / _versuche_ ich jeden Tag Deutsch *zu lernen*, / *weil* ich in Deutschland arbeiten _möchte_.|Az vaktim olmasına rağmen her gün Almanca öğrenmeye çalışıyorum, çünkü Almanya'da çalışmak istiyorum.|o:pvo:l ih ve:nih tsayt ha:be, fersu:he ih ye:dın ta:k doyç tsu lernın, vayl ih in doyçlant arbaytın möhte|Obwohl başta → ana cümle fiille başlar: versuche ich||karşıtlık · obwohl;girişim · zu + mastar;neden · weil|me
*Wenn* ich mehr Zeit _hätte_, / *würde* ich jeden Tag Deutsch _lernen_, / *um* schneller *zu sprechen*.|Daha çok vaktim olsaydı daha hızlı konuşmak için her gün Almanca öğrenirdim.|ven ih me:r tsayt hete, vürde ih ye:dın ta:k doyç lernın, um şnelır tsu şprehın|wenn → würde → um … zu||koşul · wenn;sonuç · würde;amaç · um … zu
Ich habe eine Lehrerin, / *die* sehr gut _erklärt_, / *deshalb* _lerne_ ich gern Deutsch.|Çok iyi anlatan bir öğretmenim var, bu yüzden Almancayı severek öğreniyorum.|ih ha:be ayne le:rerin, di: ze:r gu:t erkle:rt, deshalp lerne ih gern doyç|die → fiil sonda; deshalb → fiil hemen||ana cümle;açıklama · die;sonuç · deshalb
*Seit zwei Jahren* _wohne_ ich in Köln, / *aber* ich weiß nicht, / *ob* ich hier _bleibe_.|İki yıldır Köln'de oturuyorum ama burada kalıp kalmayacağımı bilmiyorum.|zayt tsvay ya:rın vo:ne ih in köln, a:bır ih vays niht, op ih hi:r blaybe|seit başta → wohne ich; ob → fiil sonda||zaman · seit;bağlaç · aber;soru · ob
Ich glaube, / *dass* ich die Prüfung _schaffe_, / *weil* ich jeden Tag _lerne_.|Her gün çalıştığım için sınavı geçeceğime inanıyorum.|ih glaube, das ih di: prü:fung şafe, vayl ih ye:dın ta:k lerne|dass ve weil → iki fiil de sonda||ana cümle;düşünce · dass;neden · weil|x
*Gestern* _war_ ich beim Arzt, / *weil* ich Fieber _hatte_, / *aber* heute geht es mir *besser*.|Dün ateşim olduğu için doktordaydım ama bugün daha iyiyim.|gestırn va:r ih baym artst, vayl ih fi:bır hate, a:bır hoyte ge:t es mi:r besır|Gestern başta → war ich; aber sıra değiştirmez||zaman · gestern;neden · weil;karşılaştırma · besser|x
Ich suche eine Wohnung, / *die* nicht so teuer _ist_, / *um* näher an meiner Arbeit *zu wohnen*.|İşime daha yakın oturmak için çok pahalı olmayan bir daire arıyorum.|ih zu:he ayne vo:nung, di: niht zo: toyır ist, um ne:ır an maynır arbayt tsu vo:nın|die → fiil sonda; um … zu → mastar sonda||ana cümle;açıklama · die;amaç · um … zu|x
*Wenn* der Bus nicht _kommt_, / _nehme_ ich ein Taxi, / *obwohl* es teuer _ist_.|Otobüs gelmezse pahalı olmasına rağmen taksiye binerim.|ven de:r bus niht komt, ne:me ih ayn taksi, o:pvo:l es toyır ist|wenn başta → nehme ich; obwohl → fiil sonda||koşul · wenn;ana cümle;karşıtlık · obwohl|x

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
