// A2-22 … A2-28
L({ id: "A2-22", cv: 4, related: ["A2-21", "A2-24"], src: "Subjunktion dass",
  sub: ["dass + fiil sonda", "düşünce/söyleme fiilleri", "virgül", "dass / das ayrımı", "dass yan cümlesi başta"],
  goals: ["dass ile yan cümle kurar ve çekimli fiili sona koyar.", "Düşünce, duygu ve söyleme fiillerinden (glauben, hoffen, sagen, wissen) sonra dass kullanır.", "dass (bağlaç) ile das (artikel / zamir) yazımını ayırt eder."],
  rules: [
    ["Fiil sonda", "dass yan cümlesinde çekimli fiil temel sırada en sondadır (sağ parantez); ana cümle ile arasına virgül konur. Arkasına bazen bir karşılaştırma gelebilir: …, dass er schneller läuft als ich.", "Hauptsatz, dass + … + Verb.", "Ayrılabilen fiil birleşir: …, dass er morgen ankommt. Modal: …, dass ich kommen kann. (Ersatzinfinitiv ile çekimli fiil öne geçer: …, dass er hat kommen können; B2-11.)"],
    ["Kullanım", "Görüş, bilgi, duygu ve aktarma: Ich glaube, dass … Ich hoffe, dass … Er sagt, dass … Es ist wichtig, dass …", "glauben / hoffen / wissen / sagen + dass", "Konuşmada dass bazen düşer ve ana cümle düzeni gelir: Ich glaube, er kommt."],
    ["dass / das", "dass bağlaçtır ve 'ki' anlamı taşır. das artikel ya da zamirdir ('o, bu, ki o'). das yerine dieses / welches konabiliyorsa das; konamıyorsa dass.", "Ich weiß, dass das Buch gut ist.", "Yan cümle başa gelince ana cümle fiille başlar: Dass du kommst, freut mich."]
  ],
  tables: [["dass cümlesi", ["Ana cümle", "dass", "Orta alan", "Fiil (sonda)"], [["Ich hoffe,", "dass", "du bald", "kommst."], ["Er sagt,", "dass", "er keine Zeit", "hat."], ["Ich glaube,", "dass", "der Zug pünktlich", "ankommt."], ["Es ist schade,", "dass", "ihr nicht", "kommen könnt."]]]],
  ex: [
    ["Ich hoffe, dass du kommst.", "Umarım gelirsin.", "Fiil sonda: kommst."],
    ["Ich glaube, dass er krank ist.", "Hasta olduğunu düşünüyorum.", "ist sonda."],
    ["Sie sagt, dass sie keine Zeit hat.", "Vakti olmadığını söylüyor.", "hat sonda."],
    ["Weißt du, dass der Kurs morgen ausfällt?", "Kursun yarın iptal olduğunu biliyor musun?", "ausfällt: birleşik."],
    ["Es ist wichtig, dass du pünktlich bist.", "Dakik olman önemli.", "Es ist + sıfat, dass."],
    ["Ich finde, dass das Essen zu salzig ist.", "Yemeğin fazla tuzlu olduğunu düşünüyorum.", "dass + das (artikel)."],
    ["Schade, dass ihr nicht kommen könnt.", "Gelemeyecek olmanız ne yazık.", "Modal sonda."],
    ["Dass du hier bist, freut mich sehr.", "Burada olman beni çok sevindiriyor.", "Yan cümle başta; fiil + …"],
    ["Er hat gesagt, dass er später anruft.", "Daha sonra arayacağını söyledi.", "anruft."],
    ["Ich bin froh, dass alles geklappt hat.", "Her şeyin yolunda gitmesine sevindim.", "Perfekt: geklappt hat."]
  ],
  cmp: [
    ["Ana cümle / dass cümlesi", [["Er ist krank.", "O hasta."], ["Ich glaube, dass er krank ist.", "Hasta olduğunu düşünüyorum."]], "dass'tan sonra çekimli fiil sona gider."],
    ["dass / das", [["Ich weiß, dass du recht hast.", "Haklı olduğunu biliyorum."], ["Das Buch, das du mir gegeben hast, ist toll.", "Bana verdiğin kitap harika."]], "dass bağlaç; das artikel ya da ilgi zamiri."]
  ],
  err: [
    ["Ich glaube, dass er ist krank.", "Ich glaube, dass er krank ist.", "Fiil sona."],
    ["Ich hoffe das du kommst.", "Ich hoffe, dass du kommst.", "Bağlaç dass ve virgül."],
    ["Er sagt, dass er ruft später an.", "Er sagt, dass er später anruft.", "Ayrılabilen fiil sonda birleşir."],
    ["Dass du hier bist, mich freut.", "Dass du hier bist, freut mich.", "Yan cümle başta: ana cümle fiille başlar."]
  ],
  mem: [["rule", "dass fiili cümlenin sonuna iter."], ["image", "das yerine 'dieses' koy: anlam kalıyorsa das, bozuluyorsa dass."]],
  q: [
    ord("Sıraya koy: Hasta olduğunu düşünüyorum.", ["dass", "er", "krank", "ist"], ["Ich glaube, dass er krank ist."], "Fiil sonda.", "Ich glaube, "),
    ord("Sıraya koy: Kursun yarın iptal olduğunu biliyor musun?", ["dass", "der", "Kurs", "morgen", "ausfällt"], ["Weißt du, dass der Kurs morgen ausfällt?"], "ausfällt sonda.", "Weißt du, "),
    gap("Ich hoffe, ___ du bald kommst.", "bağlaç", ["dass"], "dass.", { das: "Bağlaç dass yazılır." }),
    gap("Ich finde, dass ___ Essen zu salzig ist.", "artikel", ["das"], "das Essen (artikel).", { dass: "Burada artikel: das Essen." }),
    tr("dass ile birleştir: Ich glaube …", "Der Zug kommt pünktlich an.", ["Ich glaube, dass der Zug pünktlich ankommt."], "ankommt sonda."),
    tr("dass ile birleştir: Es ist schade …", "Ihr könnt nicht kommen.", ["Es ist schade, dass ihr nicht kommen könnt."], "könnt sonda."),
    tr("dass ile birleştir: Er hat gesagt …", "Er ruft später an.", ["Er hat gesagt, dass er später anruft."], "anruft."),
    mc("Doğru olan hangisi?", ["Ich glaube, dass er krank ist.", "Ich glaube, dass er ist krank.", "Ich glaube, das er krank ist."], 0, "dass + fiil sonda.", { 1: "Fiil sona gider.", 2: "Bağlaç dass yazılır." }),
    mc("Yan cümle başta: doğru olan hangisi?", ["Dass du hier bist, freut mich.", "Dass du hier bist, mich freut.", "Dass du bist hier, freut mich."], 0, "Yan cümle = 1. öğe; ana cümle fiille başlar."),
    fix("Ich glaube, dass er ist krank.", ["Ich glaube, dass er krank ist."], "Fiil sona."),
    fix("Er sagt, dass er ruft später an.", ["Er sagt, dass er später anruft."], "anruft."),
    tl("Dakik olman önemli.", ["Es ist wichtig, dass du pünktlich bist."], "dass + bist."),
    tl("Vakti olmadığını söylüyor. (o, kadın; dass ile)", ["Sie sagt, dass sie keine Zeit hat."], "dass + hat.")
  ],
  prod: [
    ["writing", "Yeni bir iş arkadaşı için görüşlerini yaz: Ich finde, dass … Ich hoffe, dass … Es ist wichtig, dass …", "Ich finde, dass unser Team sehr nett ist. Ich hoffe, dass du dich schnell wohlfühlst. Es ist wichtig, dass du Fragen stellst, wenn du etwas nicht verstehst.", "Ekibimizin çok iyi olduğunu düşünüyorum. Umarım kendini çabuk rahat hissedersin. Bir şeyi anlamazsan soru sorman önemli.", ["dass + fiil sonda", "Virgül", "Üç cümle"]],
    ["speaking", "Bir arkadaşının sınavı hakkında konuş: neye inanıyorsun, neyi umuyorsun?", "Ich glaube, dass du die Prüfung schaffst. Ich weiß, dass du viel gelernt hast. Ich hoffe, dass die Fragen nicht zu schwer sind.", "Sınavı geçeceğine inanıyorum. Çok çalıştığını biliyorum. Umarım sorular çok zor değildir.", ["dass cümleleri", "Perfekt yan cümlede", "Doğal konuşma"]]
  ],
  rev: [["recall", "Umarım gelirsin.", "Ich hoffe, dass du kommst."], ["recognition", "Hasta olduğunu düşünüyorum.", "Ich glaube, dass er krank ist."], ["production", "Dakik olman önemli.", "Es ist wichtig, dass du pünktlich bist."], ["contrast", "O hasta. / Hasta olduğunu düşünüyorum.", "Er ist krank. / Ich glaube, dass er krank ist."]]
});

