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
`;
