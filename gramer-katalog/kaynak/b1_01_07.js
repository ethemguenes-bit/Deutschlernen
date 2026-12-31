// B1-01 … B1-07
L({ id: "B1-01", cv: 4, related: ["A2-03", "A2-04", "B1-02"], src: "Präteritum",
  sub: ["zayıf fiiller: -te", "güçlü fiiller: ünlü değişimi", "karışık fiiller: dachte, brachte, wusste", "ich / er/sie/es ekin yok", "yazıda Präteritum, konuşmada Perfekt"],
  goals: ["Sık kullanılan güçlü ve karışık fiillerin Präteritum biçimlerini tanır ve kullanır.", "ich ve er/sie/es biçimlerinin aynı olduğunu uygular (güçlü fiilde eksiz: ich kam, er kam; karışık fiilde -te: ich brachte, er brachte).", "Yazılı anlatımda (hikâye, rapor) Präteritum, günlük konuşmada Perfekt seçer."],
  rules: [
    ["Zayıf fiiller", "Kök + -te + kişi eki. Kök -t/-d ile bitiyorsa -ete.", "machen → machte · arbeiten → arbeitete", "ich machte, du machtest, er machte, wir machten, ihr machtet, sie machten."],
    ["Güçlü fiiller", "Kökün ünlüsü değişir, -te eklenmez. ich ve er/sie/es biçiminde ek yoktur.", "kommen → kam · gehen → ging · sehen → sah", "wir kamen, ihr kamt, sie kamen. Biçimler ezberlenir; Partizip II ile birlikte öğrenmek kolaylaştırır."],
    ["Karışık fiiller ve kullanım", "Hem ünlü değişir hem -te alır: denken → dachte, bringen → brachte, wissen → wusste, kennen → kannte. Präteritum yazılı anlatıda (hikâye, haber, rapor) yaygındır. Gündelik konuşmada Perfekt çok yaygındır; sein, haben ve modallarda, ayrıca dachte, wusste, fand, gab, ging gibi bazı sık fiillerde konuşmada da Präteritum duyulur. Seçimi bağlam ve bölge de etkiler (kuzeyde konuşmada Präteritum daha sık).", "Er dachte an sie. · Ich wusste es nicht.", "Masal, roman, haber ve raporlarda Präteritum çok sık görülür."]
  ],
  tables: [["Sık güçlü ve karışık fiiller", ["Mastar", "Präteritum (er)", "Partizip II"], [["gehen", "ging", "ist gegangen"], ["kommen", "kam", "ist gekommen"], ["sehen", "sah", "hat gesehen"], ["finden", "fand", "hat gefunden"], ["bleiben", "blieb", "ist geblieben"], ["schreiben", "schrieb", "hat geschrieben"], ["sprechen", "sprach", "hat gesprochen"], ["nehmen", "nahm", "hat genommen"], ["geben", "gab", "hat gegeben"], ["fahren", "fuhr", "ist gefahren"], ["denken", "dachte", "hat gedacht"], ["wissen", "wusste", "hat gewusst"]]]],
  ex: [
    ["Gestern kam mein Bruder zu Besuch.", "Dün kardeşim ziyarete geldi.", "kommen → kam."],
    ["Wir gingen am Abend ins Kino.", "Akşam sinemaya gittik.", "gehen → ging; wir gingen."],
    ["Sie schrieb ihrer Mutter einen langen Brief.", "Annesine uzun bir mektup yazdı.", "schreiben → schrieb."],
    ["Der Zug fuhr pünktlich ab.", "Tren zamanında kalktı.", "abfahren → fuhr … ab."],
    ["Ich wusste die Antwort nicht.", "Cevabı bilmiyordum.", "Karışık: wusste."],
    ["Er dachte lange über das Angebot nach.", "Teklif üzerine uzun süre düşündü.", "nachdenken → dachte … nach."],
    ["Es war einmal ein König, der hatte drei Töchter.", "Bir zamanlar üç kızı olan bir kral varmış.", "Masal dili: Präteritum."],
    ["Wir arbeiteten bis spät in die Nacht.", "Gece geç saatlere kadar çalıştık.", "arbeiten → arbeitete."],
    ["Plötzlich stand ein Mann vor der Tür.", "Birden kapının önünde bir adam belirdi.", "stehen → stand."],
    ["Sie nahm ihre Tasche und ging.", "Çantasını aldı ve gitti.", "nehmen → nahm."],
    ["Die Polizei fand das Auto im Wald.", "Polis arabayı ormanda buldu.", "Haber dili: fand."]
  ],
  cmp: [
    ["Konuşma / yazı", [["Ich bin gestern nach Hause gegangen.", "Dün eve gittim. (konuşma)"], ["Er ging nach Hause.", "Eve gitti. (hikâye)"]], "Anlam aynı; Perfekt konuşmada, Präteritum yazıda daha yaygındır. Bu bir eğilimdir, hata ölçütü değil."],
    ["Zayıf / güçlü", [["Er kaufte ein Brot.", "Bir ekmek aldı."], ["Er nahm ein Brot.", "Bir ekmek aldı (eline)."]], "kaufen → kaufte (-te); nehmen → nahm (ünlü değişimi, ek yok)."]
  ],
  err: [
    ["Er kamte gestern.", "Er kam gestern.", "Güçlü fiil -te almaz."],
    ["Ich ginge ins Kino. (geçmiş anlamında)", "Ich ging ins Kino.", "ich biçiminde ek yok; ginge Konjunktiv II'dir.", "context"],
    ["Sie denkte an ihn.", "Sie dachte an ihn.", "Karışık fiil: dachte."],
    ["Wir wussten es nicht und gingten nach Hause.", "Wir wussten es nicht und gingen nach Hause.", "gehen → gingen."]
  ],
  mem: [["rule", "Güçlü fiilde ich ve er aynıdır ve çıplaktır: ich kam, er kam."], ["image", "Hikâye anlatırken Präteritum bir masal kitabı gibi: Es war einmal …"]],
  q: [
    gap("Gestern ___ mein Bruder zu Besuch. (kommen)", "Präteritum", ["kam"], "kommen → kam.", { kommte: "Güçlü fiil: kam." }),
    gap("Wir ___ am Abend ins Kino. (gehen)", "Präteritum", ["gingen"], "gehen → gingen."),
    gap("Ich ___ die Antwort nicht. (wissen)", "Präteritum", ["wusste"], "Karışık fiil: wusste.", { wisste: "wissen → wusste." }),
    gap("Sie ___ ihrer Mutter einen Brief. (schreiben)", "Präteritum", ["schrieb"], "schreiben → schrieb."),
    gap("Er ___ lange über das Angebot nach. (nachdenken)", "Präteritum", ["dachte"], "dachte … nach."),
    gap("Wir ___ bis spät in die Nacht. (arbeiten)", "Präteritum", ["arbeiteten"], "-ete: arbeiteten."),
    mc("'fahren' fiilinin Präteritum'u (er) hangisi?", ["fuhr", "fahrte", "fohr"], 0, "fahren → fuhr."),
    mc("Hangisi karışık fiildir (ünlü değişir + -te)?", ["bringen → brachte", "singen → sang", "spielen → spielte"], 0, "brachte: hem ünlü değişimi hem -te."),
    tr("Präteritum'a çevir.", "Sie hat ihre Tasche genommen.", ["Sie nahm ihre Tasche."], "nehmen → nahm."),
    tr("Präteritum'a çevir.", "Die Polizei hat das Auto gefunden.", ["Die Polizei fand das Auto."], "finden → fand."),
    fix("Er kamte gestern zu spät.", ["Er kam gestern zu spät."], "kam."),
    fix("Sie denkte oft an ihre Heimat.", ["Sie dachte oft an ihre Heimat."], "dachte."),
    tl("Tren zamanında kalktı.", ["Der Zug fuhr pünktlich ab."], "fuhr … ab.", null, "Almancaya çevir (Präteritum ile).")
  ],
  prod: [
    ["writing", "Bir anı yaz (5–6 cümle, Präteritum): Türkiye'den Almanya'ya ilk gelişin ya da ilk iş günün.", "Im März 2019 kam ich nach Deutschland. Ich sprach kaum Deutsch und kannte niemanden. Am ersten Tag fuhr ich mit dem Bus in die Stadt. Ich fand das Amt nicht und fragte eine Frau. Sie half mir sehr freundlich.", "Mart 2019'da Almanya'ya geldim. Neredeyse hiç Almanca konuşmuyordum ve kimseyi tanımıyordum. İlk gün otobüsle şehre gittim. Daireyi bulamadım ve bir kadına sordum. Bana çok nazikçe yardım etti.", ["Güçlü fiillerin Präteritum'u", "ich / er eksiz", "Akıcı anlatım"]],
    ["speaking", "Kısa bir masal ya da fıkra anlat (Präteritum ile).", "Es war einmal ein armer Bauer. Er hatte nur eine Kuh. Eines Tages ging er auf den Markt und traf einen alten Mann. Der Mann gab ihm drei Bohnen.", "Bir zamanlar fakir bir çiftçi varmış. Sadece bir ineği varmış. Bir gün pazara gitmiş ve yaşlı bir adamla karşılaşmış. Adam ona üç fasulye vermiş.", ["Masal dili", "ging, traf, gab", "Sıralı anlatım"]]
  ],
  rev: [["recall", "Dün kardeşim ziyarete geldi.", "Gestern kam mein Bruder zu Besuch."], ["recognition", "Cevabı bilmiyordum.", "Ich wusste die Antwort nicht."], ["production", "Çantasını aldı ve gitti.", "Sie nahm ihre Tasche und ging."], ["contrast", "Bir ekmek satın aldı. / Bir ekmek aldı (eline).", "Er kaufte ein Brot. / Er nahm ein Brot."]]
});