L({ id: "A2-23", cv: 3, related: ["A2-21", "A2-22", "B1-21"], src: "Subjunktion wenn",
  sub: ["koşul: eğer", "tekrarlanan zaman: -dığında, her … -dığında", "wenn-cümlesi başta: fiil + fiil", "wenn / als (B1-21)", "wenn / ob"],
  goals: ["wenn ile koşul ve tekrarlanan zaman yan cümlesi kurar; fiili sona koyar.", "wenn-cümlesi başa gelince ana cümlenin çekimli fiille başladığını uygular (Wenn ich Zeit habe, komme ich).", "wenn ile ob'u karıştırmaz (ob: -ıp -madığını)."],
  rules: [
    ["Anlam", "wenn: eğer (koşul) ya da -dığında / her … -dığında (tekrarlanan veya gelecekteki olay).", "Wenn es regnet, bleibe ich zu Hause.", "Geçmişte tek bir olay için als kullanılır (B1-21)."],
    ["Fiil sonda", "wenn yan cümlesinde çekimli fiil sondadır.", "…, wenn ich Zeit habe.", null],
    ["Yan cümle başta", "wenn-cümlesi birinci öğe sayılır; ana cümle temel sırada hemen çekimli fiille devam eder: fiil, fiil. Yan cümleyi dann / so ile yeniden alırsan dann birinci sıraya geçer: Wenn ich Zeit habe, dann komme ich.", "Wenn ich Zeit habe, komme ich.", "Ana cümlede dann eklenebilir: Wenn du willst, dann helfe ich dir."]
  ],
  tables: [["İki sıra", ["Sıra", "Örnek"], [["Ana cümle önce", "Ich komme, wenn ich Zeit habe."], ["wenn önce", "Wenn ich Zeit habe, komme ich."], ["wenn önce + dann", "Wenn ich Zeit habe, dann komme ich."]], "wenn önce gelince virgülün iki yanında iki fiil buluşur: habe, komme."]],
  ex: [
    ["Wenn ich Zeit habe, komme ich.", "Vaktim olursa gelirim.", "habe, komme."],
    ["Ich komme, wenn ich Zeit habe.", "Vaktim olursa gelirim.", "Ana cümle önce."],
    ["Wenn es regnet, nehme ich den Bus.", "Yağmur yağarsa otobüse binerim.", "Koşul."],
    ["Wenn ich nach Hause komme, koche ich.", "Eve geldiğimde yemek yaparım.", "Tekrarlanan zaman."],
    ["Ruf mich an, wenn du angekommen bist.", "Vardığında beni ara.", "Perfekt yan cümlede."],
    ["Wenn du Hilfe brauchst, sag Bescheid.", "Yardıma ihtiyacın olursa haber ver.", "Emir ana cümlede."],
    ["Was machst du, wenn du frei hast?", "Boş olduğunda ne yaparsın?", "W-soru + wenn."],
    ["Wenn man Fieber hat, soll man zu Hause bleiben.", "Ateşi olan evde kalmalı.", "man."],
    ["Immer wenn ich ihn sehe, lacht er.", "Onu her gördüğümde güler.", "immer wenn."],
    ["Wenn der Zug Verspätung hat, rufe ich dich an.", "Tren gecikirse seni ararım.", "Koşul."]
  ],
  cmp: [
    ["wenn / weil", [["Wenn ich krank bin, bleibe ich zu Hause.", "Hasta olursam evde kalırım."], ["Weil ich krank bin, bleibe ich zu Hause.", "Hasta olduğum için evde kalıyorum."]], "wenn koşul/zaman; weil neden (şu an hastayım)."],
    ["wenn / ob", [["Ich komme, wenn ich Zeit habe.", "Vaktim olursa gelirim."], ["Ich weiß nicht, ob ich Zeit habe.", "Vaktim olup olmadığını bilmiyorum."]], "ob 'olup olmadığı' (dolaylı soru); wenn 'eğer'."]
  ],
  err: [
    ["Wenn ich Zeit habe, ich komme.", "Wenn ich Zeit habe, komme ich.", "Yan cümle başta: ana cümle fiille başlar."],
    ["Ich komme, wenn ich habe Zeit.", "Ich komme, wenn ich Zeit habe.", "Fiil sona."],
    ["Ich weiß nicht, wenn er kommt. (gelip gelmeyeceği)", "Ich weiß nicht, ob er kommt.", "Olup olmadığı: ob."],
    ["Wenn ich gestern nach Hause kam, … (tek olay)", "Als ich gestern nach Hause kam, …", "Geçmişte tek olay: als."]
  ],
  mem: [["rule", "wenn önde ise temel sırada virgülde iki fiil el sıkışır: …, habe, komme … (araya dann girebilir: Wenn ich Zeit habe, dann komme ich.)"], ["image", "wenn bir kapıdır: kapı açılırsa (koşul) içeri girersin."]],
  q: [
    ord("Sıraya koy: Vaktim olursa gelirim.", ["komme", "ich"], ["Wenn ich Zeit habe, komme ich."], "Yan cümle başta: fiil + özne.", "Wenn ich Zeit habe, "),
    ord("Sıraya koy: Yağmur yağarsa otobüse binerim.", ["wenn", "es", "regnet"], ["Ich nehme den Bus, wenn es regnet."], "Fiil sonda.", "Ich nehme den Bus, "),
    mc("Doğru olan hangisi?", ["Wenn ich Zeit habe, komme ich.", "Wenn ich Zeit habe, ich komme.", "Wenn ich habe Zeit, komme ich."], 0, "habe sonda; ana cümle fiille başlar.", { 1: "Ana cümle fiille başlamalı.", 2: "Yan cümlede fiil sonda." }),
    mc("'Gelip gelmeyeceğini bilmiyorum.' hangisi?", ["Ich weiß nicht, ob er kommt.", "Ich weiß nicht, wenn er kommt.", "Ich weiß nicht, dass er kommt."], 0, "ob.", { 1: "wenn 'eğer' demektir; burada ob." }),
    gap("___ ich nach Hause komme, koche ich.", "-dığında", ["Wenn"], "wenn: tekrarlanan zaman."),
    gap("Ruf mich an, wenn du angekommen ___.", "Perfekt yardımcı", ["bist"], "ankommen: sein; sonda."),
    tr("wenn ile birleştir (wenn başta).", "Du brauchst Hilfe. Sag Bescheid.", ["Wenn du Hilfe brauchst, sag Bescheid.", "Wenn du Hilfe brauchst, dann sag Bescheid."], "Emir ana cümlede."),
    tr("wenn ile birleştir (wenn başta).", "Der Zug hat Verspätung. Ich rufe dich an.", ["Wenn der Zug Verspätung hat, rufe ich dich an.", "Wenn der Zug Verspätung hat, dann rufe ich dich an."], "hat, rufe."),
    fix("Wenn ich Zeit habe, ich komme.", ["Wenn ich Zeit habe, komme ich."], "komme ich."),
    fix("Ich komme, wenn ich habe Zeit.", ["Ich komme, wenn ich Zeit habe."], "habe sonda."),
    gap("Immer ___ ich ihn sehe, lacht er.", "her … -dığında", ["wenn"], "immer wenn."),
    tl("Boş olduğunda ne yaparsın?", ["Was machst du, wenn du frei hast?", "Was machst du, wenn du Zeit hast?", "Wenn du frei hast, was machst du?", "Was machst du, wenn du Freizeit hast?"], "wenn + hast."),
    tl("Eve geldiğimde yemek yaparım.", ["Wenn ich nach Hause komme, koche ich.", "Ich koche, wenn ich nach Hause komme.", "Wenn ich nach Hause komme, dann koche ich."], "wenn.")
  ],
  prod: [
    ["writing", "Kendi kurallarını yaz: dört wenn-cümlesi (Wenn ich müde bin, … / Wenn es regnet, …).", "Wenn ich müde bin, trinke ich einen Kaffee. Wenn es regnet, fahre ich mit dem Bus. Wenn meine Kinder krank sind, bleibe ich zu Hause. Wenn ich Zeit habe, lese ich ein Buch.", "Yorgun olduğumda bir kahve içerim. Yağmur yağarsa otobüsle giderim. Çocuklarım hasta olursa evde kalırım. Vaktim olursa kitap okurum.", ["wenn + fiil sonda", "Ana cümle fiille başlıyor", "Dört cümle"]],
    ["speaking", "Bir arkadaşına hafta sonu için koşullu plan öner.", "Wenn das Wetter schön ist, gehen wir am Samstag an den See. Wenn es regnet, können wir ins Kino gehen. Ruf mich an, wenn du Lust hast!", "Hava güzel olursa cumartesi göle gideriz. Yağmur yağarsa sinemaya gidebiliriz. Canın isterse beni ara!", ["wenn önde / arkada", "Fiil sırası", "Doğal öneri"]]
  ],
  rev: [["recall", "Vaktim olursa gelirim.", "Wenn ich Zeit habe, komme ich."], ["recognition", "Vardığında beni ara.", "Ruf mich an, wenn du angekommen bist."], ["production", "Yağmur yağarsa otobüse binerim.", "Wenn es regnet, nehme ich den Bus."], ["contrast", "Vaktim olursa gelirim. / Vaktim olup olmadığını bilmiyorum.", "Ich komme, wenn ich Zeit habe. / Ich weiß nicht, ob ich Zeit habe."]]
});

