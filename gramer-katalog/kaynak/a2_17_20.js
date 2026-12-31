// A2-17 … A2-20
L({ id: "A2-17", cv: 3, related: ["A1-18", "A2-18"], src: "Komparation: Komparativ",
  sub: ["sıfat + -er", "tek heceli: Umlaut (alt → älter)", "als / so … wie", "düzensizler: gut → besser, viel → mehr, gern → lieber"],
  goals: ["Sıfatların karşılaştırma biçimini -er ile kurar; sık Umlaut'lu biçimleri bilir (älter, größer).", "Farkı als, eşitliği so … wie ile söyler.", "Düzensiz biçimleri kullanır: besser, mehr, lieber, höher."],
  rules: [
    ["Biçim", "Sıfat + -er: schnell → schneller, billig → billiger. Umlaut yalnız bir grup sık sıfatta olur: alt → älter, groß → größer, jung → jünger, kalt → kälter, warm → wärmer (ayrıca arm, kurz, lang, stark …). Çoğu sıfat Umlaut almaz: klar → klarer; gesund, nass, rot iki biçimle de olur.", "Adjektiv + -er", "Türkçedeki 'daha' kelimesi yerine ek: daha hızlı → schneller."],
    ["als / so … wie", "Fark: Komparativ + als. Eşitlik: so + yalın sıfat + wie. Olumsuz eşitlik: nicht so … wie.", "schneller als · so schnell wie", "Yaygın hata: schneller wie (konuşmada duyulur, standart değil)."],
    ["Düzensizler", "gut → besser, viel → mehr, gern → lieber, hoch → höher, nah → näher. -el ile bitenlerde e düşer: dunkel → dunkler. -er ile bitenlerde düşebilir; teuer gibi eu'lu sıfatlarda düşer: teurer.", "besser · mehr · lieber · höher", "İsim önünde ek alır: ein schnellerer Zug (B1)."]
  ],
  tables: [["Sık Komparativ biçimleri", ["Sıfat", "Komparativ"], [["schnell", "schneller"], ["alt", "älter"], ["groß", "größer"], ["jung", "jünger"], ["teuer", "teurer"], ["gut", "besser"], ["viel", "mehr"], ["gern", "lieber"], ["hoch", "höher"]]]],
  ex: [
    ["Der Zug ist schneller als der Bus.", "Tren otobüsten daha hızlı.", "schneller als."],
    ["Mein Bruder ist älter als ich.", "Ağabeyim benden büyük.", "alt → älter; als ich."],
    ["Berlin ist größer als München.", "Berlin Münih'ten büyük.", "größer."],
    ["Tee trinke ich lieber als Kaffee.", "Çayı kahveye tercih ederim.", "gern → lieber."],
    ["Heute ist es so kalt wie gestern.", "Bugün dün kadar soğuk.", "so … wie."],
    ["Das Hotel ist nicht so teuer wie das andere.", "Otel öbürü kadar pahalı değil.", "nicht so … wie."],
    ["Dein Deutsch ist besser als meins.", "Senin Almancan benimkinden iyi.", "gut → besser."],
    ["In der Stadt verdient man mehr.", "Şehirde daha çok kazanılıyor.", "viel → mehr."],
    ["Die Wohnung ist teurer als die alte.", "Daire eskisinden pahalı.", "teuer → teurer."],
    ["Kannst du bitte langsamer sprechen?", "Daha yavaş konuşabilir misin?", "langsamer."],
    ["Er ist genauso groß wie sein Vater.", "Babası kadar uzun.", "genauso … wie."]
  ],
  cmp: [
    ["als / wie", [["Er ist größer als ich.", "Benden uzun."], ["Er ist so groß wie ich.", "Benim kadar uzun."]], "Fark → als; eşitlik → wie."],
    ["gern / lieber", [["Ich trinke gern Tee.", "Çay içmeyi severim."], ["Ich trinke lieber Tee als Kaffee.", "Çayı kahveye tercih ederim."]], "Tercih: lieber … als."]
  ],
  err: [
    ["Der Zug ist schneller wie der Bus.", "Der Zug ist schneller als der Bus.", "Fark: als."],
    ["Er ist alter als ich.", "Er ist älter als ich.", "alt → älter."],
    ["Das ist gutter.", "Das ist besser.", "gut → besser."],
    ["Ich trinke mehr gern Tee.", "Ich trinke lieber Tee.", "gern → lieber."]
  ],
  mem: [["rule", "Farklı → als, aynı → wie."], ["image", "besser, mehr, lieber: üç düzensiz kardeş, ezberle."]],
  q: [
    gap("Der Zug ist ___ als der Bus. (schnell)", "Komparativ", ["schneller"], "-er."),
    gap("Mein Bruder ist ___ als ich. (alt)", "Komparativ", ["älter"], "Umlaut.", { alter: "alt → älter (Umlaut)." }),
    gap("Dein Deutsch ist ___ als meins. (gut)", "Komparativ", ["besser"], "Düzensiz.", { guter: "gut → besser." }),
    gap("Heute ist es so kalt ___ gestern.", "eşitlik", ["wie"], "so … wie.", { als: "Eşitlik: wie." }),
    gap("Berlin ist größer ___ München.", "fark", ["als"], "als.", { wie: "Fark: als." }),
    mc("'Çayı kahveye tercih ederim.' hangisi?", ["Ich trinke lieber Tee als Kaffee.", "Ich trinke gerner Tee als Kaffee.", "Ich trinke mehr gern Tee als Kaffee."], 0, "gern → lieber."),
    mc("'teuer' Komparativ?", ["teurer", "teuerer", "täurer"], 0, "e düşer: teurer."),
    ord("Sıraya koy: Daha yavaş konuşabilir misin?", ["kannst", "du", "bitte", "langsamer", "sprechen"], ["Kannst du bitte langsamer sprechen?"], "langsamer."),
    fix("Der Zug ist schneller wie der Bus.", ["Der Zug ist schneller als der Bus."], "als."),
    fix("Er ist alter als ich.", ["Er ist älter als ich."], "älter."),
    tr("Olumsuz eşitlikle yaz (nicht so teuer wie).", "Das Hotel ist billiger als das andere.", ["Das Hotel ist nicht so teuer wie das andere."], "nicht so … wie."),
    tl("Şehirde daha çok kazanılıyor.", ["In der Stadt verdient man mehr.", "Man verdient in der Stadt mehr."], "mehr."),
    tl("Babası kadar uzun.", ["Er ist genauso groß wie sein Vater.", "Er ist so groß wie sein Vater.", "Sie ist genauso groß wie ihr Vater.", "Sie ist so groß wie ihr Vater."], "so / genauso … wie.")
  ],
  prod: [
    ["writing", "Türkiye'deki şehrinle Almanya'daki şehrini karşılaştır: dört cümle, als ve so … wie.", "Izmir ist größer als Kassel. Das Wetter in Izmir ist wärmer, aber Kassel ist grüner. Das Leben in Kassel ist teurer. Die Menschen sind hier nicht so laut wie in Izmir.", "İzmir Kassel'den büyük. İzmir'de hava daha sıcak ama Kassel daha yeşil. Kassel'de hayat daha pahalı. Buradaki insanlar İzmir'deki kadar gürültücü değil.", ["Komparativ doğru", "als / wie", "Dört karşılaştırma"]],
    ["speaking", "İki daireyi karşılaştır ve hangisini tercih ettiğini söyle.", "Die erste Wohnung ist größer, aber die zweite ist billiger. Die zweite liegt näher an meiner Arbeit. Ich nehme lieber die zweite.", "Birinci daire daha büyük ama ikincisi daha ucuz. İkincisi işime daha yakın. İkincisini tercih ederim.", ["Komparativ", "näher / lieber", "Gerekçe"]]
  ],
  rev: [["recall", "Tren otobüsten daha hızlı.", "Der Zug ist schneller als der Bus."], ["recognition", "Ağabeyim benden büyük.", "Mein Bruder ist älter als ich."], ["production", "Çayı kahveye tercih ederim.", "Ich trinke lieber Tee als Kaffee."], ["contrast", "Benden uzun. / Benim kadar uzun.", "Er ist größer als ich. / Er ist so groß wie ich."]]
});

