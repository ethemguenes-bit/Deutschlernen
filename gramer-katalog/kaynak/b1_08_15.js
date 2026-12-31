// B1-08 … B1-12, B1-14, B1-15 (B1-13 pilot)
L({ id: "B1-08", cv: 3, related: ["B1-09", "B1-10", "A2-22"], src: "Relativsätze",
  sub: ["ilgi zamiri = artikel biçimi", "cins ve sayı ismin kendisinden", "fiil sonda", "virgül iki yanda", "Türkçe '-en / -an' sıfat-fiili"],
  goals: ["Nominativ ilgi zamirleriyle (der, die, das, die) ilgi cümlesi kurar.", "İlgi zamirinin cinsini ve sayısını önceki isimden alır.", "İlgi cümlesinde çekimli fiili sona koyar ve virgülleri doğru yerleştirir."],
  rules: [
    ["Yapı", "İlgi cümlesi bir ismi açıklar. İlgi zamiri cins ve sayıyı isimden, hâli ilgi cümlesindeki görevinden alır. Nominativ'de zamir özne olur.", "Der Mann, der dort steht, ist mein Onkel.", "Nominativ ilgi zamirleri belirli artikelle aynıdır: der, die, das, die."],
    ["Fiil sonda", "İlgi cümlesi bir yan cümledir; çekimli fiil sona gider.", "…, die in Köln wohnt.", "Ayrılabilen fiil birleşir: …, der um 8 Uhr abfährt."],
    ["Virgül ve yer", "İlgi cümlesi virgülle ayrılır; çoğunlukla ismin hemen arkasına gelir. Ana cümlenin sonundaki fiilden sonraya da kayabilir: Ich habe einen Mann getroffen, der Deutsch lernt. Cümle ortadaysa iki tarafına virgül konur.", "Die Frau, die mir geholfen hat, heißt Maria.", "Türkçe karşılığı çoğu zaman '-en / -an': orada duran adam."]
  ],
  tables: [["Nominativ ilgi zamiri", ["İsim", "Zamir", "Örnek"], [["der Mann", "der", "der Mann, der dort steht"], ["die Frau", "die", "die Frau, die mir hilft"], ["das Kind", "das", "das Kind, das weint"], ["die Leute (çoğul)", "die", "die Leute, die hier wohnen"]]]],
  ex: [
    ["Der Mann, der dort steht, ist mein Onkel.", "Orada duran adam amcam.", "der: eril, özne."],
    ["Ich habe eine Freundin, die in Köln wohnt.", "Köln'de oturan bir arkadaşım var.", "die: dişil."],
    ["Das Kind, das weint, heißt Can.", "Ağlayan çocuğun adı Can.", "das: nötr."],
    ["Die Leute, die hier wohnen, sind sehr nett.", "Burada oturan insanlar çok iyi.", "die: çoğul."],
    ["Wo ist der Zug, der nach Bonn fährt?", "Bonn'a giden tren nerede?", "fährt sonda."],
    ["Ich suche eine Wohnung, die einen Balkon hat.", "Balkonu olan bir daire arıyorum.", "hat sonda."],
    ["Das ist der Kollege, der mir immer hilft.", "Bu bana hep yardım eden iş arkadaşı.", "der."],
    ["Der Bus, der um 8 Uhr abfährt, ist immer voll.", "Saat 8'de kalkan otobüs hep dolu.", "abfährt birleşik."],
    ["Kennst du jemanden, der Türkisch spricht?", "Türkçe konuşan birini tanıyor musun?", "jemand → der."],
    ["Das Buch, das auf dem Tisch liegt, gehört mir.", "Masanın üstünde duran kitap benim.", "das."]
  ],
  cmp: [
    ["İki cümle / ilgi cümlesi", [["Ich habe einen Freund. Er wohnt in Izmir.", "Bir arkadaşım var. İzmir'de oturuyor."], ["Ich habe einen Freund, der in Izmir wohnt.", "İzmir'de oturan bir arkadaşım var."]], "İkinci cümle ilgi cümlesi olur; er → der, fiil sona."],
    ["Cins", [["der Film, der …", "… olan film"], ["die Serie, die …", "… olan dizi"], ["das Spiel, das …", "… olan oyun"]], "Zamir ismin cinsini alır."]
  ],
  err: [
    ["Der Mann, der steht dort, ist mein Onkel.", "Der Mann, der dort steht, ist mein Onkel.", "Fiil sona."],
    ["Ich habe eine Freundin, der in Köln wohnt.", "Ich habe eine Freundin, die in Köln wohnt.", "die Freundin → die."],
    ["Das Kind das weint heißt Can.", "Das Kind, das weint, heißt Can.", "Virgüller."],
    ["Ich kenne einen Mann, was Türkisch spricht.", "Ich kenne einen Mann, der Türkisch spricht.", "İsimden sonra der/die/das."]
  ],
  mem: [["rule", "Zamirin cinsi ve sayısı soldaki isimden, hâli ilgi cümlesindeki görevinden gelir (fiil ya da edat belirler): der Mann, der dort steht / den ich sehe / mit dem ich spreche."], ["image", "İlgi cümlesi bir etiket: ismin arkasına virgülle yapıştırılır."]],
  q: [
    gap("Der Mann, ___ dort steht, ist mein Onkel.", "ilgi zamiri", ["der"], "der: eril özne."),
    gap("Ich habe eine Freundin, ___ in Köln wohnt.", "ilgi zamiri", ["die"], "die.", { der: "die Freundin dişil: die." }),
    gap("Das Kind, ___ weint, heißt Can.", "ilgi zamiri", ["das"], "das.", { dass: "İlgi zamiri: das (bir s)." }),
    gap("Die Leute, die hier ___, sind nett. (wohnen)", "fiil", ["wohnen"], "Çoğul: wohnen sonda."),
    gap("Der Bus, der um 8 Uhr ___, ist voll. (abfahren)", "fiil", ["abfährt"], "abfährt birleşik."),
    mc("Doğru olan hangisi?", ["Wo ist der Zug, der nach Bonn fährt?", "Wo ist der Zug, der fährt nach Bonn?", "Wo ist der Zug, die nach Bonn fährt?"], 0, "der + fiil sonda.", { 1: "Fiil sona.", 2: "der Zug eril: der." }),
    mc("'Türkçe konuşan birini tanıyor musun?' hangisi?", ["Kennst du jemanden, der Türkisch spricht?", "Kennst du jemanden, was Türkisch spricht?", "Kennst du jemanden, wer Türkisch spricht?"], 0, "jemand → der."),
    ord("Sıraya koy: Balkonu olan bir daire arıyorum.", ["die", "einen", "Balkon", "hat"], ["Ich suche eine Wohnung, die einen Balkon hat."], "hat sonda.", "Ich suche eine Wohnung, "),
    tr("İkinci cümleyi ilgi cümlesi yap.", "Ich habe einen Freund. Er wohnt in Izmir.", ["Ich habe einen Freund, der in Izmir wohnt."], "er → der."),
    tr("İkinci cümleyi ilgi cümlesi yap.", "Das Buch gehört mir. Es liegt auf dem Tisch.", ["Das Buch, das auf dem Tisch liegt, gehört mir."], "Ortada ilgi cümlesi."),
    fix("Der Mann, der steht dort, ist mein Onkel.", ["Der Mann, der dort steht, ist mein Onkel."], "Fiil sonda."),
    fix("Ich habe eine Freundin, der in Köln wohnt.", ["Ich habe eine Freundin, die in Köln wohnt."], "die."),
    tl("Bu bana hep yardım eden iş arkadaşı.", ["Das ist der Kollege, der mir immer hilft.", "Das ist die Kollegin, die mir immer hilft."], "der … hilft.")
  ],
  prod: [
    ["writing", "İdeal ev arkadaşını tarif et: en az dört Nominativ ilgi cümlesi.", "Ich suche eine Mitbewohnerin, die ordentlich ist und nicht raucht. Ein Mitbewohner, der gern kocht, wäre auch toll. Ich möchte mit Menschen wohnen, die ruhig sind. Und ein Haustier, das viel bellt, möchte ich nicht.", "Düzenli olan ve sigara içmeyen bir ev arkadaşı arıyorum. Yemek yapmayı seven bir ev arkadaşı da harika olurdu. Sakin insanlarla oturmak istiyorum. Çok havlayan bir evcil hayvan istemiyorum.", ["der / die / das doğru", "Fiil sonda", "Virgüller"]],
    ["speaking", "Bir fotoğraftaki insanları ilgi cümleleriyle tanıt.", "Die Frau, die links steht, ist meine Schwester. Der Mann, der neben ihr sitzt, ist ihr Mann. Und das Mädchen, das lacht, ist meine Nichte.", "Solda duran kadın kız kardeşim. Yanında oturan adam eşi. Gülen kız da yeğenim.", ["İlgi cümlesi ortada", "Cins uyumu", "Doğal tanıtım"]]
  ],
  rev: [["recall", "Orada duran adam amcam.", "Der Mann, der dort steht, ist mein Onkel."], ["recognition", "Köln'de oturan bir arkadaşım var.", "Ich habe eine Freundin, die in Köln wohnt."], ["production", "Balkonu olan bir daire arıyorum.", "Ich suche eine Wohnung, die einen Balkon hat."], ["contrast", "Bir arkadaşım var. İzmir'de oturuyor. / İzmir'de oturan bir arkadaşım var.", "Ich habe einen Freund. Er wohnt in Izmir. / Ich habe einen Freund, der in Izmir wohnt."]]
});