L({ id: "A2-24", cv: 3, related: ["A2-22", "A1-06", "A1-07"], src: "Indirekte Fragesätze",
  sub: ["W-sözcüğü + fiil sonda", "ob (evet-hayır soruları)", "kibar giriş: Wissen Sie, …? Können Sie mir sagen, …?", "soru işareti ana cümleye göre"],
  goals: ["W-sorularını dolaylı soruya çevirir ve fiili sona koyar (…, wann der Zug kommt).", "Evet-hayır sorularını ob ile dolaylı yapar (…, ob der Zug pünktlich ist).", "Kibar sorular için Wissen Sie / Können Sie mir sagen girişlerini kullanır."],
  rules: [
    ["W-dolaylı soru", "Soru sözcüğü bağlaç gibi davranır; çekimli fiil sona gider.", "Wissen Sie, wann der Zug kommt?", "Wann kommt der Zug? → …, wann der Zug kommt."],
    ["ob", "Evet-hayır sorusu dolaylı olunca ob gelir; fiil sonda.", "Ich weiß nicht, ob er kommt.", "ob = '-ıp -madığı'. wenn kullanılmaz."],
    ["Noktalama", "Ana cümle soruysa sonda soru işareti, bildirmeyse nokta: Wissen Sie, wo …? / Ich weiß nicht, wo …", "Können Sie mir sagen, wo die Post ist?", "Kibarlığı dolaylı soru değil giriş cümlesi sağlar: Könnten Sie mir bitte sagen, wann der Zug kommt? kibar bir ricadır; Ich weiß nicht, wann der Zug kommt ise yalnız bir bildirimdir (sonunda soru işareti yok)."]
  ],
  tables: [["Doğrudan → dolaylı", ["Doğrudan soru", "Dolaylı soru"], [["Wann kommt der Zug?", "Wissen Sie, wann der Zug kommt?"], ["Wo ist die Post?", "Können Sie mir sagen, wo die Post ist?"], ["Wie viel kostet das?", "Ich möchte wissen, wie viel das kostet."], ["Ist der Arzt da?", "Wissen Sie, ob der Arzt da ist?"], ["Hat er angerufen?", "Ich weiß nicht, ob er angerufen hat."]]]],
  ex: [
    ["Wissen Sie, wann der Zug kommt?", "Trenin ne zaman geleceğini biliyor musunuz?", "wann … kommt."],
    ["Können Sie mir sagen, wo die Post ist?", "Postanenin nerede olduğunu söyleyebilir misiniz?", "wo … ist."],
    ["Ich weiß nicht, ob er kommt.", "Gelip gelmeyeceğini bilmiyorum.", "ob."],
    ["Weißt du, wie spät es ist?", "Saatin kaç olduğunu biliyor musun?", "wie spät … ist."],
    ["Ich möchte wissen, wie viel das kostet.", "Bunun ne kadar olduğunu öğrenmek istiyorum.", "Bildirme: nokta."],
    ["Wissen Sie, ob die Apotheke heute offen ist?", "Eczanenin bugün açık olup olmadığını biliyor musunuz?", "ob."],
    ["Kannst du mir sagen, warum du so spät kommst?", "Neden bu kadar geç kaldığını söyleyebilir misin?", "warum … kommst."],
    ["Ich frage mich, wer das gemacht hat.", "Bunu kimin yaptığını merak ediyorum.", "wer … gemacht hat."],
    ["Sie fragt, ob wir morgen Zeit haben.", "Yarın vaktimiz olup olmadığını soruyor.", "ob."],
    ["Weißt du, wo man hier parken kann?", "Burada nereye park edilebileceğini biliyor musun?", "Modal sonda."]
  ],
  cmp: [
    ["Doğrudan / dolaylı", [["Wo ist der Bahnhof?", "İstasyon nerede?"], ["Wissen Sie, wo der Bahnhof ist?", "İstasyonun nerede olduğunu biliyor musunuz?"]], "Dolaylıda fiil sona; Können Sie mir sagen … gibi bir girişle daha kibar."],
    ["ob / wenn", [["Ich weiß nicht, ob er Zeit hat.", "Vakti olup olmadığını bilmiyorum."], ["Ich komme, wenn ich Zeit habe.", "Vaktim olursa gelirim."]], "Dolaylı evet-hayır sorusu: ob."]
  ],
  err: [
    ["Wissen Sie, wann kommt der Zug?", "Wissen Sie, wann der Zug kommt?", "Dolaylı soruda fiil sonda."],
    ["Ich weiß nicht, wenn er kommt. (gelip gelmeyeceği)", "Ich weiß nicht, ob er kommt.", "ob."],
    ["Können Sie mir sagen, wo ist die Post?", "Können Sie mir sagen, wo die Post ist?", "Fiil sonda."],
    ["Ich möchte wissen, ob kostet das viel.", "Ich möchte wissen, ob das viel kostet.", "Fiil sonda."]
  ],
  mem: [["rule", "Soruyu bir kutuya koy: kutunun içinde fiil en dibe düşer."], ["image", "ob bir terazi: evet mi hayır mı?"]],
  q: [
    ord("Sıraya koy: Trenin ne zaman geleceğini biliyor musunuz?", ["wann", "der", "Zug", "kommt"], ["Wissen Sie, wann der Zug kommt?"], "Fiil sonda.", "Wissen Sie, "),
    ord("Sıraya koy: Gelip gelmeyeceğini bilmiyorum.", ["ob", "er", "kommt"], ["Ich weiß nicht, ob er kommt."], "ob + fiil sonda.", "Ich weiß nicht, "),
    tr("Kibar dolaylı soruya çevir: Können Sie mir sagen …?", "Wo ist die Post?", ["Können Sie mir sagen, wo die Post ist?"], "wo … ist."),
    tr("Dolaylı soruya çevir: Wissen Sie …?", "Ist die Apotheke heute offen?", ["Wissen Sie, ob die Apotheke heute offen ist?"], "ob."),
    tr("Dolaylı soruya çevir: Ich möchte wissen …", "Wie viel kostet das?", ["Ich möchte wissen, wie viel das kostet."], "Bildirme: nokta."),
    gap("Ich weiß nicht, ___ er Zeit hat.", "-ıp -madığı", ["ob"], "ob.", { wenn: "Dolaylı evet-hayır sorusu: ob.", dass: "Belirsizlik var: ob." }),
    gap("Weißt du, wie spät es ___?", "fiil", ["ist"], "Fiil sonda."),
    mc("Doğru olan hangisi?", ["Können Sie mir sagen, wo die Post ist?", "Können Sie mir sagen, wo ist die Post?", "Können Sie mir sagen, ob wo die Post ist?"], 0, "Fiil sonda."),
    mc("Doğru olan hangisi?", ["Sie fragt, ob wir morgen Zeit haben.", "Sie fragt, wenn wir morgen Zeit haben.", "Sie fragt, haben wir morgen Zeit."], 0, "ob + fiil sonda."),
    fix("Wissen Sie, wann kommt der Zug?", ["Wissen Sie, wann der Zug kommt?"], "Fiil sonda."),
    fix("Ich weiß nicht, wenn er kommt.", ["Ich weiß nicht, ob er kommt."], "ob."),
    tl("Burada nereye park edilebileceğini biliyor musun?", ["Weißt du, wo man hier parken kann?", "Weißt du, wo man hier parken darf?"], "kann sonda."),
    tl("Bunu kimin yaptığını merak ediyorum.", ["Ich frage mich, wer das gemacht hat."], "wer … hat.")
  ],
  prod: [
    ["writing", "Bir dil kursuna e-posta: dört dolaylı soru sor (wann, wie viel, ob …).", "Sehr geehrte Damen und Herren, ich möchte wissen, wann der nächste B1-Kurs beginnt. Können Sie mir sagen, wie viel der Kurs kostet? Ich möchte auch wissen, ob es einen Abendkurs gibt und wo der Kurs stattfindet.", "Sayın ilgililer, bir sonraki B1 kursunun ne zaman başladığını öğrenmek istiyorum. Kursun ne kadar olduğunu söyleyebilir misiniz? Akşam kursu olup olmadığını ve kursun nerede yapıldığını da öğrenmek istiyorum.", ["Fiil sonda", "ob doğru yerde", "Resmî ton"]],
    ["speaking", "İstasyonda birine kibarca üç şey sor: tren saati, peron ve gecikme.", "Entschuldigung, wissen Sie, wann der nächste Zug nach Bonn fährt? Und können Sie mir sagen, auf welchem Gleis er abfährt? Wissen Sie auch, ob er Verspätung hat?", "Affedersiniz, Bonn'a bir sonraki trenin ne zaman kalktığını biliyor musunuz? Hangi perondan kalktığını söyleyebilir misiniz? Gecikmesi olup olmadığını da biliyor musunuz?", ["Dolaylı soru düzeni", "ob", "Kibar ton"]]
  ],
  rev: [["recall", "Trenin ne zaman geleceğini biliyor musunuz?", "Wissen Sie, wann der Zug kommt?"], ["recognition", "Gelip gelmeyeceğini bilmiyorum.", "Ich weiß nicht, ob er kommt."], ["production", "Postanenin nerede olduğunu söyleyebilir misiniz?", "Können Sie mir sagen, wo die Post ist?"], ["contrast", "İstasyon nerede? / İstasyonun nerede olduğunu biliyor musunuz?", "Wo ist der Bahnhof? / Wissen Sie, wo der Bahnhof ist?"]]
});

