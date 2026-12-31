// B1-30 … B1-34
L({ id: "B1-30", cv: 3, related: ["A2-27", "A2-12", "B1-31"], src: "Adverbien und Stellung der Satzglieder",
  sub: ["zarf türleri: zaman, yer, tarz, neden", "cümle zarfları: leider, vielleicht, zum Glück, wahrscheinlich", "1. konum (Vorfeld): vurgu ve bağlantı", "orta alanda sıra", "gern / lieber / am liebsten"],
  goals: ["Zarfları türlerine göre tanır ve orta alanda doğal sıraya koyar.", "Cümle zarflarını (leider, vielleicht, zum Glück) orta alanın başında ya da 1. konumda kullanır.", "Bir öğeyi vurgulamak veya önceki cümleye bağlamak için 1. konuma taşır; fiilin ikinci kaldığını korur."],
  rules: [
    ["Zarf türleri", "Zaman (heute, bald, oft), yer (hier, oben, draußen), tarz (gern, allein; zarf görevinde sıfat: schnell), neden/sonuç (deshalb = bu nedenle), karşıtlık/ödünleme (trotzdem = buna rağmen). Orta alanda nötr sıra eğilimi: zaman – neden – tarz – yer (A2-27); vurgu bu sırayı değiştirebilir.", "Ich fahre morgen deshalb allein dorthin.", "Bu bir eğilimdir; vurgu sırayı değiştirebilir."],
    ["Cümle zarfları", "Bütün cümle hakkında konuşanın görüşü: leider, vielleicht, wahrscheinlich, zum Glück, hoffentlich, natürlich. Orta alanın başına yakın ya da 1. konumda durur.", "Ich kann leider nicht kommen. · Leider kann ich nicht kommen.", "hoffentlich: umarım (Hoffentlich regnet es nicht)."],
    ["1. konum", "Herhangi bir öğe 1. konuma gelebilir: vurgu ya da bağlantı için. Bildirme cümlesinde fiil ikinci kalır, özne fiilin arkasına geçer.", "Am Wochenende arbeite ich nicht. · Das weiß ich nicht.", "Bilinen bilgi (das, dort, dann) 1. konumda bağlantı kurar."]
  ],
  tables: [["1. konum değişimi", ["1. konum", "Fiil", "Geri kalan"], [["Ich", "fahre", "morgen leider allein nach Köln."], ["Morgen", "fahre", "ich leider allein nach Köln."], ["Leider", "fahre", "ich morgen allein nach Köln."], ["Nach Köln", "fahre", "ich morgen leider allein."]]]],
  ex: [
    ["Ich kann leider nicht kommen.", "Maalesef gelemiyorum.", "Cümle zarfı orta alanda."],
    ["Leider kann ich nicht kommen.", "Maalesef gelemiyorum.", "1. konumda: fiil + özne."],
    ["Hoffentlich regnet es morgen nicht.", "Umarım yarın yağmur yağmaz.", "hoffentlich."],
    ["Zum Glück hat niemand etwas gemerkt.", "Neyse ki kimse bir şey fark etmedi.", "zum Glück."],
    ["Am Wochenende arbeite ich nicht.", "Hafta sonu çalışmam.", "Zaman vurgusu."],
    ["Das weiß ich nicht.", "Bunu bilmiyorum.", "Nesne 1. konumda."],
    ["Ich gehe heute wahrscheinlich früher nach Hause.", "Bugün muhtemelen daha erken eve gideceğim.", "wahrscheinlich."],
    ["Draußen spielen die Kinder.", "Çocuklar dışarıda oynuyor.", "Yer 1. konumda."],
    ["Ich trinke lieber Tee als Kaffee.", "Çayı kahveye tercih ederim.", "lieber."],
    ["Am liebsten esse ich Döner.", "En çok döner yemeyi severim.", "am liebsten."],
    ["Dort habe ich meine Frau kennengelernt.", "Eşimle orada tanıştım.", "dort: bağlantı."]
  ],
  cmp: [
    ["Nötr / vurgulu", [["Ich habe meine Frau in Izmir kennengelernt.", "Eşimle İzmir'de tanıştım."], ["In Izmir habe ich meine Frau kennengelernt.", "İzmir'de (başka yerde değil) tanıştım."]], "1. konum vurgu veya bağlantı verir."],
    ["gern / lieber / am liebsten", [["Ich trinke gern Tee.", "Çay içmeyi severim."], ["Ich trinke lieber Tee.", "Çayı tercih ederim."], ["Am liebsten trinke ich Tee.", "En çok çay içmeyi severim."]], "gern'in karşılaştırma biçimleri."]
  ],
  err: [
    ["Leider ich kann nicht kommen.", "Leider kann ich nicht kommen.", "Fiil ikinci."],
    ["Ich kann nicht leider kommen.", "Ich kann leider nicht kommen.", "Cümle zarfı nicht'ten önce."],
    ["Am Wochenende ich arbeite nicht.", "Am Wochenende arbeite ich nicht.", "Fiil ikinci."],
    ["Ich trinke mehr gern Tee.", "Ich trinke lieber Tee.", "gern → lieber."]
  ],
  mem: [["rule", "1. sandalyeye kim oturursa otursun, fiil ikinci sandalyeden kalkmaz."], ["image", "leider bir iç çekiş: cümlenin başında ya da hemen başlangıcında duyulur."]],
  q: [
    ord("Sıraya koy (Leider ile başla): Maalesef gelemiyorum.", ["kann", "ich", "nicht", "kommen"], ["Leider kann ich nicht kommen."], "Fiil + özne.", "Leider "),
    ord("Sıraya koy: Hafta sonu çalışmam.", ["am", "Wochenende", "arbeite", "ich", "nicht"], ["Am Wochenende arbeite ich nicht."], "Fiil ikinci."),
    gap("Ich kann ___ nicht kommen.", "maalesef", ["leider"], "leider."),
    gap("___ regnet es morgen nicht.", "umarım", ["Hoffentlich"], "hoffentlich."),
    gap("Ich trinke ___ Tee als Kaffee.", "tercih", ["lieber"], "gern → lieber."),
    gap("Am ___ esse ich Döner.", "en çok", ["liebsten"], "am liebsten."),
    mc("Doğru olan hangisi?", ["Zum Glück hat niemand etwas gemerkt.", "Zum Glück niemand hat etwas gemerkt.", "Zum Glück niemand etwas gemerkt hat."], 0, "Fiil ikinci."),
    mc("Doğru olan hangisi?", ["Ich kann leider nicht kommen.", "Ich kann nicht leider kommen.", "Ich leider kann nicht kommen."], 0, "leider nicht'ten önce; fiil ikinci."),
    tr("'dort' öğesini başa al.", "Ich habe dort meine Frau kennengelernt.", ["Dort habe ich meine Frau kennengelernt."], "Fiil + özne."),
    tr("wahrscheinlich ekle.", "Ich gehe heute früher nach Hause.", ["Ich gehe heute wahrscheinlich früher nach Hause.", "Wahrscheinlich gehe ich heute früher nach Hause.", "Ich gehe wahrscheinlich heute früher nach Hause."], "Cümle zarfı."),
    fix("Leider ich kann nicht kommen.", ["Leider kann ich nicht kommen."], "kann ich."),
    fix("Ich trinke mehr gern Tee.", ["Ich trinke lieber Tee."], "lieber."),
    tl("Bunu bilmiyorum.", ["Das weiß ich nicht.", "Ich weiß das nicht.", "Ich weiß es nicht."], "Nesne 1. konumda.")
  ],
  prod: [
    ["writing", "Bir davete kibar bir ret yaz: leider, vielleicht, hoffentlich, zum Glück ve farklı 1. konumlar.", "Liebe Sabine, vielen Dank für die Einladung! Leider kann ich am Samstag nicht kommen, ich muss arbeiten. Vielleicht können wir uns nächste Woche treffen? Zum Glück habe ich am Mittwoch frei. Hoffentlich habt ihr eine schöne Party!", "Sevgili Sabine, davet için çok teşekkürler! Maalesef cumartesi gelemiyorum, çalışmam gerekiyor. Belki gelecek hafta buluşabiliriz? Neyse ki çarşamba boşum. Umarım güzel bir parti olur!", ["Cümle zarfları", "Fiil ikinci", "Kibar ton"]],
    ["speaking", "Yemek tercihlerini anlat: gern, lieber, am liebsten.", "Ich esse gern Fisch, aber noch lieber esse ich Gemüse. Am liebsten esse ich die Gerichte meiner Mutter.", "Balık yemeyi severim ama sebzeyi daha çok severim. En çok annemin yemeklerini severim.", ["gern / lieber / am liebsten", "1. konum", "Doğal konuşma"]]
  ],
  rev: [["recall", "Maalesef gelemiyorum.", "Leider kann ich nicht kommen."], ["recognition", "Umarım yarın yağmur yağmaz.", "Hoffentlich regnet es morgen nicht."], ["production", "En çok döner yemeyi severim.", "Am liebsten esse ich Döner."], ["contrast", "Çay içmeyi severim. / Çayı tercih ederim.", "Ich trinke gern Tee. / Ich trinke lieber Tee."]]
});

