// A1-20 … A1-24
L({ id: "A1-20", cv: 2, related: ["A1-21", "A2-05"], src: "Trennbare Verben (Partikelverben)",
  sub: ["ayrılabilen ön ekler (an, auf, aus, ein, mit, zu …)", "ön ek cümle sonunda", "vurgu ön ekte", "modal ile birleşik mastar"],
  goals: ["Ayrılabilen fiillerde ön eki cümle sonuna koyar (Ich stehe um sieben auf).", "Modal fiille kullanınca mastarı bitişik yazar (Ich muss früh aufstehen).", "Sık ayrılabilen fiilleri anlamlarıyla tanır (anrufen, einkaufen, mitkommen, fernsehen)."],
  rules: [
    ["Ön ek sonda", "Ana cümlede çekimli kök ikinci öğede, ön ek cümlenin sonundadır.", "auf|stehen → Ich stehe um sieben auf.", "Vurgu ön ektedir: AUFstehen, ANrufen."],
    ["Bitişik mastar", "Modal fiil ya da başka bir yapıyla mastar sonda kalınca ön ek ve kök bitişik yazılır.", "Ich muss morgen früh aufstehen.", "Soru ve emirde de ön ek sonda: Rufst du mich an? Ruf mich an!"],
    ["Sık ön ekler", "an-, auf-, aus-, ein-, mit-, zu-, ab-, vor-, zurück-, fern-. Ayrılmayan ön ekler (be-, ver-, er-, ge-, ent-, zer-) ayrılmaz: Ich verstehe das.", "an · auf · aus · ein · mit · zu · ab · vor · zurück", "Ayrılan / ayrılmayan ayrımı A2-05'te ayrıntılı."]
  ],
  tables: [["Sık ayrılabilen fiiller", ["Mastar", "Cümle", "Türkçe"], [["aufstehen", "Ich stehe um sechs auf.", "kalkmak"], ["anrufen", "Ich rufe dich an.", "aramak (telefon)"], ["einkaufen", "Wir kaufen am Samstag ein.", "alışveriş yapmak"], ["mitkommen", "Kommst du mit?", "birlikte gelmek"], ["fernsehen", "Er sieht am Abend fern.", "televizyon izlemek"], ["anfangen", "Der Kurs fängt um neun an.", "başlamak"], ["aufräumen", "Ich räume das Zimmer auf.", "toplamak"], ["zumachen", "Mach bitte die Tür zu!", "kapatmak"]]]],
  ex: [
    ["Ich rufe dich an.", "Seni ararım.", "rufe … an."],
    ["Ich stehe jeden Tag um sechs Uhr auf.", "Her gün saat altıda kalkarım.", "Ön ek en sonda."],
    ["Wir kaufen am Samstag ein.", "Cumartesi alışveriş yapıyoruz.", "kaufen … ein."],
    ["Kommst du mit?", "Sen de geliyor musun?", "Soru: ön ek yine sonda."],
    ["Der Kurs fängt um neun an.", "Kurs dokuzda başlıyor.", "anfangen: fängt … an (ünlü değişimi)."],
    ["Er sieht am Abend fern.", "Akşam televizyon izliyor.", "fernsehen: sieht … fern."],
    ["Ich muss morgen früh aufstehen.", "Yarın erken kalkmam lazım.", "Modal + bitişik mastar."],
    ["Mach bitte die Tür zu!", "Lütfen kapıyı kapat!", "Emir: ön ek sonda."],
    ["Wann kommt der Zug an?", "Tren ne zaman varıyor?", "ankommen."],
    ["Ich verstehe die Frage nicht.", "Soruyu anlamıyorum.", "verstehen: ayrılmaz."]
  ],
  cmp: [
    ["Basit / modallı", [["Ich rufe dich heute an.", "Bugün seni ararım."], ["Ich kann dich heute anrufen.", "Bugün seni arayabilirim."]], "Modal varsa ön ek ve kök sonda birleşir."],
    ["Ayrılan / ayrılmayan", [["Ich stehe früh auf.", "Erken kalkarım."], ["Ich verstehe dich.", "Seni anlıyorum."]], "auf- ayrılır; ver- ayrılmaz."]
  ],
  err: [
    ["Ich anrufe dich.", "Ich rufe dich an.", "Ana cümlede ön ek sona gider."],
    ["Ich muss morgen früh auf stehen.", "Ich muss morgen früh aufstehen.", "Mastar bitişik yazılır."],
    ["Ich stehe auf um sechs.", "Ich stehe um sechs auf.", "Nötr temel sırada zaman öğesi ayrılan ön ekten önce gelir; ön ek sağ parantezde."],
    ["Ich stehe ver das nicht.", "Ich verstehe das nicht.", "ver- ayrılmaz."]
  ],
  mem: [["image", "Ayrılabilen fiil bir kitap ayracı gibidir: kök başta, ön ek sonda, cümle aralarında."], ["rule", "Vurgu ön ekteyse (AUFstehen) ayrılır; vurgu kökteyse (verSTEhen) ayrılmaz."]],
  q: [
    ord("Sıraya koy: Seni ararım.", ["ich", "rufe", "dich", "an"], ["Ich rufe dich an."], "Ön ek sonda."),
    ord("Sıraya koy: Cumartesi alışveriş yapıyoruz.", ["wir", "kaufen", "am", "Samstag", "ein"], ["Wir kaufen am Samstag ein.", "Am Samstag kaufen wir ein."], "kaufen … ein."),
    gap("Der Kurs fängt um neun ___.", "anfangen", ["an"], "fängt … an."),
    gap("Ich ___ jeden Tag um sechs Uhr auf.", "aufstehen", ["stehe"], "Kök ikinci öğede."),
    gap("Ich muss morgen früh ___.", "aufstehen", ["aufstehen"], "Modal + bitişik mastar.", { "auf stehen": "Mastar bitişik: aufstehen." }),
    mc("Ayrılan ön ekin sağ fiil parantezinde olduğu nötr temel sıra hangisi?", ["Er sieht am Abend fern.", "Er fernsieht am Abend.", "Er sieht fern am Abend."], 0, "Ön ek sağ parantezde, nötr sırada sonda.", { 1: "Ön ek ayrılmalı.", 2: "Bu sıra konuşmada sonradan ekleme olarak duyulabilir; nötr temel sırada ön ek sonda." }),
    mc("Hangi fiil AYRILMAZ?", ["verstehen", "aufstehen", "anrufen"], 0, "ver- ayrılmayan ön ek."),
    fix("Ich anrufe dich morgen.", ["Ich rufe dich morgen an."], "Ön ek sona."),
    fix("Ich stehe auf um sechs.", ["Ich stehe um sechs auf."], "Ön ek en sonda."),
    tr("'können' ekle.", "Ich rufe dich heute an.", ["Ich kann dich heute anrufen."], "Modal + bitişik mastar."),
    tr("Soruya çevir.", "Du kommst mit.", ["Kommst du mit?"], "Fiil başta, ön ek sonda."),
    tl("Tren ne zaman varıyor?", ["Wann kommt der Zug an?"], "ankommen: kommt … an."),
    tl("Lütfen kapıyı kapat!", ["Mach bitte die Tür zu!", "Mach die Tür bitte zu!"], "zumachen; emirde ön ek sonda.")
  ],
  prod: [
    ["writing", "Sabah rutinini yaz: en az beş ayrılabilen fiil (aufstehen, anziehen, einkaufen, anrufen, fernsehen …).", "Ich stehe um halb sieben auf. Dann ziehe ich mich an. Ich kaufe auf dem Weg Brötchen ein. Im Büro rufe ich meine Mutter an. Am Abend sehe ich fern.", "Altı buçukta kalkarım. Sonra giyinirim. Yolda küçük ekmek alırım. Ofiste annemi ararım. Akşam televizyon izlerim.", ["Ön ekler sonda", "Fiil ikinci öğe", "Beş farklı fiil"]],
    ["speaking", "Bir arkadaşını davet et: mitkommen, abholen, anrufen kullan.", "Ich gehe heute ins Kino. Kommst du mit? Ich hole dich um sieben ab. Ruf mich bitte an!", "Bugün sinemaya gidiyorum. Geliyor musun? Seni yedide alırım. Lütfen beni ara!", ["Ön ekler sonda", "Soru ve emir", "Doğal konuşma"]]
  ],
  rev: [["recall", "Seni ararım.", "Ich rufe dich an."], ["recognition", "Kurs dokuzda başlıyor.", "Der Kurs fängt um neun an."], ["production", "Yarın erken kalkmam lazım.", "Ich muss morgen früh aufstehen."], ["contrast", "Bugün seni ararım. / Bugün seni arayabilirim.", "Ich rufe dich heute an. / Ich kann dich heute anrufen."]]
});

