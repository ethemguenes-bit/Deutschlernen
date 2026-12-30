// A1-25 … A1-28
L({ id: "A1-25", cv: 3, related: ["A1-17", "A2-12"], src: "Temporale Präpositionen",
  sub: ["um + saat", "am + gün / gün bölümü", "im + ay / mevsim", "von … bis", "ab"],
  goals: ["Saat için um, gün ve gün bölümü için am, ay ve mevsim için im kullanır.", "Zaman aralığını von … bis ile, başlangıcı ab ile verir.", "Sık istisnaları bilir (in der Nacht, am Wochenende, zu Weihnachten)."],
  rules: [
    ["um / am / im", "um + saat: um acht Uhr. am + gün, tarih, gün bölümü: am Montag, am 3. Mai, am Abend. im + ay, mevsim: im Juli, im Winter.", "um 8 · am Montag · im Juli", "Gece istisnası: in der Nacht. Hafta sonu: am Wochenende. Bayramlar: zu Weihnachten, zu Ostern (güneyde ve Avusturya'da an Weihnachten / an Ostern da standarttır)."],
    ["von … bis", "Başlangıç ve bitiş: von 9 bis 17 Uhr, von Montag bis Freitag.", "von … bis …", "Tek başına bis: Bis morgen! (yarına kadar / yarın görüşürüz)"],
    ["ab", "Bir noktadan itibaren: ab Montag, ab 18 Uhr.", "ab + zaman", "Yıllar edatsız: 2025 ya da im Jahr 2025 (in 2025 standart değil)."]
  ],
  tables: [["Zaman edatları", ["Edat", "Ne için", "Örnek"], [["um", "saat", "um halb acht"], ["am", "gün, tarih, gün bölümü", "am Freitag, am Morgen"], ["im", "ay, mevsim", "im März, im Sommer"], ["in der", "gece", "in der Nacht"], ["von … bis", "aralık", "von 8 bis 12 Uhr"], ["ab", "başlangıç", "ab nächster Woche"]]]],
  ex: [
    ["Der Kurs beginnt um acht.", "Kurs sekizde başlıyor.", "um + saat."],
    ["Am Montag habe ich frei.", "Pazartesi izinliyim.", "am + gün."],
    ["Im Juli fahren wir in die Türkei.", "Temmuzda Türkiye'ye gidiyoruz.", "im + ay."],
    ["Im Winter ist es kalt.", "Kışın soğuk.", "im + mevsim."],
    ["Ich arbeite von neun bis fünf.", "Dokuzdan beşe kadar çalışıyorum.", "von … bis."],
    ["Ab Montag habe ich Urlaub.", "Pazartesiden itibaren tatildeyim.", "ab."],
    ["Am Abend sehe ich fern.", "Akşam televizyon izliyorum.", "am + gün bölümü."],
    ["In der Nacht schlafen die Kinder.", "Gece çocuklar uyuyor.", "İstisna: in der Nacht."],
    ["Am Wochenende besuchen wir Freunde.", "Hafta sonu arkadaşları ziyaret ediyoruz.", "am Wochenende."],
    ["Zu Weihnachten besuchen wir unsere Familie.", "Noelde ailemizi ziyaret ediyoruz.", "Bayram zamanı: zu Weihnachten."],
    ["Mein Geburtstag ist am 12. Mai.", "Doğum günüm 12 Mayıs'ta.", "am + tarih (am zwölften Mai)."]
  ],
  cmp: [
    ["am / im", [["am Montag", "pazartesi"], ["im Mai", "mayısta"]], "Gün → am, ay → im."],
    ["am Abend / in der Nacht", [["Am Abend lese ich.", "Akşam okuyorum."], ["In der Nacht schlafe ich.", "Gece uyuyorum."]], "Gün bölümleri am ile; tek istisna Nacht."]
  ],
  err: [
    ["um Montag", "am Montag", "Gün: am."],
    ["am Juli", "im Juli", "Ay: im."],
    ["am Nacht", "in der Nacht", "Gece istisna."],
    ["in 2025 (yıl)", "2025 / im Jahr 2025", "Yıl edatsız ya da im Jahr ile."]
  ],
  mem: [["rule", "Küçükten büyüğe: um (saat) → am (gün) → im (ay, mevsim)."], ["image", "Saatin kadranı yuvarlak: um. Takvimdeki gün bir sayfa: am. Ay ve mevsim uzun bir dönem: im."]],
  q: [
    gap("Der Kurs beginnt ___ acht Uhr.", "saat", ["um"], "um + saat.", { am: "Saat için um." }),
    gap("___ Montag habe ich frei.", "gün", ["Am"], "am + gün.", { Um: "Gün için am.", Im: "Gün için am." }),
    gap("___ Juli fahren wir in die Türkei.", "ay", ["Im"], "im + ay.", { Am: "Ay için im." }),
    gap("Ich arbeite von neun ___ fünf.", "aralık", ["bis"], "von … bis."),
    gap("___ Montag habe ich Urlaub. (itibaren)", "başlangıç", ["Ab"], "ab."),
    mc("'Gece' nasıl söylenir?", ["in der Nacht", "am Nacht", "um Nacht"], 0, "İstisna: in der Nacht."),
    mc("'Hafta sonu' nasıl söylenir?", ["am Wochenende", "im Wochenende", "um Wochenende"], 0, "am Wochenende."),
    ord("Sıraya koy: Kışın soğuk.", ["im", "Winter", "ist", "es", "kalt"], ["Im Winter ist es kalt.", "Es ist im Winter kalt."], "im + mevsim; fiil ikinci."),
    fix("Wir treffen uns um Freitag.", ["Wir treffen uns am Freitag."], "Gün: am."),
    fix("Am Juli habe ich Urlaub.", ["Im Juli habe ich Urlaub."], "Ay: im."),
    tr("Saati 'um' ile ekle: 19 Uhr.", "Wir essen zu Abend.", ["Wir essen um 19 Uhr zu Abend.", "Um 19 Uhr essen wir zu Abend."], "um + saat."),
    tl("Doğum günüm 12 Mayıs'ta.", ["Mein Geburtstag ist am 12. Mai.", "Mein Geburtstag ist am zwölften Mai.", "Ich habe am 12. Mai Geburtstag.", "Ich habe am zwölften Mai Geburtstag."], "am + tarih."),
    tl("Akşam televizyon izliyorum.", ["Am Abend sehe ich fern.", "Ich sehe am Abend fern."], "am Abend.")
  ],
  prod: [
    ["writing", "Haftalık programını yaz: um, am, im, von … bis ve ab kullan.", "Von Montag bis Freitag arbeite ich von acht bis vier. Am Dienstag habe ich um sechs Deutschkurs. Am Wochenende besuche ich meine Familie. Im August habe ich Urlaub, und ab September mache ich einen neuen Kurs.", "Pazartesiden cumaya sekizden dörde kadar çalışıyorum. Salı saat altıda Almanca kursum var. Hafta sonu ailemi ziyaret ediyorum. Ağustosta tatildeyim, eylülden itibaren yeni bir kursa başlıyorum.", ["um / am / im doğru", "von … bis / ab", "Fiil ikinci"]],
    ["speaking", "Doktordan randevu al: gün ve saati öner, uygun olmayan zamanı söyle.", "Haben Sie am Donnerstag einen Termin frei? Ich kann ab 15 Uhr. Am Vormittag arbeite ich leider.", "Perşembe boş randevunuz var mı? Saat 15'ten itibaren gelebilirim. Öğleden önce maalesef çalışıyorum.", ["am + gün", "ab + saat", "Nazik ton"]]
  ],
  rev: [["recall", "Kurs sekizde başlıyor.", "Der Kurs beginnt um acht."], ["recognition", "Temmuzda Türkiye'ye gidiyoruz.", "Im Juli fahren wir in die Türkei."], ["production", "Dokuzdan beşe kadar çalışıyorum.", "Ich arbeite von neun bis fünf."], ["contrast", "Akşam okuyorum. / Gece uyuyorum.", "Am Abend lese ich. / In der Nacht schlafe ich."]]
});

