// A2-01 … A2-05
L({ id: "A2-01", cv: 3, related: ["A1-28", "A2-02", "A2-05"], src: "Partizip II",
  sub: ["düzenli: ge-…-t", "güçlü: ge-…-en (kök değişimi)", "karma: ge-…-t + kök değişimi", "ayrılabilen: ein-ge-kauft", "ge- yok: be-/ver-/er-… ve -ieren"],
  goals: ["Düzenli, güçlü ve karma fiillerin Partizip II'sini kurar.", "Ayrılabilen fiillerde -ge-'yi ön ek ile kök arasına koyar (eingekauft, angerufen).", "Ayrılmayan ön ekli ve -ieren ile biten fiillerde ge- kullanmaz (bezahlt, verstanden, telefoniert)."],
  rules: [
    ["Düzenli ve güçlü", "Düzenli fiil: ge + kök + t (machen → gemacht, arbeiten → gearbeitet). Güçlü fiil: ge + (çoğu zaman değişmiş) kök + en (schreiben → geschrieben, trinken → getrunken, gehen → gegangen).", "ge-…-t · ge-…-en", "Güçlü fiillerin Partizip'i ezberlenir; sözlükte üçüncü biçim olarak verilir."],
    ["Karma fiiller", "Birkaç sık fiil kökünü değiştirir ama -t alır: bringen → gebracht, denken → gedacht, kennen → gekannt, wissen → gewusst.", "ge-(değişik kök)-t", null],
    ["Ön ekler ve -ieren", "Ayrılabilen fiilde, temel fiil normalde ge- alıyorsa ge ön ekle kök arasına girer: einkaufen → eingekauft, anrufen → angerufen. Temel fiil ge- almıyorsa araya da girmez: vorbereiten → vorbereitet, einstudieren → einstudiert. Ayrılmayan ön ekler (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) ve -ieren fiilleri ge- almaz: bezahlt, vergessen, telefoniert, studiert.", "ein-ge-kauft · bezahlt · studiert", "Vurgu kuralı: ilk hece vurgusuzsa (beZAHlen, teleFOnieren) ge- yok."]
  ],
  tables: [["Partizip II türleri", ["Tür", "Mastar", "Partizip II"], [["düzenli", "kaufen", "gekauft"], ["düzenli (-t kök)", "warten", "gewartet"], ["güçlü", "sehen", "gesehen"], ["güçlü (kök değişir)", "finden", "gefunden"], ["karma", "bringen", "gebracht"], ["ayrılabilen", "aufstehen", "aufgestanden"], ["ayrılabilen", "einkaufen", "eingekauft"], ["ayrılmayan", "bezahlen", "bezahlt"], ["ayrılmayan", "verstehen", "verstanden"], ["-ieren", "reparieren", "repariert"]]]],
  ex: [
    ["Ich habe eingekauft.", "Alışveriş yaptım.", "ein-ge-kauft."],
    ["Hast du schon bezahlt?", "Ödedin mi?", "be- ön eki: ge- yok."],
    ["Ich habe die Frage nicht verstanden.", "Soruyu anlamadım.", "verstehen → verstanden."],
    ["Er hat seine Mutter angerufen.", "Annesini aradı.", "an-ge-rufen."],
    ["Wir haben lange telefoniert.", "Uzun süre telefonda konuştuk.", "-ieren: telefoniert."],
    ["Sie hat mir Blumen gebracht.", "Bana çiçek getirdi.", "Karma: gebracht."],
    ["Ich habe den Schlüssel gefunden.", "Anahtarı buldum.", "finden → gefunden."],
    ["Das habe ich nicht gewusst.", "Bunu bilmiyordum.", "wissen → gewusst."],
    ["Der Mechaniker hat das Auto repariert.", "Tamirci arabayı tamir etti.", "repariert."],
    ["Wir haben auf dich gewartet.", "Seni bekledik.", "warten → gewartet (-e- eklenir)."],
    ["Hast du die E-Mail geschrieben?", "E-postayı yazdın mı?", "schreiben → geschrieben."]
  ],
  cmp: [
    ["Ayrılabilen / ayrılmayan", [["Ich habe die Tür aufgemacht.", "Kapıyı açtım."], ["Ich habe das Geld bekommen.", "Parayı aldım."]], "auf- ayrılır: auf-ge-macht. be- ayrılmaz: bekommen (ge- yok)."],
    ["Düzenli / karma", [["Ich habe an dich gedacht.", "Seni düşündüm."], ["Ich habe ein Geschenk gekauft.", "Bir hediye aldım."]], "denken karma (gedacht); kaufen düzenli (gekauft)."]
  ],
  err: [
    ["Ich habe gebezahlt.", "Ich habe bezahlt.", "be- ön ekli fiilde ge- yok."],
    ["Ich habe geeinkauft.", "Ich habe eingekauft.", "ge- ön ekle kök arasına girer."],
    ["Wir haben getelefoniert.", "Wir haben telefoniert.", "-ieren fiillerinde ge- yok."],
    ["Ich habe das nicht gewisst.", "Ich habe das nicht gewusst.", "wissen karma: gewusst."]
  ],
  mem: [["rule", "Vurgu başta değilse ge- de yok: beZAHlen → bezahlt, teleFOnieren → telefoniert."], ["image", "Ayrılabilen fiilde ge- bir sandviçin peyniridir: ein-ge-kauft, an-ge-rufen. Ama temel fiil zaten ge- almıyorsa araya da girmez: vorbereiten → vorbereitet (be-reiten), einstudieren → einstudiert (-ieren)."]],
  q: [
    gap("Ich habe gestern ___. (einkaufen)", "Partizip II", ["eingekauft"], "ein-ge-kauft.", { geeinkauft: "ge- ön ekle kök arasına girer: eingekauft." }),
    gap("Hast du schon ___? (bezahlen)", "Partizip II", ["bezahlt"], "be-: ge- yok.", { gebezahlt: "be- ön ekli fiiller ge- almaz: bezahlt." }),
    gap("Wir haben lange ___. (telefonieren)", "Partizip II", ["telefoniert"], "-ieren: ge- yok.", { getelefoniert: "-ieren fiillerinde ge- yok." }),
    gap("Sie hat mir Blumen ___. (bringen)", "Partizip II", ["gebracht"], "Karma: gebracht.", { gebringt: "bringen karma: gebracht." }),
    gap("Ich habe den Schlüssel ___. (finden)", "Partizip II", ["gefunden"], "finden → gefunden."),
    mc("'verstehen' Partizip II?", ["verstanden", "geverstanden", "verstehet"], 0, "ver-: ge- yok; güçlü: verstanden."),
    mc("'anrufen' Partizip II?", ["angerufen", "geanrufen", "angeruft"], 0, "an-ge-rufen; güçlü -en."),
    mc("Hangisi ge- ALMAZ?", ["studieren", "spielen", "spülen"], 0, "-ieren: studiert."),
    fix("Ich habe das nicht gewisst.", ["Ich habe das nicht gewusst."], "gewusst."),
    fix("Wir haben auf dich gewartt.", ["Wir haben auf dich gewartet."], "-t kökü: gewartet."),
    tr("Perfekt'e çevir.", "Er ruft seine Mutter an.", ["Er hat seine Mutter angerufen."], "an-ge-rufen."),
    tr("Perfekt'e çevir.", "Der Mechaniker repariert das Auto.", ["Der Mechaniker hat das Auto repariert."], "repariert."),
    tl("Bunu bilmiyordum.", ["Das habe ich nicht gewusst.", "Ich habe das nicht gewusst.", "Das wusste ich nicht.", "Ich wusste das nicht."], "gewusst.")
  ],
  prod: [
    ["writing", "Taşınma gününü anlat: en az altı farklı Partizip (eingepackt, getragen, bezahlt, aufgebaut, telefoniert …).", "Am Samstag sind wir umgezogen. Wir haben alles eingepackt und die Kisten getragen. Mein Bruder hat die Möbel aufgebaut. Ich habe den Umzugswagen bezahlt und mit dem Vermieter telefoniert.", "Cumartesi taşındık. Her şeyi paketledik ve kutuları taşıdık. Kardeşim mobilyaları kurdu. Ben nakliye aracını ödedim ve ev sahibiyle telefonda konuştum.", ["Altı Partizip doğru", "En az bir ayrılabilen ve bir ayrılmayan fiil", "haben / sein seçimi"]],
    ["speaking", "İşten sonra eşine bugün yaptığın üç şeyi ve yapmadığın bir şeyi anlat.", "Ich habe eingekauft und die Rechnung bezahlt. Ich habe auch den Arzt angerufen. Aber ich habe das Paket nicht abgeholt.", "Alışveriş yaptım ve faturayı ödedim. Doktoru da aradım. Ama paketi almadım.", ["Ayrılabilen / ayrılmayan Partizip", "Partizip sonda", "Akıcı anlatım"]]
  ],
  rev: [["recall", "Alışveriş yaptım.", "Ich habe eingekauft."], ["recognition", "Soruyu anlamadım.", "Ich habe die Frage nicht verstanden."], ["production", "Uzun süre telefonda konuştuk.", "Wir haben lange telefoniert."], ["contrast", "Kapıyı açtım. / Parayı aldım.", "Ich habe die Tür aufgemacht. / Ich habe das Geld bekommen."]]
});