L({ id: "B1-02", cv: 3, related: ["B1-01", "A2-02", "B1-22"], src: "Plusquamperfekt",
  sub: ["hatte / war + Partizip II", "geçmişin geçmişi", "nachdem + Plusquamperfekt", "haben / sein seçimi", "Türkçe '-mişti'"],
  goals: ["Plusquamperfekt'i hatte/war + Partizip II ile kurar.", "Geçmişteki iki olaydan daha önce olanı Plusquamperfekt ile anlatır.", "nachdem yan cümlesinde Plusquamperfekt, ana cümlede Präteritum kullanır."],
  rules: [
    ["Kuruluş", "haben veya sein'ın Präteritum'u + Partizip II. haben / sein seçimi Perfekt'teki gibidir.", "Ich hatte gegessen. · Er war gegangen.", "Türkçedeki '-mişti / -dıydı' ile karşılaştırılabilir: yemiştim, gitmişti."],
    ["Anlam", "Geçmişteki bir başvuru noktasından önce olanı gösterir: bitmiş bir olay ya da o ana kadar sürmüş bir durum: Sie hatte schon zwei Stunden gewartet, als der Bus endlich kam.", "Als ich ankam, war der Zug schon abgefahren.", "Başka bir geçmiş olaya göre önceliği gösterir; o olay her zaman aynı cümlede söylenmez, bağlamdan da anlaşılabilir."],
    ["nachdem", "Standart dilde nachdem cümlesi ana cümleden bir zaman basamağı öncedir: ana cümle Präteritum ise nachdem cümlesi Plusquamperfekt; ana cümle Präsens ise Perfekt. İki tarafın da Perfekt olduğu konuşma cümleleri de görülür: Nachdem sie den Brief gelesen hat, hat sie ihn weggeworfen. Önceliği nachdem zaten gösterir; bu eşleşme yazıda ve sınavda güvenli seçimdir.", "Nachdem er gegessen hatte, ging er spazieren.", "Ayrıntı: B1-22."]
  ],
  tables: [["Çekim", ["Kişi", "haben", "sein"], [["ich", "hatte gearbeitet", "war gekommen"], ["du", "hattest gearbeitet", "warst gekommen"], ["er/sie/es", "hatte gearbeitet", "war gekommen"], ["wir", "hatten gearbeitet", "waren gekommen"], ["ihr", "hattet gearbeitet", "wart gekommen"], ["sie/Sie", "hatten gearbeitet", "waren gekommen"]]]],
  ex: [
    ["Als ich ankam, war der Zug schon abgefahren.", "Vardığımda tren çoktan kalkmıştı.", "Önce tren kalktı, sonra ben vardım."],
    ["Ich hatte schon gegessen, deshalb hatte ich keinen Hunger.", "Zaten yemiştim, bu yüzden aç değildim.", "hatte gegessen."],
    ["Nachdem sie die Prüfung bestanden hatte, feierte sie mit Freunden.", "Sınavı geçtikten sonra arkadaşlarıyla kutladı.", "nachdem + Plusquamperfekt."],
    ["Er war noch nie in Berlin gewesen.", "Daha önce hiç Berlin'de bulunmamıştı.", "sein + gewesen."],
    ["Wir hatten das Hotel vorher gebucht.", "Oteli önceden ayırtmıştık.", "vorher."],
    ["Sie war schon eingeschlafen, als ich nach Hause kam.", "Eve geldiğimde çoktan uyumuştu.", "einschlafen: sein."],
    ["Ich hatte meinen Schlüssel vergessen und konnte nicht rein.", "Anahtarımı unutmuştum ve içeri giremedim.", "Neden: önceki olay."],
    ["Nachdem wir gefrühstückt hatten, fuhren wir los.", "Kahvaltı ettikten sonra yola çıktık.", "fuhren … los: Präteritum."],
    ["Der Film hatte schon begonnen.", "Film çoktan başlamıştı.", "beginnen: haben."],
    ["Sie hatten sich vorher nie gesehen.", "Daha önce hiç görüşmemişlerdi.", "Dönüşlü."]
  ],
  cmp: [
    ["Perfekt / Plusquamperfekt", [["Der Zug ist abgefahren.", "Tren kalktı."], ["Der Zug war schon abgefahren, als ich kam.", "Ben geldiğimde tren çoktan kalkmıştı."]], "Plusquamperfekt başka bir geçmiş olaya göre öncelik bildirir."],
    ["Olay sırası", [["Ich aß, nachdem ich gekocht hatte.", "Yemeği pişirdikten sonra yedim."], ["Ich kochte, nachdem ich eingekauft hatte.", "Alışveriş yaptıktan sonra yemek pişirdim."]], "nachdem cümlesindeki olay her zaman öncekidir."]
  ],
  err: [
    ["Nachdem er gegessen hat, ging er.", "Nachdem er gegessen hatte, ging er.", "Standart dilde Präteritum ana cümleyle nachdem + Plusquamperfekt (hat + Präteritum karışımı yazıda hatalı sayılır)."],
    ["Als ich kam, hatte der Zug schon abgefahren.", "Als ich kam, war der Zug schon abgefahren.", "abfahren sein alır."],
    ["Ich hatte gestern ins Kino gegangen.", "Ich bin gestern ins Kino gegangen.", "Tek olayda Perfekt; gehen sein alır."],
    ["Nachdem sie angekommen war, sie rief mich an.", "Nachdem sie angekommen war, rief sie mich an.", "Yan cümle başta: fiil + özne."]
  ],
  mem: [["rule", "Perfekt'teki yardımcıyı bir adım geri at: hat → hatte, ist → war."], ["image", "İki geçmiş olay bir merdiven: alt basamak Plusquamperfekt."]],
  q: [
    gap("Als ich ankam, ___ der Zug schon abgefahren.", "sein", ["war"], "abfahren: sein → war.", { hatte: "abfahren sein alır: war." }),
    gap("Ich ___ schon gegessen.", "haben", ["hatte"], "hatte gegessen."),
    gap("Nachdem sie die Prüfung bestanden ___, feierte sie.", "yardımcı fiil", ["hatte"], "nachdem + hatte."),
    gap("Er war noch nie in Berlin ___.", "Partizip II", ["gewesen"], "sein → gewesen."),
    gap("Sie war schon ___, als ich kam. (einschlafen)", "Partizip II", ["eingeschlafen"], "eingeschlafen."),
    mc("'Kahvaltı ettikten sonra yola çıktık.' hangisi?", ["Nachdem wir gefrühstückt hatten, fuhren wir los.", "Nachdem wir gefrühstückt haben, fuhren wir los.", "Nachdem wir frühstückten, wir fuhren los."], 0, "nachdem + Plusquamperfekt; ana cümle V2.", { 1: "Standart dilde Präteritum ana cümleyle nachdem cümlesinde Plusquamperfekt gerekir.", 2: "Ana cümlede fiil önce: fuhren wir." }),
    mc("Hangisi Plusquamperfekt?", ["Wir hatten das Hotel gebucht.", "Wir haben das Hotel gebucht.", "Wir buchten das Hotel."], 0, "hatte + Partizip II."),
    ord("Sıraya koy: Vardığımda tren çoktan kalkmıştı.", ["war", "der", "Zug", "schon", "abgefahren"], ["Als ich ankam, war der Zug schon abgefahren."], "Yan cümle başta: fiil + özne.", "Als ich ankam, "),
    tr("nachdem ile birleştir (önce: essen).", "Er aß. Danach ging er spazieren.", ["Nachdem er gegessen hatte, ging er spazieren.", "Er ging spazieren, nachdem er gegessen hatte."], "nachdem + hatte gegessen."),
    tr("Plusquamperfekt'e çevir.", "Der Film beginnt.", ["Der Film hatte begonnen."], "hatte begonnen."),
    fix("Nachdem er gegessen hat, ging er.", ["Nachdem er gegessen hatte, ging er."], "hatte."),
    fix("Als ich kam, hatte der Zug schon abgefahren.", ["Als ich kam, war der Zug schon abgefahren."], "war."),
    tl("Anahtarımı unutmuştum.", ["Ich hatte meinen Schlüssel vergessen.", "Ich hatte den Schlüssel vergessen."], "hatte vergessen.")
  ],
  prod: [
    ["writing", "Kötü geçen bir günü anlat: Präteritum ve Plusquamperfekt'i birlikte kullan (nachdem, als … schon).", "Als ich zum Bahnhof kam, war mein Zug schon abgefahren. Ich hatte am Abend vorher den Wecker nicht gestellt. Nachdem ich eine Stunde gewartet hatte, nahm ich den nächsten Zug. Im Büro hatte das Meeting schon begonnen.", "İstasyona vardığımda trenim çoktan kalkmıştı. Bir önceki akşam alarmı kurmamıştım. Bir saat bekledikten sonra bir sonraki trene bindim. Ofiste toplantı çoktan başlamıştı.", ["hatte / war doğru", "Olay sırası açık", "nachdem + Plusquamperfekt"]],
    ["speaking", "Almanya'ya gelmeden önce neleri yapmış, neleri yapmamıştın?", "Bevor ich nach Deutschland kam, hatte ich schon ein bisschen Deutsch gelernt. Ich war aber noch nie in Europa gewesen und hatte nie Schnee gesehen.", "Almanya'ya gelmeden önce biraz Almanca öğrenmiştim. Ama daha önce hiç Avrupa'da bulunmamıştım ve hiç kar görmemiştim.", ["Plusquamperfekt", "noch nie / schon", "Doğal anlatım"]]
  ],
  rev: [["recall", "Vardığımda tren çoktan kalkmıştı.", "Als ich ankam, war der Zug schon abgefahren."], ["recognition", "Zaten yemiştim.", "Ich hatte schon gegessen."], ["production", "Kahvaltı ettikten sonra yola çıktık.", "Nachdem wir gefrühstückt hatten, fuhren wir los."], ["contrast", "Tren kalktı. / Tren çoktan kalkmıştı.", "Der Zug ist abgefahren. / Der Zug war schon abgefahren."]]
});

