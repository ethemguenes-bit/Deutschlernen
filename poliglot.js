// Poliglot yolu: 10 aşama × 20 cümle. Her cümlede 4 adım: dinle-gölgele, anla, iki yönlü çeviri, aralıklı tekrar.
// "=kimlik|emoji|başlık|alt başlık"
// "Almanca|Türkçe|okunuş|kelime kelime|ipucu|me"
// Kelime kelime: "Almanca=Türkçe;..." · "!" ile başlayan parça fiildir (kırmızı).
// me: {ad} ve {sehir} "Kendimi tanıtıyorum" bilgileriyle dolar; Türkçede {sehirde} = Köln'de.
// Okunuş: ":" uzun ünlü, ı = zayıf "e/er", ş = sch, ts = z, h = ch.
window.POL_RAW = `
=ilk|👋|İlk temas|Selamlaşma, tanışma, kendini tanıtma
Guten Morgen!|Günaydın!|gu:tın morgın|Guten=iyi;Morgen=sabah|Öğlene kadar Guten Morgen, sonra Guten Tag, akşam Guten Abend.
Hallo, wie geht's?|Merhaba, nasılsın?|halo, vi: ge:ts|Hallo=merhaba;wie=nasıl;!geht's=gidiyor|Kelimesi kelimesine: "Nasıl gidiyor?"
Danke, gut. Und dir?|Teşekkürler, iyiyim. Ya sen?|danke, gu:t. unt di:r|Danke=teşekkürler;gut=iyi;und=ve;dir=sana|Resmî konuşmada: Und Ihnen?
Ich heiße {ad}.|Adım {ad}.|ih hayse {ad}|ich=ben;!heiße=adlandırılırım;{ad}={ad}||me
Wie heißen Sie?|Adınız nedir?|vi: haysın zi:|wie=nasıl;!heißen=adlandırılmak;Sie=siz|Soru kelimesinden hemen sonra fiil gelir.
Freut mich!|Memnun oldum!|froyt mih|!freut=sevindirir;mich=beni
Ich komme aus der Türkei.|Türkiye'den geliyorum.|ih kome aus de:r türkay|ich=ben;!komme=geliyorum;aus der Türkei=Türkiye'den|Türkei kadın cinsidir: aus der Türkei.
Woher kommen Sie?|Nerelisiniz?|vo:he:r komın zi:|woher=nereden;!kommen=gelmek;Sie=siz
Ich wohne in {sehir}.|{sehirde} oturuyorum.|ih vo:ne in {sehir}|ich=ben;!wohne=oturuyorum;in {sehir}={sehirde}||me
Wo wohnen Sie?|Nerede oturuyorsunuz?|vo: vo:nın zi:|wo=nerede;!wohnen=oturmak;Sie=siz
Ich lerne Deutsch.|Almanca öğreniyorum.|ih lerne doyç|ich=ben;!lerne=öğreniyorum;Deutsch=Almanca
Ich spreche ein bisschen Deutsch.|Biraz Almanca konuşuyorum.|ih şprehe ayn bishın doyç|ich=ben;!spreche=konuşuyorum;ein bisschen=biraz;Deutsch=Almanca
Sprechen Sie Türkisch?|Türkçe konuşuyor musunuz?|şprehın zi: türkiş|!Sprechen=konuşmak;Sie=siz;Türkisch=Türkçe|Evet/hayır sorusunda fiil en başa gelir.
Ich bin verheiratet.|Evliyim.|ih bin ferhayra:tet|ich=ben;!bin=-im;verheiratet=evli
Ich habe zwei Kinder.|İki çocuğum var.|ih ha:be tsvay kindır|ich=ben;!habe=sahibim;zwei=iki;Kinder=çocuklar|Almancada "var" demek için haben (sahip olmak) kullanılır.
Ich arbeite als Fahrer.|Şoför olarak çalışıyorum.|ih arbayte als fa:rır|ich=ben;!arbeite=çalışıyorum;als=olarak;Fahrer=şoför
Ich bin seit zwei Jahren hier.|İki yıldır buradayım.|ih bin zayt tsvay ya:rın hi:r|ich=ben;!bin=-im;seit=-dır/-den beri;zwei Jahren=iki yıl;hier=burada|seit + süre: fiil şimdiki zamanda kalır.
Entschuldigung, ich verstehe nicht.|Pardon, anlamıyorum.|entşuldigung, ih ferşte:e niht|Entschuldigung=pardon;ich=ben;!verstehe=anlıyorum;nicht=değil|nicht fiilden sonra gelir.
Können Sie das bitte wiederholen?|Lütfen tekrar eder misiniz?|könın zi: das bite vi:dırho:lın|!Können=-ebilmek;Sie=siz;das=bunu;bitte=lütfen;!wiederholen=tekrarlamak|Yardımcı fiil başta, asıl fiil en sonda.
Tschüss, bis morgen!|Hoşça kal, yarın görüşürüz!|çüs, bis morgın|Tschüss=hoşça kal;bis=-e kadar;morgen=yarın

=istek|🛒|Ne istiyorum?|İstek, rica, alışveriş
Ich hätte gern einen Kaffee.|Bir kahve rica ediyorum.|ih hete gern aynın kafe:|ich=ben;!hätte gern=isterdim;einen Kaffee=bir kahve|hätte gern = kibar "istiyorum". Kafede, fırında, her yerde.
Ich möchte ein Wasser, bitte.|Bir su istiyorum, lütfen.|ih möhte ayn vasır, bite|ich=ben;!möchte=istiyorum;ein Wasser=bir su;bitte=lütfen
Können Sie mir bitte helfen?|Bana yardım edebilir misiniz?|könın zi: mi:r bite helfın|!Können=-ebilmek;Sie=siz;mir=bana;bitte=lütfen;!helfen=yardım etmek|helfen + mir/dir/Ihnen (Dativ).
Wie viel kostet das?|Bu ne kadar?|vi: fi:l kostet das|wie viel=ne kadar;!kostet=tutuyor;das=bu
Das ist zu teuer.|Bu çok pahalı.|das ist tsu: toyır|das=bu;!ist=-dır;zu=fazla;teuer=pahalı|zu = "gereğinden fazla". sehr = çok (olumlu da olabilir).
Haben Sie das auch in Größe M?|Bunun M bedeni de var mı?|ha:bın zi: das auh in grö:se em|!Haben=sahip olmak;Sie=siz;das=bunu;auch=de;in Größe M=M bedende
Ich suche eine Wohnung in {sehir}.|{sehirde} bir ev arıyorum.|ih zu:he ayne vo:nung in {sehir}|ich=ben;!suche=arıyorum;eine Wohnung=bir daire;in {sehir}={sehirde}||me
Ich brauche einen Termin.|Bir randevuya ihtiyacım var.|ih brauhe aynın termi:n|ich=ben;!brauche=ihtiyacım var;einen Termin=bir randevu|brauchen her zaman Akkusativ ister: einen Termin.
Darf ich hier sitzen?|Buraya oturabilir miyim?|darf ih hi:r zitsın|!Darf=-ebilir miyim;ich=ben;hier=burada;!sitzen=oturmak|Soru: yardımcı fiil başa, asıl fiil sona.
Ich möchte das umtauschen.|Bunu değiştirmek istiyorum.|ih möhte das umtauşın|ich=ben;!möchte=istiyorum;das=bunu;!umtauschen=değiştirmek|Mağazada fiş (Kassenbon) ile birlikte söyle.
Kann ich mit Karte zahlen?|Kartla ödeyebilir miyim?|kan ih mit karte tsa:lın|!Kann=-ebilir;ich=ben;mit Karte=kartla;!zahlen=ödemek
Die Rechnung, bitte.|Hesap, lütfen.|di: rehnung, bite|die Rechnung=hesap;bitte=lütfen
Ich nehme das.|Bunu alıyorum.|ih ne:me das|ich=ben;!nehme=alıyorum;das=bunu|Restoranda sipariş verirken de: Ich nehme die Suppe.
Geben Sie mir bitte zwei Brötchen.|Bana iki küçük ekmek verin, lütfen.|ge:bın zi: mi:r bite tsvay brö:thın|!Geben=vermek;Sie=siz;mir=bana;bitte=lütfen;zwei Brötchen=iki küçük ekmek|Sie ile emir: fiil başta, sonra Sie.
Ich hätte gern ein Kilo Tomaten.|Bir kilo domates istiyorum.|ih hete gern ayn ki:lo toma:tın|ich=ben;!hätte gern=isterdim;ein Kilo=bir kilo;Tomaten=domates
Haben Sie etwas Billigeres?|Daha ucuz bir şeyiniz var mı?|ha:bın zi: etvas biligırıs|!Haben=sahip olmak;Sie=siz;etwas=bir şey;Billigeres=daha ucuz
Ich möchte ein Konto eröffnen.|Bir hesap açmak istiyorum.|ih möhte ayn konto eröfnın|ich=ben;!möchte=istiyorum;ein Konto=bir hesap;!eröffnen=açmak
Könnten Sie das Fenster aufmachen?|Pencereyi açabilir miydiniz?|köntın zi: das fenstır aufmahın|!Könnten=-ebilir miydiniz;Sie=siz;das Fenster=pencereyi;!aufmachen=açmak|Könnten, Können'den daha kibardır.
Ich hätte gern eine Fahrkarte nach Berlin.|Berlin'e bir bilet istiyorum.|ih hete gern ayne fa:rkarte na:h berli:n|ich=ben;!hätte gern=isterdim;eine Fahrkarte=bir bilet;nach Berlin=Berlin'e|Şehir ve ülkeye giderken: nach.
Das ist alles, danke.|Hepsi bu, teşekkürler.|das ist ales, danke|das=bu;!ist=-dır;alles=hepsi;danke=teşekkürler

=soru|❓|Soru sormak|Wo, wann, wie, warum, yol sormak
Wo ist der Bahnhof?|Tren istasyonu nerede?|vo: ist de:r ba:nho:f|wo=nerede;!ist=-dır;der Bahnhof=istasyon
Wie komme ich zum Rathaus?|Belediyeye nasıl giderim?|vi: kome ih tsum ra:thaus|wie=nasıl;!komme=gelirim;ich=ben;zum Rathaus=belediyeye|zum = zu dem. Bir yere nasıl gidilir diye sorarken.
Wann fährt der nächste Bus?|Bir sonraki otobüs ne zaman kalkıyor?|van fe:rt de:r ne:hste bus|wann=ne zaman;!fährt=gidiyor;der nächste Bus=sonraki otobüs
Wann beginnt der Kurs?|Kurs ne zaman başlıyor?|van begint de:r kurs|wann=ne zaman;!beginnt=başlıyor;der Kurs=kurs
Was bedeutet dieses Wort?|Bu kelime ne demek?|vas bedoytet di:zıs vort|was=ne;!bedeutet=anlamına gelir;dieses Wort=bu kelime
Wie sagt man das auf Deutsch?|Bu Almancada nasıl denir?|vi: za:kt man das auf doyç|wie=nasıl;!sagt=söyler;man=insan;das=bunu;auf Deutsch=Almanca
Warum ist der Laden geschlossen?|Dükkân neden kapalı?|varum ist de:r la:dın geşlosın|warum=neden;!ist=-dır;der Laden=dükkân;geschlossen=kapalı
Wer ist Ihr Arzt?|Doktorunuz kim?|ve:r ist i:r artst|wer=kim;!ist=-dır;Ihr Arzt=doktorunuz
Wie lange dauert das?|Bu ne kadar sürer?|vi: lange dauırt das|wie lange=ne kadar süre;!dauert=sürer;das=bu
Wie spät ist es?|Saat kaç?|vi: şpe:t ist es|wie spät=ne kadar geç;!ist=-dır;es=o|Diğer yol: Wie viel Uhr ist es?
Ist hier ein Supermarkt in der Nähe?|Yakında bir süpermarket var mı?|ist hi:r ayn zu:pırmarkt in de:r ne:e|!Ist=var mı;hier=burada;ein Supermarkt=bir süpermarket;in der Nähe=yakında
Welcher Bus fährt zum Krankenhaus?|Hangi otobüs hastaneye gidiyor?|velhır bus fe:rt tsum krankınhaus|welcher=hangi;Bus=otobüs;!fährt=gidiyor;zum Krankenhaus=hastaneye
Wo kann ich das Formular abgeben?|Formu nereye teslim edebilirim?|vo: kan ih das formula:r apge:bın|wo=nerede;!kann=-ebilirim;ich=ben;das Formular=formu;!abgeben=teslim etmek
Haben Sie heute Zeit?|Bugün vaktiniz var mı?|ha:bın zi: hoyte tsayt|!Haben=sahip olmak;Sie=siz;heute=bugün;Zeit=vakit
Was machen Sie beruflich?|Mesleğiniz ne?|vas mahın zi: beru:flih|was=ne;!machen=yapmak;Sie=siz;beruflich=meslek olarak
Wie alt sind Ihre Kinder?|Çocuklarınız kaç yaşında?|vi: alt zint i:re kindır|wie alt=kaç yaşında;!sind=-dırlar;Ihre Kinder=çocuklarınız
Woher wissen Sie das?|Bunu nereden biliyorsunuz?|vo:he:r visın zi: das|woher=nereden;!wissen=bilmek;Sie=siz;das=bunu
Kann ich Sie etwas fragen?|Size bir şey sorabilir miyim?|kan ih zi: etvas fra:gın|!Kann=-ebilir;ich=ben;Sie=sizi;etwas=bir şey;!fragen=sormak|fragen + Akkusativ: Ich frage Sie (sizi sorarım = size sorarım).
Muss ich hier umsteigen?|Burada aktarma yapmam gerekiyor mu?|mus ih hi:r umştaygın|!Muss=-meli;ich=ben;hier=burada;!umsteigen=aktarma yapmak
Gibt es hier WLAN?|Burada internet var mı?|gipt es hi:r ve:la:n|!Gibt es=var mı;hier=burada;WLAN=kablosuz internet|es gibt = "var" (genel olarak bir şeyin varlığı).

=gun|⏰|Günüm|Günlük rutin, saatler
Ich stehe um sechs Uhr auf.|Saat altıda kalkarım.|ih şte:e um zeks u:r auf|ich=ben;!stehe … auf=kalkarım;um sechs Uhr=saat altıda|Ayrılan fiil: stehe … auf. Ön ek en sona gider.
Zuerst trinke ich einen Tee.|Önce bir çay içerim.|tsu:e:rst trinke ih aynın te:|zuerst=önce;!trinke=içerim;ich=ben;einen Tee=bir çay|Cümle zuerst ile başlarsa fiil 2. sırada kalır, özne fiilden sonra gelir.
Dann frühstücke ich mit meiner Familie.|Sonra ailemle kahvaltı yaparım.|dan frü:ştüke ih mit maynır fami:liye|dann=sonra;!frühstücke=kahvaltı yaparım;ich=ben;mit meiner Familie=ailemle
Ich bringe die Kinder zur Schule.|Çocukları okula götürürüm.|ih bringe di: kindır tsu:r şu:le|ich=ben;!bringe=götürürüm;die Kinder=çocukları;zur Schule=okula
Ich fahre mit der Straßenbahn zur Arbeit.|İşe tramvayla giderim.|ih fa:re mit de:r ştra:sınba:n tsu:r arbayt|ich=ben;!fahre=giderim;mit der Straßenbahn=tramvayla;zur Arbeit=işe|Araçla gitmek: fahren mit + Dativ.
Ich arbeite von acht bis vier.|Sekizden dörde kadar çalışırım.|ih arbayte fon aht bis fi:r|ich=ben;!arbeite=çalışırım;von acht=sekizden;bis vier=dörde kadar
In der Mittagspause esse ich ein Brot.|Öğle arasında bir ekmek yerim.|in de:r mita:kspauze ese ih ayn bro:t|in der Mittagspause=öğle arasında;!esse=yerim;ich=ben;ein Brot=bir ekmek
Um fünf Uhr komme ich nach Hause.|Saat beşte eve gelirim.|um fünf u:r kome ih na:h hauze|um fünf Uhr=saat beşte;!komme=gelirim;ich=ben;nach Hause=eve|nach Hause = eve (gidiş), zu Hause = evde.
Am Abend koche ich für meine Familie.|Akşamları ailem için yemek yaparım.|am a:bınt kohe ih fü:r mayne fami:liye|am Abend=akşam;!koche=yemek pişiririm;ich=ben;für meine Familie=ailem için
Danach sehe ich ein bisschen fern.|Ondan sonra biraz televizyon izlerim.|dana:h ze:e ih ayn bishın fern|danach=ondan sonra;!sehe … fern=televizyon izlerim;ich=ben;ein bisschen=biraz
Ich gehe um elf Uhr ins Bett.|Saat on birde yatarım.|ih ge:e um elf u:r ins bet|ich=ben;!gehe=giderim;um elf Uhr=saat on birde;ins Bett=yatağa
Am Wochenende schlafe ich lange.|Hafta sonu uzun uyurum.|am vohınende şla:fe ih lange|am Wochenende=hafta sonu;!schlafe=uyurum;ich=ben;lange=uzun
Montags habe ich Deutschkurs.|Pazartesileri Almanca kursum var.|mo:nta:ks ha:be ih doyçkurs|montags=pazartesileri;!habe=sahibim;ich=ben;Deutschkurs=Almanca kursu
Ich kaufe am Samstag ein.|Cumartesi alışveriş yaparım.|ih kaufe am zamsta:k ayn|ich=ben;!kaufe … ein=alışveriş yaparım;am Samstag=cumartesi
Manchmal gehe ich spazieren.|Bazen yürüyüşe çıkarım.|manhma:l ge:e ih şpatsi:rın|manchmal=bazen;!gehe=giderim;ich=ben;!spazieren=yürüyüş yapmak
Ich habe heute keine Zeit.|Bugün vaktim yok.|ih ha:be hoyte kayne tsayt|ich=ben;!habe=sahibim;heute=bugün;keine Zeit=vakit yok|İsimleri olumsuz yapmak için kein/keine.
Ich bin müde.|Yorgunum.|ih bin mü:de|ich=ben;!bin=-im;müde=yorgun
Ich muss heute lange arbeiten.|Bugün uzun çalışmam gerekiyor.|ih mus hoyte lange arbaytın|ich=ben;!muss=-meliyim;heute=bugün;lange=uzun;!arbeiten=çalışmak|muss + mastar sonda.
Meine Frau arbeitet im Krankenhaus.|Eşim hastanede çalışıyor.|mayne frau arbaytet im krankınhaus|meine Frau=eşim;!arbeitet=çalışıyor;im Krankenhaus=hastanede
Jeden Tag lerne ich zehn Wörter.|Her gün on kelime öğrenirim.|ye:dın ta:k lerne ih tse:n vörtır|jeden Tag=her gün;!lerne=öğrenirim;ich=ben;zehn Wörter=on kelime

=dun|📅|Dün ne oldu?|Perfekt ile geçmiş zaman
Gestern habe ich viel gearbeitet.|Dün çok çalıştım.|gestırn ha:be ih fi:l gearbaytet|gestern=dün;!habe=yardımcı fiil;ich=ben;viel=çok;!gearbeitet=çalıştım|Perfekt: haben/sein 2. sırada + ge-…-t sonda.
Ich habe meine Mutter angerufen.|Annemi aradım.|ih ha:be mayne mutır angeru:fın|ich=ben;!habe=yardımcı fiil;meine Mutter=annemi;!angerufen=aradım
Wir sind ins Kino gegangen.|Sinemaya gittik.|vi:r zint ins ki:no gegangın|wir=biz;!sind=yardımcı fiil;ins Kino=sinemaya;!gegangen=gittik|Hareket fiilleri (gehen, fahren, kommen) sein ile.
Ich bin mit dem Zug gefahren.|Trenle gittim.|ih bin mit de:m tsu:k gefa:rın|ich=ben;!bin=yardımcı fiil;mit dem Zug=trenle;!gefahren=gittim
Was hast du am Wochenende gemacht?|Hafta sonu ne yaptın?|vas hast du: am vohınende gemaht|was=ne;!hast=yardımcı fiil;du=sen;am Wochenende=hafta sonu;!gemacht=yaptın
Ich habe meine Freunde getroffen.|Arkadaşlarımla buluştum.|ih ha:be mayne froynde getrofın|ich=ben;!habe=yardımcı fiil;meine Freunde=arkadaşlarımı;!getroffen=buluştum
Wir haben zusammen gegessen.|Birlikte yemek yedik.|vi:r ha:bın tsuzamın gegesın|wir=biz;!haben=yardımcı fiil;zusammen=birlikte;!gegessen=yedik
Ich habe gut geschlafen.|İyi uyudum.|ih ha:be gu:t geşla:fın|ich=ben;!habe=yardımcı fiil;gut=iyi;!geschlafen=uyudum
Ich habe den Bus verpasst.|Otobüsü kaçırdım.|ih ha:be de:n bus ferpast|ich=ben;!habe=yardımcı fiil;den Bus=otobüsü;!verpasst=kaçırdım|ver-, be-, er- ile başlayan fiillerde ge- yok: verpasst.
Ich bin zu spät gekommen.|Geç kaldım.|ih bin tsu: şpe:t gekomın|ich=ben;!bin=yardımcı fiil;zu spät=çok geç;!gekommen=geldim
Hast du die E-Mail bekommen?|E-postayı aldın mı?|hast du: di: i:me:l bekomın|!Hast=yardımcı fiil;du=sen;die E-Mail=e-postayı;!bekommen=aldın
Ich habe es vergessen.|Unuttum.|ih ha:be es fergesın|ich=ben;!habe=yardımcı fiil;es=onu;!vergessen=unuttum
Letzte Woche war ich krank.|Geçen hafta hastaydım.|letste vohe va:r ih krank|letzte Woche=geçen hafta;!war=idim;ich=ben;krank=hasta|sein ve haben konuşmada da çoğu zaman war / hatte olur.
Ich hatte keine Zeit.|Vaktim yoktu.|ih hate kayne tsayt|ich=ben;!hatte=sahiptim;keine Zeit=vakit yok
Ich habe eine neue Arbeit gefunden.|Yeni bir iş buldum.|ih ha:be ayne noye arbayt gefundın|ich=ben;!habe=yardımcı fiil;eine neue Arbeit=yeni bir iş;!gefunden=buldum
Wir sind nach {sehir} umgezogen.|{sehire} taşındık.|vi:r zint na:h {sehir} umgetso:gın|wir=biz;!sind=yardımcı fiil;nach {sehir}={sehire};!umgezogen=taşındık||me
Ich habe die Prüfung bestanden.|Sınavı geçtim.|ih ha:be di: prü:fung beştandın|ich=ben;!habe=yardımcı fiil;die Prüfung=sınavı;!bestanden=geçtim
Was ist passiert?|Ne oldu?|vas ist pasi:rt|was=ne;!ist=yardımcı fiil;!passiert=oldu|-ieren ile biten fiillerde ge- yok: passiert, telefoniert.
Ich habe dir eine Nachricht geschrieben.|Sana bir mesaj yazdım.|ih ha:be di:r ayne na:hriht geşri:bın|ich=ben;!habe=yardımcı fiil;dir=sana;eine Nachricht=bir mesaj;!geschrieben=yazdım
Ich bin vor drei Jahren nach Deutschland gekommen.|Üç yıl önce Almanya'ya geldim.|ih bin fo:r dray ya:rın na:h doyçlant gekomın|ich=ben;!bin=yardımcı fiil;vor drei Jahren=üç yıl önce;nach Deutschland=Almanya'ya;!gekommen=geldim|vor + süre = "… önce". seit = "…den beri".

=plan|🗓️|Planlarım|Gelecek, randevu, davet
Morgen gehe ich zum Arzt.|Yarın doktora gidiyorum.|morgın ge:e ih tsum artst|morgen=yarın;!gehe=gidiyorum;ich=ben;zum Arzt=doktora|Yakın gelecek için şimdiki zaman yeterli.
Ich werde nächstes Jahr die Prüfung machen.|Gelecek yıl sınava gireceğim.|ih ve:rde ne:hstıs ya:r di: prü:fung mahın|ich=ben;!werde=-eceğim;nächstes Jahr=gelecek yıl;die Prüfung=sınavı;!machen=yapmak|werden + mastar sonda = gelecek zaman.
Hast du am Samstag Zeit?|Cumartesi vaktin var mı?|hast du: am zamsta:k tsayt|!Hast=sahip misin;du=sen;am Samstag=cumartesi;Zeit=vakit
Wollen wir zusammen Kaffee trinken?|Birlikte kahve içelim mi?|volın vi:r tsuzamın kafe: trinkın|!Wollen=istemek;wir=biz;zusammen=birlikte;Kaffee=kahve;!trinken=içmek|Wollen wir …? = "…elim mi?" Arkadaşça bir teklif.
Ich möchte einen Termin vereinbaren.|Randevu almak istiyorum.|ih möhte aynın termi:n ferayba:rın|ich=ben;!möchte=istiyorum;einen Termin=bir randevu;!vereinbaren=kararlaştırmak
Passt Ihnen Dienstag um zehn?|Salı saat on size uyar mı?|past i:nın di:nsta:k um tse:n|!Passt=uyar;Ihnen=size;Dienstag=salı;um zehn=saat onda
Am Montag kann ich leider nicht.|Pazartesi maalesef olmuyor.|am mo:nta:k kan ih layder niht|am Montag=pazartesi;!kann=-ebilirim;ich=ben;leider=maalesef;nicht=değil
Wir fahren im Sommer in die Türkei.|Yazın Türkiye'ye gidiyoruz.|vi:r fa:rın im zomır in di: türkay|wir=biz;!fahren=gidiyoruz;im Sommer=yazın;in die Türkei=Türkiye'ye|Türkei artikelli: in die Türkei (oraya), in der Türkei (orada).
Ich lade dich zu meinem Geburtstag ein.|Seni doğum günüme davet ediyorum.|ih la:de dih tsu: maynım gebu:rtsta:k ayn|ich=ben;!lade … ein=davet ediyorum;dich=seni;zu meinem Geburtstag=doğum günüme
Ich komme gern.|Memnuniyetle gelirim.|ih kome gern|ich=ben;!komme=gelirim;gern=memnuniyetle
Ich muss den Termin leider absagen.|Randevuyu maalesef iptal etmem gerekiyor.|ih mus de:n termi:n layder apza:gın|ich=ben;!muss=-meliyim;den Termin=randevuyu;leider=maalesef;!absagen=iptal etmek
Können wir den Termin verschieben?|Randevuyu erteleyebilir miyiz?|könın vi:r de:n termi:n ferşi:bın|!Können=-ebilmek;wir=biz;den Termin=randevuyu;!verschieben=ertelemek
Ich plane, einen Führerschein zu machen.|Ehliyet almayı planlıyorum.|ih pla:ne, aynın fü:rırşayn tsu: mahın|ich=ben;!plane=planlıyorum;einen Führerschein=bir ehliyet;zu machen=yapmayı|planen, versuchen, vergessen + zu + mastar.
Nächste Woche fange ich einen neuen Job an.|Gelecek hafta yeni bir işe başlıyorum.|ne:hste vohe fange ih aynın noyın cop an|nächste Woche=gelecek hafta;!fange … an=başlıyorum;ich=ben;einen neuen Job=yeni bir iş
Ich hoffe, dass es morgen nicht regnet.|Umarım yarın yağmur yağmaz.|ih hofe, das es morgın niht re:gnet|ich=ben;!hoffe=umarım;dass=ki;es=o;morgen=yarın;nicht=değil;!regnet=yağmur yağar|dass ile fiil en sona gider.
Wann treffen wir uns?|Ne zaman buluşuyoruz?|van trefın vi:r uns|wann=ne zaman;!treffen=buluşmak;wir=biz;uns=kendimizi
Treffen wir uns um sieben vor dem Kino!|Saat yedide sinemanın önünde buluşalım!|trefın vi:r uns um zi:bın fo:r de:m ki:no|!Treffen=buluşmak;wir=biz;uns=kendimizi;um sieben=yedide;vor dem Kino=sinemanın önünde
Ich rufe dich heute Abend an.|Bu akşam seni ararım.|ih ru:fe dih hoyte a:bınt an|ich=ben;!rufe … an=ararım;dich=seni;heute Abend=bu akşam
Im Urlaub möchte ich mich ausruhen.|Tatilde dinlenmek istiyorum.|im u:rlaup möhte ih mih ausru:ın|im Urlaub=tatilde;!möchte=istiyorum;ich=ben;mich=kendimi;!ausruhen=dinlenmek
Bis bald!|Görüşmek üzere!|bis balt|bis=-e kadar;bald=yakında

=fikir|💭|Bence…|Fikir, katılma, itiraz
Ich finde, das ist eine gute Idee.|Bence bu iyi bir fikir.|ih finde, das ist ayne gu:te ide:|ich=ben;!finde=buluyorum;das=bu;!ist=-dır;eine gute Idee=iyi bir fikir|Ich finde … = "Bence …". Görüş söylemenin en kolay yolu.
Meiner Meinung nach ist das zu teuer.|Bana göre bu çok pahalı.|maynır maynung na:h ist das tsu: toyır|meiner Meinung nach=bana göre;!ist=-dır;das=bu;zu teuer=çok pahalı|Bu kalıpla başlayınca fiil hemen gelir: … nach ist das …
Ich glaube, er hat recht.|Sanırım o haklı.|ih glaube, e:r hat reht|ich=ben;!glaube=sanırım;er=o;!hat=sahip;recht=haklılık
Da hast du recht.|Orada haklısın.|da: hast du: reht|da=orada;!hast=sahipsin;du=sen;recht=haklılık
Das stimmt.|Doğru.|das ştimt|das=bu;!stimmt=doğru
Ich bin deiner Meinung.|Seninle aynı fikirdeyim.|ih bin daynır maynung|ich=ben;!bin=-im;deiner Meinung=senin fikrinde
Ich bin nicht sicher.|Emin değilim.|ih bin niht zihır|ich=ben;!bin=-im;nicht=değil;sicher=emin
Das sehe ich anders.|Ben bunu farklı görüyorum.|das ze:e ih andırs|das=bunu;!sehe=görüyorum;ich=ben;anders=farklı|Kibar bir itiraz. Sert "Nein!" yerine.
Ich bin dagegen.|Ben buna karşıyım.|ih bin dage:gın|ich=ben;!bin=-im;dagegen=karşı
Einerseits ist es praktisch, andererseits teuer.|Bir yandan pratik, öte yandan pahalı.|aynırzayts ist es praktiş, andırırzayts toyır|einerseits=bir yandan;!ist=-dır;es=o;praktisch=pratik;andererseits=öte yandan;teuer=pahalı
Das ist wichtig für mich.|Bu benim için önemli.|das ist vihtih fü:r mih|das=bu;!ist=-dır;wichtig=önemli;für mich=benim için
Mir gefällt die Stadt sehr gut.|Şehir çok hoşuma gidiyor.|mi:r gefelt di: ştat ze:r gu:t|mir=bana;!gefällt=hoş geliyor;die Stadt=şehir;sehr gut=çok iyi|gefallen: hoşa giden şey özne, kişi Dativ (mir).
Das gefällt mir nicht.|Bu hoşuma gitmiyor.|das gefelt mi:r niht|das=bu;!gefällt=hoş geliyor;mir=bana;nicht=değil
Ich denke, dass Deutsch nicht so schwer ist.|Almancanın o kadar zor olmadığını düşünüyorum.|ih denke, das doyç niht zo: şve:r ist|ich=ben;!denke=düşünüyorum;dass=ki;Deutsch=Almanca;nicht so=o kadar değil;schwer=zor;!ist=-dır|dass yan cümlesinde fiil (ist) en sonda.
Es ist besser, früh anzufangen.|Erken başlamak daha iyi.|es ist besır, frü: antsufangın|es=o;!ist=-dır;besser=daha iyi;früh=erken;anzufangen=başlamayı
Das ist doch klar!|Bu açık işte!|das ist doh kla:r|das=bu;!ist=-dır;doch=işte;klar=açık
Vielleicht hast du recht.|Belki haklısın.|fi:layht hast du: reht|vielleicht=belki;!hast=sahipsin;du=sen;recht=haklılık
Ich stimme Ihnen zu.|Size katılıyorum.|ih ştime i:nın tsu:|ich=ben;!stimme … zu=katılıyorum;Ihnen=size
Was meinen Sie dazu?|Siz bu konuda ne düşünüyorsunuz?|vas maynın zi: datsu:|was=ne;!meinen=düşünmek;Sie=siz;dazu=buna
Das kommt darauf an.|Duruma bağlı.|das komt darauf an|das=bu;!kommt … an=bağlıdır;darauf=ona

=sorun|🛠️|Sorun çözme|Şikâyet, yardım, açıklama
Die Heizung funktioniert nicht.|Kalorifer çalışmıyor.|di: haytsung funktsiyoni:rt niht|die Heizung=kalorifer;!funktioniert=çalışıyor;nicht=değil
Das Licht im Bad ist kaputt.|Banyodaki ışık bozuk.|das liht im ba:t ist kaput|das Licht=ışık;im Bad=banyoda;!ist=-dır;kaputt=bozuk
Ich habe meinen Schlüssel verloren.|Anahtarımı kaybettim.|ih ha:be maynın şlüsıl ferlo:rın|ich=ben;!habe=yardımcı fiil;meinen Schlüssel=anahtarımı;!verloren=kaybettim
Mein Kind hat Fieber.|Çocuğumun ateşi var.|mayn kint hat fi:bır|mein Kind=çocuğum;!hat=sahip;Fieber=ateş
Ich habe seit gestern Kopfschmerzen.|Dünden beri başım ağrıyor.|ih ha:be zayt gestırn kopfşmertsın|ich=ben;!habe=sahibim;seit gestern=dünden beri;Kopfschmerzen=baş ağrısı|Ağrılar: Kopfschmerzen, Bauchschmerzen, Zahnschmerzen.
Können Sie mir das bitte erklären?|Bunu bana açıklayabilir misiniz?|könın zi: mi:r das bite erkle:rın|!Können=-ebilmek;Sie=siz;mir=bana;das=bunu;bitte=lütfen;!erklären=açıklamak
Ich habe den Brief nicht verstanden.|Mektubu anlamadım.|ih ha:be de:n bri:f niht ferştandın|ich=ben;!habe=yardımcı fiil;den Brief=mektubu;nicht=değil;!verstanden=anladım
Was muss ich jetzt machen?|Şimdi ne yapmam gerekiyor?|vas mus ih yetst mahın|was=ne;!muss=-meliyim;ich=ben;jetzt=şimdi;!machen=yapmak
Ich möchte mich beschweren.|Şikâyette bulunmak istiyorum.|ih möhte mih beşve:rın|ich=ben;!möchte=istiyorum;mich=kendimi;!beschweren=şikâyet etmek|sich beschweren über + Akkusativ: über den Lärm.
Die Nachbarn sind abends sehr laut.|Komşular akşamları çok gürültülü.|di: nahba:rn zint a:bınts ze:r laut|die Nachbarn=komşular;!sind=-dırlar;abends=akşamları;sehr=çok;laut=gürültülü
Mein Paket ist nicht angekommen.|Paketim gelmedi.|mayn pake:t ist niht angekomın|mein Paket=paketim;!ist=yardımcı fiil;nicht=değil;!angekommen=ulaştı
Die Rechnung ist falsch.|Fatura yanlış.|di: rehnung ist falş|die Rechnung=fatura;!ist=-dır;falsch=yanlış
Ich warte schon seit einer Stunde.|Bir saattir bekliyorum.|ih varte şo:n zayt aynır ştunde|ich=ben;!warte=bekliyorum;schon=zaten;seit einer Stunde=bir saattir
Es tut mir leid, das war mein Fehler.|Özür dilerim, benim hatamdı.|es tu:t mi:r layt, das va:r mayn fe:lır|es tut mir leid=özür dilerim;das=bu;!war=idi;mein Fehler=benim hatam
Kein Problem, das kann passieren.|Sorun değil, olabilir.|kayn proble:m, das kan pasi:rın|kein Problem=sorun yok;das=bu;!kann=-ebilir;!passieren=olmak
Können Sie bitte jemanden schicken?|Lütfen birini gönderebilir misiniz?|könın zi: bite ye:mandın şikın|!Können=-ebilmek;Sie=siz;bitte=lütfen;jemanden=birini;!schicken=göndermek
Mein Handy ist leer.|Telefonumun şarjı bitti.|mayn hendi ist le:r|mein Handy=telefonum;!ist=-dır;leer=boş
Ich brauche eine Bescheinigung für meinen Arbeitgeber.|İşverenim için bir belgeye ihtiyacım var.|ih brauhe ayne beşaynigung fü:r maynın arbaytge:bır|ich=ben;!brauche=ihtiyacım var;eine Bescheinigung=bir belge;für meinen Arbeitgeber=işverenim için
Wen kann ich anrufen?|Kimi arayabilirim?|ve:n kan ih anru:fın|wen=kimi;!kann=-ebilirim;ich=ben;!anrufen=aramak
Ich rufe wegen meiner Rechnung an.|Faturam yüzünden arıyorum.|ih ru:fe ve:gın maynır rehnung an|ich=ben;!rufe … an=arıyorum;wegen meiner Rechnung=faturam yüzünden|Telefonda ilk cümle: Ich rufe wegen … an.

=anlat|📖|Anlatmak|Neden-sonuç, deneyim, bağlaçlar
Ich lerne Deutsch, weil ich hier arbeiten möchte.|Burada çalışmak istediğim için Almanca öğreniyorum.|ih lerne doyç, vayl ih hi:r arbaytın möhte|ich=ben;!lerne=öğreniyorum;Deutsch=Almanca;weil=çünkü;ich=ben;hier=burada;!arbeiten=çalışmak;!möchte=istiyorum|weil ile fiil en sona gider: … arbeiten möchte.
Ich bin müde, denn ich habe schlecht geschlafen.|Yorgunum, çünkü kötü uyudum.|ih bin mü:de, den ih ha:be şleht geşla:fın|ich=ben;!bin=-im;müde=yorgun;denn=çünkü;ich=ben;!habe=yardımcı fiil;schlecht=kötü;!geschlafen=uyudum|denn ile sıra değişmez; weil ile fiil sona gider.
Als ich nach Deutschland kam, konnte ich kein Deutsch.|Almanya'ya geldiğimde hiç Almanca bilmiyordum.|als ih na:h doyçlant ka:m, konte ih kayn doyç|als=-dığında;ich=ben;nach Deutschland=Almanya'ya;!kam=geldim;!konnte=bilebiliyordum;ich=ben;kein Deutsch=hiç Almanca|Geçmişte bir kez olan olay: als.
Am Anfang war alles neu für mich.|Başta her şey benim için yeniydi.|am anfang va:r ales noy fü:r mih|am Anfang=başta;!war=idi;alles=her şey;neu=yeni;für mich=benim için
Zuerst habe ich einen Sprachkurs gemacht.|Önce bir dil kursuna gittim.|tsu:e:rst ha:be ih aynın şpra:hkurs gemaht|zuerst=önce;!habe=yardımcı fiil;ich=ben;einen Sprachkurs=bir dil kursu;!gemacht=yaptım
Danach habe ich eine Arbeit gesucht.|Ondan sonra iş aradım.|dana:h ha:be ih ayne arbayt gezu:ht|danach=ondan sonra;!habe=yardımcı fiil;ich=ben;eine Arbeit=bir iş;!gesucht=aradım
Es war schwer, aber ich habe es geschafft.|Zordu ama başardım.|es va:r şve:r, a:bır ih ha:be es geşaft|es=o;!war=idi;schwer=zor;aber=ama;ich=ben;!habe=yardımcı fiil;es=onu;!geschafft=başardım
Wenn ich Zeit habe, lese ich Bücher.|Vaktim olduğunda kitap okurum.|ven ih tsayt ha:be, le:ze ih bü:hır|wenn=-dığında;ich=ben;Zeit=vakit;!habe=sahibim;!lese=okurum;ich=ben;Bücher=kitaplar|wenn yan cümlesi başta: ana cümlede fiil hemen gelir (lese ich).
Ich weiß, dass das nicht einfach ist.|Bunun kolay olmadığını biliyorum.|ih vays, das das niht aynfah ist|ich=ben;!weiß=biliyorum;dass=ki;das=bu;nicht=değil;einfach=kolay;!ist=-dır
Obwohl es regnet, gehe ich spazieren.|Yağmur yağmasına rağmen yürüyüşe çıkıyorum.|opvo:l es re:gnet, ge:e ih şpatsi:rın|obwohl=-e rağmen;es=o;!regnet=yağmur yağıyor;!gehe=gidiyorum;ich=ben;!spazieren=yürüyüş yapmak
Ich spare Geld, damit ich ein Auto kaufen kann.|Araba alabilmek için para biriktiriyorum.|ih şpa:re gelt, damit ih ayn auto kaufın kan|ich=ben;!spare=biriktiriyorum;Geld=para;damit=-sın diye;ich=ben;ein Auto=bir araba;!kaufen=almak;!kann=-ebilirim
Früher habe ich in Ankara gewohnt.|Eskiden Ankara'da oturuyordum.|frü:ır ha:be ih in ankara gevo:nt|früher=eskiden;!habe=yardımcı fiil;ich=ben;in Ankara=Ankara'da;!gewohnt=oturdum
Das war der schönste Tag in meinem Leben.|O, hayatımın en güzel günüydü.|das va:r de:r şö:nste ta:k in maynım le:bın|das=o;!war=idi;der schönste Tag=en güzel gün;in meinem Leben=hayatımda
Ich erinnere mich gut an meine Schulzeit.|Okul yıllarımı iyi hatırlıyorum.|ih erinıre mih gu:t an mayne şu:ltsayt|ich=ben;!erinnere=hatırlıyorum;mich=kendimi;gut=iyi;an meine Schulzeit=okul yıllarıma|sich erinnern an + Akkusativ.
Deshalb bin ich nach Deutschland gekommen.|Bu yüzden Almanya'ya geldim.|deshalp bin ih na:h doyçlant gekomın|deshalb=bu yüzden;!bin=yardımcı fiil;ich=ben;nach Deutschland=Almanya'ya;!gekommen=geldim|deshalb sonrası fiil hemen gelir: deshalb bin ich.
Mein Bruder, der in Berlin wohnt, ist Arzt.|Berlin'de oturan kardeşim doktor.|mayn bru:dır, de:r in berli:n vo:nt, ist artst|mein Bruder=kardeşim;der=ki o;in Berlin=Berlin'de;!wohnt=oturuyor;!ist=-dır;Arzt=doktor|Ara cümle (der … wohnt) virgülle ayrılır, fiili sonda.
Seit ich hier bin, lerne ich jeden Tag.|Burada olduğumdan beri her gün çalışıyorum.|zayt ih hi:r bin, lerne ih ye:dın ta:k|seit=-den beri;ich=ben;hier=burada;!bin=-im;!lerne=öğreniyorum;ich=ben;jeden Tag=her gün
Ich habe gehört, dass der Kurs gut ist.|Kursun iyi olduğunu duydum.|ih ha:be gehö:rt, das de:r kurs gu:t ist|ich=ben;!habe=yardımcı fiil;!gehört=duydum;dass=ki;der Kurs=kurs;gut=iyi;!ist=-dır
Nach der Arbeit war ich völlig kaputt.|İşten sonra tamamen bitmiştim.|na:h de:r arbayt va:r ih fölih kaput|nach der Arbeit=işten sonra;!war=idim;ich=ben;völlig=tamamen;kaputt=bitkin|kaputt konuşmada "çok yorgun" anlamına da gelir.
Ich bin froh, dass ich hier bin.|Burada olduğum için mutluyum.|ih bin fro:, das ih hi:r bin|ich=ben;!bin=-im;froh=mutlu;dass=ki;ich=ben;hier=burada;!bin=-im

=tartis|⚖️|Öneri ve tartışma|Konjunktiv, öneri, karşılaştırma
Ich würde gern in einer großen Stadt leben.|Büyük bir şehirde yaşamak isterdim.|ih vürde gern in aynır gro:sın ştat le:bın|ich=ben;!würde=-erdim;gern=memnuniyetle;in einer großen Stadt=büyük bir şehirde;!leben=yaşamak|würde + mastar sonda = "…erdim".
Wenn ich mehr Zeit hätte, würde ich mehr lernen.|Daha çok vaktim olsa daha çok çalışırdım.|ven ih me:r tsayt hete, vürde ih me:r lernın|wenn=eğer;ich=ben;mehr Zeit=daha çok vakit;!hätte=olsaydı;!würde=-erdim;ich=ben;mehr=daha çok;!lernen=öğrenmek|Gerçek olmayan durum: wenn … hätte, würde …
An deiner Stelle würde ich zum Arzt gehen.|Senin yerinde olsam doktora giderdim.|an daynır ştele vürde ih tsum artst ge:ın|an deiner Stelle=senin yerinde;!würde=-erdim;ich=ben;zum Arzt=doktora;!gehen=gitmek
Du solltest mehr Wasser trinken.|Daha çok su içmelisin.|du: zoltest me:r vasır trinkın|du=sen;!solltest=-meliydin;mehr Wasser=daha çok su;!trinken=içmek|sollte = tavsiye.
Wie wäre es mit einem Ausflug?|Bir geziye ne dersin?|vi: ve:re es mit aynım ausflu:k|wie=nasıl;!wäre=olurdu;es=o;mit einem Ausflug=bir geziyle
Ich schlage vor, dass wir früher anfangen.|Daha erken başlamamızı öneriyorum.|ih şla:ge fo:r, das vi:r frü:ır anfangın|ich=ben;!schlage … vor=öneriyorum;dass=ki;wir=biz;früher=daha erken;!anfangen=başlamak
Lass uns lieber zu Hause bleiben.|Evde kalalım daha iyi.|las uns li:bır tsu: hauze blaybın|!lass=bırak;uns=bizi;lieber=tercihen;zu Hause=evde;!bleiben=kalmak|Lass uns … = "…elim".
Das Leben in der Stadt ist teurer als auf dem Land.|Şehirde yaşam köydekinden daha pahalı.|das le:bın in de:r ştat ist toyrır als auf de:m lant|das Leben=yaşam;in der Stadt=şehirde;!ist=-dır;teurer=daha pahalı;als=-den;auf dem Land=kırsalda|Karşılaştırma: -er + als.
Der Zug ist schneller als der Bus.|Tren otobüsten daha hızlı.|de:r tsu:k ist şnelır als de:r bus|der Zug=tren;!ist=-dır;schneller=daha hızlı;als=-den;der Bus=otobüs
Für mich ist die Familie am wichtigsten.|Benim için en önemlisi aile.|fü:r mih ist di: fami:liye am vihtihstın|für mich=benim için;!ist=-dır;die Familie=aile;am wichtigsten=en önemli
Ein Vorteil ist, dass man Geld spart.|Bir avantajı para tasarruf edilmesi.|ayn fo:rtayl ist, das man gelt şpa:rt|ein Vorteil=bir avantaj;!ist=-dır;dass=ki;man=insan;Geld=para;!spart=biriktirir
Ein Nachteil ist, dass es viel Zeit kostet.|Bir dezavantajı çok zaman alması.|ayn na:htayl ist, das es fi:l tsayt kostet|ein Nachteil=bir dezavantaj;!ist=-dır;dass=ki;es=o;viel Zeit=çok zaman;!kostet=tutar
Könnten Sie mir einen Rat geben?|Bana bir tavsiye verebilir miydiniz?|köntın zi: mi:r aynın ra:t ge:bın|!Könnten=-ebilir miydiniz;Sie=siz;mir=bana;einen Rat=bir tavsiye;!geben=vermek
Es wäre schön, wenn du mitkommst.|Sen de gelsen güzel olurdu.|es ve:re şö:n, ven du: mitkomst|es=o;!wäre=olurdu;schön=güzel;wenn=eğer;du=sen;!mitkommst=birlikte gelirsin
Ich hätte lieber einen Tee.|Ben çay tercih ederdim.|ih hete li:bır aynın te:|ich=ben;!hätte=olurdu;lieber=tercihen;einen Tee=bir çay
Je mehr ich übe, desto besser spreche ich.|Ne kadar çok pratik yaparsam o kadar iyi konuşuyorum.|ye: me:r ih ü:be, desto besır şprehe ih|je mehr=ne kadar çok;ich=ben;!übe=pratik yaparım;desto besser=o kadar iyi;!spreche=konuşurum;ich=ben|je … desto: ilk kısımda fiil sonda, ikincide hemen gelir.
Es ist wichtig, jeden Tag zu sprechen.|Her gün konuşmak önemli.|es ist vihtih, ye:dın ta:k tsu: şprehın|es=o;!ist=-dır;wichtig=önemli;jeden Tag=her gün;zu sprechen=konuşmak
Ich würde das anders machen.|Ben bunu farklı yapardım.|ih vürde das andırs mahın|ich=ben;!würde=-erdim;das=bunu;anders=farklı;!machen=yapmak
Hätten Sie vielleicht einen Moment Zeit?|Acaba bir dakikanız var mı?|hetın zi: fi:layht aynın moment tsayt|!Hätten=olur muydu;Sie=siz;vielleicht=acaba;einen Moment=bir an;Zeit=vakit|En kibar soru biçimi: Hätten Sie …?
Zusammenfassend kann man sagen, dass Deutsch sich lohnt.|Özetle Almancanın emeğe değdiği söylenebilir.|tsuzamınfasınt kan man za:gın, das doyç zih lo:nt|zusammenfassend=özetle;!kann=-ebilir;man=insan;!sagen=söylemek;dass=ki;Deutsch=Almanca;sich=kendini;!lohnt=değer|Konuşmanın sonunda toparlamak için.

=is|💼|İş hayatı|Başvuru, iş yerinde konuşma
Ich bewerbe mich als Lagerarbeiter.|Depo işçisi olarak başvuruyorum.|ih bevırbe mih als la:gırarbaytır|ich=ben;!bewerbe=başvuruyorum;mich=kendimi;als Lagerarbeiter=depo işçisi olarak|sich bewerben als + meslek; um + pozisyon: Ich bewerbe mich um die Stelle.
Ich habe Ihre Anzeige im Internet gelesen.|İlanınızı internette okudum.|ih ha:be i:re antsayge im intırnet gele:zın|ich=ben;!habe=yardımcı fiil;Ihre Anzeige=ilanınızı;im Internet=internette;!gelesen=okudum
Ich habe drei Jahre Berufserfahrung.|Üç yıllık iş deneyimim var.|ih ha:be dray ya:re beru:fsırfa:rung|ich=ben;!habe=sahibim;drei Jahre=üç yıl;Berufserfahrung=iş deneyimi
Ich kann sofort anfangen.|Hemen başlayabilirim.|ih kan zofort anfangın|ich=ben;!kann=-ebilirim;sofort=hemen;!anfangen=başlamak
Wie sind die Arbeitszeiten?|Çalışma saatleri nasıl?|vi: zint di: arbaytstsaytın|wie=nasıl;!sind=-dır;die Arbeitszeiten=çalışma saatleri
Muss ich auch am Wochenende arbeiten?|Hafta sonu da çalışmam gerekiyor mu?|mus ih auh am vohınende arbaytın|!Muss=-meli;ich=ben;auch=de;am Wochenende=hafta sonu;!arbeiten=çalışmak
Ich arbeite gern im Team.|Ekip içinde çalışmayı severim.|ih arbayte gern im ti:m|ich=ben;!arbeite=çalışırım;gern=severek;im Team=ekipte|gern = severek: Ich koche gern = yemek yapmayı severim.
Könnten Sie mir zeigen, wie die Maschine funktioniert?|Makinenin nasıl çalıştığını bana gösterebilir miydiniz?|köntın zi: mi:r tsaygın, vi: di: maşi:ne funktsiyoni:rt|!Könnten=-ebilir miydiniz;Sie=siz;mir=bana;!zeigen=göstermek;wie=nasıl;die Maschine=makine;!funktioniert=çalışıyor|Dolaylı soru: wie … funktioniert, fiil sonda.
Ich bin heute krank und kann nicht kommen.|Bugün hastayım ve gelemiyorum.|ih bin hoyte krank unt kan niht komın|ich=ben;!bin=-im;heute=bugün;krank=hasta;und=ve;!kann=-ebilirim;nicht=değil;!kommen=gelmek|Hastalanınca ilk gün işyerini ara, sonra doktor raporunu (Krankmeldung) gönder.
Ich brauche nächste Woche einen Tag Urlaub.|Gelecek hafta bir gün izne ihtiyacım var.|ih brauhe ne:hste vohe aynın ta:k u:rlaup|ich=ben;!brauche=ihtiyacım var;nächste Woche=gelecek hafta;einen Tag Urlaub=bir gün izin
Wann bekomme ich mein Gehalt?|Maaşımı ne zaman alırım?|van bekome ih mayn geha:lt|wann=ne zaman;!bekomme=alırım;ich=ben;mein Gehalt=maaşımı|bekommen = almak (vermek değil!).
Ich habe eine Frage zu meiner Lohnabrechnung.|Maaş bordrom hakkında bir sorum var.|ih ha:be ayne fra:ge tsu: maynır lo:napbrehnung|ich=ben;!habe=sahibim;eine Frage=bir soru;zu meiner Lohnabrechnung=maaş bordroma dair
Mein Vertrag läuft Ende des Jahres aus.|Sözleşmem yıl sonunda bitiyor.|mayn fertra:k loyft ende des ya:rıs aus|mein Vertrag=sözleşmem;!läuft … aus=sona eriyor;Ende des Jahres=yıl sonunda|des Jahres = yılın (Genitiv).
Ich würde gern mehr Verantwortung übernehmen.|Daha fazla sorumluluk almak isterdim.|ih vürde gern me:r ferantvortung ü:bırne:mın|ich=ben;!würde=-erdim;gern=memnuniyetle;mehr Verantwortung=daha çok sorumluluk;!übernehmen=üstlenmek
Darf ich kurz stören?|Kısaca rahatsız edebilir miyim?|darf ih kurts ştö:rın|!Darf=-ebilir miyim;ich=ben;kurz=kısaca;!stören=rahatsız etmek|Bir odaya girerken ya da birinin sözünü keserken.
Ich bin gleich fertig.|Birazdan bitiriyorum.|ih bin glayh fertih|ich=ben;!bin=-im;gleich=birazdan;fertig=bitmiş
Können Sie das bitte bis morgen erledigen?|Bunu yarına kadar halledebilir misiniz?|könın zi: das bite bis morgın erle:digın|!Können=-ebilmek;Sie=siz;das=bunu;bitte=lütfen;bis morgen=yarına kadar;!erledigen=halletmek
Ich habe einen Fehler gemacht, das tut mir leid.|Bir hata yaptım, özür dilerim.|ih ha:be aynın fe:lır gemaht, das tu:t mi:r layt|ich=ben;!habe=yardımcı fiil;einen Fehler=bir hata;!gemacht=yaptım;das tut mir leid=özür dilerim
Ich möchte meine Stelle kündigen.|İşimden ayrılmak istiyorum.|ih möhte mayne ştele kündigın|ich=ben;!möchte=istiyorum;meine Stelle=işimi;!kündigen=feshetmek|Fesih yazılı olmalı; ihbar süresine (Kündigungsfrist) dikkat.
Vielen Dank für das Gespräch.|Görüşme için çok teşekkürler.|fi:lın dank fü:r das geşpre:h|vielen Dank=çok teşekkürler;für das Gespräch=görüşme için

=resmi|🏛️|Resmî işler|Daireler, telefon, dolaylı sorular
Ich möchte mich ummelden.|Adres değişikliği bildirmek istiyorum.|ih möhte mih ummeldın|ich=ben;!möchte=istiyorum;mich=kendimi;!ummelden=adres değiştirmek|Taşınınca iki hafta içinde Bürgeramt'a bildirmek gerekir.
Welche Unterlagen muss ich mitbringen?|Hangi belgeleri getirmem gerekiyor?|velhe untırla:gın mus ih mitbringın|welche Unterlagen=hangi belgeler;!muss=-meliyim;ich=ben;!mitbringen=yanında getirmek
Wissen Sie, wo das Bürgeramt ist?|Vatandaşlık dairesinin nerede olduğunu biliyor musunuz?|visın zi:, vo: das bürgıramt ist|!Wissen=bilmek;Sie=siz;wo=nerede;das Bürgeramt=vatandaşlık dairesi;!ist=-dır|Dolaylı soruda fiil sona gider: Wo ist …? → Wissen Sie, wo … ist?
Können Sie mir sagen, wann das Amt öffnet?|Dairenin ne zaman açıldığını söyleyebilir misiniz?|könın zi: mi:r za:gın, van das amt öfnet|!Können=-ebilmek;Sie=siz;mir=bana;!sagen=söylemek;wann=ne zaman;das Amt=daire;!öffnet=açılıyor
Ich weiß nicht, ob ich einen Termin brauche.|Randevuya ihtiyacım olup olmadığını bilmiyorum.|ih vays niht, op ih aynın termi:n brauhe|ich=ben;!weiß=biliyorum;nicht=değil;ob=-ip -mediğini;ich=ben;einen Termin=randevu;!brauche=ihtiyacım var|Evet/hayır sorusu dolaylı olunca: ob.
Ich habe einen Brief vom Jobcenter bekommen.|İş ajansından bir mektup aldım.|ih ha:be aynın bri:f fom copsentır bekomın|ich=ben;!habe=yardımcı fiil;einen Brief=bir mektup;vom Jobcenter=iş ajansından;!bekommen=aldım
Bis wann muss ich das Formular abgeben?|Formu ne zamana kadar teslim etmeliyim?|bis van mus ih das formula:r apge:bın|bis wann=ne zamana kadar;!muss=-meliyim;ich=ben;das Formular=formu;!abgeben=teslim etmek|Mektuplarda "Frist" (süre) kelimesini mutlaka ara.
Ich habe die Frist leider verpasst.|Süreyi maalesef kaçırdım.|ih ha:be di: frist layder ferpast|ich=ben;!habe=yardımcı fiil;die Frist=süreyi;leider=maalesef;!verpasst=kaçırdım
Können Sie mir beim Ausfüllen helfen?|Doldurmama yardım edebilir misiniz?|könın zi: mi:r baym ausfülın helfın|!Können=-ebilmek;Sie=siz;mir=bana;beim Ausfüllen=doldururken;!helfen=yardım etmek|beim + isimleşmiş fiil = "…ken": beim Kochen, beim Lernen.
Hier ist meine Aufenthaltserlaubnis.|İşte oturma iznim.|hi:r ist mayne aufenthaltserlaupnis|hier=burada;!ist=-dır;meine Aufenthaltserlaubnis=oturma iznim
Meine Aufenthaltserlaubnis läuft bald ab.|Oturma iznimin süresi yakında doluyor.|mayne aufenthaltserlaupnis loyft balt ap|meine Aufenthaltserlaubnis=oturma iznim;!läuft … ab=süresi doluyor;bald=yakında
Ich hätte gern einen Termin beim Sachbearbeiter.|Memurdan bir randevu rica ediyorum.|ih hete gern aynın termi:n baym zahbearbaytır|ich=ben;!hätte gern=isterdim;einen Termin=bir randevu;beim Sachbearbeiter=memurda
Wer ist für meinen Antrag zuständig?|Başvurumdan kim sorumlu?|ve:r ist fü:r maynın antra:k tsu:ştendih|wer=kim;!ist=-dır;für meinen Antrag=başvurum için;zuständig=yetkili
Mein Antrag wurde abgelehnt.|Başvurum reddedildi.|mayn antra:k vurde apgele:nt|mein Antrag=başvurum;!wurde=edildi;!abgelehnt=reddedildi|Edilgen (Passiv): werden + geçmiş ortaç. wurde = geçmişte.
Ich möchte Widerspruch einlegen.|İtiraz etmek istiyorum.|ih möhte vi:dırşpruh aynle:gın|ich=ben;!möchte=istiyorum;Widerspruch=itiraz;!einlegen=yapmak|Ret kararına genelde bir ay içinde yazılı itiraz edilir.
Hallo, hier spricht {ad}.|Merhaba, ben {ad}.|halo, hi:r şpriht {ad}|Hallo=merhaba;hier=burada;!spricht=konuşuyor;{ad}={ad}|Telefonda kendini böyle tanıtırsın.|me
Könnten Sie mich bitte mit Frau Weber verbinden?|Beni lütfen Bayan Weber'e bağlayabilir miydiniz?|köntın zi: mih bite mit frau ve:bır ferbindın|!Könnten=-ebilir miydiniz;Sie=siz;mich=beni;bitte=lütfen;mit Frau Weber=Bayan Weber ile;!verbinden=bağlamak
Ich rufe später noch einmal an.|Daha sonra tekrar ararım.|ih ru:fe şpe:tır noh aynma:l an|ich=ben;!rufe … an=ararım;später=sonra;noch einmal=bir kez daha
Können Sie mir das schriftlich geben?|Bunu bana yazılı verebilir misiniz?|könın zi: mi:r das şriftlih ge:bın|!Können=-ebilmek;Sie=siz;mir=bana;das=bunu;schriftlich=yazılı;!geben=vermek
Ich wohne in {sehir} und bin hier gemeldet.|{sehirde} oturuyorum ve burada kayıtlıyım.|ih vo:ne in {sehir} unt bin hi:r gemeldet|ich=ben;!wohne=oturuyorum;in {sehir}={sehirde};und=ve;!bin=-im;hier=burada;gemeldet=kayıtlı||me

=duygu|❤️|Duygular|Sevinç, endişe, ilişkiler
Ich freue mich auf das Wochenende.|Hafta sonunu dört gözle bekliyorum.|ih froye mih auf das vohınende|ich=ben;!freue=sevinirim;mich=kendimi;auf das Wochenende=hafta sonuna|sich freuen auf = gelecek için; sich freuen über = olmuş bir şey için.
Ich freue mich über dein Geschenk.|Hediyene çok sevindim.|ih froye mih ü:bır dayn geşenk|ich=ben;!freue=sevinirim;mich=kendimi;über dein Geschenk=hediyene
Ich mache mir Sorgen um meine Mutter.|Annem için endişeleniyorum.|ih mahe mi:r zorgın um mayne mutır|ich=ben;!mache=yapıyorum;mir=kendime;Sorgen=endişe;um meine Mutter=annem için
Ich vermisse meine Familie.|Ailemi özlüyorum.|ih fermise mayne fami:liye|ich=ben;!vermisse=özlüyorum;meine Familie=ailemi
Ich habe Angst vor der Prüfung.|Sınavdan korkuyorum.|ih ha:be angst fo:r de:r prü:fung|ich=ben;!habe=sahibim;Angst=korku;vor der Prüfung=sınavdan|Angst haben vor + Dativ.
Ich ärgere mich über den Lärm.|Gürültüye sinirleniyorum.|ih ergıre mih ü:bır de:n lerm|ich=ben;!ärgere=kızıyorum;mich=kendimi;über den Lärm=gürültüye
Ich bin stolz auf meine Kinder.|Çocuklarımla gurur duyuyorum.|ih bin ştolts auf mayne kindır|ich=ben;!bin=-im;stolz=gururlu;auf meine Kinder=çocuklarımla
Das macht mich glücklich.|Bu beni mutlu ediyor.|das maht mih glüklih|das=bu;!macht=yapıyor;mich=beni;glücklich=mutlu
Ich bin enttäuscht.|Hayal kırıklığına uğradım.|ih bin enttoyşt|ich=ben;!bin=-im;enttäuscht=hayal kırıklığına uğramış
Ich fühle mich hier wohl.|Burada kendimi rahat hissediyorum.|ih fü:le mih hi:r vo:l|ich=ben;!fühle=hissediyorum;mich=kendimi;hier=burada;wohl=rahat
Ich fühle mich manchmal allein.|Bazen kendimi yalnız hissediyorum.|ih fü:le mih manhma:l alayn|ich=ben;!fühle=hissediyorum;mich=kendimi;manchmal=bazen;allein=yalnız
Mach dir keine Sorgen!|Merak etme!|mah di:r kayne zorgın|!Mach=yap;dir=kendine;keine Sorgen=endişe yok|du ile emir: fiil kökü başta (mach, komm, sag).
Das ist ja toll!|Bu harika!|das ist ya: tol|das=bu;!ist=-dır;ja=ya;toll=harika
Schade, dass du nicht kommen kannst.|Gelememen çok yazık.|şa:de, das du: niht komın kanst|schade=yazık;dass=ki;du=sen;nicht=değil;!kommen=gelmek;!kannst=-ebilirsin
Ich verstehe, wie du dich fühlst.|Nasıl hissettiğini anlıyorum.|ih ferşte:e, vi: du: dih fü:lst|ich=ben;!verstehe=anlıyorum;wie=nasıl;du=sen;dich=kendini;!fühlst=hissediyorsun
Wir haben uns vor fünf Jahren kennengelernt.|Beş yıl önce tanıştık.|vi:r ha:bın uns fo:r fünf ya:rın kenıngelernt|wir=biz;!haben=yardımcı fiil;uns=birbirimizi;vor fünf Jahren=beş yıl önce;!kennengelernt=tanıştık
Wir verstehen uns sehr gut.|Birbirimizle çok iyi anlaşıyoruz.|vi:r ferşte:ın uns ze:r gu:t|wir=biz;!verstehen=anlıyoruz;uns=birbirimizi;sehr gut=çok iyi
Ich habe mich in sie verliebt.|Ona âşık oldum.|ih ha:be mih in zi: ferli:pt|ich=ben;!habe=yardımcı fiil;mich=kendimi;in sie=ona;!verliebt=âşık oldum|sich verlieben in + Akkusativ.
Es tut mir leid, dass ich laut geworden bin.|Sesimi yükselttiğim için özür dilerim.|es tu:t mi:r layt, das ih laut gevordın bin|es tut mir leid=özür dilerim;dass=ki;ich=ben;laut=sesli;!geworden=oldum;!bin=yardımcı fiil
Ich bin dir sehr dankbar.|Sana çok minnettarım.|ih bin di:r ze:r dankba:r|ich=ben;!bin=-im;dir=sana;sehr=çok;dankbar=minnettar

=olay|📰|Olay anlatmak|Präteritum, edilgen, önceki geçmiş
Gestern gab es einen Unfall auf der Autobahn.|Dün otobanda bir kaza oldu.|gestırn ga:p es aynın unfal auf de:r autoba:n|gestern=dün;!gab es=oldu/vardı;einen Unfall=bir kaza;auf der Autobahn=otobanda|es gibt → es gab (geçmiş).
Die Straße wurde gesperrt.|Yol kapatıldı.|di: ştra:se vurde geşpert|die Straße=yol;!wurde=edildi;!gesperrt=kapatıldı
Zum Glück wurde niemand verletzt.|Neyse ki kimse yaralanmadı.|tsum glük vurde ni:mant ferletst|zum Glück=neyse ki;!wurde=edildi;niemand=kimse;!verletzt=yaralandı
Die Polizei kam sofort.|Polis hemen geldi.|di: politsay ka:m zofort|die Polizei=polis;!kam=geldi;sofort=hemen|Haber ve hikâyelerde Präteritum: kam, ging, sah.
Es regnete den ganzen Tag.|Bütün gün yağmur yağdı.|es re:gnete de:n gantsın ta:k|es=o;!regnete=yağmur yağdı;den ganzen Tag=bütün gün
Als ich ankam, war der Zug schon weg.|Vardığımda tren çoktan gitmişti.|als ih anka:m, va:r de:r tsu:k şo:n vek|als=-dığında;ich=ben;!ankam=vardım;!war=idi;der Zug=tren;schon=çoktan;weg=gitmiş
Nachdem ich gegessen hatte, ging ich spazieren.|Yemek yedikten sonra yürüyüşe çıktım.|na:hde:m ih gegesın hate, ging ih şpatsi:rın|nachdem=-dıktan sonra;ich=ben;!gegessen=yemiş;!hatte=idim;!ging=gittim;ich=ben;!spazieren=yürüyüş yapmak|nachdem + önceki geçmiş (hatte/war + ortaç).
Das Haus wurde 1950 gebaut.|Ev 1950'de inşa edildi.|das haus vurde noyntse:nhundırtfünftsih gebaut|das Haus=ev;!wurde=edildi;1950=1950'de;!gebaut=inşa edildi
Hier wird nicht geraucht.|Burada sigara içilmez.|hi:r virt niht geraut|hier=burada;!wird=edilir;nicht=değil;!geraucht=içildi|Şimdiki zaman edilgen: wird + ortaç.
Die Briefe werden morgen verschickt.|Mektuplar yarın gönderilecek.|di: bri:fe ve:rdın morgın ferşikt|die Briefe=mektuplar;!werden=edilir;morgen=yarın;!verschickt=gönderildi
Ich hatte meinen Pass zu Hause vergessen.|Pasaportumu evde unutmuştum.|ih hate maynın pas tsu: hauze fergesın|ich=ben;!hatte=idim;meinen Pass=pasaportumu;zu Hause=evde;!vergessen=unutmuş
Plötzlich klingelte das Telefon.|Birden telefon çaldı.|plötslih klingılte das te:lefo:n|plötzlich=birden;!klingelte=çaldı;das Telefon=telefon
Er sagte, dass er keine Zeit hätte.|Vakti olmadığını söyledi.|e:r za:kte, das e:r kayne tsayt hete|er=o;!sagte=söyledi;dass=ki;er=o;keine Zeit=vakit yok;!hätte=olurmuş|Aktarılan sözde konuşmada hätte ya da habe kullanılır.
Laut Wetterbericht soll es morgen schneien.|Hava raporuna göre yarın kar yağacakmış.|laut vetırberiht zol es morgın şnayın|laut Wetterbericht=hava raporuna göre;!soll=-ecekmiş;es=o;morgen=yarın;!schneien=kar yağmak|sollen, duyduğunu aktarmak için de kullanılır: "…mış".
Viele Menschen haben gegen die Pläne demonstriert.|Birçok insan planlara karşı gösteri yaptı.|fi:le menşın ha:bın ge:gın di: ple:ne demonstri:rt|viele Menschen=birçok insan;!haben=yardımcı fiil;gegen die Pläne=planlara karşı;!demonstriert=gösteri yaptı
Die Preise sind im letzten Jahr stark gestiegen.|Fiyatlar geçen yıl çok arttı.|di: prayze zint im letstın ya:r ştark geşti:gın|die Preise=fiyatlar;!sind=yardımcı fiil;im letzten Jahr=geçen yıl;stark=çok;!gestiegen=arttı
Während der Fahrt schlief ich ein.|Yolculuk sırasında uyuyakaldım.|ve:rınt de:r fa:rt şli:f ih ayn|während der Fahrt=yolculuk sırasında;!schlief … ein=uyuyakaldım;ich=ben|während + Genitiv: während der Fahrt.
Ich habe gesehen, wie der Mann gestürzt ist.|Adamın düştüğünü gördüm.|ih ha:be geze:ın, vi: de:r man geştürtst ist|ich=ben;!habe=yardımcı fiil;!gesehen=gördüm;wie=nasıl;der Mann=adam;!gestürzt=düştü;!ist=yardımcı fiil
Der Bus hatte zwanzig Minuten Verspätung.|Otobüs yirmi dakika rötarlıydı.|de:r bus hate tsvantsih minu:tın ferşpe:tung|der Bus=otobüs;!hatte=vardı;zwanzig Minuten=yirmi dakika;Verspätung=gecikme
Am Ende ist alles gut gegangen.|Sonunda her şey yolunda gitti.|am ende ist ales gu:t gegangın|am Ende=sonunda;!ist=yardımcı fiil;alles=her şey;gut=iyi;!gegangen=gitti

=hedef|🎯|Hedefler|Hayaller, sınav konuşması, gerekçe
Mein Ziel ist es, das B1-Zertifikat zu bekommen.|Hedefim B1 sertifikasını almak.|mayn tsi:l ist es, das be:ayns tsertifika:t tsu: bekomın|mein Ziel=hedefim;!ist=-dır;es=bu;das B1-Zertifikat=B1 sertifikasını;zu bekommen=almak
In fünf Jahren möchte ich ein eigenes Geschäft haben.|Beş yıl içinde kendi işyerim olsun istiyorum.|in fünf ya:rın möhte ih ayn aygınıs geşeft ha:bın|in fünf Jahren=beş yıl içinde;!möchte=istiyorum;ich=ben;ein eigenes Geschäft=kendi işyeri;!haben=sahip olmak|in + süre = "… sonra / içinde" (gelecek).
Ich träume davon, ein Haus am Meer zu haben.|Deniz kenarında bir evim olmasının hayalini kuruyorum.|ih troyme dafon, ayn haus am me:r tsu: ha:bın|ich=ben;!träume=hayal ediyorum;davon=bundan;ein Haus am Meer=deniz kenarında bir ev;zu haben=sahip olmayı|träumen von → davon … zu + mastar.
Dafür muss ich noch viel lernen.|Bunun için daha çok çalışmam gerekiyor.|dafü:r mus ih noh fi:l lernın|dafür=bunun için;!muss=-meliyim;ich=ben;noch=daha;viel=çok;!lernen=öğrenmek
Ich will meinen Kindern eine gute Zukunft bieten.|Çocuklarıma iyi bir gelecek sunmak istiyorum.|ih vil maynın kindırn ayne gu:te tsu:kunft bi:tın|ich=ben;!will=istiyorum;meinen Kindern=çocuklarıma;eine gute Zukunft=iyi bir gelecek;!bieten=sunmak|will, möchte'den daha kararlıdır.
Ich interessiere mich für eine Ausbildung als Pflegekraft.|Bakım elemanı eğitimiyle ilgileniyorum.|ih intıresi:re mih fü:r ayne ausbildung als pfle:gekraft|ich=ben;!interessiere=ilgileniyorum;mich=kendimi;für eine Ausbildung=bir eğitimle;als Pflegekraft=bakım elemanı olarak|sich interessieren für + Akkusativ.
Es lohnt sich, eine Ausbildung zu machen.|Mesleki eğitim yapmaya değer.|es lo:nt zih, ayne ausbildung tsu: mahın|es=o;!lohnt sich=değer;eine Ausbildung=bir eğitim;zu machen=yapmaya
Ich habe mir vorgenommen, jeden Tag zu lesen.|Her gün okumaya karar verdim.|ih ha:be mi:r fo:rgenomın, ye:dın ta:k tsu: le:zın|ich=ben;!habe=yardımcı fiil;mir=kendime;!vorgenommen=niyet ettim;jeden Tag=her gün;zu lesen=okumaya
Wenn ich die Prüfung bestehe, suche ich eine bessere Arbeit.|Sınavı geçersem daha iyi bir iş ararım.|ven ih di: prü:fung beşte:e, zu:he ih ayne besıre arbayt|wenn=eğer;ich=ben;die Prüfung=sınavı;!bestehe=geçersem;!suche=ararım;ich=ben;eine bessere Arbeit=daha iyi bir iş
Hätte ich früher angefangen, wäre ich jetzt weiter.|Daha erken başlasaydım şimdi daha ileride olurdum.|hete ih frü:ır angefangın, ve:re ih yetst vaytır|!Hätte=olsaydı;ich=ben;früher=daha erken;!angefangen=başlamış;!wäre=olurdum;ich=ben;jetzt=şimdi;weiter=daha ileride|Geçmişte gerçekleşmemiş durum: hätte/wäre + ortaç.
Ich bin überzeugt, dass ich es schaffe.|Başaracağıma inanıyorum.|ih bin ü:bırtsoykt, das ih es şafe|ich=ben;!bin=-im;überzeugt=ikna olmuş;dass=ki;ich=ben;es=onu;!schaffe=başarırım
Man sollte nie aufgeben.|İnsan asla vazgeçmemeli.|man zolte ni: aufge:bın|man=insan;!sollte=-meli;nie=asla;!aufgeben=vazgeçmek
Das Wichtigste ist, dass man jeden Tag übt.|En önemlisi her gün pratik yapmak.|das vihtihste ist, das man ye:dın ta:k ü:pt|das Wichtigste=en önemlisi;!ist=-dır;dass=ki;man=insan;jeden Tag=her gün;!übt=pratik yapar
Ich möchte meine Meinung begründen.|Fikrimi gerekçelendirmek istiyorum.|ih möhte mayne maynung begründın|ich=ben;!möchte=istiyorum;meine Meinung=fikrimi;!begründen=gerekçelendirmek|Sınav konuşmasında: fikir + gerekçe (weil …) + örnek.
Zum Beispiel habe ich letztes Jahr einen Kurs gemacht.|Örneğin geçen yıl bir kursa gittim.|tsum bayşpi:l ha:be ih letstıs ya:r aynın kurs gemaht|zum Beispiel=örneğin;!habe=yardımcı fiil;ich=ben;letztes Jahr=geçen yıl;einen Kurs=bir kurs;!gemacht=yaptım
Ich bin mir nicht sicher, ob das die richtige Entscheidung ist.|Bunun doğru karar olup olmadığından emin değilim.|ih bin mi:r niht zihır, op das di: rihtige entşaydung ist|ich=ben;!bin=-im;mir=kendime;nicht sicher=emin değil;ob=-ip -mediği;das=bu;die richtige Entscheidung=doğru karar;!ist=-dır
Sowohl die Sprache als auch die Arbeit sind wichtig.|Hem dil hem de iş önemli.|zovo:l di: şpra:he als auh di: arbayt zint vihtih|sowohl … als auch=hem … hem de;die Sprache=dil;die Arbeit=iş;!sind=-dır;wichtig=önemli
Entweder lerne ich abends oder am Wochenende.|Ya akşamları ya da hafta sonu çalışırım.|entve:dır lerne ih a:bınts o:dır am vohınende|entweder … oder=ya … ya da;!lerne=öğrenirim;ich=ben;abends=akşamları;am Wochenende=hafta sonu
Ich habe schon viel erreicht, aber ich will noch mehr.|Çok şey başardım ama daha fazlasını istiyorum.|ih ha:be şo:n fi:l erayht, a:bır ih vil noh me:r|ich=ben;!habe=yardımcı fiil;schon=şimdiden;viel=çok;!erreicht=ulaştım;aber=ama;ich=ben;!will=istiyorum;noch mehr=daha fazla
Schritt für Schritt komme ich meinem Ziel näher.|Adım adım hedefime yaklaşıyorum.|şrit fü:r şrit kome ih maynım tsi:l ne:ır|Schritt für Schritt=adım adım;!komme=gelirim;ich=ben;meinem Ziel=hedefime;näher=daha yakın
`;