L({ id: "A2-02", cv: 4, related: ["A2-01", "A1-28"], src: "Perfekt: Hilfsverbselektion",
  sub: ["haben: geçişli fiiller ve çoğu fiil", "sein: yer değiştirme", "sein: durum değişimi", "sein, bleiben, werden, passieren", "aynı fiil iki yardımcıyla (fahren)"],
  goals: ["Geçişsiz yer değiştirme ve durum değişimi bildiren fiillerin çoğunda sein seçer.", "sein, bleiben, werden, passieren, begegnen'in sein aldığını bilir.", "fahren gibi fiillerde nesne varsa haben seçer (Ich habe das Auto gefahren)."],
  rules: [
    ["Çoğu fiil haben", "Akkusativ nesne alan fiillerin neredeyse hepsi, Akkusativ dönüşlü fiiller (sich freuen) ve çoğu diğer fiil haben ile kurulur.", "haben + Partizip II", "Akkusativ dönüşlü fiillerde haben: Ich habe mich gefreut. begegnen ise uns ile de sein alır: Wir sind uns begegnet (karşılaştık)."],
    ["sein: hareket ve değişim", "A'dan B'ye yer değiştirme (gehen, fahren, fliegen, kommen, laufen) ve durum değişimi (aufstehen, einschlafen, aufwachen, sterben, wachsen) bildiren geçişsiz fiiller çoğunlukla sein alır. Her hareket ya da değişim sein almaz: Wir haben zwei Stunden getanzt (yalnız etkinlik); Er hat sich verändert (dönüşlü: haben).", "sein + Partizip II", "Varış noktası söylenmese de yer değiştirme sein alır: Ich bin durch den Park gelaufen."],
    ["Özel durumlar", "sein, bleiben, werden, passieren, gelingen, begegnen de sein alır. fahren, fliegen gibi fiiller Akkusativ nesneyle haben alır.", "Ich bin gefahren. · Ich habe das Auto gefahren.", "Güneyde sitzen, stehen, liegen sein ile de kullanılır: Ich bin gesessen (bölgesel)."]
  ],
  tables: [["sein alan sık fiiller", ["Grup", "Mastar", "Perfekt"], [["hareket", "gehen", "ist gegangen"], ["hareket", "fliegen", "ist geflogen"], ["hareket", "umziehen", "ist umgezogen"], ["değişim", "aufstehen", "ist aufgestanden"], ["değişim", "einschlafen", "ist eingeschlafen"], ["değişim", "werden", "ist geworden"], ["özel", "sein", "ist gewesen"], ["özel", "bleiben", "ist geblieben"], ["özel", "passieren", "ist passiert"]]]],
  ex: [
    ["Wir sind angekommen.", "Vardık.", "ankommen: hareket → sein."],
    ["Ich bin um sechs aufgestanden.", "Altıda kalktım.", "Durum değişimi."],
    ["Das Kind ist sofort eingeschlafen.", "Çocuk hemen uyudu.", "einschlafen: değişim."],
    ["Was ist passiert?", "Ne oldu?", "passieren: sein."],
    ["Er ist Vater geworden.", "Baba oldu.", "werden: sein."],
    ["Wir sind zwei Wochen in Izmir geblieben.", "İki hafta İzmir'de kaldık.", "bleiben: sein."],
    ["Ich habe den ganzen Tag gearbeitet.", "Bütün gün çalıştım.", "arbeiten: haben."],
    ["Sie ist nach Hamburg gefahren.", "Hamburg'a gitti.", "fahren (nesnesiz): sein."],
    ["Er hat das Auto in die Garage gefahren.", "Arabayı garaja sürdü.", "fahren + Akk.: haben."],
    ["Wir haben uns sehr gefreut.", "Çok sevindik.", "Dönüşlü: haben."],
    ["Bist du schon mal in Berlin gewesen?", "Hiç Berlin'de bulundun mu?", "sein → ist gewesen."]
  ],
  cmp: [
    ["fahren: sein / haben", [["Ich bin nach Köln gefahren.", "Köln'e gittim."], ["Ich habe den Bus gefahren.", "Otobüsü sürdüm."]], "Nesne (den Bus) varsa haben."],
    ["Hareket / hareketsiz", [["Ich bin in die Stadt gegangen.", "Şehre gittim."], ["Ich habe in der Stadt gearbeitet.", "Şehirde çalıştım."]], "Yer değiştirme sein; yalnız etkinlik haben."]
  ],
  err: [
    ["Ich habe nach Hause gegangen.", "Ich bin nach Hause gegangen.", "Hareket: sein."],
    ["Was hat passiert?", "Was ist passiert?", "passieren: sein."],
    ["Ich bin mich gefreut.", "Ich habe mich gefreut.", "Dönüşlü: haben."],
    ["Wir haben in Izmir geblieben.", "Wir sind in Izmir geblieben.", "bleiben: sein."]
  ],
  mem: [["rule", "Nereden nereye? Hangi durumdan hangisine? → çoğunlukla sein. Ayrıca: sein, bleiben, werden, passieren."], ["image", "sein bir yolculuk biletidir: gitmek, gelmek, uyanmak, uykuya dalmak, olmak. (uyumak = schlafen ise haben alır.)"]],
  q: [
    gap("Wir ___ gestern spät angekommen.", "haben / sein", ["sind"], "ankommen: sein.", { haben: "ankommen yer değiştirme: sind." }),
    gap("Was ___ passiert?", "haben / sein", ["ist"], "passieren: sein.", { hat: "passieren sein ile kullanılır." }),
    gap("Wir ___ uns sehr gefreut.", "haben / sein", ["haben"], "Dönüşlü: haben.", { sind: "Dönüşlü fiiller haben alır." }),
    gap("Er ___ das Auto in die Garage gefahren.", "haben / sein", ["hat"], "fahren + Akk.: haben.", { ist: "Nesne var (das Auto): hat." }),
    gap("Das Kind ___ sofort eingeschlafen.", "haben / sein", ["ist"], "Durum değişimi."),
    mc("Doğru olan hangisi?", ["Wir sind zwei Wochen geblieben.", "Wir haben zwei Wochen geblieben.", "Wir sind zwei Wochen gebleibt."], 0, "bleiben: sein, geblieben."),
    mc("Hangisi sein ile kurulur?", ["aufwachen", "frühstücken", "duschen"], 0, "aufwachen: durum değişimi."),
    ord("Sıraya koy: Baba oldu.", ["er", "ist", "Vater", "geworden"], ["Er ist Vater geworden."], "werden: sein."),
    fix("Ich habe nach Hause gegangen.", ["Ich bin nach Hause gegangen."], "sein."),
    fix("Was hat passiert?", ["Was ist passiert?"], "ist passiert."),
    tr("Perfekt'e çevir.", "Sie fliegt in die Türkei.", ["Sie ist in die Türkei geflogen."], "fliegen: sein."),
    tr("Perfekt'e çevir.", "Ich stehe um sechs auf.", ["Ich bin um sechs aufgestanden."], "aufstehen: sein."),
    tl("Hiç Berlin'de bulundun mu?", ["Bist du schon mal in Berlin gewesen?", "Warst du schon mal in Berlin?", "Bist du schon einmal in Berlin gewesen?", "Warst du schon einmal in Berlin?"], "sein → ist gewesen.")
  ],
  prod: [
    ["writing", "Son tatilini anlat: en az üç sein ve üç haben fiili.", "Im Sommer sind wir in die Türkei geflogen. Wir sind drei Wochen bei meinen Eltern geblieben. Wir haben viel gegessen und oft im Meer gebadet. Einmal sind wir nach Ephesus gefahren und haben die Ruinen besichtigt.", "Yazın Türkiye'ye uçtuk. Üç hafta annemlerde kaldık. Çok yedik ve sık sık denize girdik. Bir kez Efes'e gittik ve kalıntıları gezdik.", ["sein / haben seçimi doğru", "Partizip sonda", "En az altı fiil"]],
    ["speaking", "Bir kaza ya da sorunu anlat: Was ist passiert? sorusuna cevap ver.", "Ich bin mit dem Fahrrad zur Arbeit gefahren. Plötzlich ist ein Hund auf die Straße gelaufen. Ich bin gefallen, aber zum Glück ist nichts passiert.", "İşe bisikletle gidiyordum. Birden yola bir köpek fırladı. Düştüm ama neyse ki bir şey olmadı.", ["sein ile hareket ve olay", "Partizip doğru", "Anlaşılır hikâye"]]
  ],
  rev: [["recall", "Vardık.", "Wir sind angekommen."], ["recognition", "Ne oldu?", "Was ist passiert?"], ["production", "İki hafta İzmir'de kaldık.", "Wir sind zwei Wochen in Izmir geblieben."], ["contrast", "Köln'e gittim. / Otobüsü sürdüm.", "Ich bin nach Köln gefahren. / Ich habe den Bus gefahren."]]
});