L({ id: "A2-25", cv: 4, related: ["A1-19", "A2-04", "B1-16"], src: "Konjunktiv II: Höflichkeitsformen",
  sub: ["könnten Sie …?", "hätte gern", "wäre", "würden Sie …?", "möchte / hätte gern"],
  goals: ["Kibar rica için Könnten Sie / Würden Sie kalıplarını kullanır.", "Sipariş ve istek için hätte gern ve möchte'yi kullanır.", "wäre ile kibar öneri ve değerlendirme yapar (Das wäre schön)."],
  rules: [
    ["Biçimler", "können → könnte, haben → hätte, sein → wäre, werden → würde. Ekler: ich könnte, du könntest, er könnte, wir könnten, ihr könntet, sie/Sie könnten.", "könnte · hätte · wäre · würde", "Umlaut önemli: konnte (geçmiş) / könnte (kibar)."],
    ["Rica", "Könnten Sie …? Würden Sie …? + mastar sonda. Können Sie …? de doğrudur ama daha az kibardır.", "Könnten Sie bitte das Fenster schließen?", "Würden Sie mir helfen? ≈ Könnten Sie mir helfen?"],
    ["İstek ve öneri", "Ich hätte gern … / Ich möchte … (sipariş). Das wäre nett / schön. Wie wäre es mit …? (Peki … nasıl olur?)", "Ich hätte gern einen Kaffee. · Wie wäre es mit Freitag?", "möchte tarihsel olarak mögen'in Konjunktiv II'sidir; bugün ise kibar istek için ayrı bir biçim gibi kullanılır ve 'beğenmek' anlamı taşımaz: Ich möchte einen Kaffee."]
  ],
  tables: [["Kibar kalıplar", ["Kalıp", "Türkçe"], [["Könnten Sie mir helfen?", "Bana yardım edebilir misiniz?"], ["Würden Sie das bitte wiederholen?", "Bunu tekrarlar mısınız lütfen?"], ["Ich hätte gern ein Kilo Äpfel.", "Bir kilo elma rica ediyorum."], ["Ich möchte einen Termin.", "Bir randevu istiyorum."], ["Das wäre sehr nett.", "Çok nazik olur."], ["Wie wäre es mit Montag?", "Pazartesi nasıl olur?"], ["Hätten Sie kurz Zeit?", "Biraz vaktiniz var mı acaba?"]]]],
  ex: [
    ["Könnten Sie das bitte wiederholen?", "Bunu tekrarlayabilir misiniz lütfen?", "könnten + mastar sonda."],
    ["Ich hätte gern einen Kaffee.", "Bir kahve rica ediyorum.", "hätte gern."],
    ["Würden Sie bitte langsamer sprechen?", "Daha yavaş konuşur musunuz lütfen?", "würden."],
    ["Das wäre sehr nett von Ihnen.", "Çok nazik olur.", "wäre."],
    ["Hätten Sie morgen Zeit?", "Yarın vaktiniz olur mu?", "hätten."],
    ["Wie wäre es mit Freitag?", "Cuma nasıl olur?", "Öneri."],
    ["Könntest du mir kurz helfen?", "Bana biraz yardım edebilir misin?", "du könntest."],
    ["Ich möchte bitte bezahlen.", "Ödemek istiyorum.", "möchte."],
    ["Wäre es möglich, den Termin zu verschieben?", "Randevuyu ertelemek mümkün olur mu?", "wäre + zu-mastar."],
    ["Würdest du das Fenster aufmachen?", "Pencereyi açar mısın?", "du würdest."]
  ],
  cmp: [
    ["kann / könnte", [["Können Sie mir helfen?", "Bana yardım edebilir misiniz?"], ["Könnten Sie mir helfen?", "Bana yardım edebilir miydiniz? (daha kibar)"]], "Konjunktiv II daha kibar ve resmî."],
    ["konnte / könnte", [["Ich konnte nicht kommen.", "Gelemedim."], ["Könnten Sie morgen kommen?", "Yarın gelebilir misiniz?"]], "konnte geçmiş; könnte kibar rica (Umlaut)."],
    ["will / möchte / hätte gern", [["Ich will einen Kaffee.", "Kahve istiyorum! (sert)"], ["Ich hätte gern einen Kaffee.", "Bir kahve rica ediyorum."]], "Siparişte will kaba durur; möchte / hätte gern kullan."]
  ],
  err: [
    ["Konnten Sie mir helfen? (rica)", "Könnten Sie mir helfen?", "Rica: Umlaut'lu könnten."],
    ["Ich will einen Kaffee. (kafede, kibar sipariş olarak)", "Ich hätte gern einen Kaffee.", "Gramer hatası değil, ama siparişte kaba durur; kibar biçim hätte gern ya da möchte.", "style"],
    ["Würden Sie mir helfen bitte?", "Würden Sie mir bitte helfen?", "Temel sırada mastar sonda, bitte orta alanda. Konuşmada bitte virgülle sona da eklenir: Würden Sie mir helfen, bitte?"],
    ["Das würde nett sein. (doğal söyleyiş olarak)", "Das wäre nett.", "Gramer bakımından mümkün, ama sein ile wäre çok daha doğal.", "style"]
  ],
  mem: [["rule", "Kibarlık iki noktayla gelir: konnte → könnte, hatte → hätte, war → wäre."], ["image", "Garsona will değil, hätte gern: bir çiçek gibi uzat."]],
  q: [
    gap("___ Sie das bitte wiederholen? (können, kibar)", "Konjunktiv II", ["Könnten"], "Könnten.", { Konnten: "Rica: Umlaut'lu Könnten." }),
    gap("Ich ___ gern einen Kaffee. (haben)", "Konjunktiv II", ["hätte"], "hätte gern.", { hatte: "Kibar istek: hätte (Umlaut)." }),
    gap("Das ___ sehr nett von Ihnen. (sein)", "Konjunktiv II", ["wäre"], "wäre.", { war: "Kibar değerlendirme: wäre." }),
    gap("Wie ___ es mit Freitag?", "öneri", ["wäre"], "Wie wäre es mit …?"),
    gap("___ du mir kurz helfen? (können, du)", "Konjunktiv II", ["Könntest"], "du könntest."),
    mc("Kafede en kibar sipariş hangisi?", ["Ich hätte gern einen Tee.", "Ich will einen Tee.", "Gib mir einen Tee."], 0, "hätte gern.", { 1: "will siparişte kaba durur.", 2: "Emir kaba durur." }),
    mc("'Gelemedim.' hangisi?", ["Ich konnte nicht kommen.", "Ich könnte nicht kommen.", "Ich würde nicht kommen."], 0, "Geçmiş: konnte.", { 1: "könnte 'gelemezdim' (varsayım) demektir." }),
    ord("Sıraya koy: Daha yavaş konuşur musunuz lütfen?", ["würden", "Sie", "bitte", "langsamer", "sprechen"], ["Würden Sie bitte langsamer sprechen?"], "Mastar sonda."),
    fix("Konnten Sie mir bitte helfen?", ["Könnten Sie mir bitte helfen?"], "könnten."),
    fix("Würden Sie mir helfen bitte?", ["Würden Sie mir bitte helfen?"], "Temel sırada bitte orta alanda, mastar sonda."),
    tr("Daha kibar yap (Könnten Sie …?).", "Schließen Sie das Fenster!", ["Könnten Sie bitte das Fenster schließen?", "Könnten Sie das Fenster schließen?", "Könnten Sie das Fenster bitte schließen?"], "Könnten + mastar sonda."),
    tl("Randevuyu ertelemek mümkün olur mu?", ["Wäre es möglich, den Termin zu verschieben?", "Wäre es möglich, den Termin zu verlegen?"], "wäre."),
    tl("Yarın vaktiniz olur mu?", ["Hätten Sie morgen Zeit?"], "hätten.", null, "Almancaya çevir (kibar, Konjunktiv II ile).")
  ],
  prod: [
    ["writing", "Ev sahibine kibar bir e-posta: bir tamir rica et ve bir randevu öner (könnten, wäre, hätte).", "Sehr geehrter Herr Krause, in meiner Küche tropft der Wasserhahn. Könnten Sie bitte einen Handwerker schicken? Hätten Sie diese Woche Zeit? Am besten wäre Donnerstag nach 16 Uhr. Das wäre sehr nett.", "Sayın Bay Krause, mutfağımda musluk damlatıyor. Lütfen bir usta gönderebilir misiniz? Bu hafta vaktiniz olur mu? En iyisi perşembe 16'dan sonra olur. Çok nazik olur.", ["könnte / hätte / wäre", "Mastar sonda", "Resmî ve kibar ton"]],
    ["speaking", "Bir doktor muayenehanesini ara: randevu iste, saat öner, tekrar etmelerini rica et.", "Guten Tag, ich hätte gern einen Termin bei Dr. Weber. Wäre Montagvormittag möglich? Entschuldigung, könnten Sie die Uhrzeit bitte wiederholen?", "İyi günler, Dr. Weber'den randevu almak istiyorum. Pazartesi öğleden önce mümkün olur mu? Affedersiniz, saati tekrarlayabilir misiniz lütfen?", ["hätte gern / wäre / könnten", "Kibar kalıplar", "Telefon dili"]]
  ],
  rev: [["recall", "Bunu tekrarlayabilir misiniz lütfen?", "Könnten Sie das bitte wiederholen?"], ["recognition", "Bir kahve rica ediyorum.", "Ich hätte gern einen Kaffee."], ["production", "Cuma nasıl olur?", "Wie wäre es mit Freitag?"], ["contrast", "Gelemedim. / Yarın gelebilir misiniz?", "Ich konnte nicht kommen. / Könnten Sie morgen kommen?"]]
});

