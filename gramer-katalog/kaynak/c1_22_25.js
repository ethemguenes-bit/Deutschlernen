// C1-22 … C1-25
L({ id: "C1-22", cv: 4, related: ["B1-26", "C1-19", "C1-23"], src: "Ellipse und Koordination",
  sub: ["ortak öğenin düşmesi (Ich nehme Kaffee, sie Tee.)", "ortak özne/fiilin bir kez yazılması", "geriye eksiltme (Rückwärtsellipse): Ich kaufe und er bezahlt die Karten.", "paralellik ve hâl uyumu", "eksiltmenin sınırları"],
  goals: ["Sıralı cümlelerde ortak öğeyi doğru biçimde düşürür.", "Eksiltmede hâl ve biçim uyumunun korunması gerektiğini bilir.", "Anlamı bozan ya da belirsizleştiren eksiltmeleri düzeltir."],
  rules: [
    ["İleriye eksiltme (Vorwärtsellipse)", "İkinci cümlede birinci cümleyle aynı olan fiil (ve gerekirse diğer öğeler) düşer.", "Ich nehme Kaffee, sie Tee. · Er fährt nach Rom, sie nach Paris.", "Düşen fiil aynı fiil olmalı; çekimi farklı olabilir (nehme – nimmt)."],
    ["Ortak özne", "und/aber/oder ile bağlanan ana cümlelerde ortak özne ikinci kısımda tekrar yazılmayabilir; ilk cümlede özne Vorfeld'de olmasa da: Sie kam nach Hause und kochte. Gestern kam sie nach Hause und kochte.", "Sie kam nach Hause und kochte das Essen.", "İkinci kısmın kendi Vorfeld'i doluysa (dann) özne tekrar edilir: … und dann kochte sie."],
    ["Paralellik", "Eksiltilen öğe her iki tarafta aynı hâlde ve görevde olmalı.", "Ich helfe dir und (ich) unterstütze dich.", "Ich helfe und unterstütze dich, ortak nesne dich olarak okunursa yanlıştır: helfen + Dativ, unterstützen + Akk. (helfen nesnesiz de kullanılabildiği için cümle ‘yardım ediyorum ve seni destekliyorum’ diye okunabilir; ortak kişi nesnesi isteniyorsa iki hâli de yaz.)"]
  ],
  tables: [["Eksiltme olanakları", ["Tam biçim", "Eksiltili", "Not"], [["Ich nehme Kaffee, und sie nimmt Tee.", "Ich nehme Kaffee, sie Tee.", "Fiil farklı çekimde ama aynı fiil: kabul görür"], ["Er wohnt in Bonn, und sie wohnt in Köln.", "Er wohnt in Bonn, sie in Köln.", "Aynı fiil"], ["Ich kaufe die Karten, und er bezahlt die Karten.", "Ich kaufe und er bezahlt die Karten.", "Geriye eksiltme (Rückwärtsellipse), aynı hâl"], ["Sie singt und sie tanzt.", "Sie singt und tanzt.", "Ortak özne"], ["Ich helfe dir und ich unterstütze dich.", "Ich helfe dir und unterstütze dich.", "Nesne farklı hâlde: tekrar gerekir"]]]],
  ex: [
    ["Ich nehme Kaffee, sie Tee.", "Ben kahve, o çay alıyor.", "Fiil düştü."],
    ["Er fährt nach Rom, sie nach Paris.", "Adam Roma'ya, kadın Paris'e gidiyor.", "İleriye eksiltme (Vorwärtsellipse): fiil ikinci kısımda düşer."],
    ["Sie kam nach Hause und kochte das Essen.", "Eve geldi ve yemeği pişirdi.", "Ortak özne."],
    ["Ich kaufe und er bezahlt die Karten.", "Biletleri ben alıyorum, o ödüyor.", "Geriye eksiltme (Rückwärtsellipse): ortak nesne birinci kısımda düşer."],
    ["Ich helfe dir und unterstütze dich.", "Sana yardım ediyorum ve seni destekliyorum.", "Nesne tekrarlandı (Dat./Akk.)."],
    ["Anna studiert Medizin, ihr Bruder Jura.", "Anna tıp, ağabeyi hukuk okuyor.", "Paralel yapı."],
    ["Wir haben gegessen, getrunken und gelacht.", "Yedik, içtik ve güldük.", "Ortak yardımcı fiil."],
    ["Er ist gekommen und hat geholfen.", "Geldi ve yardım etti.", "Farklı yardımcı fiil tekrar edilir."],
    ["Mal regnet es, mal scheint die Sonne.", "Bazen yağmur yağıyor, bazen güneş açıyor.", "Eksiltme yok: farklı fiiller."],
    ["Die Mutter arbeitet in Berlin, der Vater in München.", "Anne Berlin'de, baba Münih'te çalışıyor.", "Fiil düştü."]
  ],
  cmp: [
    ["Tam / eksiltili", [["Er trinkt Wasser, und sie trinkt Saft.", "Adam su içiyor, kadın da meyve suyu içiyor."], ["Er trinkt Wasser, sie Saft.", "Adam su, kadın meyve suyu içiyor."]], "Eksiltme metni sıkılaştırır."],
    ["Uygun / uygunsuz eksiltme", [["Ich habe gelesen und geschrieben.", "Okudum ve yazdım (ortak haben)."], ["Er ist gekommen und hat geholfen.", "Geldi ve yardım etti (sein/haben farklı)."]], "Farklı yardımcı fiil düşürülemez."]
  ],
  err: [
    ["Ich helfe und unterstütze dich.", "Ich helfe dir und unterstütze dich.", "helfen + Dativ; tek zamir iki hâli karşılayamaz."],
    ["Er ist gekommen und geholfen.", "Er ist gekommen und hat geholfen.", "Yardımcı fiil farklı."],
    ["Gestern kam sie und dann kochte das Essen.", "Gestern kam sie, und dann kochte sie das Essen.", "İkinci cümlede Vorfeld dolu: özne tekrar."],
    ["Ich nehme Kaffee, sie nimmt.", "Ich nehme Kaffee, sie Tee. / … und sie auch.", "Düşen öğe yerine farklı olan kalır."]
  ],
  mem: [["rule", "Aynı olanı sil, farklı olanı bırak; hâl ve yardımcı fiil aynı olmalı."], ["tip", "Eksiltmeden sonra cümleyi tam haline geri aç: dilbilgisi yine doğru mu?"]],
  q: [
    mc("„Ich nehme Kaffee, und sie nimmt Tee.“ eksiltili:", ["Ich nehme Kaffee, sie Tee.", "Ich nehme Kaffee, sie nimmt.", "Ich Kaffee, sie nimmt Tee."], 0, "Fiil düşer."),
    mc("Hangisi doğru?", ["Er ist gekommen und hat geholfen.", "Er ist gekommen und geholfen.", "Er hat gekommen und geholfen."], 0, "Farklı yardımcı fiil."),
    mc("Hangisi yanlış eksiltmedir?", ["Ich helfe und unterstütze dich.", "Ich helfe dir und unterstütze dich.", "Sie singt und tanzt."], 0, "Hâl farkı."),
    gap("Er fährt nach Rom, sie ___ Paris.", "edat", ["nach"], "Fiil düşer, edat kalır."),
    gap("Ich helfe ___ und unterstütze dich.", "zamir (Dativ)", ["dir"], "helfen + Dativ."),
    gap("Er ist gekommen und ___ geholfen.", "yardımcı fiil", ["hat"], "haben tekrar."),
    gap("Gestern kam sie, und dann kochte ___ das Essen.", "zamir", ["sie"], "Vorfeld dolu: özne tekrar."),
    ord("Sıraya koy: Anna tıp, ağabeyi hukuk okuyor.", ["Anna", "studiert", "Medizin", "ihr", "Bruder", "Jura"], ["Anna studiert Medizin, ihr Bruder Jura."], "Eksiltili paralel yapı."),
    tr("Eksiltiyle sıkılaştır.", "Die Mutter arbeitet in Berlin, und der Vater arbeitet in München.", ["Die Mutter arbeitet in Berlin, der Vater in München."], "Fiil düşer."),
    tr("Geriye eksiltmeyle (Rückwärtsellipse) birleştir.", "Ich kaufe die Karten, und er bezahlt die Karten.", ["Ich kaufe und er bezahlt die Karten."], "Ortak nesne bir kez."),
    fix("Ich helfe und unterstütze dich.", ["Ich helfe dir und unterstütze dich."], "Dativ."),
    fix("Er ist gekommen und geholfen.", ["Er ist gekommen und hat geholfen."], "hat."),
    tl("Ben kahve, o çay alıyor.", ["Ich nehme Kaffee, sie Tee.", "Ich nehme Kaffee, er Tee.", "Ich nehme einen Kaffee, sie einen Tee.", "Ich nehme einen Kaffee, er einen Tee."], "İleriye eksiltme (Vorwärtsellipse).")
  ],
  prod: [
    ["writing", "Bir ailenin üyelerinin ne yaptığını eksiltili paralel cümlelerle anlat (en az dört).", "Meine Mutter arbeitet als Lehrerin, mein Vater als Ingenieur. Meine Schwester studiert in Wien, mein Bruder in Graz. Am Wochenende kocht meine Mutter, mein Vater spült.", "Annem öğretmen, babam mühendis olarak çalışıyor. Kız kardeşim Viyana'da, erkek kardeşim Graz'da okuyor. Hafta sonu annem yemek yapıyor, babam bulaşık yıkıyor.", ["Doğru eksiltme", "Paralellik", "Anlam açık"]],
    ["speaking", "Bir restoranda arkadaşlarının siparişlerini garsona eksiltili cümlelerle söyle.", "Ich nehme die Suppe, meine Freundin den Salat und mein Kollege die Pizza. Zum Trinken nehme ich ein Wasser, die beiden Apfelsaft.", "Ben çorba, kız arkadaşım salata, meslektaşım pizza alıyor. İçecek olarak ben su, o ikisi elma suyu.", ["Eksiltme", "Akkusativ korunmuş", "Doğallık"]]
  ],
  rev: [["recall", "Ben kahve, o çay alıyor.", "Ich nehme Kaffee, sie Tee."], ["recognition", "Geldi ve yardım etti (farklı yardımcı fiil).", "Er ist gekommen und hat geholfen."], ["production", "Sana yardım ediyorum ve seni destekliyorum.", "Ich helfe dir und unterstütze dich."], ["contrast", "Şarkı söylüyor ve dans ediyor / Sana yardım ediyorum ve seni destekliyorum", "Sie singt und tanzt. / Ich helfe dir und unterstütze dich."]]
});