L({ id: "B1-31", cv: 2, related: ["A1-16", "B1-30", "A1-26"], src: "Negation",
  sub: ["cümle olumsuzluğu: nicht sona doğru", "nicht + yüklem, mastar, Partizip, ön ek", "öğe olumsuzluğu: nicht + öğe … sondern", "kein / nicht", "doch: olumsuz soruya evet"],
  goals: ["Bütün cümleyi olumsuzlarken nicht'i sona doğru, ikinci parçaların (mastar, Partizip, ön ek, yüklem) önüne koyar.", "Tek bir öğeyi vurgulu olumsuzlarken nicht'i o öğenin önüne koyar ve sondern ile düzeltir.", "Olumsuz soruya olumlu cevapta doch kullanır."],
  rules: [
    ["Cümle olumsuzluğu", "nicht belirli nesnelerden ve zaman zarflarından sonra, ama yüklem, yön/yer öbeği, mastar, Partizip II ve ayrılabilen ön ekten önce gelir.", "Ich kaufe das Auto nicht. · Ich bin nicht müde. · Ich habe ihn nicht gesehen.", "Edatlı nesne: Ich warte nicht auf ihn."],
    ["Öğe olumsuzluğu", "Yalnız bir öğe olumsuzlanırsa nicht doğrudan o öğenin önüne gelir; çoğu zaman sondern ile devam edilir.", "Nicht ich habe das gemacht, sondern mein Bruder. · Ich fahre nicht heute, sondern morgen.", "Vurgu olumsuzlanan öğenin üzerindedir."],
    ["kein / doch", "Belirsiz veya artikelsiz isimde kein; belirli ya da iyelikli isimde nicht (Das ist nicht mein Auto). Olumsuz bir soruya 'evet' derken doch.", "Hast du keine Zeit? – Doch, ich habe Zeit.", "Ja burada yanlış olur."]
  ],
  tables: [["nicht'in yeri", ["Durum", "Örnek"], [["Belirli nesne", "Ich kenne den Mann nicht."], ["Yüklem (sıfat / isim)", "Das ist nicht teuer."], ["Yer / yön", "Er wohnt nicht in Berlin."], ["Mastar", "Ich kann heute nicht kommen."], ["Partizip II", "Ich habe es nicht gewusst."], ["Ayrılabilen ön ek", "Der Zug kommt nicht an."], ["Öğe olumsuzluğu", "Nicht heute, sondern morgen."]]]],
  ex: [
    ["Ich kenne den Mann nicht.", "Adamı tanımıyorum.", "Belirli nesneden sonra."],
    ["Das Essen ist nicht teuer.", "Yemek pahalı değil.", "Yüklemden önce."],
    ["Ich habe es nicht gewusst.", "Bilmiyordum.", "Partizip'ten önce."],
    ["Der Zug kommt heute nicht an.", "Tren bugün varmıyor.", "Ön ekten önce."],
    ["Er wohnt nicht in Berlin, sondern in Potsdam.", "Berlin'de değil, Potsdam'da oturuyor.", "Öğe olumsuzluğu."],
    ["Nicht ich habe das gemacht, sondern mein Bruder.", "Bunu ben değil, kardeşim yaptı.", "Özne olumsuzlanıyor."],
    ["Ich fahre nicht heute, sondern morgen.", "Bugün değil, yarın gidiyorum.", "Zaman olumsuzlanıyor."],
    ["Hast du keine Zeit? – Doch, ich habe Zeit.", "Vaktin yok mu? – Var, vaktim var.", "doch."],
    ["Ich warte nicht auf dich.", "Seni beklemiyorum.", "Edatlı nesneden önce."],
    ["Wir haben noch nicht gegessen.", "Henüz yemek yemedik.", "noch nicht."]
  ],
  cmp: [
    ["Cümle / öğe", [["Ich habe das Buch nicht gelesen.", "Kitabı okumadım."], ["Ich habe nicht das Buch gelesen, sondern den Artikel.", "Kitabı değil, makaleyi okudum."]], "Öğe olumsuzluğunda nicht öğenin önünde."],
    ["Ja / Doch", [["Hast du Zeit? – Ja.", "Vaktin var mı? – Evet."], ["Hast du keine Zeit? – Doch.", "Vaktin yok mu? – Var."]], "Olumsuz soruya olumlu cevap: doch."]
  ],
  err: [
    ["Ich habe nicht es gewusst.", "Ich habe es nicht gewusst.", "Zamir nesneden sonra."],
    ["Der Zug kommt nicht heute an. (cümle olumsuzluğu)", "Der Zug kommt heute nicht an.", "Zaman zarfından sonra, ön ekten önce."],
    ["Hast du keine Zeit? – Ja, ich habe Zeit.", "Hast du keine Zeit? – Doch, ich habe Zeit.", "doch."],
    ["Ich habe nicht ein Auto.", "Ich habe kein Auto.", "Belirsiz isim: kein. Sayıya vurgu yapılıyorsa nicht ein mümkündür: Ich habe nicht ein Auto, sondern zwei.", "context"]
  ],
  mem: [["rule", "nicht ikinci parçanın hemen önünde durur: nicht + gewusst / kommen / an / müde."], ["image", "Öğe olumsuzluğu bir parmakla gösterme: nicht HEUTE, sondern morgen."]],
  q: [
    ord("Sıraya koy: Bilmiyordum.", ["ich", "habe", "es", "nicht", "gewusst"], ["Ich habe es nicht gewusst."], "Partizip önünde nicht."),
    ord("Sıraya koy: Tren bugün varmıyor.", ["der", "Zug", "kommt", "heute", "nicht", "an"], ["Der Zug kommt heute nicht an."], "Ön ek önünde nicht."),
    ord("Sıraya koy: Adamı tanımıyorum.", ["ich", "kenne", "den", "Mann", "nicht"], ["Ich kenne den Mann nicht."], "Belirli nesneden sonra."),
    gap("Hast du keine Zeit? – ___, ich habe Zeit.", "olumlu cevap", ["Doch"], "doch.", { Ja: "Olumsuz soruya olumlu cevap: doch." }),
    gap("Ich habe ___ Auto.", "olumsuz", ["kein"], "kein Auto."),
    gap("Er wohnt nicht in Berlin, ___ in Potsdam.", "düzeltme", ["sondern"], "sondern."),
    mc("'Bunu ben değil, kardeşim yaptı.' hangisi?", ["Nicht ich habe das gemacht, sondern mein Bruder.", "Ich habe das nicht gemacht, sondern mein Bruder.", "Ich nicht habe das gemacht, aber mein Bruder."], 0, "Öğe olumsuzluğu: nicht + ich.", { 1: "Bu 'yapmadım' der; özne vurgusu kaybolur." }),
    mc("Doğru olan hangisi?", ["Wir haben noch nicht gegessen.", "Wir haben nicht noch gegessen.", "Wir haben noch gegessen nicht."], 0, "noch nicht."),
    tr("Olumsuz yap (cümle olumsuzluğu).", "Das Essen ist teuer.", ["Das Essen ist nicht teuer."], "Yüklemden önce."),
    tr("Öğeyi olumsuzla: heute → morgen.", "Ich fahre heute.", ["Ich fahre nicht heute, sondern morgen."], "nicht heute, sondern morgen."),
    fix("Ich habe nicht es gewusst.", ["Ich habe es nicht gewusst."], "es nicht."),
    fix("Ich habe nicht ein Auto.", ["Ich habe kein Auto."], "kein."),
    tl("Seni beklemiyorum.", ["Ich warte nicht auf dich."], "nicht + auf dich.")
  ],
  prod: [
    ["writing", "Bir yanlış anlamayı düzelten mesaj yaz: öğe olumsuzluğu ve sondern ile.", "Hallo Tarık, kleine Korrektur: Das Treffen ist nicht am Montag, sondern am Dienstag. Und wir treffen uns nicht im Café, sondern bei mir zu Hause. Ich habe die Nachricht gestern nicht richtig gelesen, sorry!", "Merhaba Tarık, küçük bir düzeltme: Buluşma pazartesi değil, salı. Kafede değil, bende buluşuyoruz. Dünkü mesajı doğru okumamışım, kusura bakma!", ["nicht + öğe + sondern", "Cümle olumsuzluğu", "Doğal mesaj"]],
    ["speaking", "Bir arkadaşın olumsuz sorular soruyor; doch ile cevap ver.", "Hast du keinen Hunger? – Doch, ich habe großen Hunger! Kommst du nicht mit? – Doch, ich komme gleich mit.", "Aç değil misin? – Hem de nasıl, çok açım! Gelmiyor musun? – Geliyorum, hemen geliyorum.", ["doch", "kein / nicht", "Doğal konuşma"]]
  ],
  rev: [["recall", "Bilmiyordum.", "Ich habe es nicht gewusst."], ["recognition", "Bunu ben değil, kardeşim yaptı.", "Nicht ich habe das gemacht, sondern mein Bruder."], ["production", "Vaktin yok mu? – Var, vaktim var.", "Hast du keine Zeit? – Doch, ich habe Zeit."], ["contrast", "Kitabı okumadım. / Kitabı değil, makaleyi okudum.", "Ich habe das Buch nicht gelesen. / Ich habe nicht das Buch gelesen, sondern den Artikel."]]
});

