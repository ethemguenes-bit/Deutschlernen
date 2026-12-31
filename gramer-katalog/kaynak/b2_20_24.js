// B2-20 … B2-24
L({ id: "B2-20", cv: 4, related: ["B1-24", "B2-28", "B2-19"], src: "Konsekutivsätze",
  sub: ["sodass / so dass", "so + sıfat + dass", "solch- / derart + dass", "zu + sıfat, als dass + Konj. II", "folglich, also (zarf karşılığı)"],
  goals: ["Bir eylemin sonucunu sodass ve so … dass ile anlatır.", "Ölçünün sonucu engellediğini zu … als dass + Konjunktiv II ile ifade eder.", "Sonuç yan cümlesini zarf (deshalb, folglich) ile ana cümleye çevirir."],
  rules: [
    ["sodass / so … dass", "sodass: bütün olayın sonucu. so + sıfat/zarf + dass: belli bir ölçünün sonucu.", "Es regnete stark, sodass wir zu Hause blieben. · Es regnete so stark, dass wir zu Hause blieben.", "Yan cümle: fiil sonda. so dass ayrı da yazılabilir."],
    ["solch- / derart", "İsimle: solch- / so ein + isim, dass. Vurgulu: derart … dass.", "Er hatte solchen Hunger, dass er zwei Teller Suppe aß. · Sie war derart müde, dass sie einschlief.", "Türkçe: 'öyle … ki'."],
    ["zu … als dass", "Ölçü fazla olduğu için sonuç gerçekleşmez; yan cümlede Konjunktiv II.", "Das Wasser ist zu kalt, als dass man baden könnte.", "= so kalt, dass man nicht baden kann."]
  ],
  tables: [["Sonuç bildirme", ["Yapı", "Örnek"], [["sodass", "…, sodass das Spiel ausfiel."], ["so + sıfat + dass", "Er war so müde, dass er einschlief."], ["solch- + isim + dass", "Es war solch ein Lärm, dass …"], ["derart … dass", "Er war derart nervös, dass …"], ["zu … als dass", "zu teuer, als dass ich es kaufen könnte."], ["deshalb / folglich", "…, folglich fiel das Spiel aus."]]]],
  ex: [
    ["Es regnete stark, sodass das Spiel abgesagt wurde.", "Çok yağmur yağdı, öyle ki maç iptal edildi.", "sodass."],
    ["Er war so müde, dass er sofort einschlief.", "O kadar yorgundu ki hemen uyudu.", "so … dass."],
    ["Die Musik war so laut, dass wir uns nicht unterhalten konnten.", "Müzik o kadar yüksekti ki konuşamadık.", "so laut."],
    ["Sie hatte solche Angst, dass sie nicht sprechen konnte.", "Öyle korkmuştu ki konuşamadı.", "solche + isim."],
    ["Der Film war derart langweilig, dass viele gingen.", "Film öylesine sıkıcıydı ki birçok kişi çıkıp gitti.", "derart."],
    ["Die Wohnung ist zu teuer, als dass wir sie mieten könnten.", "Daire kiralayamayacağımız kadar pahalı.", "zu … als dass."],
    ["Er spricht zu schnell, als dass man ihn verstehen könnte.", "Anlaşılamayacak kadar hızlı konuşuyor.", "Konj. II."],
    ["Der Zug hatte Verspätung, sodass ich den Anschluss verpasste.", "Tren gecikti, bu yüzden aktarmayı kaçırdım.", "sodass."],
    ["Es war so kalt, dass der See zufror.", "O kadar soğuktu ki göl dondu.", "so kalt."],
    ["Die Straße war gesperrt, folglich mussten wir umkehren.", "Yol kapalıydı, dolayısıyla geri dönmek zorunda kaldık.", "folglich + V2."]
  ],
  cmp: [
    ["sodass / so … dass", [["Er hat viel gearbeitet, sodass er müde ist.", "Çok çalıştı, bu yüzden yorgun."], ["Er hat so viel gearbeitet, dass er müde ist.", "O kadar çok çalıştı ki yorgun."]], "so … dass ölçüyü vurgular."],
    ["sodass / deshalb", [["Es regnete, sodass wir blieben.", "Yağmur yağdı, öyle ki kaldık."], ["Es regnete, deshalb blieben wir.", "Yağmur yağdı, bu yüzden kaldık."]], "sodass: fiil sonda; deshalb: V2."]
  ],
  err: [
    ["Es regnete, sodass blieben wir zu Hause.", "Es regnete, sodass wir zu Hause blieben.", "Fiil sonda."],
    ["Er war so müde, sodass er einschlief.", "Er war so müde, dass er einschlief.", "so … dass (sodass değil)."],
    ["Das Wasser ist zu kalt, als dass man kann baden.", "Das Wasser ist zu kalt, als dass man baden könnte.", "Konj. II, fiil sonda."],
    ["Sie hatte so Angst, dass … (yazı dilinde)", "Sie hatte solche Angst, dass …", "İsimle: solche Angst ya da so große Angst. so Angst konuşmada duyulur.", "style"]
  ],
  mem: [["rule", "so + sıfat + dass · solch- + isim + dass · zu + sıfat + als dass + Konj. II."], ["image", "zu … als dass: duvar çok yüksek, tırmanılamaz."]],
  q: [
    gap("Es schneite stark, ___ die Schule geschlossen wurde.", "sonuç", ["sodass", "so dass"], "sodass."),
    gap("Er war ___ nervös, dass er zitterte.", "ölçü", ["so", "derart", "dermaßen"], "so … dass."),
    gap("Sie hatte ___ Hunger, dass sie alles aß.", "isimle", ["solchen", "so einen", "so großen", "einen solchen", "solch einen"], "solchen Hunger."),
    gap("Der Koffer ist zu schwer, als dass ich ihn tragen ___.", "Konj. II", ["könnte"], "könnte."),
    gap("Die Straße war gesperrt, ___ mussten wir umkehren.", "zarf (resmî)", ["folglich", "deshalb", "daher", "also", "deswegen", "darum", "somit"], "folglich + V2."),
    mc("„Daire kiralayamayacağımız kadar pahalı.“", ["Die Wohnung ist zu teuer, als dass wir sie mieten könnten.", "Die Wohnung ist so teuer, sodass wir sie mieten.", "Die Wohnung ist zu teuer, dass wir sie mieten können."], 0, "zu … als dass + Konj. II."),
    mc("Doğru olan hangisi?", ["Er sprach so leise, dass niemand ihn hörte.", "Er sprach so leise, sodass niemand hörte ihn.", "Er sprach leise so, dass niemand ihn hörte."], 0, "so leise, dass + fiil sonda."),
    ord("Sıraya koy: O kadar yorgundu ki hemen uyudu.", ["Er", "war", "so", "müde", "dass", "er", "sofort", "einschlief"], ["Er war so müde, dass er sofort einschlief."], "so … dass."),
    tr("so … dass ile birleştir.", "Die Musik war sehr laut. Wir konnten nicht schlafen.", ["Die Musik war so laut, dass wir nicht schlafen konnten."], "so laut, dass."),
    tr("zu … als dass ile yeniden yaz.", "Der Text ist so schwierig, dass man ihn nicht verstehen kann.", ["Der Text ist zu schwierig, als dass man ihn verstehen könnte."], "Olumsuzluk düşer, Konj. II."),
    fix("Es war so kalt, sodass der See zufror.", ["Es war so kalt, dass der See zufror."], "so … dass."),
    fix("Er hatte Verspätung, sodass verpasste er den Zug.", ["Er hatte Verspätung, sodass er den Zug verpasste."], "Fiil sonda."),
    tl("Müzik o kadar yüksekti ki konuşamadık.", ["Die Musik war so laut, dass wir uns nicht unterhalten konnten.", "Die Musik war so laut, dass wir nicht sprechen konnten."], "so laut, dass.")
  ],
  prod: [
    ["writing", "Kötü geçen bir tatili sonuç cümleleriyle anlat.", "Das Hotel war so laut, dass wir kaum schlafen konnten. Es regnete jeden Tag, sodass wir nicht an den Strand gehen konnten. Das Essen war zu teuer, als dass wir jeden Abend im Restaurant hätten essen können.", "Otel o kadar gürültülüydü ki neredeyse uyuyamadık. Her gün yağmur yağdı, bu yüzden plaja gidemedik. Yemek, her akşam restoranda yiyemeyeceğimiz kadar pahalıydı.", ["Üç farklı yapı", "Fiil sonda", "Konj. II"]],
    ["speaking", "Bir hava olayını ve sonuçlarını anlat.", "Letzten Winter hat es so viel geschneit, dass die Straßen gesperrt wurden. Es war so kalt, dass die Schulen geschlossen blieben.", "Geçen kış o kadar çok kar yağdı ki yollar kapatıldı. O kadar soğuktu ki okullar kapalı kaldı.", ["so … dass", "sodass", "Akıcılık"]]
  ],
  rev: [["recall", "O kadar yorgundu ki hemen uyudu.", "Er war so müde, dass er sofort einschlief."], ["recognition", "Çok yağmur yağdı, öyle ki maç iptal edildi.", "Es regnete stark, sodass das Spiel abgesagt wurde."], ["production", "Daire kiralayamayacağımız kadar pahalı.", "Die Wohnung ist zu teuer, als dass wir sie mieten könnten."], ["contrast", "sodass / so … dass", "Er arbeitete viel, sodass er müde war. / Er arbeitete so viel, dass er müde war."]]
});