L({ id: "A2-26", cv: 3, related: ["A2-21", "A1-26", "A1-05"], src: "Konjunktionaladverbien: deshalb, trotzdem, dann",
  sub: ["deshalb / deswegen / darum (bu yüzden)", "trotzdem (yine de)", "dann / danach (sonra)", "zarf = 1. öğe: fiil + özne", "sondern tekrar"],
  goals: ["deshalb, trotzdem, dann gibi bağlaç zarflarını kullanır ve sonrasında fiil + özne sırasını uygular.", "weil (neden) ile deshalb (sonuç) arasındaki yön farkını kurar.", "sondern ile olumsuz bir öğeyi düzeltir."],
  rules: [
    ["Zarf birinci öğe", "deshalb, deswegen, darum, trotzdem, dann, danach birinci öğe sayılır; ardından çekimli fiil, sonra özne gelir.", "…, deshalb bleibe ich zu Hause.", "und, aber, denn ise sıfır konumdadır: …, denn ich bin krank."],
    ["Anlam", "deshalb / deswegen / darum: bu yüzden (sonuç). trotzdem: yine de (beklenmeyen sonuç). dann / danach: sonra (sıra).", "Ich bin krank, deshalb bleibe ich zu Hause.", "Zarf orta alanda da olabilir: Ich bleibe deshalb zu Hause."],
    ["weil / deshalb", "weil nedeni verir (yan cümle, fiil sonda); deshalb sonucu verir (ana cümle, V2).", "Weil ich krank bin, … · Ich bin krank, deshalb …", "sondern: nicht / kein'den sonra düzeltme (A1-26)."]
  ],
  tables: [["Bağlantı türleri", ["Tür", "Sözcük", "Sıra", "Örnek"], [["Sıfır konum", "und, aber, denn, oder, sondern", "normal sıra (fiil 2. öğe)", "…, denn ich bin müde."], ["Zarf", "deshalb, trotzdem, dann", "fiil + özne", "…, deshalb bin ich müde."], ["Yan cümle", "weil, dass, wenn", "fiil sonda", "…, weil ich müde bin."]]]],
  ex: [
    ["Ich bin krank, deshalb bleibe ich zu Hause.", "Hastayım, bu yüzden evde kalıyorum.", "deshalb + fiil + özne."],
    ["Es regnet, trotzdem gehen wir spazieren.", "Yağmur yağıyor, yine de yürüyüşe çıkıyoruz.", "trotzdem."],
    ["Zuerst kaufe ich ein, dann koche ich.", "Önce alışveriş yapıyorum, sonra yemek pişiriyorum.", "dann."],
    ["Der Bus kam nicht, deswegen bin ich zu spät gekommen.", "Otobüs gelmedi, bu yüzden geç kaldım.", "deswegen."],
    ["Ich habe wenig Geld, trotzdem mache ich Urlaub.", "Az param var, yine de tatile çıkıyorum.", "trotzdem."],
    ["Er hat eine Prüfung, darum lernt er viel.", "Sınavı var, bu yüzden çok çalışıyor.", "darum."],
    ["Wir essen zu Abend, danach sehen wir fern.", "Akşam yemeği yiyoruz, sonra televizyon izliyoruz.", "danach."],
    ["Ich trinke keinen Kaffee, sondern Tee.", "Kahve değil, çay içiyorum.", "sondern."],
    ["Das Wetter war schlecht. Deshalb sind wir zu Hause geblieben.", "Hava kötüydü. Bu yüzden evde kaldık.", "Yeni cümle de olabilir."],
    ["Ich war müde. Ich bin trotzdem zur Party gegangen.", "Yorgundum. Yine de partiye gittim.", "trotzdem orta alanda."]
  ],
  cmp: [
    ["weil / deshalb", [["Ich bleibe zu Hause, weil ich krank bin.", "Hasta olduğum için evde kalıyorum."], ["Ich bin krank, deshalb bleibe ich zu Hause.", "Hastayım, bu yüzden evde kalıyorum."]], "weil nedenin önüne, deshalb sonucun önüne gelir."],
    ["deshalb / trotzdem", [["Es regnet, deshalb bleiben wir drinnen.", "Yağmur yağıyor, bu yüzden içeride kalıyoruz."], ["Es regnet, trotzdem gehen wir raus.", "Yağmur yağıyor, yine de dışarı çıkıyoruz."]], "deshalb beklenen sonuç; trotzdem beklenmeyen."]
  ],
  err: [
    ["Ich bin krank, deshalb ich bleibe zu Hause.", "Ich bin krank, deshalb bleibe ich zu Hause.", "deshalb + fiil + özne."],
    ["Es regnet, trotzdem wir gehen raus.", "Es regnet, trotzdem gehen wir raus.", "trotzdem + fiil."],
    ["Ich bin krank, deshalb ich zu Hause bleibe.", "Ich bin krank, deshalb bleibe ich zu Hause.", "deshalb yan cümle bağlacı değil."],
    ["Ich bin krank, weil bleibe ich zu Hause.", "Ich bin krank, deshalb bleibe ich zu Hause.", "Sonuç için deshalb."]
  ],
  mem: [["rule", "deshalb ve trotzdem birinci sandalyeye oturur: fiil hemen ikinci sandalyeye."], ["image", "weil geriye (nedene), deshalb ileriye (sonuca) bakar."]],
  q: [
    ord("Sıraya koy: Hastayım, bu yüzden evde kalıyorum.", ["deshalb", "bleibe", "ich", "zu", "Hause"], ["Ich bin krank, deshalb bleibe ich zu Hause."], "deshalb + fiil + özne.", "Ich bin krank, "),
    ord("Sıraya koy: Yağmur yağıyor, yine de yürüyüşe çıkıyoruz.", ["trotzdem", "gehen", "wir", "spazieren"], ["Es regnet, trotzdem gehen wir spazieren."], "trotzdem + fiil.", "Es regnet, "),
    gap("Es regnet, ___ gehen wir spazieren.", "yine de", ["trotzdem", "dennoch"], "trotzdem.", { deshalb: "Beklenmeyen sonuç: trotzdem." }),
    gap("Der Bus kam nicht, ___ bin ich zu spät gekommen.", "bu yüzden", ["deshalb", "deswegen", "darum"], "deshalb.", { trotzdem: "Beklenen sonuç: deshalb." }),
    gap("Zuerst kaufe ich ein, ___ koche ich.", "sonra", ["dann", "danach", "anschließend"], "dann."),
    mc("Doğru olan hangisi?", ["Ich bin krank, deshalb bleibe ich zu Hause.", "Ich bin krank, deshalb ich bleibe zu Hause.", "Ich bin krank, deshalb ich zu Hause bleibe."], 0, "deshalb + fiil + özne.", { 1: "deshalb'dan sonra fiil gelir.", 2: "deshalb fiili sona itmez." }),
    mc("Hangisi aynı anlamı verir? 'Ich bleibe zu Hause, weil ich krank bin.'", ["Ich bin krank, deshalb bleibe ich zu Hause.", "Ich bin krank, trotzdem bleibe ich zu Hause.", "Ich bleibe zu Hause, deshalb bin ich krank."], 0, "Neden → sonuç: deshalb.", { 2: "Bu, neden ile sonucu ters çevirir." }),
    tr("deshalb ile birleştir.", "Er hat morgen eine Prüfung. Er lernt viel.", ["Er hat morgen eine Prüfung, deshalb lernt er viel.", "Er hat morgen eine Prüfung, er lernt deshalb viel."], "deshalb + lernt er."),
    tr("trotzdem ile birleştir.", "Ich habe wenig Geld. Ich mache Urlaub.", ["Ich habe wenig Geld, trotzdem mache ich Urlaub.", "Ich habe wenig Geld, ich mache trotzdem Urlaub."], "trotzdem + mache ich."),
    fix("Ich bin krank, deshalb ich bleibe zu Hause.", ["Ich bin krank, deshalb bleibe ich zu Hause."], "bleibe ich."),
    fix("Es regnet, trotzdem wir gehen raus.", ["Es regnet, trotzdem gehen wir raus."], "gehen wir."),
    tl("Akşam yemeği yiyoruz, sonra televizyon izliyoruz.", ["Wir essen zu Abend, danach sehen wir fern.", "Wir essen zu Abend, dann sehen wir fern.", "Wir essen zu Abend, danach schauen wir fern.", "Wir essen zu Abend, dann schauen wir fern."], "danach + sehen wir."),
    tl("Otobüs gelmedi, bu yüzden geç kaldım.", ["Der Bus kam nicht, deshalb bin ich zu spät gekommen.", "Der Bus ist nicht gekommen, deshalb bin ich zu spät gekommen.", "Der Bus kam nicht, deswegen bin ich zu spät gekommen.", "Der Bus kam nicht, darum bin ich zu spät gekommen.", "Der Bus ist nicht gekommen, deswegen bin ich zu spät gekommen.", "Der Bus ist nicht gekommen, darum bin ich zu spät gekommen.", "Der Bus kam nicht, deshalb habe ich mich verspätet."], "deshalb.")
  ],
  prod: [
    ["writing", "Zor bir haftayı anlat: deshalb, trotzdem ve dann'i en az birer kez kullan.", "Diese Woche hatte ich viel Arbeit, deshalb war ich jeden Abend müde. Trotzdem bin ich zum Deutschkurs gegangen. Am Freitag habe ich zuerst eingekauft, dann habe ich mit meiner Familie gegessen.", "Bu hafta çok işim vardı, bu yüzden her akşam yorgundum. Yine de Almanca kursuna gittim. Cuma önce alışveriş yaptım, sonra ailemle yemek yedim.", ["Zarftan sonra fiil + özne", "deshalb / trotzdem anlamı", "Perfekt ile"]],
    ["speaking", "Bir arkadaşına neden geç kaldığını ve yine de ne yaptığını anlat.", "Mein Wecker hat nicht geklingelt, deshalb bin ich zu spät aufgestanden. Ich hatte keine Zeit für Frühstück, trotzdem war ich pünktlich im Büro.", "Alarmım çalmadı, bu yüzden geç kalktım. Kahvaltıya vaktim olmadı, yine de ofise zamanında vardım.", ["deshalb / trotzdem", "Fiil sırası", "Doğal anlatım"]]
  ],
  rev: [["recall", "Hastayım, bu yüzden evde kalıyorum.", "Ich bin krank, deshalb bleibe ich zu Hause."], ["recognition", "Yağmur yağıyor, yine de yürüyüşe çıkıyoruz.", "Es regnet, trotzdem gehen wir spazieren."], ["production", "Önce alışveriş yapıyorum, sonra yemek pişiriyorum.", "Zuerst kaufe ich ein, dann koche ich."], ["contrast", "Hasta olduğum için … / Hastayım, bu yüzden …", "Ich bleibe zu Hause, weil ich krank bin. / Ich bin krank, deshalb bleibe ich zu Hause."]]
});