L({ id: "A2-18", cv: 3, related: ["A2-17", "A2-15"], src: "Komparation: Superlativ",
  sub: ["am + sıfat-sten", "-d/-t/-s/-ß/-z: -esten", "isim önünde: der/die/das …-ste", "düzensizler: am besten, am meisten, am liebsten"],
  goals: ["Yüklem ve zarf görevinde Superlativ'i am …-sten ile kurar.", "İsim önünde der/die/das …-ste biçimini belirli artikel ekleriyle kullanır.", "Düzensizleri bilir: am besten, am meisten, am liebsten, am höchsten."],
  rules: [
    ["am …-sten", "Fiilden sonra ya da zarf olarak: am + sıfat + -sten. -d, -t, -s, -ß, -sch, -z ile biten sıfatlarda çoğunlukla -esten: am kürzesten, am ältesten, am heißesten. İstisnalar: groß → am größten; -end ile biten ortaçlar -sten alır: am spannendsten.", "am schnellsten · am kürzesten", "Umlaut Komparativ'deki gibi: alt → am ältesten."],
    ["İsim önünde", "der/die/das + sıfat + -ste(n) (belirli artikel ekleri): der schnellste Zug, die größte Stadt, mit dem besten Freund.", "der schnellste · die größte · das beste", null],
    ["Düzensizler", "gut → am besten / der beste; viel → am meisten; gern → am liebsten; hoch → am höchsten; nah → am nächsten; groß → am größten.", "am besten · am meisten · am liebsten", "'En çok sevdiğim' çoğu zaman am liebsten ya da Lieblings-: mein Lieblingsessen."]
  ],
  tables: [["Üç derece", ["Sıfat", "Komparativ", "Superlativ"], [["schnell", "schneller", "am schnellsten"], ["kurz", "kürzer", "am kürzesten"], ["alt", "älter", "am ältesten"], ["groß", "größer", "am größten"], ["gut", "besser", "am besten"], ["viel", "mehr", "am meisten"], ["gern", "lieber", "am liebsten"], ["hoch", "höher", "am höchsten"]]]],
  ex: [
    ["Dieser Weg ist am kürzesten.", "Bu yol en kısası.", "kurz → am kürzesten."],
    ["Wer läuft am schnellsten?", "En hızlı kim koşuyor?", "Zarf: am schnellsten."],
    ["Am liebsten esse ich Döner.", "En çok döner yemeyi severim.", "gern → am liebsten."],
    ["Das ist der beste Kaffee der Stadt.", "Bu şehrin en iyi kahvesi.", "der beste."],
    ["Berlin ist die größte Stadt Deutschlands.", "Berlin Almanya'nın en büyük şehri.", "die größte."],
    ["Mein ältester Sohn studiert in Köln.", "En büyük oğlum Köln'de okuyor.", "mein ältester."],
    ["Im Juli ist es am heißesten.", "En sıcak temmuzda.", "-ß: am heißesten."],
    ["Wer hat am meisten gearbeitet?", "En çok kim çalıştı?", "viel → am meisten."],
    ["Die Zugspitze ist der höchste Berg Deutschlands.", "Zugspitze Almanya'nın en yüksek dağı.", "hoch → der höchste."],
    ["Mit dem schnellsten Zug sind wir in drei Stunden da.", "En hızlı trenle üç saatte oradayız.", "Dativ: dem schnellsten."]
  ],
  cmp: [
    ["am …-sten / der …-ste", [["Dieser Zug ist am schnellsten.", "Bu tren en hızlısı."], ["Das ist der schnellste Zug.", "Bu en hızlı tren."]], "Fiilden sonra am …-sten; isim önünde der …-ste."],
    ["Komparativ / Superlativ", [["Anna ist größer als Ben.", "Anna Ben'den uzun."], ["Anna ist am größten.", "Anna en uzun."]], "İki kişi: Komparativ; grup içinde en: Superlativ."]
  ],
  err: [
    ["Dieser Weg ist am kurzsten.", "Dieser Weg ist am kürzesten.", "-z sonrası -esten; Umlaut."],
    ["Das ist der am besten Kaffee.", "Das ist der beste Kaffee.", "İsim önünde am yok."],
    ["Am gernsten esse ich Döner.", "Am liebsten esse ich Döner.", "gern → am liebsten."],
    ["Er ist am meist fleißig.", "Er ist am fleißigsten.", "Sıfatın kendisi -sten alır."]
  ],
  mem: [["rule", "Yüklemde ve zarf olarak çoğunlukla am …-sten (Er läuft am schnellsten). İsimle: der/die/das …-ste. Karşılaştırılan isim akılda tutuluyorsa yüklemde de olur: Dieser Weg ist der kürzeste. Er ist der Schnellste."], ["image", "Dağın zirvesi: hoch → höher → am höchsten."]],
  q: [
    gap("Dieser Weg ist am ___. (kurz)", "Superlativ", ["kürzesten"], "-esten + Umlaut.", { kurzsten: "-z ile bitince -esten; Umlaut: kürzesten." }),
    gap("Wer läuft am ___? (schnell)", "Superlativ", ["schnellsten"], "am schnellsten."),
    gap("Am ___ esse ich Döner. (gern)", "Superlativ", ["liebsten"], "am liebsten.", { gernsten: "gern düzensiz: am liebsten." }),
    gap("Das ist der ___ Kaffee der Stadt. (gut)", "isim önünde", ["beste"], "der beste."),
    gap("Berlin ist die ___ Stadt Deutschlands. (groß)", "isim önünde", ["größte"], "die größte."),
    mc("Doğru olan hangisi?", ["Wer hat am meisten gearbeitet?", "Wer hat am vielsten gearbeitet?", "Wer hat am mehrsten gearbeitet?"], 0, "viel → am meisten."),
    mc("Doğru olan hangisi?", ["Das ist der beste Kaffee.", "Das ist der am besten Kaffee.", "Das ist am besten Kaffee."], 0, "İsim önünde der beste."),
    ord("Sıraya koy: En sıcak temmuzda.", ["im", "Juli", "ist", "es", "am", "heißesten"], ["Im Juli ist es am heißesten.", "Es ist im Juli am heißesten."], "am heißesten."),
    fix("Am gernsten esse ich Döner.", ["Am liebsten esse ich Döner."], "am liebsten."),
    fix("Das ist der am besten Kaffee.", ["Das ist der beste Kaffee."], "der beste."),
    tr("Superlativ'e çevir (am …).", "Der Zug ist schneller als der Bus.", ["Der Zug ist am schnellsten."], "am schnellsten."),
    tl("En büyük oğlum Köln'de okuyor.", ["Mein ältester Sohn studiert in Köln."], "mein ältester."),
    tl("Zugspitze Almanya'nın en yüksek dağı.", ["Die Zugspitze ist der höchste Berg Deutschlands.", "Die Zugspitze ist der höchste Berg in Deutschland.", "Die Zugspitze ist Deutschlands höchster Berg."], "der höchste.")
  ],
  prod: [
    ["writing", "Ailenden üç kişiyi karşılaştır: en büyük, en genç, en uzun / en çok …", "In meiner Familie ist mein Opa am ältesten. Meine kleine Schwester ist am jüngsten. Mein Bruder ist am größten, und meine Mutter kocht am besten.", "Ailemde en yaşlı dedem. En genç kız kardeşim. En uzun ağabeyim, en iyi yemeği annem yapıyor.", ["am …-sten doğru", "Düzensizler", "Dört cümle"]],
    ["speaking", "En sevdiğin şeyleri söyle: am liebsten … ve der/die/das beste …", "Am liebsten esse ich Mantı. Mein bester Freund heißt Kerem. Der schönste Ort für mich ist das Meer.", "En çok mantı yemeyi severim. En iyi arkadaşımın adı Kerem. Benim için en güzel yer deniz.", ["am liebsten", "der beste / der schönste", "Doğal anlatım"]]
  ],
  rev: [["recall", "Bu yol en kısası.", "Dieser Weg ist am kürzesten."], ["recognition", "En çok döner yemeyi severim.", "Am liebsten esse ich Döner."], ["production", "Bu şehrin en iyi kahvesi.", "Das ist der beste Kaffee der Stadt."], ["contrast", "Bu tren en hızlısı. / Bu en hızlı tren.", "Dieser Zug ist am schnellsten. / Das ist der schnellste Zug."]]
});