L({ id: "A1-26", cv: 3, related: ["A1-05", "A2-21", "A2-26"], src: "Koordinierende Konjunktionen",
  sub: ["und, oder, aber, denn, sondern", "sıfır konum: V2 korunur", "virgül kuralı", "denn / weil"],
  goals: ["und, oder, aber, denn, sondern ile iki ana cümleyi bağlar.", "Bu bağlaçlardan sonra fiilin yine ikinci öğede kaldığını bilir (…, denn ich bin müde).", "aber, denn ve sondern'den önce virgül koyar; und / oder iki ana cümleyi bağlarken virgül isteğe bağlıdır, öğeleri bağlarken (Brot und Milch) virgül yoktur."],
  rules: [
    ["Sıfır konum", "und, oder, aber, denn, sondern öğe sayılmaz (sıfır konum). Sonrasındaki cümle normal V2 düzenindedir.", "…, denn + Subjekt + Verb", "Hafıza: ADUSO (aber, denn, und, sondern, oder)."],
    ["Anlamlar", "und: ve. oder: veya. aber: ama. denn: çünkü (neden, ana cümle düzeni). sondern: aksine, … değil … (olumsuzdan sonra).", "aber · denn · und · sondern · oder", "denn ile weil aynı anlam ama weil'den sonra fiil sona gider (A2-21)."],
    ["Virgül", "aber, denn, sondern'den önce virgül konur. und / oder ile iki tam cümle bağlanırken virgül isteğe bağlıdır. Bu bağlaçlar yalnız cümleleri değil öğeleri de bağlayabilir; o zaman virgül konmaz: Ich kaufe Brot und Milch.", "Ich komme, aber ich habe wenig Zeit.", null]
  ],
  tables: [["Bağlaçlar", ["Bağlaç", "Anlam", "Örnek"], [["und", "ve", "Ich koche und du spülst."], ["oder", "veya", "Kommst du heute oder morgen?"], ["aber", "ama", "Ich bin müde, aber ich arbeite."], ["denn", "çünkü", "Ich bleibe zu Hause, denn ich bin krank."], ["sondern", "değil … ", "Ich trinke keinen Kaffee, sondern Tee."]]]],
  ex: [
    ["Ich bin müde, aber ich arbeite.", "Yorgunum ama çalışıyorum.", "aber + V2."],
    ["Ich bleibe zu Hause, denn ich bin krank.", "Evde kalıyorum çünkü hastayım.", "denn + V2."],
    ["Ich koche und mein Mann spült.", "Ben yemek yapıyorum, kocam bulaşık yıkıyor.", "und."],
    ["Kommst du heute oder morgen?", "Bugün mü yarın mı geliyorsun?", "oder."],
    ["Ich trinke keinen Kaffee, sondern Tee.", "Kahve değil, çay içiyorum.", "sondern: olumsuzdan sonra."],
    ["Das Zimmer ist klein, aber es ist billig.", "Oda küçük ama ucuz.", "aber."],
    ["Wir fahren mit dem Zug, denn das Auto ist kaputt.", "Trenle gidiyoruz çünkü araba bozuk.", "denn + özne + fiil."],
    ["Er wohnt nicht in Köln, sondern in Bonn.", "Köln'de değil, Bonn'da oturuyor.", "nicht … sondern."],
    ["Heute regnet es, aber morgen scheint die Sonne.", "Bugün yağmur yağıyor ama yarın güneş açacak.", "aber + morgen + fiil."],
    ["Möchtest du Tee oder Kaffee?", "Çay mı kahve mi istersin?", "oder: seçim."]
  ],
  cmp: [
    ["denn / weil", [["Ich komme nicht, denn ich bin krank.", "Gelmiyorum çünkü hastayım."], ["Ich komme nicht, weil ich krank bin.", "Hasta olduğum için gelmiyorum."]], "denn: fiil ikinci; weil: fiil sonda."],
    ["aber / sondern", [["Ich trinke keinen Kaffee, aber Tee mag ich.", "Kahve içmem ama çay severim."], ["Ich trinke keinen Kaffee, sondern Tee.", "Kahve değil, çay içerim."]], "sondern ilk kısmı düzeltir; aber bir karşıtlık ekler."]
  ],
  err: [
    ["Ich bleibe zu Hause, denn ich krank bin.", "Ich bleibe zu Hause, denn ich bin krank.", "denn'den sonra V2."],
    ["Ich bin müde, aber arbeite ich.", "Ich bin müde, aber ich arbeite.", "aber öğe sayılmaz; özne + fiil."],
    ["Er wohnt nicht in Köln, aber in Bonn.", "Er wohnt nicht in Köln, sondern in Bonn.", "Düzeltme: sondern."],
    ["Ich komme aber ich habe wenig Zeit.", "Ich komme, aber ich habe wenig Zeit.", "aber'den önce virgül."]
  ],
  mem: [["rule", "ADUSO: aber, denn, und, sondern, oder: sıfır konumdadır, cümleyi değiştirmez."], ["image", "Bu bağlaçlar iki vagonu bağlayan kancadır; vagonların içi değişmez."]],
  q: [
    gap("Ich bin müde, ___ ich arbeite.", "ama", ["aber"], "aber + V2."),
    gap("Ich bleibe zu Hause, ___ ich bin krank.", "çünkü (V2)", ["denn"], "denn + V2.", { weil: "weil'den sonra fiil sona gider; burada fiil ikinci: denn." }),
    gap("Ich trinke keinen Kaffee, ___ Tee.", "düzeltme", ["sondern"], "Olumsuzdan sonra düzeltme: sondern.", { aber: "İlk kısım düzeltiliyor: sondern." }),
    gap("Möchtest du Tee ___ Kaffee?", "veya", ["oder"], "oder."),
    mc("Doğru cümle hangisi?", ["Wir fahren mit dem Zug, denn das Auto ist kaputt.", "Wir fahren mit dem Zug, denn das Auto kaputt ist.", "Wir fahren mit dem Zug, denn ist das Auto kaputt."], 0, "denn + özne + fiil.", { 1: "denn'den sonra fiil sona gitmez.", 2: "denn öğe sayılmaz; önce özne." }),
    mc("Doğru cümle hangisi?", ["Heute regnet es, aber morgen scheint die Sonne.", "Heute regnet es, aber morgen die Sonne scheint.", "Heute regnet es, aber scheint morgen die Sonne."], 0, "aber + morgen (1) + scheint (2)."),
    ord("Sıraya koy: Oda küçük ama ucuz.", ["das", "Zimmer", "ist", "klein", "aber", "es", "ist", "billig"], ["Das Zimmer ist klein, aber es ist billig."], "aber + V2."),
    fix("Ich bleibe zu Hause, denn ich krank bin.", ["Ich bleibe zu Hause, denn ich bin krank."], "denn + V2."),
    fix("Er wohnt nicht in Köln, aber in Bonn.", ["Er wohnt nicht in Köln, sondern in Bonn."], "sondern."),
    tr("İki cümleyi denn ile birleştir.", "Ich komme nicht. Ich habe keine Zeit.", ["Ich komme nicht, denn ich habe keine Zeit."], "denn + V2."),
    tr("İki cümleyi aber ile birleştir.", "Die Wohnung ist schön. Sie ist teuer.", ["Die Wohnung ist schön, aber sie ist teuer.", "Die Wohnung ist schön, aber teuer."], "aber."),
    tl("Bugün mü yarın mı geliyorsun?", ["Kommst du heute oder morgen?"], "oder."),
    tl("Yorgunum ama çalışıyorum.", ["Ich bin müde, aber ich arbeite."], "aber + V2.")
  ],
  prod: [
    ["writing", "Yaşadığın şehri anlat: dört cümle; und, aber, denn ve sondern'in her birini bir kez kullan.", "Ich wohne in Duisburg, und ich arbeite in Essen. Die Stadt ist nicht groß, sondern mittelgroß. Ich mag die Stadt, denn die Leute sind nett. Aber die Mieten sind hoch.", "Duisburg'da oturuyorum ve Essen'de çalışıyorum. Şehir büyük değil, orta büyüklükte. Şehri seviyorum çünkü insanlar iyi. Ama kiralar yüksek.", ["Dört bağlaç", "Bağlaçtan sonra V2", "Virgül"]],
    ["speaking", "Bir daveti reddet ve başka bir öneri yap: aber, denn ve oder kullan.", "Heute kann ich nicht, denn ich muss arbeiten. Aber am Samstag habe ich Zeit. Gehen wir ins Kino oder essen wir zusammen?", "Bugün olmaz çünkü çalışmam lazım. Ama cumartesi vaktim var. Sinemaya mı gidelim, birlikte yemek mi yiyelim?", ["denn + V2", "aber ile öneri", "oder ile seçim"]]
  ],
  rev: [["recall", "Yorgunum ama çalışıyorum.", "Ich bin müde, aber ich arbeite."], ["recognition", "Evde kalıyorum çünkü hastayım.", "Ich bleibe zu Hause, denn ich bin krank."], ["production", "Kahve değil, çay içiyorum.", "Ich trinke keinen Kaffee, sondern Tee."], ["contrast", "denn / weil: Gelmiyorum çünkü hastayım.", "Ich komme nicht, denn ich bin krank. / Ich komme nicht, weil ich krank bin."]]
});