L({ id: "B1-09", cv: 2, related: ["B1-08", "B1-10", "A1-12"], src: "Relativsätze",
  sub: ["Akkusativ ilgi zamiri: den, die, das, die", "yalnız eril değişir", "zamir nesne, özne başka", "Türkçe '-dığı'"],
  goals: ["Akkusativ ilgi zamirleriyle ilgi cümlesi kurar.", "Yalnız erilde der → den değiştiğini bilir.", "İlgi cümlesinde öznenin ayrı bir öğe olduğunu fark eder (der Film, den ich gesehen habe)."],
  rules: [
    ["Biçim", "Akkusativ ilgi zamiri belirli artikelin Akkusativ biçimidir: den (eril), die, das, die (çoğul).", "der Film, den ich gesehen habe", "Yalnız eril değişir: der → den."],
    ["Görev", "Zamir ilgi cümlesinde nesnedir; özne ayrı bir isim veya zamirdir.", "Das ist der Mann, den ich liebe.", "Kimi / neyi? sorusu: Ich liebe den Mann → …, den ich liebe."],
    ["Türkçe", "Türkçede genellikle '-dığı / -diği' ile çevrilir.", "der Kuchen, den du gebacken hast = pişirdiğin pasta", "Nominativ (-en/-an) ile Akkusativ (-dığı) karşılığı ayrımı yardımcı olur."]
  ],
  tables: [["Nominativ / Akkusativ", ["İsim", "Nom.", "Akk."], [["der Film", "der", "den"], ["die Serie", "die", "die"], ["das Buch", "das", "das"], ["die Bücher", "die", "die"]], "Örnek: der Film, der läuft / der Film, den ich sehe."]],
  ex: [
    ["Das ist der Film, den ich gestern gesehen habe.", "Bu dün izlediğim film.", "den: eril Akk."],
    ["Der Kuchen, den du gebacken hast, ist lecker.", "Pişirdiğin pasta lezzetli.", "den."],
    ["Die Frau, die ich gestern getroffen habe, ist Ärztin.", "Dün karşılaştığım kadın doktor.", "die: dişil Akk."],
    ["Das Buch, das ich lese, ist spannend.", "Okuduğum kitap heyecanlı.", "das."],
    ["Die Schuhe, die ich gekauft habe, sind zu klein.", "Aldığım ayakkabılar çok küçük.", "die: çoğul."],
    ["Hast du den Schlüssel, den ich dir gegeben habe?", "Sana verdiğim anahtar sende mi?", "den."],
    ["Das ist der Kollege, den alle mögen.", "Herkesin sevdiği iş arkadaşı bu.", "Özne: alle."],
    ["Die Wohnung, die wir besichtigt haben, war zu teuer.", "Gezdiğimiz daire çok pahalıydı.", "die."],
    ["Wie heißt das Lied, das du immer singst?", "Hep söylediğin şarkının adı ne?", "das."],
    ["Der Arzt, den mir meine Nachbarin empfohlen hat, ist sehr gut.", "Komşumun bana önerdiği doktor çok iyi.", "den; özne: meine Nachbarin."]
  ],
  cmp: [
    ["Nominativ / Akkusativ", [["Der Mann, der mich kennt, …", "Beni tanıyan adam …"], ["Der Mann, den ich kenne, …", "Tanıdığım adam …"]], "der = özne (-an); den = nesne (-dığım)."],
    ["Dişil / nötr", [["Die Frau, die ich kenne, …", "Tanıdığım kadın"], ["Das Kind, das ich kenne, …", "Tanıdığım çocuk"]], "Dişil ve nötrde Nom. ile Akk. aynı."]
  ],
  err: [
    ["Das ist der Film, der ich gesehen habe.", "Das ist der Film, den ich gesehen habe.", "Nesne: den."],
    ["Der Kuchen, den du hast gebacken, ist lecker.", "Der Kuchen, den du gebacken hast, ist lecker.", "Çekimli fiil sonda."],
    ["Das Buch, dass ich lese, ist spannend.", "Das Buch, das ich lese, ist spannend.", "İlgi zamiri: das."],
    ["Der Mann, den mich kennt, …", "Der Mann, der mich kennt, …", "Özne: der."]
  ],
  mem: [["rule", "İlgi cümlesinde başka bir özne varsa zamir büyük olasılıkla nesnedir: den."], ["image", "der → den: eril zamir Akkusativ'de 'n' şapkasını takar."]],
  q: [
    gap("Das ist der Film, ___ ich gestern gesehen habe.", "ilgi zamiri", ["den"], "den.", { der: "Nesne: den." }),
    gap("Der Kuchen, ___ du gebacken hast, ist lecker.", "ilgi zamiri", ["den"], "den."),
    gap("Die Frau, ___ ich getroffen habe, ist Ärztin.", "ilgi zamiri", ["die"], "die."),
    gap("Das Buch, ___ ich lese, ist spannend.", "ilgi zamiri", ["das"], "das."),
    gap("Hast du den Schlüssel, den ich dir gegeben ___?", "yardımcı fiil", ["habe"], "habe sonda."),
    mc("'Tanıdığım adam' hangisi?", ["der Mann, den ich kenne", "der Mann, der ich kenne", "der Mann, der mich kennt"], 0, "Nesne: den.", { 2: "Bu 'beni tanıyan adam' demek." }),
    mc("'Herkesin sevdiği iş arkadaşı' hangisi?", ["der Kollege, den alle mögen", "der Kollege, der alle mag", "der Kollege, den alle mag"], 0, "Özne alle (çoğul): mögen.", { 1: "Bu 'herkesi seven iş arkadaşı' demek." }),
    ord("Sıraya koy: Aldığım ayakkabılar çok küçük.", ["die", "Schuhe", "die", "ich", "gekauft", "habe", "sind", "zu", "klein"], ["Die Schuhe, die ich gekauft habe, sind zu klein."], "die: çoğul Akk."),
    tr("İkinci cümleyi ilgi cümlesi yap.", "Die Wohnung war zu teuer. Wir haben sie besichtigt.", ["Die Wohnung, die wir besichtigt haben, war zu teuer."], "sie → die."),
    tr("İkinci cümleyi ilgi cümlesi yap.", "Das ist der Arzt. Meine Nachbarin hat ihn empfohlen.", ["Das ist der Arzt, den meine Nachbarin empfohlen hat."], "ihn → den."),
    fix("Das ist der Film, der ich gesehen habe.", ["Das ist der Film, den ich gesehen habe."], "den."),
    fix("Der Kuchen, den du hast gebacken, ist lecker.", ["Der Kuchen, den du gebacken hast, ist lecker."], "hast sonda."),
    tl("Hep söylediğin şarkının adı ne?", ["Wie heißt das Lied, das du immer singst?"], "das.")
  ],
  prod: [
    ["writing", "Bu yıl beğendiğin şeyleri yaz: okuduğun kitap, izlediğin film, tanıdığın biri (Akkusativ ilgi cümleleri).", "Das beste Buch, das ich dieses Jahr gelesen habe, war ein Roman von Orhan Pamuk. Der Film, den ich am liebsten gesehen habe, war eine Komödie. Und die Person, die ich am meisten bewundere, ist meine Deutschlehrerin.", "Bu yıl okuduğum en iyi kitap Orhan Pamuk'un bir romanıydı. En çok sevdiğim film bir komediydi. En çok hayran olduğum kişi de Almanca öğretmenim.", ["den / die / das", "Fiil sonda", "Perfekt ilgi cümlesinde"]],
    ["speaking", "Bir hediyeyi anlat: kimden aldın, ne yaptın?", "Das ist die Uhr, die mir mein Vater geschenkt hat. Ich trage sie jeden Tag. Den Ring, den ich von meiner Oma bekommen habe, trage ich nur an Feiertagen.", "Bu babamın bana hediye ettiği saat. Her gün takıyorum. Ninemden aldığım yüzüğü sadece bayramlarda takıyorum.", ["Akkusativ ilgi zamiri", "Öznenin yeri", "Doğal anlatım"]]
  ],
  rev: [["recall", "Bu dün izlediğim film.", "Das ist der Film, den ich gestern gesehen habe."], ["recognition", "Pişirdiğin pasta lezzetli.", "Der Kuchen, den du gebacken hast, ist lecker."], ["production", "Okuduğum kitap heyecanlı.", "Das Buch, das ich lese, ist spannend."], ["contrast", "Beni tanıyan adam / Tanıdığım adam", "der Mann, der mich kennt / der Mann, den ich kenne"]]
});

