// C1-17 … C1-21
L({ id: "C1-17", cv: 4, related: ["B1-17", "B2-03", "C1-15"], src: "Uneingeleitete Nebensätze",
  sub: ["V1 koşul: Sollte es regnen, …", "V1 koşul: Hätte ich das gewusst, …", "ana cümlede so/dann", "V2 aktarılan içerik: Er sagte, er komme.", "yazılı kayıt ve üslup"],
  goals: ["Bağlaçsız (V1) koşul cümlelerini kurar ve wenn-cümlelerine dönüştürür.", "Ana cümlede so/dann ile bağlantıyı doğru kurar.", "dass'sız (V2) aktarılan içeriği tanır ve kullanır."],
  rules: [
    ["V1 koşul", "wenn düşer, çekimli fiil başa geçer. Sık olarak sollte, hätte, wäre, würde ile.", "Sollte es regnen, bleiben wir hier. = Falls es regnet, …", "Ana cümle bazen so/dann ile başlar."],
    ["Gerçek dışı koşul", "Hätte/Wäre + … başta: geçmiş ya da şimdi gerçek dışı.", "Hätte ich das gewusst, wäre ich gekommen.", "Yazı ve resmî dilde wenn'den daha sık değil ama yaygın."],
    ["V2 içerik cümlesi", "sagen, glauben, meinen gibi fiillerden sonra dass düşebilir; o zaman V2 sıra.", "Er sagte, er komme morgen. · Ich glaube, sie hat recht.", "Olumsuz ana cümlede dass tercih edilir."]
  ],
  tables: [["Dönüşüm", ["wenn/dass-cümlesi", "Bağlaçsız"], [["Wenn es regnen sollte, …", "Sollte es regnen, …"], ["Wenn ich das gewusst hätte, …", "Hätte ich das gewusst, …"], ["Wenn man genau hinsieht, …", "Sieht man genau hin, …"], ["Er sagte, dass er komme.", "Er sagte, er komme."], ["Ich glaube, dass sie recht hat.", "Ich glaube, sie hat recht."]]]],
  ex: [
    ["Sollte es regnen, bleiben wir hier.", "Yağmur yağarsa burada kalacağız.", "V1 koşul."],
    ["Hätte ich das gewusst, wäre ich früher gekommen.", "Bunu bilseydim daha erken gelirdim.", "Geçmiş gerçek dışı."],
    ["Sollten Sie Fragen haben, so wenden Sie sich bitte an uns.", "Sorunuz olursa lütfen bize başvurun.", "Resmî; so ile."],
    ["Sieht man genauer hin, erkennt man die Fehler.", "Daha dikkatli bakılınca hatalar görülür.", "Präsens V1."],
    ["Wäre das Wetter besser, könnten wir grillen.", "Hava daha iyi olsa mangal yapabilirdik.", "Şimdi gerçek dışı."],
    ["Er sagte, er komme morgen.", "Yarın geleceğini söyledi.", "V2 aktarım."],
    ["Ich glaube, sie hat recht.", "Bence haklı.", "dass'sız V2."],
    ["Kommt er nicht, dann fangen wir ohne ihn an.", "Gelmezse onsuz başlarız.", "V1 + dann."],
    ["Würde man die Steuern senken, stiege der Konsum.", "Vergiler düşürülse tüketim artardı.", "würde + Konj. II."],
    ["Sie meinte, das sei kein Problem.", "Bunun sorun olmadığını söyledi.", "V2 + Konj. I."]
  ],
  cmp: [
    ["wenn / V1", [["Wenn ich Zeit habe, komme ich.", "Vaktim olursa gelirim."], ["Habe ich Zeit, komme ich.", "Vaktim olursa gelirim."]], "Anlam aynı; V1 daha yazılı."],
    ["Soru / koşul", [["Hast du Zeit?", "Vaktin var mı? (soru)"], ["Hast du Zeit, dann komm vorbei.", "Vaktin varsa uğra (koşul)."]], "V1 koşulda ardından ana cümle gelir."]
  ],
  err: [
    ["Sollte es regnen, wir bleiben hier.", "Sollte es regnen, bleiben wir hier.", "Ana cümlede fiil önce."],
    ["Hätte ich das gewusst, ich wäre gekommen. (nötr cümlede)", "Hätte ich das gewusst, wäre ich gekommen.", "Olağan sıra: ana cümle fiille başlar. Özneyle başlayan biçim yalnız vurgulu, edebî üslupta görülür.", "style"],
    ["Er sagte, er morgen komme.", "Er sagte, er komme morgen.", "dass'sız: V2."],
    ["Ich glaube nicht, sie hat recht.", "Ich glaube nicht, dass sie recht hat.", "Olumsuz ana cümlede dass."]
  ],
  mem: [["rule", "Koşul anlamındaki wenn'i sil, fiili başa al: Regnet es, …; Sollte …, Hätte …, Wäre … (Zaman anlamındaki wenn – her … -dığında – bu biçime çevrilmez.)"], ["tip", "dass düşerse fiil ikinci sıraya döner."]],
  q: [
    mc("„Falls es regnet, bleiben wir hier.“ V1 karşılığı:", ["Sollte es regnen, bleiben wir hier.", "Sollte es regnen, wir bleiben hier.", "Es sollte regnen, bleiben wir hier."], 0, "V1 + ana cümlede fiil önce."),
    mc("„Hätte ich Zeit gehabt, …“ ne anlatır?", ["Vaktim olsaydı … (olmadı)", "Vaktim olunca …", "Vaktim oldu ve …"], 0, "Gerçek dışı."),
    mc("Hangisi doğru?", ["Ich glaube, sie hat recht.", "Ich glaube, sie recht hat.", "Ich glaube, hat sie recht."], 0, "dass'sız V2."),
    gap("___ Sie Fragen haben, wenden Sie sich an uns. (V1, sollen)", "fiil", ["Sollten"], "Sollten."),
    gap("___ ich das gewusst, wäre ich gekommen.", "fiil", ["Hätte"], "Hätte."),
    gap("___ das Wetter besser, könnten wir grillen. (sein)", "fiil", ["Wäre"], "Wäre."),
    gap("Er sagte, er ___ morgen. (kommen, Konj. I)", "fiil", ["komme"], "V2 + Konj. I."),
    ord("Sıraya koy: Yağmur yağarsa burada kalacağız.", ["Sollte", "es", "regnen", "bleiben", "wir", "hier"], ["Sollte es regnen, bleiben wir hier."], "V1 + V1."),
    tr("Bağlaçsız koşula dönüştür.", "Wenn ich das gewusst hätte, wäre ich früher gekommen.", ["Hätte ich das gewusst, wäre ich früher gekommen."], "wenn düşer."),
    tr("dass'sız yeniden yaz.", "Sie meinte, dass das kein Problem sei.", ["Sie meinte, das sei kein Problem."], "V2."),
    tr("wenn ile yeniden yaz.", "Kommt er nicht, dann fangen wir ohne ihn an.", ["Wenn er nicht kommt, fangen wir ohne ihn an.", "Wenn er nicht kommt, dann fangen wir ohne ihn an."], "V1 → wenn."),
    fix("Sollte es regnen, wir bleiben hier.", ["Sollte es regnen, bleiben wir hier."], "Ana cümle fiille başlar."),
    tl("Sorunuz olursa lütfen bize başvurun (V1 ile).", ["Sollten Sie Fragen haben, wenden Sie sich bitte an uns.", "Sollten Sie Fragen haben, so wenden Sie sich bitte an uns."], "Sollten.")
  ],
  prod: [
    ["writing", "Bir otel e-postasının son paragrafını yaz (en az iki V1 koşul).", "Sollten Sie später anreisen, teilen Sie uns dies bitte mit. Wünschen Sie ein Frühstück, so buchen Sie es bitte an der Rezeption. Sollte es Probleme geben, sind wir jederzeit erreichbar.", "Daha geç gelecekseniz lütfen bize bildirin. Kahvaltı isterseniz resepsiyondan ayırtın. Bir sorun olursa her zaman ulaşılabiliriz.", ["V1 dizilimi", "Ana cümle", "Resmî ton"]],
    ["speaking", "Geçmişte farklı olsaydı ne olurdu? Bağlaçsız koşullarla anlat.", "Hätte ich mehr gelernt, hätte ich die Prüfung bestanden. Wäre ich früher aufgestanden, hätte ich den Bus nicht verpasst.", "Daha çok çalışsaydım sınavı geçerdim. Daha erken kalksaydım otobüsü kaçırmazdım.", ["V1", "Konj. II geçmiş", "Akıcılık"]]
  ],
  rev: [["recall", "Yağmur yağarsa burada kalacağız.", "Sollte es regnen, bleiben wir hier."], ["recognition", "Bunu bilseydim gelirdim (bağlaçsız koşul).", "Hätte ich das gewusst, wäre ich gekommen."], ["production", "Bence haklı (dass'sız).", "Ich glaube, sie hat recht."], ["contrast", "Vaktin var mı? (soru) / Vaktin varsa uğra (koşul)", "Hast du Zeit? / Hast du Zeit, dann komm vorbei."]]
});