L({ id: "A2-27", cv: 3, related: ["A2-08", "A1-21", "A2-12"], src: "Wortstellung im Mittelfeld",
  sub: ["zamirler isimlerden önce", "Akkusativ zamir + Dativ zamir", "TeKaMoLo eğilimi (zaman – sebep – tarz – yer)", "nicht'in yeri", "yeni bilgi sona"],
  goals: ["Orta alanda zamirleri isimlerden önce yerleştirir (Ich bringe es dir morgen).", "Zaman, sebep, tarz, yer öğelerini çoğunlukla bu sırayla dizer (heute wegen des Regens mit dem Bus nach Hause).", "Yeni ya da vurgulu bilginin sona doğru gittiğini bilir; sıranın esnek olduğunu anlar."],
  rules: [
    ["Zamirler önce", "Orta alanda vurgusuz zamirler başta gelir: önce özne zamiri (çevrilmiş cümlede), sonra Akkusativ zamir, sonra Dativ zamir; ardından isimler.", "Morgen bringe ich es dir.", "İki vurgusuz zamirde nötr sıra Akkusativ önce: es dir, ihn ihm (A2-08)."],
    ["TeKaMoLo", "Zarf öğeleri çoğu zaman temporal (wann) – kausal (warum) – modal (wie) – lokal (wo/wohin) sırasıyla gelir.", "Ich fahre heute wegen des Streiks mit dem Rad zur Arbeit.", "Bu bir eğilimdir, kesin kural değildir; vurgu sırayı değiştirebilir."],
    ["Yeni bilgi sonda", "Bilinen bilgi öne, yeni ve önemli bilgi sona doğru gider. Belirli isim nesneler zaman öğesinden önce, belirsizler sonra gelebilir. Bunlar eğilimdir; vurgu ve karşıtlık başka sıraları da doğal kılar.", "Ich habe das Buch gestern gekauft. · Ich habe gestern ein Buch gekauft.", "nicht genellikle belirli nesneden sonra, sıfat/yer öbeğinden önce (A1-16)."]
  ],
  tables: [["TeKaMoLo", ["Te (wann?)", "Ka (warum?)", "Mo (wie?)", "Lo (wo/wohin?)"], [["heute", "wegen des Regens", "mit dem Bus", "zur Arbeit"], ["morgen", "aus Zeitmangel", "schnell", "im Supermarkt"], ["am Montag", "wegen der Prüfung", "allein", "in der Bibliothek"]], "Örnek: Ich fahre heute wegen des Regens mit dem Bus zur Arbeit."]],
  ex: [
    ["Ich bringe es dir morgen.", "Onu sana yarın getiririm.", "Zamirler önce; zaman sonra."],
    ["Ich fahre heute mit dem Bus zur Arbeit.", "Bugün işe otobüsle gidiyorum.", "Te – Mo – Lo."],
    ["Morgen gebe ich ihm das Geld.", "Yarın ona parayı veririm.", "Dativ zamir isimden önce."],
    ["Wir treffen uns am Samstag im Café.", "Cumartesi kafede buluşuyoruz.", "Te – Lo."],
    ["Er ist gestern wegen des Staus zu spät gekommen.", "Dün trafik yüzünden geç kaldı.", "Te – Ka."],
    ["Ich habe das Buch gestern gekauft.", "Kitabı dün aldım.", "Belirli nesne zamandan önce."],
    ["Ich habe gestern ein Buch gekauft.", "Dün bir kitap aldım.", "Belirsiz nesne: yeni bilgi sona."],
    ["Kannst du sie mir heute Abend schicken?", "Onu bana bu akşam gönderebilir misin?", "sie mir."],
    ["Sie lernt jeden Tag konzentriert in der Bibliothek.", "Her gün kütüphanede odaklanarak çalışıyor.", "Te – Mo – Lo."],
    ["Heute hat mir mein Kollege beim Umzug geholfen.", "Bugün iş arkadaşım taşınmada bana yardım etti.", "Zamir (mir) isim özneden önce gelebilir."]
  ],
  cmp: [
    ["Belirli / belirsiz nesne", [["Ich habe den Brief gestern geschrieben.", "Mektubu dün yazdım."], ["Ich habe gestern einen Brief geschrieben.", "Dün bir mektup yazdım."]], "Bilinen (den Brief) öne; yeni (einen Brief) sona doğru."],
    ["İsim / zamir", [["Ich gebe meinem Bruder morgen das Auto.", "Yarın kardeşime arabayı veririm."], ["Ich gebe es ihm morgen.", "Onu ona yarın veririm."]], "Zamirler zaman öğesinden de önce gelir."]
  ],
  err: [
    ["Ich bringe morgen dir es.", "Ich bringe es dir morgen.", "Zamirler önce; Akk. zamir Dativ'den önce."],
    ["Ich fahre zur Arbeit heute mit dem Bus. (nötr)", "Ich fahre heute mit dem Bus zur Arbeit.", "Nötr sıra: zaman – tarz – yer."],
    ["Morgen ich gebe ihm das Geld.", "Morgen gebe ich ihm das Geld.", "Fiil ikinci öğe."],
    ["Kannst du mir sie schicken?", "Kannst du sie mir schicken?", "İki zamirde Akkusativ önce."]
  ],
  mem: [["rule", "Küçükler önce: zamirler isimlerden önce. Sonra TeKaMoLo."], ["image", "TeKaMoLo bir tren: Te(mpo) lokomotif, Lo(kal) son vagon."]],
  q: [
    ord("Sıraya koy: Onu sana yarın getiririm.", ["ich", "bringe", "es", "dir", "morgen"], ["Ich bringe es dir morgen.", "Morgen bringe ich es dir."], "Zamirler önce."),
    ord("Sıraya koy: Bugün işe otobüsle gidiyorum.", ["ich", "fahre", "heute", "mit", "dem", "Bus", "zur", "Arbeit"], ["Ich fahre heute mit dem Bus zur Arbeit.", "Heute fahre ich mit dem Bus zur Arbeit."], "Te – Mo – Lo."),
    ord("Sıraya koy: Cumartesi kafede buluşuyoruz.", ["wir", "treffen", "uns", "am", "Samstag", "im", "Café"], ["Wir treffen uns am Samstag im Café.", "Am Samstag treffen wir uns im Café."], "uns önce; Te – Lo."),
    mc("Doğru sıra hangisi?", ["Kannst du sie mir heute schicken?", "Kannst du mir sie heute schicken?", "Kannst du heute mir sie schicken?"], 0, "sie mir: Akk. zamir önce.", { 1: "İki zamirde Akkusativ önce gelir.", 2: "Zamirler zaman öğesinden önce gelir." }),
    mc("'Dün bir kitap aldım.' en doğal sıra hangisi?", ["Ich habe gestern ein Buch gekauft.", "Ich habe ein Buch gestern gekauft.", "Ich habe gekauft gestern ein Buch."], 0, "Belirsiz nesne yeni bilgi: sona doğru.", { 1: "Mümkün ama belirsiz nesnede zaman genellikle önce gelir.", 2: "Partizip sonda olmalı." }),
    mc("Nötr sıra hangisi?", ["Er ist gestern wegen des Staus zu spät gekommen.", "Er ist wegen des Staus zu spät gestern gekommen.", "Er ist zu spät wegen des Staus gestern gekommen."], 0, "Te – Ka – Mo."),
    tr("Nesneleri zamirle değiştir.", "Ich gebe meinem Bruder morgen das Auto.", ["Ich gebe es ihm morgen.", "Morgen gebe ich es ihm."], "es ihm morgen."),
    tr("'wegen des Regens' öğesini doğru yere ekle.", "Ich fahre heute mit dem Bus zur Arbeit.", ["Ich fahre heute wegen des Regens mit dem Bus zur Arbeit.", "Heute fahre ich wegen des Regens mit dem Bus zur Arbeit.", "Wegen des Regens fahre ich heute mit dem Bus zur Arbeit."], "Te – Ka – Mo – Lo."),
    fix("Ich bringe morgen dir es.", ["Ich bringe es dir morgen."], "es dir morgen."),
    fix("Kannst du mir sie schicken?", ["Kannst du sie mir schicken?"], "sie mir."),
    gap("Morgen gebe ich ___ das Geld. (er)", "Dativ zamir", ["ihm"], "ihm isimden önce."),
    tl("Kitabı dün aldım.", ["Ich habe das Buch gestern gekauft.", "Ich habe gestern das Buch gekauft."], "Belirli nesne: iki sıra da mümkün."),
    tl("Her gün kütüphanede çalışıyor. (o, kadın)", ["Sie lernt jeden Tag in der Bibliothek.", "Sie arbeitet jeden Tag in der Bibliothek."], "Te – Lo.")
  ],
  prod: [
    ["writing", "Bir haftalık planını yaz: her cümlede en az iki zarf öğesi (zaman + yer / tarz) ve bir zamir.", "Am Montag fahre ich mit dem Fahrrad zur Arbeit. Am Dienstag treffe ich mich nach dem Kurs mit Aylin im Café. Meine Mutter hat Geburtstag, ich schicke ihr am Mittwoch ein Paket. Das Geschenk bringe ich ihr am Wochenende persönlich.", "Pazartesi işe bisikletle gidiyorum. Salı kurstan sonra Aylin'le kafede buluşuyorum. Annemin doğum günü, çarşamba ona bir paket gönderiyorum. Hediyeyi hafta sonu ona bizzat götürüyorum.", ["Zamirler önce", "Te – Mo – Lo eğilimi", "Fiil ikinci"]],
    ["speaking", "Bir arkadaşın ödünç verdiğin şeyi soruyor: ne zaman, nasıl geri getireceğini zamirlerle söyle.", "Dein Buch? Ich bringe es dir morgen nach der Arbeit. Oder soll ich es dir mit der Post schicken?", "Kitabın mı? Onu sana yarın işten sonra getiririm. Yoksa posta ile mi göndereyim?", ["es dir", "Zaman öğesi zamirden sonra", "Doğal konuşma"]]
  ],
  rev: [["recall", "Onu sana yarın getiririm.", "Ich bringe es dir morgen."], ["recognition", "Bugün işe otobüsle gidiyorum.", "Ich fahre heute mit dem Bus zur Arbeit."], ["production", "Onu bana bu akşam gönderebilir misin?", "Kannst du sie mir heute Abend schicken?"], ["contrast", "Mektubu dün yazdım. / Dün bir mektup yazdım.", "Ich habe den Brief gestern geschrieben. / Ich habe gestern einen Brief geschrieben."]]
});