L({ id: "A2-19", cv: 4, related: ["A1-12", "A2-07", "A2-15"], src: "Artikelwörter: dieser, welcher, was für ein",
  sub: ["dieser / diese / dieses", "welcher? (hangi)", "was für ein? (ne tür)", "der-ekleri ile çekim", "zamir olarak: dieser hier"],
  goals: ["dieser ve welcher'i belirli artikel ekleriyle çekimler (diesen, welchem).", "Seçim için welcher, tür için was für ein ile soru sorar.", "dieser'i zamir olarak da kullanır (Ich nehme diesen)."],
  rules: [
    ["Ekler", "dieser ve welcher belirli artikel gibi çekimlenir; ekleri artikelin sonuna benzer: der → dieser, den → diesen, dem → diesem, die → diese, das → dieses (-es), Genitiv des → dieses, der → dieser. Tam biçimler için tabloya bak.", "dies-er · dies-en · dies-em · dies-e · dies-es", "jeder (her) de aynı ekleri alır; çoğulu yok (alle)."],
    ["welcher / was für ein", "welcher? bilinen seçenekler arasından seçim: Welchen Termin möchten Sie? was für ein? tür veya özellik: Was für ein Auto hast du? – Einen Kombi.", "welcher → seçim · was für ein → tür", "was für ein'de ein bir sonraki ismin hâline göre çekimlenir; für hâli belirlemez."],
    ["Zamir", "dieser ve welcher isim olmadan da kullanılır: Welchen nimmst du? – Diesen hier.", "Ich nehme diesen.", "Konuşmada dieser yerine çoğu zaman der hier / der da duyulur."]
  ],
  tables: [["dieser / welcher", ["", "Eril", "Dişil", "Nötr", "Çoğul"], [["Nom.", "dieser / welcher", "diese / welche", "dieses / welches", "diese / welche"], ["Akk.", "diesen / welchen", "diese / welche", "dieses / welches", "diese / welche"], ["Dat.", "diesem / welchem", "dieser / welcher", "diesem / welchem", "diesen / welchen"]]]],
  ex: [
    ["Welchen Termin möchten Sie?", "Hangi randevuyu istersiniz?", "Akk. eril: welchen."],
    ["Dieser Pullover ist schön.", "Bu kazak güzel.", "Nom. eril: dieser."],
    ["Ich nehme diese Jacke.", "Bu ceketi alıyorum.", "Akk. dişil: diese."],
    ["Was für ein Auto hast du?", "Nasıl bir araban var?", "was für ein: tür."],
    ["In welcher Straße wohnst du?", "Hangi sokakta oturuyorsun?", "Dat. dişil: welcher."],
    ["Mit diesem Bus fahre ich jeden Tag.", "Her gün bu otobüsle gidiyorum.", "Dat. eril: diesem."],
    ["Welches Kleid gefällt dir besser?", "Hangi elbiseyi daha çok beğeniyorsun?", "Nom. nötr: welches."],
    ["Was für Musik hörst du gern?", "Ne tür müzik dinlemeyi seversin?", "Artikelsiz: was für."],
    ["Welchen nimmst du? – Diesen hier.", "Hangisini alıyorsun? – Bunu.", "Zamir olarak."],
    ["Jeden Morgen trinke ich Tee.", "Her sabah çay içerim.", "jeder: Akk. eril -en."],
    ["Diese Schuhe sind zu klein.", "Bu ayakkabılar fazla küçük.", "Çoğul: diese."]
  ],
  cmp: [
    ["welcher / was für ein", [["Welches Auto gehört dir?", "Hangi araba senin?"], ["Was für ein Auto hast du?", "Nasıl bir araban var?"]], "welcher: önündeki seçeneklerden hangisi; was für ein: ne tür."],
    ["dieser Nom. / Akk.", [["Dieser Mantel ist teuer.", "Bu palto pahalı."], ["Ich kaufe diesen Mantel.", "Bu paltoyu alıyorum."]], "der → dieser, den → diesen."]
  ],
  err: [
    ["Ich nehme dieser Mantel.", "Ich nehme diesen Mantel.", "Akk. eril: diesen."],
    ["Welche Termin möchten Sie?", "Welchen Termin möchten Sie?", "der Termin, Akk.: welchen."],
    ["In welche Straße wohnst du?", "In welcher Straße wohnst du?", "Dativ dişil: welcher."],
    ["Was für einen Auto hast du?", "Was für ein Auto hast du?", "das Auto, Akk. nötr: ein."]
  ],
  mem: [["rule", "der → dieser, den → diesen, dem → diesem: artikelin son harfi dies-'in sonuna geçer."], ["image", "welcher vitrindeki ürünlerden birini işaret eder; was für ein katalogdaki türü sorar."]],
  q: [
    gap("___ Termin möchten Sie? (welcher)", "der Termin, Akk.", ["Welchen"], "welchen.", { Welcher: "Akkusativ eril: welchen." }),
    gap("Ich nehme ___ Jacke. (dieser)", "die Jacke, Akk.", ["diese"], "diese."),
    gap("Mit ___ Bus fahre ich jeden Tag. (dieser)", "der Bus, Dat.", ["diesem"], "diesem.", { diesen: "mit Dativ ister: diesem." }),
    gap("In ___ Straße wohnst du? (welcher)", "die Straße, Dat.", ["welcher"], "Dativ dişil: welcher.", { welche: "in + Dativ (konum): welcher." }),
    gap("___ Kleid gefällt dir besser? (welcher)", "das Kleid, Nom.", ["Welches"], "welches."),
    mc("'Nasıl bir araban var?' hangisi?", ["Was für ein Auto hast du?", "Welches Auto hast du?", "Was für einen Auto hast du?"], 0, "Tür: was für ein; Akk. nötr ein.", { 1: "Bu 'hangi araba' (seçeneklerden) demektir.", 2: "Auto nötr: ein." }),
    mc("'Bu ayakkabılar fazla küçük.' hangisi?", ["Diese Schuhe sind zu klein.", "Dieses Schuhe sind zu klein.", "Dieser Schuhe sind zu klein."], 0, "Çoğul: diese."),
    ord("Sıraya koy: Ne tür müzik dinlemeyi seversin?", ["was", "für", "Musik", "hörst", "du", "gern"], ["Was für Musik hörst du gern?"], "was für + artikelsiz."),
    fix("Ich nehme dieser Mantel.", ["Ich nehme diesen Mantel."], "diesen."),
    fix("Welche Termin möchten Sie?", ["Welchen Termin möchten Sie?"], "welchen."),
    tr("Soru sor: hangi kazak? (welcher)", "Ich nehme den blauen Pullover.", ["Welchen Pullover nimmst du?", "Welchen Pullover nehmen Sie?"], "welchen."),
    tl("Her sabah çay içerim.", ["Jeden Morgen trinke ich Tee.", "Ich trinke jeden Morgen Tee."], "jeden."),
    tl("Hangisini alıyorsun? – Bunu. (der Pullover)", ["Welchen nimmst du? – Diesen hier.", "Welchen nimmst du? – Diesen.", "Welchen nimmst du? – Den hier."], "Zamir: welchen / diesen.")
  ],
  prod: [
    ["writing", "Bir mağaza sohbeti yaz: satıcı welcher / was für ein ile soruyor, sen dieser ile cevap veriyorsun.", "Verkäufer: Was für eine Jacke suchen Sie? – Ich suche eine warme Winterjacke. – Welche Farbe möchten Sie? – Diese hier in Blau. Kann ich diese Jacke anprobieren?", "Satıcı: Nasıl bir ceket arıyorsunuz? – Sıcak bir kışlık ceket arıyorum. – Hangi rengi istersiniz? – Şu mavisini. Bu ceketi deneyebilir miyim?", ["was für ein / welcher doğru", "dieser ekleri", "Diyalog düzeni"]],
    ["speaking", "Bir kafede menüye bakıyorsun: arkadaşına hangisini aldığını sor ve kendi seçimini söyle.", "Welchen Kuchen nimmst du? Ich nehme diesen Apfelkuchen. Und was für einen Tee trinkst du? Ich trinke diesen grünen Tee.", "Hangi pastayı alıyorsun? Ben bu elmalı pastayı alıyorum. Sen ne tür çay içiyorsun? Ben bu yeşil çayı içiyorum.", ["welchen / diesen", "was für einen", "Doğal konuşma"]]
  ],
  rev: [["recall", "Hangi randevuyu istersiniz?", "Welchen Termin möchten Sie?"], ["recognition", "Her gün bu otobüsle gidiyorum.", "Mit diesem Bus fahre ich jeden Tag."], ["production", "Nasıl bir araban var?", "Was für ein Auto hast du?"], ["contrast", "Hangi araba senin? / Nasıl bir araban var?", "Welches Auto gehört dir? / Was für ein Auto hast du?"]]
});

