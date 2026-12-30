// A1-13 … A1-19
L({ id: "A1-13", cv: 3, related: ["A1-01", "A1-12", "A1-23"], src: "Personalpronomen: Akkusativ",
  sub: ["mich, dich, ihn, sie, es, uns, euch, sie/Sie", "ihn ↔ den", "Akkusativ fiilleri ve edatları", "zamir konumu"],
  goals: ["Akkusativ zamirlerini tanır ve kullanır.", "Eril isim yerine ihn kullanır (den Mann → ihn).", "Akkusativ isteyen fiil ve edatlardan sonra zamiri doğru seçer (für dich, ohne mich)."],
  rules: [
    ["Biçimler", "ich → mich, du → dich, er → ihn, sie → sie, es → es, wir → uns, ihr → euch, sie/Sie → sie/Sie.", "mich · dich · ihn · sie · es · uns · euch · sie/Sie", "Yalnız er değişiminde artikel izine dikkat: den → ihn (ikisinde de -n)."],
    ["Kullanım", "Doğrudan nesne zamiri Akkusativ'dedir: Ich sehe ihn. Akkusativ edatlarından (für, ohne, gegen, durch, um) sonra da: für dich.", "Verb + Akkusativpronomen · für / ohne + Akk.", null],
    ["Şeyler için", "Şeyler için de artikele göre: den Tisch → ihn, die Lampe → sie, das Buch → es.", "Ich kaufe den Tisch. → Ich kaufe ihn.", "Zamir genellikle fiile yakın durur: Ich sehe ihn heute."]
  ],
  tables: [["Nominativ / Akkusativ", ["Nominativ", "Akkusativ", "Türkçe"], [["ich", "mich", "beni"], ["du", "dich", "seni"], ["er", "ihn", "onu (eril)"], ["sie", "sie", "onu (dişil)"], ["es", "es", "onu (nötr)"], ["wir", "uns", "bizi"], ["ihr", "euch", "sizi"], ["sie / Sie", "sie / Sie", "onları / sizi"]]]],
  ex: [
    ["Ich sehe ihn.", "Onu görüyorum.", "er → ihn."],
    ["Liebst du mich?", "Beni seviyor musun?", "ich → mich."],
    ["Ich rufe dich morgen an.", "Yarın seni ararım.", "du → dich."],
    ["Wir besuchen euch am Sonntag.", "Pazar sizi ziyaret ediyoruz.", "ihr → euch."],
    ["Der Kaffee ist kalt. Ich trinke ihn nicht.", "Kahve soğuk. Onu içmiyorum.", "den Kaffee → ihn."],
    ["Die Jacke ist schön. Ich kaufe sie.", "Ceket güzel. Onu alıyorum.", "die Jacke → sie."],
    ["Das Buch ist gut. Kennst du es?", "Kitap iyi. Onu biliyor musun?", "das Buch → es."],
    ["Das Geschenk ist für dich.", "Hediye senin için.", "für + Akk."],
    ["Ohne uns geht es nicht.", "Bizsiz olmaz.", "ohne + Akk."],
    ["Kann ich Sie etwas fragen?", "Size bir şey sorabilir miyim?", "fragen + Akk.: Sie."]
  ],
  cmp: [
    ["er / ihn", [["Er sieht mich.", "O beni görüyor."], ["Ich sehe ihn.", "Ben onu görüyorum."]], "Özne er, nesne ihn."],
    ["İsim / zamir", [["Ich kenne den Lehrer.", "Öğretmeni tanıyorum."], ["Ich kenne ihn.", "Onu tanıyorum."]], "den Lehrer → ihn: iki biçimde de -n."]
  ],
  err: [
    ["Ich sehe er.", "Ich sehe ihn.", "Nesne: ihn."],
    ["Das ist für du.", "Das ist für dich.", "für + Akkusativ: dich."],
    ["Der Tisch ist schön. Ich kaufe es.", "Der Tisch ist schön. Ich kaufe ihn.", "der Tisch → ihn."],
    ["Wir besuchen ihr.", "Wir besuchen euch.", "ihr'in Akkusativ'i euch."]
  ],
  mem: [["rule", "den ↔ ihn: eril tekil Akkusativ artikeli den ve zamiri ihn ikisi de -n ile biter. (Bu yalnız bu biçimler için bir ipucudur; özel isim -n almaz: Ich sehe Peter.)"], ["sound", "mich – dich: 'mih–dih' kafiyesi; uns – euch: 'biz–siz'."]],
  q: [
    gap("Ich sehe ___. (er)", "Akkusativ", ["ihn"], "er → ihn.", { er: "Nesne Akkusativ'de: ihn." }),
    gap("Das Geschenk ist für ___. (du)", "für + Akk.", ["dich"], "für + dich.", { du: "für Akkusativ ister: dich.", dir: "dir Dativ'dir; für + dich." }),
    gap("Wir besuchen ___ am Sonntag. (ihr)", "Akkusativ", ["euch"], "ihr → euch."),
    gap("Die Jacke ist schön. Ich kaufe ___.", "die Jacke", ["sie"], "die → sie."),
    gap("Der Kaffee ist kalt. Ich trinke ___ nicht.", "der Kaffee", ["ihn"], "den Kaffee → ihn.", { es: "Kaffee eril: ihn." }),
    mc("'Beni seviyor musun?' hangisi?", ["Liebst du mich?", "Liebst du ich?", "Liebst du mir?"], 0, "ich → mich.", { 1: "Nesne Akkusativ: mich.", 2: "mir Dativ'dir." }),
    mc("Doğru olan hangisi?", ["Ohne uns geht es nicht.", "Ohne wir geht es nicht.", "Ohne unser geht es nicht."], 0, "ohne + Akk.: uns."),
    ord("Sıraya koy: Yarın seni ararım.", ["ich", "rufe", "dich", "morgen", "an"], ["Ich rufe dich morgen an.", "Morgen rufe ich dich an."], "Zamir fiile yakın; ön ek sonda."),
    fix("Der Tisch ist schön. Ich kaufe es.", ["Der Tisch ist schön. Ich kaufe ihn."], "der Tisch → ihn."),
    fix("Ich sehe er jeden Tag.", ["Ich sehe ihn jeden Tag."], "Nesne: ihn."),
    tr("İsmi zamirle değiştir.", "Ich kenne den Lehrer.", ["Ich kenne ihn."], "den Lehrer → ihn."),
    tr("İsmi zamirle değiştir.", "Ich lese das Buch.", ["Ich lese es."], "das Buch → es."),
    tl("Size bir şey sorabilir miyim?", ["Kann ich Sie etwas fragen?", "Darf ich Sie etwas fragen?", "Könnte ich Sie etwas fragen?", "Kann ich euch etwas fragen?", "Darf ich euch etwas fragen?"], "fragen + Akk.: Sie.")
  ],
  prod: [
    ["writing", "Bir arkadaşına mesaj yaz: onu davet et, birini getirmesini iste, onu bekleyeceğini söyle (dich, ihn/sie, euch).", "Hallo Tom, ich lade dich am Samstag zum Essen ein. Bring bitte auch Anna mit, ich kenne sie noch nicht. Ich warte um sieben auf euch.", "Merhaba Tom, seni cumartesi yemeğe davet ediyorum. Lütfen Anna'yı da getir, onu henüz tanımıyorum. Saat yedide sizi bekliyorum.", ["dich / sie / euch doğru", "Akkusativ edatları", "Mesaj düzeni"]],
    ["speaking", "Mağazada: iki ürünü görüp karar ver; isim yerine zamir kullan (Den Pullover? Ich nehme ihn.).", "Der Pullover ist schön. Ich nehme ihn. Die Schuhe sind zu teuer. Ich kaufe sie nicht.", "Kazak güzel. Onu alıyorum. Ayakkabılar çok pahalı. Onları almıyorum.", ["ihn / sie / es seçimi", "Olumsuzda nicht", "Akıcı söyleyiş"]]
  ],
  rev: [["recall", "Onu görüyorum. (erkek)", "Ich sehe ihn."], ["recognition", "Hediye senin için.", "Das Geschenk ist für dich."], ["production", "Pazar sizi ziyaret ediyoruz.", "Wir besuchen euch am Sonntag."], ["contrast", "O beni görüyor. / Ben onu görüyorum.", "Er sieht mich. / Ich sehe ihn."]]
});