L({ id: "B2-21", cv: 3, related: ["B1-17", "A2-23", "B2-22"], src: "Konditionalsätze",
  sub: ["wenn / falls", "sofern (resmî, kısıtlayıcı)", "vorausgesetzt, dass / unter der Bedingung, dass", "im Fall, dass / für den Fall, dass", "bağlaçsız koşul: Sollte …"],
  goals: ["Koşulun niteliğine göre wenn, falls, sofern, vorausgesetzt seçer.", "Temkinli ya da resmî koşulları sollte ya da falls ile anlatır.", "Koşulu bei + isim ya da im Falle + Genitiv ile isim öbeğine çevirir."],
  rules: [
    ["wenn / falls", "wenn: genel koşul (ve zaman). falls: koşulun gerçekleşmesi belirsiz.", "Wenn ich Zeit habe, komme ich. · Falls es regnet, nimm einen Schirm mit.", "Türkçe: '-ırsa / olur da'."],
    ["sofern / vorausgesetzt", "sofern: '… olduğu sürece', resmî kısıtlama. vorausgesetzt, (dass): ön şart.", "Sofern nichts dazwischenkommt, beginnen wir um neun. · Wir fahren, vorausgesetzt, das Wetter ist gut.", "vorausgesetzt + V2 ya da + dass (fiil sonda)."],
    ["Diğer biçimler", "im Fall(e), dass / für den Fall, dass; bağlaçsız: Sollte … (temkinli, resmî koşul: olur da …). İsim öbeği: bei + Dativ, im Falle + Genitiv.", "Sollten Sie Fragen haben, rufen Sie an. · Bei Fragen rufen Sie an.", "Bağlaçsız koşulda fiil başta."]
  ],
  tables: [["Koşul bağlaçları", ["Bağlaç", "Nüans", "Örnek"], [["wenn", "genel", "Wenn es regnet, …"], ["falls", "belirsiz", "Falls es regnet, …"], ["sofern", "resmî, kısıtlayıcı", "Sofern es möglich ist, …"], ["vorausgesetzt, dass", "ön şart", "vorausgesetzt, dass du hilfst"], ["für den Fall, dass", "önlem", "für den Fall, dass er anruft"], ["Sollte …", "temkinli, resmî", "Sollte es regnen, …"]]]],
  ex: [
    ["Falls du Fragen hast, ruf mich an.", "Soruların olursa beni ara.", "falls."],
    ["Sofern nichts dazwischenkommt, sehen wir uns morgen.", "Bir aksilik olmazsa yarın görüşürüz.", "sofern."],
    ["Wir machen das Picknick, vorausgesetzt, das Wetter ist schön.", "Hava güzel olması şartıyla piknik yaparız.", "vorausgesetzt + V2."],
    ["Ich helfe dir, vorausgesetzt, dass du mir auch hilfst.", "Sen de bana yardım etmen şartıyla sana yardım ederim.", "vorausgesetzt, dass."],
    ["Für den Fall, dass ich mich verspäte, fangt ohne mich an.", "Gecikirsem bensiz başlayın.", "für den Fall, dass."],
    ["Sollten Sie Fragen haben, stehe ich Ihnen gern zur Verfügung.", "Sorularınız olursa memnuniyetle yardımcı olurum.", "Bağlaçsız, resmî."],
    ["Bei Regen findet das Konzert im Saal statt.", "Yağmurda konser salonda yapılır.", "bei + isim."],
    ["Im Falle eines Brandes benutzen Sie die Treppe.", "Yangın durumunda merdiveni kullanın.", "im Falle + Gen."],
    ["Unter der Bedingung, dass du pünktlich bist, darfst du mitkommen.", "Dakik olman şartıyla gelebilirsin.", "unter der Bedingung."],
    ["Wenn du willst, können wir zusammen kochen.", "İstersen birlikte yemek yapabiliriz.", "wenn."]
  ],
  cmp: [
    ["wenn / falls", [["Wenn ich nach Hause komme, rufe ich dich an.", "Eve gelince seni ararım."], ["Falls ich nach Hause komme, rufe ich dich an.", "Eve gelirsem seni ararım."]], "wenn zaman da olabilir; falls yalnız koşul."],
    ["falls / Sollte", [["Falls es regnet, bleiben wir drinnen.", "Yağmur yağarsa içeride kalırız."], ["Sollte es regnen, bleiben wir drinnen.", "Olur da yağmur yağarsa içeride kalırız."]], "Sollte daha resmî ve temkinlidir; olasılığın düşük olduğunu her zaman söylemez."]
  ],
  err: [
    ["Falls es regnet, wir bleiben zu Hause.", "Falls es regnet, bleiben wir zu Hause.", "Ana cümle fiille başlar."],
    ["Sofern ist das möglich, …", "Sofern das möglich ist, …", "sofern: fiil sonda."],
    ["Sollten Sie haben Fragen, …", "Sollten Sie Fragen haben, …", "Bağlaçsız: mastar sonda."],
    ["vorausgesetzt, dass das Wetter ist gut", "vorausgesetzt, dass das Wetter gut ist", "dass: fiil sonda."]
  ],
  mem: [["rule", "falls = belki · sofern = … olduğu sürece · vorausgesetzt = şartıyla · Sollte = olur da."], ["image", "wenn (genel koşul) · falls (belki) · Sollte (temkinli, resmî: olur da …). Sollten Sie Fragen haben, rufen Sie an = Sorunuz olursa arayın. Bu bir olasılık yüzdesi bildirmez."]],
  q: [
    gap("___ du Hilfe brauchst, sag Bescheid.", "belirsiz koşul", ["Falls", "Wenn"], "falls."),
    gap("___ es möglich ist, antworten wir sofort. (resmî)", "kısıtlama", ["Sofern", "Wenn", "Falls"], "sofern."),
    gap("Wir kommen, ___, dass du uns abholst.", "şart", ["vorausgesetzt"], "vorausgesetzt, dass."),
    gap("___ Sie Fragen haben, rufen Sie uns an.", "bağlaçsız", ["Sollten"], "Sollten Sie …"),
    gap("Für den ___, dass ich krank werde, sage ich ab.", "önlem", ["Fall"], "für den Fall, dass."),
    mc("„Bei Fragen wenden Sie sich an uns.“ yan cümle karşılığı:", ["Wenn Sie Fragen haben, wenden Sie sich an uns.", "Obwohl Sie Fragen haben, wenden Sie sich an uns.", "Damit Sie Fragen haben, wenden Sie sich an uns."], 0, "bei → wenn."),
    mc("Doğru olan hangisi?", ["Sollte es schneien, fahren wir mit dem Zug.", "Sollte es schneien, wir fahren mit dem Zug.", "Es sollte schneien, fahren wir mit dem Zug."], 0, "Bağlaçsız + ana cümle fiille başlar."),
    ord("Sıraya koy: Soruların olursa beni ara.", ["Falls", "du", "Fragen", "hast", "ruf", "mich", "an"], ["Falls du Fragen hast, ruf mich an."], "falls … hast, ruf …"),
    tr("Bağlaçsız koşula çevir.", "Falls es regnet, findet das Fest drinnen statt.", ["Sollte es regnen, findet das Fest drinnen statt.", "Regnet es, findet das Fest drinnen statt."], "Sollte başta."),
    tr("İsim öbeğine çevir.", "Wenn es brennt, benutzen Sie die Treppe.", ["Im Falle eines Brandes benutzen Sie die Treppe.", "Bei Feuer benutzen Sie die Treppe.", "Bei einem Brand benutzen Sie die Treppe.", "Im Brandfall benutzen Sie die Treppe.", "Im Falle eines Feuers benutzen Sie die Treppe."], "im Falle + Gen. / bei."),
    fix("Sofern ist das Wetter gut, gehen wir wandern.", ["Sofern das Wetter gut ist, gehen wir wandern."], "Fiil sonda."),
    fix("Falls du kommst, ich koche etwas.", ["Falls du kommst, koche ich etwas."], "Ana cümle: fiil önde."),
    tl("Bir aksilik olmazsa yarın görüşürüz.", ["Sofern nichts dazwischenkommt, sehen wir uns morgen.", "Wenn nichts dazwischenkommt, sehen wir uns morgen.", "Falls nichts dazwischenkommt, sehen wir uns morgen."], "sofern / wenn.")
  ],
  prod: [
    ["writing", "Bir etkinlik duyurusu: koşulları belirt (falls, sofern, vorausgesetzt, Sollte).", "Das Sommerfest findet am Samstag statt, sofern das Wetter mitspielt. Falls es regnet, feiern wir im Gemeindesaal. Kinder dürfen teilnehmen, vorausgesetzt, ein Erwachsener begleitet sie. Sollten Sie Fragen haben, melden Sie sich bitte.", "Yaz şenliği hava izin verirse cumartesi yapılacak. Yağmur yağarsa belediye salonunda kutlayacağız. Çocuklar bir yetişkin eşlik etmesi şartıyla katılabilir. Sorularınız olursa lütfen bize ulaşın.", ["Dört koşul yapısı", "Söz dizimi", "Duyuru dili"]],
    ["speaking", "Hafta sonu planını koşullarla anlat.", "Falls ich am Samstag Zeit habe, besuche ich meine Eltern. Wir grillen, vorausgesetzt, es regnet nicht. Sollte es doch regnen, gehen wir ins Kino.", "Cumartesi vaktim olursa annemleri ziyaret ederim. Yağmur yağmaması şartıyla mangal yaparız. Olur da yağarsa sinemaya gideriz.", ["falls / vorausgesetzt / Sollte", "Fiil sırası", "Akıcılık"]]
  ],
  rev: [["recall", "Soruların olursa beni ara.", "Falls du Fragen hast, ruf mich an."], ["recognition", "Bir aksilik olmazsa yarın görüşürüz.", "Sofern nichts dazwischenkommt, sehen wir uns morgen."], ["production", "Sorularınız olursa yardımcı olurum (resmî).", "Sollten Sie Fragen haben, stehe ich Ihnen gern zur Verfügung."], ["contrast", "Eve gelince / gelirsem ararım", "Wenn ich nach Hause komme, … / Falls ich nach Hause komme, …"]]
});