L({ id: "B1-32", cv: 3, related: ["A2-05", "B1-06", "B1-33"], src: "Wortbildung",
  sub: ["isim ekleri: -ung, -heit, -keit, -schaft (die)", "-er / -in: yapan kişi", "sıfat ekleri: -lich, -ig, -bar, -los", "ön ekler: un-, miss-", "birleşik isimler: cins son parçadan"],
  goals: ["Sık isim eklerini tanır ve cinslerini çıkarır (-ung, -heit, -keit, -schaft → die).", "Fiil ve isimlerden sıfat türetir (-lich, -ig, -bar, -los) ve un- ile olumsuz anlam verir.", "Birleşik isimlerde cinsin son parçadan geldiğini uygular (die Haustür)."],
  rules: [
    ["İsim yapma", "Fiilden: -ung (wohnen → die Wohnung). Sıfattan: -heit / -keit (frei → die Freiheit, möglich → die Möglichkeit). İsimden: -schaft (Freund → die Freundschaft). Bu eklerin hepsi dişildir.", "die Lösung, die Gesundheit, die Freundlichkeit", "Kişi: -er (lehren → der Lehrer), dişil -in (die Lehrerin). Mastardan nötr isim: das Essen, das Schwimmen."],
    ["Sıfat yapma", "-lich (Freund → freundlich), -ig (Sonne → sonnig), -bar (essen → essbar: yenebilir), -los (Arbeit → arbeitslos: -sız).", "lesbar, kostenlos, gefährlich, lustig", "un-: olumsuz (unfreundlich, unmöglich). -voll: -li (wertvoll)."],
    ["Birleşik isimler", "Son parça (temel sözcük) cinsi ve anlamı belirler; öndeki parça açıklar. Arada bazen -s- (Arbeitsplatz) ya da -n- (Sonnenbrille) bulunur.", "das Haus + die Tür → die Haustür", "der Bahnhof + das Café → das Bahnhofscafé."]
  ],
  tables: [["Türetme ekleri", ["Ek", "Kaynak → sonuç", "Anlam / cins"], [["-ung", "lösen → die Lösung", "eylem/sonuç · die"], ["-heit", "krank → die Krankheit", "durum · die"], ["-keit", "möglich → die Möglichkeit", "durum · die"], ["-schaft", "Nachbar → die Nachbarschaft", "topluluk · die"], ["-er", "fahren → der Fahrer", "yapan kişi · der"], ["-lich", "Freund → freundlich", "sıfat"], ["-bar", "trinken → trinkbar", "-ebilir"], ["-los", "Arbeit → arbeitslos", "-sız"]]]],
  ex: [
    ["Die Wohnung ist schön.", "Daire güzel.", "wohnen → Wohnung."],
    ["Gesundheit ist das Wichtigste.", "Sağlık en önemli şey.", "gesund → Gesundheit."],
    ["Das ist keine gute Lösung.", "Bu iyi bir çözüm değil.", "lösen → Lösung."],
    ["Unsere Freundschaft ist mir wichtig.", "Arkadaşlığımız benim için önemli.", "-schaft."],
    ["Der Eintritt ist kostenlos.", "Giriş ücretsiz.", "-los."],
    ["Ist das Wasser trinkbar?", "Bu su içilebilir mi?", "-bar."],
    ["Der Verkäufer war sehr unfreundlich.", "Satıcı hiç nazik değildi.", "un- + freundlich."],
    ["Heute ist es sonnig und windig.", "Bugün güneşli ve rüzgârlı.", "-ig."],
    ["Wo ist die Haustür?", "Bina kapısı nerede?", "das Haus + die Tür → die."],
    ["Mein Arbeitsplatz ist in der Stadtmitte.", "İş yerim şehir merkezinde.", "Arbeit + s + Platz."],
    ["Die Möglichkeit, im Ausland zu arbeiten, ist toll.", "Yurt dışında çalışma imkânı harika.", "-keit."]
  ],
  cmp: [
    ["-heit / -keit", [["frei → die Freiheit", "özgürlük"], ["möglich → die Möglichkeit", "imkân"]], "-keit çoğunlukla -lich, -ig, -bar ile biten sıfatlardan sonra."],
    ["Birleşik ismin cinsi", [["der Kühlschrank", "buzdolabı (der Schrank)"], ["die Kühlbox", "soğutucu kutu (die Box)"]], "Cins son parçadan."]
  ],
  err: [
    ["der Wohnung", "die Wohnung", "-ung: dişil."],
    ["das Haustür", "die Haustür", "Cins son parçadan: die Tür."],
    ["Der Eintritt ist kostlos.", "Der Eintritt ist kostenlos.", "Kosten + los."],
    ["Das ist inmöglich.", "Das ist unmöglich.", "Olumsuz ön ek: un-."]
  ],
  mem: [["rule", "-ung, -heit, -keit, -schaft: dört dişi kardeş; hepsi die."], ["image", "Birleşik isim bir tren: cinsi son vagon taşır."]],
  q: [
    gap("___ Wohnung ist schön.", "artikel", ["Die"], "-ung: die.", { Der: "-ung ekli isimler dişil." }),
    gap("Das ist keine gute ___. (lösen)", "isim", ["Lösung"], "lösen → Lösung."),
    gap("Der Eintritt ist ___. (Kosten + -sız)", "sıfat", ["kostenlos"], "kostenlos."),
    gap("Ist das Wasser ___? (trinken + -ebilir)", "sıfat", ["trinkbar"], "trinkbar."),
    gap("Der Verkäufer war sehr ___. (freundlich değil)", "sıfat", ["unfreundlich"], "un- + freundlich."),
    gap("___ Haustür ist offen.", "artikel", ["Die"], "die Tür → die Haustür."),
    mc("'möglich' sıfatından isim hangisi?", ["die Möglichkeit", "die Möglichheit", "das Möglichung"], 0, "-keit."),
    mc("'der Arbeitsplatz' kelimesinin cinsi neden der?", ["Son parça der Platz olduğu için.", "İlk parça die Arbeit olduğu için.", "Bütün birleşik isimler der olduğu için."], 0, "Cins son parçadan."),
    tr("Sıfattan isim yap.", "gesund", ["die Gesundheit", "Gesundheit"], "-heit."),
    tr("İsimden isim yap (-schaft).", "der Freund", ["die Freundschaft", "Freundschaft"], "-schaft."),
    fix("Das ist inmöglich.", ["Das ist unmöglich."], "un-."),
    fix("Das Haustür ist offen.", ["Die Haustür ist offen."], "die."),
    tl("Bugün güneşli ve rüzgârlı.", ["Heute ist es sonnig und windig.", "Es ist heute sonnig und windig."], "-ig.")
  ],
  prod: [
    ["writing", "Bir iş ilanı yaz: türetilmiş kelimelerle (Erfahrung, Zuverlässigkeit, freundlich, flexibel …).", "Wir suchen eine freundliche und zuverlässige Verkäuferin. Erfahrung im Verkauf ist wünschenswert. Wir bieten einen sicheren Arbeitsplatz, eine gute Bezahlung und kostenlose Weiterbildung. Pünktlichkeit und Teamfähigkeit sind uns wichtig.", "Güler yüzlü ve güvenilir bir satış elemanı arıyoruz. Satış deneyimi tercih sebebidir. Güvenli bir iş yeri, iyi maaş ve ücretsiz eğitim sunuyoruz. Dakiklik ve takım çalışması bizim için önemli.", ["En az altı türetilmiş kelime", "Cins doğru", "İlan dili"]],
    ["speaking", "Bir ürün tanıt: -bar, -los, -lich sıfatlarıyla.", "Diese Flasche ist praktisch: Sie ist wiederverwendbar, bruchsicher und spülmaschinenfest. Und die App dazu ist kostenlos.", "Bu şişe pratik: Yeniden kullanılabilir, kırılmaz ve bulaşık makinesinde yıkanabilir. Uygulaması da ücretsiz.", ["Türetilmiş sıfatlar", "Birleşik sözcükler", "Doğal tanıtım"]]
  ],
  rev: [["recall", "Giriş ücretsiz.", "Der Eintritt ist kostenlos."], ["recognition", "Bu iyi bir çözüm değil.", "Das ist keine gute Lösung."], ["production", "Bu su içilebilir mi?", "Ist das Wasser trinkbar?"], ["contrast", "özgürlük / imkân", "die Freiheit / die Möglichkeit"]]
});