L({ id: "C1-18", cv: 3, related: ["B2-17", "C1-02", "C1-16"], src: "Attributsätze",
  sub: ["die Frage, ob …", "die Tatsache, dass …", "der Gedanke / die Hoffnung, … zu", "apozisyon ve hâl uyumu", "apozisyon virgülleri"],
  goals: ["İsmi niteleyen dass/ob/zu-cümlelerini doğru kurar.", "Apozisyonda hâl uyumunu (Herrn Müller, dem Leiter …) uygular.", "Niteleyici cümle ile ilgi cümlesini ayırt eder."],
  rules: [
    ["İçerik cümlesi", "Bazı isimler içeriğini bir yan cümleyle açar: Frage → ob/W-; Tatsache, Hinweis → dass; Versuch, Hoffnung → zu-mastar.", "Die Frage, ob wir teilnehmen, ist noch offen.", "İlgi cümlesinden farkı: isim cümle içinde bir rol almaz."],
    ["Apozisyon", "İsmi açıklayan ikinci isim öbeği; çoğu zaman aynı hâlde ve virgüller arasında.", "Ich sprach mit Herrn Weber, dem Leiter der Abteilung.", "Dativ: dem Leiter; Genitiv: des Leiters."],
    ["als-apozisyonu", "als ile gelen açıklamada da hâl uyumu beklenir.", "Ihm als Experten vertraut man.", "Konuşmada uyum bazen bozulur."]
  ],
  tables: [["İsim ve bağlantı", ["İsim", "Bağlantı", "Örnek"], [["die Frage", "ob / W-", "die Frage, ob er kommt"], ["die Tatsache", "dass", "die Tatsache, dass er lügt"], ["der Hinweis", "dass", "der Hinweis, dass die Frist endet"], ["die Hoffnung", "zu / dass", "die Hoffnung, bald zu gewinnen"], ["der Versuch", "zu", "der Versuch, alles zu retten"], ["die Angst", "zu / dass", "die Angst, zu versagen"]]]],
  ex: [
    ["Die Frage, ob wir teilnehmen, ist noch offen.", "Katılıp katılmayacağımız henüz belli değil.", "ob-cümlesi."],
    ["Die Tatsache, dass er gelogen hat, ist enttäuschend.", "Yalan söylemiş olması hayal kırıklığı yaratıyor.", "dass-cümlesi."],
    ["Der Versuch, das Feuer zu löschen, scheiterte.", "Yangını söndürme girişimi başarısız oldu.", "zu-mastar."],
    ["Die Hoffnung, bald eine Wohnung zu finden, wird kleiner.", "Yakında ev bulma umudu azalıyor.", "zu-mastar."],
    ["Ich sprach mit Herrn Weber, dem Leiter der Abteilung.", "Bölüm başkanı Bay Weber ile konuştum.", "Dativ apozisyon."],
    ["Das ist das Auto meines Bruders, eines bekannten Arztes.", "Bu, tanınmış bir doktor olan ağabeyimin arabası.", "Genitiv apozisyon."],
    ["Berlin, die Hauptstadt Deutschlands, hat viele Museen.", "Almanya'nın başkenti Berlin'de çok müze var.", "Nominativ apozisyon."],
    ["Der Hinweis, dass die Frist bald endet, kam zu spät.", "Sürenin yakında dolacağı uyarısı çok geç geldi.", "dass-cümlesi."],
    ["Die Frage, wer das bezahlt, wurde nicht geklärt.", "Bunu kimin ödeyeceği sorusu açıklığa kavuşmadı.", "W-cümlesi."],
    ["Ihm als erfahrenem Kollegen vertrauen alle.", "Deneyimli bir meslektaş olarak ona herkes güveniyor.", "als + Dativ uyumu."]
  ],
  cmp: [
    ["İçerik cümlesi / ilgi cümlesi", [["die Nachricht, dass er kommt", "geleceği haberi (içerik)"], ["die Nachricht, die er schickte", "gönderdiği mesaj (ilgi)"]], "İlgi cümlesinde isim yan cümlede bir öğedir."],
    ["Apozisyon: uyumlu / uyumsuz", [["mit Herrn Weber, dem Leiter", "başkan Bay Weber ile (standart)"], ["mit Herrn Weber, der Leiter", "aynı anlam; konuşmada görülür"]], "Yazı standardında hâl uyumu beklenir."]
  ],
  err: [
    ["Die Frage, dass wir teilnehmen, ist offen.", "Die Frage, ob wir teilnehmen, ist offen.", "Frage → ob."],
    ["Ich sprach mit Herrn Weber, der Leiter der Abteilung.", "Ich sprach mit Herrn Weber, dem Leiter der Abteilung.", "Dativ uyumu."],
    ["Der Versuch, dass er das Feuer löscht, scheiterte.", "Der Versuch, das Feuer zu löschen, scheiterte.", "Versuch → zu-mastar."],
    ["Berlin die Hauptstadt Deutschlands hat viele Museen.", "Berlin, die Hauptstadt Deutschlands, hat viele Museen.", "Apozisyon virgülleri."]
  ],
  mem: [["rule", "Frage → ob; Tatsache → dass; Versuch → zu."], ["tip", "Açıklayıcı apozisyon ismin 'gölgesi'dir: çoğunlukla aynı hâli giyer: mit Herrn Weber, dem Leiter der Abteilung. Unvan + ad ve als yapıları ayrı kurallara uyar."]],
  q: [
    mc("„Die Frage, ___ wir teilnehmen, ist offen.“", ["ob", "dass", "was"], 0, "Frage + ob."),
    mc("„Ich sprach mit Herrn Weber, ___ Leiter der Abteilung.“", ["dem", "der", "den"], 0, "Dativ uyumu."),
    mc("Hangisi içerik cümlesidir?", ["die Tatsache, dass er lügt", "die Frau, die dort wohnt", "das Buch, das ich lese"], 0, "İsim yan cümlede öğe değil."),
    gap("Die Tatsache, ___ er gelogen hat, ist enttäuschend.", "bağlaç", ["dass"], "dass."),
    gap("Der Versuch, das Feuer ___ löschen, scheiterte.", "parçacık", ["zu"], "zu-mastar."),
    gap("Das ist das Auto meines Bruders, ___ bekannten Arztes.", "artikel (Genitiv)", ["eines"], "Genitiv apozisyon."),
    gap("Die Frage, ___ das bezahlt, wurde nicht geklärt. (kim)", "soru sözcüğü", ["wer"], "W-cümlesi."),
    ord("Sıraya koy: Almanya'nın başkenti Berlin'de çok müze var.", ["Berlin", "die", "Hauptstadt", "Deutschlands", "hat", "viele", "Museen"], ["Berlin, die Hauptstadt Deutschlands, hat viele Museen."], "Apozisyon."),
    tr("Niteleyici cümleyle birleştir (die Hoffnung, … zu).", "Sie hofft, bald eine Wohnung zu finden. Diese Hoffnung wird kleiner.", ["Die Hoffnung, bald eine Wohnung zu finden, wird kleiner."], "zu-mastar."),
    tr("Apozisyonla birleştir.", "Ich traf Frau Kaya. Sie ist die neue Direktorin.", ["Ich traf Frau Kaya, die neue Direktorin."], "Akk.: die neue Direktorin."),
    fix("Die Frage, dass wir teilnehmen, ist noch offen.", ["Die Frage, ob wir teilnehmen, ist noch offen."], "ob."),
    fix("Ich sprach mit Herrn Weber, der Leiter der Abteilung.", ["Ich sprach mit Herrn Weber, dem Leiter der Abteilung."], "Dativ."),
    tl("Sürenin yakında dolacağı uyarısı çok geç geldi.", ["Der Hinweis, dass die Frist bald endet, kam zu spät.", "Der Hinweis, dass die Frist bald abläuft, kam zu spät."], "dass.")
  ],
  prod: [
    ["writing", "Bir toplantı tutanağı yaz: açık sorular ve tespitler (en az üç niteleyici cümle, bir apozisyon).", "Die Frage, ob das Budget reicht, bleibt offen. Die Tatsache, dass zwei Kollegen fehlen, erschwert die Planung. Herr Demir, der Projektleiter, macht den Vorschlag, die Frist zu verlängern.", "Bütçenin yetip yetmeyeceği sorusu açık kalıyor. İki meslektaşın eksik olması planlamayı zorlaştırıyor. Proje lideri Bay Demir sürenin uzatılmasını öneriyor.", ["ob / dass / zu", "Apozisyon uyumu", "Virgül"]],
    ["speaking", "Tanıdığın birini apozisyonla tanıt ve onunla ilgili bir umut ya da korkuyu anlat.", "Das ist Elif, meine beste Freundin. Sie hat die Hoffnung, bald in Wien zu studieren. Die Frage, ob sie ein Stipendium bekommt, ist aber noch offen.", "Bu Elif, en iyi arkadaşım. Yakında Viyana'da okuma umudu var. Ama burs alıp almayacağı sorusu henüz açık.", ["Apozisyon", "zu / ob", "Akıcılık"]]
  ],
  rev: [["recall", "Katılıp katılmayacağımız henüz belli değil.", "Die Frage, ob wir teilnehmen, ist noch offen."], ["recognition", "Bölüm başkanı Bay Weber ile konuştum (apozisyon).", "Ich sprach mit Herrn Weber, dem Leiter der Abteilung."], ["production", "Yangını söndürme girişimi başarısız oldu.", "Der Versuch, das Feuer zu löschen, scheiterte."], ["contrast", "geleceği haberi (içerik cümlesi) / gönderdiği mesaj (ilgi cümlesi)", "die Nachricht, dass er kommt / die Nachricht, die er schickte"]]
});