L({ id: "B1-10", cv: 2, related: ["B1-09", "B1-11", "A2-07"], src: "Relativsätze",
  sub: ["dem, der, dem, denen", "Dativ fiilleri: helfen, danken, gehören", "çoğul: denen", "Genitiv: dessen / deren (giriş)"],
  goals: ["Dativ ilgi zamirleriyle (dem, der, dem, denen) ilgi cümlesi kurar.", "Çoğul Dativ'deki özel biçimi (denen) kullanır.", "dessen / deren ile aitlik bildiren ilgi cümlesini tanır."],
  rules: [
    ["Biçim", "Dativ ilgi zamiri: dem (eril), der (dişil), dem (nötr), denen (çoğul).", "der Freund, dem ich helfe", "Çoğul artikel den, ama ilgi zamiri denen."],
    ["Ne zaman?", "İlgi cümlesindeki fiil veya yapı Dativ istiyorsa: helfen, danken, gefallen, gehören, antworten, glauben; ya da 'kime' nesnesi (geben, schenken).", "Die Frau, der ich das Buch geschenkt habe, …", "Kime? sorusu: Ich helfe dem Mann → …, dem ich helfe."],
    ["dessen / deren", "Aitlik için: eril/nötr dessen, dişil/çoğul deren. Ardından gelen isim artikelsiz.", "Der Mann, dessen Auto kaputt ist, …", "Türkçe 'arabası bozuk olan adam'."]
  ],
  tables: [["İlgi zamirleri", ["Hâl", "Eril", "Dişil", "Nötr", "Çoğul"], [["Nom.", "der", "die", "das", "die"], ["Akk.", "den", "die", "das", "die"], ["Dat.", "dem", "der", "dem", "denen"], ["Gen.", "dessen", "deren", "dessen", "deren"]]]],
  ex: [
    ["Das ist der Freund, dem ich oft helfe.", "Bu sık sık yardım ettiğim arkadaş.", "helfen + Dativ: dem."],
    ["Die Frau, der ich das Buch geschenkt habe, war glücklich.", "Kitabı hediye ettiğim kadın mutluydu.", "der: dişil Dat."],
    ["Das Kind, dem der Ball gehört, weint.", "Topun sahibi olan çocuk ağlıyor.", "gehören: dem."],
    ["Es gibt nur wenige Kollegen, denen ich vertraue.", "Güvendiğim iş arkadaşı az.", "Çoğul: denen."],
    ["Der Kunde, dem wir geantwortet haben, ist zufrieden.", "Cevap verdiğimiz müşteri memnun.", "antworten: dem."],
    ["Die Stadt, der ich viel verdanke, ist Berlin.", "Çok şey borçlu olduğum şehir Berlin.", "verdanken: der."],
    ["Die Kinder, denen das Spiel gefällt, spielen jeden Tag.", "Oyunu beğenen çocuklar her gün oynuyor.", "gefallen: denen."],
    ["Der Mann, dessen Auto kaputt ist, wartet auf den Bus.", "Arabası bozuk olan adam otobüs bekliyor.", "dessen."],
    ["Die Nachbarin, deren Hund so laut bellt, ist nett.", "Köpeği bu kadar yüksek sesle havlayan komşu kadın iyi biri.", "deren."],
    ["Das ist der Lehrer, dem ich die Hausaufgaben gegeben habe.", "Bu ödevleri verdiğim öğretmen.", "geben: kime → dem."]
  ],
  cmp: [
    ["Akk. / Dat.", [["Der Mann, den ich sehe, …", "Gördüğüm adam"], ["Der Mann, dem ich helfe, …", "Yardım ettiğim adam"]], "Fiil belirler: sehen + Akk., helfen + Dat."],
    ["Artikel / ilgi zamiri (çoğul Dat.)", [["Ich helfe den Kindern.", "Çocuklara yardım ediyorum."], ["die Kinder, denen ich helfe", "yardım ettiğim çocuklar"]], "Çoğul Dativ ilgi zamiri denen."]
  ],
  err: [
    ["Das ist der Freund, den ich helfe.", "Das ist der Freund, dem ich helfe.", "helfen + Dativ."],
    ["Die Kollegen, den ich vertraue, …", "Die Kollegen, denen ich vertraue, …", "Çoğul Dativ: denen."],
    ["Die Frau, die ich das Buch geschenkt habe, …", "Die Frau, der ich das Buch geschenkt habe, …", "Kime: der."],
    ["Der Mann, dessen das Auto kaputt ist, …", "Der Mann, dessen Auto kaputt ist, …", "dessen'den sonra artikel yok."]
  ],
  mem: [["rule", "Kime? → dem / der / dem / denen. Kimin? → dessen / deren."], ["image", "denen uzundur çünkü çoğul: çok kişiye yetecek kadar harf."]],
  q: [
    gap("Das ist der Freund, ___ ich oft helfe.", "ilgi zamiri", ["dem"], "helfen + Dativ.", { den: "helfen Dativ ister: dem." }),
    gap("Es gibt nur wenige Kollegen, ___ ich vertraue.", "ilgi zamiri", ["denen"], "Çoğul Dativ: denen.", { den: "Çoğul Dativ ilgi zamiri: denen." }),
    gap("Die Frau, ___ ich das Buch geschenkt habe, war glücklich.", "ilgi zamiri", ["der"], "Dişil Dativ: der."),
    gap("Das Kind, ___ der Ball gehört, weint.", "ilgi zamiri", ["dem"], "gehören + Dativ."),
    gap("Der Mann, ___ Auto kaputt ist, wartet.", "kimin", ["dessen"], "Eril: dessen."),
    gap("Die Nachbarin, ___ Hund bellt, ist nett.", "kimin", ["deren"], "Dişil: deren."),
    mc("'Yardım ettiğim adam' hangisi?", ["der Mann, dem ich helfe", "der Mann, den ich helfe", "der Mann, der mir hilft"], 0, "helfen + Dat.", { 2: "Bu 'bana yardım eden adam' demek." }),
    mc("'Oyunu beğenen çocuklar' hangisi?", ["die Kinder, denen das Spiel gefällt", "die Kinder, die das Spiel gefällt", "die Kinder, den das Spiel gefällt"], 0, "gefallen + Dativ: denen."),
    tr("İkinci cümleyi ilgi cümlesi yap.", "Das ist der Kunde. Wir haben ihm geantwortet.", ["Das ist der Kunde, dem wir geantwortet haben."], "ihm → dem."),
    tr("İkinci cümleyi ilgi cümlesi yap (dessen).", "Der Mann wartet auf den Bus. Sein Auto ist kaputt.", ["Der Mann, dessen Auto kaputt ist, wartet auf den Bus."], "sein → dessen."),
    fix("Das ist der Freund, den ich helfe.", ["Das ist der Freund, dem ich helfe."], "dem."),
    fix("Die Kollegen, den ich vertraue, sind nett.", ["Die Kollegen, denen ich vertraue, sind nett."], "denen."),
    tl("Bu ödevleri verdiğim öğretmen.", ["Das ist der Lehrer, dem ich die Hausaufgaben gegeben habe.", "Das ist die Lehrerin, der ich die Hausaufgaben gegeben habe."], "dem / der.")
  ],
  prod: [
    ["writing", "Hayatında önemli üç kişiyi tanıt: Dativ ve Genitiv ilgi cümleleriyle.", "Meine Tante ist die Person, der ich am meisten verdanke. Mein Freund Murat ist jemand, dem ich alles erzählen kann. Und meine Nachbarn, deren Kinder mit meinen spielen und denen ich immer helfe, sind wie eine zweite Familie.", "Teyzem en çok şey borçlu olduğum kişi. Arkadaşım Murat her şeyi anlatabildiğim biri. Çocukları benimkilerle oynayan ve hep yardım ettiğim komşularım da ikinci bir aile gibi.", ["dem / der / denen", "dessen / deren", "Fiil sonda"]],
    ["speaking", "Kayıp eşya: kime ait olduğunu ilgi cümlesiyle sor.", "Wem gehört diese Jacke? Ist das die Frau, der die Jacke gehört? Oder der Mann, dessen Tasche hier liegt?", "Bu ceket kimin? Ceketin sahibi bu kadın mı? Yoksa çantası burada duran adam mı?", ["gehören + Dativ", "dessen", "Soru dili"]]
  ],
  rev: [["recall", "Bu sık sık yardım ettiğim arkadaş.", "Das ist der Freund, dem ich oft helfe."], ["recognition", "Güvendiğim iş arkadaşı az.", "Es gibt nur wenige Kollegen, denen ich vertraue."], ["production", "Arabası bozuk olan adam otobüs bekliyor.", "Der Mann, dessen Auto kaputt ist, wartet auf den Bus."], ["contrast", "Gördüğüm adam / Yardım ettiğim adam", "der Mann, den ich sehe / der Mann, dem ich helfe"]]
});