L({ id: "A1-14", cv: 3, related: ["A1-12", "A1-15"], src: "Possessivartikel",
  sub: ["mein, dein, sein, ihr, unser, euer, ihr/Ihr", "Nominativ ekleri", "Akkusativ: meinen", "sein / ihr ayrımı"],
  goals: ["İyelik artikelini sahibine göre seçer (sein / ihr).", "Eki ismin cinsiyetine ve hâline göre ekler (meine Mutter, meinen Bruder).", "euer'in ekli biçimini (eure) ve resmî Ihr'i doğru yazar."],
  rules: [
    ["Kök: sahip", "Kök sahibi gösterir: ich → mein, du → dein, er/es → sein, sie → ihr, wir → unser, ihr → euer, sie → ihr, Sie → Ihr.", "er → sein · sie → ihr", "Türkçede 'onun' tek; Almancada kökü sahibin zamiri belirler: er/es → sein, sie (o, tekil) → ihr, sie (onlar) → ihr, Sie → Ihr. Bu dilbilgisel cinsiyettir: der Hund → sein Futter, das Kind → sein Spielzeug, die Katze → ihr Futter. Eki sahip olunan isim belirler."],
    ["Ek: isim", "Ek, sahip olunan isme göre ein/eine gibi değişir: mein Vater, meine Mutter, mein Kind, meine Kinder. Akkusativ'de yalnız eril: meinen Vater.", "mein- + ein-Ekleri", "euer ek alınca içteki e genellikle düşer: eure Kinder, euren Sohn. euere gibi biçimler de doğrudur."],
    ["Resmî Ihr", "Resmî hitapta Ihr büyük harfle yazılır: Ist das Ihr Koffer?", "Ihr · Ihre · Ihren", null]
  ],
  tables: [["Ekler (mein)", ["", "Eril", "Dişil", "Nötr", "Çoğul"], [["Nominativ", "mein", "meine", "mein", "meine"], ["Akkusativ", "meinen", "meine", "mein", "meine"]], "Bütün iyelik artikelleri aynı ekleri alır: dein-, sein-, ihr-, unser-, eur-, Ihr-."], ["Sahip → kök", ["Sahip", "Kök", "Örnek"], [["ich", "mein", "mein Bruder"], ["du", "dein", "deine Schwester"], ["er / es", "sein", "sein Auto"], ["sie (o)", "ihr", "ihr Mann"], ["wir", "unser", "unsere Wohnung"], ["ihr", "euer", "eure Kinder"], ["sie (onlar)", "ihr", "ihr Haus"], ["Sie", "Ihr", "Ihr Name"]]]],
  ex: [
    ["Das ist mein Bruder.", "Bu benim erkek kardeşim.", "mein + eril Nom."],
    ["Meine Mutter wohnt in Izmir.", "Annem İzmir'de oturuyor.", "meine + dişil."],
    ["Ich suche meinen Schlüssel.", "Anahtarımı arıyorum.", "Akkusativ eril: meinen."],
    ["Wo ist dein Handy?", "Telefonun nerede?", "dein + nötr."],
    ["Ali und seine Frau kommen.", "Ali ve karısı geliyor.", "Sahip erkek: sein."],
    ["Maria und ihr Mann kommen.", "Maria ve kocası geliyor.", "Sahip kadın: ihr."],
    ["Unsere Wohnung ist klein.", "Dairemiz küçük.", "unser + -e."],
    ["Sind das eure Kinder?", "Bunlar sizin çocuklarınız mı?", "euer → eure."],
    ["Wie ist Ihr Name?", "Adınız nedir?", "Resmî Ihr."],
    ["Die Kinder besuchen ihre Großeltern.", "Çocuklar büyükanne ve büyükbabalarını ziyaret ediyor.", "Sahip çoğul: ihr; ek çoğul: ihre."]
  ],
  cmp: [
    ["sein / ihr", [["Er besucht seine Mutter.", "Annesini ziyaret ediyor. (erkeğin)"], ["Sie besucht ihre Mutter.", "Annesini ziyaret ediyor. (kadının)"]], "Kök sahibe göre (er → sein, sie → ihr); ek isme göre (Mutter → -e)."],
    ["Nominativ / Akkusativ", [["Mein Bruder ist hier.", "Kardeşim burada."], ["Ich besuche meinen Bruder.", "Kardeşimi ziyaret ediyorum."]], "Eril nesne -en alır."]
  ],
  err: [
    ["Ali und ihre Frau", "Ali und seine Frau", "Sahip Ali (erkek): sein."],
    ["Ich suche mein Schlüssel.", "Ich suche meinen Schlüssel.", "Eril Akkusativ: meinen."],
    ["euer Kinder", "eure Kinder", "Çoğulda iyelik belirleyicisi -e eki alır: eure Kinder (euere Kinder de doğrudur)."],
    ["Wie ist ihr Name? (resmî)", "Wie ist Ihr Name?", "Resmî hitap: Ihr büyük harf."]
  ],
  mem: [["rule", "Önce sahibi sor (kimin? → sein/ihr), sonra ismin artikeline bak (der/die/das → ek)."], ["image", "mein = ein'in önüne m konmuş hali: ein → mein, eine → meine, einen → meinen."]],
  q: [
    gap("Das ist ___ Bruder. (ich)", "eril, Nom.", ["mein"], "mein + eril Nom."),
    gap("Ich suche ___ Schlüssel. (ich)", "eril, Akk.", ["meinen"], "Akkusativ eril: meinen.", { mein: "Schlüssel eril nesne: meinen." }),
    gap("Ali besucht ___ Mutter.", "sahip: Ali", ["seine"], "Sahip erkek: sein; Mutter dişil: -e.", { ihre: "Sahip Ali (erkek): seine." }),
    gap("Maria und ___ Mann kommen.", "sahip: Maria", ["ihr"], "Sahip kadın: ihr; Mann eril Nom.: ek yok.", { sein: "Sahip Maria (kadın): ihr." }),
    gap("Sind das ___ Kinder? (ihr)", "euer + çoğul", ["eure", "euere"], "euer → eure; euere de doğrudur.", { euer: "Çoğulda -e eki gerekir: eure." }),
    mc("Resmî: 'Adınız nedir?'", ["Wie ist Ihr Name?", "Wie ist ihr Name?", "Wie ist dein Name?"], 0, "Resmî Ihr.", { 1: "Küçük harfle ihr 'onun / onların' demektir.", 2: "dein samimidir." }),
    mc("___ ist klein. (die Wohnung, wir) Doğru iyelik ve ismi seç.", ["Unsere Wohnung", "Unser Wohnung", "Unseren Wohnung"], 0, "Dişil: unsere."),
    ord("Sıraya koy: Telefonun nerede?", ["wo", "ist", "dein", "Handy"], ["Wo ist dein Handy?"], "dein + nötr."),
    fix("Ali und ihre Frau kommen heute.", ["Ali und seine Frau kommen heute."], "Sahip erkek: seine."),
    fix("Ich rufe mein Vater an.", ["Ich rufe meinen Vater an."], "Akkusativ eril: meinen."),
    tr("'sie' (Maria) için yeniden yaz.", "Er besucht seinen Bruder.", ["Sie besucht ihren Bruder."], "Sahip kadın: ihr; eril Akk.: ihren."),
    tl("Dairemiz küçük.", ["Unsere Wohnung ist klein."], "unser + -e."),
    tl("Annem İzmir'de oturuyor.", ["Meine Mutter wohnt in Izmir.", "Meine Mutter lebt in Izmir."], "meine + dişil.")
  ],
  prod: [
    ["writing", "Aileni tanıt: en az beş kişi; mein-, sein-, ihr- kullan (Mein Bruder … Seine Frau …).", "Mein Bruder heißt Kemal. Seine Frau ist Lehrerin. Meine Schwester wohnt in Ankara. Ihr Mann arbeitet bei der Bahn. Unsere Eltern leben in Izmir.", "Kardeşimin adı Kemal. Karısı öğretmen. Kız kardeşim Ankara'da oturuyor. Kocası demiryolunda çalışıyor. Annemle babam İzmir'de yaşıyor.", ["sein / ihr sahibe göre", "Ekler isme göre", "En az beş cümle"]],
    ["speaking", "Kayıp eşya bürosunda: neyini aradığını söyle (Akkusativ) ve tarif et.", "Ich suche meinen Rucksack. Er ist blau. Meine Papiere und mein Handy sind darin.", "Sırt çantamı arıyorum. Mavi. Belgelerim ve telefonum içinde.", ["meinen (Akk.)", "mein / meine (Nom.)", "Anlaşılır tarif"]]
  ],
  rev: [["recall", "Anahtarımı arıyorum.", "Ich suche meinen Schlüssel."], ["recognition", "Maria ve kocası geliyor.", "Maria und ihr Mann kommen."], ["production", "Bunlar sizin çocuklarınız mı? (ihr)", "Sind das eure Kinder?"], ["contrast", "Annesini ziyaret ediyor (erkek / kadın).", "Er besucht seine Mutter. / Sie besucht ihre Mutter."]]
});