// "Aynı kalıpla": her cümle için aynı yapıda 2 örnek, sırası yukarıdakiyle aynı.
// "=aşama" sonra 20 satır: "Almanca 1|Türkçe 1|Almanca 2|Türkçe 2" · *…* = değişen kısım (kalın).
window.POL_ALT_RAW = `
=ilk
*Guten Tag!*|İyi günler!|*Guten Abend!*|İyi akşamlar!
Hallo, wie geht's *dir*?|Merhaba, nasılsın?|Guten Tag, wie geht es *Ihnen*?|İyi günler, nasılsınız?
Danke, *sehr gut*. Und *Ihnen*?|Teşekkürler, çok iyiyim. Ya siz?|*Es geht*. Und dir?|Şöyle böyle. Ya sen?
*Mein Name ist* Ayşe.|Adım Ayşe.|Ich heiße *Mehmet Kaya*.|Adım Mehmet Kaya.
Wie *heißt du*?|Adın ne?|Wie *ist Ihr Name*?|Adınız nedir?
*Freut mich auch!*|Ben de memnun oldum!|*Schön, Sie kennenzulernen!*|Sizinle tanıştığıma sevindim!
Ich komme aus *Syrien*.|Suriye'den geliyorum.|Ich komme aus *dem Irak*.|Irak'tan geliyorum.
Woher *kommst du*?|Nerelisin?|Woher *kommt Ihre Familie*?|Aileniz nereli?
Ich wohne in *Berlin*.|Berlin'de oturuyorum.|Ich wohne *in der Nähe vom Bahnhof*.|İstasyonun yakınında oturuyorum.
Wo *wohnst du*?|Nerede oturuyorsun?|Wo *arbeiten* Sie?|Nerede çalışıyorsunuz?
Ich lerne *Englisch*.|İngilizce öğreniyorum.|*Wir lernen* Deutsch.|Almanca öğreniyoruz.
Ich spreche *gut* Deutsch.|İyi Almanca konuşuyorum.|Ich spreche *Türkisch und Kurdisch*.|Türkçe ve Kürtçe konuşuyorum.
*Sprichst du* Türkisch?|Türkçe konuşuyor musun?|Sprechen Sie *Englisch*?|İngilizce konuşuyor musunuz?
Ich bin *ledig*.|Bekârım.|Ich bin *geschieden*.|Boşandım.
Ich habe *einen Sohn*.|Bir oğlum var.|Ich habe *keine Kinder*.|Çocuğum yok.
Ich arbeite als *Krankenpfleger*.|Hasta bakıcı olarak çalışıyorum.|Ich arbeite *in einer Bäckerei*.|Bir fırında çalışıyorum.
Ich bin seit *sechs Monaten* hier.|Altı aydır buradayım.|Ich *wohne* seit *2020* in Köln.|2020'den beri Köln'de oturuyorum.
Entschuldigung, ich verstehe *das Wort* nicht.|Pardon, bu kelimeyi anlamıyorum.|Entschuldigung, ich *weiß es* nicht.|Pardon, bilmiyorum.
Können Sie *bitte langsamer sprechen*?|Lütfen daha yavaş konuşabilir misiniz?|Können Sie das bitte *aufschreiben*?|Bunu lütfen yazabilir misiniz?
Tschüss, *bis später*!|Hoşça kal, sonra görüşürüz!|*Auf Wiedersehen*, bis *Montag*!|Hoşça kalın, pazartesi görüşürüz!
=istek
Ich hätte gern *einen Tee*.|Bir çay rica ediyorum.|Ich hätte gern *ein Stück Kuchen*.|Bir dilim pasta rica ediyorum.
Ich möchte *eine Cola*, bitte.|Bir kola istiyorum, lütfen.|Ich möchte *bezahlen*, bitte.|Ödemek istiyorum, lütfen.
*Kannst du* mir bitte helfen?|Bana yardım edebilir misin?|Können Sie *uns* bitte helfen?|Bize yardım edebilir misiniz?
Wie viel kostet *die Jacke*?|Ceket ne kadar?|Wie viel *kosten die Schuhe*?|Ayakkabılar ne kadar?
Das ist zu *groß*.|Bu çok büyük.|Das ist *nicht so* teuer.|Bu o kadar pahalı değil.
Haben Sie das auch in *Schwarz*?|Bunun siyahı da var mı?|Haben Sie das *eine Nummer größer*?|Bunun bir büyük numarası var mı?
Ich suche *eine Arbeit*.|İş arıyorum.|Ich suche *den Ausgang*.|Çıkışı arıyorum.
Ich brauche *eine Bescheinigung*.|Bir belgeye ihtiyacım var.|Ich brauche *Hilfe*.|Yardıma ihtiyacım var.
Darf ich hier *parken*?|Buraya park edebilir miyim?|Darf ich *das Fenster aufmachen*?|Pencereyi açabilir miyim?
Ich möchte das *zurückgeben*.|Bunu iade etmek istiyorum.|Ich möchte das *anprobieren*.|Bunu denemek istiyorum.
Kann ich *bar* zahlen?|Nakit ödeyebilir miyim?|Kann ich *hier telefonieren*?|Burada telefon edebilir miyim?
*Die Speisekarte*, bitte.|Menü, lütfen.|*Noch ein Wasser*, bitte.|Bir su daha, lütfen.
Ich nehme *die Suppe*.|Çorbayı alıyorum.|Ich nehme *das rote Kleid*.|Kırmızı elbiseyi alıyorum.
Geben Sie mir bitte *ein Brot*.|Bana bir ekmek verin, lütfen.|Geben Sie mir bitte *die Quittung*.|Bana makbuzu verin, lütfen.
Ich hätte gern *ein Pfund Hackfleisch*.|Yarım kilo kıyma istiyorum.|Ich hätte gern *sechs Eier*.|Altı yumurta istiyorum.
Haben Sie etwas *Kleineres*?|Daha küçük bir şeyiniz var mı?|Haben Sie etwas *ohne Zucker*?|Şekersiz bir şeyiniz var mı?
Ich möchte *mein Konto kündigen*.|Hesabımı kapatmak istiyorum.|Ich möchte *Geld abheben*.|Para çekmek istiyorum.
Könnten Sie das Fenster *zumachen*?|Pencereyi kapatabilir miydiniz?|Könnten Sie *die Musik leiser machen*?|Müziği kısabilir miydiniz?
Ich hätte gern eine Fahrkarte nach *München, hin und zurück*.|Münih'e gidiş dönüş bir bilet istiyorum.|Ich hätte gern *eine Monatskarte*.|Aylık bir bilet istiyorum.
Das ist *alles für heute*.|Bugünlük bu kadar.|*Das war's*, danke.|Bu kadardı, teşekkürler.
=soru
Wo ist *die Toilette*?|Tuvalet nerede?|Wo ist *die nächste Apotheke*?|En yakın eczane nerede?
Wie komme ich *zur Post*?|Postaneye nasıl giderim?|Wie komme ich *zum Flughafen*?|Havalimanına nasıl giderim?
Wann fährt *der letzte Zug*?|Son tren ne zaman kalkıyor?|Wann *kommt* der Bus?|Otobüs ne zaman geliyor?
Wann beginnt *der Film*?|Film ne zaman başlıyor?|Wann *endet* der Kurs?|Kurs ne zaman bitiyor?
Was bedeutet *„Feierabend“*?|"Feierabend" ne demek?|Was bedeutet *dieser Satz*?|Bu cümle ne demek?
Wie sagt man das auf *Türkisch*?|Bu Türkçede nasıl denir?|Wie *schreibt* man das?|Bu nasıl yazılır?
Warum *kommt der Bus nicht*?|Otobüs neden gelmiyor?|Warum *bist du so müde*?|Neden bu kadar yorgunsun?
Wer ist *Ihre Ansprechpartnerin*?|Muhatabınız kim?|Wer *hat das gesagt*?|Bunu kim söyledi?
Wie lange dauert *die Fahrt*?|Yolculuk ne kadar sürer?|Wie lange *muss ich warten*?|Ne kadar beklemem gerekiyor?
*Wie viel Uhr* ist es?|Saat kaç?|*Um wie viel Uhr* beginnt es?|Saat kaçta başlıyor?
Ist hier *eine Bank* in der Nähe?|Yakında bir banka var mı?|Ist hier *ein Parkplatz* in der Nähe?|Yakında bir otopark var mı?
Welche *Linie* fährt zum *Bahnhof*?|Hangi hat istasyona gidiyor?|Welcher Zug fährt *nach Hamburg*?|Hangi tren Hamburg'a gidiyor?
Wo kann ich *Briefmarken kaufen*?|Nereden pul alabilirim?|Wo kann ich *mich anmelden*?|Nerede kayıt yaptırabilirim?
*Hast du* heute Zeit?|Bugün vaktin var mı?|Haben Sie *morgen* Zeit?|Yarın vaktiniz var mı?
Was *machst du* beruflich?|Mesleğin ne?|Was machen Sie *am Wochenende*?|Hafta sonu ne yapıyorsunuz?
Wie alt *bist du*?|Kaç yaşındasın?|Wie alt ist *Ihre Tochter*?|Kızınız kaç yaşında?
Woher *weißt du* das?|Bunu nereden biliyorsun?|Woher *haben Sie die Nummer*?|Numarayı nereden aldınız?
Kann ich *dich* etwas fragen?|Sana bir şey sorabilir miyim?|Kann ich *eine Frage stellen*?|Bir soru sorabilir miyim?
Muss ich hier *aussteigen*?|Burada inmem gerekiyor mu?|Muss ich *einen Termin machen*?|Randevu almam gerekiyor mu?
Gibt es hier *einen Aufzug*?|Burada asansör var mı?|Gibt es *noch Plätze*?|Hâlâ yer var mı?
=gun
Ich stehe um *halb sieben* auf.|Altı buçukta kalkarım.|*Wir stehen* früh auf.|Erken kalkarız.
Zuerst *dusche ich*.|Önce duş alırım.|Zuerst *mache ich das Frühstück*.|Önce kahvaltıyı hazırlarım.
Dann *ziehe ich mich an*.|Sonra giyinirim.|Dann frühstücke ich *allein*.|Sonra tek başıma kahvaltı yaparım.
Ich bringe die Kinder *in den Kindergarten*.|Çocukları anaokuluna götürürüm.|Ich *hole* die Kinder *von der Schule ab*.|Çocukları okuldan alırım.
Ich fahre mit *dem Fahrrad* zur Arbeit.|İşe bisikletle giderim.|Ich *gehe zu Fuß* zur Arbeit.|İşe yürüyerek giderim.
Ich arbeite von *Montag bis Freitag*.|Pazartesiden cumaya çalışırım.|Ich arbeite *in der Nachtschicht*.|Gece vardiyasında çalışırım.
In der Mittagspause *gehe ich spazieren*.|Öğle arasında yürüyüşe çıkarım.|In der Mittagspause *rufe ich meine Frau an*.|Öğle arasında eşimi ararım.
Um *sechs* komme ich nach Hause.|Altıda eve gelirim.|*Spät abends* komme ich nach Hause.|Akşam geç saatte eve gelirim.
Am Abend *helfe ich den Kindern bei den Hausaufgaben*.|Akşam çocuklara ödevlerinde yardım ederim.|Am Abend *lese ich ein Buch*.|Akşam kitap okurum.
Danach *räume ich die Küche auf*.|Ondan sonra mutfağı toplarım.|Danach *telefoniere ich mit meiner Mutter*.|Ondan sonra annemle telefonda konuşurum.
Ich gehe *früh* ins Bett.|Erken yatarım.|*Die Kinder gehen* um acht ins Bett.|Çocuklar sekizde yatar.
Am Wochenende *besuche ich Freunde*.|Hafta sonu arkadaşlarımı ziyaret ederim.|Am Wochenende *gehen wir in den Park*.|Hafta sonu parka gideriz.
*Dienstags* habe ich *frei*.|Salıları boşum.|Montags habe ich *Fußballtraining*.|Pazartesileri futbol antrenmanım var.
Ich kaufe *nach der Arbeit* ein.|İşten sonra alışveriş yaparım.|*Wir kaufen* im Supermarkt ein.|Süpermarkette alışveriş yaparız.
*Oft* gehe ich spazieren.|Sık sık yürüyüşe çıkarım.|Manchmal *gehe ich schwimmen*.|Bazen yüzmeye giderim.
Ich habe heute *keine Lust*.|Bugün canım istemiyor.|Ich habe *morgen frei*.|Yarın izinliyim.
Ich bin *hungrig*.|Açım.|Ich bin *krank*.|Hastayım.
Ich muss heute *einkaufen*.|Bugün alışveriş yapmam gerekiyor.|Ich muss *morgen früh aufstehen*.|Yarın erken kalkmam gerekiyor.
*Mein Mann* arbeitet *in einer Fabrik*.|Eşim bir fabrikada çalışıyor.|*Meine Schwester* arbeitet *im Büro*.|Kız kardeşim ofiste çalışıyor.
Jeden Tag *höre ich deutsches Radio*.|Her gün Almanca radyo dinlerim.|Jeden *Abend* lerne ich *eine halbe Stunde*.|Her akşam yarım saat çalışırım.
=dun
Gestern habe ich *lange geschlafen*.|Dün uzun uyudum.|Gestern habe ich *Deutsch gelernt*.|Dün Almanca çalıştım.
Ich habe *meinen Chef* angerufen.|Patronumu aradım.|Ich habe *den Arzt* angerufen.|Doktoru aradım.
Wir sind *in den Park* gegangen.|Parka gittik.|Wir sind *nach Hause* gegangen.|Eve gittik.
Ich bin mit dem *Auto* gefahren.|Arabayla gittim.|Ich bin *nach Berlin* gefahren.|Berlin'e gittim.
Was hast du *gestern* gemacht?|Dün ne yaptın?|Was *haben Sie im Urlaub* gemacht?|Tatilde ne yaptınız?
Ich habe *meinen Nachbarn* getroffen.|Komşumla karşılaştım.|Ich habe *dich gestern* gesehen.|Seni dün gördüm.
Wir haben zusammen *gekocht*.|Birlikte yemek pişirdik.|Wir haben zusammen *Tee getrunken*.|Birlikte çay içtik.
Ich habe *schlecht* geschlafen.|Kötü uyudum.|Ich habe *zu wenig* geschlafen.|Çok az uyudum.
Ich habe *den Termin* verpasst.|Randevuyu kaçırdım.|Ich habe *den Zug* verpasst.|Treni kaçırdım.
Ich bin *pünktlich* gekommen.|Zamanında geldim.|*Er ist nicht* gekommen.|O gelmedi.
Hast du *meinen Brief* bekommen?|Mektubumu aldın mı?|*Haben Sie* die *Unterlagen* bekommen?|Belgeleri aldınız mı?
Ich habe *den Schlüssel* vergessen.|Anahtarı unuttum.|Ich habe *seinen Namen* vergessen.|Adını unuttum.
Letzte Woche war ich *im Urlaub*.|Geçen hafta tatildeydim.|*Gestern* war ich *beim Arzt*.|Dün doktordaydım.
Ich hatte *Kopfschmerzen*.|Başım ağrıyordu.|*Wir hatten* keine Zeit.|Vaktimiz yoktu.
Ich habe *eine Wohnung* gefunden.|Bir ev buldum.|Ich habe *mein Handy* gefunden.|Telefonumu buldum.
Wir sind *in eine größere Wohnung* umgezogen.|Daha büyük bir eve taşındık.|*Meine Eltern sind* nach *Bremen* umgezogen.|Annemle babam Bremen'e taşındı.
Ich habe die Prüfung *nicht* bestanden.|Sınavı geçemedim.|Ich habe *den Test* bestanden.|Testi geçtim.
Was ist *los*?|Ne oluyor?|Was ist *mit dir* passiert?|Sana ne oldu?
Ich habe *Ihnen eine E-Mail* geschrieben.|Size bir e-posta yazdım.|Ich habe *einen Brief an das Amt* geschrieben.|Daireye bir mektup yazdım.
Ich bin vor *einem Jahr* nach Deutschland gekommen.|Bir yıl önce Almanya'ya geldim.|Ich bin *2019* nach Deutschland gekommen.|2019'da Almanya'ya geldim.
=plan
Morgen gehe ich *zum Jobcenter*.|Yarın iş ajansına gidiyorum.|*Heute Abend* gehe ich *ins Kino*.|Bu akşam sinemaya gidiyorum.
Ich werde nächstes Jahr *eine Ausbildung* machen.|Gelecek yıl mesleki eğitim alacağım.|*Wir werden* im Sommer *heiraten*.|Yazın evleneceğiz.
Hast du *heute Abend* Zeit?|Bu akşam vaktin var mı?|Hast du *Lust auf Kino*?|Sinemaya gitmek ister misin?
Wollen wir zusammen *essen gehen*?|Birlikte yemeğe çıkalım mı?|Wollen wir *morgen* zusammen *lernen*?|Yarın birlikte çalışalım mı?
Ich möchte einen Termin *absagen*.|Bir randevuyu iptal etmek istiyorum.|Ich möchte *einen Tisch reservieren*.|Bir masa ayırtmak istiyorum.
Passt *dir* Freitag *Nachmittag*?|Cuma öğleden sonra sana uyar mı?|Passt Ihnen *der nächste Montag*?|Gelecek pazartesi size uyar mı?
*Heute* kann ich leider nicht.|Bugün maalesef olmuyor.|Am Montag *habe ich schon einen Termin*.|Pazartesi zaten bir randevum var.
Wir fahren im *Winter in die Berge*.|Kışın dağlara gidiyoruz.|Wir *fliegen* im Sommer *nach Izmir*.|Yazın İzmir'e uçuyoruz.
Ich lade dich *zum Essen* ein.|Seni yemeğe davet ediyorum.|Ich lade *euch* zu *unserer Hochzeit* ein.|Sizi düğünümüze davet ediyorum.
*Wir kommen* gern.|Memnuniyetle geliriz.|Ich komme *leider nicht*.|Maalesef gelmiyorum.
Ich muss *heute früher gehen*.|Bugün daha erken çıkmam gerekiyor.|Ich muss den Termin *verschieben*.|Randevuyu ertelemem gerekiyor.
Können wir *uns später* treffen?|Daha sonra buluşabilir miyiz?|Können wir *morgen telefonieren*?|Yarın telefonda konuşabilir miyiz?
Ich plane, *eine Wohnung zu kaufen*.|Bir ev almayı planlıyorum.|Ich *versuche*, *jeden Tag Deutsch zu sprechen*.|Her gün Almanca konuşmaya çalışıyorum.
Nächste Woche fange ich *mit dem Kurs* an.|Gelecek hafta kursa başlıyorum.|*Morgen* fange ich *früh* an.|Yarın erken başlıyorum.
Ich hoffe, dass *du bald gesund wirst*.|Umarım yakında iyileşirsin.|Ich hoffe, dass *ich die Prüfung bestehe*.|Umarım sınavı geçerim.
*Wo* treffen wir uns?|Nerede buluşuyoruz?|Wann *sehen* wir uns *wieder*?|Ne zaman yeniden görüşüyoruz?
Treffen wir uns *am Bahnhof*!|İstasyonda buluşalım!|Treffen wir uns *nach der Arbeit*!|İşten sonra buluşalım!
Ich rufe *Sie morgen* an.|Sizi yarın ararım.|Ich rufe dich *später zurück*.|Seni sonra geri ararım.
Im Urlaub möchte ich *meine Familie besuchen*.|Tatilde ailemi ziyaret etmek istiyorum.|*Am Wochenende* möchte ich mich ausruhen.|Hafta sonu dinlenmek istiyorum.
Bis *später*!|Sonra görüşürüz!|Bis *nächste Woche*!|Gelecek hafta görüşürüz!
=fikir
Ich finde, das ist *keine* gute Idee.|Bence bu iyi bir fikir değil.|Ich finde *den Film langweilig*.|Bence film sıkıcı.
Meiner Meinung nach ist das *richtig*.|Bana göre bu doğru.|Meiner Meinung nach *sollten wir warten*.|Bana göre beklemeliyiz.
Ich glaube, *das stimmt nicht*.|Bence bu doğru değil.|Ich glaube, *sie kommt heute nicht*.|Sanırım o bugün gelmiyor.
Da *haben Sie* recht.|Orada haklısınız.|Da hast du *nicht ganz* recht.|Orada tamamen haklı değilsin.
Das stimmt *nicht*.|Bu doğru değil.|*Stimmt genau*.|Aynen öyle.
Ich bin *Ihrer* Meinung.|Sizinle aynı fikirdeyim.|Ich bin *anderer* Meinung.|Ben farklı düşünüyorum.
Ich bin *ganz* sicher.|Kesinlikle eminim.|Ich bin *mir nicht sicher, ob das stimmt*.|Bunun doğru olup olmadığından emin değilim.
Das sehe ich *genauso*.|Ben de aynen öyle görüyorum.|Das sehe ich *ein bisschen* anders.|Ben bunu biraz farklı görüyorum.
Ich bin *dafür*.|Ben bundan yanayım.|*Viele Leute sind* dagegen.|Birçok insan buna karşı.
Einerseits *ist die Stadt schön*, andererseits *laut*.|Bir yandan şehir güzel, öte yandan gürültülü.|Einerseits *will ich bleiben*, andererseits *vermisse ich meine Familie*.|Bir yandan kalmak istiyorum, öte yandan ailemi özlüyorum.
Das ist *nicht so* wichtig für mich.|Bu benim için o kadar önemli değil.|*Die Familie* ist wichtig für *uns*.|Aile bizim için önemli.
Mir gefällt *die Arbeit*.|İş hoşuma gidiyor.|*Dir gefällt* die Stadt, *oder*?|Şehir hoşuna gidiyor, değil mi?
*Die Farbe* gefällt mir nicht.|Renk hoşuma gitmiyor.|Das gefällt *meinen Kindern*.|Bu çocuklarımın hoşuna gidiyor.
Ich denke, dass *die Grammatik schwer* ist.|Bence dilbilgisi zor.|Ich denke, dass *wir mehr üben müssen*.|Bence daha çok pratik yapmalıyız.
Es ist besser, *zu Hause zu bleiben*.|Evde kalmak daha iyi.|Es ist *wichtig*, *pünktlich zu sein*.|Dakik olmak önemli.
Das ist doch *nicht normal*!|Bu normal değil ki!|Das ist doch *kein Problem*!|Bu sorun değil ki!
Vielleicht *kommt er später*.|Belki o daha sonra gelir.|Vielleicht *haben Sie* recht.|Belki haklısınız.
Ich stimme *dir* zu.|Sana katılıyorum.|Ich stimme Ihnen *nicht* zu.|Size katılmıyorum.
Was *meinst du* dazu?|Sen bu konuda ne düşünüyorsun?|Was *halten Sie davon*?|Bunun hakkında ne düşünüyorsunuz?
Das kommt *auf das Wetter* an.|Bu havaya bağlı.|Das kommt darauf an, *wie viel es kostet*.|Bu ne kadar tuttuğuna bağlı.
=sorun
*Die Waschmaschine* funktioniert nicht.|Çamaşır makinesi çalışmıyor.|*Der Aufzug* funktioniert *wieder*.|Asansör yine çalışıyor.
*Die Tür* im Bad ist kaputt.|Banyodaki kapı bozuk.|*Mein Fahrrad* ist kaputt.|Bisikletim bozuk.
Ich habe *meinen Ausweis* verloren.|Kimliğimi kaybettim.|Ich habe *mein Portemonnaie* verloren.|Cüzdanımı kaybettim.
Mein Kind hat *Husten*.|Çocuğumun öksürüğü var.|*Ich habe* Fieber.|Ateşim var.
Ich habe seit gestern *Bauchschmerzen*.|Dünden beri karnım ağrıyor.|Ich habe seit *drei Tagen Zahnschmerzen*.|Üç gündür dişim ağrıyor.
Können Sie mir das bitte *zeigen*?|Bunu bana gösterebilir misiniz?|Können Sie mir *den Weg* bitte erklären?|Yolu bana tarif edebilir misiniz?
Ich habe *die Frage* nicht verstanden.|Soruyu anlamadım.|Ich habe *Sie* nicht verstanden.|Sizi anlamadım.
Was muss ich *mitbringen*?|Ne getirmem gerekiyor?|*Wohin* muss ich jetzt *gehen*?|Şimdi nereye gitmem gerekiyor?
Ich möchte mich *anmelden*.|Kayıt yaptırmak istiyorum.|Ich möchte mich *über den Lärm* beschweren.|Gürültüden şikâyet etmek istiyorum.
Die Nachbarn sind *sehr nett*.|Komşular çok kibar.|*Die Straße* ist *nachts* sehr laut.|Sokak geceleri çok gürültülü.
*Meine Bestellung* ist nicht angekommen.|Siparişim gelmedi.|Mein Paket ist *beschädigt*.|Paketim hasarlı.
Die *Adresse* ist falsch.|Adres yanlış.|Die Rechnung ist *zu hoch*.|Fatura çok yüksek.
Ich warte schon seit *zwei Wochen auf eine Antwort*.|İki haftadır bir cevap bekliyorum.|*Wir warten* schon *lange*.|Uzun zamandır bekliyoruz.
Es tut mir leid, *ich komme zu spät*.|Özür dilerim, geç kalıyorum.|Es tut mir leid, *das wusste ich nicht*.|Özür dilerim, bunu bilmiyordum.
Kein Problem, *das macht nichts*.|Sorun değil, önemli değil.|*Alles gut*, das kann passieren.|Her şey yolunda, olabilir.
Können Sie bitte *einen Techniker* schicken?|Lütfen bir teknisyen gönderebilir misiniz?|Können Sie *mir die Unterlagen* schicken?|Bana belgeleri gönderebilir misiniz?
Mein *Akku* ist leer.|Pilim bitti.|*Der Kühlschrank* ist leer.|Buzdolabı boş.
Ich brauche eine *Krankmeldung* für meinen Arbeitgeber.|İşverenim için bir hastalık raporuna ihtiyacım var.|Ich brauche *einen Dolmetscher*.|Bir tercümana ihtiyacım var.
Wen kann ich *fragen*?|Kime sorabilirim?|*Wo* kann ich anrufen?|Nereyi arayabilirim?
Ich rufe wegen *meines Termins* an.|Randevum için arıyorum.|Ich rufe wegen *der Wohnungsanzeige* an.|Ev ilanı için arıyorum.
=anlat
Ich lerne Deutsch, weil *ich hier lebe*.|Burada yaşadığım için Almanca öğreniyorum.|Ich *bleibe zu Hause*, weil *ich krank bin*.|Hasta olduğum için evde kalıyorum.
Ich bin *froh*, denn *ich habe frei*.|Mutluyum, çünkü izinliyim.|Ich komme nicht, denn *ich muss arbeiten*.|Gelmiyorum, çünkü çalışmam gerekiyor.
Als ich *ein Kind war*, *wohnte ich in Konya*.|Çocukken Konya'da oturuyordum.|Als ich *nach Hause kam*, *war niemand da*.|Eve geldiğimde kimse yoktu.
Am Anfang war alles *schwer* für mich.|Başta her şey benim için zordu.|*Jetzt* ist alles *einfacher*.|Şimdi her şey daha kolay.
Zuerst habe ich *eine Wohnung gesucht*.|Önce bir ev aradım.|Zuerst *bin ich zum Amt gegangen*.|Önce daireye gittim.
Danach habe ich *eine Ausbildung angefangen*.|Ondan sonra mesleki eğitime başladım.|*Später* habe ich *meine Familie geholt*.|Daha sonra ailemi getirdim.
Es war *teuer*, aber *es hat sich gelohnt*.|Pahalıydı ama değdi.|Es war schwer, aber *ich habe nicht aufgegeben*.|Zordu ama vazgeçmedim.
Wenn ich Zeit habe, *koche ich gern*.|Vaktim olduğunda yemek yapmayı severim.|Wenn *das Wetter schön ist*, *gehen wir raus*.|Hava güzel olduğunda dışarı çıkarız.
Ich weiß, dass *du recht hast*.|Haklı olduğunu biliyorum.|Ich weiß *nicht*, *ob er kommt*.|Onun gelip gelmeyeceğini bilmiyorum.
Obwohl *ich müde bin*, *lerne ich noch*.|Yorgun olmama rağmen hâlâ çalışıyorum.|Obwohl *es teuer ist*, *kaufe ich es*.|Pahalı olmasına rağmen onu alıyorum.
Ich lerne viel, damit *ich die Prüfung bestehe*.|Sınavı geçmek için çok çalışıyorum.|Ich spreche langsam, damit *mich alle verstehen*.|Herkes beni anlasın diye yavaş konuşuyorum.
Früher habe ich *viel geraucht*.|Eskiden çok sigara içerdim.|Früher *war ich Lehrer*.|Eskiden öğretmendim.
Das war der *schwerste* Tag in meinem Leben.|O, hayatımın en zor günüydü.|Das war *die beste Zeit* in meinem Leben.|O, hayatımın en güzel dönemiydi.
Ich erinnere mich gut an *meine Großmutter*.|Büyükannemi iyi hatırlıyorum.|Ich erinnere mich *nicht mehr* an *seinen Namen*.|Adını artık hatırlamıyorum.
Deshalb *lerne ich jeden Tag*.|Bu yüzden her gün çalışıyorum.|Deshalb *habe ich angerufen*.|Bu yüzden aradım.
*Die Frau*, die *neben uns* wohnt, ist *Lehrerin*.|Yanımızda oturan kadın öğretmen.|*Das Buch*, *das ich lese*, ist *spannend*.|Okuduğum kitap heyecanlı.
Seit ich hier bin, *habe ich viele Freunde gefunden*.|Burada olduğumdan beri birçok arkadaş edindim.|Seit *ich arbeite*, *habe ich weniger Zeit*.|Çalıştığımdan beri daha az vaktim var.
Ich habe gehört, dass *die Wohnung frei ist*.|Evin boş olduğunu duydum.|Ich habe *gelesen*, dass *es morgen schneit*.|Yarın kar yağacağını okudum.
Nach der Arbeit *bin ich direkt ins Bett gegangen*.|İşten sonra doğrudan yattım.|Nach *dem Urlaub* war ich *erholt*.|Tatilden sonra dinlenmiştim.
Ich bin froh, dass *du gekommen bist*.|Geldiğin için mutluyum.|Ich bin *traurig*, dass *du gehst*.|Gittiğin için üzgünüm.
=tartis
Ich würde gern *am Meer* leben.|Deniz kenarında yaşamak isterdim.|Ich würde gern *Arzt werden*.|Doktor olmak isterdim.
Wenn ich mehr *Geld* hätte, würde ich *ein Haus kaufen*.|Daha çok param olsa bir ev alırdım.|Wenn *ich du wäre*, würde ich *das machen*.|Senin yerinde olsam bunu yapardım.
An *Ihrer* Stelle würde ich *anrufen*.|Sizin yerinizde olsam arardım.|An deiner Stelle würde ich *mehr schlafen*.|Senin yerinde olsam daha çok uyurdum.
Du solltest *mehr Sport machen*.|Daha çok spor yapmalısın.|*Sie sollten einen Anwalt fragen*.|Bir avukata danışmalısınız.
Wie wäre es mit *einem Spaziergang*?|Bir yürüyüşe ne dersin?|Wie wäre es *am Sonntag*?|Pazar günü nasıl olur?
Ich schlage vor, dass wir *eine Pause machen*.|Bir mola vermemizi öneriyorum.|Ich schlage vor, dass *Sie morgen wiederkommen*.|Yarın tekrar gelmenizi öneriyorum.
Lass uns *ins Kino gehen*.|Sinemaya gidelim.|*Lasst uns* lieber *den Bus nehmen*.|Otobüse binelim daha iyi.
Das Leben in der Stadt ist *interessanter* als auf dem Land.|Şehirde yaşam kırsaldakinden daha ilginç.|*Deutsch* ist *schwerer* als *Englisch*.|Almanca İngilizceden daha zor.
Der Zug ist *teurer* als der Bus.|Tren otobüsten daha pahalı.|*Mein Bruder* ist *älter* als *ich*.|Ağabeyim benden büyük.
Für mich ist *die Gesundheit* am wichtigsten.|Benim için en önemlisi sağlık.|*Im Winter* ist es hier am *kältesten*.|Burası en çok kışın soğuk olur.
Ein Vorteil ist, dass man *flexibel* ist.|Bir avantajı esnek olunması.|Ein Vorteil ist, dass *man viele Leute kennenlernt*.|Bir avantajı birçok insanla tanışılması.
Ein Nachteil ist, dass es *teuer* ist.|Bir dezavantajı pahalı olması.|Ein Nachteil ist, dass *man allein ist*.|Bir dezavantajı yalnız olunması.
Könnten Sie mir *helfen*?|Bana yardım edebilir miydiniz?|Könnten Sie mir *eine Adresse* geben?|Bana bir adres verebilir miydiniz?
Es wäre schön, wenn *wir uns bald sehen*.|Yakında görüşsek güzel olurdu.|Es wäre *besser*, wenn *Sie früher kommen*.|Daha erken gelseniz daha iyi olurdu.
Ich hätte lieber *ein Zimmer mit Balkon*.|Balkonlu bir oda tercih ederdim.|*Ich würde* lieber *zu Hause bleiben*.|Evde kalmayı tercih ederdim.
Je *früher* wir *anfangen*, desto *schneller* sind wir fertig.|Ne kadar erken başlarsak o kadar çabuk biteriz.|Je mehr *ich lese*, desto *mehr Wörter kenne ich*.|Ne kadar çok okursam o kadar çok kelime bilirim.
Es ist wichtig, *viel zu lesen*.|Çok okumak önemli.|Es ist *schwer*, *eine Wohnung zu finden*.|Ev bulmak zor.
Ich würde das *genauso* machen.|Ben de bunu aynen böyle yapardım.|*Wir würden* das *nicht* machen.|Biz bunu yapmazdık.
Hätten Sie vielleicht *einen Stift*?|Acaba bir kaleminiz var mı?|*Hättest du* vielleicht *morgen* Zeit?|Acaba yarın vaktin olur mu?
Zusammenfassend kann man sagen, dass *das Projekt ein Erfolg war*.|Özetle projenin başarılı olduğu söylenebilir.|*Insgesamt* kann man sagen, dass *es eine gute Erfahrung war*.|Genel olarak iyi bir deneyim olduğu söylenebilir.
=is
Ich bewerbe mich als *Verkäuferin*.|Satış elemanı olarak başvuruyorum.|Ich bewerbe mich *um die Stelle als Koch*.|Aşçı pozisyonuna başvuruyorum.
Ich habe Ihre Anzeige *in der Zeitung* gelesen.|İlanınızı gazetede okudum.|Ich habe *von der Stelle gehört*.|Pozisyonu duydum.
Ich habe *zwei* Jahre Berufserfahrung.|İki yıllık iş deneyimim var.|Ich habe *noch keine* Berufserfahrung.|Henüz iş deneyimim yok.
Ich kann *ab Montag* anfangen.|Pazartesiden itibaren başlayabilirim.|Ich kann *erst im März* anfangen.|Ancak martta başlayabilirim.
Wie *ist das Gehalt*?|Maaş nasıl?|Wie sind die *Pausen*?|Molalar nasıl?
Muss ich auch *nachts* arbeiten?|Geceleri de çalışmam gerekiyor mu?|Muss ich *einen Führerschein haben*?|Ehliyetim olması gerekiyor mu?
Ich arbeite gern *mit Menschen*.|İnsanlarla çalışmayı severim.|Ich arbeite *lieber allein*.|Tek başıma çalışmayı tercih ederim.
Könnten Sie mir zeigen, *wo das Lager ist*?|Deponun nerede olduğunu gösterebilir miydiniz?|Könnten Sie mir *erklären*, wie *das Programm* funktioniert?|Programın nasıl çalıştığını açıklayabilir miydiniz?
Ich bin heute krank und *bleibe zu Hause*.|Bugün hastayım ve evde kalıyorum.|*Mein Kind* ist krank, *ich kann heute nicht kommen*.|Çocuğum hasta, bugün gelemiyorum.
Ich brauche *im August zwei Wochen* Urlaub.|Ağustosta iki hafta izne ihtiyacım var.|Ich *möchte* nächste Woche *frei nehmen*.|Gelecek hafta izin almak istiyorum.
Wann bekomme ich *meinen Vertrag*?|Sözleşmemi ne zaman alırım?|Wann bekomme ich *eine Antwort*?|Ne zaman cevap alırım?
Ich habe eine Frage zu *meinem Urlaub*.|İznim hakkında bir sorum var.|Ich habe eine Frage zu *den Arbeitszeiten*.|Çalışma saatleri hakkında bir sorum var.
Mein Vertrag läuft *im Juni* aus.|Sözleşmem haziranda bitiyor.|Mein *Visum* läuft Ende des *Monats* aus.|Vizem ay sonunda bitiyor.
Ich würde gern *in Teilzeit arbeiten*.|Yarı zamanlı çalışmak isterdim.|Ich würde gern *eine Weiterbildung machen*.|Bir ileri eğitim almak isterdim.
Darf ich *kurz etwas fragen*?|Kısaca bir şey sorabilir miyim?|Darf ich *reinkommen*?|İçeri girebilir miyim?
Ich bin *in fünf Minuten* fertig.|Beş dakikaya bitiriyorum.|*Das Essen ist* gleich fertig.|Yemek birazdan hazır.
Können Sie das bitte bis *Freitag* erledigen?|Bunu cumaya kadar halledebilir misiniz?|Können Sie *mir das* bitte bis morgen *schicken*?|Bunu bana yarına kadar gönderebilir misiniz?
Ich habe *etwas vergessen*, das tut mir leid.|Bir şey unuttum, özür dilerim.|Ich *bin zu spät gekommen*, das tut mir leid.|Geç geldim, özür dilerim.
Ich möchte *meinen Vertrag* kündigen.|Sözleşmemi feshetmek istiyorum.|Ich möchte *meine Wohnung* kündigen.|Evimin kira sözleşmesini feshetmek istiyorum.
Vielen Dank für *Ihre Hilfe*.|Yardımınız için çok teşekkürler.|Vielen Dank für *die Einladung*.|Davet için çok teşekkürler.
=resmi
Ich möchte mich *anmelden*.|Adres kaydı yaptırmak istiyorum.|Ich möchte *mein Auto* ummelden.|Arabamın kaydını değiştirmek istiyorum.
Welche Unterlagen *brauchen Sie*?|Hangi belgelere ihtiyacınız var?|Welche *Formulare* muss ich *ausfüllen*?|Hangi formları doldurmam gerekiyor?
Wissen Sie, wo *die Ausländerbehörde* ist?|Yabancılar dairesinin nerede olduğunu biliyor musunuz?|Wissen Sie, *wann der Bus kommt*?|Otobüsün ne zaman geldiğini biliyor musunuz?
Können Sie mir sagen, wann *ich dran bin*?|Sıranın bana ne zaman geleceğini söyleyebilir misiniz?|Können Sie mir sagen, *wie viel das kostet*?|Bunun ne kadar tuttuğunu söyleyebilir misiniz?
Ich weiß nicht, ob *das Amt heute offen ist*.|Dairenin bugün açık olup olmadığını bilmiyorum.|*Wissen Sie*, ob ich *hier richtig bin*?|Doğru yerde olup olmadığımı biliyor musunuz?
Ich habe einen Brief *von der Krankenkasse* bekommen.|Sağlık sigortasından bir mektup aldım.|Ich habe *eine Mahnung* bekommen.|Bir ihtarname aldım.
Bis wann muss ich *die Miete bezahlen*?|Kirayı ne zamana kadar ödemem gerekiyor?|Bis wann muss ich *mich melden*?|Ne zamana kadar bildirmem gerekiyor?
Ich habe *den Termin* leider verpasst.|Randevuyu maalesef kaçırdım.|Ich habe die Frist *um zwei Tage* verpasst.|Süreyi iki gün kaçırdım.
Können Sie mir beim *Übersetzen* helfen?|Çeviride bana yardım edebilir misiniz?|*Kannst du* mir beim *Umzug* helfen?|Taşınmada bana yardım edebilir misin?
Hier ist *mein Pass*.|İşte pasaportum.|Hier *sind meine Unterlagen*.|İşte belgelerim.
Mein *Pass* läuft bald ab.|Pasaportumun süresi yakında doluyor.|Meine Aufenthaltserlaubnis läuft *im Mai* ab.|Oturma iznimin süresi mayısta doluyor.
Ich hätte gern einen Termin *für die Verlängerung*.|Uzatma için bir randevu rica ediyorum.|Ich hätte gern *eine Kopie*.|Bir kopya rica ediyorum.
Wer ist für *die Anmeldung* zuständig?|Kayıttan kim sorumlu?|*Welches Amt* ist für *das Kindergeld* zuständig?|Çocuk parasından hangi daire sorumlu?
Mein Antrag wurde *genehmigt*.|Başvurum onaylandı.|*Der Brief* wurde *gestern verschickt*.|Mektup dün gönderildi.
Ich möchte *einen Antrag stellen*.|Bir başvuru yapmak istiyorum.|Ich möchte *gegen den Bescheid* Widerspruch einlegen.|Karara itiraz etmek istiyorum.
Guten Tag, hier spricht *Ayşe Demir*.|İyi günler, ben Ayşe Demir.|Hallo, *hier ist die Praxis Dr. Klein*.|Merhaba, burası Dr. Klein muayenehanesi.
Könnten Sie mich bitte mit *der Buchhaltung* verbinden?|Beni lütfen muhasebeye bağlayabilir miydiniz?|Könnten Sie *mir die Durchwahl geben*?|Bana dahili numarayı verebilir miydiniz?
Ich rufe *morgen früh* noch einmal an.|Yarın sabah tekrar ararım.|*Bitte rufen Sie mich* später an.|Lütfen beni sonra arayın.
Können Sie mir das *per E-Mail schicken*?|Bunu bana e-postayla gönderebilir misiniz?|Können Sie mir *eine Bestätigung* geben?|Bana bir onay belgesi verebilir misiniz?
Ich wohne in *Essen* und bin hier gemeldet.|Essen'de oturuyorum ve burada kayıtlıyım.|Ich *bin seit Mai* hier gemeldet.|Mayıstan beri burada kayıtlıyım.
=duygu
Ich freue mich auf *den Urlaub*.|Tatili dört gözle bekliyorum.|*Die Kinder freuen sich* auf *Weihnachten*.|Çocuklar Noel'i dört gözle bekliyor.
Ich freue mich über *deinen Besuch*.|Ziyaretine çok sevindim.|Ich freue mich über *die gute Nachricht*.|İyi habere çok sevindim.
Ich mache mir Sorgen um *meinen Sohn*.|Oğlum için endişeleniyorum.|*Wir machen uns* Sorgen um *die Zukunft*.|Gelecek için endişeleniyoruz.
Ich vermisse *meine Heimat*.|Memleketimi özlüyorum.|Ich vermisse *dich*.|Seni özlüyorum.
Ich habe Angst vor *Hunden*.|Köpeklerden korkuyorum.|*Mein Kind hat* Angst vor *dem Arzt*.|Çocuğum doktordan korkuyor.
Ich ärgere mich über *den Fehler*.|Hataya sinirleniyorum.|Ich ärgere mich über *mich selbst*.|Kendime kızıyorum.
Ich bin stolz auf *dich*.|Seninle gurur duyuyorum.|Ich bin stolz auf *meine Arbeit*.|İşimle gurur duyuyorum.
Das macht mich *traurig*.|Bu beni üzüyor.|*Musik* macht mich glücklich.|Müzik beni mutlu ediyor.
Ich bin *überrascht*.|Şaşırdım.|Ich bin *total müde*.|Çok yorgunum.
Ich fühle mich *in Deutschland* wohl.|Almanya'da kendimi rahat hissediyorum.|Ich fühle mich *heute nicht* wohl.|Bugün kendimi iyi hissetmiyorum.
Ich fühle mich manchmal *gestresst*.|Bazen kendimi stresli hissediyorum.|Ich fühle mich *oft müde*.|Sık sık kendimi yorgun hissediyorum.
Mach dir keine *Gedanken*!|Kafana takma!|*Machen Sie sich* keine Sorgen!|Merak etmeyin!
Das ist ja *schrecklich*!|Bu korkunç!|Das ist ja *eine Überraschung*!|Bu ne sürpriz!
Schade, dass *es regnet*.|Yağmur yağması çok yazık.|Schade, dass *der Urlaub vorbei ist*.|Tatilin bitmesi çok yazık.
Ich verstehe, *was du meinst*.|Ne demek istediğini anlıyorum.|Ich verstehe *nicht*, *warum er so wütend ist*.|Neden bu kadar kızgın olduğunu anlamıyorum.
Wir haben uns *im Deutschkurs* kennengelernt.|Almanca kursunda tanıştık.|Wir haben uns *auf einer Hochzeit* kennengelernt.|Bir düğünde tanıştık.
Wir verstehen uns *nicht so* gut.|Birbirimizle pek iyi anlaşamıyoruz.|*Meine Kinder* verstehen *sich* sehr gut.|Çocuklarım birbirleriyle çok iyi anlaşıyor.
Ich habe mich in *die Stadt* verliebt.|Şehre âşık oldum.|*Er hat sich* in *seine Kollegin* verliebt.|O, iş arkadaşına âşık oldu.
Es tut mir leid, dass ich *dich nicht angerufen habe*.|Seni aramadığım için özür dilerim.|Es tut mir leid, dass *Sie warten mussten*.|Beklemek zorunda kaldığınız için özür dilerim.
Ich bin *Ihnen* sehr dankbar.|Size çok minnettarım.|Ich bin dir *für deine Hilfe* dankbar.|Yardımın için sana minnettarım.
=olay
Gestern gab es *ein Gewitter*.|Dün bir fırtına oldu.|*Früher* gab es *hier einen Bäcker*.|Eskiden burada bir fırın vardı.
Die *Brücke* wurde gesperrt.|Köprü kapatıldı.|Die Straße wurde *repariert*.|Yol tamir edildi.
Zum Glück wurde *nichts gestohlen*.|Neyse ki hiçbir şey çalınmadı.|Zum Glück *habe ich den Zug noch erreicht*.|Neyse ki trene yetiştim.
Die *Feuerwehr* kam sofort.|İtfaiye hemen geldi.|*Der Arzt* kam *nach zehn Minuten*.|Doktor on dakika sonra geldi.
Es *schneite* den ganzen Tag.|Bütün gün kar yağdı.|Es regnete *die ganze Nacht*.|Bütün gece yağmur yağdı.
Als ich ankam, war *der Laden schon zu*.|Vardığımda dükkân çoktan kapanmıştı.|Als ich *aufwachte*, war *es schon hell*.|Uyandığımda hava çoktan aydınlanmıştı.
Nachdem ich *die Arbeit beendet hatte*, ging ich *nach Hause*.|İşi bitirdikten sonra eve gittim.|Nachdem *er angekommen war*, *rief er mich an*.|Vardıktan sonra beni aradı.
Das Haus wurde *renoviert*.|Ev yenilendi.|*Die Schule* wurde *1990* gebaut.|Okul 1990'da inşa edildi.
Hier wird *Deutsch gesprochen*.|Burada Almanca konuşulur.|*In der Küche* wird *gekocht*.|Mutfakta yemek pişirilir.
Die *Pakete* werden morgen *geliefert*.|Paketler yarın teslim edilecek.|*Das Formular* wird *online ausgefüllt*.|Form internetten doldurulur.
Ich hatte *meinen Schlüssel* zu Hause vergessen.|Anahtarımı evde unutmuştum.|*Wir hatten* *das Ticket schon gekauft*.|Bileti çoktan almıştık.
Plötzlich *ging das Licht aus*.|Birden ışık söndü.|Plötzlich *stand ein Mann vor der Tür*.|Birden kapıda bir adam belirdi.
*Sie* sagte, dass *sie krank wäre*.|Hasta olduğunu söyledi.|Er sagte, dass er *morgen kommen würde*.|Yarın geleceğini söyledi.
Laut *Zeitung* soll *das Benzin teurer werden*.|Gazeteye göre benzine zam gelecekmiş.|*Er* soll *sehr reich sein*.|Onun çok zengin olduğu söyleniyor.
Viele Menschen haben *für den Klimaschutz* demonstriert.|Birçok insan iklim koruması için gösteri yaptı.|*Tausende* haben *auf der Straße gefeiert*.|Binlerce kişi sokakta kutlama yaptı.
Die *Mieten* sind stark gestiegen.|Kiralar çok arttı.|Die Preise sind *wieder gesunken*.|Fiyatlar yine düştü.
Während *des Films* schlief ich ein.|Film sırasında uyuyakaldım.|Während *der Pause* *trank ich einen Kaffee*.|Mola sırasında bir kahve içtim.
Ich habe gesehen, wie *das Auto gebremst hat*.|Arabanın fren yaptığını gördüm.|Ich habe *gehört*, wie *jemand geschrien hat*.|Birinin bağırdığını duydum.
Der *Zug* hatte *eine Stunde* Verspätung.|Trenin bir saat rötarı vardı.|*Das Flugzeug* hatte *keine* Verspätung.|Uçağın rötarı yoktu.
Am Ende *hat alles geklappt*.|Sonunda her şey yolunda gitti.|Am Ende *waren alle zufrieden*.|Sonunda herkes memnundu.
=hedef
Mein Ziel ist es, *eine Arbeit zu finden*.|Hedefim bir iş bulmak.|Mein Ziel ist es, *fließend Deutsch zu sprechen*.|Hedefim akıcı Almanca konuşmak.
In *zwei* Jahren möchte ich *Meister sein*.|İki yıl içinde usta olmak istiyorum.|In fünf Jahren möchte ich *ein Haus kaufen*.|Beş yıl içinde bir ev almak istiyorum.
Ich träume davon, *die Welt zu sehen*.|Dünyayı görmenin hayalini kuruyorum.|*Meine Tochter* träumt davon, *Ärztin zu werden*.|Kızım doktor olmanın hayalini kuruyor.
Dafür muss ich *mehr Geld sparen*.|Bunun için daha çok para biriktirmem gerekiyor.|Dafür *brauche ich deine Hilfe*.|Bunun için yardımına ihtiyacım var.
Ich will meinen Kindern *helfen*.|Çocuklarıma yardım etmek istiyorum.|Ich will *meiner Familie* eine gute Zukunft bieten.|Aileme iyi bir gelecek sunmak istiyorum.
Ich interessiere mich für *Technik*.|Teknikle ilgileniyorum.|*Interessierst du dich* für *Fußball*?|Futbolla ilgileniyor musun?
Es lohnt sich, *Deutsch zu lernen*.|Almanca öğrenmeye değer.|Es lohnt sich *nicht*, *so lange zu warten*.|Bu kadar uzun beklemeye değmez.
Ich habe mir vorgenommen, *mehr Sport zu machen*.|Daha çok spor yapmaya karar verdim.|Ich habe mir vorgenommen, *weniger Zucker zu essen*.|Daha az şeker yemeye karar verdim.
Wenn ich *mehr verdiene*, *kaufe ich ein Auto*.|Daha çok kazanırsam bir araba alırım.|Wenn *es morgen regnet*, *bleiben wir zu Hause*.|Yarın yağmur yağarsa evde kalırız.
Hätte ich *das gewusst*, wäre ich *nicht gekommen*.|Bunu bilseydim gelmezdim.|Hätte ich *mehr gelernt*, *hätte ich die Prüfung bestanden*.|Daha çok çalışsaydım sınavı geçerdim.
Ich bin überzeugt, dass *das richtig ist*.|Bunun doğru olduğuna inanıyorum.|Ich bin *sicher*, dass *du es schaffst*.|Başaracağından eminim.
Man sollte *mehr Wasser trinken*.|İnsan daha çok su içmeli.|Man sollte *nicht so viel arbeiten*.|İnsan bu kadar çok çalışmamalı.
Das Wichtigste ist, dass *man gesund ist*.|En önemlisi sağlıklı olmak.|Das *Schönste* ist, dass *wir zusammen sind*.|En güzeli birlikte olmamız.
Ich möchte meine *Entscheidung* begründen.|Kararımı gerekçelendirmek istiyorum.|*Können Sie* Ihre Meinung begründen?|Fikrinizi gerekçelendirebilir misiniz?
Zum Beispiel *spreche ich jeden Tag mit Nachbarn*.|Örneğin her gün komşularla konuşuyorum.|Zum Beispiel *lese ich deutsche Zeitungen*.|Örneğin Almanca gazeteler okuyorum.
Ich bin mir nicht sicher, ob *ich Zeit habe*.|Vaktim olup olmadığından emin değilim.|Ich bin mir *sicher, dass* das die richtige Entscheidung ist.|Bunun doğru karar olduğundan eminim.
Sowohl *meine Frau* als auch *ich* arbeiten.|Hem eşim hem de ben çalışıyoruz.|Sowohl *im Sommer* als auch *im Winter* ist es schön.|Hem yazın hem kışın güzel.
Entweder *wir fahren mit dem Bus* oder *wir gehen zu Fuß*.|Ya otobüsle gideriz ya da yürürüz.|Entweder *heute* oder *morgen*.|Ya bugün ya yarın.
Ich habe schon viel erreicht, aber *der Weg ist noch lang*.|Çok şey başardım ama yol daha uzun.|*Wir haben* schon viel *geschafft*.|Şimdiden çok şey başardık.
Schritt für Schritt *lerne ich die Sprache*.|Adım adım dili öğreniyorum.|*Tag für Tag* komme ich meinem Ziel näher.|Gün geçtikçe hedefime yaklaşıyorum.
`;