L({ id: "B1-33", cv: 3, related: ["A2-01", "B1-06", "B1-32"], src: "Partizipialattribute",
  sub: ["Partizip I: mastar + d (weinend)", "Partizip II: gekocht, geöffnet", "sıfat gibi çekilir", "Partizip I = etken, süren; Partizip II = edilgen/bitmiş", "ilgi cümlesi karşılığı"],
  goals: ["Partizip I'i (mastar + -d) ve Partizip II'yi isim önünde sıfat olarak kullanır.", "Ortaç sıfatı sıfat çekimine göre çeker (das weinende Kind, ein gekochtes Ei).", "Partizip I'in süren/etken, Partizip II'nin bitmiş/edilgen anlamını ilgi cümlesiyle eşler."],
  rules: [
    ["Partizip I", "Mastar + -d: weinen → weinend. Eylem cümlenin anlattığı zamanla aynı anda sürüyor ve isim eylemi yapıyor (etken): die damals in Berlin lebende Frau = die Frau, die damals in Berlin lebte.", "das weinende Kind = das Kind, das weint", "Türkçe '-en / -an': ağlayan çocuk."],
    ["Partizip II", "Geçişli fiilde isim eylemden etkilenmiştir (edilgen): das gekochte Ei. sein ile Perfekt yapan fiilde isim eylemi yapmış ve bitirmiştir (etken): der angekommene Zug = der Zug, der angekommen ist.", "das gekochte Ei = das Ei, das gekocht wurde", "Türkçe '-miş / -lmış': haşlanmış yumurta."],
    ["Çekim", "Ortaç sıfatlar normal sıfatlar gibi çekilir (A2-15, A2-16, B1-06).", "ein lachendes Kind · mit gebrochenem Arm", "Yüklem olarak çekimsiz: Das Fenster ist geöffnet."]
  ],
  tables: [["Partizip I / II", ["Fiil", "Partizip I", "Partizip II"], [["weinen", "das weinende Kind (ağlayan)", "—"], ["kochen", "das kochende Wasser (kaynayan)", "das gekochte Ei (haşlanmış)"], ["schlafen", "der schlafende Hund (uyuyan)", "—"], ["öffnen", "—", "das geöffnete Fenster (açılmış)"], ["steigen", "steigende Preise (artan)", "gestiegene Preise (artmış)"]]]],
  ex: [
    ["Das weinende Kind sucht seine Mutter.", "Ağlayan çocuk annesini arıyor.", "Partizip I."],
    ["Ich esse gern gekochte Eier.", "Haşlanmış yumurta yemeyi severim.", "Partizip II, çoğul."],
    ["Vorsicht, kochendes Wasser!", "Dikkat, kaynar su!", "Partizip I, artikelsiz."],
    ["Weck den schlafenden Hund nicht.", "Uyuyan köpeği uyandırma.", "Akk.: schlafenden."],
    ["Die gestohlene Tasche wurde gefunden.", "Çalınan çanta bulundu.", "Partizip II."],
    ["Steigende Preise sind ein Problem.", "Artan fiyatlar bir sorun.", "Partizip I, çoğul."],
    ["Er kam mit gebrochenem Arm ins Krankenhaus.", "Kolu kırık olarak hastaneye geldi.", "mit + Dat. artikelsiz."],
    ["Die lachenden Kinder spielen im Garten.", "Gülen çocuklar bahçede oynuyor.", "Partizip I."],
    ["Bitte schließen Sie das geöffnete Fenster.", "Lütfen açık pencereyi kapatın.", "Partizip II."],
    ["Das ist ein gut bezahlter Job.", "Bu iyi maaşlı bir iş.", "gut + Partizip II."]
  ],
  cmp: [
    ["Partizip I / II", [["das kochende Wasser", "kaynayan su (o sırada kaynıyor)"], ["das gekochte Wasser", "kaynatılmış su"]], "I: süren; II: bitmiş."],
    ["Ortaç / ilgi cümlesi", [["das weinende Kind", "ağlayan çocuk"], ["das Kind, das weint", "ağlayan çocuk"]], "Aynı anlam; ortaç daha kısa."]
  ],
  err: [
    ["das weinend Kind", "das weinende Kind", "Sıfat gibi çekilir."],
    ["Ich esse gern kochende Eier. (haşlanmış)", "Ich esse gern gekochte Eier.", "Bitmiş: Partizip II."],
    ["die gestohlende Tasche", "die gestohlene Tasche", "Partizip II: gestohlen."],
    ["Steigenden Preise sind ein Problem.", "Steigende Preise sind ein Problem.", "Artikelsiz çoğul Nom.: -e."]
  ],
  mem: [["rule", "-end = '-en/-an' (o sırada yapıyor); Partizip II = '-miş': geçişli fiilde edilgen (das bezahlte Ticket: ödenmiş), sein alan fiilde etken (der angekommene Zug: gelmiş). Her Partizip II ge- almaz: repariert, bezahlt."], ["image", "kochend su fokurduyor; gekocht su bardakta soğuyor."]],
  q: [
    gap("Das ___ Kind sucht seine Mutter. (weinen)", "Partizip I", ["weinende"], "weinende."),
    gap("Ich esse gern ___ Eier. (kochen, haşlanmış)", "Partizip II", ["gekochte"], "gekochte.", { kochende: "Haşlanmış = bitmiş: gekochte." }),
    gap("Weck den ___ Hund nicht. (schlafen)", "Partizip I", ["schlafenden"], "Akk.: schlafenden."),
    gap("Die ___ Tasche wurde gefunden. (stehlen)", "Partizip II", ["gestohlene"], "gestohlene."),
    gap("Er kam mit ___ Arm. (brechen)", "Partizip II", ["gebrochenem"], "mit + Dat.: gebrochenem."),
    mc("'Artan fiyatlar' hangisi?", ["steigende Preise", "gestiegene Preise", "steigend Preise"], 0, "Süren: Partizip I.", { 1: "gestiegene: 'artmış' (bitmiş)." }),
    mc("'das gekochte Wasser' ne demek?", ["kaynatılmış su", "kaynayan su", "kaynatacak su"], 0, "Partizip II: bitmiş."),
    tr("Ortaç sıfatla kısalt.", "das Kind, das lacht", ["das lachende Kind"], "Partizip I."),
    tr("Ortaç sıfatla kısalt.", "das Fenster, das geöffnet wurde", ["das geöffnete Fenster"], "Partizip II."),
    fix("Das weinend Kind sucht seine Mutter.", ["Das weinende Kind sucht seine Mutter."], "weinende."),
    fix("Die gestohlende Tasche wurde gefunden.", ["Die gestohlene Tasche wurde gefunden."], "gestohlene."),
    ord("Sıraya koy: Bu iyi maaşlı bir iş.", ["das", "ist", "ein", "gut", "bezahlter", "Job"], ["Das ist ein gut bezahlter Job."], "gut + Partizip II."),
    tl("Dikkat, kaynar su!", ["Vorsicht, kochendes Wasser!", "Vorsicht, heißes Wasser!", "Vorsicht, kochend heißes Wasser!"], "kochendes.")
  ],
  prod: [
    ["writing", "Bir kafede gördüklerini anlat: en az beş ortaç sıfat.", "Im Café sitzt eine lesende Frau am Fenster. Neben ihr steht ein dampfender Kaffee. Ein spielendes Kind lacht laut. Auf dem Tisch liegt eine geöffnete Zeitung, und an der Wand hängt ein gemaltes Bild.", "Kafede pencere kenarında kitap okuyan bir kadın oturuyor. Yanında buharı tüten bir kahve duruyor. Oynayan bir çocuk yüksek sesle gülüyor. Masada açık bir gazete var, duvarda da resmedilmiş bir tablo asılı.", ["Partizip I / II", "Sıfat çekimi", "Betimleme"]],
    ["speaking", "Bir tarif için malzemeleri ortaç sıfatlarla söyle.", "Wir brauchen gekochte Kartoffeln, gehackte Zwiebeln und geriebenen Käse. Das Ganze kommt dann in den vorgeheizten Ofen.", "Haşlanmış patates, doğranmış soğan ve rendelenmiş peynir lazım. Hepsi sonra ısıtılmış fırına giriyor.", ["Partizip II", "Akk. çekim", "Tarif dili"]]
  ],
  rev: [["recall", "Ağlayan çocuk annesini arıyor.", "Das weinende Kind sucht seine Mutter."], ["recognition", "Çalınan çanta bulundu.", "Die gestohlene Tasche wurde gefunden."], ["production", "Artan fiyatlar bir sorun.", "Steigende Preise sind ein Problem."], ["contrast", "kaynayan su / kaynatılmış su", "das kochende Wasser / das gekochte Wasser"]]
});