L({ id: "A1-15", cv: 4, related: ["A1-09", "A1-16"], src: "Negation: kein",
  sub: ["kein = nicht + ein", "kein-ekleri", "artikelsiz isimler", "keinen / keine / kein"],
  goals: ["Belirsiz ya da artikelsiz bir ismi kein ile olumsuz yapar.", "kein'i Nominativ ve Akkusativ'de doğru ekle kullanır.", "kein ile nicht'in hangi durumda kullanıldığını ayırt eder."],
  rules: [
    ["Ne zaman kein?", "ein/eine'li ya da artikelsiz bir isim olumsuz yapılırken kein kullanılır.", "ein Auto → kein Auto · Zeit → keine Zeit", "Belirli artikelli (der/die/das) ya da iyelikli isimler nicht ile olumsuz yapılır."],
    ["Ekler", "kein, ein gibi ek alır; çoğulda da kullanılır: kein Tisch, keine Lampe, kein Buch, keine Bücher. Akkusativ eril: keinen.", "Ich habe keinen Bruder.", null],
    ["Kalıplar", "Sık kalıplar: keine Zeit, keine Ahnung, kein Problem, keine Lust, kein Geld.", "Ich habe keine Lust.", "Türkçedeki 'yok' çoğu zaman kein'dir: Vaktim yok → Ich habe keine Zeit."]
  ],
  tables: [["kein", ["", "Eril", "Dişil", "Nötr", "Çoğul"], [["Nominativ", "kein", "keine", "kein", "keine"], ["Akkusativ", "keinen", "keine", "kein", "keine"]]]],
  ex: [
    ["Ich habe kein Auto.", "Arabam yok.", "ein Auto → kein Auto."],
    ["Wir haben keine Zeit.", "Vaktimiz yok.", "Artikelsiz Zeit → keine."],
    ["Er hat keinen Bruder.", "Erkek kardeşi yok.", "Akkusativ eril: keinen."],
    ["Das ist kein Problem.", "Sorun değil.", "Nominativ: kein."],
    ["Hier gibt es keine Parkplätze.", "Burada park yeri yok.", "Çoğul: keine."],
    ["Ich habe keine Ahnung.", "Hiç bilmiyorum.", "Kalıp."],
    ["Sie trinkt keinen Kaffee.", "Kahve içmiyor.", "Kaffee eril Akk.: keinen."],
    ["Heute habe ich keine Lust.", "Bugün canım istemiyor.", "Kalıp: keine Lust."],
    ["Das ist keine Apotheke, das ist eine Bäckerei.", "Bu eczane değil, fırın.", "Nominativ dişil: keine."],
    ["Wir haben keine Kinder.", "Çocuğumuz yok.", "Çoğul Akk.: keine."]
  ],
  cmp: [
    ["kein / nicht", [["Ich habe kein Auto.", "Arabam yok."], ["Das Auto ist nicht neu.", "Araba yeni değil."]], "Belirsiz ya da artikelsiz isim olumsuzsa kein; sıfat, fiil ya da belirli / iyelikli isim olumsuzsa nicht."],
    ["ein / kein", [["Ich habe einen Hund.", "Bir köpeğim var."], ["Ich habe keinen Hund.", "Köpeğim yok."]], "einen → keinen: aynı ek."]
  ],
  err: [
    ["Ich habe nicht Zeit.", "Ich habe keine Zeit.", "Artikelsiz isim: kein."],
    ["Er hat kein Bruder.", "Er hat keinen Bruder.", "Eril Akkusativ: keinen."],
    ["Ich habe nicht ein Auto.", "Ich habe kein Auto.", "Nötr olumsuzlukta nicht ein yerine kein kullanılır. (Sayıya vurgu yapılırken nicht ein mümkündür: Ich habe nicht ein Auto, sondern zwei.)", "context"],
    ["Das ist nicht Problem.", "Das ist kein Problem.", "İsim olumsuz: kein."]
  ],
  mem: [["rule", "kein = k + ein: ein ne ek alıyorsa kein de aynısını alır."], ["image", "Türkçedeki 'yok' çoğu zaman kein ile karşılanır: Param yok → Ich habe kein Geld. Ama belirli kişi ya da şey için nicht: Peter ist nicht da. (Peter yok / burada değil.)"]],
  q: [
    gap("Ich habe ___ Auto.", "das Auto", ["kein"], "Nötr Akk.: kein."),
    gap("Er hat ___ Bruder.", "der Bruder, Akk.", ["keinen"], "Eril Akk.: keinen.", { kein: "Bruder eril nesne: keinen." }),
    gap("Wir haben ___ Zeit.", "die Zeit", ["keine"], "Dişil: keine.", { nicht: "Artikelsiz isim kein ile olumsuz olur: keine Zeit." }),
    gap("Das ist ___ Problem.", "das Problem, Nom.", ["kein"], "Nominativ nötr: kein."),
    gap("Hier gibt es ___ Parkplätze.", "çoğul", ["keine"], "Çoğul: keine."),
    mc("'Vaktim yok.' hangisi?", ["Ich habe keine Zeit.", "Ich habe nicht Zeit.", "Ich habe kein Zeit."], 0, "keine Zeit.", { 1: "İsim olumsuzluğu kein ile yapılır.", 2: "Zeit dişil: keine." }),
    mc("Hangisinde kein DEĞİL nicht gerekir?", ["Das Auto ist ___ neu.", "Ich habe ___ Auto.", "Das ist ___ Auto."], 0, "Sıfat olumsuz: nicht neu."),
    ord("Sıraya koy: Kahve içmiyor.", ["sie", "trinkt", "keinen", "Kaffee"], ["Sie trinkt keinen Kaffee."], "Eril Akk.: keinen."),
    fix("Ich habe nicht ein Auto.", ["Ich habe kein Auto."], "nicht ein → kein."),
    fix("Er hat kein Bruder.", ["Er hat keinen Bruder."], "keinen."),
    tr("Olumsuz yap.", "Ich habe einen Hund.", ["Ich habe keinen Hund."], "einen → keinen."),
    tr("Olumsuz yap.", "Wir haben Kinder.", ["Wir haben keine Kinder."], "Çoğul: keine."),
    tl("Bugün canım istemiyor.", ["Heute habe ich keine Lust.", "Ich habe heute keine Lust."], "keine Lust.")
  ],
  prod: [
    ["writing", "Evini bir arkadaşına anlat: evde olmayan dört şeyi kein ile yaz.", "Meine Wohnung ist klein. Ich habe keinen Balkon und keinen Garten. Es gibt keine Spülmaschine, und ich habe auch kein Auto.", "Dairem küçük. Balkonum da bahçem de yok. Bulaşık makinesi yok, arabam da yok.", ["kein-ekleri doğru", "Dört olumsuz", "Akkusativ eril keinen"]],
    ["speaking", "Bir davete nazikçe hayır de: neden olmadığını kein ile iki şekilde söyle.", "Tut mir leid, ich habe heute keine Zeit. Und ich habe leider auch kein Auto.", "Kusura bakma, bugün vaktim yok. Maalesef arabam da yok.", ["keine Zeit / kein Auto", "Nazik ton", "Doğru ekler"]]
  ],
  rev: [["recall", "Arabam yok.", "Ich habe kein Auto."], ["recognition", "Erkek kardeşi yok.", "Er hat keinen Bruder."], ["production", "Vaktimiz yok.", "Wir haben keine Zeit."], ["contrast", "Arabam yok. / Araba yeni değil.", "Ich habe kein Auto. / Das Auto ist nicht neu."]]
});