L({ id: "C1-23", cv: 4, related: ["B2-28", "C1-16", "C1-21"], src: "Textkohäsion",
  sub: ["anafora: zamir ve işaret sözcüğü (dieser, jener, Letzterer)", "sözcüksel gönderim: eşanlam, üst kavram", "zamir zarfları (darüber, dabei, dadurch)", "bağlayıcılarla metin akışı", "belirsiz gönderimi giderme"],
  goals: ["Metinde zamir, işaret sözcüğü ve sözcüksel tekrarla tutarlı gönderim kurar.", "dieser / jener / Letzterer / Ersterer ile birden çok adayı ayırt eder.", "Belirsiz zamirleri bulup düzeltir."],
  rules: [
    ["Zamir ve işaret sözcüğü", "er/sie/es çoğu zaman önceki cümlenin öznesine (konusuna) gönderir; dieser çoğu zaman son anılan uygun isme. Bunlar eğilimdir: cins, sayı, konu ve vurgu gönderimi değiştirir. İki aday aynı cinsteyse ismi tekrarla: Peter rief Max an, weil Max Hilfe brauchte.", "Die Leitung prüfte den Vorschlag. Dieser wurde später angenommen.", "dieser çoğu zaman son anılan uygun isimdir (kesin bir algoritma değil)."],
    ["Sözcüksel gönderim", "Aynı varlığa eşanlamlı ya da üst kavramla gönderme: der Hund → das Tier.", "Merkel … die Kanzlerin … die Politikerin", "Tekrardan kaçınır ama okuyucu bağlantıyı kurabilmeli."],
    ["Zamir zarfları", "Önceki cümlenin içeriğine edatla gönderme: da(r) + edat.", "Er hat gewonnen. Darüber freut er sich.", "darüber = über die Tatsache, dass er gewonnen hat."]
  ],
  tables: [["Gönderim araçları", ["Araç", "Örnek", "İşlev"], [["kişi zamiri", "Der Plan … Er …", "çoğunlukla önceki özne/konu"], ["dieser", "… Dieser wurde angenommen.", "son anılan, vurgulu"], ["Ersterer / Letzterer", "Studie und Bericht … Letzterer …", "iki adaydan birini seçme"], ["sözcüksel", "das Auto … der Wagen …", "tekrarı önleme"], ["zamir zarfı", "darauf, dabei, dadurch", "önermeye gönderme"], ["isim tekrarı", "… der Vorschlag …", "kesin netlik"]]]],
  ex: [
    ["Die Leitung prüfte den Vorschlag. Dieser wurde später angenommen.", "Yönetim öneriyi inceledi. Öneri daha sonra kabul edildi.", "dieser = der Vorschlag."],
    ["Die Studie und der Bericht liegen vor. Letzterer ist kürzer.", "Çalışma ve rapor hazır. Rapor daha kısa.", "Letzterer: son anılan."],
    ["Er hat die Prüfung bestanden. Darüber freut er sich sehr.", "Sınavı geçti. Buna çok seviniyor.", "darüber: önerme."],
    ["Ein Hund lief auf die Straße. Das Tier wurde fast überfahren.", "Bir köpek yola fırladı. Hayvan neredeyse eziliyordu.", "Üst kavramla gönderim."],
    ["Anna traf ihre Kollegin. Diese war sehr aufgeregt.", "Anna meslektaşıyla karşılaştı. Meslektaşı çok heyecanlıydı.", "diese: son anılan, belirsizliği giderir."],
    ["Anna traf ihre Kollegin. Sie war sehr aufgeregt.", "Anna meslektaşıyla karşılaştı. O çok heyecanlıydı.", "sie belirsiz (çoğunlukla Anna okunur)."],
    ["Die Preise sind gestiegen. Dadurch kaufen die Leute weniger.", "Fiyatlar arttı. Bu yüzden insanlar daha az alıyor.", "dadurch: sonuç."],
    ["Der Minister kündigte Reformen an. Der Politiker steht unter Druck.", "Bakan reform açıkladı. Politikacı baskı altında.", "Sözcüksel gönderim."],
    ["Es gibt zwei Möglichkeiten: Die eine ist billig, die andere schnell.", "İki seçenek var: biri ucuz, diğeri hızlı.", "die eine … die andere."],
    ["Wir haben das Problem besprochen. Dabei kamen neue Fragen auf.", "Sorunu konuştuk. Bu sırada yeni sorular çıktı.", "dabei: eşlik eden durum."]
  ],
  cmp: [
    ["sie / diese", [["Anna traf Lisa. Sie war müde.", "Anna Lisa'yla karşılaştı. O yorgundu (belirsiz)."], ["Anna traf Lisa. Diese war müde.", "Anna Lisa'yla karşılaştı. Lisa yorgundu."]], "dieser son anılana gönderir."],
    ["Zamir / isim tekrarı", [["Er rief den Chef an. Er war nicht da.", "Müdürü aradı. O yoktu (belirsiz)."], ["Er rief den Chef an. Der Chef war nicht da.", "Müdürü aradı. Müdür yoktu."]], "Hukuki ve teknik metinlerde isim tekrarı tercih edilir."]
  ],
  err: [
    ["Peter und Max kamen. Er war müde. (Max kastediliyor)", "Peter und Max kamen. Max war müde.", "Belirsiz zamir yerine isim.", "context"],
    ["Die Studie und der Bericht liegen vor. Letztere ist kürzer. (rapor kastediliyor)", "… Letzterer ist kürzer.", "Letzterer, gönderilen ismin cinsine uyar; tek başına kullanılınca cümle içinde de büyük yazılır."],
    ["Er hat gewonnen. Darauf freut er sich. (olmuş olay)", "Er hat gewonnen. Darüber freut er sich.", "Olmuş olana: sich freuen über."],
    ["Der Vorschlag wurde geprüft. Dies wurde angenommen. (öneri kastediliyor)", "Der Vorschlag wurde geprüft. Er wurde angenommen. / Dieser wurde angenommen.", "dies genellikle bir önermeye gönderir."]
  ],
  mem: [["rule", "Belirsizlik varsa: dieser, Letzterer ya da ismi tekrar et."], ["tip", "Her zamiri okuyucunun gözüyle kontrol et: kime gönderiyor, tek bir aday mı var?"]],
  q: [
    mc("„Die Studie und der Bericht liegen vor. ___ ist kürzer.“ (rapor)", ["Letzterer", "Letztere", "Ersterer"], 0, "der Bericht → Letzterer."),
    mc("„Anna traf Lisa. Diese war müde.“ — diese kimdir?", ["Lisa", "Anna", "belirsiz"], 0, "Son anılan."),
    mc("„Er hat gewonnen. ___ freut er sich.“", ["Darüber", "Darauf", "Dafür"], 0, "sich freuen über."),
    gap("Die Leitung prüfte den Vorschlag. ___ wurde später angenommen. (bu, eril)", "işaret zamiri", ["Dieser"], "dieser."),
    gap("Die Preise sind gestiegen. ___ kaufen die Leute weniger. (bu yüzden)", "zamir zarfı", ["Dadurch", "Deshalb", "Daher", "Deswegen", "Darum", "Infolgedessen"], "Sonuç."),
    gap("Es gibt zwei Möglichkeiten: Die eine ist billig, die ___ schnell.", "zamir", ["andere"], "die eine … die andere."),
    gap("Wir haben das Problem besprochen. ___ kamen neue Fragen auf. (bu sırada)", "zamir zarfı", ["Dabei"], "dabei."),
    ord("Sıraya koy: Sınavı geçti. Buna çok seviniyor (ikinci cümle).", ["Darüber", "freut", "er", "sich", "sehr"], ["Darüber freut er sich sehr."], "Zamir zarfı Vorfeld'de."),
    tr("Belirsizliği gider (Lisa kastediliyor).", "Anna traf Lisa. Sie war müde.", ["Anna traf Lisa. Diese war müde.", "Anna traf Lisa. Lisa war müde.", "Anna traf Lisa. Letztere war müde."], "diese ya da isim tekrarı."),
    tr("Zamir zarfıyla birleştir.", "Er hat die Stelle bekommen. Er freut sich über die Tatsache, dass er die Stelle bekommen hat.", ["Er hat die Stelle bekommen. Darüber freut er sich.", "Er hat die Stelle bekommen. Er freut sich darüber.", "Er hat die Stelle bekommen und freut sich darüber."], "darüber."),
    fix("Er hat gewonnen. Darauf freut er sich.", ["Er hat gewonnen. Darüber freut er sich.", "Er hat gewonnen. Er freut sich darüber."], "über."),
    fix("Die Studie und der Bericht liegen vor. Letztere ist kürzer.", ["Die Studie und der Bericht liegen vor. Letzterer ist kürzer."], "Cinsiyet uyumu (rapor)."),
    tl("Yönetim öneriyi inceledi. Öneri daha sonra kabul edildi (dieser ile).", ["Die Leitung prüfte den Vorschlag. Dieser wurde später angenommen."], "dieser.")
  ],
  prod: [
    ["writing", "Bir olayı beş cümlede anlat; her cümle bir öncekine zamir, işaret sözcüğü ya da zamir zarfıyla bağlansın.", "Die Stadt plante einen neuen Radweg. Dieser sollte das Zentrum mit dem Bahnhof verbinden. Dafür mussten aber Parkplätze wegfallen. Darüber beschwerten sich viele Geschäftsleute. Deshalb wurde der Plan noch einmal geändert.", "Belediye yeni bir bisiklet yolu planladı. Bu yol merkezi istasyona bağlayacaktı. Bunun için otopark yerlerinin kaldırılması gerekiyordu. Bundan birçok esnaf şikâyet etti. Bu yüzden plan bir kez daha değiştirildi.", ["Gönderim açık", "Çeşitli araçlar", "Akış"]],
    ["speaking", "İki kişiyi anlatırken kimin ne yaptığını karıştırmadan aktar.", "Mein Bruder und mein Cousin haben ein Café eröffnet. Ersterer kümmert sich um das Geld, Letzterer um die Küche. Mein Bruder sagt, das funktioniert gut.", "Ağabeyim ve kuzenim bir kafe açtı. Ağabeyim parayla, kuzenim mutfakla ilgileniyor. Ağabeyim bunun iyi işlediğini söylüyor.", ["Ersterer / Letzterer", "İsim tekrarı", "Netlik"]]
  ],
  rev: [["recall", "Yönetim öneriyi inceledi. Öneri daha sonra kabul edildi.", "Die Leitung prüfte den Vorschlag. Dieser wurde später angenommen."], ["recognition", "Çalışma ve rapor hazır. Rapor daha kısa (Letzterer ile).", "Die Studie und der Bericht liegen vor. Letzterer ist kürzer."], ["production", "Sınavı geçti. Buna çok seviniyor.", "Er hat die Prüfung bestanden. Darüber freut er sich sehr."], ["contrast", "Anna Lisa'yla karşılaştı. O yorgundu (belirsiz) / … Lisa yorgundu", "Anna traf Lisa. Sie war müde. / Anna traf Lisa. Diese war müde."]]
});