L({ id: "B1-11", cv: 3, related: ["B1-10", "A2-14", "B1-28"], src: "Relativsätze",
  sub: ["edat + ilgi zamiri", "hâli edat belirler", "edatlı fiiller: warten auf, sprechen über", "wo / worüber (yer ve şeyler için)"],
  goals: ["Edatlı ilgi cümlesi kurar: edat ilgi zamirinin önüne gelir (die Stadt, in der ich wohne).", "Zamirin hâlini edata göre seçer (mit + Dat., für + Akk.).", "Yer için wo, belirsiz şeyler için wo(r)+edat kullanımını tanır."],
  rules: [
    ["Edat önde", "Edat ilgi zamirinin önüne gelir; ikisi birlikte ilgi cümlesini başlatır.", "die Stadt, in der ich wohne", "Edat sona kalmaz (İngilizcedeki gibi değil)."],
    ["Hâl", "Cins ve sayı isimden, hâl edattan gelir: mit / bei / von + Dativ, für / über / auf (Akk.) + Akkusativ.", "der Kollege, mit dem ich arbeite · das Thema, über das wir sprechen", "Edatlı fiillerde fiilin edatı kullanılır: warten auf → der Bus, auf den ich warte."],
    ["wo / wo(r)-", "Yer için 'in dem / in der' yerine wo da kullanılır. Belirsiz zamirlere (alles, etwas, nichts, das) ya da bütün bir cümleye gönderme yaparken wo(r)+edat gelir.", "die Stadt, wo ich wohne · Das ist alles, worüber wir gesprochen haben.", "Kişiler için wo(r)- kullanılmaz."]
  ],
  tables: [["Edatlı ilgi cümleleri", ["Edat / fiil", "Örnek"], [["mit + Dat.", "der Kollege, mit dem ich arbeite"], ["in + Dat. (wo?)", "die Stadt, in der ich wohne"], ["für + Akk.", "die Firma, für die ich arbeite"], ["warten auf + Akk.", "der Bus, auf den ich warte"], ["sprechen über + Akk.", "das Thema, über das wir sprechen"], ["sich freuen auf + Akk.", "der Urlaub, auf den ich mich freue"]]]],
  ex: [
    ["Das ist die Stadt, in der ich geboren bin.", "Bu doğduğum şehir.", "in + Dat. dişil: der."],
    ["Der Kollege, mit dem ich arbeite, ist sehr nett.", "Birlikte çalıştığım iş arkadaşı çok iyi.", "mit dem."],
    ["Die Firma, für die ich arbeite, ist groß.", "Çalıştığım firma büyük.", "für die."],
    ["Der Bus, auf den ich warte, kommt nicht.", "Beklediğim otobüs gelmiyor.", "warten auf: auf den."],
    ["Das Thema, über das wir gesprochen haben, ist wichtig.", "Konuştuğumuz konu önemli.", "über das."],
    ["Die Freunde, mit denen ich Urlaub mache, kommen aus Bremen.", "Birlikte tatil yaptığım arkadaşlar Bremen'den.", "mit denen."],
    ["Das ist der Urlaub, auf den ich mich so freue.", "Bu dört gözle beklediğim tatil.", "sich freuen auf."],
    ["Die Wohnung, in der wir wohnen, ist zu klein.", "Oturduğumuz daire çok küçük.", "in der."],
    ["Das ist alles, woran ich mich erinnere.", "Hatırladığım her şey bu.", "alles → woran."],
    ["Das Dorf, wo meine Großeltern leben, liegt am Meer.", "Dedemlerin yaşadığı köy deniz kenarında.", "Yer: wo."]
  ],
  cmp: [
    ["Edatsız / edatlı", [["der Kollege, den ich kenne", "tanıdığım iş arkadaşı"], ["der Kollege, mit dem ich arbeite", "birlikte çalıştığım iş arkadaşı"]], "Edat hâli belirler: mit + Dativ."],
    ["in der / wo", [["die Stadt, in der ich wohne", "oturduğum şehir"], ["die Stadt, wo ich wohne", "oturduğum şehir"]], "Yer için ikisi de doğru."]
  ],
  err: [
    ["Der Bus, den ich warte auf, kommt nicht.", "Der Bus, auf den ich warte, kommt nicht.", "Edat başa."],
    ["Der Kollege, mit den ich arbeite, …", "Der Kollege, mit dem ich arbeite, …", "mit + Dativ: dem."],
    ["Die Firma, für der ich arbeite, …", "Die Firma, für die ich arbeite, …", "für + Akkusativ: die."],
    ["Der Freund, worüber ich spreche, …", "Der Freund, über den ich spreche, …", "Kişiler için wo(r)- yok."]
  ],
  mem: [["rule", "Önce edat, sonra zamir: auf den, mit dem, in der."], ["image", "Edat bir kapı kolu: ilgi cümlesinin kapısını o açar."]],
  q: [
    gap("Das ist die Stadt, in ___ ich geboren bin.", "ilgi zamiri", ["der"], "in + Dat. dişil: der."),
    gap("Der Kollege, mit ___ ich arbeite, ist nett.", "ilgi zamiri", ["dem"], "mit + Dativ.", { den: "mit Dativ ister: dem." }),
    gap("Die Firma, für ___ ich arbeite, ist groß.", "ilgi zamiri", ["die"], "für + Akk."),
    gap("Der Bus, ___ den ich warte, kommt nicht.", "edat", ["auf"], "warten auf."),
    gap("Die Freunde, mit ___ ich Urlaub mache, sind nett.", "ilgi zamiri", ["denen"], "Çoğul Dativ: denen."),
    gap("Das ist alles, ___ ich mich erinnere.", "wo(r)+edat", ["woran"], "sich erinnern an → woran."),
    mc("'Beklediğim otobüs' hangisi?", ["der Bus, auf den ich warte", "der Bus, den ich warte auf", "der Bus, auf dem ich warte"], 0, "auf + Akk.: auf den.", { 2: "warten auf Akkusativ ister." }),
    mc("'Konuştuğumuz konu' hangisi?", ["das Thema, über das wir sprechen", "das Thema, worüber wir sprechen über", "das Thema, über dem wir sprechen"], 0, "über das."),
    tr("İkinci cümleyi ilgi cümlesi yap.", "Das ist der Urlaub. Ich freue mich auf ihn.", ["Das ist der Urlaub, auf den ich mich freue."], "auf ihn → auf den."),
    tr("İkinci cümleyi ilgi cümlesi yap.", "Die Wohnung ist zu klein. Wir wohnen in der Wohnung.", ["Die Wohnung, in der wir wohnen, ist zu klein.", "Die Wohnung, wo wir wohnen, ist zu klein."], "in der / wo."),
    fix("Der Bus, den ich warte auf, kommt nicht.", ["Der Bus, auf den ich warte, kommt nicht."], "auf den."),
    fix("Der Kollege, mit den ich arbeite, ist nett.", ["Der Kollege, mit dem ich arbeite, ist nett."], "mit dem."),
    tl("Dedemlerin yaşadığı köy deniz kenarında.", ["Das Dorf, in dem meine Großeltern leben, liegt am Meer.", "Das Dorf, wo meine Großeltern leben, liegt am Meer.", "Das Dorf, in dem meine Großeltern wohnen, liegt am Meer.", "Das Dorf, wo meine Großeltern wohnen, liegt am Meer."], "in dem / wo.")
  ],
  prod: [
    ["writing", "Memleketini tanıt: edatlı ilgi cümleleriyle (in der, mit denen, auf die …).", "Ich komme aus Trabzon, einer Stadt, in der es viel regnet. Dort gibt es einen Markt, auf dem man frischen Fisch kaufen kann. Meine Freunde, mit denen ich zur Schule gegangen bin, wohnen noch dort. Das ist die Stadt, nach der ich mich am meisten sehne.", "Trabzon'danım, çok yağmur yağan bir şehir. Orada taze balık alınabilen bir pazar var. Birlikte okula gittiğim arkadaşlarım hâlâ orada oturuyor. En çok özlediğim şehir orası.", ["Edat + zamir", "Hâl doğru", "Fiil sonda"]],
    ["speaking", "İş yerini anlat: kimlerle, ne için, nerede çalışıyorsun?", "Die Firma, für die ich arbeite, stellt Möbel her. Das Team, mit dem ich arbeite, ist super. Das Projekt, an dem wir gerade arbeiten, ist sehr spannend.", "Çalıştığım firma mobilya üretiyor. Birlikte çalıştığım ekip harika. Şu an üzerinde çalıştığımız proje çok heyecanlı.", ["für die / mit dem / an dem", "Edatlı fiiller", "Doğal anlatım"]]
  ],
  rev: [["recall", "Bu doğduğum şehir.", "Das ist die Stadt, in der ich geboren bin."], ["recognition", "Beklediğim otobüs gelmiyor.", "Der Bus, auf den ich warte, kommt nicht."], ["production", "Birlikte çalıştığım iş arkadaşı çok iyi.", "Der Kollege, mit dem ich arbeite, ist sehr nett."], ["contrast", "tanıdığım iş arkadaşı / birlikte çalıştığım iş arkadaşı", "der Kollege, den ich kenne / der Kollege, mit dem ich arbeite"]]
});