L({ id: "C1-19", cv: 4, related: ["B2-27", "C1-08", "C1-20"], src: "Topologische Felder",
  sub: ["Vorfeld (tek öğe)", "sol ve sağ parantez (çekimli fiil / fiilin diğer parçaları)", "Mittelfeld", "Nachfeld (Ausklammerung)", "V1, V2, V-son cümle türleri"],
  goals: ["Bir cümleyi alanlara (Vorfeld, parantezler, Mittelfeld, Nachfeld) ayırır.", "V1, V2 ve V-son cümle türlerini işlevleriyle tanır.", "Nachfeld'e hangi öğelerin çıkabildiğini bilir ve uygular."],
  rules: [
    ["Alanlar", "Vorfeld | sol parantez | Mittelfeld | sağ parantez | Nachfeld.", "Den Bericht | hat | sie gestern | fertiggestellt | .", "Nötr V2 cümlesinde Vorfeld'de bir öğe (bir öbek) bulunur. Birden çok öğe gibi görünen işaretli kullanımlar literatürde vardır (ileri konu)."],
    ["Parantezler", "Sol parantez: çekimli fiil (V2/V1) ya da bağlaç (V-son). Sağ parantez: Partizip, mastar, ayrılan önek; V-son'da bütün fiiller.", "Sie | ruft | ihn morgen | an. · …, dass | sie ihn morgen | anruft.", "Yan cümlede bağlaç sol parantezdedir."],
    ["Nachfeld", "Sağ parantezden sonra: yan cümleler, karşılaştırmalar (als/wie), bazen ağır edat öbekleri.", "Ich habe mehr gearbeitet als du. · Er hat gesagt, dass er kommt.", "Özne (Nominativ) ve Akkusativ nesne gibi sıradan öbekler nötr cümlede Nachfeld'e çıkmaz. Sonradan ekleme (Rechtsversetzung) ayrı bir yapıdır (C1-21)."]
  ],
  tables: [["Cümle alanları", ["Vorfeld", "Sol parantez", "Mittelfeld", "Sağ parantez", "Nachfeld"], [["Den Bericht", "hat", "sie gestern", "fertiggestellt", "—"], ["Gestern", "hat", "sie den Bericht", "fertiggestellt", "—"], ["—", "Hat", "sie den Bericht", "fertiggestellt", "?"], ["—", "dass", "sie den Bericht gestern", "fertiggestellt hat", "—"], ["Ich", "habe", "mehr", "gearbeitet", "als du"]]]],
  ex: [
    ["Den Bericht hat sie gestern fertiggestellt.", "Raporu dün tamamladı.", "Nesne Vorfeld'de."],
    ["Gestern hat sie den Bericht fertiggestellt.", "Dün raporu tamamladı.", "Zaman Vorfeld'de."],
    ["Hat sie den Bericht schon fertiggestellt?", "Raporu tamamladı mı?", "V1: soru."],
    ["Ich weiß, dass sie den Bericht gestern fertiggestellt hat.", "Raporu dün tamamladığını biliyorum.", "V-son."],
    ["Ich habe mehr gearbeitet als du.", "Senden daha çok çalıştım.", "Karşılaştırma Nachfeld'de."],
    ["Er hat versprochen, morgen zu kommen.", "Yarın geleceğine söz verdi.", "zu-mastar Nachfeld'de."],
    ["Sie ruft ihn morgen an.", "Onu yarın arayacak.", "Ayrılan önek sağ parantezde."],
    ["Wir haben uns getroffen mit den neuen Kollegen.", "Yeni meslektaşlarla buluştuk.", "Edat öbeği Nachfeld'de (konuşmada)."],
    ["Komm sofort her!", "Hemen buraya gel!", "V1: emir."],
    ["Dass er kommt, glaube ich nicht.", "Geleceğine inanmıyorum.", "Yan cümle Vorfeld'de."]
  ],
  cmp: [
    ["V2 / V1 / V-son", [["Sie kommt morgen.", "Yarın geliyor."], ["Kommt sie morgen?", "Yarın geliyor mu?"], ["…, weil sie morgen kommt.", "…, yarın geldiği için."]], "Çekimli fiilin yeri cümle türünü belirler."],
    ["Mittelfeld / Nachfeld", [["Ich habe mehr als du gearbeitet.", "Senden çok çalıştım (daha seyrek)."], ["Ich habe mehr gearbeitet als du.", "Senden çok çalıştım (olağan)."]], "Karşılaştırma çoğunlukla Nachfeld'de."]
  ],
  err: [
    ["Gestern sie hat den Bericht fertiggestellt.", "Gestern hat sie den Bericht fertiggestellt.", "Vorfeld'de tek öğe."],
    ["Den Bericht gestern hat sie fertiggestellt.", "Den Bericht hat sie gestern fertiggestellt.", "Nötr cümlede Vorfeld'de iki ayrı öğe olmaz."],
    ["Sie ruft an ihn morgen.", "Sie ruft ihn morgen an.", "Önek sağ parantezde."],
    ["Ich habe gelesen das Buch.", "Ich habe das Buch gelesen.", "Akk. nesne nötr cümlede Nachfeld'e çıkmaz."]
  ],
  mem: [["rule", "Bir öğe – fiil – orta – fiil – kuyruk."], ["tip", "Vorfeld testi: öğeyi başa al; tek başına anlamlı bir öbek mi?"]],
  q: [
    mc("„Den Bericht hat sie gestern fertiggestellt.“ — Vorfeld'de ne var?", ["Den Bericht", "hat", "sie gestern"], 0, "İlk öğe."),
    mc("„Hat sie den Bericht fertiggestellt?“ hangi cümle türü?", ["V1", "V2", "V-son"], 0, "Fiil başta."),
    mc("Hangi öğe tipik olarak Nachfeld'e çıkar?", ["als-karşılaştırma", "Akkusativ nesne", "Ayrılan önek"], 0, "Karşılaştırma."),
    gap("Gestern ___ sie den Bericht fertiggestellt.", "yardımcı fiil", ["hat"], "Sol parantez."),
    gap("Sie ruft ihn morgen ___.", "önek", ["an"], "Sağ parantez."),
    gap("Ich habe mehr gearbeitet ___ du.", "karşılaştırma", ["als"], "Nachfeld."),
    gap("Ich weiß, ___ sie den Bericht fertiggestellt hat.", "bağlaç", ["dass"], "V-son: bağlaç sol parantezde."),
    ord("Sıraya koy: Raporu dün tamamladı (nesne başta).", ["Den", "Bericht", "hat", "sie", "gestern", "fertiggestellt"], ["Den Bericht hat sie gestern fertiggestellt."], "Vorfeld + V2."),
    tr("Zamanı Vorfeld'e al.", "Sie hat den Bericht gestern fertiggestellt.", ["Gestern hat sie den Bericht fertiggestellt."], "Vorfeld değişir, V2 kalır."),
    tr("Soru cümlesine (V1) çevir.", "Sie hat den Bericht schon fertiggestellt.", ["Hat sie den Bericht schon fertiggestellt?"], "V1."),
    fix("Gestern sie hat den Bericht fertiggestellt.", ["Gestern hat sie den Bericht fertiggestellt."], "V2."),
    fix("Ich habe gelesen das Buch.", ["Ich habe das Buch gelesen."], "Nesne Mittelfeld'de."),
    tl("Geleceğine inanmıyorum (yan cümle başta).", ["Dass er kommt, glaube ich nicht.", "Dass sie kommt, glaube ich nicht.", "Dass du kommst, glaube ich nicht."], "Yan cümle Vorfeld'de.")
  ],
  prod: [
    ["writing", "Aynı bilgiyi dört farklı Vorfeld'le yaz ve vurgunun nasıl değiştiğini bir cümleyle açıkla.", "Meine Schwester hat gestern in Köln eine Wohnung gefunden. / Gestern hat meine Schwester in Köln eine Wohnung gefunden. / In Köln hat meine Schwester gestern eine Wohnung gefunden. / Eine Wohnung hat meine Schwester gestern in Köln gefunden. — Was im Vorfeld steht, ist der Ausgangspunkt der Aussage.", "Kız kardeşim dün Köln'de bir ev buldu (dört sırayla). — Vorfeld'deki öğe söylemin çıkış noktasıdır.", ["V2 korunmuş", "Tek öğe Vorfeld'de", "Açıklama"]],
    ["speaking", "Bir cümleyi alanlarına ayırarak açıkla: „Morgen ruft sie ihren Chef an, weil sie krank ist.“", "Morgen ist das Vorfeld, ruft ist die linke Klammer, sie ihren Chef ist das Mittelfeld, an ist die rechte Klammer, und der weil-Satz steht im Nachfeld.", "Morgen Vorfeld, ruft sol parantez, sie ihren Chef Mittelfeld, an sağ parantez, weil-cümlesi Nachfeld'de.", ["Alan adları", "Doğru ayrım", "Açıklık"]]
  ],
  rev: [["recall", "Raporu dün tamamladı (nesne başta).", "Den Bericht hat sie gestern fertiggestellt."], ["recognition", "Senden daha çok çalıştım (karşılaştırma sonda).", "Ich habe mehr gearbeitet als du."], ["production", "Raporu tamamladı mı?", "Hat sie den Bericht fertiggestellt?"], ["contrast", "Yarın geliyor mu? (V1) / Yarın geliyor. (V2) / …, yarın geldiği için (V-son)", "Kommt sie morgen? / Sie kommt morgen. / …, weil sie morgen kommt."]]
});