L({ id: "C1-24", cv: 4, related: ["C1-01", "C1-11", "C1-23"], src: "Register",
  sub: ["konuşma / yazı", "samimi / resmî (du/Sie, hitap ve kapanış)", "akademik dil: kişisiz yapılar, temkin", "iş dili: hazır kalıplar", "aynı içeriğin farklı kayıtlarda üretimi"],
  goals: ["Aynı içeriği samimi, resmî ve akademik kayıtta ifade eder.", "Kayda özgü gramer araçlarını (kişisiz edilgen, Konj. II, Nominalstil, parçacıklar) seçer.", "Bir metindeki kayıt karışıklıklarını bulup düzeltir."],
  rules: [
    ["Samimi / konuşma", "du, parçacıklar (mal, halt), kısaltmalar (hab, gibt's), konuşmada weil + V2 (standart yazıda weil + fiil sonda), Perfekt.", "Kannst du mal kurz schauen? Ich hab grad keine Zeit.", "Yazıda bilinçli üslup olarak kullanılabilir."],
    ["Resmî / iş", "Sie, Konj. II ile rica, hazır kalıplar, yer yer Nominalstil. Perfekt de uygundur: Ich habe Ihre Nachricht erhalten. Hitap kurum kültürüne de bağlıdır.", "Hiermit bestätige ich den Erhalt Ihrer Nachricht.", "Hitap: Sehr geehrte/r …; kapanış: Mit freundlichen Grüßen."],
    ["Akademik", "Kişisiz yapılar (man, edilgen, es lässt sich), temkin (dürfte, scheint), atıf.", "Es ist anzunehmen, dass … · Die Ergebnisse deuten darauf hin, dass …", "ich-kullanımı alana göre değişir."]
  ],
  tables: [["Aynı içerik, üç kayıt", ["Samimi", "Resmî", "Akademik"], [["Ich hab deine Mail bekommen.", "Hiermit bestätige ich den Erhalt Ihrer Nachricht.", "—"], ["Kannst du mir helfen?", "Könnten Sie mir bitte behilflich sein?", "—"], ["Ich glaub, das stimmt nicht.", "Ich habe Zweifel an der Richtigkeit.", "Diese Annahme erscheint fraglich."], ["Das hat super geklappt.", "Das Vorhaben wurde erfolgreich umgesetzt.", "Die Maßnahme erwies sich als wirksam."], ["Wir müssen das checken.", "Dies ist zu prüfen.", "Dies bedarf einer weiteren Untersuchung."]]]],
  ex: [
    ["Hiermit bestätige ich den Erhalt Ihrer Nachricht.", "Mesajınızı aldığımı bildiririm.", "Resmî kalıp."],
    ["Ich hab deine Mail bekommen, danke!", "Mailini aldım, sağ ol!", "Samimi."],
    ["Könnten Sie mir bitte die Unterlagen zusenden?", "Belgeleri bana gönderebilir misiniz?", "Resmî rica."],
    ["Schick mir doch mal die Unterlagen.", "Belgeleri bana bir gönderiversene.", "Samimi rica."],
    ["Es ist anzunehmen, dass die Kosten steigen.", "Maliyetlerin artacağı varsayılabilir.", "Akademik temkin."],
    ["Die Ergebnisse deuten darauf hin, dass die Methode wirkt.", "Sonuçlar yöntemin işe yaradığına işaret ediyor.", "Akademik."],
    ["Leider muss ich den Termin absagen.", "Maalesef randevuyu iptal etmem gerekiyor.", "Nötr-resmî."],
    ["Sorry, ich schaff's morgen nicht.", "Kusura bakma, yarın yetişemiyorum.", "Samimi."],
    ["Für Rückfragen stehe ich Ihnen gern zur Verfügung.", "Sorularınız için memnuniyetle hazırım.", "Resmî kapanış."],
    ["Dies bedarf einer weiteren Untersuchung.", "Bu daha fazla inceleme gerektiriyor.", "bedürfen + Genitiv: akademik."]
  ],
  cmp: [
    ["Samimi / resmî rica", [["Kannst du mir mal helfen?", "Bana bir yardım eder misin?"], ["Könnten Sie mir bitte behilflich sein?", "Bana yardımcı olabilir misiniz?"]], "du + mal / Sie + Konj. II + bitte."],
    ["Resmî / akademik", [["Das muss geprüft werden.", "Bunun incelenmesi gerekiyor."], ["Dies bedarf einer weiteren Prüfung.", "Bu daha fazla inceleme gerektiriyor."]], "Akademik dil daha nominal ve kişisiz."]
  ],
  err: [
    ["Sehr geehrter Herr Weber, kannst du mir mal helfen?", "Sehr geehrter Herr Weber, könnten Sie mir bitte helfen?", "Hitap ve rica aynı kayıtta olmalı.", "style"],
    ["Hallo Frau Dr. Lang, ich hab Ihre Mail bekommen.", "Sehr geehrte Frau Dr. Lang, ich habe Ihre Nachricht erhalten.", "Resmî yazıda kısaltma yok.", "style"],
    ["Die Ergebnisse zeigen halt, dass die Methode wirkt.", "Die Ergebnisse zeigen, dass die Methode wirkt.", "Akademik metinde parçacık yok.", "style"],
    ["Mit freundlichen Grüßen, tschüss!", "Mit freundlichen Grüßen", "Kapanış karışık kayıt.", "style"]
  ],
  mem: [["rule", "Kaydı başta seç ve sonuna kadar koru: hitap, zamir, rica biçimi, kapanış."], ["tip", "Resmîleştirme araçları: Sie, Konj. II, edilgen, Nominalstil, hazır kalıp."]],
  q: [
    mc("Resmî e-postada en uygun rica:", ["Könnten Sie mir bitte die Unterlagen zusenden?", "Schick mir mal die Unterlagen.", "Unterlagen, bitte!"], 0, "Sie + Konj. II."),
    mc("Akademik metne uygun hangisi?", ["Es ist anzunehmen, dass die Kosten steigen.", "Ich glaub, die Kosten gehen hoch.", "Die Kosten steigen halt."], 0, "Kişisiz, temkinli."),
    mc("„Sorry, ich schaff's morgen nicht.“ hangi kayıt?", ["Samimi/konuşma", "Resmî", "Akademik"], 0, "Kısaltma, sorry."),
    gap("___ bestätige ich den Erhalt Ihrer Nachricht.", "zarf", ["Hiermit"], "Resmî kalıp."),
    gap("Für Rückfragen stehe ich Ihnen gern zur ___.", "isim", ["Verfügung"], "Kapanış."),
    gap("Dies bedarf ___ weiteren Untersuchung. (Genitiv)", "artikel", ["einer"], "bedürfen + Gen."),
    gap("Die Ergebnisse deuten ___ hin, dass die Methode wirkt.", "zamir zarfı", ["darauf"], "hindeuten auf."),
    ord("Sıraya koy: Mesajınızı aldığımı bildiririm.", ["Hiermit", "bestätige", "ich", "den", "Erhalt", "Ihrer", "Nachricht"], ["Hiermit bestätige ich den Erhalt Ihrer Nachricht."], "Resmî kalıp."),
    tr("Resmî kayda çevir.", "Kannst du mir mal helfen?", ["Könnten Sie mir bitte helfen?", "Könnten Sie mir bitte behilflich sein?", "Könnten Sie mir helfen?", "Würden Sie mir bitte helfen?", "Könnten Sie mir bitte kurz helfen?"], "Sie + Konj. II."),
    tr("Akademik kayda çevir (es ist anzunehmen ile).", "Ich glaube, die Kosten steigen.", ["Es ist anzunehmen, dass die Kosten steigen."], "Kişisiz temkin."),
    tr("Samimi kayda çevir.", "Leider muss ich den Termin absagen.", ["Sorry, ich muss den Termin absagen.", "Sorry, ich schaff den Termin nicht.", "Tut mir leid, ich muss den Termin absagen."], "Samimi."),
    fix("Sehr geehrter Herr Weber, kannst du mir mal helfen?", ["Sehr geehrter Herr Weber, könnten Sie mir bitte helfen?", "Sehr geehrter Herr Weber, könnten Sie mir helfen?"], "Kayıt uyumu.", "Üslubu tutarlı hâle getir (resmî)."),
    tl("Bu daha fazla inceleme gerektiriyor (akademik).", ["Dies bedarf einer weiteren Untersuchung.", "Dies bedarf weiterer Untersuchung.", "Das bedarf einer weiteren Untersuchung.", "Dies bedarf weiterer Untersuchungen."], "bedürfen + Gen.")
  ],
  prod: [
    ["writing", "Bir gecikmeyi üç kayıtta bildir: arkadaşa mesaj, müşteriye e-posta, rapor cümlesi.", "Mesaj: Sorry, ich bin spät dran, der Zug hatte Verspätung! — E-Mail: Leider verzögert sich die Lieferung aufgrund technischer Probleme. Wir bitten um Ihr Verständnis. — Bericht: Infolge technischer Störungen kam es zu Lieferverzögerungen.", "Mesaj: Kusura bakma, geç kaldım, tren rötar yaptı! — E-posta: Teknik sorunlar nedeniyle teslimat maalesef gecikiyor. Anlayışınızı rica ederiz. — Rapor: Teknik arızalar sonucunda teslimat gecikmeleri yaşandı.", ["Kayıt doğru", "Gramer araçları", "Anlam korunmuş"]],
    ["speaking", "Bir telefon görüşmesinde resmî bir rica ile başla, sonra tanıdık birine aynı ricayı samimi söyle.", "Guten Tag, Kaya hier. Könnten Sie mir bitte sagen, wann das Paket ankommt? — Hey Lisa, sag mal, weißt du, wann das Paket kommt?", "İyi günler, ben Kaya. Paketin ne zaman geleceğini söyleyebilir misiniz? — Selam Lisa, baksana, paketin ne zaman geleceğini biliyor musun?", ["Kayıt geçişi", "Sie / du", "Doğal ton"]]
  ],
  rev: [["recall", "Mesajınızı aldığımı bildiririm.", "Hiermit bestätige ich den Erhalt Ihrer Nachricht."], ["recognition", "Maliyetlerin artacağı varsayılabilir (akademik).", "Es ist anzunehmen, dass die Kosten steigen."], ["production", "Belgeleri bana gönderebilir misiniz? (resmî)", "Könnten Sie mir bitte die Unterlagen zusenden?"], ["contrast", "Bana bir yardım eder misin? (samimi) / Bana yardımcı olabilir misiniz? (resmî)", "Kannst du mir mal helfen? / Könnten Sie mir bitte behilflich sein?"]]
});