L({ id: "B2-22", cv: 3, related: ["B1-25", "B2-21", "B2-25"], src: "Konzessivsätze",
  sub: ["obwohl (tekrar)", "auch wenn / selbst wenn", "wenngleich / obgleich (resmî)", "trotzdem / dennoch (ana cümle)", "so … auch, wie … auch"],
  goals: ["Gerçek karşıtlık (obwohl) ile varsayımsal karşıtlığı (auch wenn, selbst wenn) ayırır.", "wenngleich / obgleich'i resmî metinlerde tanır.", "Ödünleme ilişkisini trotzdem, dennoch ve trotz + Genitiv ile yeniden yazar."],
  rules: [
    ["obwohl / auch wenn", "obwohl: gerçek bir durum, beklenmeyen sonuç. auch wenn / selbst wenn: varsayım da olabilir ('… bile olsa').", "Obwohl es regnet, gehen wir raus. · Auch wenn es regnet, gehen wir raus.", "selbst wenn daha güçlü vurgu."],
    ["Konjunktiv II ile", "Gerçek dışı karşıtlık: selbst wenn / auch wenn + Konj. II.", "Selbst wenn ich Zeit hätte, würde ich nicht mitkommen.", "Türkçe: 'vaktim olsa bile'."],
    ["Resmî ve ana cümle", "wenngleich, obgleich = obwohl (yazı dili). trotzdem, dennoch: ana cümlede V2. so … auch: ne kadar … olsa da.", "Wenngleich die Kosten hoch sind, lohnt sich das Projekt. · So sehr er sich auch bemühte, er schaffte es nicht.", "so … auch'tan sonra ana cümle düz sırada olabilir."]
  ],
  tables: [["Ödünleme", ["Yapı", "Tür", "Örnek"], [["obwohl", "yan cümle, gerçek", "Obwohl er müde ist, …"], ["auch wenn", "yan cümle, gerçek/varsayım", "Auch wenn es teuer ist, …"], ["selbst wenn", "yan cümle, güçlü", "Selbst wenn ich wollte, …"], ["wenngleich", "yan cümle, resmî", "Wenngleich es schwierig ist, …"], ["trotzdem / dennoch", "zarf, V2", "…, trotzdem gehe ich."], ["so … auch", "yan cümle", "So viel er auch arbeitet, …"]]]],
  ex: [
    ["Auch wenn es schwierig ist, mache ich weiter.", "Zor olsa da devam ediyorum.", "auch wenn."],
    ["Selbst wenn ich Geld hätte, würde ich das nicht kaufen.", "Param olsa bile bunu almazdım.", "Varsayım + Konj. II."],
    ["Obwohl er krank war, ging er zur Arbeit.", "Hasta olmasına rağmen işe gitti.", "Gerçek."],
    ["Wenngleich die Ergebnisse gut sind, gibt es noch Probleme.", "Sonuçlar iyi olsa da hâlâ sorunlar var.", "Resmî."],
    ["Es war kalt, trotzdem gingen wir schwimmen.", "Soğuktu, yine de yüzmeye gittik.", "trotzdem + V2."],
    ["Die Wohnung ist teuer; dennoch möchte ich sie mieten.", "Daire pahalı; yine de kiralamak istiyorum.", "dennoch."],
    ["So sehr sie sich auch beeilte, sie verpasste den Bus.", "Ne kadar acele etse de otobüsü kaçırdı.", "so … auch."],
    ["Wie oft ich es auch erkläre, er versteht es nicht.", "Kaç kez açıklarsam açıklayayım anlamıyor.", "wie … auch."],
    ["Selbst wenn es regnet, findet das Spiel statt.", "Yağmur yağsa bile maç yapılacak.", "selbst wenn."],
    ["Trotz des schlechten Wetters kamen viele Besucher.", "Kötü havaya rağmen çok ziyaretçi geldi.", "trotz + Gen."]
  ],
  cmp: [
    ["obwohl / auch wenn", [["Obwohl es regnet, gehe ich.", "Yağmur yağmasına rağmen gidiyorum."], ["Auch wenn es regnet, gehe ich.", "Yağmur yağsa da gideceğim."]], "obwohl: şu an yağıyor; auch wenn: yağabilir de."],
    ["obwohl / trotzdem", [["Obwohl ich müde bin, lerne ich.", "Yorgun olmama rağmen çalışıyorum."], ["Ich bin müde, trotzdem lerne ich.", "Yorgunum, yine de çalışıyorum."]], "obwohl: fiil sonda; trotzdem: V2."]
  ],
  err: [
    ["Auch wenn es regnet, ich gehe spazieren.", "Auch wenn es regnet, gehe ich spazieren.", "Ana cümle fiille başlar."],
    ["Es war kalt, trotzdem wir gingen raus.", "Es war kalt, trotzdem gingen wir raus.", "trotzdem + V2."],
    ["Selbst wenn ich Zeit habe hätte, …", "Selbst wenn ich Zeit hätte, …", "Konj. II: hätte."],
    ["Trotzdem es kalt war, … (yazı dilinde)", "Obwohl es kalt war, …", "Standart bağlaç obwohl. trotzdem bağlaç olarak yalnız konuşma dilinde duyulur; standartta zarftır.", "style"]
  ],
  mem: [["rule", "obwohl = gerçek · auch/selbst wenn = '… bile olsa' · trotzdem = V2."], ["image", "selbst wenn = 'dünya yıkılsa bile'."]],
  q: [
    gap("___ wenn es regnet, findet das Fest statt.", "… bile olsa", ["Auch", "Selbst"], "auch/selbst wenn."),
    gap("Selbst wenn ich Zeit ___, käme ich nicht. (haben, Konj. II)", "varsayım", ["hätte"], "hätte."),
    gap("Es war spät, ___ arbeitete sie weiter.", "zarf", ["trotzdem", "dennoch"], "trotzdem + V2.", { obwohl: "Ana cümle: trotzdem." }),
    gap("___ die Kosten hoch sind, lohnt sich das Projekt.", "-e rağmen, resmî bağlaç", ["Wenngleich", "Obgleich", "Obwohl"], "wenngleich."),
    gap("So sehr er sich ___ bemühte, er schaffte es nicht.", "so … auch", ["auch"], "so … auch."),
    mc("„Param olsa bile bunu almazdım.“", ["Selbst wenn ich Geld hätte, würde ich das nicht kaufen.", "Obwohl ich Geld habe, kaufe ich das nicht.", "Selbst wenn ich Geld habe, würde ich das kaufen."], 0, "Varsayım: Konj. II."),
    mc("Doğru olan hangisi?", ["Es regnete, dennoch gingen wir spazieren.", "Es regnete, dennoch wir gingen spazieren.", "Es regnete, dennoch wir spazieren gingen."], 0, "dennoch + V2."),
    ord("Sıraya koy: Zor olsa da devam ediyorum.", ["Auch", "wenn", "es", "schwierig", "ist", "mache", "ich", "weiter"], ["Auch wenn es schwierig ist, mache ich weiter."], "auch wenn …, mache ich."),
    tr("trotzdem ile yeniden yaz.", "Obwohl er müde war, half er uns.", ["Er war müde, trotzdem half er uns.", "Er war müde, hat uns aber trotzdem geholfen.", "Er war müde, trotzdem hat er uns geholfen."], "trotzdem + V2."),
    tr("trotz + Genitiv ile yeniden yaz.", "Obwohl das Wetter schlecht war, kamen viele Leute.", ["Trotz des schlechten Wetters kamen viele Leute."], "trotz des schlechten Wetters."),
    fix("Es war kalt, trotzdem wir sind schwimmen gegangen.", ["Es war kalt, trotzdem sind wir schwimmen gegangen."], "V2."),
    fix("Selbst wenn ich reich bin wäre, würde ich arbeiten.", ["Selbst wenn ich reich wäre, würde ich arbeiten."], "wäre."),
    tl("Yağmur yağsa bile maç yapılacak.", ["Selbst wenn es regnet, findet das Spiel statt.", "Auch wenn es regnet, findet das Spiel statt."], "selbst/auch wenn.")
  ],
  prod: [
    ["writing", "Bir kararını savun: karşı görüşleri kabul ederek (auch wenn, obwohl, trotzdem, selbst wenn).", "Ich ziehe nach Berlin, auch wenn die Mieten dort hoch sind. Obwohl ich meine Freunde vermissen werde, freue ich mich auf die Stadt. Die Arbeit ist anstrengend, trotzdem macht sie mir Spaß. Selbst wenn es am Anfang schwer wäre, würde ich es versuchen.", "Kiralar yüksek olsa da Berlin'e taşınıyorum. Arkadaşlarımı özleyecek olsam da şehri dört gözle bekliyorum. İş yorucu, yine de hoşuma gidiyor. Başta zor olsa bile denerdim.", ["Dört yapı", "Gerçek / varsayım", "Söz dizimi"]],
    ["speaking", "Bir sporcunun ya da öğrencinin azmini anlat.", "Obwohl sie verletzt war, lief sie weiter. So müde sie auch war, sie gab nicht auf. Selbst wenn sie verloren hätte, wäre sie stolz gewesen.", "Sakatlanmasına rağmen koşmaya devam etti. Ne kadar yorgun olsa da pes etmedi. Kaybetseydi bile gururlu olurdu.", ["obwohl / so … auch", "Konj. II", "Akıcılık"]]
  ],
  rev: [["recall", "Zor olsa da devam ediyorum.", "Auch wenn es schwierig ist, mache ich weiter."], ["recognition", "Param olsa bile bunu almazdım.", "Selbst wenn ich Geld hätte, würde ich das nicht kaufen."], ["production", "Soğuktu, yine de yüzmeye gittik.", "Es war kalt, trotzdem gingen wir schwimmen."], ["contrast", "Yağmasına rağmen / yağsa da", "Obwohl es regnet, … / Auch wenn es regnet, …"]]
});