L({ id: "A2-28", cv: 5, related: ["A1-21", "A2-05", "B1-12"], src: "Infinitiv mit zu",
  sub: ["versuchen, anfangen, vorhaben, vergessen + zu", "Es ist + sıfat + zu", "Lust / Zeit haben + zu", "ayrılabilen: aufzustehen", "modal fiilden sonra zu yok"],
  goals: ["Sık fiil ve kalıplardan sonra zu + mastar kullanır (Ich versuche, früher aufzustehen).", "Ayrılabilen fiillerde zu'yu ön ek ile kök arasına koyar (anzurufen).", "Modal fiillerden ve gehen/lassen gibi fiillerden sonra zu kullanmaz."],
  rules: [
    ["Ne zaman zu?", "versuchen, anfangen, aufhören, vergessen, vorhaben, beginnen, hoffen ve Lust / Zeit haben, Es ist wichtig / schön / schwer'den sonra mastar zu ile gelir.", "Ich versuche, früher aufzustehen.", "Virgül: zu-mastar başka sözcüklerle genişletilmişse (bir yan cümle gibi) virgülle ayrılır: Ich versuche, früher aufzustehen. Es ist wichtig, pünktlich zu sein. Hast du Lust, ins Kino zu gehen? Mastar tek başınaysa virgül isteğe bağlıdır: Ich versuche(,) abzunehmen. brauchen + zu, scheinen + zu gibi çok parçalı yüklemde virgül konmaz: Du brauchst nicht zu kommen. Er scheint zu schlafen. um, ohne, statt ile başlayan öbekte virgül her zaman zorunludur (B1-34)."],
    ["Sıra", "zu + mastar cümle sonundadır; diğer öğeler önünde durur. Ayrılabilen fiilde zu ortaya girer: aufzustehen, anzurufen, einzukaufen.", "…, morgen früh einzukaufen.", "Ayrılmayan fiilde zu önde: zu besuchen, zu vergessen."],
    ["zu yok", "Modal fiillerden (können, müssen, wollen …), werden'den ve gehen, bleiben, lassen, sehen, hören fiillerinden sonra zu gelmez: Ich gehe einkaufen. Ich bleibe stehen. Ich sehe ihn kommen. helfen ve lernen ile iki biçim de görülür: Ich helfe dir(,) den Koffer zu tragen / Ich helfe dir den Koffer tragen (ayrıntı C1-05).", "Ich muss arbeiten. · Ich gehe einkaufen.", "Türk öğrenenlerin sık hatası: Ich muss zu arbeiten."]
  ],
  tables: [["zu + mastar", ["Giriş", "zu-öbek"], [["Ich versuche,", "früher aufzustehen."], ["Ich habe vergessen,", "dich anzurufen."], ["Hast du Lust,", "ins Kino zu gehen?"], ["Es ist wichtig,", "pünktlich zu sein."], ["Wir haben vor,", "im Sommer nach Izmir zu fliegen."], ["Er hat aufgehört,", "zu rauchen."]]]],
  ex: [
    ["Ich versuche, früher aufzustehen.", "Daha erken kalkmaya çalışıyorum.", "auf-zu-stehen."],
    ["Hast du Lust, ins Kino zu gehen?", "Sinemaya gitmeye hevesin var mı?", "Lust haben + zu."],
    ["Ich habe vergessen, dich anzurufen.", "Seni aramayı unuttum.", "an-zu-rufen."],
    ["Es ist wichtig, pünktlich zu sein.", "Dakik olmak önemli.", "Es ist + sıfat + zu."],
    ["Er hat aufgehört zu rauchen.", "Sigarayı bıraktı.", "aufhören + zu."],
    ["Wir haben vor, im Sommer nach Izmir zu fliegen.", "Yazın İzmir'e uçmayı planlıyoruz.", "vorhaben + zu."],
    ["Es fängt an zu regnen.", "Yağmur başlıyor.", "anfangen + zu."],
    ["Ich habe keine Zeit, einzukaufen.", "Alışveriş yapmaya vaktim yok.", "ein-zu-kaufen."],
    ["Es ist schwer, eine Wohnung zu finden.", "Daire bulmak zor.", "zu finden."],
    ["Ich muss heute arbeiten.", "Bugün çalışmam lazım.", "Modal: zu yok."],
    ["Vergiss nicht, die Tür abzuschließen!", "Kapıyı kilitlemeyi unutma!", "ab-zu-schließen."]
  ],
  cmp: [
    ["Modal / zu-fiil", [["Ich muss früh aufstehen.", "Erken kalkmam lazım."], ["Ich versuche, früh aufzustehen.", "Erken kalkmaya çalışıyorum."]], "Modalden sonra zu yok; versuchen'den sonra zu var."],
    ["Ayrılabilen / ayrılmayan", [["Ich habe vor, meine Tante anzurufen.", "Teyzemi aramayı planlıyorum."], ["Ich habe vor, meine Tante zu besuchen.", "Teyzemi ziyaret etmeyi planlıyorum."]], "anrufen → anzurufen; besuchen → zu besuchen."]
  ],
  err: [
    ["Ich muss zu arbeiten.", "Ich muss arbeiten.", "Modalden sonra zu yok."],
    ["Ich versuche, früher zu aufstehen.", "Ich versuche, früher aufzustehen.", "zu ön ekle kök arasına."],
    ["Ich habe vergessen, anrufen dich.", "Ich habe vergessen, dich anzurufen.", "zu-mastar sonda; zu eksik."],
    ["Hast du Lust ins Kino gehen?", "Hast du Lust, ins Kino zu gehen?", "Lust haben + zu."]
  ],
  mem: [["rule", "Modal = zu yok. versuchen, vergessen, vorhaben, Lust haben = zu var."], ["image", "Ayrılabilen fiilde zu bir köprü: auf-zu-stehen."]],
  q: [
    gap("Ich versuche, früher ___. (aufstehen)", "zu-mastar", ["aufzustehen"], "auf-zu-stehen.", { "zu aufstehen": "Ayrılabilen fiilde zu ortaya girer: aufzustehen." }),
    gap("Ich habe vergessen, dich ___. (anrufen)", "zu-mastar", ["anzurufen"], "an-zu-rufen."),
    gap("Hast du Lust, ins Kino ___ gehen?", "zu?", ["zu"], "Lust haben + zu."),
    gap("Ich muss heute ___. (arbeiten)", "modal", ["arbeiten"], "Modal: zu yok.", { "zu arbeiten": "Modal fiilden sonra zu gelmez." }),
    gap("Es ist schwer, eine Wohnung zu ___.", "bulmak", ["finden"], "zu finden."),
    mc("Doğru olan hangisi?", ["Ich muss arbeiten.", "Ich muss zu arbeiten.", "Ich muss arbeiten zu."], 0, "Modal: zu yok."),
    mc("Doğru olan hangisi?", ["Wir haben vor, meine Tante zu besuchen.", "Wir haben vor, meine Tante bezubesuchen.", "Wir haben vor, meine Tante besuchen."], 0, "Ayrılmayan: zu besuchen."),
    ord("Sıraya koy: Yazın İzmir'e uçmayı planlıyoruz.", ["im", "Sommer", "nach", "Izmir", "zu", "fliegen"], ["Wir haben vor, im Sommer nach Izmir zu fliegen."], "zu + mastar sonda.", "Wir haben vor, "),
    fix("Ich muss zu arbeiten.", ["Ich muss arbeiten."], "zu yok."),
    fix("Ich versuche, früher zu aufstehen.", ["Ich versuche, früher aufzustehen."], "aufzustehen."),
    tr("zu-mastar ile birleştir: Ich habe keine Zeit …", "Ich kaufe ein.", ["Ich habe keine Zeit, einzukaufen.", "Ich habe keine Zeit einzukaufen."], "ein-zu-kaufen."),
    tl("Dakik olmak önemli.", ["Es ist wichtig, pünktlich zu sein.", "Pünktlich zu sein ist wichtig."], "Es ist + sıfat + zu."),
    tl("Kapıyı kilitlemeyi unutma!", ["Vergiss nicht, die Tür abzuschließen!", "Vergiss nicht, die Tür zuzuschließen!", "Vergiss nicht, die Tür abzusperren!"], "ab-zu-schließen.")
  ],
  prod: [
    ["writing", "Yeni yıl kararlarını yaz: vorhaben, versuchen, aufhören ve Es ist wichtig … zu.", "Ich habe vor, mehr Sport zu machen. Ich versuche, jeden Tag zehn neue Wörter zu lernen. Mein Mann will aufhören zu rauchen. Es ist wichtig, gesund zu leben.", "Daha çok spor yapmayı planlıyorum. Her gün on yeni kelime öğrenmeye çalışacağım. Kocam sigarayı bırakmak istiyor. Sağlıklı yaşamak önemli.", ["zu + mastar sonda", "Ayrılabilen fiilde zu ortada", "Modalda zu yok"]],
    ["speaking", "Bir arkadaşını davet et ve unuttuğun bir şey için özür dile.", "Hast du Lust, am Samstag mit uns zu grillen? Ach, und tut mir leid, ich habe vergessen, dir das Buch zurückzugeben.", "Cumartesi bizimle mangal yapmaya hevesin var mı? Ha, bir de kusura bakma, kitabını geri vermeyi unuttum.", ["Lust haben + zu", "zurückzugeben", "Doğal konuşma"]]
  ],
  rev: [["recall", "Daha erken kalkmaya çalışıyorum.", "Ich versuche, früher aufzustehen."], ["recognition", "Sinemaya gitmeye hevesin var mı?", "Hast du Lust, ins Kino zu gehen?"], ["production", "Seni aramayı unuttum.", "Ich habe vergessen, dich anzurufen."], ["contrast", "Erken kalkmam lazım. / Erken kalkmaya çalışıyorum.", "Ich muss früh aufstehen. / Ich versuche, früh aufzustehen."]]
});