L({ id: "B1-03", cv: 2, related: ["A1-21", "A2-12", "B1-18"], src: "Futur I",
  sub: ["Präsens + zaman zarfı", "werden + mastar (sonda)", "tahmin: wird wohl …", "söz ve kararlılık", "werden'in çekimi"],
  goals: ["Geleceği çoğunlukla Präsens + zaman zarfıyla anlatır (Morgen fahre ich nach Köln).", "Futur I'i werden + mastar ile kurar ve tahmin, söz, kararlılık için kullanır.", "werden'in üç görevini ayırt etmeye başlar: olmak, Futur, Passiv (B1-18)."],
  rules: [
    ["Präsens ile gelecek", "Zaman belliyse Almanca geleceği çoğu zaman Präsens ile anlatır.", "Nächste Woche fliege ich nach Izmir.", "morgen, nächste Woche, im Sommer, bald gibi zarflar yeterlidir."],
    ["Futur I", "werden (çekimli, 2. sırada) + mastar (sonda).", "Ich werde dich anrufen.", "ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden."],
    ["Kullanım", "Tahmin ve varsayım (wohl, sicher, bestimmt ile), söz, kararlılık, resmî duyuru.", "Er wird wohl krank sein.", "wohl + Futur: şimdiye dair tahmin de olabilir: 'herhalde hastadır'."]
  ],
  tables: [["Gelecek anlatımı", ["Amaç", "Örnek"], [["Plan (zaman belli)", "Morgen besuche ich meine Tante."], ["Söz", "Ich werde dir helfen, versprochen."], ["Kararlılık", "Ich werde nicht mehr rauchen!"], ["Tahmin", "Es wird morgen regnen."], ["Şimdiye dair varsayım", "Sie wird wohl noch im Büro sein."]]]],
  ex: [
    ["Morgen fahre ich nach Köln.", "Yarın Köln'e gidiyorum.", "Präsens + morgen."],
    ["Ich werde dich morgen anrufen.", "Seni yarın arayacağım.", "werde … anrufen."],
    ["Es wird bald regnen.", "Yakında yağmur yağacak.", "Tahmin."],
    ["Er wird wohl krank sein.", "Herhalde hasta.", "Şimdiye dair varsayım."],
    ["Wir werden das Problem lösen.", "Sorunu çözeceğiz.", "Kararlılık."],
    ["Nächstes Jahr mache ich die B1-Prüfung.", "Seneye B1 sınavına gireceğim.", "Präsens + nächstes Jahr."],
    ["Wirst du am Wochenende arbeiten?", "Hafta sonu çalışacak mısın?", "Soru: Wirst du …?"],
    ["Das wird nicht einfach sein.", "Bu kolay olmayacak.", "wird … sein."],
    ["Der Zug wird in wenigen Minuten eintreffen.", "Tren birkaç dakika içinde varacak.", "Resmî duyuru."],
    ["Sie werden sicher bald kommen.", "Mutlaka yakında gelirler.", "sicher + Futur."]
  ],
  cmp: [
    ["Präsens / Futur", [["Morgen arbeite ich.", "Yarın çalışıyorum."], ["Morgen werde ich arbeiten.", "Yarın çalışacağım."]], "Anlam neredeyse aynı; Präsens daha doğal, Futur daha vurgulu."],
    ["werden: üç görev", [["Er wird Arzt.", "Doktor oluyor."], ["Er wird kommen.", "Gelecek."], ["Das Haus wird gebaut.", "Ev inşa ediliyor."]], "werden + isim/sıfat: olmak; + mastar: Futur; + Partizip II: Passiv."]
  ],
  err: [
    ["Ich werde morgen anrufen dich.", "Ich werde dich morgen anrufen.", "Mastar sonda."],
    ["Er werdet kommen.", "Er wird kommen.", "er wird."],
    ["Ich werde gehe nach Hause.", "Ich werde nach Hause gehen.", "werden + mastar."],
    ["Du wirdst es schaffen.", "Du wirst es schaffen.", "du wirst."]
  ],
  mem: [["rule", "Zaman belliyse Präsens yeter; söz ve tahmin için werden."], ["image", "werden + mastar: werden önde kapıyı açar, mastar sonda kapıyı kapatır."]],
  q: [
    gap("Ich ___ dich morgen anrufen.", "werden", ["werde"], "ich werde."),
    gap("Es ___ bald regnen.", "werden", ["wird"], "es wird."),
    gap("___ du am Wochenende arbeiten?", "werden", ["Wirst"], "du wirst.", { Wirdst: "du wirst." }),
    gap("Er wird wohl krank ___.", "mastar", ["sein"], "wird … sein."),
    gap("Wir ___ das Problem lösen.", "werden", ["werden"], "wir werden."),
    mc("'Yarın Köln'e gidiyorum.' en doğal hangisi?", ["Morgen fahre ich nach Köln.", "Morgen werde ich nach Köln fahre.", "Morgen fahre ich nach Köln werden."], 0, "Präsens + zaman zarfı.", { 1: "werden + mastar: fahren.", 2: "Bu yapı yok." }),
    mc("'Er wird Lehrer.' ne demek?", ["Öğretmen oluyor.", "Öğretmenlik yapacak (tahmin).", "Öğretmen tarafından …"], 0, "werden + isim: olmak."),
    ord("Sıraya koy: Bu kolay olmayacak.", ["das", "wird", "nicht", "einfach", "sein"], ["Das wird nicht einfach sein."], "wird … sein."),
    tr("Futur I'e çevir.", "Ich helfe dir.", ["Ich werde dir helfen."], "werde … helfen."),
    tr("Futur I'e çevir.", "Sie kommen bald.", ["Sie werden bald kommen."], "werden … kommen."),
    fix("Ich werde morgen anrufen dich.", ["Ich werde dich morgen anrufen."], "Mastar sonda."),
    fix("Du wirdst es schaffen.", ["Du wirst es schaffen."], "wirst."),
    tl("Herhalde hasta. (o, erkek)", ["Er wird wohl krank sein.", "Er ist wohl krank.", "Er ist wahrscheinlich krank."], "wohl + Futur.")
  ],
  prod: [
    ["writing", "Gelecek yıl için planlarını ve bir sözünü yaz: Präsens + zarf ve werden.", "Nächstes Jahr mache ich die B1-Prüfung. Im Sommer fliege ich mit meiner Familie in die Türkei. Ich werde jeden Tag eine halbe Stunde Deutsch lernen, das verspreche ich mir.", "Seneye B1 sınavına gireceğim. Yazın ailemle Türkiye'ye uçuyorum. Her gün yarım saat Almanca çalışacağım, bunu kendime söz veriyorum.", ["Präsens + zaman", "werden + mastar sonda", "Söz / plan ayrımı"]],
    ["speaking", "Bir arkadaşın neden gelmediğini tahmin et (wohl, sicher + werden).", "Ayşe ist noch nicht da. Sie wird wohl im Stau stehen. Oder sie wird ihren Termin vergessen haben … Nein, sie wird sicher gleich kommen.", "Ayşe hâlâ gelmedi. Herhalde trafikte. Ya da randevuyu unutmuştur … Hayır, mutlaka birazdan gelir.", ["wohl / sicher + Futur", "Tahmin dili", "Doğal konuşma"]]
  ],
  rev: [["recall", "Seni yarın arayacağım.", "Ich werde dich morgen anrufen."], ["recognition", "Herhalde hasta.", "Er wird wohl krank sein."], ["production", "Seneye B1 sınavına gireceğim.", "Nächstes Jahr mache ich die B1-Prüfung."], ["contrast", "Doktor oluyor. / Gelecek.", "Er wird Arzt. / Er wird kommen."]]
});