L({ id: "A1-16", cv: 4, related: ["A1-15", "A1-21"], src: "Negation: nicht",
  sub: ["cümle olumsuzluğu", "nicht'in konumu", "sıfat / zarf / edat öbeği önünde", "öğe olumsuzluğu (sondern)"],
  goals: ["Fiil, sıfat ve belirli isimli cümleleri nicht ile olumsuz yapar.", "nicht'i temel konumlara yerleştirir: sonda, sıfat ve edat öbeğinin önünde, sağ parantezin önünde.", "Bir öğeyi nicht … sondern ile düzeltir."],
  rules: [
    ["Ne zaman nicht?", "Fiil, sıfat, zarf, belirli artikelli ya da iyelikli isim ve özel adlar nicht ile olumsuz yapılır.", "Ich komme nicht. · Das ist nicht mein Auto.", "ein/eine'li ya da artikelsiz isim: kein."],
    ["Konum", "Bütün cümle olumsuzsa nicht çoğu zaman sona yakın durur: Nesne ve zaman ifadelerinden sonra; sıfat, edat öbeği ve sağ parantezdeki mastar/ön ekten önce.", "Ich komme heute nicht. · Er wohnt nicht in Köln. · Ich kann nicht kommen.", "Konum vurguya göre değişebilir; bu temel konumlar en güvenlisidir."],
    ["Öğe olumsuzluğu", "Yalnız bir öğe olumsuzsa nicht çoğu zaman o öğenin önüne gelir. Doğru bilgi ekleniyorsa sondern ile verilir; ama sondern zorunlu değildir: Nicht alle kommen.", "Nicht ich, sondern mein Bruder fährt.", null]
  ],
  tables: [["nicht'in konumu", ["Durum", "Örnek"], [["Fiil (sonda)", "Ich arbeite heute nicht."], ["Sıfat", "Das Zimmer ist nicht groß."], ["Edat öbeği", "Er wohnt nicht in Köln."], ["Mastar / ön ek", "Ich kann nicht kommen. · Ich rufe ihn nicht an."], ["Belirli nesneden sonra", "Ich kenne den Mann nicht."]]]],
  ex: [
    ["Ich komme heute nicht.", "Bugün gelmiyorum.", "Zamandan sonra, sonda."],
    ["Das Zimmer ist nicht groß.", "Oda büyük değil.", "Sıfatın önünde."],
    ["Er wohnt nicht in Köln.", "Köln'de oturmuyor.", "Edat öbeğinin önünde."],
    ["Ich kenne den Mann nicht.", "Adamı tanımıyorum.", "Belirli nesneden sonra."],
    ["Das ist nicht mein Auto.", "Bu benim arabam değil.", "İyelikli isim: nicht."],
    ["Ich kann heute nicht kommen.", "Bugün gelemem.", "Mastarın önünde."],
    ["Wir rufen ihn nicht an.", "Onu aramıyoruz.", "Ön ekin önünde."],
    ["Sie spricht nicht gut Deutsch.", "İyi Almanca konuşmuyor.", "Zarfın önünde."],
    ["Nicht ich, sondern mein Bruder fährt.", "Ben değil, kardeşim sürüyor.", "Öğe olumsuzluğu."],
    ["Der Bus kommt nicht pünktlich.", "Otobüs zamanında gelmiyor.", "Zarfın önünde."]
  ],
  cmp: [
    ["nicht / kein", [["Das ist nicht mein Handy.", "Bu benim telefonum değil."], ["Das ist kein Handy.", "Bu telefon değil."]], "İyelikli isim: nicht; belirsiz isim: kein."],
    ["Cümle / öğe olumsuzluğu", [["Ich fahre morgen nicht nach Berlin.", "Yarın Berlin'e gitmiyorum."], ["Ich fahre nicht morgen, sondern übermorgen.", "Yarın değil, öbür gün gidiyorum."]], "Öğe olumsuzluğunda nicht olumsuzlanan öğenin önünde durur. İkinci cümlede doğru bilgi sondern ile veriliyor; her öğe olumsuzluğunda sondern gerekmez."]
  ],
  err: [
    ["Ich nicht komme heute.", "Ich komme heute nicht.", "Fiil ikinci öğe; nicht sona yakın."],
    ["Ich kann kommen nicht.", "Ich kann nicht kommen.", "nicht mastarın önünde."],
    ["Er wohnt in Köln nicht.", "Er wohnt nicht in Köln.", "nicht edat öbeğinin önünde."],
    ["Das ist kein mein Auto.", "Das ist nicht mein Auto.", "İyelikli isim: nicht."]
  ],
  mem: [["rule", "nicht sona doğru yürür ama sıfat, yer ve mastar duvarlarının önünde durur."], ["image", "nicht ve sondern bir çift: 'şu değil, bu'."]],
  q: [
    mc("'Bugün gelmiyorum.' (genel olumsuzluk) için doğru olan hangisi?", ["Ich komme heute nicht.", "Ich nicht komme heute.", "Ich komme nicht heute."], 0, "Cümle olumsuzluğu: nicht zamandan sonra.", { 1: "Fiil ikinci öğe olmalı.", 2: "Bu 'bugün değil (başka gün)' vurgusudur; genel olumsuzluk değil." }),
    mc("Doğru olan hangisi?", ["Ich kann nicht kommen.", "Ich kann kommen nicht.", "Ich nicht kann kommen."], 0, "nicht mastarın önünde.", { 1: "nicht mastarın önüne gelir.", 2: "Fiil ikinci öğe olmalı." }),
    tr("Olumsuz yap.", "Er wohnt in Köln.", ["Er wohnt nicht in Köln."], "Edat öbeğinin önünde."),
    tr("Olumsuz yap.", "Das Zimmer ist groß.", ["Das Zimmer ist nicht groß."], "Sıfatın önünde."),
    tr("Olumsuz yap.", "Ich kenne den Mann.", ["Ich kenne den Mann nicht."], "Belirli nesneden sonra.", { "Ich kenne keinen Mann.": "Belirli isim (den Mann) nicht ile olumsuz olur." }),
    tr("Olumsuz yap.", "Wir rufen ihn an.", ["Wir rufen ihn nicht an."], "Ön ekin önünde."),
    gap("Das ist ___ mein Auto.", "iyelikli isim", ["nicht"], "İyelikli isim: nicht.", { kein: "mein'li isim nicht ile olumsuz olur." }),
    gap("Nicht ich, ___ mein Bruder fährt.", "düzeltme", ["sondern"], "nicht … sondern.", { aber: "Düzeltmede sondern kullanılır." }),
    ord("Sıraya koy: İyi Almanca konuşmuyor.", ["sie", "spricht", "nicht", "gut", "Deutsch"], ["Sie spricht nicht gut Deutsch."], "nicht zarfın önünde."),
    fix("Er wohnt in Köln nicht.", ["Er wohnt nicht in Köln."], "Edat öbeğinin önünde."),
    fix("Das ist kein mein Auto.", ["Das ist nicht mein Auto."], "İyelikli isim: nicht."),
    tl("Bugün gelemem.", ["Ich kann heute nicht kommen.", "Heute kann ich nicht kommen."], "nicht mastarın önünde."),
    tl("Otobüs zamanında gelmiyor.", ["Der Bus kommt nicht pünktlich.", "Der Bus kommt nicht rechtzeitig.", "Der Bus ist nicht pünktlich."], "nicht zarfın önünde.")
  ],
  prod: [
    ["writing", "Bir yanlış anlamayı düzelt: arkadaşın seni karıştırıyor. Üç cümlede nicht … sondern kullan.", "Ich wohne nicht in Köln, sondern in Bonn. Ich bin nicht Lehrer, sondern Ingenieur. Und mein Auto ist nicht rot, sondern blau.", "Köln'de değil, Bonn'da oturuyorum. Öğretmen değilim, mühendisim. Arabam da kırmızı değil, mavi.", ["nicht doğru konumda", "sondern ile düzeltme", "Üç cümle"]],
    ["speaking", "Bir randevuyu iptal et: gelemediğini ve nedenini nicht ile söyle.", "Leider kann ich morgen nicht kommen. Ich fühle mich nicht gut. Können wir den Termin verschieben?", "Maalesef yarın gelemem. Kendimi iyi hissetmiyorum. Randevuyu erteleyebilir miyiz?", ["nicht + mastar", "nicht + zarf", "Nazik ton"]]
  ],
  rev: [["recall", "Bugün gelmiyorum.", "Ich komme heute nicht."], ["recognition", "Köln'de oturmuyor.", "Er wohnt nicht in Köln."], ["production", "Bugün gelemem.", "Ich kann heute nicht kommen."], ["contrast", "Bu benim telefonum değil. / Bu telefon değil.", "Das ist nicht mein Handy. / Das ist kein Handy."]]
});