L({ id: "B1-12", cv: 4, related: ["A2-28", "B1-13", "B1-15"], src: "Infinitiv mit zu",
  sub: ["fiil + zu: versuchen, beschließen, bitten, empfehlen", "isim + zu: die Möglichkeit, die Zeit, die Lust", "sıfat + zu: Es ist leicht / möglich", "dass-cümlesi ile değiştirme", "mastarın yapanı ana cümlede olmalı"],
  goals: ["zu-mastar öbeğini fiil, isim ve sıfat kalıplarından sonra sistemli kullanır.", "zu-mastarı dass-cümlesine (ve tersine) çevirir; öznelerin aynı veya çıkarılabilir olmasına dikkat eder.", "Perfekt mastarı (gemacht zu haben) tanır."],
  rules: [
    ["Üç kaynak", "Fiiller (versuchen, vergessen, beschließen, vorhaben, bitten, raten, empfehlen, erlauben), isimler (die Möglichkeit, die Absicht, die Zeit, die Gelegenheit) ve sıfatlı kalıplar (Es ist wichtig / leicht / verboten) zu-mastar alır.", "Ich habe beschlossen, umzuziehen.", "Ayrılabilen fiil: umzuziehen; modal fiilden sonra zu yok."],
    ["dass ↔ zu", "Ana cümle ile yan cümlenin öznesi aynıysa ya da yan cümlenin öznesi ana cümlede nesne olarak geçiyorsa zu-mastar kullanılabilir.", "Ich hoffe, dass ich bald komme. → Ich hoffe, bald zu kommen.", "zu-mastarın yazılmayan öznesi ana cümlenin öznesi ya da nesnesi olabilir: Ich hoffe, bald zu kommen (ich). Ich bitte dich, pünktlich zu kommen (du). Sie erlaubt mir, ihr Auto zu benutzen (ich). Yapan kişi ana cümlede hiç geçmiyorsa dass gerekir: Ich hoffe, dass du kommst."],
    ["Perfekt mastar", "Önce olmuş bir şeyi anlatırken: Partizip II + zu haben / zu sein.", "Ich freue mich, Sie kennengelernt zu haben.", "Er behauptet, krank gewesen zu sein."]
  ],
  tables: [["Kalıplar", ["Tür", "Örnek"], [["Fiil", "Er hat versprochen, pünktlich zu sein."], ["Fiil + nesne", "Ich bitte dich, leiser zu sprechen."], ["İsim", "Ich habe keine Zeit, das Buch zu lesen."], ["Sıfat", "Es ist verboten, hier zu rauchen."], ["Perfekt", "Ich bin froh, die Prüfung bestanden zu haben."]]]],
  ex: [
    ["Ich habe beschlossen, nach Hamburg umzuziehen.", "Hamburg'a taşınmaya karar verdim.", "beschließen + zu."],
    ["Der Arzt hat mir geraten, weniger zu arbeiten.", "Doktor bana daha az çalışmamı önerdi.", "raten + Dativ + zu."],
    ["Ich bitte Sie, das Formular auszufüllen.", "Formu doldurmanızı rica ediyorum.", "bitten + Akk. + zu."],
    ["Hast du Zeit, mir kurz zu helfen?", "Bana biraz yardım etmeye vaktin var mı?", "Zeit + zu."],
    ["Es ist verboten, hier zu parken.", "Buraya park etmek yasak.", "Es ist + sıfat + zu."],
    ["Ich habe die Möglichkeit, im Ausland zu studieren.", "Yurt dışında okuma imkânım var.", "Möglichkeit + zu."],
    ["Es ist nicht leicht, eine neue Sprache zu lernen.", "Yeni bir dil öğrenmek kolay değil.", "leicht + zu."],
    ["Ich freue mich, Sie kennengelernt zu haben.", "Sizinle tanışmış olmaktan memnunum.", "Perfekt mastar."],
    ["Er hat vergessen, die Rechnung zu bezahlen.", "Faturayı ödemeyi unuttu.", "vergessen + zu."],
    ["Sie hat mir erlaubt, ihr Auto zu benutzen.", "Arabasını kullanmama izin verdi.", "erlauben + Dativ + zu."]
  ],
  cmp: [
    ["dass / zu", [["Ich hoffe, dass ich die Prüfung bestehe.", "Sınavı geçmeyi umuyorum."], ["Ich hoffe, die Prüfung zu bestehen.", "Sınavı geçmeyi umuyorum."]], "Özne aynı: zu-mastar daha kısa ve doğal."],
    ["Farklı özne", [["Ich hoffe, dass du kommst.", "Gelmeni umuyorum."], ["Ich hoffe zu kommen.", "Gelmeyi umuyorum."]], "hoffen'de yapan kişi (du) ana cümlede geçmiyor: zu-mastar kullanılamaz, dass gerekir."]
  ],
  err: [
    ["Ich hoffe, du zu kommen.", "Ich hoffe, dass du kommst.", "Yapan kişi (du) ana cümlede yok: dass."],
    ["Ich habe beschlossen, zu umziehen.", "Ich habe beschlossen, umzuziehen.", "Ayrılabilen fiil: umzuziehen."],
    ["Es ist verboten, zu parken hier.", "Es ist verboten, hier zu parken.", "zu + mastar sonda."],
    ["Ich freue mich, Sie zu kennengelernt haben.", "Ich freue mich, Sie kennengelernt zu haben.", "Partizip + zu haben."]
  ],
  mem: [["rule", "Mastarı yapan kişi ana cümlede (özne ya da nesne olarak) var mı? Evet → zu olabilir; hayır → dass."], ["image", "zu-mastar bir kuyruk: öbeğin en sonuna takılır."]],
  q: [
    gap("Ich habe beschlossen, nach Hamburg ___. (umziehen)", "zu-mastar", ["umzuziehen"], "um-zu-ziehen."),
    gap("Der Arzt hat mir geraten, weniger zu ___.", "mastar", ["arbeiten"], "zu arbeiten."),
    gap("Ich freue mich, Sie kennengelernt zu ___.", "Perfekt mastar", ["haben"], "kennengelernt zu haben."),
    gap("Es ist verboten, hier ___ parken.", "zu?", ["zu"], "Es ist verboten + zu."),
    gap("Ich hoffe, ___ du bald kommst.", "bağlaç", ["dass"], "Farklı özne: dass."),
    mc("Doğru olan hangisi?", ["Ich hoffe, die Prüfung zu bestehen.", "Ich hoffe, dass die Prüfung zu bestehen.", "Ich hoffe, die Prüfung bestehen."], 0, "Aynı özne: zu-mastar."),
    mc("Hangisinde zu-mastar KULLANILAMAZ?", ["Ich will, dass du kommst.", "Ich verspreche, pünktlich zu sein.", "Ich versuche, ruhig zu bleiben."], 0, "Özneler farklı (ich / du): dass."),
    ord("Sıraya koy: Yurt dışında okuma imkânım var.", ["im", "Ausland", "zu", "studieren"], ["Ich habe die Möglichkeit, im Ausland zu studieren."], "Möglichkeit + zu.", "Ich habe die Möglichkeit, "),
    tr("zu-mastara çevir.", "Ich hoffe, dass ich bald eine Stelle finde.", ["Ich hoffe, bald eine Stelle zu finden."], "Aynı özne."),
    tr("zu-mastara çevir.", "Er behauptet, dass er krank gewesen ist.", ["Er behauptet, krank gewesen zu sein."], "Perfekt: gewesen zu sein."),
    fix("Ich habe beschlossen, zu umziehen.", ["Ich habe beschlossen, umzuziehen."], "umzuziehen."),
    fix("Ich hoffe, du zu kommen.", ["Ich hoffe, dass du kommst."], "dass."),
    tl("Yeni bir dil öğrenmek kolay değil.", ["Es ist nicht leicht, eine neue Sprache zu lernen.", "Es ist nicht einfach, eine neue Sprache zu lernen.", "Eine neue Sprache zu lernen ist nicht leicht.", "Eine neue Sprache zu lernen ist nicht einfach."], "Es ist + sıfat + zu.")
  ],
  prod: [
    ["writing", "Bir arkadaşına tavsiyeler ver: raten, empfehlen, Es ist wichtig … zu.", "Ich rate dir, jeden Tag ein bisschen Deutsch zu sprechen. Ich empfehle dir auch, deutsche Serien mit Untertiteln anzusehen. Es ist wichtig, keine Angst vor Fehlern zu haben.", "Her gün biraz Almanca konuşmanı öneririm. Altyazılı Almanca diziler izlemeni de tavsiye ederim. Hata yapmaktan korkmamak önemli.", ["zu-mastar sonda", "Ayrılabilen fiil", "Çeşitli kalıplar"]],
    ["speaking", "Yeni bir iş görüşmesinden sonra teşekkür et ve umudunu söyle (Perfekt mastar da kullan).", "Vielen Dank für das Gespräch. Ich freue mich, Ihr Team kennengelernt zu haben. Ich hoffe, bald von Ihnen zu hören.", "Görüşme için çok teşekkürler. Ekibinizle tanışmış olmaktan memnunum. Yakında sizden haber almayı umuyorum.", ["Perfekt mastar", "hoffen + zu", "Resmî ton"]]
  ],
  rev: [["recall", "Hamburg'a taşınmaya karar verdim.", "Ich habe beschlossen, nach Hamburg umzuziehen."], ["recognition", "Buraya park etmek yasak.", "Es ist verboten, hier zu parken."], ["production", "Sizinle tanışmış olmaktan memnunum.", "Ich freue mich, Sie kennengelernt zu haben."], ["contrast", "Gelmeyi umuyorum. / Gelmeni umuyorum.", "Ich hoffe zu kommen. / Ich hoffe, dass du kommst."]]
});