L({ id: "C1-20", cv: 4, related: ["C1-19", "C1-12", "C1-21"], src: "Informationsstruktur",
  sub: ["tema (bilinen) – rema (yeni)", "nötr dizilim: özne başta", "işaretli dizilim: nesne/zarf başta", "Mittelfeld'de bilinen önce, yeni sonra", "zamirler öne, vurgu ve kontrast"],
  goals: ["Cümlede bilinen ve yeni bilgiyi ayırt eder.", "Bağlama uygun Vorfeld ve Mittelfeld dizilimi seçer.", "İşaretli dizilimle kontrast ve vurgu oluşturur."],
  rules: [
    ["Tema – rema", "Bilinen bilgi (tema) genellikle önce, yeni bilgi (rema) sona doğru gelir.", "Wer hat das gemacht? – Das hat Anna gemacht.", "Yeni bilgi çoğunlukla sona yakındır ve vurgu alır. Ama yalnız konum belirlemez: karşıt ya da yeni odak vurguyla Vorfeld'de de olabilir: ANNA hat das gemacht. / Das hat ANNA gemacht."],
    ["Vorfeld", "Önceki cümleyle bağ kuran öğe ya da kontrast öğesi Vorfeld'e çıkar.", "Diesen Antrag hat gestern niemand bearbeitet.", "Nesne başta: işaretli, vurgulu."],
    ["Mittelfeld", "Vurgusuz zamirler genellikle Mittelfeld'in başına gelir; bilinen (belirli) isimler çoğunlukla belirsiz/yeni isimlerden önce gelir. Bunlar dilbilgisel zorunluluk değil güçlü eğilimlerdir; karşıt vurgu başka sıralara izin verir.", "Ich habe dem Kind das Buch gegeben. · Ich habe das Buch einem Kind gegeben.", "Belirsiz yeni bilgi sona kayar."]
  ],
  tables: [["Soru ve uygun cevap", ["Soru", "Uygun cevap", "Neden"], [["Wer hat den Kuchen gebacken?", "Den Kuchen hat Oma gebacken.", "Yeni bilgi (Oma) sona yakın"], ["Was hat Oma gebacken?", "Oma hat einen Kuchen gebacken.", "Yeni bilgi: einen Kuchen"], ["Wann kommt er?", "Er kommt morgen.", "Yeni: morgen"], ["Wem hast du das Buch gegeben?", "Das Buch habe ich meiner Schwester gegeben.", "Bilinen öne"]]]],
  ex: [
    ["Diesen Antrag hat gestern niemand bearbeitet.", "Bu başvuruyla dün kimse ilgilenmedi.", "Nesne Vorfeld'de: konu."],
    ["Den Kuchen hat Oma gebacken.", "Pastayı büyükanne yaptı.", "Yeni bilgi: Oma."],
    ["Oma hat einen Kuchen gebacken.", "Büyükanne bir pasta yaptı.", "Nötr; yeni: einen Kuchen."],
    ["Ich habe ihr das Buch gestern gegeben.", "Kitabı ona dün verdim.", "Zamirler önce."],
    ["Ich habe das Buch einem Freund geliehen.", "Kitabı bir arkadaşa ödünç verdim.", "Belirsiz yeni bilgi sonda."],
    ["Gestern war ich im Kino. Der Film war langweilig.", "Dün sinemadaydım. Film sıkıcıydı.", "Bilinen (der Film) Vorfeld'de."],
    ["Nicht den Chef, sondern die Kollegin habe ich gefragt.", "Müdüre değil, meslektaşıma sordum.", "Kontrast Vorfeld'de."],
    ["Geholfen hat mir niemand.", "Bana kimse yardım etmedi.", "Partizip Vorfeld'de: güçlü vurgu."],
    ["Morgen beginnt das neue Semester.", "Yarın yeni dönem başlıyor.", "Zaman çerçevesi başta."],
    ["Das Problem kennen wir schon lange.", "Bu sorunu uzun zamandır biliyoruz.", "Bilinen konu başta."]
  ],
  cmp: [
    ["Nötr / işaretli", [["Niemand hat diesen Antrag bearbeitet.", "Bu başvuruyla kimse ilgilenmedi."], ["Diesen Antrag hat niemand bearbeitet.", "Bu başvuruyla (öbürleriyle değil) kimse ilgilenmedi."]], "Nesne başta: konu ya da kontrast."],
    ["Belirli / belirsiz sıra", [["Ich habe dem Kind ein Buch gegeben.", "Çocuğa bir kitap verdim."], ["Ich habe das Buch einem Kind gegeben.", "Kitabı bir çocuğa verdim."]], "Bilinen önce, yeni sonra."]
  ],
  err: [
    ["Wer hat das gemacht? – Anna das hat gemacht.", "Das hat Anna gemacht. / Anna hat das gemacht.", "V2 korunur."],
    ["Ich habe gegeben ihr das Buch.", "Ich habe ihr das Buch gegeben.", "Zamirler Mittelfeld'in başında."],
    ["Ich habe einem Freund es geliehen.", "Ich habe es einem Freund geliehen.", "Zamir önce."],
    ["Was hat Oma gebacken? – Einen Kuchen Oma hat gebacken.", "Oma hat einen Kuchen gebacken. / Einen Kuchen hat Oma gebacken.", "V2."]
  ],
  mem: [["rule", "Eğilim: bilinen → yeni; vurgusuz zamir → isim; belirli → belirsiz. Vurgu bu sırayı değiştirebilir."], ["tip", "Soruyu sor: cevabın yeni bilgisi çoğunlukla cümlenin sonuna doğru gelir (vurguyla başta da olabilir)."]],
  q: [
    mc("„Wer hat den Kuchen gebacken?“ en doğal cevap:", ["Den Kuchen hat Oma gebacken.", "Oma hat gebacken den Kuchen.", "Gebacken Oma den Kuchen hat."], 0, "Yeni bilgi sona yakın."),
    mc("„Diesen Antrag hat niemand bearbeitet.“ — nesne neden başta?", ["Konu ya da kontrast olduğu için", "Dilbilgisi zorunluluğu", "Soru olduğu için"], 0, "İşaretli dizilim."),
    mc("Mittelfeld'de hangi sıra doğal?", ["Ich habe es ihm gegeben.", "Ich habe ihm es gegeben.", "Ich habe gegeben es ihm."], 0, "Akk. zamir Dat. zamirden önce."),
    gap("Ich habe ___ das Buch gegeben. (ona, dişil)", "zamir", ["ihr"], "Zamir önce."),
    gap("Ich habe das Buch ___ Freund geliehen. (belirsiz)", "artikel", ["einem"], "Yeni bilgi sonda."),
    gap("Gestern war ich im Kino. ___ Film war langweilig.", "artikel", ["Der"], "Bilinen bilgi."),
    gap("Nicht den Chef, ___ die Kollegin habe ich gefragt.", "bağlaç", ["sondern"], "Kontrast."),
    ord("Sıraya koy: Bu başvuruyla dün kimse ilgilenmedi.", ["Diesen", "Antrag", "hat", "gestern", "niemand", "bearbeitet"], ["Diesen Antrag hat gestern niemand bearbeitet."], "Nesne Vorfeld'de."),
    tr("Bilinen öğeyi (das Buch) öne alarak yeniden yaz.", "Ich habe einem Freund das Buch geliehen.", ["Das Buch habe ich einem Freund geliehen.", "Ich habe das Buch einem Freund geliehen."], "Bilinen önce."),
    tr("Kontrastı Vorfeld'e al.", "Ich habe nicht den Chef, sondern die Kollegin gefragt.", ["Nicht den Chef, sondern die Kollegin habe ich gefragt."], "İşaretli dizilim."),
    fix("Ich habe einem Freund es geliehen.", ["Ich habe es einem Freund geliehen."], "Zamir önce."),
    fix("Ich habe gegeben ihr das Buch.", ["Ich habe ihr das Buch gegeben."], "Mittelfeld."),
    tl("Bana kimse yardım etmedi (geholfen başta).", ["Geholfen hat mir niemand.", "Geholfen hat mir keiner."], "Partizip Vorfeld'de.")
  ],
  prod: [
    ["writing", "Kısa bir metin yaz; her cümle bir öncekinden bilinen bir öğeyle başlasın.", "Letzte Woche habe ich ein altes Fahrrad gekauft. Das Fahrrad war rot und ziemlich billig. Den Preis fand ich fair, aber die Bremsen waren kaputt. Die Bremsen hat mein Nachbar repariert.", "Geçen hafta eski bir bisiklet aldım. Bisiklet kırmızıydı ve epey ucuzdu. Fiyatı makul buldum ama frenler bozuktu. Frenleri komşum tamir etti.", ["Tema – rema", "V2", "Bağlantı"]],
    ["speaking", "Soru-cevap: arkadaşın sorsun, sen yeni bilgiyi doğru yere koyarak cevap ver (üç soru).", "Wer kommt heute? – Heute kommt Lisa. Was bringt sie mit? – Sie bringt einen Salat mit. Wann kommt sie? – Sie kommt um acht.", "Bugün kim geliyor? – Bugün Lisa geliyor. Ne getiriyor? – Bir salata getiriyor. Ne zaman geliyor? – Saat sekizde geliyor.", ["Yeni bilgi sonda", "V2", "Doğallık"]]
  ],
  rev: [["recall", "Bu başvuruyla dün kimse ilgilenmedi.", "Diesen Antrag hat gestern niemand bearbeitet."], ["recognition", "Pastayı büyükanne yaptı (yeni bilgi: büyükanne).", "Den Kuchen hat Oma gebacken."], ["production", "Kitabı ona dün verdim.", "Ich habe ihr das Buch gestern gegeben."], ["contrast", "Çocuğa bir kitap verdim / Kitabı bir çocuğa verdim", "Ich habe dem Kind ein Buch gegeben. / Ich habe das Buch einem Kind gegeben."]]
});