L({ id: "A1-17", cv: 5, related: ["A1-10", "A1-25"], src: "Numeralia; Uhrzeitangaben",
  sub: ["sayılar: birler önce (einundzwanzig)", "resmî ve gündelik saat", "wie viel / wie viele", "ölçü ve miktar (ein Kilo Äpfel)"],
  goals: ["0–1000 arası sayıları söyler ve yazar; birleri onlardan önce söyler.", "Saati resmî ve gündelik biçimde söyler (halb acht = 7.30).", "Miktarı ölçü adlarıyla verir (ein Kilo Tomaten, zwei Flaschen Wasser)."],
  rules: [
    ["Sayılar", "13–19: dreizehn … neunzehn (sechzehn ve siebzehn kısalır). Onluklar: zwanzig, dreißig (-ßig), vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig. 21–99 arasında birler sıfır değilse önce birler, sonra und ve onlar gelir; hepsi tek kelime yazılır: 21 einundzwanzig, 35 fünfunddreißig. Tam onluklarda birler yoktur: 30 dreißig. Yüzler ve bin: 100 (ein)hundert, 101 hunderteins, 250 zweihundertfünfzig, 1000 (ein)tausend.", "Einer + und + Zehner", "Türkçenin tersi: 'yirmi bir' değil 'bir ve yirmi'."],
    ["Saat", "Resmî (dijital) saat: 7.30 Uhr → sieben Uhr dreißig. Gündelik: Viertel nach sieben (7.15), halb acht (7.30), Viertel vor acht (7.45).", "halb + bir sonraki saat", "halb acht 7.30'dur, 8.30 değil: 'sekize yarım var'."],
    ["Miktar", "Ölçü ve kap adlarından sonra madde adı doğrudan gelir: ein Kilo Äpfel, eine Flasche Wasser, zwei Stück Kuchen.", "Maß + Stoff (ohne von)", "Miktar bildirirken Kilo, Liter, Gramm, Stück değişmez: zwei Kilo Äpfel, drei Stück Kuchen. Flasche, Tasse çoğul alır: zwei Flaschen. Bu kural ölçü kullanımına özgüdür; bağımsız isim olarak çoğul biçimler de vardır: die Kilos, die Stücke."]
  ],
  tables: [["Gündelik saat", ["Saat", "Gündelik", "Resmî"], [["7.00", "sieben (Uhr)", "sieben Uhr"], ["7.15", "Viertel nach sieben", "sieben Uhr fünfzehn"], ["7.30", "halb acht", "sieben Uhr dreißig"], ["7.45", "Viertel vor acht", "sieben Uhr fünfundvierzig"], ["7.10", "zehn nach sieben", "sieben Uhr zehn"], ["7.50", "zehn vor acht", "sieben Uhr fünfzig"]]]],
  ex: [
    ["Es ist halb acht.", "Saat yedi buçuk.", "halb acht = 7.30."],
    ["Der Zug fährt um 14.20 Uhr.", "Tren 14.20'de kalkıyor.", "Resmî saat: vierzehn Uhr zwanzig."],
    ["Ich bin einundzwanzig.", "Yirmi bir yaşındayım.", "Birler önce."],
    ["Das kostet fünfunddreißig Euro.", "Bu otuz beş avro.", "fünf-und-dreißig."],
    ["Wie spät ist es? – Viertel nach drei.", "Saat kaç? – Üçü çeyrek geçiyor.", "Viertel nach."],
    ["Ich kaufe ein Kilo Tomaten.", "Bir kilo domates alıyorum.", "Ölçü + madde, von yok."],
    ["Mein Opa ist siebzig.", "Dedem yetmiş yaşında.", "Tam onluk: siebzig (sieben değil, -en düşer)."],
    ["Das Fahrrad kostet zweihundertneunzig Euro.", "Bisiklet iki yüz doksan avro.", "Yüzler önce: zweihundert + neunzig."],
    ["Zwei Flaschen Wasser, bitte.", "İki şişe su lütfen.", "Flasche → Flaschen."],
    ["Wie viele Stunden arbeitest du? – Acht.", "Kaç saat çalışıyorsun? – Sekiz.", "wie viele + çoğul."],
    ["Meine Telefonnummer ist null eins sieben fünf …", "Telefon numaram sıfır bir yedi beş …", "Numaralar rakam rakam."],
    ["Der Termin ist um Viertel vor zehn.", "Randevu ona çeyrek kala.", "Viertel vor = 9.45."]
  ],
  cmp: [
    ["halb acht / acht Uhr dreißig", [["Es ist halb acht.", "Saat yedi buçuk."], ["Es ist acht Uhr dreißig.", "Saat sekiz buçuk."]], "halb bir sonraki saate göre söylenir: halb acht = 7.30."],
    ["Kilo / Flasche çoğulu", [["zwei Kilo Äpfel", "iki kilo elma"], ["zwei Flaschen Saft", "iki şişe meyve suyu"]], "Ölçü birimi (Kilo, Liter) değişmez; kap adı (Flasche) çoğul alır."]
  ],
  err: [
    ["zwanzigeins", "einundzwanzig", "Birler önce, und ile."],
    ["Es ist halb sieben. (7.30 için)", "Es ist halb acht.", "halb + bir sonraki saat."],
    ["ein Kilo von Tomaten", "ein Kilo Tomaten", "Ölçüden sonra von gerekmez."],
    ["zwei Kilos Äpfel", "zwei Kilo Äpfel", "Ölçü bildirirken Kilo çoğulda değişmez: zwei Kilo Äpfel. (Kilos biçimi ölçü dışındaki bağlamlarda duyulur: Die Kilos purzeln.)"]
  ],
  mem: [["rule", "Sayıyı söylerken Türkçenin tersini düşün: 'bir ve yirmi' = einundzwanzig."], ["image", "halb acht: sekize giden yolun yarısı."]],
  q: [
    mc("7.30 gündelik söyleyişle?", ["halb acht", "halb sieben", "sieben halb"], 0, "halb + bir sonraki saat.", { 1: "halb sieben 6.30'dur.", 2: "Bu yapı Almancada yok." }),
    mc("35 nasıl yazılır?", ["fünfunddreißig", "dreißigfünf", "dreißigundfünf"], 0, "Birler önce: fünf-und-dreißig."),
    gap("Es ist Viertel ___ drei. (2.45)", "önce", ["vor"], "Viertel vor drei = 2.45.", { nach: "nach 'geçiyor' demektir; 2.45 için vor." }),
    gap("Es ist Viertel ___ drei. (3.15)", "sonra", ["nach"], "Viertel nach drei = 3.15."),
    gap("Ich kaufe ein Kilo ___. (Tomate, çoğul)", "çoğul", ["Tomaten"], "Ölçü + çoğul madde."),
    gap("Zwei ___ Wasser, bitte.", "die Flasche, çoğul", ["Flaschen"], "Flasche → Flaschen."),
    mc("'iki kilo elma' hangisi?", ["zwei Kilo Äpfel", "zwei Kilos Äpfel", "zwei Kilo von Äpfeln"], 0, "Kilo değişmez; von yok."),
    ord("Sıraya koy: Saat kaç?", ["wie", "spät", "ist", "es"], ["Wie spät ist es?"], "Kalıp: Wie spät ist es?"),
    fix("Ich bin zwanzigeins Jahre alt.", ["Ich bin einundzwanzig Jahre alt."], "einundzwanzig."),
    fix("Ich kaufe ein Kilo von Tomaten.", ["Ich kaufe ein Kilo Tomaten."], "von gerekmez."),
    tr("Gündelik söyleyişle yaz.", "Es ist sieben Uhr fünfundvierzig.", ["Es ist Viertel vor acht."], "7.45 = Viertel vor acht."),
    tl("Bu otuz beş avro.", ["Das kostet fünfunddreißig Euro.", "Das kostet 35 Euro.", "Das sind fünfunddreißig Euro.", "Das sind 35 Euro.", "Das macht fünfunddreißig Euro.", "Das macht 35 Euro."], "fünfunddreißig."),
    tl("Randevu ona çeyrek kala.", ["Der Termin ist um Viertel vor zehn.", "Der Termin ist um neun Uhr fünfundvierzig.", "Der Termin ist um 9.45 Uhr."], "Viertel vor zehn = 9.45."),
    gap("Meine Mutter ist ___ Jahre alt. (60)", "60'ı yazıyla yaz.", ["sechzig"], "Onluk: sechzig (sechs değil sech-). Tam onlukta birler ve und yoktur.")
  ],
  prod: [
    ["writing", "Günlük planını saatlerle yaz: en az beş saat, gündelik biçimde (halb acht, Viertel nach …).", "Ich stehe um halb sieben auf. Um Viertel nach sieben frühstücke ich. Um acht fange ich an zu arbeiten. Um halb eins mache ich Pause. Um fünf gehe ich nach Hause.", "Altı buçukta kalkarım. Yediyi çeyrek geçe kahvaltı yaparım. Sekizde çalışmaya başlarım. On iki buçukta mola veririm. Beşte eve giderim.", ["Saatler doğru", "halb / Viertel doğru", "um + saat"]],
    ["speaking", "Pazarda alışveriş yap: dört ürünü miktarıyla iste, fiyatı sor.", "Ich hätte gern ein Kilo Tomaten, fünfhundert Gramm Käse und zwei Gurken. Was kostet das zusammen? – Sieben Euro achtzig.", "Bir kilo domates, beş yüz gram peynir ve iki salatalık istiyorum. Hepsi ne kadar? – Yedi avro seksen.", ["Ölçü + madde (von yok)", "Sayılar doğru", "Nazik istek"]]
  ],
  rev: [["recall", "Saat yedi buçuk.", "Es ist halb acht."], ["recognition", "Bir kilo domates alıyorum.", "Ich kaufe ein Kilo Tomaten."], ["production", "Bu otuz beş avro.", "Das kostet fünfunddreißig Euro."], ["contrast", "7.30 / 8.30", "halb acht / halb neun"]]
});