L({ id: "A1-27", cv: 5, related: ["A1-12", "A1-02"], src: "Das Pronomen es",
  sub: ["es gibt + Akkusativ", "hava: es regnet", "saat: es ist acht", "Wie geht es dir?", "es gibt / sein farkı"],
  goals: ["Bir yerde bir şeyin var olduğunu es gibt + Akkusativ ile söyler.", "Hava ve saat ifadelerinde kişisiz es kullanır (Es regnet. Es ist acht.).", "Wie geht es dir? kalıbını ve cevaplarını kullanır."],
  rules: [
    ["es gibt", "Bir yerde bir şeyin var olduğunu söyler. Fiil hep tekildir (Präsens: es gibt; geçmişte es gab, es hat … gegeben); nesne Akkusativ'dedir.", "es gibt + Akkusativ", "Çoğulda da gibt: Es gibt zwei Supermärkte. Olumsuz: Es gibt keinen Arzt hier."],
    ["Hava ve saat", "Hava fiilleri ve saat kişisiz es ile kurulur: Es regnet. Es schneit. Es ist kalt. Es ist acht Uhr.", "es + Wetterverb / es ist + Uhrzeit", "Türkçede özne yok (Yağmur yağıyor); Almancada es şart."],
    ["Kalıplar", "Wie geht es dir / Ihnen? – Es geht mir gut. Es tut mir leid. Es ist spät.", "Wie geht es …?", "Başka öğe başa gelince es fiilden sonra kalır: Heute regnet es. Ama es gibt'te de: Hier gibt es …"]
  ],
  tables: [["es kalıpları", ["Kalıp", "Türkçe"], [["Es gibt einen Park.", "Bir park var."], ["Es regnet.", "Yağmur yağıyor."], ["Es ist kalt.", "Hava soğuk."], ["Es ist halb neun.", "Saat sekiz buçuk."], ["Wie geht es dir?", "Nasılsın?"], ["Es tut mir leid.", "Üzgünüm."]]]],
  ex: [
    ["Hier gibt es einen Supermarkt.", "Burada bir süpermarket var.", "es gibt + Akk. eril: einen."],
    ["Es gibt zwei Bäckereien in der Straße.", "Sokakta iki fırın var.", "Çoğulda da gibt."],
    ["In unserem Dorf gibt es keinen Arzt.", "Köyümüzde doktor yok.", "Olumsuz: keinen."],
    ["Es regnet seit Stunden.", "Saatlerdir yağmur yağıyor.", "Hava: es."],
    ["Heute ist es sehr kalt.", "Bugün hava çok soğuk.", "es fiilden sonra."],
    ["Es ist schon zehn Uhr.", "Saat çoktan on oldu.", "Saat: es ist."],
    ["Wie geht es Ihnen? – Danke, es geht mir gut.", "Nasılsınız? – Teşekkürler, iyiyim.", "Kalıp."],
    ["Es tut mir leid, ich komme zu spät.", "Üzgünüm, geç kaldım.", "Kalıp: geç geldiğin anda söylenir."],
    ["Gibt es hier eine Apotheke?", "Burada eczane var mı?", "Soru: Gibt es …?"],
    ["Morgen schneit es vielleicht.", "Yarın belki kar yağar.", "Hava fiili."]
  ],
  cmp: [
    ["es gibt / sein", [["Hier gibt es einen Park.", "Burada bir park var."], ["Der Park ist hinter dem Haus.", "Park evin arkasında."]], "Var olmayı söylerken es gibt; bilinen bir şeyin yerini söylerken sein."],
    ["Bildirme / soru", [["Es gibt hier eine Apotheke.", "Burada bir eczane var."], ["Gibt es hier eine Apotheke?", "Burada eczane var mı?"]], "Soru: fiil başta, es arkada."]
  ],
  err: [
    ["Es gibt ein Supermarkt.", "Es gibt einen Supermarkt.", "es gibt + Akkusativ: einen."],
    ["Es geben zwei Bäckereien.", "Es gibt zwei Bäckereien.", "Fiil her zaman gibt."],
    ["Regnet.", "Es regnet.", "es gerekli."],
    ["Heute es ist kalt.", "Heute ist es kalt.", "Fiil ikinci öğe."]
  ],
  mem: [["rule", "es gibt hep tekildir ve arkasından hep Akkusativ gelir: Es gibt einen …"], ["image", "Hava fiilindeki es biçimsel öznedir: yağmurun yağdırıcısı yok, ama cümlenin öznesi olmalı; başka öğe başa gelince de kalır: Heute regnet es. (Edilgendeki yer tutucu es farklıdır, başa başka öğe gelince düşer: Heute wird getanzt, C1-09.)"]],
  q: [
    gap("Hier gibt es ___ Supermarkt.", "der Supermarkt, Akk.", ["einen"], "es gibt + Akkusativ.", { ein: "es gibt Akkusativ ister: einen." }),
    gap("Es ___ zwei Bäckereien in der Straße.", "geben", ["gibt"], "Präsens'te es gibt kalıbında nesne çoğul da olsa fiil gibt.", { geben: "es gibt çoğulda da tekil kalır." }),
    gap("In unserem Dorf gibt es ___ Arzt.", "olumsuz, Akk.", ["keinen"], "keinen."),
    gap("Heute ist ___ sehr kalt.", "kişisiz özne", ["es"], "Hava: es."),
    mc("'Yağmur yağıyor.' hangisi?", ["Es regnet.", "Regnet.", "Das Regen regnet."], 0, "es gerekli."),
    mc("'Burada eczane var mı?' hangisi?", ["Gibt es hier eine Apotheke?", "Ist hier eine Apotheke gibt?", "Es gibt hier eine Apotheke?"], 0, "Gibt es …?"),
    mc("'Nasılsınız?' (resmî)", ["Wie geht es Ihnen?", "Wie geht es dir?", "Wie gehen Sie?"], 0, "Ihnen: resmî.", { 1: "dir samimidir.", 2: "Bu 'nasıl yürüyorsunuz' gibi anlaşılır." }),
    ord("Sıraya koy: Yarın belki kar yağar.", ["morgen", "schneit", "es", "vielleicht"], ["Morgen schneit es vielleicht.", "Es schneit morgen vielleicht."], "Morgen (1) schneit (2) es."),
    fix("Es gibt ein Supermarkt hier.", ["Es gibt einen Supermarkt hier.", "Es gibt hier einen Supermarkt."], "einen."),
    fix("Heute es ist kalt.", ["Heute ist es kalt."], "Fiil ikinci."),
    tr("Soruya çevir.", "Es gibt hier einen Park.", ["Gibt es hier einen Park?"], "Fiil başta."),
    tl("Üzgünüm, geç kaldım.", ["Es tut mir leid, ich komme zu spät.", "Tut mir leid, ich komme zu spät.", "Es tut mir leid, ich bin zu spät.", "Tut mir leid, ich bin zu spät.", "Entschuldigung, ich bin zu spät."], "Kalıp; konuşmada 'ich bin zu spät' da çok yaygındır."),
    tl("Saat çoktan on oldu.", ["Es ist schon zehn Uhr.", "Es ist schon zehn.", "Es ist schon 10 Uhr.", "Es ist bereits zehn Uhr."], "es ist + saat.")
  ],
  prod: [
    ["writing", "Mahallen hakkında yaz: neler var, neler yok (es gibt / es gibt kein-) ve bugün hava nasıl.", "In meinem Viertel gibt es einen Park und zwei Supermärkte. Es gibt auch eine Moschee. Aber es gibt kein Kino. Heute ist es sonnig und warm.", "Mahallemde bir park ve iki süpermarket var. Bir cami de var. Ama sinema yok. Bugün hava güneşli ve sıcak.", ["es gibt + Akkusativ", "Olumsuzda kein-", "Hava cümlesi"]],
    ["speaking", "Yeni geldiğin bir şehirde birine sor: eczane, otobüs durağı, banka var mı? Hava hakkında bir cümle söyle.", "Entschuldigung, gibt es hier eine Apotheke? Und gibt es auch eine Bank in der Nähe? Es ist heute sehr kalt, oder?", "Affedersiniz, burada eczane var mı? Yakında banka da var mı? Bugün hava çok soğuk, değil mi?", ["Gibt es …? sorusu", "Akkusativ", "Kişisiz es"]]
  ],
  rev: [["recall", "Burada bir süpermarket var.", "Hier gibt es einen Supermarkt."], ["recognition", "Bugün hava çok soğuk.", "Heute ist es sehr kalt."], ["production", "Burada eczane var mı?", "Gibt es hier eine Apotheke?"], ["contrast", "Burada bir park var. / Park evin arkasında.", "Hier gibt es einen Park. / Der Park ist hinter dem Haus."]]
});