L({ id: "A2-03", cv: 4, related: ["A1-02", "A2-04"], src: "Präteritum: sein und haben",
  sub: ["war, warst, war, waren, wart, waren", "hatte, hattest, hatte …", "ich = er (eksiz)", "konuşmada da Präteritum"],
  goals: ["sein ve haben'in Präteritum biçimlerini bütün kişilerde kullanır.", "ich ve er/sie/es biçimlerinin aynı olduğunu bilir (ich war, er war).", "Konuşmada sein ve haben için çoğu zaman Präteritum'u tercih eder (Ich war krank yerine Ich bin krank gewesen nadir)."],
  rules: [
    ["war", "sein: ich war, du warst, er/sie/es war, wir waren, ihr wart, sie/Sie waren.", "war-", "ich ve er biçimi aynı, ek yok."],
    ["hatte", "haben: ich hatte, du hattest, er/sie/es hatte, wir hatten, ihr hattet, sie/Sie hatten.", "hatte-", null],
    ["Kullanım", "Konuşma dilinde çoğu fiil Perfekt ile anlatılır; sein, haben ve modal fiiller ise genellikle Präteritum ile: Ich war gestern beim Arzt. Ich hatte keine Zeit.", "war / hatte (konuşmada da)", "Ich bin gewesen / ich habe gehabt da doğrudur ama daha az kullanılır."]
  ],
  tables: [["Präteritum", ["", "sein", "haben"], [["ich", "war", "hatte"], ["du", "warst", "hattest"], ["er / sie / es", "war", "hatte"], ["wir", "waren", "hatten"], ["ihr", "wart", "hattet"], ["sie / Sie", "waren", "hatten"]]]],
  ex: [
    ["Ich hatte gestern frei.", "Dün izinliydim.", "hatte."],
    ["Wo warst du?", "Neredeydin?", "du warst."],
    ["Wir waren im Urlaub.", "Tatildeydik.", "wir waren."],
    ["Er hatte Fieber.", "Ateşi vardı.", "er hatte."],
    ["Das Wetter war schön.", "Hava güzeldi.", "war."],
    ["Hattet ihr Spaß?", "Eğlendiniz mi?", "ihr hattet."],
    ["Früher hatte ich keinen Führerschein.", "Eskiden ehliyetim yoktu.", "hatte keinen."],
    ["Wart ihr schon mal in Wien?", "Hiç Viyana'da bulundunuz mu?", "ihr wart."],
    ["Der Film war langweilig.", "Film sıkıcıydı.", "war."],
    ["Sie hatten wenig Geld, aber sie waren glücklich.", "Az paraları vardı ama mutluydular.", "hatten / waren."]
  ],
  cmp: [
    ["Präsens / Präteritum", [["Ich bin müde.", "Yorgunum."], ["Ich war müde.", "Yorgundum."]], "bin → war; habe → hatte."],
    ["Perfekt / Präteritum", [["Ich bin krank gewesen.", "Hastaydım."], ["Ich war krank.", "Hastaydım."]], "İkisi de doğru; sein için Präteritum çok daha yaygın."]
  ],
  err: [
    ["Ich warte gestern krank.", "Ich war gestern krank.", "sein Präteritum: war (warten başka fiil)."],
    ["Er hattet Fieber.", "Er hatte Fieber.", "er hatte."],
    ["Wir war im Urlaub.", "Wir waren im Urlaub.", "wir waren."],
    ["Du warest müde.", "Du warst müde.", "du warst."]
  ],
  mem: [["rule", "ich ve er hep aynı: ich war – er war, ich hatte – er hatte."], ["image", "'war' bir geçmiş fotoğrafı: Ich war jung."]],
  q: [
    gap("Ich ___ gestern frei. (haben)", "Präteritum", ["hatte"], "ich hatte."),
    gap("Wo ___ du gestern? (sein)", "Präteritum", ["warst"], "du warst.", { war: "du biçimi: warst." }),
    gap("Wir ___ im Urlaub. (sein)", "Präteritum", ["waren"], "wir waren.", { war: "wir biçimi: waren." }),
    gap("Er ___ Fieber. (haben)", "Präteritum", ["hatte"], "er hatte.", { hattet: "er biçimi: hatte." }),
    gap("___ ihr Spaß? (haben)", "Präteritum", ["Hattet"], "ihr hattet."),
    mc("'Hiç Viyana'da bulundunuz mu?' (ihr)", ["Wart ihr schon mal in Wien?", "Wartet ihr schon mal in Wien?", "Waren ihr schon mal in Wien?"], 0, "ihr wart.", { 1: "Bu warten (beklemek) fiilidir.", 2: "ihr ile wart." }),
    mc("Konuşmada en yaygın olan hangisi?", ["Ich war gestern beim Arzt.", "Ich bin gestern beim Arzt gewesen.", "İkisi de yanlış"], 0, "İkisi de doğru ama sein için Präteritum daha yaygın.", { 1: "Bu da doğru; genel olarak daha az kullanılır, ama bazı bölgelerde (özellikle güneyde) konuşmada sık duyulur." }),
    ord("Sıraya koy: Eskiden ehliyetim yoktu.", ["früher", "hatte", "ich", "keinen", "Führerschein"], ["Früher hatte ich keinen Führerschein.", "Ich hatte früher keinen Führerschein."], "hatte + keinen."),
    fix("Wir war im Urlaub.", ["Wir waren im Urlaub."], "waren."),
    fix("Er hattet Fieber.", ["Er hatte Fieber."], "hatte."),
    tr("Präteritum'a çevir.", "Das Wetter ist schön.", ["Das Wetter war schön."], "war."),
    tr("Präteritum'a çevir.", "Wir haben keine Zeit.", ["Wir hatten keine Zeit."], "hatten."),
    tl("Az paraları vardı ama mutluydular.", ["Sie hatten wenig Geld, aber sie waren glücklich.", "Sie hatten wenig Geld, waren aber glücklich.", "Sie hatten wenig Geld, aber waren glücklich."], "hatten / waren.")
  ],
  prod: [
    ["writing", "Çocukluğunu anlat: en az dört war / hatte cümlesi.", "Als Kind war ich oft draußen. Wir hatten einen großen Garten. Mein Vater hatte einen kleinen Laden. Die Schule war nicht weit, und ich hatte viele Freunde.", "Çocukken sık sık dışarıdaydım. Büyük bir bahçemiz vardı. Babamın küçük bir dükkânı vardı. Okul uzak değildi ve çok arkadaşım vardı.", ["war / hatte doğru çekim", "Dört cümle", "Fiil ikinci"]],
    ["speaking", "Hafta sonunu anlat: neredeydin, nasıldı, vaktin var mıydı?", "Am Wochenende war ich bei meiner Schwester. Es war sehr schön. Leider hatte ich nur wenig Zeit, denn am Sonntag hatte ich Dienst.", "Hafta sonu kız kardeşimdeydim. Çok güzeldi. Maalesef az vaktim vardı çünkü pazar nöbetim vardı.", ["war / hatte", "denn + V2", "Akıcı anlatım"]]
  ],
  rev: [["recall", "Dün izinliydim.", "Ich hatte gestern frei."], ["recognition", "Neredeydin?", "Wo warst du?"], ["production", "Tatildeydik.", "Wir waren im Urlaub."], ["contrast", "Yorgunum. / Yorgundum.", "Ich bin müde. / Ich war müde."]]
});