L({ id: "B1-14", cv: 3, related: ["B1-13", "A2-22", "B1-24"], src: "Finalsätze",
  sub: ["damit + fiil sonda", "farklı özne → damit", "aynı özne → um … zu (tercih)", "damit + können", "wozu? sorusu"],
  goals: ["damit ile amaç yan cümlesi kurar; fiili sona koyar.", "Özneler farklıysa damit, aynıysa tercihen um … zu kullanır.", "damit'i 'bu sayede / ki' anlamında doğru bağlamda kullanır."],
  rules: [
    ["Yapı", "damit bir yan cümle bağlacıdır: çekimli fiil sonda.", "Ich spreche langsam, damit du mich verstehst.", "Soru: Wozu? / Warum? (Ne için?)"],
    ["damit / um … zu", "İki cümlenin öznesi farklıysa damit kullanılır; um … zu'da eylemi ana cümlenin öznesi yapar. Özneler aynıysa ikisi de olur, um … zu daha doğaldır.", "Ich lerne, damit ich die Prüfung bestehe. = Ich lerne, um die Prüfung zu bestehen.", "damit cümlesinde modal fiil anlam gerekiyorsa kullanılabilir: Ich helfe dir, damit du nicht allein arbeiten musst. können çok sık görülür (damit ich … kann). wollen ise amaçla çakıştığı için çoğu zaman gereksiz durur."],
    ["damit (zarf) karışıklığı", "damit aynı zamanda 'onunla' anlamında zarf olabilir: Was machst du damit? Bağlaç damit'ten sonra fiil sondadır.", "Ich gebe dir Geld, damit du einkaufen kannst.", "Türkçe: '… -sın diye / -mesi için'."]
  ],
  tables: [["um … zu / damit", ["Durum", "Örnek"], [["Aynı özne", "Ich spare, um ein Auto zu kaufen."], ["Aynı özne (damit de olur)", "Ich spare, damit ich ein Auto kaufen kann."], ["Farklı özne", "Ich spare, damit meine Kinder studieren können."], ["Farklı özne (um … zu YANLIŞ)", "✗ Ich spare, um meine Kinder zu studieren."]]]],
  ex: [
    ["Ich spreche langsam, damit du mich verstehst.", "Beni anlaman için yavaş konuşuyorum.", "Farklı özne."],
    ["Wir sparen, damit unsere Kinder studieren können.", "Çocuklarımız okuyabilsin diye para biriktiriyoruz.", "damit + können."],
    ["Mach das Fenster zu, damit es nicht so kalt wird.", "Bu kadar soğumasın diye pencereyi kapat.", "es (hava)."],
    ["Ich schreibe es auf, damit ich es nicht vergesse.", "Unutmamak için not ediyorum.", "Aynı özne de olur."],
    ["Der Lehrer erklärt es noch einmal, damit alle es verstehen.", "Öğretmen herkes anlasın diye bir daha açıklıyor.", "alle verstehen."],
    ["Ich rufe dich an, damit du Bescheid weißt.", "Haberin olsun diye seni arıyorum.", "weißt sonda."],
    ["Sie bringt das Kind zur Oma, damit sie selbst in Ruhe arbeiten kann.", "Rahat çalışabilmek için çocuğu nineye götürüyor.", "kann sonda."],
    ["Wozu brauchst du das Geld? – Damit ich die Miete bezahlen kann.", "Parayı ne için istiyorsun? – Kirayı ödeyebilmek için.", "Wozu? cevabı."],
    ["Ich stelle den Wecker, damit ich nicht verschlafe.", "Uyuyakalmayayım diye alarmı kuruyorum.", "Aynı özne."],
    ["Wir haben einen Zaun gebaut, damit der Hund nicht wegläuft.", "Köpek kaçmasın diye bir çit yaptık.", "weglaufen birleşik."]
  ],
  cmp: [
    ["Aynı / farklı özne", [["Ich lerne viel, um die Prüfung zu bestehen.", "Sınavı geçmek için çok çalışıyorum."], ["Ich helfe ihm, damit er die Prüfung besteht.", "Sınavı geçsin diye ona yardım ediyorum."]], "Farklı öznede um … zu kullanılamaz."],
    ["damit / weil", [["Ich bleibe zu Hause, damit ich mich erhole.", "Dinlenmek için evde kalıyorum."], ["Ich bleibe zu Hause, weil ich müde bin.", "Yorgun olduğum için evde kalıyorum."]], "damit amaç (ileriye), weil neden (geriye)."]
  ],
  err: [
    ["Ich spare, um meine Kinder studieren zu können.", "Ich spare, damit meine Kinder studieren können.", "Farklı özne: damit."],
    ["Ich spreche langsam, damit du verstehst mich.", "Ich spreche langsam, damit du mich verstehst.", "Fiil sonda."],
    ["Ich lerne, damit ich muss die Prüfung bestehen.", "Ich lerne, damit ich die Prüfung bestehe.", "Asıl hata sıra: damit yan cümlesinde çekimli fiil sona gider (…, damit ich die Prüfung bestehen muss). Burada müssen anlamca da gereksiz: amaç sınavı geçmek."],
    ["Ich lerne, damit die Prüfung zu bestehen.", "Ich lerne, um die Prüfung zu bestehen.", "damit + zu olmaz."]
  ],
  mem: [["rule", "Başka biri için amaç → damit; kendin için → um … zu."], ["image", "damit bir köprü: senden başkasına uzanır."]],
  q: [
    gap("Ich spreche langsam, ___ du mich verstehst.", "amaç", ["damit"], "Farklı özne: damit.", { um: "Farklı özne: damit." }),
    gap("Wir sparen, damit unsere Kinder studieren ___.", "modal", ["können"], "können sonda."),
    gap("Ich rufe dich an, damit du Bescheid ___. (wissen)", "fiil", ["weißt"], "weißt sonda."),
    gap("Ich stelle den Wecker, damit ich nicht ___. (verschlafen)", "fiil", ["verschlafe"], "verschlafe."),
    mc("'Sınavı geçsin diye ona yardım ediyorum.' hangisi?", ["Ich helfe ihm, damit er die Prüfung besteht.", "Ich helfe ihm, um die Prüfung zu bestehen.", "Ich helfe ihm, damit er besteht die Prüfung."], 0, "Farklı özne: damit; fiil sonda.", { 1: "Bu, sınavı benim geçeceğimi söyler; özneler farklı.", 2: "Fiil sona." }),
    mc("Hangisi amaç bildirir?", ["Ich bleibe zu Hause, damit ich mich erhole.", "Ich bleibe zu Hause, weil ich müde bin.", "Ich bleibe zu Hause, obwohl ich gesund bin."], 0, "damit: amaç."),
    ord("Sıraya koy: Köpek kaçmasın diye bir çit yaptık.", ["damit", "der", "Hund", "nicht", "wegläuft"], ["Wir haben einen Zaun gebaut, damit der Hund nicht wegläuft."], "wegläuft sonda.", "Wir haben einen Zaun gebaut, "),
    tr("damit ile birleştir.", "Ich erkläre es noch einmal. Alle sollen es verstehen.", ["Ich erkläre es noch einmal, damit alle es verstehen.", "Ich erkläre es noch einmal, damit es alle verstehen."], "sollen düşer."),
    tr("um … zu ile yaz (aynı özne).", "Ich schreibe es auf, damit ich es nicht vergesse.", ["Ich schreibe es auf, um es nicht zu vergessen."], "um … zu."),
    fix("Ich spare, um meine Kinder studieren zu können.", ["Ich spare, damit meine Kinder studieren können."], "damit."),
    fix("Ich spreche langsam, damit du verstehst mich.", ["Ich spreche langsam, damit du mich verstehst."], "Fiil sonda."),
    tl("Bu kadar soğumasın diye pencereyi kapat.", ["Mach das Fenster zu, damit es nicht so kalt wird.", "Schließ das Fenster, damit es nicht so kalt wird."], "damit."),
    tl("Haberin olsun diye seni arıyorum.", ["Ich rufe dich an, damit du Bescheid weißt.", "Ich rufe dich an, damit du es weißt."], "damit + weißt.")
  ],
  prod: [
    ["writing", "Ev kurallarını açıkla: her kuralın amacını damit ile yaz.", "Bitte macht abends die Musik leise, damit die Nachbarn schlafen können. Wir trennen den Müll, damit er recycelt werden kann. Und schließt immer die Haustür ab, damit niemand Fremdes ins Haus kommt.", "Komşular uyuyabilsin diye akşamları müziği kısın lütfen. Geri dönüştürülebilsin diye çöpü ayırıyoruz. Yabancı biri eve girmesin diye bina kapısını hep kilitleyin.", ["damit + fiil sonda", "Farklı özne", "Kurallar açık"]],
    ["speaking", "Çocukların için ne yaptığını ve neden yaptığını anlat.", "Ich lese meinen Kindern jeden Abend vor, damit sie gut Deutsch lernen. Am Wochenende sprechen wir Türkisch, damit sie auch ihre Muttersprache nicht vergessen.", "Almancayı iyi öğrensinler diye çocuklarıma her akşam kitap okuyorum. Ana dillerini de unutmasınlar diye hafta sonu Türkçe konuşuyoruz.", ["damit", "Farklı özne", "Doğal anlatım"]]
  ],
  rev: [["recall", "Beni anlaman için yavaş konuşuyorum.", "Ich spreche langsam, damit du mich verstehst."], ["recognition", "Çocuklarımız okuyabilsin diye para biriktiriyoruz.", "Wir sparen, damit unsere Kinder studieren können."], ["production", "Haberin olsun diye seni arıyorum.", "Ich rufe dich an, damit du Bescheid weißt."], ["contrast", "Sınavı geçmek için … / Sınavı geçsin diye …", "Ich lerne, um die Prüfung zu bestehen. / Ich helfe ihm, damit er die Prüfung besteht."]]
});