L({ id: "A1-21", cv: 4, related: ["A1-19", "A1-20", "A1-28"], src: "Satzklammer (Verbalklammer)",
  sub: ["sol parantez: çekimli fiil", "sağ parantez: mastar / ön ek / Partizip", "orta alan", "soru ve emirde parantez"],
  goals: ["Ana cümlede iki parçalı fiilleri parantez biçiminde kurar.", "Diğer öğeleri iki parça arasına (orta alana) yerleştirir.", "Modal, ayrılabilen fiil ve Perfekt'te aynı düzeni tanır."],
  rules: [
    ["Parantez", "Nötr bildirme cümlesinde çekimli fiil ikinci öğede (sol parantez), fiilin ikinci parçası sağ parantezde durur. Temel A1 cümlelerinde sağ parantez sondadır; ileri yapılarda arkasına bir öğe gelebilir (Nachfeld).", "… + finites Verb + Mittelfeld + Verbteil", "Sağ parantez: modalda mastar (kommen), ayrılabilen fiilde ön ek (an), Perfekt'te Partizip (gearbeitet)."],
    ["Orta alan", "Özne (başta değilse), nesne, zaman, yer gibi öğeler iki parantez arasına girer.", "Ich kann [morgen um acht] kommen.", "Türkçede fiil çoğunlukla sonda; Almanca temel cümlede fiilin yalnız ikinci parçası sonda."],
    ["Soru ve emir", "Evet-hayır sorusunda ve emirde sol parantez başa gelir; sağ parantez yine sondadır.", "Kannst du morgen kommen? · Ruf mich morgen an!", null]
  ],
  tables: [["Fiil parantezi", ["1. öğe", "Sol parantez", "Orta alan", "Sağ parantez"], [["Ich", "kann", "morgen nicht", "kommen."], ["Wir", "rufen", "dich heute Abend", "an."], ["Er", "hat", "gestern lange", "gearbeitet."], ["Morgen", "muss", "ich früh", "aufstehen."], ["–", "Kannst", "du mir", "helfen?"]]]],
  ex: [
    ["Ich kann morgen kommen.", "Yarın gelebilirim.", "kann … kommen."],
    ["Wir rufen dich heute Abend an.", "Bu akşam seni ararız.", "rufen … an."],
    ["Er hat gestern lange gearbeitet.", "Dün uzun süre çalıştı.", "hat … gearbeitet."],
    ["Morgen muss ich früh aufstehen.", "Yarın erken kalkmam lazım.", "muss … aufstehen."],
    ["Kannst du mir bitte helfen?", "Bana yardım edebilir misin lütfen?", "Soru: Kannst … helfen."],
    ["Ich möchte am Wochenende meine Eltern besuchen.", "Hafta sonu anne ve babamı ziyaret etmek istiyorum.", "Uzun orta alan."],
    ["Der Zug kommt um 10 Uhr in Köln an.", "Tren saat 10'da Köln'e varıyor.", "kommt … an."],
    ["Mach bitte das Licht aus!", "Lütfen ışığı kapat!", "Emir: Mach … aus."],
    ["Sie hat ihre Tasche im Bus vergessen.", "Çantasını otobüste unuttu.", "hat … vergessen."],
    ["Darf ich hier mein Fahrrad abstellen?", "Bisikletimi buraya bırakabilir miyim?", "Darf … abstellen."]
  ],
  cmp: [
    ["Türkçe / Almanca", [["Ich kann morgen kommen.", "Yarın gelebilirim."], ["Ich komme morgen.", "Yarın geliyorum."]], "Tek parçalı fiilde parantez yok; modal eklenince ikinci parça sona gider."],
    ["Üç parantez türü", [["Ich muss heute arbeiten.", "Bugün çalışmalıyım."], ["Ich habe heute gearbeitet.", "Bugün çalıştım."]], "Modal + mastar ve haben + Partizip aynı düzeni kullanır."]
  ],
  err: [
    ["Ich kann kommen morgen.", "Ich kann morgen kommen.", "Nötr temel sırada morgen mastardan önce gelir; mastar sağ parantezde."],
    ["Er hat gearbeitet gestern lange.", "Er hat gestern lange gearbeitet.", "Partizip en sonda."],
    ["Wir rufen an dich heute.", "Wir rufen dich heute an.", "Ön ek en sonda."],
    ["Morgen ich muss früh aufstehen.", "Morgen muss ich früh aufstehen.", "Sol parantez ikinci öğe."]
  ],
  mem: [["image", "Cümle bir sandviç: iki ekmek dilimi fiilin iki parçası, arası iç malzemesi."], ["rule", "Fiilin iki parçası varsa ikinci parça sağ parantezde, temel A1 cümlesinde sona gider. (İleride arkasına bir öğe gelebilir: Ich habe mehr gearbeitet als du.)"]],
  q: [
    ord("Sıraya koy: Yarın gelebilirim.", ["ich", "kann", "morgen", "kommen"], ["Ich kann morgen kommen.", "Morgen kann ich kommen."], "kann … kommen."),
    ord("Sıraya koy: Bu akşam seni ararız.", ["wir", "rufen", "dich", "heute", "Abend", "an"], ["Wir rufen dich heute Abend an.", "Heute Abend rufen wir dich an."], "rufen … an."),
    ord("Sıraya koy: Dün uzun süre çalıştı.", ["er", "hat", "gestern", "lange", "gearbeitet"], ["Er hat gestern lange gearbeitet.", "Gestern hat er lange gearbeitet."], "hat … gearbeitet."),
    mc("Doğru cümle hangisi?", ["Morgen muss ich früh aufstehen.", "Morgen ich muss früh aufstehen.", "Morgen muss ich aufstehen früh."], 0, "Sol parantez ikinci, sağ parantez sonda.", { 1: "Çekimli fiil ikinci öğe olmalı.", 2: "aufstehen en sona gider." }),
    mc("'Sie hat ihre Tasche im Bus vergessen.' Sağ parantez hangisi?", ["vergessen", "hat", "im Bus"], 0, "Partizip II sağ parantezde."),
    gap("Kannst du mir bitte ___?", "helfen", ["helfen"], "Mastar sonda."),
    gap("Der Zug kommt um 10 Uhr in Köln ___.", "ankommen", ["an"], "Ön ek sonda."),
    fix("Ich kann kommen morgen.", ["Ich kann morgen kommen."], "Mastar en sonda."),
    fix("Wir rufen an dich heute.", ["Wir rufen dich heute an."], "Ön ek en sonda."),
    tr("Kibar istek biçimiyle yaz (ich möchte …).", "Ich besuche am Wochenende meine Eltern.", ["Ich möchte am Wochenende meine Eltern besuchen."], "möchte … besuchen."),
    tr("Soruya çevir.", "Du kannst mir helfen.", ["Kannst du mir helfen?"], "Sol parantez başta."),
    tl("Bisikletimi buraya bırakabilir miyim?", ["Darf ich hier mein Fahrrad abstellen?", "Kann ich hier mein Fahrrad abstellen?", "Darf ich mein Fahrrad hier abstellen?", "Kann ich mein Fahrrad hier abstellen?", "Könnte ich mein Fahrrad hier abstellen?"], "Darf … abstellen."),
    tl("Lütfen ışığı kapat!", ["Mach bitte das Licht aus!", "Mach das Licht bitte aus!"], "Mach … aus.")
  ],
  prod: [
    ["writing", "Yarın için planını yaz: her cümlede iki parçalı bir fiil (müssen, wollen, anrufen, einkaufen …).", "Morgen muss ich früh aufstehen. Ich will um acht zum Arzt gehen. Danach kaufe ich im Supermarkt ein. Am Abend rufe ich meine Schwester an.", "Yarın erken kalkmam lazım. Saat sekizde doktora gitmek istiyorum. Sonra süpermarkette alışveriş yaparım. Akşam kız kardeşimi ararım.", ["Sağ parantez sonda", "Orta alan doğru", "Dört cümle"]],
    ["speaking", "Komşundan bir iyilik iste: iki soru ve bir emir cümlesi.", "Können Sie bitte mein Paket annehmen? Darf ich mein Fahrrad hier abstellen? Rufen Sie mich bitte an, wenn das Paket kommt.", "Lütfen paketimi teslim alabilir misiniz? Bisikletimi buraya bırakabilir miyim? Paket gelince lütfen beni arayın.", ["Soru: fiil başta, mastar sonda", "Emirde ön ek sonda", "Nazik ton"]]
  ],
  rev: [["recall", "Yarın gelebilirim.", "Ich kann morgen kommen."], ["recognition", "Dün uzun süre çalıştı.", "Er hat gestern lange gearbeitet."], ["production", "Bu akşam seni ararız.", "Wir rufen dich heute Abend an."], ["contrast", "Bugün çalışmalıyım. / Bugün çalıştım.", "Ich muss heute arbeiten. / Ich habe heute gearbeitet."]]
});