L({ id: "A2-04", cv: 4, related: ["A1-19", "A2-03"], src: "Präteritum der Modalverben",
  sub: ["musste, konnte, durfte, wollte, sollte, mochte", "Umlaut düşer", "ich = er", "konuşmada Präteritum"],
  goals: ["Modal fiillerin Präteritum biçimlerini kullanır; Umlaut'un düştüğünü bilir (können → konnte).", "Modal + mastar yapısını geçmişte kurar (Ich musste länger arbeiten).", "Konuşmada modallar için Präteritum'u tercih eder."],
  rules: [
    ["Biçim", "Kök + -te + kişi eki; Umlaut düşer: können → konnte, müssen → musste, dürfen → durfte, mögen → mochte (g → ch). wollen → wollte, sollen → sollte.", "konn-te · muss-te · durf-te", "ich ve er biçimi aynı: ich musste, er musste."],
    ["Cümle", "Çekimli modal ikinci öğede, mastar sonda kalır.", "Ich musste gestern länger arbeiten.", null],
    ["Kullanım", "Konuşmada da modal fiillerin geçmişi genellikle Präteritum ile anlatılır. Perfekt biçimi (habe arbeiten müssen) daha nadir ve B2'de işlenir.", "Ich konnte nicht kommen.", "möchte- bugün kibar istek bildiren ayrı bir çekimli biçim gibi kullanılır (tarihsel olarak mögen'in Konjunktiv II'si). Ayrı bir geçmiş biçimi yoktur; geçmişteki istek çoğu zaman wollte ile anlatılır: Ich wollte dich anrufen. mögen'in kendi geçmişi mochte'dir: Ich mochte das Lied."]
  ],
  tables: [["Präteritum", ["", "können", "müssen", "dürfen", "wollen", "sollen"], [["ich", "konnte", "musste", "durfte", "wollte", "sollte"], ["du", "konntest", "musstest", "durftest", "wolltest", "solltest"], ["er / sie / es", "konnte", "musste", "durfte", "wollte", "sollte"], ["wir", "konnten", "mussten", "durften", "wollten", "sollten"], ["ihr", "konntet", "musstet", "durftet", "wolltet", "solltet"], ["sie / Sie", "konnten", "mussten", "durften", "wollten", "sollten"]]]],
  ex: [
    ["Ich musste länger arbeiten.", "Daha uzun çalışmak zorunda kaldım.", "musste + mastar."],
    ["Er konnte nicht kommen.", "Gelemedi.", "konnte."],
    ["Als Kind durfte ich nicht allein rausgehen.", "Çocukken yalnız dışarı çıkmama izin yoktu.", "durfte."],
    ["Ich wollte dich anrufen.", "Seni aramak istedim.", "wollte (möchte-'nin geçmişi yerine)."],
    ["Du solltest doch Brot kaufen!", "Hani ekmek alacaktın!", "sollte: verilen görev."],
    ["Früher mochte ich keinen Fisch.", "Eskiden balık sevmezdim.", "mochte."],
    ["Wir konnten den Weg nicht finden.", "Yolu bulamadık.", "konnten."],
    ["Musstest du lange warten?", "Uzun süre beklemek zorunda kaldın mı?", "musstest."],
    ["Sie wollte Ärztin werden.", "Doktor olmak istiyordu.", "wollte."],
    ["Wegen des Streiks konnten viele nicht zur Arbeit fahren.", "Grev yüzünden birçok kişi işe gidemedi.", "konnten."]
  ],
  cmp: [
    ["Präsens / Präteritum", [["Ich muss arbeiten.", "Çalışmak zorundayım."], ["Ich musste arbeiten.", "Çalışmak zorunda kaldım."]], "muss → musste; mastar yine sonda."],
    ["möchte / wollte", [["Ich möchte einen Kaffee.", "Bir kahve istiyorum."], ["Ich wollte einen Kaffee.", "Bir kahve istedim."]], "Geçmişteki istek çoğu zaman wollte ile söylenir; wollte möchte kadar kibar bir ton taşımaz, yalnız isteği aktarır."]
  ],
  err: [
    ["Ich könnte gestern nicht kommen.", "Ich konnte gestern nicht kommen.", "Präteritum: konnte (könnte Konjunktiv II'dir)."],
    ["Er musstet arbeiten.", "Er musste arbeiten.", "er musste."],
    ["Ich möchtete dich anrufen.", "Ich wollte dich anrufen.", "möchte- biçiminin ayrı geçmişi yok: wollte."],
    ["Wir mussten arbeiten gestern lange.", "Wir mussten gestern lange arbeiten.", "Nötr temel sırada zaman öğesi mastardan önce gelir; mastar sağ parantezde."]
  ],
  mem: [["rule", "Geçmişte Umlaut düşer: können → konnte. Umlaut'lu könnte, 'yapabilirdi' (Konjunktiv II) demektir."], ["image", "-te geçmişin damgası: muss-te, konn-te, woll-te."]],
  q: [
    gap("Ich ___ gestern länger arbeiten. (müssen)", "Präteritum", ["musste"], "musste."),
    gap("Er ___ nicht kommen. (können)", "Präteritum", ["konnte"], "konnte.", { "könnte": "Präteritum'da Umlaut yok: konnte." }),
    gap("Als Kind ___ ich nicht allein rausgehen. (dürfen)", "Präteritum", ["durfte"], "durfte.", { "dürfte": "Präteritum'da Umlaut yok: durfte." }),
    gap("Ich ___ dich anrufen, aber ich hatte keine Zeit. (istemek)", "Präteritum", ["wollte"], "wollte.", { "möchte": "Geçmiş: wollte." }),
    gap("___ du lange warten? (müssen)", "Präteritum", ["Musstest"], "du musstest."),
    mc("'Yolu bulamadık.' hangisi?", ["Wir konnten den Weg nicht finden.", "Wir könnten den Weg nicht finden.", "Wir konnten nicht finden den Weg."], 0, "konnten + mastar sonda.", { 1: "könnten Konjunktiv II'dir.", 2: "Mastar sona gider." }),
    mc("'Eskiden balık sevmezdim.' hangisi?", ["Früher mochte ich keinen Fisch.", "Früher möchte ich keinen Fisch.", "Früher mögte ich keinen Fisch."], 0, "mögen → mochte."),
    ord("Sıraya koy: Doktor olmak istiyordu.", ["sie", "wollte", "Ärztin", "werden"], ["Sie wollte Ärztin werden."], "wollte + mastar sonda."),
    fix("Ich könnte gestern nicht kommen.", ["Ich konnte gestern nicht kommen."], "konnte."),
    fix("Er musstet arbeiten.", ["Er musste arbeiten."], "musste."),
    tr("Präteritum'a çevir.", "Ich muss zum Arzt gehen.", ["Ich musste zum Arzt gehen."], "musste."),
    tr("Präteritum'a çevir.", "Wir dürfen hier nicht parken.", ["Wir durften hier nicht parken."], "durften."),
    tl("Hani ekmek alacaktın!", ["Du solltest doch Brot kaufen!"], "sollte: verilen görev.", null, "Almancaya çevir (sollen ile: bu iş sana verilmişti).")
  ],
  prod: [
    ["writing", "Zor bir günü anlat: neler yapmak zorunda kaldın, neleri yapamadın, ne yapmak istiyordun?", "Gestern war ein schwerer Tag. Ich musste früh aufstehen, weil ich einen Termin hatte. Ich konnte nicht frühstücken. Am Abend wollte ich ins Kino gehen, aber ich musste noch arbeiten.", "Dün zor bir gündü. Erken kalkmak zorunda kaldım çünkü randevum vardı. Kahvaltı yapamadım. Akşam sinemaya gitmek istiyordum ama hâlâ çalışmam gerekiyordu.", ["musste / konnte / wollte doğru", "Mastar sonda", "Dört cümle"]],
    ["speaking", "Bir randevuya neden gelemediğini açıkla ve özür dile.", "Entschuldigung, ich konnte gestern nicht kommen. Mein Sohn war krank und ich musste bei ihm bleiben. Ich wollte Sie anrufen, aber ich hatte Ihre Nummer nicht.", "Özür dilerim, dün gelemedim. Oğlum hastaydı ve yanında kalmam gerekti. Sizi aramak istedim ama numaranız yoktu.", ["konnte / musste / wollte", "hatte / war", "Nazik ton"]]
  ],
  rev: [["recall", "Daha uzun çalışmak zorunda kaldım.", "Ich musste länger arbeiten."], ["recognition", "Gelemedi.", "Er konnte nicht kommen."], ["production", "Seni aramak istedim.", "Ich wollte dich anrufen."], ["contrast", "Bir kahve istiyorum. / Bir kahve istedim.", "Ich möchte einen Kaffee. / Ich wollte einen Kaffee."]]
});