L({ id: "B1-04", cv: 5, related: ["A2-07", "B1-05", "B1-06"], src: "Genitiv",
  sub: ["des / der / des / der", "eril ve nötr: -s / -es", "özel isimler: Annas Auto", "von + Dativ (konuşma)", "wessen?"],
  goals: ["Genitiv artikellerini (des, der, eines, einer) ve eril/nötr isimlerdeki -(e)s ekini kullanır.", "Özel isimlerde Genitiv -s ile aitlik kurar (Peters Bruder).", "Konuşmada sık görülen von + Dativ alternatifini tanır."],
  rules: [
    ["Artikel", "Eril ve nötr: des / eines + isim-(e)s (des Vaters, des Kindes); zayıf eril isimler -(e)n alır: des Studenten (B1-07); birkaç karma isim -ns: des Namens. Dişil: der / einer + isim (eksiz): der Frau. Çoğul: der + isim (eksiz): der Kinder; belirsiz çoğulda ein yoktur: meiner Kinder, guter Kinder.", "das Auto des Vaters · die Tasche der Frau", "Tek heceli isimler genellikle -es alır: des Mannes, des Kindes; çok heceliler -s: des Lehrers."],
    ["Özel isimler", "İsme -s eklenir ve isim öne gelir; kesme işareti yok: Annas Auto. İsim yazıda s sesiyle bitiyorsa (-s, -ss, -ß, -x, -z, -tz, -ce) ve artikel yoksa -s yerine kesme işareti konur: Hans' Hund, Max' Auto, Beatrice' Mann.", "Annas Auto · Peters Bruder · Hans' Hund", "Türkçe 'Anna'nın arabası' gibi."],
    ["Kullanım", "Genitiv yazı dilinde ve resmî dilde yaygındır. Konuşmada çoğu zaman von + Dativ kullanılır.", "das Auto von meinem Vater", "Soru: Wessen Auto ist das? (Kimin arabası?)"]
  ],
  tables: [["Genitiv", ["", "Eril", "Dişil", "Nötr", "Çoğul"], [["belirli", "des Mannes", "der Frau", "des Kindes", "der Kinder"], ["belirsiz", "eines Mannes", "einer Frau", "eines Kindes", "—"], ["iyelik", "meines Vaters", "meiner Mutter", "meines Kindes", "meiner Eltern"]]]],
  ex: [
    ["Das ist das Auto meines Vaters.", "Bu babamın arabası.", "meines Vaters."],
    ["Die Tasche der Frau ist rot.", "Kadının çantası kırmızı.", "der Frau."],
    ["Der Name des Kindes ist Elif.", "Çocuğun adı Elif.", "des Kindes."],
    ["Annas Bruder wohnt in Hamburg.", "Anna'nın kardeşi Hamburg'da oturuyor.", "Özel isim + s."],
    ["Die Zimmer der Wohnung sind hell.", "Dairenin odaları aydınlık.", "der Wohnung."],
    ["Das ist die Meinung des Lehrers.", "Bu öğretmenin görüşü.", "des Lehrers."],
    ["Wessen Schlüssel ist das?", "Bu kimin anahtarı?", "wessen."],
    ["Am Ende des Tages war ich müde.", "Günün sonunda yorgundum.", "des Tages."],
    ["Die Eltern meiner Freundin kommen aus Ankara.", "Kız arkadaşımın anne ve babası Ankara'dan.", "meiner Freundin."],
    ["Das ist das Haus von meinem Onkel.", "Bu amcamın evi. (konuşma)", "von + Dativ."],
    ["Die Kosten des Kurses sind gestiegen.", "Kursun maliyeti arttı.", "des Kurses."]
  ],
  cmp: [
    ["Genitiv / von + Dativ", [["das Auto meines Bruders", "kardeşimin arabası (yazı)"], ["das Auto von meinem Bruder", "kardeşimin arabası (konuşma)"]], "Anlam aynı; Genitiv daha resmî."],
    ["Eril / dişil", [["das Büro des Chefs", "patronun ofisi"], ["das Büro der Chefin", "patron hanımın ofisi"]], "Eril: des + -s; dişil: der, eksiz."]
  ],
  err: [
    ["das Auto des Vater", "das Auto des Vaters", "Eril Genitiv: -s eki."],
    ["die Tasche des Frau", "die Tasche der Frau", "Dişil: der."],
    ["Anna's Auto", "Annas Auto", "Genitiv -s isme kesme işaretsiz eklenir. Kesme işareti yalnızca s, ß, x, z ile biten isimlerde -s yerine konur: Hans' Auto."],
    ["die Tasche der Fraus", "die Tasche der Frau", "Dişil isim ek almaz."]
  ],
  mem: [["rule", "Eril ve nötr (güçlü) çift işaret: des … -s. Dişil ve çoğul tek işaret: der. n-isimler hariç: des Studenten."], ["image", "Genitiv bir ip: das Auto ← des Vaters (arkadaki sahibi gösterir)."]],
  q: [
    gap("Das ist das Auto meines ___. (Vater)", "Genitiv", ["Vaters"], "meines Vaters.", { Vater: "Eril Genitiv: -s." }),
    gap("Die Tasche ___ Frau ist rot.", "artikel", ["der"], "Dişil: der.", { des: "Frau dişil: der." }),
    gap("Der Name ___ Kindes ist Elif.", "artikel", ["des"], "Nötr: des."),
    gap("Am Ende des ___ war ich müde. (Tag)", "Genitiv", ["Tages", "Tags"], "Tek heceli isimde çoğunlukla -es: Tages (Tags da doğru)."),
    gap("___ Schlüssel ist das?", "kimin", ["Wessen"], "wessen."),
    mc("Doğru olan hangisi?", ["Annas Bruder", "Anna's Bruder", "Bruder Annas'"], 0, "Genitiv -s kesme işaretsiz eklenir: Annas Bruder."),
    mc("'öğretmenin görüşü' hangisi?", ["die Meinung des Lehrers", "die Meinung der Lehrer", "die Meinung des Lehrer"], 0, "des Lehrers.", { 1: "der Lehrer çoğul 'öğretmenlerin' demek." }),
    ord("Sıraya koy: Kız arkadaşımın anne ve babası Ankara'dan.", ["die", "Eltern", "meiner", "Freundin", "kommen", "aus", "Ankara"], ["Die Eltern meiner Freundin kommen aus Ankara."], "meiner Freundin."),
    tr("Genitiv'e çevir.", "das Haus von meinem Onkel", ["das Haus meines Onkels"], "meines Onkels."),
    tr("Genitiv'e çevir.", "die Zimmer von der Wohnung", ["die Zimmer der Wohnung"], "der Wohnung."),
    fix("Das ist das Auto des Vater.", ["Das ist das Auto des Vaters."], "Vaters."),
    fix("Die Tasche des Frau ist rot.", ["Die Tasche der Frau ist rot."], "der Frau."),
    tl("Kursun maliyeti arttı.", ["Die Kosten des Kurses sind gestiegen.", "Die Kosten des Kurses stiegen."], "des Kurses.", null, "Almancaya çevir (Genitiv ile).")
  ],
  prod: [
    ["writing", "Aile fotoğrafını anlat: Genitiv ile en az dört aitlik ilişkisi.", "Links steht der Bruder meines Mannes. Neben ihm sitzt die Frau meines Schwagers. Das Kind meiner Schwester hält den Hund unseres Nachbarn. Im Hintergrund sieht man das Haus meiner Eltern.", "Solda eşimin kardeşi duruyor. Yanında kayınbiraderimin eşi oturuyor. Kız kardeşimin çocuğu komşumuzun köpeğini tutuyor. Arkada annemlerin evi görünüyor.", ["des / der doğru", "-s eki", "Dört Genitiv"]],
    ["speaking", "Kayıp eşya bürosunda bir şeyin kime ait olduğunu açıkla.", "Das ist nicht meine Jacke, das ist die Jacke meines Sohnes. Und der Regenschirm gehört meiner Frau – also, das ist der Schirm meiner Frau.", "Bu benim ceketim değil, oğlumun ceketi. Şemsiye de karımın, yani karımın şemsiyesi.", ["Genitiv", "von + Dativ da kabul", "Açık ifade"]]
  ],
  rev: [["recall", "Bu babamın arabası.", "Das ist das Auto meines Vaters."], ["recognition", "Kadının çantası kırmızı.", "Die Tasche der Frau ist rot."], ["production", "Bu kimin anahtarı?", "Wessen Schlüssel ist das?"], ["contrast", "kardeşimin arabası (yazı / konuşma)", "das Auto meines Bruders / das Auto von meinem Bruder"]]
});