L({ id: "A1-18", cv: 4, related: ["A1-02", "A2-15"], src: "Adjektiv: prädikativer und adverbialer Gebrauch",
  sub: ["sein + sıfat", "fiil + sıfat (zarf görevi)", "ek almayan sıfat", "sehr / zu / nicht"],
  goals: ["sein ve werden'den sonra sıfatı eksiz kullanır (Das Zimmer ist klein).", "Sıfatı eksiz olarak fiili nitelemek için kullanır (Er fährt schnell).", "sehr, zu ve nicht ile sıfatın derecesini ayarlar."],
  rules: [
    ["Yüklem görevi", "sein, werden ve bleiben ile sıfat ek almaz.", "Subjekt + sein + Adjektiv", "İsmin önündeki sıfat çekimlenir: ein kleines Zimmer. Ayrıntılar A2-15 ve A2-16 sıfat çekimi derslerinde."],
    ["Zarf görevi", "Aynı sıfat, fiilin nasıl yapıldığını eksiz olarak anlatır.", "Er fährt schnell. · Sie spricht gut Deutsch.", "Türkçedeki '-ca / -ce' gibi ayrı bir ek yok: schnell hem 'hızlı' hem 'hızlıca'."],
    ["Derece", "sehr (çok), ziemlich (oldukça), zu (fazla, olumsuz anlam), nicht (değil).", "Das ist zu teuer.", "zu 'gereğinden fazla'dır: Die Jacke ist zu groß = bana olmuyor."]
  ],
  tables: [["Derece sözcükleri", ["Almanca", "Anlam", "Örnek"], [["sehr", "çok", "Das Essen ist sehr gut."], ["ziemlich", "oldukça", "Es ist ziemlich kalt."], ["zu", "fazla (olumsuz)", "Die Schuhe sind zu klein."], ["nicht", "değil", "Das ist nicht teuer."], ["ganz", "epey / tamamen", "Das ist ganz einfach."]]]],
  ex: [
    ["Das Zimmer ist klein.", "Oda küçük.", "sein + sıfat."],
    ["Die Suppe ist heiß.", "Çorba sıcak.", "Eksiz."],
    ["Er fährt schnell.", "Hızlı sürüyor.", "Fiili niteliyor."],
    ["Sie spricht gut Deutsch.", "İyi Almanca konuşuyor.", "gut: zarf."],
    ["Das ist zu teuer.", "Bu çok pahalı (alamam).", "zu: fazla."],
    ["Das Wetter ist sehr schön.", "Hava çok güzel.", "sehr + sıfat."],
    ["Die Kinder werden müde.", "Çocuklar yoruluyor.", "werden + sıfat."],
    ["Bitte sprechen Sie langsam.", "Lütfen yavaş konuşun.", "langsam: zarf."],
    ["Es ist heute ziemlich kalt.", "Bugün oldukça soğuk.", "ziemlich."],
    ["Der Test war ganz einfach.", "Sınav epey kolaydı.", "ganz + sıfat."]
  ],
  cmp: [
    ["sehr / zu", [["Die Jacke ist sehr groß.", "Ceket çok büyük."], ["Die Jacke ist zu groß.", "Ceket fazla büyük (olmuyor)."]], "sehr yalnız dereceyi artırır; zu bir sorunu anlatır."],
    ["Yüklem / zarf", [["Der Zug ist schnell.", "Tren hızlı."], ["Der Zug fährt schnell.", "Tren hızlı gidiyor."]], "İkisinde de sıfat eksiz."]
  ],
  err: [
    ["Das Zimmer ist kleines.", "Das Zimmer ist klein.", "sein'dan sonra sıfat eksiz."],
    ["Er fährt schnelle.", "Er fährt schnell.", "Zarf görevinde ek yok."],
    ["Das Wetter ist zu schön, wir gehen spazieren.", "Das Wetter ist sehr schön, wir gehen spazieren.", "Övgüde zu değil sehr: zu bir sorun anlatır."],
    ["Sie spricht Deutsch gute.", "Sie spricht gut Deutsch.", "gut eksiz."]
  ],
  mem: [["rule", "Sıfat yüklem (Das Zimmer ist klein) ya da zarf görevindeyse (Er fährt schnell) ek almaz. İsmin önünde ya da isimleşmişse çekim eki alır: ein kleines Zimmer, der Kranke (ileri konu)."], ["image", "zu bir uyarı ışığı: zu teuer, zu groß, zu spät = bir sorun var."]],
  q: [
    gap("Das Zimmer ist ___. (küçük)", "sıfat", ["klein"], "sein + eksiz sıfat.", { kleines: "sein'dan sonra sıfat ek almaz." }),
    gap("Er fährt ___. (hızlı)", "zarf", ["schnell"], "Zarf görevinde eksiz."),
    gap("Die Schuhe sind ___ klein. Ich brauche Größe 42.", "fazla", ["zu"], "Sorun: zu.", { sehr: "Sorun anlatılıyor: zu." }),
    gap("Das Wetter ist ___ schön. Wir gehen spazieren.", "çok (olumlu)", ["sehr"], "Olumlu derece: sehr.", { zu: "zu olumsuz anlam taşır; burada sehr." }),
    mc("Doğru olan hangisi?", ["Sie spricht gut Deutsch.", "Sie spricht gute Deutsch.", "Sie spricht Deutsch guter."], 0, "gut eksiz."),
    mc("'Die Jacke ist zu groß.' ne demek?", ["Ceket fazla büyük, olmuyor.", "Ceket çok güzel ve büyük.", "Ceket de büyük."], 0, "zu = gereğinden fazla."),
    ord("Sıraya koy: Lütfen yavaş konuşun.", ["bitte", "sprechen", "Sie", "langsam"], ["Bitte sprechen Sie langsam.", "Sprechen Sie bitte langsam."], "Emir + zarf."),
    fix("Das Zimmer ist kleines.", ["Das Zimmer ist klein."], "Eksiz."),
    fix("Er fährt schnelle.", ["Er fährt schnell."], "Eksiz."),
    tr("Olumsuz yap.", "Das ist teuer.", ["Das ist nicht teuer."], "nicht + sıfat."),
    tr("'werden' ile yaz: (Çocuklar yoruluyor.)", "Die Kinder sind müde.", ["Die Kinder werden müde."], "werden + sıfat."),
    tl("Çorba sıcak.", ["Die Suppe ist heiß.", "Die Suppe ist warm."], "sein + sıfat."),
    tl("Bugün oldukça soğuk.", ["Es ist heute ziemlich kalt.", "Heute ist es ziemlich kalt.", "Es ist ziemlich kalt heute."], "ziemlich + sıfat.")
  ],
  prod: [
    ["writing", "Yeni daireni anlat: dört sıfat kullan, bir tanesinde zu ile bir sorun söyle.", "Die Wohnung ist hell und ruhig. Die Küche ist sehr modern. Aber das Bad ist zu klein.", "Daire aydınlık ve sessiz. Mutfak çok modern. Ama banyo fazla küçük.", ["Sıfatlar eksiz", "sehr / zu doğru", "Dört sıfat"]],
    ["speaking", "Bir mağazada kıyafet dene ve satıcıya ne olduğunu söyle (zu klein / zu teuer / sehr schön).", "Die Hose ist schön, aber zu lang. Haben Sie sie kürzer? Und die Jacke ist leider zu teuer.", "Pantolon güzel ama fazla uzun. Daha kısası var mı? Ceket de maalesef fazla pahalı.", ["zu ile sorun", "Eksiz sıfat", "Nazik konuşma"]]
  ],
  rev: [["recall", "Oda küçük.", "Das Zimmer ist klein."], ["recognition", "İyi Almanca konuşuyor.", "Sie spricht gut Deutsch."], ["production", "Bu fazla pahalı.", "Das ist zu teuer."], ["contrast", "Ceket çok büyük. / Ceket fazla büyük.", "Die Jacke ist sehr groß. / Die Jacke ist zu groß."]]
});