L({ id: "A2-05", cv: 4, related: ["A1-20", "A2-01"], src: "Untrennbare Verben (Präfixverben)",
  sub: ["be-, emp-, ent-, er-, ge-, miss-, ver-, zer-", "ön ek ayrılmaz", "vurgu kökte", "Partizip'te ge- yok"],
  goals: ["Ayrılmayan ön ekleri tanır ve bu fiillerde ön eki ayırmaz.", "Bu fiillerin Partizip II'sini ge- olmadan kurar (vergessen, bekommen, erzählt).", "Ayrılabilen ve ayrılmayan ön ekli fiilleri cümlede karşılaştırır."],
  rules: [
    ["Ön ekler", "be-, emp-, ent-, er-, ge-, miss-, ver-, zer- fiilden ayrılmaz. Vurgu genellikle köktedir: beSUchen, verSTEhen (istisna: MISSverstehen).", "Ich verstehe dich. · Ich bekomme ein Paket.", "Ön ek fiilin anlamını değiştirir: kommen → bekommen (almak), stehen → verstehen (anlamak)."],
    ["Partizip II", "Ayrılmayan ön ekli fiillerde ge- yoktur: besucht, vergessen, erzählt, empfohlen, entschieden.", "be-sucht (ge-besucht değil)", null],
    ["Sahte arkadaş", "bekommen 'almak, elde etmek' demektir, İngilizce become değil. 'olmak' werden'dir.", "Ich bekomme ein Geschenk. (Hediye alıyorum.)", "Bazı ön ekler (über-, unter-, um-, durch-) anlama göre hem ayrılan hem ayrılmayan olabilir: Er übersetzt den Text (çeviriyor; Partizip: übersetzt) / Der Fährmann setzt uns über (karşıya geçiriyor; übergesetzt). Benzer: Er fährt das Schild um (UMfahren: devirmek; umgefahren) / Er umfährt den Stau (umFAHren: etrafından dolaşmak; umfahren). Vurgu ön ekteyse ayrılır ve ge- alır; kökteyse ayrılmaz ve ge- almaz."]
  ],
  tables: [["Sık ayrılmayan fiiller", ["Mastar", "Türkçe", "Partizip II"], [["besuchen", "ziyaret etmek", "besucht"], ["bekommen", "almak", "bekommen"], ["bezahlen", "ödemek", "bezahlt"], ["empfehlen", "tavsiye etmek", "empfohlen"], ["entschuldigen", "mazur görmek (sich entschuldigen: özür dilemek)", "entschuldigt"], ["erzählen", "anlatmak", "erzählt"], ["gehören", "ait olmak", "gehört"], ["verstehen", "anlamak", "verstanden"], ["vergessen", "unutmak", "vergessen"], ["zerstören", "yıkmak", "zerstört"]]]],
  ex: [
    ["Ich habe den Termin vergessen.", "Randevuyu unuttum.", "vergessen: ge- yok."],
    ["Wir besuchen am Sonntag unsere Oma.", "Pazar büyükannemizi ziyaret ediyoruz.", "besuchen ayrılmaz."],
    ["Ich bekomme morgen ein Paket.", "Yarın bir paket alıyorum.", "bekommen = almak."],
    ["Er erzählt eine Geschichte.", "Bir hikâye anlatıyor.", "erzählen."],
    ["Können Sie mir ein Restaurant empfehlen?", "Bana bir restoran tavsiye edebilir misiniz?", "empfehlen."],
    ["Entschuldigen Sie, wo ist der Bahnhof?", "Affedersiniz, istasyon nerede?", "entschuldigen."],
    ["Das Buch gehört mir.", "Kitap benim.", "gehören + Dativ."],
    ["Ich verstehe das Wort nicht.", "Kelimeyi anlamıyorum.", "verstehen."],
    ["Sie hat mir ein gutes Buch empfohlen.", "Bana iyi bir kitap tavsiye etti.", "empfohlen."],
    ["Wir haben das Essen schon bezahlt.", "Yemeği zaten ödedik.", "bezahlt."]
  ],
  cmp: [
    ["kommen / bekommen", [["Er kommt morgen.", "Yarın geliyor."], ["Er bekommt morgen Besuch.", "Yarın misafiri geliyor."]], "Ön ek anlamı değiştirir; be- ayrılmaz."],
    ["Ayrılan / ayrılmayan", [["Ich rufe dich an.", "Seni ararım."], ["Ich besuche dich.", "Seni ziyaret ederim."]], "an- sona gider; be- yerinde kalır."]
  ],
  err: [
    ["Ich suche dich be.", "Ich besuche dich.", "be- ayrılmaz."],
    ["Ich habe den Termin gevergessen.", "Ich habe den Termin vergessen.", "ge- yok."],
    ["Er hat eine Geschichte geerzählt.", "Er hat eine Geschichte erzählt.", "er-: ge- yok."],
    ["Ich bekomme Lehrer. (öğretmen olmak)", "Ich werde Lehrer.", "olmak: werden; bekommen = almak."]
  ],
  mem: [["rule", "be, emp, ent, er, ge, miss, ver, zer: bu sekiz ek yapışıktır, ayrılmaz."], ["image", "bekommen'i 'become' sanma: bekommen = bir şey eline gelmek."]],
  q: [
    gap("Ich habe den Termin ___. (vergessen)", "Partizip II", ["vergessen"], "ge- yok.", { gevergessen: "ver- ön ekli fiillerde ge- yok." }),
    gap("Er hat eine Geschichte ___. (erzählen)", "Partizip II", ["erzählt"], "erzählt.", { "geerzählt": "er- ön ekli fiillerde ge- yok." }),
    gap("Sie hat mir ein Buch ___. (empfehlen)", "Partizip II", ["empfohlen"], "empfehlen → empfohlen."),
    gap("Ich ___ morgen ein Paket. (almak)", "bekommen", ["bekomme"], "bekomme."),
    mc("Doğru olan hangisi?", ["Wir besuchen am Sonntag unsere Oma.", "Wir suchen am Sonntag unsere Oma be.", "Wir besuchen am Sonntag unsere Oma be."], 0, "be- ayrılmaz."),
    mc("'Ich bekomme ein Geschenk.' ne demek?", ["Bir hediye alıyorum.", "Bir hediye oluyorum.", "Bir hediye veriyorum."], 0, "bekommen = almak."),
    mc("Hangi fiil AYRILIR?", ["anrufen", "verstehen", "bezahlen"], 0, "an- ayrılabilen ön ek."),
    ord("Sıraya koy: Bana bir restoran tavsiye edebilir misiniz?", ["können", "Sie", "mir", "ein", "Restaurant", "empfehlen"], ["Können Sie mir ein Restaurant empfehlen?"], "Modal başta, mastar sonda."),
    fix("Er hat eine Geschichte geerzählt.", ["Er hat eine Geschichte erzählt."], "ge- yok."),
    fix("Ich bekomme Lehrer.", ["Ich werde Lehrer."], "olmak: werden."),
    tr("Perfekt'e çevir.", "Wir bezahlen das Essen.", ["Wir haben das Essen bezahlt."], "bezahlt."),
    tr("Perfekt'e çevir.", "Ich verstehe das Wort nicht.", ["Ich habe das Wort nicht verstanden."], "verstanden."),
    tl("Affedersiniz, istasyon nerede?", ["Entschuldigen Sie, wo ist der Bahnhof?", "Entschuldigung, wo ist der Bahnhof?", "Entschuldigen Sie bitte, wo ist der Bahnhof?"], "entschuldigen.")
  ],
  prod: [
    ["writing", "Geçen haftayı anlat: dört ayrılmayan fiil (besuchen, bekommen, vergessen, erzählen …) Perfekt'te.", "Letzte Woche habe ich meine Tante besucht. Sie hat mir viel von früher erzählt. Ich habe ein schönes Geschenk bekommen. Leider habe ich meinen Schirm bei ihr vergessen.", "Geçen hafta teyzemi ziyaret ettim. Bana eskilerden çok şey anlattı. Güzel bir hediye aldım. Maalesef şemsiyemi onda unuttum.", ["ge- yok", "Ön ek ayrılmamış", "Dört fiil"]],
    ["speaking", "Bir restoranda garsondan bir yemek tavsiyesi iste ve hesabı ödemek istediğini söyle.", "Entschuldigen Sie, können Sie mir etwas empfehlen? … Das klingt gut. Und später möchte ich bitte bezahlen.", "Affedersiniz, bana bir şey tavsiye edebilir misiniz? … Kulağa iyi geliyor. Sonra da ödemek istiyorum.", ["entschuldigen / empfehlen / bezahlen", "Nazik kalıplar", "Mastar sonda"]]
  ],
  rev: [["recall", "Randevuyu unuttum.", "Ich habe den Termin vergessen."], ["recognition", "Yarın bir paket alıyorum.", "Ich bekomme morgen ein Paket."], ["production", "Bana iyi bir kitap tavsiye etti.", "Sie hat mir ein gutes Buch empfohlen."], ["contrast", "Seni ararım. / Seni ziyaret ederim.", "Ich rufe dich an. / Ich besuche dich."]]
});