L({ id: "A1-22", cv: 3, related: ["A1-20", "A1-07"], src: "Imperativ",
  sub: ["du-emri: kök (+ e)", "ihr-emri", "Sie-emri", "e → i fiiller (lies, nimm)", "sein: sei / seid / seien Sie"],
  goals: ["du, ihr ve Sie için emir biçimini kurar.", "e → i / ie fiillerinde du-emrini doğru yapar (Lies! Nimm!) ve a → ä'nın emirde olmadığını bilir (Fahr!).", "Emri bitte, doch, mal ile yumuşatır."],
  rules: [
    ["du", "du-emrinde özne kullanılmaz; fiil kişi eki almaz: Komm! (Komme! de olur). Kökü -t/-d ile bitenlerde -e gerekir: Arbeite! e → i / ie değişimi korunur: Nimm!, Lies!", "du kommst → Komm!", "a → ä emirde yoktur: du fährst → Fahr!"],
    ["ihr ve Sie", "ihr: ihr-biçimi, zamir yok: Kommt! Sie: Sie-biçimi, fiil başta ve Sie arkada: Kommen Sie!", "Kommt! · Kommen Sie!", "Ayrılabilen fiilde ön ek sonda: Ruf mich an! Rufen Sie mich an!"],
    ["sein ve yumuşatma", "sein: Sei ruhig! Seid ruhig! Seien Sie ruhig! bitte, mal, doch emri yumuşatır.", "Komm bitte mal her!", "Resmî ortamda Sie-emri + bitte; bazen soru daha kibardır: Können Sie bitte warten?"]
  ],
  tables: [["Emir", ["Mastar", "du", "ihr", "Sie"], [["kommen", "Komm!", "Kommt!", "Kommen Sie!"], ["warten", "Warte!", "Wartet!", "Warten Sie!"], ["lesen", "Lies!", "Lest!", "Lesen Sie!"], ["nehmen", "Nimm!", "Nehmt!", "Nehmen Sie!"], ["fahren", "Fahr!", "Fahrt!", "Fahren Sie!"], ["anrufen", "Ruf an!", "Ruft an!", "Rufen Sie an!"], ["sein", "Sei!", "Seid!", "Seien Sie!"]]]],
  ex: [
    ["Warten Sie bitte hier.", "Lütfen burada bekleyin.", "Sie-emri."],
    ["Komm bitte her!", "Lütfen buraya gel!", "du-emri."],
    ["Lies den Text!", "Metni oku!", "e → ie: Lies."],
    ["Nimm doch noch ein Stück!", "Bir parça daha al!", "nehmen: Nimm."],
    ["Fahr vorsichtig!", "Dikkatli sür!", "a → ä yok: Fahr."],
    ["Kinder, seid bitte leise!", "Çocuklar, lütfen sessiz olun!", "ihr: Seid."],
    ["Ruf mich morgen an!", "Yarın beni ara!", "Ön ek sonda."],
    ["Öffnen Sie bitte das Fenster.", "Lütfen pencereyi açın.", "Sie-emri."],
    ["Arbeite nicht so viel!", "Bu kadar çok çalışma!", "-t kökü: Arbeite."],
    ["Seien Sie bitte pünktlich.", "Lütfen dakik olun.", "sein: Seien Sie."]
  ],
  cmp: [
    ["du / Sie", [["Warte bitte!", "Lütfen bekle!"], ["Warten Sie bitte!", "Lütfen bekleyin!"]], "Sie-emrinde zamir kalır ve fiilden sonra gelir."],
    ["e → i / a → ä", [["Du sprichst. → Sprich langsam!", "Yavaş konuş!"], ["Du schläfst. → Schlaf gut!", "İyi uykular!"]], "e → i emirde kalır; a → ä emirde kaybolur."]
  ],
  err: [
    ["Liest den Text! (du)", "Lies den Text!", "du-emri kişi eki almaz; e → ie değişimi korunur: du liest → Lies!"],
    ["Fähr vorsichtig!", "Fahr vorsichtig!", "a → ä emirde yok."],
    ["Warten bitte! (resmî)", "Warten Sie bitte!", "Sie-emrinde Sie gerekir."],
    ["Nehm doch noch ein Stück!", "Nimm doch noch ein Stück!", "e → i: Nimm."]
  ],
  mem: [["rule", "du-emri: özneyi ve kişi ekini at. e → i / ie değişimi korunur: du nimmst → Nimm!, du liest → Lies! a → ä değişimi korunmaz: du fährst → Fahr!, du schläfst → Schlaf! sein → Sei!"], ["image", "Sie-emri bir soru gibi başlar ama soru işareti yoktur: Kommen Sie! (Kommen Sie? değil)"]],
  q: [
    gap("___ bitte her! (kommen, du)", "du-emri", ["Komm", "Komme"], "du kommst → Komm! (Komme! de doğrudur.)", { Kommst: "Emirde -st düşer: Komm!" }),
    gap("___ den Text! (lesen, du)", "du-emri", ["Lies"], "du liest → Lies!", { Les: "e → ie kalır: Lies!", Liest: "-t düşer: Lies!" }),
    gap("___ vorsichtig! (fahren, du)", "du-emri", ["Fahr", "Fahre"], "a → ä emirde yok.", { "Fähr": "a → ä emirde kaybolur: Fahr!" }),
    gap("Kinder, ___ bitte leise! (sein)", "ihr-emri", ["seid"], "ihr: Seid!"),
    gap("___ Sie bitte pünktlich. (sein)", "Sie-emri", ["Seien"], "Seien Sie!"),
    mc("Resmî: 'Lütfen burada bekleyin.'", ["Warten Sie bitte hier.", "Warte bitte hier.", "Wartet bitte hier."], 0, "Sie-emri.", { 1: "du-emri.", 2: "ihr-emri." }),
    mc("'nehmen' du-emri hangisi?", ["Nimm!", "Nehm!", "Nimmst!"], 0, "e → i: Nimm!"),
    ord("Sıraya koy: Yarın beni ara!", ["ruf", "mich", "morgen", "an"], ["Ruf mich morgen an!"], "Ön ek sonda."),
    fix("Fähr vorsichtig!", ["Fahr vorsichtig!", "Fahre vorsichtig!"], "a → ä yok."),
    fix("Warten bitte hier! (resmî)", ["Warten Sie bitte hier!"], "Sie gerekir."),
    tr("du-emrine çevir.", "Du sprichst langsam.", ["Sprich langsam!"], "e → i kalır."),
    tr("Sie-emrine çevir.", "Sie öffnen das Fenster.", ["Öffnen Sie das Fenster!", "Öffnen Sie bitte das Fenster!"], "Fiil + Sie."),
    tl("Bu kadar çok çalışma! (du)", ["Arbeite nicht so viel!"], "-t kökü: Arbeite.")
  ],
  prod: [
    ["writing", "Bir arkadaşına evini nasıl bulacağını yaz: en az dört du-emri.", "Nimm die U-Bahn bis zum Hauptbahnhof. Steig dort in den Bus 12 um. Fahr bis zur Haltestelle Parkstraße. Geh dann links und klingel bei Yılmaz.", "Merkez istasyona kadar metroya bin. Orada 12 numaralı otobüse aktarma yap. Parkstraße durağına kadar git. Sonra sola dön ve Yılmaz zilini çal.", ["du-emirleri doğru", "Ön ekler sonda", "Anlaşılır yol tarifi"]],
    ["speaking", "Bir doktor hastasına öneri veriyor: dört Sie-emri, bitte ile.", "Nehmen Sie bitte dreimal täglich eine Tablette. Trinken Sie viel Wasser. Bleiben Sie zwei Tage zu Hause. Rufen Sie mich an, wenn das Fieber steigt.", "Günde üç kez bir tablet alın. Bol su için. İki gün evde kalın. Ateş yükselirse beni arayın.", ["Sie-emri: fiil + Sie", "bitte ile yumuşatma", "Dört öneri"]]
  ],
  rev: [["recall", "Lütfen burada bekleyin.", "Warten Sie bitte hier."], ["recognition", "Metni oku!", "Lies den Text!"], ["production", "Yarın beni ara!", "Ruf mich morgen an!"], ["contrast", "Yavaş konuş! / İyi uykular!", "Sprich langsam! / Schlaf gut!"]]
});