L({ id: "B1-34", cv: 4, related: ["B1-12", "B1-11", "B1-25"], src: "Zeichensetzung: Komma",
  sub: ["yan cümle önce ve sonra virgül", "ilgi cümlesi iki yanda", "zu-mastarda virgül: genişletilmiş mastar öbeği, um / ohne / statt, tek sözcüklü mastar, çok parçalı yüklem", "und / oder önünde virgül yok (sayımda)", "doğrudan konuşma: „…“"],
  goals: ["Ana ve yan cümle arasına virgül koyar; ortadaki yan ve ilgi cümlesini iki virgülle ayırır.", "zu-mastarda virgülün zorunlu olduğu (genişletilmiş öbek, um/ohne/statt), isteğe bağlı olduğu (tek sözcüklü mastar) ve konmadığı (çok parçalı yüklem) durumları ayırır.", "Sayımda und/oder önüne virgül koymaz; doğrudan konuşmayı Almanca tırnak ve noktalama ile yazar."],
  rules: [
    ["Yan cümleler", "Her yan cümle (dass, weil, wenn, ob, ilgi cümlesi …) virgülle ayrılır; ortadaysa iki yanında virgül.", "Ich glaube, dass er kommt. · Der Mann, der dort steht, ist mein Onkel.", "Türkçede bu virgüller çoğu zaman yoktur; Almancada zorunludur."],
    ["zu-mastar", "Resmî kurala (2024) göre zu-mastar öbeği bir yan cümle gibi virgülle ayrılır: başka sözcüklerle genişletilmişse (Ich versuche, pünktlich zu sein. Ich habe vergessen, dich anzurufen.) ve her zaman um, ohne, statt, anstatt, außer, als ile başlıyorsa. Tek sözcüklü (genişletilmemiş) mastarda virgül isteğe bağlıdır: Ich versuche(,) abzunehmen. zu-mastar çekimli fiille birlikte çok parçalı bir yüklem oluşturuyorsa virgül konmaz: Du brauchst nicht zu kommen. Er scheint zu schlafen. Der Antrag ist einzureichen.", "Ich lerne, um die Prüfung zu bestehen. · Ich versuche, jeden Tag Deutsch zu lernen. · Ich versuche(,) abzunehmen.", "Eski (2006) kuralda genişletilmiş mastarda da virgül çoğu zaman isteğe bağlıydı; bu artık güncel değildir."],
    ["Sayım ve konuşma", "Sayımda öğeler virgülle ayrılır, son öğenin önündeki und/oder önüne virgül konmaz. Doğrudan konuşma: „…“, sonra virgül: „Ich komme“, sagte er.", "Ich kaufe Brot, Käse und Milch.", "aber, sondern, doch önünde virgül zorunlu: Er ist klein, aber stark."]
  ],
  tables: [["Virgül kuralları", ["Durum", "Örnek"], [["Ana + yan", "Ich bleibe zu Hause, weil ich krank bin."], ["Yan + ana", "Wenn ich Zeit habe, komme ich."], ["Ortada ilgi cümlesi", "Das Buch, das ich lese, ist spannend."], ["um / ohne / statt + zu", "Er ging, ohne zu bezahlen."], ["Sayım", "Ich spreche Türkisch, Deutsch und Englisch."], ["aber / sondern", "Nicht heute, sondern morgen."], ["Doğrudan konuşma", "„Ich bin müde“, sagte sie."]]]],
  ex: [
    ["Ich glaube, dass er morgen kommt.", "Yarın geleceğini düşünüyorum.", "dass önünde virgül."],
    ["Wenn ich Zeit habe, rufe ich dich an.", "Vaktim olursa seni ararım.", "Yan cümleden sonra virgül."],
    ["Das Buch, das ich lese, ist spannend.", "Okuduğum kitap heyecanlı.", "İki virgül."],
    ["Ich lerne viel, um die Prüfung zu bestehen.", "Sınavı geçmek için çok çalışıyorum.", "um … zu: zorunlu virgül."],
    ["Er ging, ohne sich zu verabschieden.", "Vedalaşmadan gitti.", "ohne … zu."],
    ["Ich habe keine Lust, heute einkaufen zu gehen.", "Bugün alışverişe gitmeye hevesim yok.", "İsme bağlı: zorunlu."],
    ["Ich kaufe Brot, Käse und Milch.", "Ekmek, peynir ve süt alıyorum.", "und önünde virgül yok."],
    ["Sie ist nicht reich, aber glücklich.", "Zengin değil ama mutlu.", "aber önünde virgül."],
    ["„Ich komme gleich“, sagte er.", "\"Hemen geliyorum\" dedi.", "Alıntıdan sonra virgül."],
    ["Er sagte: „Ich bin müde.“", "\"Yorgunum\" dedi.", "İki nokta + tırnak."],
    ["Ich weiß nicht, ob er Zeit hat, aber ich frage ihn.", "Vakti var mı bilmiyorum ama ona soracağım.", "İki virgül."]
  ],
  cmp: [
    ["Sayım / iki ana cümle", [["Ich kaufe Brot, Käse und Milch.", "Ekmek, peynir ve süt alıyorum."], ["Ich koche(,) und mein Mann deckt den Tisch.", "Ben yemek yapıyorum, eşim sofrayı kuruyor."]], "Sayımda virgül yok; iki ana cümlede und önündeki virgül isteğe bağlı."],
    ["Zorunlu / isteğe bağlı (zu)", [["Ich versuche, pünktlich zu sein.", "genişletilmiş mastar: virgül zorunlu"], ["Ich versuche(,) abzunehmen.", "tek sözcüklü mastar: virgül isteğe bağlı"]], "Genişletilmiş öbekte ve um/ohne/statt ile virgül zorunlu; tek sözcüklü mastarda isteğe bağlı; çok parçalı yüklemde (Du brauchst nicht zu kommen) virgül yok."]
  ],
  err: [
    ["Ich glaube dass er kommt.", "Ich glaube, dass er kommt.", "dass önünde virgül."],
    ["Das Buch, das ich lese ist spannend.", "Das Buch, das ich lese, ist spannend.", "İlgi cümlesinden sonra da virgül."],
    ["Ich kaufe Brot, Käse, und Milch.", "Ich kaufe Brot, Käse und Milch.", "und önünde virgül yok."],
    ["Er ging ohne zu bezahlen.", "Er ging, ohne zu bezahlen.", "ohne … zu: zorunlu virgül."]
  ],
  mem: [["rule", "Yan cümleyi virgül ayırır; çoğu zaman fiil sona gider: …, dass … / …, weil … / …, der … Ama bağlaçsız yan cümleler de virgül alır: Hätte ich Zeit, käme ich. Ich glaube, er kommt."], ["image", "Ortadaki yan cümle iki virgül arasında bir sandviç."]],
  q: [
    mc("Doğru noktalama hangisi?", ["Ich glaube, dass er morgen kommt.", "Ich glaube dass er morgen kommt.", "Ich glaube, dass, er morgen kommt."], 0, "dass önünde virgül."),
    mc("Doğru noktalama hangisi?", ["Das Buch, das ich lese, ist spannend.", "Das Buch, das ich lese ist spannend.", "Das Buch das ich lese, ist spannend."], 0, "İki virgül."),
    mc("Doğru noktalama hangisi?", ["Ich kaufe Brot, Käse und Milch.", "Ich kaufe Brot, Käse, und Milch.", "Ich kaufe Brot Käse und Milch."], 0, "und önünde virgül yok."),
    mc("Hangisinde virgül KONMAZ?", ["Du brauchst nicht zu kommen.", "Er ging(,) ohne zu bezahlen.", "Ich versuche(,) pünktlich zu sein."], 0, "brauchen + zu çok parçalı yüklem: virgül yok. ohne … zu ve genişletilmiş zu-mastar öbeğinde virgül zorunludur: Er ging, ohne zu bezahlen. Ich versuche, pünktlich zu sein."),
    mc("Doğru doğrudan konuşma hangisi?", ["„Ich komme gleich“, sagte er.", "„Ich komme gleich.“ sagte er.", "\"Ich komme gleich\" sagte er."], 0, "Alıntıdan sonra virgül, nokta yok."),
    mc("Doğru noktalama hangisi?", ["Sie ist nicht reich, aber glücklich.", "Sie ist nicht reich aber glücklich.", "Sie ist nicht reich, aber, glücklich."], 0, "aber önünde virgül."),
    vk(fix("Ich glaube dass er kommt.", ["Ich glaube, dass er kommt."], "Virgül.")),
    vk(fix("Das Buch, das ich lese ist spannend.", ["Das Buch, das ich lese, ist spannend."], "İkinci virgül.")),
    vk(tr("wenn ile birleştir ve virgülü koy.", "Ich habe Zeit. Ich rufe dich an.", ["Wenn ich Zeit habe, rufe ich dich an.", "Ich rufe dich an, wenn ich Zeit habe.", "Wenn ich Zeit habe, dann rufe ich dich an."], "Yan cümle ile ana cümle arasında virgül.")),
    vk(fix("Ich kaufe Brot, Käse, und Milch.", ["Ich kaufe Brot, Käse und Milch."], "und önünde virgül yok.")),
    vk(fix("Er ging ohne sich zu verabschieden.", ["Er ging, ohne sich zu verabschieden."], "ohne … zu: virgül.")),
    vk(tl("Bugün alışverişe gitmeye hevesim yok.", ["Ich habe keine Lust, heute einkaufen zu gehen.", "Ich habe heute keine Lust, einkaufen zu gehen."], "İsme bağlı zu-mastar: virgül zorunlu.")),
    ord("Sıraya koy: Vakti olup olmadığını bilmiyorum.", ["ob", "er", "Zeit", "hat"], ["Ich weiß nicht, ob er Zeit hat."], "ob önünde virgül; fiil sonda.", "Ich weiß nicht, ")
  ],
  prod: [
    ["writing", "Bir hafta sonunu anlatan 5–6 cümlelik bir metin yaz: en az bir dass-, bir ilgi-, bir wenn-cümlesi, bir um … zu ve bir doğrudan konuşma.", "Am Samstag bin ich früh aufgestanden, um auf den Markt zu gehen. Der Händler, bei dem ich immer Obst kaufe, war nicht da. Ich glaube, dass er Urlaub macht. Seine Frau sagte: „Er kommt nächste Woche wieder.“ Wenn das Wetter schön ist, fahren wir am Sonntag an den See.", "Cumartesi pazara gitmek için erken kalktım. Hep meyve aldığım satıcı yoktu. Tatilde olduğunu düşünüyorum. Karısı: \"Gelecek hafta dönüyor\" dedi. Hava güzel olursa pazar göle gideceğiz.", ["Yan cümle virgülleri", "Zorunlu zu-virgülü", "Doğrudan konuşma noktalaması"]],
    ["speaking", "Bir metni yüksek sesle oku ve virgüllerde kısa durakla (okuma ve yazım bilinci).", "Ich hoffe, dass du kommst. Der Film, den wir sehen wollen, beginnt um acht. Wenn du willst, können wir vorher essen.", "Gelmeni umuyorum. İzlemek istediğimiz film sekizde başlıyor. İstersen önce yemek yiyebiliriz.", ["Virgülde durak", "Yan cümle tonlaması", "Akıcı okuma"]]
  ],
  rev: [["recall", "Okuduğum kitap heyecanlı.", "Das Buch, das ich lese, ist spannend."], ["recognition", "Vedalaşmadan gitti.", "Er ging, ohne sich zu verabschieden."], ["production", "Ekmek, peynir ve süt alıyorum.", "Ich kaufe Brot, Käse und Milch."], ["contrast", "\"Hemen geliyorum\" dedi. (iki biçim)", "„Ich komme gleich“, sagte er. / Er sagte: „Ich komme gleich.“"]]
});