L({ id: "B1-15", cv: 5, related: ["B1-12", "B1-13", "B1-25"], src: "Infinitivkonstruktionen mit ohne und statt",
  sub: ["ohne … zu: -meden, -madan", "statt / anstatt … zu: -mek yerine", "ohne dass / statt dass (farklı özne)", "zu-mastar sonda"],
  goals: ["ohne … zu ile 'bir şeyi yapmadan' anlamını kurar.", "statt … zu ile 'bir şeyi yapmak yerine' anlamını kurar.", "Özneler farklıysa ohne dass / statt dass kullanır."],
  rules: [
    ["ohne … zu", "Beklenen bir eylemin olmadığını gösterir: -meden / -madan.", "Er ging, ohne sich zu verabschieden.", "ohne + zu-mastar sonda."],
    ["statt … zu", "Bir eylem yerine başka bir eylem: -mek yerine. anstatt da aynı anlamdadır.", "Statt zu lernen, sieht er fern.", "Statt + isim (Genitiv) de olur: statt eines Autos (B1-05)."],
    ["Farklı özne", "Yapan kişi açıkça farklıysa ohne dass / statt dass + fiil sonda.", "Er hat das Auto genommen, ohne dass ich es wusste.", "Aynı öznede de ohne dass mümkün ama zu daha doğal."]
  ],
  tables: [["Üç zu-yapısı", ["Bağlaç", "Anlam", "Örnek"], [["um … zu", "-mek için", "Ich lerne, um die Prüfung zu bestehen."], ["ohne … zu", "-meden", "Er ging, ohne zu bezahlen."], ["statt … zu", "-mek yerine", "Statt zu arbeiten, schläft er."]]]],
  ex: [
    ["Er ging, ohne sich zu verabschieden.", "Vedalaşmadan gitti.", "ohne … zu."],
    ["Sie hat das Formular unterschrieben, ohne es zu lesen.", "Formu okumadan imzaladı.", "ohne es zu lesen."],
    ["Statt zu lernen, sieht er fern.", "Ders çalışmak yerine televizyon izliyor.", "Statt … zu başta."],
    ["Wir haben ein Taxi genommen, statt zu Fuß zu gehen.", "Yürümek yerine taksiye bindik.", "statt … zu."],
    ["Er hat das Auto genommen, ohne dass ich es wusste.", "Benim haberim olmadan arabayı aldı.", "Farklı özne: ohne dass."],
    ["Ohne zu zögern, half sie dem Mann.", "Hiç tereddüt etmeden adama yardım etti.", "Başta ohne … zu."],
    ["Anstatt anzurufen, schrieb er eine Nachricht.", "Aramak yerine mesaj yazdı.", "anstatt … anzurufen."],
    ["Man kann nicht Deutsch lernen, ohne Fehler zu machen.", "Hata yapmadan Almanca öğrenilmez.", "ohne Fehler zu machen."],
    ["Statt dass er mir hilft, muss ich alles allein machen.", "O bana yardım edeceği yerde her şeyi tek başıma yapmak zorundayım.", "statt dass (farklı özne)."],
    ["Sie verließ das Haus, ohne die Tür abzuschließen.", "Kapıyı kilitlemeden evden çıktı.", "abzuschließen."]
  ],
  cmp: [
    ["ohne zu / ohne dass", [["Er ging, ohne zu bezahlen.", "Ödemeden gitti."], ["Er ging, ohne dass wir es merkten.", "Biz fark etmeden gitti."]], "Özne aynı: ohne zu; farklı: ohne dass."],
    ["um zu / statt zu", [["Ich fahre Rad, um fit zu bleiben.", "Formda kalmak için bisiklete biniyorum."], ["Ich fahre Rad, statt das Auto zu nehmen.", "Arabayla gitmek yerine bisiklete biniyorum."]], "Amaç / yerine koyma."]
  ],
  err: [
    ["Er ging, ohne zu sich verabschieden.", "Er ging, ohne sich zu verabschieden.", "zu mastardan hemen önce."],
    ["Statt lernen, sieht er fern.", "Statt zu lernen, sieht er fern.", "zu eksik."],
    ["Er nahm das Auto, ohne ich es wusste.", "Er nahm das Auto, ohne dass ich es wusste.", "Farklı özne: ohne dass."],
    ["Sie ging, ohne die Tür zu abschließen.", "Sie ging, ohne die Tür abzuschließen.", "Ayrılabilen: abzuschließen."]
  ],
  mem: [["rule", "um / ohne / statt: üç kardeş, hepsi sonda zu ister."], ["image", "ohne zu = boş el: o şeyi yapmadan."]],
  q: [
    gap("Er ging, ___ sich zu verabschieden.", "-meden", ["ohne"], "ohne … zu.", { statt: "-meden: ohne." }),
    gap("___ zu lernen, sieht er fern.", "-mek yerine", ["Statt", "Anstatt"], "Statt … zu."),
    gap("Sie hat unterschrieben, ohne es zu ___.", "mastar", ["lesen"], "zu lesen."),
    gap("Er hat das Auto genommen, ohne ___ ich es wusste.", "bağlaç", ["dass"], "Farklı özne: ohne dass."),
    gap("Sie verließ das Haus, ohne die Tür ___. (abschließen)", "zu-mastar", ["abzuschließen"], "ab-zu-schließen."),
    mc("'Yürümek yerine taksiye bindik.' hangisi?", ["Wir haben ein Taxi genommen, statt zu Fuß zu gehen.", "Wir haben ein Taxi genommen, ohne zu Fuß zu gehen.", "Wir haben ein Taxi genommen, um zu Fuß zu gehen."], 0, "statt … zu.", { 1: "ohne '-meden' demek.", 2: "um 'için' demek." }),
    mc("Doğru olan hangisi?", ["Er ging, ohne zu bezahlen.", "Er ging, ohne bezahlen.", "Er ging, ohne zu bezahlt."], 0, "ohne + zu + mastar."),
    ord("Sıraya koy: Hata yapmadan Almanca öğrenilmez.", ["ohne", "Fehler", "zu", "machen"], ["Man kann nicht Deutsch lernen, ohne Fehler zu machen."], "ohne … zu machen.", "Man kann nicht Deutsch lernen, "),
    tr("statt … zu ile yaz.", "Er ruft nicht an. Er schreibt eine Nachricht.", ["Statt anzurufen, schreibt er eine Nachricht.", "Anstatt anzurufen, schreibt er eine Nachricht.", "Er schreibt eine Nachricht, statt anzurufen.", "Er schreibt eine Nachricht, anstatt anzurufen."], "statt anzurufen."),
    tr("ohne … zu ile yaz.", "Sie hilft dem Mann. Sie zögert nicht.", ["Sie hilft dem Mann, ohne zu zögern.", "Ohne zu zögern, hilft sie dem Mann."], "ohne zu zögern."),
    fix("Statt lernen, sieht er fern.", ["Statt zu lernen, sieht er fern."], "zu."),
    fix("Er nahm das Auto, ohne ich es wusste.", ["Er nahm das Auto, ohne dass ich es wusste."], "ohne dass."),
    tl("Vedalaşmadan gitti.", ["Er ging, ohne sich zu verabschieden.", "Sie ging, ohne sich zu verabschieden.", "Er ist gegangen, ohne sich zu verabschieden.", "Sie ist gegangen, ohne sich zu verabschieden."], "ohne sich zu verabschieden.")
  ],
  prod: [
    ["writing", "Bir ev arkadaşından şikâyet et: ohne … zu ve statt … zu ile.", "Mein Mitbewohner isst mein Essen, ohne zu fragen. Statt das Geschirr zu spülen, lässt er es tagelang stehen. Gestern hat er bis spät in die Nacht Musik gehört, ohne an mich zu denken.", "Ev arkadaşım sormadan yemeğimi yiyor. Bulaşığı yıkamak yerine günlerce bekletiyor. Dün beni düşünmeden gece geç saate kadar müzik dinledi.", ["ohne / statt + zu", "Ayrılabilen fiiller", "Doğal şikâyet"]],
    ["speaking", "Tasarruf için ne yaptığını anlat: statt … zu.", "Statt jeden Tag mit dem Auto zu fahren, nehme ich das Fahrrad. Und statt im Restaurant zu essen, koche ich zu Hause. So spare ich viel Geld, ohne auf etwas Wichtiges zu verzichten.", "Her gün arabayla gitmek yerine bisiklete biniyorum. Lokantada yemek yerine evde yemek yapıyorum. Böylece önemli bir şeyden vazgeçmeden çok para biriktiriyorum.", ["statt … zu", "ohne … zu", "Akıcı anlatım"]]
  ],
  rev: [["recall", "Vedalaşmadan gitti.", "Er ging, ohne sich zu verabschieden."], ["recognition", "Ders çalışmak yerine televizyon izliyor.", "Statt zu lernen, sieht er fern."], ["production", "Formu okumadan imzaladı.", "Sie hat das Formular unterschrieben, ohne es zu lesen."], ["contrast", "Ödemeden gitti. / Biz fark etmeden gitti.", "Er ging, ohne zu bezahlen. / Er ging, ohne dass wir es merkten."]]
});