L({ id: "B1-05", cv: 4, related: ["B1-04", "A2-10", "B1-24"], src: "Präpositionen mit Genitiv",
  sub: ["wegen", "trotz", "während", "statt / anstatt", "innerhalb / außerhalb", "konuşmada wegen + Dativ"],
  goals: ["wegen, trotz, während, statt, innerhalb, außerhalb edatlarını Genitiv ile kullanır.", "wegen (sebep) ile trotz (rağmen) anlamlarını ayırt eder.", "Edat öbeği ile yan cümle karşılıklarını eşler (wegen des Regens = weil es regnet)."],
  rules: [
    ["Edatlar", "wegen (yüzünden), trotz (rağmen), während (sırasında), statt (yerine), innerhalb / außerhalb (içinde / dışında) Genitiv alır.", "wegen des Wetters · trotz des Regens · während des Kurses", "innerhalb einer Woche: bir hafta içinde."],
    ["Konuşma dili", "Günlük konuşmada wegen ve trotz çoğu zaman Dativ ile duyulur: wegen dem Wetter. Resmî yazıda ve sınavda Genitiv güvenli seçimdir. Bazı kalıplarda Dativ ya da von standarttır: trotz allem, innerhalb von zwei Wochen, wegen Umbau(s) (artikelsiz).", "wegen des Wetters (yazı) / wegen dem Wetter (konuşma)", "Zamir: wegen mir konuşma dilidir; standart biçim meinetwegen, deinetwegen."],
    ["Yan cümle karşılığı", "Edat öbeği yan cümleye dönüştürülebilir: wegen → weil, trotz → obwohl, während → während (bağlaç).", "Trotz des Regens … = Obwohl es regnet, …", "B1-24 ve B1-25 ile birlikte çalış."]
  ],
  tables: [["Genitiv edatları", ["Edat", "Anlam", "Örnek"], [["wegen", "yüzünden", "wegen des Staus"], ["trotz", "rağmen", "trotz der Kälte"], ["während", "sırasında", "während der Pause"], ["statt", "yerine", "statt eines Autos"], ["innerhalb", "içinde", "innerhalb einer Stunde"], ["außerhalb", "dışında", "außerhalb der Stadt"]]]],
  ex: [
    ["Wegen des Staus kam ich zu spät.", "Trafik yüzünden geç kaldım.", "wegen des Staus."],
    ["Trotz des Regens gingen wir spazieren.", "Yağmura rağmen yürüyüşe çıktık.", "trotz des Regens."],
    ["Während der Pause trinke ich Kaffee.", "Ara sırasında kahve içiyorum.", "während der Pause."],
    ["Statt eines Autos kaufte er ein Fahrrad.", "Araba yerine bisiklet aldı.", "statt eines Autos."],
    ["Bitte antworten Sie innerhalb einer Woche.", "Lütfen bir hafta içinde cevap verin.", "innerhalb einer Woche."],
    ["Wir wohnen außerhalb der Stadt.", "Şehrin dışında oturuyoruz.", "außerhalb der Stadt."],
    ["Wegen der Krankheit konnte sie nicht arbeiten.", "Hastalık yüzünden çalışamadı.", "der Krankheit."],
    ["Trotz seiner Erfahrung bekam er die Stelle nicht.", "Deneyimine rağmen işi alamadı.", "seiner Erfahrung."],
    ["Während des Urlaubs habe ich viel gelesen.", "Tatil sırasında çok okudum.", "des Urlaubs."],
    ["Wegen dem Wetter bleiben wir zu Hause.", "Hava yüzünden evde kalıyoruz. (konuşma)", "Konuşma dilinde Dativ."]
  ],
  cmp: [
    ["wegen / trotz", [["Wegen des Regens blieben wir zu Hause.", "Yağmur yüzünden evde kaldık."], ["Trotz des Regens gingen wir raus.", "Yağmura rağmen dışarı çıktık."]], "wegen beklenen sonuç; trotz beklenmeyen."],
    ["Edat / yan cümle", [["Wegen des Staus kam ich zu spät.", "Trafik yüzünden geç kaldım."], ["Weil Stau war, kam ich zu spät.", "Trafik olduğu için geç kaldım."]], "Edat + isim; bağlaç + yan cümle."]
  ],
  err: [
    ["Wegen das Wetter bleiben wir zu Hause.", "Wegen des Wetters bleiben wir zu Hause.", "wegen + Genitiv."],
    ["Trotz dem Regen … (resmî yazı)", "Trotz des Regens …", "Gramer hatası değil, üslup: resmî yazıda Genitiv beklenir; konuşmada trotz dem Regen da duyulur.", "style"],
    ["Während die Pause trinke ich Kaffee.", "Während der Pause trinke ich Kaffee.", "während + Genitiv."],
    ["Trotz des Regens wir gingen raus.", "Trotz des Regens gingen wir raus.", "Edat öbeği 1. öğe: fiil ikinci."]
  ],
  mem: [["rule", "wegen, trotz, während, statt: dört Genitiv dostu."], ["image", "trotz bir kalkan: yağmur (Regen) çarpıyor ama sen yürüyorsun."]],
  q: [
    gap("___ des Staus kam ich zu spät.", "yüzünden", ["Wegen", "Aufgrund"], "wegen.", { Trotz: "Sebep: wegen." }),
    gap("Trotz ___ Regens gingen wir spazieren.", "artikel", ["des"], "trotz des Regens."),
    gap("Während ___ Pause trinke ich Kaffee.", "artikel", ["der"], "die Pause → der Pause."),
    gap("Bitte antworten Sie ___ einer Woche.", "içinde", ["innerhalb", "binnen"], "innerhalb einer Woche."),
    gap("Statt ___ Autos kaufte er ein Fahrrad.", "belirsiz artikel", ["eines"], "statt eines Autos."),
    mc("'Yağmura rağmen dışarı çıktık.' hangisi?", ["Trotz des Regens gingen wir raus.", "Wegen des Regens gingen wir raus.", "Trotz des Regens wir gingen raus."], 0, "trotz + fiil ikinci.", { 1: "wegen 'yüzünden' demek.", 2: "Fiil ikinci olmalı." }),
    mc("Yazılı dilde doğru olan hangisi?", ["wegen der Krankheit", "wegen die Krankheit", "wegen den Krankheit"], 0, "Genitiv: der Krankheit."),
    ord("Sıraya koy: Şehrin dışında oturuyoruz.", ["wir", "wohnen", "außerhalb", "der", "Stadt"], ["Wir wohnen außerhalb der Stadt."], "außerhalb + Genitiv."),
    tr("Edat öbeğiyle yaz (trotz).", "Obwohl er Erfahrung hatte, bekam er die Stelle nicht.", ["Trotz seiner Erfahrung bekam er die Stelle nicht."], "trotz seiner Erfahrung."),
    tr("Edat öbeğiyle yaz (wegen).", "Weil sie krank war, konnte sie nicht arbeiten.", ["Wegen ihrer Krankheit konnte sie nicht arbeiten.", "Wegen der Krankheit konnte sie nicht arbeiten."], "wegen + Genitiv."),
    fix("Wegen das Wetter bleiben wir zu Hause.", ["Wegen des Wetters bleiben wir zu Hause."], "des Wetters."),
    fix("Während die Pause trinke ich Kaffee.", ["Während der Pause trinke ich Kaffee."], "der Pause."),
    tl("Tatil sırasında çok okudum.", ["Während des Urlaubs habe ich viel gelesen.", "Während des Urlaubs las ich viel.", "Während der Ferien habe ich viel gelesen."], "während des Urlaubs.")
  ],
  prod: [
    ["writing", "İşverene kısa bir e-posta: geç kalmanın nedenini ve ne yaptığını Genitiv edatlarıyla açıkla.", "Sehr geehrte Frau Schmidt, wegen eines Unfalls auf der Autobahn bin ich heute leider zu spät gekommen. Trotz der Verspätung konnte ich noch am Meeting teilnehmen. Während der Mittagspause hole ich die Arbeit nach.", "Sayın Bayan Schmidt, otoyoldaki bir kaza yüzünden bugün maalesef geç kaldım. Gecikmeye rağmen toplantıya katılabildim. Öğle arası sırasında işi telafi edeceğim.", ["wegen / trotz / während + Genitiv", "Resmî ton", "Fiil ikinci"]],
    ["speaking", "Bir tatili anlat: neye rağmen, ne yüzünden, ne sırasında?", "Wegen des schlechten Wetters sind wir nicht ans Meer gefahren. Trotzdem war es schön: Während des Urlaubs haben wir viele Museen besucht.", "Kötü hava yüzünden denize gitmedik. Yine de güzeldi: Tatil sırasında birçok müze gezdik.", ["Genitiv edatları", "trotzdem ile karşılaştır", "Doğal anlatım"]]
  ],
  rev: [["recall", "Trafik yüzünden geç kaldım.", "Wegen des Staus kam ich zu spät."], ["recognition", "Yağmura rağmen yürüyüşe çıktık.", "Trotz des Regens gingen wir spazieren."], ["production", "Lütfen bir hafta içinde cevap verin.", "Bitte antworten Sie innerhalb einer Woche."], ["contrast", "Yağmur yüzünden … / Yağmura rağmen …", "Wegen des Regens … / Trotz des Regens …"]]
});