L({ id: "C1-21", cv: 4, related: ["C1-19", "C1-20", "C1-23"], src: "Links- und Rechtsversetzung",
  sub: ["sola ayırma: Den Herrn, den kenne ich.", "sağa ayırma: Ich kenne ihn, den Herrn.", "freies Thema: Was X betrifft, …", "konuşma dilindeki işlev", "yazı dilinde karşılıklar"],
  goals: ["Konuşmadaki sola ve sağa ayırma yapılarını tanır.", "Ayırma yapısında yer tutucu zamirin hâl uyumunu doğru kurar.", "Bu yapıları standart yazı dilinde (Was … betrifft, düz V2) karşılar."],
  rules: [
    ["Sola ayırma", "Öğe cümlenin önüne çıkar, Vorfeld'de aynı hâlde bir işaret zamiri (der/die/das) onu tekrarlar.", "Den Herrn, den kenne ich schon.", "Konuşmada konu belirleme."],
    ["Sağa ayırma", "Önce zamir kullanılır, sonra açıklama olarak isim sona eklenir.", "Ich kenne ihn schon, den Herrn.", "Netleştirme ya da sonradan ekleme."],
    ["Yazı dili", "Resmî yazıda ayırma azdır; düz V2 ya da 'Was … betrifft' tercih edilir.", "Was den Herrn betrifft, kenne ich ihn schon. · Den Herrn kenne ich schon.", "Yazıda ayırma konuşmayı taklit eder."]
  ],
  tables: [["Yapılar", ["Yapı", "Örnek", "Kayıt"], [["sola ayırma", "Den Film, den habe ich gesehen.", "konuşma"], ["sağa ayırma", "Ich habe ihn gesehen, den Film.", "konuşma"], ["freies Thema", "Der Film – ich fand ihn toll.", "konuşma"], ["Was … betrifft", "Was den Film betrifft, so fand ich ihn toll.", "yazı/standart"], ["düz V2", "Den Film habe ich gesehen.", "nötr"]]]],
  ex: [
    ["Den Herrn, den kenne ich schon.", "O beyi, onu zaten tanıyorum.", "Sola ayırma, Akk."],
    ["Ich kenne ihn schon, den Herrn.", "Onu zaten tanıyorum, o beyi.", "Sağa ayırma."],
    ["Meine Schwester, die wohnt jetzt in Hamburg.", "Kız kardeşim, o şimdi Hamburg'da oturuyor.", "Sola ayırma, Nom."],
    ["Dem Chef, dem habe ich alles erzählt.", "Müdüre, ona her şeyi anlattım.", "Dativ uyumu."],
    ["Das war super, das Konzert gestern.", "Harikaydı, dünkü konser.", "Sağa ayırma."],
    ["Was den Termin betrifft, so müssen wir ihn verschieben.", "Randevuya gelince, onu ertelememiz gerekiyor.", "Standart yazı karşılığı."],
    ["Der neue Kollege – ich finde ihn sympathisch.", "Yeni meslektaş, onu sempatik buluyorum.", "freies Thema."],
    ["Die Wohnung, die ist leider zu teuer.", "Daire, maalesef çok pahalı.", "Konuşma dili."],
    ["Die Wohnung ist leider zu teuer.", "Daire maalesef çok pahalı.", "Düz yazı karşılığı."],
    ["Hast du sie gesehen, die neue Ausstellung?", "Gördün mü onu, yeni sergiyi?", "Soru + sağa ayırma."]
  ],
  cmp: [
    ["Konuşma / yazı", [["Den Bericht, den habe ich schon geschickt.", "Raporu, onu zaten gönderdim."], ["Den Bericht habe ich schon geschickt.", "Raporu zaten gönderdim."]], "Yazıda tekrar eden zamir düşer."],
    ["Sola / sağa ayırma", [["Der Film, der war toll.", "Film, harikaydı."], ["Der war toll, der Film.", "Harikaydı, film."]], "Sol: konu açar; sağ: sonradan netleştirir."]
  ],
  err: [
    ["Den Herrn, der kenne ich schon.", "Den Herrn, den kenne ich schon.", "Zamir aynı hâlde (Akk.)."],
    ["Dem Chef, den habe ich alles erzählt.", "Dem Chef, dem habe ich alles erzählt.", "Dativ uyumu."],
    ["Den Herrn, den ich kenne schon.", "Den Herrn, den kenne ich schon.", "Ayırmada zamir Vorfeld'de, ardından V2."],
    ["Der Bericht, der habe ich geschickt. (resmî e-posta)", "Den Bericht habe ich geschickt.", "Asıl gramer hatası hâl: der → den. Konuşmada doğru biçim: Den Bericht, den habe ich geschickt. Resmî e-postada daha sade yapı tercih edilir: Den Bericht habe ich geschickt."]
  ],
  mem: [["rule", "Ayrılan öğe ile zamir aynı hâli taşır: den Herrn – den, dem Chef – dem."], ["tip", "Yazıya geçerken zamiri sil, öğeyi Vorfeld'de bırak."]],
  q: [
    mc("„Den Herrn, ___ kenne ich schon.“", ["den", "der", "dem"], 0, "Akk. uyumu."),
    mc("„Dem Chef, ___ habe ich alles erzählt.“", ["dem", "den", "der"], 0, "Dativ."),
    mc("Hangisi resmî yazı için en uygundur?", ["Was den Termin betrifft, so müssen wir ihn verschieben.", "Den Termin, den müssen wir verschieben.", "Wir müssen ihn verschieben, den Termin."], 0, "Was … betrifft."),
    gap("Meine Schwester, ___ wohnt jetzt in Hamburg.", "zamir", ["die"], "Nom."),
    gap("Ich kenne ___ schon, den Herrn.", "zamir", ["ihn"], "Sağa ayırma."),
    gap("Was den Termin ___, so müssen wir ihn verschieben.", "fiil", ["betrifft", "angeht"], "Was … betrifft."),
    gap("Das war super, ___ Konzert gestern.", "artikel", ["das"], "Sağa ayırma."),
    ord("Sıraya koy: O beyi, onu zaten tanıyorum.", ["Den", "Herrn", "den", "kenne", "ich", "schon"], ["Den Herrn, den kenne ich schon."], "Sola ayırma."),
    tr("Yazı diline çevir (düz V2).", "Den Bericht, den habe ich schon geschickt.", ["Den Bericht habe ich schon geschickt.", "Ich habe den Bericht schon geschickt."], "Zamir düşer."),
    tr("Was … betrifft ile yeniden yaz.", "Die Wohnung, die ist zu teuer.", ["Was die Wohnung betrifft, so ist sie zu teuer.", "Was die Wohnung betrifft, ist sie zu teuer."], "Standart."),
    fix("Den Herrn, der kenne ich schon.", ["Den Herrn, den kenne ich schon."], "Akk."),
    fix("Dem Chef, den habe ich alles erzählt.", ["Dem Chef, dem habe ich alles erzählt."], "Dativ."),
    tl("Gördün mü onu, yeni sergiyi? (sağa ayırma)", ["Hast du sie gesehen, die neue Ausstellung?", "Hast du sie schon gesehen, die neue Ausstellung?"], "Zamir önce, isim sonda.")
  ],
  prod: [
    ["speaking", "Bir arkadaşına komşularını anlat; doğal konuşma için iki sola, bir sağa ayırma kullan.", "Die Nachbarin oben, die ist total nett. Ihr Mann, den sehe ich fast nie. Aber laut sind sie manchmal, die Kinder.", "Üstteki komşu, çok hoş biri. Kocası, onu neredeyse hiç görmüyorum. Ama bazen gürültülüler, çocuklar.", ["Hâl uyumu", "V2", "Doğal ton"]],
    ["writing", "Aynı içeriği bir e-postada yazı diline uygun yeniden yaz.", "Die Nachbarin im oberen Stock ist sehr nett. Ihren Mann sehe ich selten. Was die Kinder betrifft, so sind sie manchmal etwas laut.", "Üst kattaki komşu çok hoş. Kocasını nadiren görüyorum. Çocuklara gelince, bazen biraz gürültülüler.", ["Ayırma yok", "Was … betrifft", "Anlam korunmuş"]]
  ],
  rev: [["recall", "O beyi, onu zaten tanıyorum.", "Den Herrn, den kenne ich schon."], ["recognition", "Onu zaten tanıyorum, o beyi (sağa ayırma).", "Ich kenne ihn schon, den Herrn."], ["production", "Randevuya gelince, onu ertelememiz gerekiyor.", "Was den Termin betrifft, so müssen wir ihn verschieben."], ["contrast", "Raporu, onu zaten gönderdim (konuşma) / Raporu zaten gönderdim (yazı)", "Den Bericht, den habe ich schon geschickt. / Den Bericht habe ich schon geschickt."]]
});