L({ id: "A1-28", cv: 4, related: ["A1-21", "A2-01", "A2-02"], src: "Perfekt",
  sub: ["haben / sein + Partizip II", "ge-…-t (düzenli)", "ge-…-en (sık düzensiz)", "sein ile hareket ve değişim", "Partizip sonda"],
  goals: ["Günlük geçmiş olayları haben / sein + Partizip II ile anlatır.", "Düzenli fiillerin Partizip'ini (gemacht, gearbeitet) ve sık düzensiz fiilleri (gegessen, gefahren) kullanır.", "Geçişsiz yer değiştirme ve durum değişimi fiillerinin çoğunda sein seçer (Ich bin gefahren); çoğu fiilin haben aldığını bilir."],
  rules: [
    ["Yapı", "Perfekt = haben / sein (çekimli, ikinci öğe) + Partizip II (cümle sonunda). Konuşma dilinde geçmiş genellikle Perfekt ile anlatılır.", "Ich habe heute gearbeitet.", "Fiil parantezi: hat … gemacht."],
    ["Partizip II", "Düzenli: ge + kök + t (machen → gemacht, kaufen → gekauft, arbeiten → gearbeitet). Sık düzensiz: ge + … + en (essen → gegessen, sehen → gesehen, fahren → gefahren, schreiben → geschrieben).", "ge-…-t · ge-…-en", "-ieren fiillerinde ve be-/ver-/er- ön eklilerde ge- yok: telefoniert, bezahlt, verstanden (A2-01)."],
    ["haben / sein", "Çoğu fiil haben alır. Geçişsiz kullanılan yer değiştirme fiilleri (gehen, fahren, kommen, fliegen) ve durum değişimi bildiren fiiller (aufstehen, einschlafen) çoğunlukla sein alır. sein ve bleiben de sein ile: ich bin gewesen, ich bin geblieben. Nesneyle kullanılan fahren gibi fiiller haben alabilir.", "Ich bin nach Köln gefahren.", "Aynı fiil Akkusativ nesne alırsa haben ile kurulabilir: Ich habe das Auto in die Garage gefahren (A2-02). sitzen, stehen, liegen kuzeyde haben, güneyde (Güney Almanya, Avusturya, İsviçre) sein ile kullanılır; ikisi de doğrudur."]
  ],
  tables: [["Sık Partizip II", ["Mastar", "Partizip II", "Yardımcı"], [["machen", "gemacht", "haben"], ["arbeiten", "gearbeitet", "haben"], ["kaufen", "gekauft", "haben"], ["essen", "gegessen", "haben"], ["trinken", "getrunken", "haben"], ["sehen", "gesehen", "haben"], ["schreiben", "geschrieben", "haben"], ["gehen", "gegangen", "sein"], ["fahren", "gefahren", "sein (nesneyle: haben)"], ["kommen", "gekommen", "sein"], ["aufstehen", "aufgestanden", "sein"], ["sein", "gewesen", "sein"]]]],
  ex: [
    ["Ich habe heute gearbeitet.", "Bugün çalıştım.", "haben + gearbeitet."],
    ["Wir haben Pizza gegessen.", "Pizza yedik.", "essen → gegessen."],
    ["Er hat einen Film gesehen.", "Bir film izledi.", "sehen → gesehen."],
    ["Ich bin nach Köln gefahren.", "Köln'e gittim.", "Hareket: sein."],
    ["Sie ist um sieben aufgestanden.", "Yedide kalktı.", "Durum değişimi: sein; ayrılabilen fiilde -ge- ortada."],
    ["Hast du schon gefrühstückt?", "Kahvaltı yaptın mı?", "Soru: Hast … gefrühstückt."],
    ["Wir sind gestern zu Hause geblieben.", "Dün evde kaldık.", "bleiben: sein."],
    ["Was hast du am Wochenende gemacht?", "Hafta sonu ne yaptın?", "machen → gemacht."],
    ["Ich habe dir eine E-Mail geschrieben.", "Sana bir e-posta yazdım.", "schreiben → geschrieben."],
    ["Wo bist du gewesen?", "Neredeydin?", "sein → gewesen."]
  ],
  cmp: [
    ["haben / sein", [["Ich habe viel gearbeitet.", "Çok çalıştım."], ["Ich bin nach Hause gegangen.", "Eve gittim."]], "arbeiten haben, geçişsiz yer değiştirme fiili gehen sein alır. Yardımcı fiil fiilin anlamına ve kullanımına bağlıdır; sein ve bleiben de sein alır."],
    ["Präsens / Perfekt", [["Ich kaufe Brot.", "Ekmek alıyorum."], ["Ich habe Brot gekauft.", "Ekmek aldım."]], "Perfekt'te çekimli fiil haben, ana fiil Partizip olarak sona gider."]
  ],
  err: [
    ["Ich habe nach Köln gefahren.", "Ich bin nach Köln gefahren.", "Hareket: sein."],
    ["Ich habe gearbeitet heute.", "Ich habe heute gearbeitet.", "Nötr temel sırada heute Partizip'ten önce gelir; Partizip sağ parantezde."],
    ["Wir haben Pizza geesst.", "Wir haben Pizza gegessen.", "essen düzensiz: gegessen."],
    ["Sie ist um sieben geaufstanden.", "Sie ist um sieben aufgestanden.", "Ayrılabilen fiilde -ge- ön ekle kök arasına girer."]
  ],
  mem: [["rule", "Temel ipucu: nesnesiz gidiyor, geliyor ya da değişiyor mu? → çoğunlukla sein. Değilse çoğunlukla haben. sein ve bleiben gibi istisnaları ayrıca öğren."], ["image", "Partizip cümlenin son vagonudur; haben / sein lokomotifin hemen arkasında."]],
  q: [
    gap("Ich ___ heute gearbeitet.", "haben / sein", ["habe"], "arbeiten: haben."),
    gap("Ich ___ nach Köln gefahren.", "haben / sein", ["bin"], "Hareket: sein.", { habe: "fahren bir yer değiştirmedir: bin." }),
    gap("Wir haben Pizza ___. (essen)", "Partizip II", ["gegessen"], "essen → gegessen.", { geesst: "essen düzensiz: gegessen." }),
    gap("Was hast du am Wochenende ___? (machen)", "Partizip II", ["gemacht"], "machen → gemacht."),
    gap("Sie ist um sieben ___. (aufstehen)", "Partizip II", ["aufgestanden"], "auf-ge-standen.", { geaufstanden: "-ge- ön ekle kök arasına girer: aufgestanden." }),
    mc("bleiben ile Perfekt'in nötr temel sırası hangisi?", ["Wir sind gestern zu Hause geblieben.", "Wir haben gestern zu Hause geblieben.", "Wir sind gestern geblieben zu Hause."], 0, "bleiben: sein; Partizip sonda.", { 1: "bleiben sein ile kullanılır.", 2: "Bu sıra konuşmada sonradan ekleme olarak duyulabilir; nötr temel sırada zu Hause Partizip'ten önce gelir." }),
    mc("'sehen' Partizip II hangisi?", ["gesehen", "gesieht", "gesehent"], 0, "sehen → gesehen."),
    ord("Sıraya koy: Bir film izledi.", ["er", "hat", "einen", "Film", "gesehen"], ["Er hat einen Film gesehen."], "hat … gesehen."),
    fix("Ich habe nach Köln gefahren.", ["Ich bin nach Köln gefahren."], "Hareket: sein."),
    fix("Ich habe gearbeitet heute.", ["Ich habe heute gearbeitet."], "Partizip sonda."),
    tr("Perfekt'e çevir.", "Ich kaufe Brot.", ["Ich habe Brot gekauft."], "haben + gekauft."),
    tr("Perfekt'e çevir.", "Wir gehen nach Hause.", ["Wir sind nach Hause gegangen."], "gehen: sein + gegangen."),
    tl("Neredeydin?", ["Wo bist du gewesen?", "Wo warst du?"], "sein → gewesen (Präteritum war de yaygın).")
  ],
  prod: [
    ["writing", "Dünkü gününü Perfekt ile anlat: en az beş cümle, haben ve sein ile.", "Gestern bin ich um sechs aufgestanden. Ich habe gefrühstückt und bin zur Arbeit gefahren. Mittags habe ich mit Kollegen gegessen. Am Abend habe ich ferngesehen.", "Dün altıda kalktım. Kahvaltı yaptım ve işe gittim. Öğlen iş arkadaşlarımla yemek yedim. Akşam televizyon izledim.", ["haben / sein doğru", "Partizip sonda", "Beş cümle"]],
    ["speaking", "Bir arkadaşına hafta sonunu sor ve kendi hafta sonunu anlat.", "Was hast du am Wochenende gemacht? – Ich bin mit meiner Familie in den Park gegangen. Wir haben gegrillt und Fußball gespielt.", "Hafta sonu ne yaptın? – Ailemle parka gittim. Mangal yaptık ve futbol oynadık.", ["Perfekt sorusu", "sein / haben seçimi", "Doğal anlatım"]]
  ],
  rev: [["recall", "Bugün çalıştım.", "Ich habe heute gearbeitet."], ["recognition", "Köln'e gittim.", "Ich bin nach Köln gefahren."], ["production", "Hafta sonu ne yaptın?", "Was hast du am Wochenende gemacht?"], ["contrast", "Çok çalıştım. / Eve gittim.", "Ich habe viel gearbeitet. / Ich bin nach Hause gegangen."]]
});