L({ id: "C1-25", cv: 4, related: ["C1-12", "C1-18", "C1-20"], src: "Ambiguität",
  sub: ["bağlanma belirsizliği (mit dem Fernglas)", "zamir göndergesi belirsizliği", "olumsuzluk kapsamı (nicht alle / alle nicht)", "özne/nesne belirsizliği (Die Frau sieht das Mädchen.)", "netleştirme yolları: sıra, ilgi cümlesi, isim tekrarı"],
  goals: ["Gramer kaynaklı anlam belirsizliklerini tanır ve iki okumayı açıklar.", "Belirsizliği söz dizimi, ilgi cümlesi ya da sözcük seçimiyle giderir.", "Olumsuzluğun kapsamını (nicht'in yeri) bilinçli seçer."],
  rules: [
    ["Bağlanma", "Bir edat öbeği fiile ya da isme bağlanabilir.", "Ich sah den Mann mit dem Fernglas. → dürbünle gördüm / dürbünlü adamı gördüm.", "Netleştirme: Mit dem Fernglas sah ich den Mann. / den Mann, der ein Fernglas hatte."],
    ["Hâl belirsizliği", "Dişil, nötr ve çoğul isimlerde Nom. ile Akk. aynıdır; sıra ve bağlam belirler.", "Die Mutter liebt die Tochter.", "Varsayılan: ilk öğe özne; vurguyla tersi de okunabilir."],
    ["Olumsuzluk kapsamı", "nicht'in yeri neyin olumsuzlandığını belirler.", "Alle sind nicht gekommen. (belirsiz) · Nicht alle sind gekommen. (en az biri gelmedi)", "Yazıda açık biçimi seç."]
  ],
  tables: [["Belirsizlik ve netleştirme", ["Belirsiz", "Okuma 1", "Okuma 2 / netleştirme"], [["Ich sah den Mann mit dem Fernglas.", "Mit dem Fernglas sah ich den Mann.", "Ich sah den Mann, der ein Fernglas hatte."], ["Peter rief Max an, weil er krank war.", "…, weil Peter krank war.", "…, weil Max krank war."], ["Die Frau sieht das Mädchen.", "Kadın kızı görüyor.", "Kız kadını görüyor (vurguyla ters okuma)."], ["Alle sind nicht gekommen.", "Keiner kam: Niemand ist gekommen.", "Nicht alle sind gekommen."], ["der Besuch des Präsidenten", "Başkan ziyaret etti.", "Başkan ziyaret edildi: der Besuch beim Präsidenten."]]]],
  ex: [
    ["Ich sah den Mann mit dem Fernglas.", "Adamı dürbünle gördüm / dürbünlü adamı gördüm.", "Bağlanma belirsizliği."],
    ["Mit dem Fernglas sah ich den Mann.", "Adamı dürbünle gördüm.", "Netleştirme: Vorfeld."],
    ["Ich sah den Mann, der ein Fernglas hatte.", "Dürbünü olan adamı gördüm.", "Netleştirme: ilgi cümlesi."],
    ["Peter rief Max an, weil er Hilfe brauchte.", "Peter, yardıma ihtiyacı olduğu için Max'i aradı (kimin?).", "Zamir belirsizliği."],
    ["Peter rief Max an, weil dieser Hilfe brauchte.", "Peter, Max'in yardıma ihtiyacı olduğu için onu aradı.", "dieser: son anılan."],
    ["Die Mutter liebt die Tochter.", "Anne kızını seviyor (varsayılan okuma).", "Nom./Akk. aynı biçim."],
    ["Nicht alle Studenten haben bestanden.", "Öğrencilerin hepsi geçmiş değil (en az biri geçemedi).", "Kapsam açık: her öğrencinin geçtiği doğru değil. Bazılarının geçtiği çoğu zaman anlaşılır ama söylenmiş olmaz; kesin söylemek için: Einige haben bestanden, aber nicht alle."],
    ["Kein Student hat bestanden.", "Hiçbir öğrenci geçmedi.", "Tam olumsuzluk."],
    ["Die Kritik des Ministers war scharf.", "Bakanın eleştirisi sertti (bakan mı eleştirdi, bakan mı eleştirildi?).", "Genitiv belirsizliği."],
    ["Die Kritik am Minister war scharf.", "Bakana yönelik eleştiri sertti.", "Netleştirme: an."]
  ],
  cmp: [
    ["nicht'in yeri", [["Ich habe nicht alle Bücher gelesen.", "Bütün kitapları okumadım (hepsini değil)."], ["Alle Bücher habe ich nicht gelesen.", "Belirsiz: hiçbirini mi, hepsini değil mi?"]], "Açık biçim: nicht alle / keins."],
    ["Genitiv / an", [["die Kritik des Ministers", "bakanın (yaptığı ya da aldığı) eleştiri"], ["die Kritik am Minister", "bakana yönelik eleştiri"]], "Edat bağlantıyı netleştirir."]
  ],
  err: [
    ["Peter rief Max an, weil er krank war. (Max kastediliyor)", "Peter rief Max an, weil dieser krank war.", "dieser ya da isim tekrarı.", "context"],
    ["Alle Studenten haben nicht bestanden. (anlam: hepsi değil)", "Nicht alle Studenten haben bestanden.", "Belirsiz: 'hiçbiri geçmedi' diye de okunabilir (konuşmada vurguyla ayrılır). Yazıda açık biçim: Nicht alle …", "context"],
    ["Ich sah den Mann mit dem Fernglas. (kendi dürbünümle demek istiyorum)", "Mit dem Fernglas sah ich den Mann.", "Vorfeld ile netleştirme.", "context"],
    ["Die Kritik des Ministers war scharf. (bakan eleştirildi)", "Die Kritik am Minister war scharf.", "an ile.", "context"]
  ],
  mem: [["rule", "Belirsizlik varsa: yer değiştir, ilgi cümlesine aç ya da ismi tekrar et."], ["tip", "Cümleyi iki farklı Türkçe çeviriyle oku; ikisi de mümkünse netleştir."]],
  q: [
    mc("„Ich sah den Mann mit dem Fernglas.“ kaç okuma mümkün?", ["İki", "Bir", "Hiç"], 0, "Bağlanma belirsizliği."),
    mc("„Öğrencilerin hepsi geçmedi; geçemeyenler var.“", ["Nicht alle Studenten haben bestanden.", "Kein Student hat bestanden.", "Alle Studenten haben bestanden."], 0, "nicht alle."),
    mc("„Bakana yönelik eleştiri“ en açık biçim:", ["die Kritik am Minister", "die Kritik des Ministers", "die Kritik vom Minister"], 0, "an."),
    gap("Peter rief Max an, weil ___ Hilfe brauchte. (Max)", "işaret zamiri", ["dieser"], "Son anılan."),
    gap("___ alle Studenten haben bestanden. (hepsi değil)", "olumsuzluk", ["Nicht"], "Kapsam."),
    gap("Ich sah den Mann, ___ ein Fernglas hatte.", "ilgi zamiri", ["der"], "İlgi cümlesi."),
    gap("Die Kritik ___ Minister war scharf. (an + dem)", "edat", ["am"], "an."),
    ord("Sıraya koy: Adamı dürbünle gördüm (netleştirilmiş).", ["Mit", "dem", "Fernglas", "sah", "ich", "den", "Mann"], ["Mit dem Fernglas sah ich den Mann."], "Vorfeld."),
    tr("İlgi cümlesiyle netleştir: dürbünü olan adam.", "Ich sah den Mann mit dem Fernglas.", ["Ich sah den Mann, der ein Fernglas hatte.", "Ich sah den Mann, der ein Fernglas trug.", "Ich sah den Mann, der ein Fernglas dabeihatte."], "İlgi cümlesi."),
    tr("Zamiri netleştir (Peter kastediliyor).", "Peter rief Max an, weil er Hilfe brauchte.", ["Peter rief Max an, weil Peter Hilfe brauchte.", "Weil Peter Hilfe brauchte, rief er Max an."], "İsim tekrarı ya da sıra."),
    fix("Alle Studenten haben nicht bestanden. (anlam: hepsi değil)", ["Nicht alle Studenten haben bestanden."], "nicht alle.", "Belirsizliği gider."),
    fix("Die Kritik des Ministers war scharf. (anlam: bakan eleştirildi)", ["Die Kritik am Minister war scharf."], "an.", "Belirsizliği gider."),
    tl("Bütün kitapları okumadım (hepsini değil).", ["Ich habe nicht alle Bücher gelesen."], "nicht alle.")
  ],
  prod: [
    ["writing", "Belirsiz bir cümle yaz, iki okumasını açıkla ve iki netleştirilmiş biçimini ver.", "Satz: Der Lehrer sprach mit dem Schüler über seinen Fehler. — Lesart 1: der Fehler des Lehrers; Lesart 2: der Fehler des Schülers. — Klar: Der Lehrer sprach mit dem Schüler über dessen Fehler. / Der Lehrer sprach mit dem Schüler über einen eigenen Fehler.", "Cümle: Öğretmen öğrenciyle onun hatası hakkında konuştu. — Okuma 1: öğretmenin hatası; okuma 2: öğrencinin hatası. — Net: dessen (öğrencinin) / einen eigenen (öğretmenin kendi) hatası.", ["İki okuma", "Netleştirme", "Gramer gerekçesi"]],
    ["speaking", "Bir arkadaşının belirsiz cümlesini fark et ve kibarca netleştirmesini iste.", "Du hast gesagt: „Alle sind nicht gekommen.“ Meinst du, dass niemand gekommen ist, oder dass nicht alle gekommen sind?", "„Hepsi gelmedi“ dedin. Hiç kimse gelmedi mi demek istiyorsun, yoksa hepsi değil mi?", ["Belirsizliği adlandırma", "İki seçenek", "Kibarlık"]]
  ],
  rev: [["recall", "Adamı dürbünle gördüm / dürbünlü adamı gördüm.", "Ich sah den Mann mit dem Fernglas."], ["recognition", "Öğrencilerin hepsi geçmiş değil (en az biri geçemedi).", "Nicht alle Studenten haben bestanden."], ["production", "bakana yönelik eleştiri", "die Kritik am Minister"], ["contrast", "bakanın eleştirisi (belirsiz) / bakana yönelik eleştiri (açık)", "die Kritik des Ministers / die Kritik am Minister"]]
});