L({ id: "B2-23", cv: 3, related: ["A2-17", "B1-26", "B2-20"], src: "Proportionalsätze",
  sub: ["je + Komparativ: yan cümle, fiil sonda", "desto / umso + Komparativ: ana cümle, V2", "je mehr / je weniger", "isimle: je mehr Zeit", "kısa biçim: je früher, desto besser"],
  goals: ["İki değişkenin birlikte arttığını ya da azaldığını je … desto/umso ile anlatır.", "je-cümlesinde fiili sona, desto-cümlesinde fiili özneden önce koyar.", "Komparativ'i isimle ve sıfat ekiyle (je mehr Zeit, desto bessere Noten) kullanır."],
  rules: [
    ["Yapı", "Je + Komparativ + … + fiil (sonda), desto/umso + Komparativ + fiil + özne.", "Je mehr ich übe, desto sicherer werde ich.", "Türkçe: 'ne kadar … -rsa, o kadar …'."],
    ["İsim ve sıfat", "Komparativ isimle birlikte öne gelir; isim önündeki sıfat çekilir.", "Je mehr Bücher du liest, desto größer wird dein Wortschatz. · Je besser die Vorbereitung, desto bessere Ergebnisse.", "mehr ve weniger çekimsiz."],
    ["Kısa biçim", "Fiilsiz kalıplar konuşmada yaygın.", "Je früher, desto besser. · Je mehr, desto lustiger.", "umso = desto; ikisi de standarttır."]
  ],
  tables: [["je … desto", ["Kısım", "Sıra", "Örnek"], [["je + Komparativ", "yan cümle: fiil sonda", "Je länger ich warte, …"], ["desto + Komparativ", "fiil + özne", "… desto nervöser werde ich."], ["umso", "= desto", "… umso besser verstehe ich."], ["kısa", "fiilsiz", "Je früher, desto besser."]]]],
  ex: [
    ["Je mehr ich übe, desto sicherer werde ich.", "Ne kadar çok pratik yaparsam o kadar güven kazanırım.", "Temel yapı."],
    ["Je länger wir warten, desto teurer wird es.", "Ne kadar beklersek o kadar pahalı olur.", "länger / teurer."],
    ["Je älter er wird, umso ruhiger wird er.", "Yaşlandıkça sakinleşiyor.", "umso."],
    ["Je weniger du schläfst, desto müder bist du.", "Ne kadar az uyursan o kadar yorgun olursun.", "weniger."],
    ["Je mehr Bücher du liest, desto größer wird dein Wortschatz.", "Ne kadar çok kitap okursan kelime hazinen o kadar genişler.", "İsimle."],
    ["Je früher wir losfahren, desto weniger Stau gibt es.", "Ne kadar erken yola çıkarsak o kadar az trafik olur.", "früher."],
    ["Je näher die Prüfung kommt, desto nervöser werden die Schüler.", "Sınav yaklaştıkça öğrenciler geriliyor.", "näher."],
    ["Je früher, desto besser.", "Ne kadar erken o kadar iyi.", "Kısa biçim."],
    ["Je höher man steigt, desto kälter wird es.", "Yükseldikçe hava soğur.", "höher / kälter."],
    ["Je öfter ich ihn sehe, umso sympathischer finde ich ihn.", "Onu gördükçe daha sempatik buluyorum.", "öfter."]
  ],
  cmp: [
    ["je … desto / wenn … dann", [["Je mehr ich lerne, desto mehr weiß ich.", "Öğrendikçe daha çok biliyorum."], ["Wenn ich lerne, weiß ich mehr.", "Çalışırsam daha çok bilirim."]], "je … desto oranı anlatır."],
    ["desto / umso", [["Je mehr, desto besser.", "Ne kadar çok o kadar iyi."], ["Je mehr, umso besser.", "Ne kadar çok o kadar iyi."]], "Anlam aynı."]
  ],
  err: [
    ["Je mehr ich übe, desto ich werde besser.", "Je mehr ich übe, desto besser werde ich.", "desto + Komparativ + fiil + özne."],
    ["Je mehr übe ich, desto besser werde ich.", "Je mehr ich übe, desto besser werde ich.", "je-cümlesi: fiil sonda."],
    ["Je viel ich lerne, desto gut verstehe ich.", "Je mehr ich lerne, desto besser verstehe ich.", "Komparativ gerekir."],
    ["Je länger, desto mehr besser.", "Je länger, desto besser.", "Çift Komparativ olmaz."]
  ],
  mem: [["rule", "je-cümlesi: fiil SONDA; desto/umso-cümlesi: desto + karşılaştırma öbeği birinci öğe, fiil hemen arkasında (V2): Je mehr ich übe, desto sicherer spreche ich."], ["image", "Terazi: bir kefe (je) inerken öteki (desto) kalkar."]],
  q: [
    gap("Je mehr ich lese, ___ besser verstehe ich.", "desto/umso", ["desto", "umso"], "desto."),
    gap("Je länger wir warten, desto ___ wird es. (teuer)", "Komparativ", ["teurer"], "teuer → teurer."),
    gap("___ früher, desto besser.", "kısa biçim", ["Je"], "Je früher."),
    gap("Je weniger du schläfst, desto müder ___ du.", "fiil + özne", ["bist", "wirst"], "desto müder bist du."),
    gap("Je höher man steigt, desto ___ wird es. (kalt)", "Komparativ", ["kälter"], "kälter."),
    mc("Doğru olan hangisi?", ["Je öfter ich ihn sehe, desto sympathischer finde ich ihn.", "Je öfter sehe ich ihn, desto sympathischer finde ich ihn.", "Je öfter ich ihn sehe, desto ich finde ihn sympathischer."], 0, "je: fiil sonda; desto: fiil önde."),
    mc("„Yükseldikçe hava soğur.“", ["Je höher man steigt, desto kälter wird es.", "Wenn man hoch steigt, wird es kalt.", "Je hoch man steigt, desto kalt wird es."], 0, "Komparativ + je … desto."),
    ord("Sıraya koy: Ne kadar çok pratik yaparsam o kadar güven kazanırım.", ["Je", "mehr", "ich", "übe", "desto", "sicherer", "werde", "ich"], ["Je mehr ich übe, desto sicherer werde ich."], "je … desto."),
    tr("je … desto ile birleştir.", "Man lernt viel. Man weiß viel.", ["Je mehr man lernt, desto mehr weiß man.", "Je mehr man lernt, umso mehr weiß man."], "mehr … mehr."),
    tr("je … umso ile birleştir.", "Der Urlaub ist lang. Ich bin entspannt.", ["Je länger der Urlaub ist, umso entspannter bin ich.", "Je länger der Urlaub ist, desto entspannter bin ich."], "länger / entspannter."),
    fix("Je mehr er arbeitet, desto er ist müder.", ["Je mehr er arbeitet, desto müder ist er."], "desto müder ist er."),
    fix("Je schneller fährt man, desto gefährlicher ist es.", ["Je schneller man fährt, desto gefährlicher ist es."], "je: fiil sonda."),
    tl("Ne kadar beklersek o kadar pahalı olur.", ["Je länger wir warten, desto teurer wird es.", "Je länger wir warten, umso teurer wird es."], "je länger, desto teurer.")
  ],
  prod: [
    ["writing", "Dil öğrenme hakkında üç 'ne kadar … o kadar' cümlesi yaz.", "Je mehr man spricht, desto weniger Angst hat man vor Fehlern. Je öfter ich deutsche Filme sehe, umso besser verstehe ich die Umgangssprache. Je früher man anfängt, desto leichter ist es.", "Ne kadar çok konuşursan hatalardan o kadar az korkarsın. Almanca filmleri ne kadar sık izlersem günlük dili o kadar iyi anlıyorum. Ne kadar erken başlarsan o kadar kolay olur.", ["Üç cümle", "Söz dizimi", "Komparativ"]],
    ["speaking", "Şehir hayatı ile köy hayatını karşılaştır.", "Je größer die Stadt ist, desto teurer sind die Wohnungen. Aber je kleiner das Dorf ist, umso weniger Arbeit gibt es.", "Şehir ne kadar büyükse daireler o kadar pahalı. Ama köy ne kadar küçükse o kadar az iş var.", ["je … desto/umso", "Komparativ", "Karşılaştırma"]]
  ],
  rev: [["recall", "Ne kadar çok pratik yaparsam o kadar güven kazanırım.", "Je mehr ich übe, desto sicherer werde ich."], ["recognition", "Ne kadar erken o kadar iyi.", "Je früher, desto besser."], ["production", "Yükseldikçe hava soğur.", "Je höher man steigt, desto kälter wird es."], ["contrast", "desto / umso", "Je mehr, desto besser. / Je mehr, umso besser."]]
});