L({ id: "B1-06", cv: 3, related: ["A2-15", "A2-16", "B1-33"], src: "Adjektivdeklination",
  sub: ["belirli artikel sonrası (zayıf)", "belirsiz artikel sonrası (karışık)", "artikelsiz (güçlü)", "Genitiv biçimleri", "artikelin göstermediğini sıfat gösterir"],
  goals: ["Üç çekim türünü (der-, ein-, artikelsiz) dört hâlde ayırt eder.", "Artikelsiz isim öbeklerinde sıfatın artikel ekini aldığını uygular (kalter Kaffee, frische Milch).", "Genitiv'de sıfat ekini (-en) doğru kullanır."],
  rules: [
    ["Temel ilke", "Hâl ve cins bilgisi bir kez açıkça görünmelidir. Artikel gösteriyorsa sıfat -e / -en alır; artikel göstermiyorsa sıfat gösterir.", "der alte Mann · ein alter Mann · alter Wein", "ein'in eksiz olduğu üç yerde (eril Nom., nötr Nom./Akk.) sıfat güçlü ek alır: -er, -es."],
    ["Artikelsiz (güçlü)", "Sıfat belirli artikelin son harfini alır: der → -er, die → -e, das → -es, dem → -em, den → -en. İstisna: Genitiv eril/nötr -en (wegen schlechten Wetters).", "mit frischem Brot · bei gutem Wetter", "Çoğul artikelsiz: neue Bücher, mit neuen Büchern."],
    ["Genitiv", "der- ve ein- sonrası Genitiv'de sıfat her zaman -en alır.", "des alten Mannes · einer guten Freundin", "Artikelsiz dişil/çoğul Genitiv -er: trotz großer Probleme."]
  ],
  tables: [["Artikelsiz (güçlü) çekim", ["", "Eril", "Dişil", "Nötr", "Çoğul"], [["Nom.", "kalter Kaffee", "frische Milch", "kaltes Wasser", "neue Bücher"], ["Akk.", "kalten Kaffee", "frische Milch", "kaltes Wasser", "neue Bücher"], ["Dat.", "kaltem Kaffee", "frischer Milch", "kaltem Wasser", "neuen Büchern"], ["Gen.", "kalten Kaffees", "frischer Milch", "kalten Wassers", "neuer Bücher"]]], ["Genitiv (der / ein)", ["", "Eril", "Dişil", "Nötr", "Çoğul"], [["der-", "des alten Mannes", "der alten Frau", "des alten Hauses", "der alten Häuser"], ["ein-", "eines alten Mannes", "einer alten Frau", "eines alten Hauses", "meiner alten Freunde"]]]],
  ex: [
    ["Ich trinke gern kalten Kaffee.", "Soğuk kahve içmeyi severim.", "Artikelsiz eril Akk.: -en."],
    ["Frische Milch ist gesund.", "Taze süt sağlıklıdır.", "Artikelsiz dişil: -e."],
    ["Bei gutem Wetter grillen wir.", "Hava iyi olunca mangal yaparız.", "bei + Dativ nötr: -em."],
    ["Mit freundlichen Grüßen", "Saygılarımla", "Çoğul Dativ: -en."],
    ["Das ist das Auto des neuen Kollegen.", "Bu yeni iş arkadaşının arabası.", "Genitiv: -en."],
    ["Ich suche eine Wohnung mit großem Balkon.", "Büyük balkonlu bir daire arıyorum.", "mit + Dativ eril: -em."],
    ["Alter Wein ist teuer.", "Eski şarap pahalıdır.", "Artikelsiz eril Nom.: -er."],
    ["Trotz schlechten Wetters fuhren wir los.", "Kötü havaya rağmen yola çıktık.", "Genitiv nötr artikelsiz: -en."],
    ["Sie hat ein kleines Kind und einen großen Hund.", "Küçük bir çocuğu ve büyük bir köpeği var.", "ein-: -es / -en."],
    ["Wir haben nette Nachbarn.", "İyi komşularımız var.", "Çoğul artikelsiz Akk.: -e."],
    ["Er wohnt in einem schönen alten Haus.", "Güzel eski bir evde oturuyor.", "İki sıfat aynı eki alır."]
  ],
  cmp: [
    ["Üç tür", [["der kalte Kaffee", "soğuk kahve (belirli)"], ["ein kalter Kaffee", "soğuk bir kahve"], ["kalter Kaffee", "soğuk kahve (genel)"]], "Artikel bilgiyi verdiyse -e; vermediyse -er."],
    ["Dativ", [["mit dem frischen Brot", "taze ekmekle (belirli)"], ["mit frischem Brot", "taze ekmekle"]], "Artikelsiz: sıfat dem'in -m'sini alır."]
  ],
  err: [
    ["Ich trinke gern kalte Kaffee.", "Ich trinke gern kalten Kaffee.", "der Kaffee, Akk. artikelsiz: -en."],
    ["bei guten Wetter", "bei gutem Wetter", "Artikelsiz Dativ nötr: -em."],
    ["das Auto des neuen Kollege", "das Auto des neuen Kollegen", "Kollege n-çekimli (B1-07)."],
    ["Mit freundliche Grüße", "Mit freundlichen Grüßen", "Çoğul Dativ: -en / -n."]
  ],
  mem: [["rule", "Artikel sustuysa sıfat konuşur: der → -er, das → -es, dem → -em."], ["image", "Artikelden sonra Genitiv'de sıfat hep '-en' paltosunu giyer: des alten, der alten, eines alten. Artikelsizse eril/nötr -en (wegen schlechten Wetters), dişil/çoğul -er (trotz großer Probleme)."]],
  q: [
    gap("Ich trinke gern kalt___ Kaffee.", "ek", ["en"], "Artikelsiz eril Akk.: -en."),
    gap("Frisch___ Milch ist gesund.", "ek", ["e"], "Dişil Nom.: -e."),
    gap("Bei gut___ Wetter grillen wir.", "ek", ["em"], "Dativ nötr artikelsiz: -em.", { en: "Artikel yok: sıfat dem'in -m'sini alır." }),
    gap("Das ist das Auto des neu___ Kollegen.", "ek", ["en"], "Genitiv: -en."),
    gap("Alt___ Wein ist teuer.", "ek", ["er"], "Eril Nom. artikelsiz: -er."),
    gap("Ich suche eine Wohnung mit groß___ Balkon.", "ek", ["em"], "mit + eril Dativ artikelsiz: -em."),
    mc("Doğru olan hangisi?", ["Mit freundlichen Grüßen", "Mit freundliche Grüße", "Mit freundlicher Grüßen"], 0, "Çoğul Dativ: -en."),
    mc("Yazı dilinde (Genitiv) doğru olan hangisi?", ["trotz schlechten Wetters", "trotz schlechtes Wetters", "trotz schlechtem Wetter"], 0, "Genitiv nötr artikelsiz: -en.", { 2: "Konuşmada duyulur ama Genitiv biçimi trotz schlechten Wetters." }),
    ord("Sıraya koy: Güzel eski bir evde oturuyor.", ["er", "wohnt", "in", "einem", "schönen", "alten", "Haus"], ["Er wohnt in einem schönen alten Haus."], "İki sıfat: -en -en."),
    tr("Artikeli kaldır.", "Ich trinke den kalten Kaffee.", ["Ich trinke kalten Kaffee."], "Artikelsiz Akk.: kalten."),
    tr("Artikeli kaldır.", "Wir haben die netten Nachbarn.", ["Wir haben nette Nachbarn."], "Çoğul artikelsiz: -e."),
    fix("Bei guten Wetter grillen wir.", ["Bei gutem Wetter grillen wir."], "gutem."),
    tl("Taze süt sağlıklıdır.", ["Frische Milch ist gesund."], "frische.")
  ],
  prod: [
    ["writing", "Bir ev ilanı yaz: artikelsiz sıfatlarla (große Küche, mit schönem Garten …).", "Schöne 3-Zimmer-Wohnung mit großem Balkon und moderner Küche. Ruhige Lage, guter Anschluss an öffentliche Verkehrsmittel. Ideal für kleine Familien. Haustiere nach kurzer Absprache möglich.", "Büyük balkonlu ve modern mutfaklı güzel 3 odalı daire. Sakin konum, toplu taşımaya iyi bağlantı. Küçük aileler için ideal. Evcil hayvan kısa bir görüşmeden sonra mümkün.", ["Artikelsiz ekler", "mit + Dativ", "İlan dili"]],
    ["speaking", "Bir lokantada ne istediğini sıfatlarla anlat.", "Ich hätte gern frischen Salat mit gegrilltem Hähnchen und ein Glas kaltes Wasser. Und zum Nachtisch warmen Apfelstrudel mit Vanilleeis.", "Izgara tavuklu taze salata ve bir bardak soğuk su rica ediyorum. Tatlı olarak da vanilyalı dondurmayla sıcak elmalı strudel.", ["Akk. artikelsiz: -en / -e / -es", "mit + Dativ: -em", "Doğal sipariş"]]
  ],
  rev: [["recall", "Soğuk kahve içmeyi severim.", "Ich trinke gern kalten Kaffee."], ["recognition", "Hava iyi olunca mangal yaparız.", "Bei gutem Wetter grillen wir."], ["production", "Saygılarımla", "Mit freundlichen Grüßen"], ["contrast", "soğuk bir kahve / soğuk kahve", "ein kalter Kaffee / kalter Kaffee"]]
});