L({ id: "A2-20", cv: 3, related: ["A1-15", "A1-13"], src: "Indefinitpronomen",
  sub: ["man", "jemand / niemand", "etwas / nichts", "alle / viele / einige", "jeder"],
  goals: ["man ile genel özne kurar (Hier darf man nicht parken).", "jemand / niemand ve etwas / nichts zamirlerini kullanır.", "alle, viele, einige, jeder ile miktar bildirir ve fiili uyumlu çekimler."],
  rules: [
    ["man", "man genel ya da belirsiz kişidir; fiil üçüncü tekil (er) gibi çekimlenir. Türkçedeki edilgen ya da 'insan' anlamına yakındır.", "man + 3. tekil fiil (man sagt, man ist, man darf)", "man yalnız özne olabilir; Akkusativ'i einen, Dativ'i einem: Das freut einen."],
    ["jemand / niemand / etwas / nichts", "jemand (birisi), niemand (hiç kimse), etwas (bir şey), nichts (hiçbir şey). Konuşmada etwas yerine was.", "Niemand ist da. · Ich habe nichts gesehen.", "niemand ve nichts zaten olumsuzdur; ayrıca nicht eklenmez."],
    ["alle / viele / einige / jeder", "alle (herkes, hepsi), viele (birçok kişi), einige (bazıları) çoğul fiil alır. jeder (herkes, her biri) tekil fiil alır.", "Alle sind da. · Jeder kennt das.", "etwas / nichts + sıfat büyük harf ve -es: etwas Neues, nichts Besonderes."]
  ],
  tables: [["Belirsiz zamirler", ["Zamir", "Türkçe", "Fiil", "Örnek"], [["man", "insan, -ılır", "tekil", "Hier spricht man Deutsch."], ["jemand", "birisi", "tekil", "Jemand hat angerufen."], ["niemand", "hiç kimse", "tekil", "Niemand ist zu Hause."], ["etwas", "bir şey", "–", "Ich möchte etwas trinken."], ["nichts", "hiçbir şey", "–", "Ich habe nichts gehört."], ["alle", "herkes", "çoğul", "Alle sind müde."], ["jeder", "herkes, her biri", "tekil", "Jeder hat ein Handy."], ["viele / einige", "birçok / bazıları", "çoğul", "Viele arbeiten am Samstag."]]]],
  ex: [
    ["Niemand ist zu Hause.", "Evde kimse yok.", "niemand + tekil."],
    ["Hier darf man nicht parken.", "Buraya park edilmez.", "man + darf."],
    ["Jemand hat für dich angerufen.", "Seni biri aradı.", "jemand."],
    ["Möchtest du etwas trinken?", "Bir şey içmek ister misin?", "etwas."],
    ["Ich habe nichts gesehen.", "Hiçbir şey görmedim.", "nichts (nicht yok)."],
    ["Alle sind schon da.", "Herkes zaten burada.", "alle + çoğul."],
    ["Jeder macht Fehler.", "Herkes hata yapar.", "jeder + tekil."],
    ["Wie sagt man das auf Deutsch?", "Bu Almancada nasıl denir?", "man."],
    ["Gibt es etwas Neues?", "Yeni bir şey var mı?", "etwas + Neues."],
    ["Viele Leute arbeiten auch am Samstag.", "Birçok kişi cumartesi de çalışıyor.", "viele."],
    ["Hat jemand einen Stift?", "Kalemi olan var mı? / Birinde kalem var mı?", "jemand."]
  ],
  cmp: [
    ["jemand / niemand", [["Ist jemand da?", "Kimse var mı?"], ["Nein, niemand ist da.", "Hayır, kimse yok."]], "niemand kendisi olumsuz; nicht eklenmez."],
    ["alle / jeder", [["Alle haben ein Handy.", "Herkesin telefonu var."], ["Jeder hat ein Handy.", "Herkesin telefonu var."]], "Anlam yakın; alle çoğul fiil (haben), jeder tekil fiil (hat)."]
  ],
  err: [
    ["Niemand ist nicht zu Hause.", "Niemand ist zu Hause.", "Çift olumsuz yok."],
    ["Ich habe nicht nichts gesehen.", "Ich habe nichts gesehen.", "nichts tek başına yeter."],
    ["Hier dürfen man nicht parken.", "Hier darf man nicht parken.", "man + tekil fiil."],
    ["Jeder haben ein Handy.", "Jeder hat ein Handy.", "jeder + tekil fiil."]
  ],
  mem: [["rule", "man, jeder, jemand, niemand özne olduğunda fiil er gibi üçüncü tekil çekimlenir: man ist, niemand kann, jemand kommt. Zamirlerin kendi hâl biçimleri ayrıdır: man → einen / einem; jemand → jemanden / jemandem (konuşmada eksiz de)."], ["image", "niemand ve nichts kendi içinde 'hayır' taşır: üstüne nicht koyma."]],
  q: [
    gap("___ ist zu Hause. (hiç kimse)", "zamir", ["Niemand"], "niemand."),
    gap("Hier darf ___ nicht parken.", "genel özne", ["man"], "man."),
    gap("Ich habe ___ gesehen. (hiçbir şey)", "zamir", ["nichts"], "nichts.", { "nicht nichts": "Çift olumsuz yok: nichts." }),
    gap("Möchtest du ___ trinken? (bir şey)", "zamir", ["etwas", "was"], "etwas (konuşmada was)."),
    gap("Jeder ___ Fehler. (machen)", "fiil", ["macht"], "jeder + tekil.", { machen: "jeder tekil fiil alır: macht." }),
    mc("'Herkes zaten burada.' hangisi?", ["Alle sind schon da.", "Alle ist schon da.", "Alles sind schon da."], 0, "alle + çoğul.", { 1: "alle çoğul fiil alır.", 2: "alles 'her şey' demektir." }),
    mc("'Yeni bir şey var mı?' hangisi?", ["Gibt es etwas Neues?", "Gibt es etwas neu?", "Gibt es etwas neues?"], 0, "etwas + büyük harf, -es."),
    ord("Sıraya koy: Bu Almancada nasıl denir?", ["wie", "sagt", "man", "das", "auf", "Deutsch"], ["Wie sagt man das auf Deutsch?"], "man + sagt."),
    fix("Niemand ist nicht zu Hause.", ["Niemand ist zu Hause."], "Çift olumsuz yok."),
    fix("Hier dürfen man nicht parken.", ["Hier darf man nicht parken."], "darf."),
    tr("Olumsuz yap (niemand).", "Jemand hat angerufen.", ["Niemand hat angerufen."], "niemand."),
    tl("Kalemi olan var mı?", ["Hat jemand einen Stift?", "Hat jemand einen Kuli?", "Hat jemand einen Kugelschreiber?"], "jemand."),
    tl("Birçok kişi cumartesi de çalışıyor.", ["Viele Leute arbeiten auch am Samstag.", "Viele arbeiten auch am Samstag.", "Viele Leute arbeiten auch samstags."], "viele + çoğul.")
  ],
  prod: [
    ["writing", "Bir iş yerinin kurallarını man ile yaz; jeder ve niemand ile birer cümle ekle.", "Hier muss man pünktlich sein. Man darf im Büro nicht essen. Jeder hat einen eigenen Schrank. Niemand darf ohne Ausweis ins Lager.", "Burada dakik olmak gerekir. Ofiste yemek yenmez. Herkesin kendi dolabı var. Kimse kimliksiz depoya giremez.", ["man + tekil fiil", "jeder / niemand doğru", "Çift olumsuz yok"]],
    ["speaking", "Bir partiden sonra arkadaşına anlat: kim vardı, kimse geldi mi, bir şey oldu mu?", "Fast alle waren da, nur niemand aus meiner Firma. Jemand hat Musik gemacht. Es ist nichts Besonderes passiert, aber es war schön.", "Neredeyse herkes vardı, sadece firmamdan kimse yoktu. Biri müzik çaldı. Özel bir şey olmadı ama güzeldi.", ["alle / niemand / jemand / nichts", "Fiil uyumu", "Doğal anlatım"]]
  ],
  rev: [["recall", "Evde kimse yok.", "Niemand ist zu Hause."], ["recognition", "Buraya park edilmez.", "Hier darf man nicht parken."], ["production", "Hiçbir şey görmedim.", "Ich habe nichts gesehen."], ["contrast", "Kimse var mı? / Hayır, kimse yok.", "Ist jemand da? / Nein, niemand ist da."]]
});