L({ id: "A1-23", cv: 4, related: ["A1-12", "A2-06", "A2-07"], src: "Kasus: Dativ",
  sub: ["dem / der / dem / den (+n)", "einem / einer / einem", "alıcı: geben, schenken", "Dativ fiilleri: helfen, danken, gehören, gefallen", "mir / dir"],
  goals: ["Dativ artikellerini (dem, der, dem, den + -n) ve belirsiz biçimleri tanır.", "Alıcıyı (kime?) Dativ'de verir: Ich gebe dem Kind ein Buch.", "Sık Dativ fiillerini (helfen, danken, gehören, gefallen) ve mir / dir zamirlerini kullanır."],
  rules: [
    ["Biçimler", "Belirli: dem (eril), der (dişil), dem (nötr), den + -n (çoğul). Belirsiz: einem, einer, einem.", "dem Mann · der Frau · dem Kind · den Kindern", "Çoğulda isim de -n alır: den Kindern (zaten -n / -s ile bitenler hariç: den Autos)."],
    ["Alıcı", "Bir şey verilen, gösterilen, anlatılan kişi Dativ'dedir; verilen şey Akkusativ'dedir. Soru: wem? (kime?).", "geben + Dativ (Person) + Akkusativ (Sache)", "Türkçedeki '-e' hâline benzer: çocuğa → dem Kind."],
    ["Dativ fiilleri", "helfen, danken, gehören, gefallen, antworten, gratulieren gibi fiiller kişi için Dativ tamamlayıcı alır. Bazıları ayrıca başka bir tamamlayıcı da alabilir: jemandem etwas antworten.", "Ich helfe dem Mann. · Das gefällt mir.", "Türkçede de 'adama yardım etmek', 'sana teşekkür etmek' -e hâliyle kurulur; Almancada da Dativ: Ich helfe dem Mann. Ich danke dir. Ama bu eşleşme her fiilde tutmaz: fragen Akkusativ ister (Ich frage dich = sana soruyorum)."]
  ],
  tables: [["Dativ", ["", "Eril", "Dişil", "Nötr", "Çoğul"], [["Belirli", "dem", "der", "dem", "den …n"], ["Belirsiz", "einem", "einer", "einem", "– …n"], ["İyelik (mein)", "meinem", "meiner", "meinem", "meinen …n"]]], ["Zamirler", ["Nominativ", "Dativ"], [["ich", "mir"], ["du", "dir"], ["er / es", "ihm"], ["sie", "ihr"], ["wir", "uns"], ["ihr", "euch"], ["sie / Sie", "ihnen / Ihnen"]]]],
  ex: [
    ["Ich helfe dem Mann.", "Adama yardım ediyorum.", "helfen + Dativ."],
    ["Ich gebe dem Kind ein Buch.", "Çocuğa bir kitap veriyorum.", "dem Kind (kime) + ein Buch (ne)."],
    ["Er schenkt seiner Frau Blumen.", "Karısına çiçek hediye ediyor.", "seiner Frau: Dativ dişil."],
    ["Das Auto gehört meinem Bruder.", "Araba kardeşime ait.", "gehören + Dativ."],
    ["Die Jacke gefällt mir.", "Ceketi beğeniyorum.", "gefallen: beğenilen özne, beğenen Dativ."],
    ["Ich danke Ihnen.", "Size teşekkür ederim.", "danken + Dativ."],
    ["Wir zeigen den Kindern den Park.", "Çocuklara parkı gösteriyoruz.", "Çoğul Dativ: den Kindern."],
    ["Kannst du mir helfen?", "Bana yardım edebilir misin?", "mir."],
    ["Wem gehört die Tasche? – Der Lehrerin.", "Çanta kimin? – Öğretmenin.", "wem? → Dativ."],
    ["Ich antworte dir morgen.", "Sana yarın cevap veririm.", "antworten + Dativ."]
  ],
  cmp: [
    ["Akkusativ / Dativ", [["Ich sehe den Mann.", "Adamı görüyorum."], ["Ich helfe dem Mann.", "Adama yardım ediyorum."]], "sehen Akkusativ, helfen Dativ ister."],
    ["mögen / gefallen", [["Ich mag die Jacke.", "Ceketi seviyorum."], ["Die Jacke gefällt mir.", "Ceket hoşuma gidiyor."]], "gefallen'de beğenilen şey öznedir."]
  ],
  err: [
    ["Ich helfe den Mann.", "Ich helfe dem Mann.", "helfen + Dativ: dem."],
    ["Ich gebe die Frau das Buch.", "Ich gebe der Frau das Buch.", "Alıcı Dativ: der Frau."],
    ["Ich gefalle die Jacke.", "Die Jacke gefällt mir.", "Beğenilen özne, beğenen Dativ."],
    ["mit den Kinder", "mit den Kindern", "Dativ çoğulda isim -n alır."]
  ],
  mem: [["rule", "Dativ'in kuyruğu -m ya da -r: dem, einem, der, einer. Çoğulda isim genellikle -n alır: den Kindern; zaten -n ya da -s ile bitiyorsa almaz: den Frauen, den Autos."], ["image", "wem? = kime? Türkçedeki -e hâli çoğu zaman Dativ'e karşılık gelir, ama ölçüt Türkçe ek değil Almanca fiil ya da edattır: Ich komme mit dem Bus (otobüsle: Türkçede 'ile', Almancada mit + Dativ). Bazı eril isimler Dativ'de -n alır: Ich helfe dem Kunden (B1-07)."]],
  q: [
    gap("Ich helfe ___ Mann.", "der Mann, Dativ", ["dem"], "helfen + Dativ.", { den: "helfen Dativ ister: dem." }),
    gap("Ich gebe ___ Frau das Buch.", "die Frau, alıcı", ["der"], "Dativ dişil: der.", { die: "Alıcı Dativ'de: der Frau." }),
    gap("Wir zeigen den ___ den Park. (Kind, çoğul)", "Dativ çoğul", ["Kindern"], "Dativ çoğul: -n.", { Kinder: "Dativ çoğulda isim -n alır: Kindern." }),
    gap("Das Auto gehört ___ Bruder. (mein)", "der Bruder, Dativ", ["meinem"], "gehören + Dativ: meinem."),
    gap("Kannst du ___ helfen? (ich)", "Dativ zamiri", ["mir"], "helfen + mir.", { mich: "helfen Dativ ister: mir." }),
    mc("'Ceketi beğeniyorum.' hangisi?", ["Die Jacke gefällt mir.", "Ich gefalle die Jacke.", "Mir gefällt ich die Jacke."], 0, "Beğenilen özne, beğenen Dativ.", { 1: "Bu 'ben ceketin hoşuna gidiyorum' demek olur." }),
    mc("'Wem gehört die Tasche?' cevabı?", ["Der Lehrerin.", "Die Lehrerin.", "Den Lehrerin."], 0, "wem? → Dativ dişil: der."),
    ord("Sıraya koy: Çocuğa bir kitap veriyorum.", ["ich", "gebe", "dem", "Kind", "ein", "Buch"], ["Ich gebe dem Kind ein Buch."], "Dativ (kime) + Akkusativ (ne)."),
    fix("Ich helfe den Mann.", ["Ich helfe dem Mann."], "dem."),
    fix("Ich danke dich.", ["Ich danke dir."], "danken + Dativ: dir."),
    tr("İsmi zamirle değiştir.", "Ich helfe dem Mann.", ["Ich helfe ihm."], "dem Mann → ihm."),
    tl("Size teşekkür ederim.", ["Ich danke Ihnen.", "Danke Ihnen."], "danken + Ihnen."),
    tl("Karısına çiçek hediye ediyor.", ["Er schenkt seiner Frau Blumen."], "seiner Frau: Dativ.")
  ],
  prod: [
    ["writing", "Bayram hediyeleri: ailende kime ne hediye ediyorsun? Dört cümle (Ich schenke meiner Mutter …).", "Ich schenke meiner Mutter einen Schal. Meinem Vater schenke ich ein Buch. Den Kindern kaufe ich Spielzeug. Meiner Schwester gebe ich Parfüm.", "Anneme bir şal hediye ediyorum. Babama bir kitap. Çocuklara oyuncak alıyorum. Kız kardeşime parfüm veriyorum.", ["Dativ (kime) doğru", "Akkusativ (ne) doğru", "Çoğulda -n"]],
    ["speaking", "Mağazada: neyi beğendiğini, neyi beğenmediğini gefallen ile söyle; satıcıdan yardım iste.", "Der Pullover gefällt mir sehr. Aber die Farbe gefällt mir nicht. Können Sie mir bitte helfen? Ich suche eine andere Farbe.", "Kazağı çok beğendim. Ama rengi hoşuma gitmedi. Bana yardım edebilir misiniz? Başka bir renk arıyorum.", ["gefallen + mir", "helfen + mir", "Nazik ton"]]
  ],
  rev: [["recall", "Adama yardım ediyorum.", "Ich helfe dem Mann."], ["recognition", "Ceketi beğeniyorum.", "Die Jacke gefällt mir."], ["production", "Çocuğa bir kitap veriyorum.", "Ich gebe dem Kind ein Buch."], ["contrast", "Adamı görüyorum. / Adama yardım ediyorum.", "Ich sehe den Mann. / Ich helfe dem Mann."]]
});