L({ id: "B1-07", cv: 4, related: ["B1-04", "A2-07", "B1-06"], src: "n-Deklination",
  sub: ["zayıf eril isimler", "-e ile bitenler: der Junge, der Kollege", "insan / hayvan: der Mensch, der Bär", "-ent, -ant, -ist: der Student, der Polizist", "der Herr, der Name"],
  goals: ["n-çekimli eril isimleri tanır: Nominativ dışında -(e)n alırlar.", "Sık n-isimleri (Kollege, Kunde, Nachbar, Mensch, Student, Herr) doğru çeker.", "Herr (Herrn) ve Name (des Namens) özel biçimlerini kullanır."],
  rules: [
    ["Kural", "Bazı eril isimler Nominativ tekil dışında bütün biçimlerde -(e)n alır.", "der Kollege → den / dem / des Kollegen", "Çoğul da -(e)n: die Kollegen."],
    ["Hangi isimler?", "-e ile biten eril insan/hayvan isimleri (Junge, Kollege, Kunde, Löwe); -ent, -ant, -ist, -at, -oge (Student, Praktikant, Polizist, Soldat, Biologe); bazı başka eril isimler (Mensch, Held, Bär, Herr, Nachbar).", "der Mensch → den Menschen", "Das Auto ve der Käse gibi isimler n-çekimli değildir. Nachbar'da Genitiv'de des Nachbarn yanında des Nachbars da görülür."],
    ["Özel biçimler", "der Herr: Akk./Dat./Gen. Herrn, çoğul Herren. der Name: Genitiv des Namens (ayrıca der Gedanke, der Glaube).", "Sehr geehrter Herr Kaya → Ich schreibe Herrn Kaya.", "Mektup adresi: Herrn Ali Kaya."]
  ],
  tables: [["Çekim", ["", "der Kollege", "der Mensch", "der Herr", "der Name"], [["Nom.", "der Kollege", "der Mensch", "der Herr", "der Name"], ["Akk.", "den Kollegen", "den Menschen", "den Herrn", "den Namen"], ["Dat.", "dem Kollegen", "dem Menschen", "dem Herrn", "dem Namen"], ["Gen.", "des Kollegen", "des Menschen", "des Herrn", "des Namens"]]]],
  ex: [
    ["Ich kenne den neuen Kollegen noch nicht.", "Yeni iş arkadaşını henüz tanımıyorum.", "Akk.: Kollegen."],
    ["Der Verkäufer hilft dem Kunden.", "Satıcı müşteriye yardım ediyor.", "Dat.: Kunden."],
    ["Hast du den Jungen gesehen?", "Çocuğu (oğlanı) gördün mü?", "Akk.: Jungen."],
    ["Ich habe mit dem Nachbarn gesprochen.", "Komşuyla konuştum.", "Dat.: Nachbarn."],
    ["Die Polizei fragte den Zeugen.", "Polis tanığa sordu.", "Akk.: Zeugen."],
    ["Das ist das Zimmer des Studenten.", "Bu öğrencinin odası.", "Gen.: Studenten."],
    ["Ich schreibe Herrn Yılmaz eine E-Mail.", "Bay Yılmaz'a bir e-posta yazıyorum.", "Dat.: Herrn."],
    ["Wie ist der Name des Patienten?", "Hastanın adı ne?", "Gen.: Patienten."],
    ["Jeder Mensch braucht Freunde.", "Her insanın arkadaşa ihtiyacı var.", "Nom.: Mensch."],
    ["Ich kann mich an den Namen nicht erinnern.", "İsmi hatırlayamıyorum.", "Akk.: Namen."],
    ["Der Arzt untersucht den Patienten.", "Doktor hastayı muayene ediyor.", "Akk.: Patienten."]
  ],
  cmp: [
    ["n-isim / normal isim", [["Ich sehe den Kollegen.", "İş arkadaşını görüyorum."], ["Ich sehe den Lehrer.", "Öğretmeni görüyorum."]], "Kollege n-çekimli; Lehrer değil."],
    ["Tekil / çoğul", [["Ich helfe dem Studenten.", "Öğrenciye yardım ediyorum."], ["Ich helfe den Studenten.", "Öğrencilere yardım ediyorum."]], "Biçim aynı; artikel ayırt eder."]
  ],
  err: [
    ["Ich kenne den Kollege nicht.", "Ich kenne den Kollegen nicht.", "Akk.: -n."],
    ["Der Verkäufer hilft dem Kunde.", "Der Verkäufer hilft dem Kunden.", "Dat.: -n."],
    ["Ich schreibe Herr Yılmaz.", "Ich schreibe Herrn Yılmaz.", "Herr → Herrn."],
    ["das Zimmer des Students", "das Zimmer des Studenten", "Gen.: -en, -s yok."]
  ],
  mem: [["rule", "Kolay liste: Junge, Kollege, Kunde, Mensch, Student, Herr – Nominativ tekil dışında -(e)n: den/dem/des Studenten. Name, Gedanke, Glaube karma: Genitiv -ns (des Namens). Nachbar'da Genitiv'de des Nachbars da görülür."], ["image", "n-isimler kuyruklu: sadece Nominativ'de kuyruksuz dolaşırlar."]],
  q: [
    gap("Ich kenne den neuen ___ noch nicht. (Kollege)", "n-çekimi", ["Kollegen"], "Akk.: Kollegen.", { Kollege: "Akkusativ'de -n gerekir." }),
    gap("Der Verkäufer hilft dem ___. (Kunde)", "n-çekimi", ["Kunden"], "Dat.: Kunden."),
    gap("Ich schreibe ___ Yılmaz eine E-Mail. (Herr)", "n-çekimi", ["Herrn"], "Herrn.", { Herr: "Dativ: Herrn." }),
    gap("Das ist das Zimmer des ___. (Student)", "n-çekimi", ["Studenten"], "Gen.: Studenten.", { Students: "n-isim Genitiv'de -s almaz." }),
    gap("Jeder ___ braucht Freunde. (Mensch)", "Nominativ", ["Mensch"], "Nominativ: ek yok."),
    gap("Ich habe mit dem ___ gesprochen. (Nachbar)", "n-çekimi", ["Nachbarn"], "Dat.: Nachbarn."),
    mc("Hangisi n-çekimli bir isimdir?", ["der Polizist", "der Lehrer", "der Tisch"], 0, "-ist: n-çekimi."),
    mc("'Hastanın adı ne?' hangisi?", ["Wie ist der Name des Patienten?", "Wie ist der Name des Patients?", "Wie ist der Namen des Patient?"], 0, "Gen.: Patienten; Nom.: Name."),
    ord("Sıraya koy: Doktor hastayı muayene ediyor.", ["der", "Arzt", "untersucht", "den", "Patienten"], ["Der Arzt untersucht den Patienten."], "Akk.: Patienten."),
    tr("Özneyi nesne yap: Ich sehe …", "Der Junge spielt im Park.", ["Ich sehe den Jungen im Park.", "Ich sehe den Jungen im Park spielen."], "den Jungen."),
    fix("Ich kenne den Kollege nicht.", ["Ich kenne den Kollegen nicht."], "Kollegen."),
    fix("Ich schreibe Herr Yılmaz.", ["Ich schreibe Herrn Yılmaz."], "Herrn."),
    tl("İsmi hatırlayamıyorum.", ["Ich kann mich an den Namen nicht erinnern.", "Ich kann mich nicht an den Namen erinnern.", "Ich erinnere mich nicht an den Namen."], "den Namen.")
  ],
  prod: [
    ["writing", "İş yerinden kısa bir not: yeni iş arkadaşı, bir müşteri ve bir stajyer hakkında (n-isimlerle).", "Heute habe ich den neuen Kollegen kennengelernt. Das ist Herr Becker. Am Nachmittag habe ich einem Kunden das Programm erklärt. Der Praktikant hat mir dabei geholfen. Ich habe dem Praktikanten dafür gedankt.", "Bugün yeni iş arkadaşıyla tanıştım. Bu, Bay Becker. Öğleden sonra bir müşteriye programı açıkladım. Stajyer bana yardım etti. Stajyere bunun için teşekkür ettim.", ["Kollegen / Kunden / Praktikanten", "Hâl doğru", "Doğal not"]],
    ["speaking", "Bir komşunla ilgili kısa bir olay anlat.", "Gestern habe ich unseren Nachbarn im Treppenhaus getroffen. Ich habe dem Nachbarn gesagt, dass sein Paket bei mir ist. Er hat sich sehr gefreut.", "Dün merdivende komşumuzla karşılaştım. Komşuya paketinin bende olduğunu söyledim. Çok sevindi.", ["Nachbarn", "Akk. / Dat.", "Akıcı anlatım"]]
  ],
  rev: [["recall", "Yeni iş arkadaşını henüz tanımıyorum.", "Ich kenne den neuen Kollegen noch nicht."], ["recognition", "Satıcı müşteriye yardım ediyor.", "Der Verkäufer hilft dem Kunden."], ["production", "Bay Yılmaz'a bir e-posta yazıyorum.", "Ich schreibe Herrn Yılmaz eine E-Mail."], ["contrast", "İş arkadaşını görüyorum. / Öğretmeni görüyorum.", "Ich sehe den Kollegen. / Ich sehe den Lehrer."]]
});