L({ id: "B2-24", cv: 3, related: ["B2-12", "B1-27", "C1-13"], src: "Funktionsverbgefüge",
  sub: ["isim + fiil kalıbı (zur Verfügung stehen)", "anlamı isim taşır, fiil işlevseldir", "tek fiil karşılığı (in Betracht ziehen = erwägen)", "edilgen anlamlı kalıplar (zur Diskussion kommen)", "resmî üslup"],
  goals: ["Sık kullanılan isim-fiil kalıplarını tanır ve tek fiil karşılıklarını bilir.", "Kalıplardaki edat ve artikel biçimini (zur, in, zum) doğru kullanır.", "Resmî yazılarda bu kalıpları uygun bağlamda kullanır."],
  rules: [
    ["Yapı", "Anlamın büyük kısmı isimdedir; fiil (stellen, bringen, kommen, nehmen, treffen) anlamca zayıflar ama başlangıç, durum ya da etkenlik gibi farkları taşır: in Kraft treten (başlamak) / in Kraft sein (durum) / in Kraft setzen (yürürlüğe koymak).", "eine Entscheidung treffen = entscheiden · einen Antrag stellen = beantragen", "Kalıp olarak öğren: fiil çoğu zaman sabittir; bazı kalıplarda iki fiil de olur: eine Entscheidung treffen / fällen."],
    ["Edatlı kalıplar", "zur Verfügung stehen/stellen, in Betracht ziehen, zum Ausdruck bringen, in Kraft treten, zur Sprache bringen.", "Wir stellen Ihnen ein Zimmer zur Verfügung.", "Artikel çoğu zaman kaynaşmıştır: zur, zum, im."],
    ["Etken / edilgen", "bringen/stellen: etken (bir şeyi bir duruma getirmek). kommen/finden: çoğu zaman edilgen ya da süreç anlamı (Anwendung finden ≈ angewendet werden). Her kalıbı tek tek öğren.", "etwas zur Sprache bringen (konuyu açmak) ↔ zur Sprache kommen (konu açılmak) · Anwendung finden = angewendet werden", "Resmî ve idari dilde yaygın."]
  ],
  tables: [["Sık kalıplar", ["Kalıp", "Tek fiil", "Türkçe"], [["eine Entscheidung treffen", "entscheiden", "karar vermek"], ["einen Antrag stellen", "beantragen", "başvuru yapmak"], ["in Betracht ziehen", "erwägen", "göz önünde bulundurmak"], ["zur Verfügung stehen", "verfügbar sein", "hazır olmak"], ["zum Ausdruck bringen", "ausdrücken", "ifade etmek"], ["Kritik üben an", "kritisieren", "eleştirmek"], ["in Kraft treten", "gültig werden", "yürürlüğe girmek"]]]],
  ex: [
    ["Das Angebot steht Ihnen bis Freitag zur Verfügung.", "Teklif cumaya kadar geçerli.", "zur Verfügung stehen."],
    ["Wir müssen bald eine Entscheidung treffen.", "Yakında bir karar vermemiz gerekiyor.", "= entscheiden."],
    ["Sie hat einen Antrag auf Elterngeld gestellt.", "Ebeveyn parası için başvurdu.", "= beantragen."],
    ["Wir ziehen diese Möglichkeit in Betracht.", "Bu olasılığı göz önünde bulunduruyoruz.", "= erwägen."],
    ["Er brachte seine Freude zum Ausdruck.", "Sevincini dile getirdi.", "= ausdrücken."],
    ["Das neue Gesetz tritt im Januar in Kraft.", "Yeni yasa ocakta yürürlüğe giriyor.", "in Kraft treten."],
    ["In der Sitzung kam das Thema zur Sprache.", "Toplantıda konu açıldı.", "Edilgen anlam."],
    ["Die Opposition übt scharfe Kritik an der Regierung.", "Muhalefet hükümeti sert eleştiriyor.", "Kritik üben an."],
    ["Die Methode findet in vielen Schulen Anwendung.", "Yöntem birçok okulda uygulanıyor.", "= angewendet werden."],
    ["Bitte nehmen Sie Kontakt mit uns auf.", "Lütfen bizimle iletişime geçin.", "Kontakt aufnehmen."]
  ],
  cmp: [
    ["kalıp / tek fiil", [["Wir treffen eine Entscheidung.", "Bir karar veriyoruz."], ["Wir entscheiden.", "Karar veriyoruz."]], "Kalıp daha resmî."],
    ["bringen / kommen", [["Er bringt das Thema zur Sprache.", "Konuyu açıyor."], ["Das Thema kommt zur Sprache.", "Konu açılıyor."]], "bringen: etken; kommen: edilgen anlam."]
  ],
  err: [
    ["eine Entscheidung machen", "eine Entscheidung treffen", "Kalıp: treffen."],
    ["einen Antrag machen", "einen Antrag stellen", "Kalıp: stellen."],
    ["in Betracht nehmen", "in Betracht ziehen", "Kalıp: ziehen."],
    ["Das Zimmer steht zu Verfügung.", "Das Zimmer steht zur Verfügung.", "zur (zu der)."]
  ],
  mem: [["rule", "Kalıbı bütün olarak öğren: Entscheidung → treffen, Antrag → stellen, Betracht → ziehen."], ["image", "Fiil boş bir kap, anlamı isim doldurur."]],
  q: [
    gap("Wir müssen eine Entscheidung ___.", "fiil", ["treffen", "fällen"], "eine Entscheidung treffen.", { machen: "Kalıp: treffen." }),
    gap("Sie hat einen Antrag auf ein Stipendium ___.", "Partizip II", ["gestellt"], "einen Antrag stellen."),
    gap("Das Zimmer steht Ihnen ab Montag zur ___.", "isim", ["Verfügung"], "zur Verfügung."),
    gap("Wir ziehen alle Möglichkeiten in ___.", "isim", ["Betracht"], "in Betracht ziehen."),
    gap("Das Gesetz tritt im Juli in ___.", "isim", ["Kraft"], "in Kraft treten."),
    mc("„etwas in Betracht ziehen“ =", ["erwägen", "ablehnen", "vergessen"], 0, "göz önünde bulundurmak."),
    mc("Hangisi edilgen anlamlıdır?", ["Das Thema kam zur Sprache.", "Er brachte das Thema zur Sprache.", "Sie stellte das Thema zur Diskussion."], 0, "kommen: edilgen anlam."),
    ord("Sıraya koy: Sevincini dile getirdi.", ["Er", "brachte", "seine", "Freude", "zum", "Ausdruck"], ["Er brachte seine Freude zum Ausdruck."], "zum Ausdruck bringen."),
    tr("Kalıpla yeniden yaz.", "Wir entscheiden morgen.", ["Wir treffen morgen eine Entscheidung.", "Morgen treffen wir eine Entscheidung.", "Wir fällen morgen eine Entscheidung."], "eine Entscheidung treffen."),
    tr("Tek fiille yeniden yaz.", "Sie übt Kritik an dem Plan.", ["Sie kritisiert den Plan."], "Kritik üben an → kritisieren."),
    fix("Ich möchte einen Antrag machen.", ["Ich möchte einen Antrag stellen."], "stellen."),
    fix("Wir nehmen diese Idee in Betracht.", ["Wir ziehen diese Idee in Betracht."], "ziehen."),
    tl("Yeni yasa ocakta yürürlüğe giriyor.", ["Das neue Gesetz tritt im Januar in Kraft."], "in Kraft treten.")
  ],
  prod: [
    ["writing", "Bir kuruma resmî bir e-posta: en az dört isim-fiil kalıbı.", "Sehr geehrte Damen und Herren, ich möchte einen Antrag auf Verlängerung meines Visums stellen. Die nötigen Unterlagen stelle ich Ihnen gern zur Verfügung. Bitte ziehen Sie auch meine Arbeitssituation in Betracht. Ich bitte Sie, möglichst bald eine Entscheidung zu treffen.", "Sayın yetkililer, vizemin uzatılması için başvuru yapmak istiyorum. Gerekli belgeleri memnuniyetle size sunarım. Lütfen iş durumumu da göz önünde bulundurun. Mümkün olduğunca kısa sürede karar vermenizi rica ederim.", ["Dört kalıp", "Doğru fiil", "Resmî ton"]],
    ["speaking", "Bir toplantıyı özetle: hangi konular açıldı, hangi kararlar alındı?", "In der Sitzung kamen viele Themen zur Sprache. Ein Kollege übte Kritik am neuen Plan. Am Ende haben wir eine Entscheidung getroffen: Die Regel tritt im Mai in Kraft.", "Toplantıda birçok konu açıldı. Bir meslektaş yeni planı eleştirdi. Sonunda bir karar verdik: Kural mayısta yürürlüğe giriyor.", ["Kalıplar", "Etken/edilgen", "Özet"]]
  ],
  rev: [["recall", "Yakında bir karar vermemiz gerekiyor.", "Wir müssen bald eine Entscheidung treffen."], ["recognition", "Teklif cumaya kadar geçerli.", "Das Angebot steht Ihnen bis Freitag zur Verfügung."], ["production", "Ebeveyn parası için başvurdu.", "Sie hat einen Antrag auf Elterngeld gestellt."], ["contrast", "Konuyu açıyor / konu açılıyor", "Er bringt das Thema zur Sprache. / Das Thema kommt zur Sprache."]]
});