L({ id: "A1-24", cv: 3, related: ["A1-23", "A2-10", "A2-11"], src: "Lokale Präpositionen",
  sub: ["aus / von (nereden)", "in / nach / zu (nereye)", "in / bei (nerede)", "birleşmeler: zum, zur, im, beim, vom", "Dativ edatları"],
  goals: ["Nereye sorusunda nach (şehir, artikelsiz ülke), zu (kişi, kurum, hedef) ve in (bir yerin içine, artikelli ülke) seçimini temel durumlarda yapar.", "Nerede sorusunda in ve bei; nereden sorusunda aus ve von kullanır.", "Sık birleşmeleri (zum, zur, im, beim, vom) doğru yazar."],
  rules: [
    ["Nereye?", "nach + artikelsiz şehir / ülke: nach Berlin, nach Hause. zu + kişi, kurum: zum Arzt, zur Arbeit. in + bina, ülke artikelli: in die Schule, in die Türkei.", "nach · zu · in", "nach Hause (eve) ama zu Hause (evde)."],
    ["Nerede?", "in + Dativ: im Büro, in der Stadt. bei + kişi, firma: beim Arzt, bei meiner Tante. zu Hause: evde.", "in · bei · zu Hause", "bei 'yanında / -de' demektir: Ich bin bei Oma."],
    ["Nereden?", "aus: içinden, kökeninden: aus der Türkei, aus dem Haus. von: kişiden, yerden geliş: vom Arzt, von der Arbeit.", "aus · von", "aus, von, bei, nach, zu her zaman Dativ ister."]
  ],
  tables: [["Yer edatları", ["", "Nerede?", "Nereye?", "Nereden?"], [["Şehir / ülke", "in Berlin", "nach Berlin", "aus Berlin"], ["Artikelli ülke", "in der Türkei", "in die Türkei", "aus der Türkei"], ["Kişi / doktor", "beim Arzt", "zum Arzt", "vom Arzt"], ["İş", "bei der Arbeit", "zur Arbeit", "von der Arbeit"], ["Ev", "zu Hause", "nach Hause", "von zu Hause"]]], ["Birleşmeler", ["Edat + artikel", "Kısa"], [["zu dem", "zum"], ["zu der", "zur"], ["in dem", "im"], ["bei dem", "beim"], ["von dem", "vom"], ["in das", "ins"]]]],
  ex: [
    ["Ich fahre zur Arbeit.", "İşe gidiyorum.", "zu + der → zur."],
    ["Wir fliegen nach Istanbul.", "İstanbul'a uçuyoruz.", "Şehir: nach."],
    ["Er geht zum Arzt.", "Doktora gidiyor.", "zu + dem → zum."],
    ["Ich bin beim Arzt.", "Doktordayım.", "bei + dem → beim."],
    ["Sie kommt aus der Türkei.", "Türkiye'den geliyor.", "Köken: aus."],
    ["Ich komme gerade vom Arzt.", "Doktordan geliyorum.", "von + dem → vom."],
    ["Die Kinder sind in der Schule.", "Çocuklar okulda.", "in + Dativ."],
    ["Ich gehe jetzt nach Hause.", "Şimdi eve gidiyorum.", "nach Hause."],
    ["Heute bleibe ich zu Hause.", "Bugün evde kalıyorum.", "zu Hause."],
    ["Sie wohnt bei ihren Eltern.", "Anne ve babasının yanında yaşıyor.", "bei + kişi."],
    ["Wir fahren in die Schweiz.", "İsviçre'ye gidiyoruz.", "Artikelli ülke: in die."]
  ],
  cmp: [
    ["nach Hause / zu Hause", [["Ich gehe nach Hause.", "Eve gidiyorum."], ["Ich bin zu Hause.", "Evdeyim."]], "Yön: nach Hause; konum: zu Hause."],
    ["zu / bei / von", [["Ich gehe zum Arzt.", "Doktora gidiyorum."], ["Ich bin beim Arzt.", "Doktordayım."], ["Ich komme vom Arzt.", "Doktordan geliyorum."]], "Kişi ve kurum için üçlü: zu → bei → von."],
    ["nach / in die", [["Ich fahre nach Polen.", "Polonya'ya gidiyorum."], ["Ich fahre in die Türkei.", "Türkiye'ye gidiyorum."]], "Artikelsiz ülke nach; artikelli ülke (die Türkei, die Schweiz) in die."]
  ],
  err: [
    ["Ich fahre nach der Arbeit. (işe gitmek)", "Ich fahre zur Arbeit.", "İşe: zu."],
    ["Ich gehe zu Hause.", "Ich gehe nach Hause.", "Yön: nach Hause."],
    ["Ich bin bei Hause.", "Ich bin zu Hause.", "Evde: zu Hause."],
    ["Ich fahre nach die Türkei.", "Ich fahre in die Türkei.", "Artikelli ülke: in die."]
  ],
  mem: [["rule", "Başlangıç ipucu: şehre / artikelsiz ülkeye nach, kişiye ve kuruma zu, bir yerin içine in. Seçimi yer türü kadar ne anlatmak istediğin de belirler: zur Schule gehen (okula gitmek) ve in die Schule gehen (okula gitmek; okula başlamak / içeri girmek) ikisi de doğrudur."], ["image", "Doktor üçlüsü: zum Arzt (gidiyorum) → beim Arzt (oradayım) → vom Arzt (dönüyorum)."]],
  q: [
    gap("Ich fahre ___ Arbeit.", "zu + der", ["zur"], "zu + der → zur.", { "nach der": "İşe: zur Arbeit." }),
    gap("Wir fliegen ___ Istanbul.", "şehir", ["nach"], "Şehir: nach.", { zu: "Şehir adıyla nach." }),
    gap("Er geht ___ Arzt.", "zu + dem", ["zum"], "zum Arzt."),
    gap("Ich bin ___ Arzt.", "bei + dem", ["beim"], "Konum: beim Arzt."),
    gap("Ich gehe jetzt ___ Hause.", "yön", ["nach"], "Yön: nach Hause.", { zu: "zu Hause 'evde' demektir; yön: nach Hause." }),
    gap("Heute bleibe ich ___ Hause.", "konum", ["zu"], "Konum: zu Hause."),
    mc("'Türkiye'ye gidiyoruz.' hangisi?", ["Wir fahren in die Türkei.", "Wir fahren nach Türkei.", "Wir fahren zur Türkei."], 0, "Artikelli ülke: in die.", { 1: "Türkei artikelli bir ülkedir: in die Türkei." }),
    mc("'Doktordan geliyorum.' hangisi?", ["Ich komme vom Arzt.", "Ich komme aus dem Arzt.", "Ich komme beim Arzt."], 0, "Kişiden geliş: von."),
    ord("Sıraya koy: Anne ve babasının yanında yaşıyor.", ["sie", "wohnt", "bei", "ihren", "Eltern"], ["Sie wohnt bei ihren Eltern."], "bei + kişi (Dativ)."),
    fix("Ich bin bei Hause.", ["Ich bin zu Hause."], "zu Hause."),
    fix("Ich fahre nach die Schweiz.", ["Ich fahre in die Schweiz."], "Artikelli ülke: in die."),
    tl("Çocuklar okulda.", ["Die Kinder sind in der Schule."], "in + Dativ."),
    tl("Türkiye'den geliyor. (o, kadın)", ["Sie kommt aus der Türkei."], "aus der Türkei.")
  ],
  prod: [
    ["writing", "Bir gününde nerelere gidiyorsun? Beş cümle: zur Arbeit, zum Supermarkt, nach Hause, bei …, vom …", "Am Morgen fahre ich zur Arbeit. Mittags gehe ich zum Bäcker. Nach der Arbeit gehe ich zum Supermarkt. Dann hole ich meinen Sohn bei meiner Mutter ab. Um sechs komme ich nach Hause.", "Sabah işe giderim. Öğlen fırına giderim. İşten sonra süpermarkete giderim. Sonra oğlumu annemden alırım. Altıda eve gelirim.", ["zu / nach / bei doğru", "Birleşmeler (zum, zur)", "Beş cümle"]],
    ["speaking", "Telefonda nerede olduğunu, nereye gittiğini ve nereden geldiğini söyle.", "Ich komme gerade vom Arzt. Jetzt gehe ich zur Apotheke und dann nach Hause. In einer Stunde bin ich zu Hause.", "Doktordan geliyorum. Şimdi eczaneye, sonra eve gidiyorum. Bir saat sonra evdeyim.", ["von / zu / nach doğru", "nach Hause / zu Hause", "Akıcı anlatım"]]
  ],
  rev: [["recall", "İşe gidiyorum.", "Ich fahre zur Arbeit."], ["recognition", "Doktordayım.", "Ich bin beim Arzt."], ["production", "Türkiye'ye gidiyoruz.", "Wir fahren in die Türkei."], ["contrast", "Eve gidiyorum. / Evdeyim.", "Ich gehe nach Hause. / Ich bin zu Hause."]]
});