L({ id: "A1-19", cv: 3, related: ["A1-21", "A2-04"], src: "Modalverben",
  sub: ["können, müssen, dürfen, wollen, sollen, mögen", "möchten (istek)", "ich/er biçimi eksiz", "mastar sonda"],
  goals: ["Modal fiilleri Präsens'te çekimler; ich ve er biçiminin eksiz olduğunu bilir (ich kann, er muss).", "Modal fiil + sonda mastar yapısını kurar.", "Altı modalın temel anlamlarını ve kibar istek için möchte'yi kullanır."],
  rules: [
    ["Anlamlar", "können: -ebilmek (yetenek, olanak). müssen: zorunda olmak. dürfen: izinli olmak. wollen: istemek (kararlı). sollen: başkasının beklentisi, -meli. mögen: sevmek, hoşlanmak. möchte-: kibar istek bildiren çekimli biçimler (ich möchte, du möchtest); tarihsel olarak mögen fiilinin Konjunktiv II biçiminden gelir.", "können · müssen · dürfen · wollen · sollen · mögen · möchte-", "nicht müssen 'gerekmiyor' demektir: Du musst nicht kommen = gelmek zorunda değilsin. Yasak için nicht dürfen."],
    ["Çekim", "Tekilde kök ünlüsü çoğu zaman değişir ve ich / er biçimleri ek almaz: ich kann, er kann; ich muss, er muss; ich will, er will.", "ich kann · du kannst · er kann · wir können", "möchte- (kibar istek): ich möchte, du möchtest, er möchte."],
    ["Cümle", "Çekimli modal ikinci öğede, mastar cümle sonunda.", "Ich kann heute nicht kommen.", "Bu yapıya fiil parantezi denir (A1-21)."]
  ],
  tables: [["Çekim", ["", "können", "müssen", "dürfen", "wollen", "möchte-"], [["ich", "kann", "muss", "darf", "will", "möchte"], ["du", "kannst", "musst", "darfst", "willst", "möchtest"], ["er / sie / es", "kann", "muss", "darf", "will", "möchte"], ["wir", "können", "müssen", "dürfen", "wollen", "möchten"], ["ihr", "könnt", "müsst", "dürft", "wollt", "möchtet"], ["sie / Sie", "können", "müssen", "dürfen", "wollen", "möchten"]]]],
  ex: [
    ["Ich muss arbeiten.", "Çalışmak zorundayım.", "müssen + mastar sonda."],
    ["Kannst du schwimmen?", "Yüzebiliyor musun?", "können: yetenek."],
    ["Hier darf man nicht rauchen.", "Burada sigara içilmez.", "nicht dürfen: yasak."],
    ["Ich möchte einen Kaffee.", "Bir kahve istiyorum.", "möchte: kibar istek."],
    ["Er will Arzt werden.", "Doktor olmak istiyor.", "wollen: kararlı istek."],
    ["Der Arzt sagt, ich soll mehr trinken.", "Doktor daha çok içmem gerektiğini söylüyor.", "sollen: başkasının isteği."],
    ["Magst du Fisch?", "Balık sever misin?", "mögen: sevmek."],
    ["Du musst nicht kommen.", "Gelmek zorunda değilsin.", "nicht müssen: gerek yok."],
    ["Darf ich das Fenster öffnen?", "Pencereyi açabilir miyim?", "dürfen: izin isteme."],
    ["Wir können morgen zusammen essen.", "Yarın birlikte yemek yiyebiliriz.", "können: olanak."]
  ],
  cmp: [
    ["nicht müssen / nicht dürfen", [["Du musst nicht kommen.", "Gelmek zorunda değilsin."], ["Du darfst nicht kommen.", "Gelmen yasak."]], "nicht müssen zorunluluk olmadığını, nicht dürfen izin olmadığını (yasak) bildirir: gelmek zorunda değilsin / gelmene izin yok. İkisini de 'gelmemelisin' diye çevirme."],
    ["will / möchte", [["Ich will ein Eis!", "Dondurma istiyorum! (kararlı)"], ["Ich möchte ein Eis, bitte.", "Bir dondurma rica ediyorum."]], "Dükkânda ve resmî yerde möchte daha kibar."],
    ["können / dürfen", [["Kann ich hier parken?", "Burada park edebilir miyim? (mümkün mü?)"], ["Darf ich hier parken?", "Burada park etmeme izin var mı?"]], "Gündelik dilde ikisi de izin sorar; dürfen daha resmî ve açıkça izinle ilgili."]
  ],
  err: [
    ["Ich kann kommen morgen.", "Ich kann morgen kommen.", "Nötr temel sırada zaman öğesi mastardan önce gelir; mastar sağ parantezde."],
    ["Er kannt gut kochen.", "Er kann gut kochen.", "er biçimi eksiz: kann."],
    ["Ich muss zu arbeiten.", "Ich muss arbeiten.", "Modalden sonra zu yok."],
    ["Du musst nicht rauchen hier. (yasak anlamı)", "Du darfst hier nicht rauchen.", "Yasak: nicht dürfen."]
  ],
  mem: [["rule", "Modal ikinci sandalyede, mastar en son sandalyede; aradaki her şey ikisinin arasında."], ["image", "ich ve er modallarda ikizdir: ich kann – er kann, ich muss – er muss."]],
  q: [
    gap("Ich ___ heute arbeiten.", "müssen", ["muss"], "ich muss.", { musse: "ich biçimi eksiz: muss." }),
    gap("Er ___ gut kochen.", "können", ["kann"], "er kann.", { kannt: "er biçimi eksiz: kann." }),
    gap("___ ich das Fenster öffnen?", "dürfen", ["Darf"], "İzin: darf ich."),
    gap("Ich ___ einen Kaffee, bitte.", "kibar istek", ["möchte"], "möchte."),
    mc("'Gelmek zorunda değilsin.' hangisi?", ["Du musst nicht kommen.", "Du darfst nicht kommen.", "Du willst nicht kommen."], 0, "nicht müssen: gerek yok.", { 1: "Bu 'gelmen yasak' demektir.", 2: "Bu 'gelmek istemiyorsun' demektir." }),
    mc("Burada sigara yasak. Hangisi?", ["Hier darf man nicht rauchen.", "Hier muss man nicht rauchen.", "Hier will man nicht rauchen."], 0, "Yasak: nicht dürfen.", { 1: "Bu 'sigara içmek zorunda değilsin' demektir." }),
    ord("Sıraya koy: Yarın birlikte yemek yiyebiliriz.", ["wir", "können", "morgen", "zusammen", "essen"], ["Wir können morgen zusammen essen.", "Morgen können wir zusammen essen."], "Modal ikinci, mastar sonda."),
    ord("Sıraya koy: Doktor olmak istiyor.", ["er", "will", "Arzt", "werden"], ["Er will Arzt werden."], "wollen + mastar sonda."),
    fix("Ich kann kommen morgen.", ["Ich kann morgen kommen."], "Mastar sonda."),
    fix("Ich muss zu arbeiten.", ["Ich muss arbeiten."], "Modalden sonra zu yok."),
    tr("'müssen' ekle.", "Ich arbeite heute.", ["Ich muss heute arbeiten."], "Modal ikinci, mastar sonda."),
    tl("Yüzebiliyor musun?", ["Kannst du schwimmen?"], "können + mastar."),
    tl("Balık sever misin?", ["Magst du Fisch?", "Isst du gern Fisch?"], "mögen: sevmek.")
  ],
  prod: [
    ["writing", "Yurt kurallarını yaz: ne yapılabilir, ne yapılmalı, ne yasak (können, müssen, dürfen nicht).", "Hier kann man kochen und Wäsche waschen. Man muss ab 22 Uhr leise sein. Man darf im Zimmer nicht rauchen.", "Burada yemek pişirilebilir, çamaşır yıkanabilir. Saat 22'den sonra sessiz olunmalı. Odada sigara içmek yasak.", ["Üç farklı modal", "Mastar sonda", "nicht dürfen = yasak"]],
    ["speaking", "Kafede sipariş ver ve bir şey sor: möchte, kann, darf kullan.", "Ich möchte einen Tee, bitte. Kann ich mit Karte zahlen? Darf ich hier sitzen?", "Bir çay rica ediyorum. Kartla ödeyebilir miyim? Buraya oturabilir miyim?", ["möchte ile kibar istek", "Soru: modal başta", "Mastar sonda"]]
  ],
  rev: [["recall", "Çalışmak zorundayım.", "Ich muss arbeiten."], ["recognition", "Burada sigara içilmez.", "Hier darf man nicht rauchen."], ["production", "Bir kahve istiyorum.", "Ich möchte einen Kaffee."], ["contrast", "Gelmek zorunda değilsin. / Gelmen yasak.", "Du musst nicht kommen. / Du darfst nicht kommen."]]
});
