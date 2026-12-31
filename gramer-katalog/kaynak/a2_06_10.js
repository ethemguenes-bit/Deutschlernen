// A2-06 … A2-10
L({ id: "A2-06", cv: 2, related: ["A1-23", "A1-13", "A2-08"], src: "Personalpronomen: Dativ",
  sub: ["mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen", "Dativ fiilleri", "Dativ edatları", "kalıplar: Wie geht es dir? Das gefällt mir."],
  goals: ["Dativ zamirlerini bütün kişilerde kullanır.", "Dativ isteyen fiil ve edatlardan sonra zamiri doğru seçer (helfen, gefallen, mit, bei).", "Akkusativ ve Dativ zamirlerini ayırt eder (mich / mir, ihn / ihm)."],
  rules: [
    ["Biçimler", "ich → mir, du → dir, er → ihm, sie → ihr, es → ihm, wir → uns, ihr → euch, sie → ihnen, Sie → Ihnen.", "mir · dir · ihm · ihr · ihm · uns · euch · ihnen/Ihnen", "uns ve euch Akkusativ'de de aynı biçimdedir."],
    ["Ne zaman Dativ?", "helfen, danken, gefallen, gehören, schmecken, passen, antworten fiillerinden; mit, bei, von, zu, nach, aus, seit edatlarından sonra; iki nesneli fiillerde alıcı için.", "Kannst du mir helfen? · Ich komme mit dir.", null],
    ["Kalıplar", "Wie geht es dir / Ihnen? Das gefällt mir. Das schmeckt mir. Das tut mir leid. Mir ist kalt.", "Mir ist kalt. (Üşüyorum.)", "Türkçedeki 'bana' çoğu zaman mir'dir: Bana yardım et → Hilf mir! Ama her zaman değil: Bana sor → Frag mich! (fragen + Akkusativ)."]
  ],
  tables: [["Zamirler", ["Nominativ", "Akkusativ", "Dativ"], [["ich", "mich", "mir"], ["du", "dich", "dir"], ["er", "ihn", "ihm"], ["sie", "sie", "ihr"], ["es", "es", "ihm"], ["wir", "uns", "uns"], ["ihr", "euch", "euch"], ["sie / Sie", "sie / Sie", "ihnen / Ihnen"]]]],
  ex: [
    ["Können Sie mir helfen?", "Bana yardım edebilir misiniz?", "helfen + mir."],
    ["Wie geht es dir?", "Nasılsın?", "Kalıp: dir."],
    ["Das Kleid gefällt ihr.", "Elbise onun (kadın) hoşuna gidiyor.", "gefallen + ihr."],
    ["Ich danke Ihnen.", "Size teşekkür ederim.", "danken + Ihnen."],
    ["Gehört das Auto ihm?", "Araba onun mu?", "gehören + ihm."],
    ["Schmeckt euch die Suppe?", "Çorbayı beğendiniz mi?", "schmecken + euch."],
    ["Ich gehe mit ihnen ins Kino.", "Onlarla sinemaya gidiyorum.", "mit + ihnen."],
    ["Mir ist kalt.", "Üşüyorum.", "Kalıp: mir ist …"],
    ["Ich wohne bei ihr.", "Onda (kadının evinde) kalıyorum.", "bei + ihr."],
    ["Das tut mir leid.", "Üzgünüm.", "Kalıp."],
    ["Passt dir der Termin?", "Randevu sana uyar mı?", "passen + dir."]
  ],
  cmp: [
    ["mich / mir", [["Er sieht mich.", "Beni görüyor."], ["Er hilft mir.", "Bana yardım ediyor."]], "sehen Akkusativ, helfen Dativ."],
    ["ihn / ihm", [["Ich kenne ihn.", "Onu tanıyorum."], ["Ich glaube ihm.", "Ona inanıyorum."]], "glauben + kişi Dativ."],
    ["ihr (o kadına) / ihr (siz)", [["Ich gebe ihr das Buch.", "Kitabı ona (kadına) veriyorum."], ["Habt ihr Zeit?", "Vaktiniz var mı?"]], "Aynı biçim: Dativ dişil ihr ve Nominativ ihr (siz). Fiil eki ayırır."]
  ],
  err: [
    ["Kannst du mich helfen?", "Kannst du mir helfen?", "helfen + Dativ."],
    ["Das gefällt mich.", "Das gefällt mir.", "gefallen + Dativ."],
    ["Ich gehe mit ihn.", "Ich gehe mit ihm.", "mit + Dativ."],
    ["Ich bin kalt. (üşümek)", "Mir ist kalt.", "Üşümek: Mir ist kalt. (Ich bin kalt = soğuk biriyim)"]
  ],
  mem: [["rule", "Türkçe 'bana / sana / ona' çoğu zaman mir / dir / ihm-ihr olur: Ich helfe dir. Ama hâli Almanca fiil belirler: Ich frage dich (sana soruyorum: Akkusativ), Ich warte auf dich (seni bekliyorum: edat + Akkusativ). Fiili hâliyle birlikte öğren."], ["sound", "-m ve -r Dativ'in sesi: ihm, dem; ihr, der; mir, dir."]],
  q: [
    gap("Können Sie ___ helfen? (ich)", "Dativ", ["mir"], "helfen + mir.", { mich: "helfen Dativ ister: mir." }),
    gap("Das Kleid gefällt ___. (sie, tekil)", "Dativ", ["ihr"], "gefallen + ihr.", { sie: "gefallen Dativ ister: ihr." }),
    gap("Ich gehe mit ___ ins Kino. (er)", "Dativ", ["ihm"], "mit + ihm.", { ihn: "mit Dativ ister: ihm." }),
    gap("Ich danke ___. (Sie)", "Dativ, resmî", ["Ihnen"], "danken + Ihnen.", { Sie: "danken Dativ ister: Ihnen." }),
    gap("Schmeckt ___ die Suppe? (ihr, çoğul)", "Dativ", ["euch"], "euch."),
    mc("'Üşüyorum.' hangisi?", ["Mir ist kalt.", "Ich bin kalt.", "Mich ist kalt."], 0, "Kalıp: Mir ist kalt.", { 1: "Bu 'soğuk bir insanım' demektir.", 2: "Dativ: mir." }),
    mc("'Randevu sana uyar mı?' hangisi?", ["Passt dir der Termin?", "Passt dich der Termin?", "Passt du der Termin?"], 0, "passen + Dativ."),
    ord("Sıraya koy: Onda kalıyorum. (kadının evinde)", ["ich", "wohne", "bei", "ihr"], ["Ich wohne bei ihr."], "bei + ihr."),
    fix("Kannst du mich helfen?", ["Kannst du mir helfen?"], "mir."),
    fix("Das gefällt mich nicht.", ["Das gefällt mir nicht."], "mir."),
    tr("İsmi zamirle değiştir.", "Ich helfe meiner Mutter.", ["Ich helfe ihr."], "meiner Mutter → ihr."),
    tr("İsmi zamirle değiştir.", "Das Auto gehört meinem Bruder.", ["Das Auto gehört ihm."], "meinem Bruder → ihm."),
    tl("Onlarla sinemaya gidiyorum.", ["Ich gehe mit ihnen ins Kino."], "mit + ihnen.")
  ],
  prod: [
    ["writing", "Bir arkadaşına teşekkür mesajı yaz: mir, dir, ihm/ihr kullan.", "Liebe Selin, danke für das Geschenk! Es gefällt mir sehr. Mein Mann sagt, die Schokolade schmeckt ihm auch. Wie geht es dir? Ich rufe dich am Wochenende an.", "Sevgili Selin, hediye için teşekkürler! Çok hoşuma gitti. Kocam çikolatayı onun da çok sevdiğini söylüyor. Nasılsın? Hafta sonu seni ararım.", ["Dativ zamirleri doğru", "gefallen / schmecken yapısı", "Mesaj düzeni"]],
    ["speaking", "Bir mağazada kıyafet seçiyorsun: beğenini, bedenin uyup uymadığını ve yardım isteğini söyle.", "Die Jacke gefällt mir, aber sie passt mir nicht. Können Sie mir bitte eine Nummer größer bringen?", "Ceket hoşuma gidiyor ama bana olmuyor. Bana bir beden büyüğünü getirebilir misiniz?", ["gefallen / passen + mir", "helfen / bringen + mir", "Nazik ton"]]
  ],
  rev: [["recall", "Bana yardım edebilir misiniz?", "Können Sie mir helfen?"], ["recognition", "Üşüyorum.", "Mir ist kalt."], ["production", "Onlarla sinemaya gidiyorum.", "Ich gehe mit ihnen ins Kino."], ["contrast", "Beni görüyor. / Bana yardım ediyor.", "Er sieht mich. / Er hilft mir."]]
});

L({ id: "A2-07", cv: 3, related: ["A1-23", "A2-06", "A2-10"], src: "Dativ: Artikelwörter und Plural",
  sub: ["dem / der / dem / den", "einem / einer / einem", "meinem / meiner / meinen", "çoğulda -n", "-s ve -n çoğullarında ek yok"],
  goals: ["Belirli, belirsiz ve iyelik artikelini Dativ'de çekimler.", "Dativ çoğulunda isme -n ekler (mit den Kindern) ve istisnaları bilir (den Autos, den Frauen).", "Dativ edatları ve fiillerinde artikeli doğru seçer."],
  rules: [
    ["Artikeller", "Eril ve nötr: dem / einem / meinem. Dişil: der / einer / meiner. Çoğul: den / – / meinen.", "-m (eril, nötr) · -r (dişil) · -n (çoğul)", "Dişil Dativ der, eril Nominativ der ile aynı görünür; bağlamdan ayırt edilir."],
    ["Çoğul -n", "Dativ çoğulda isim de -n alır: die Kinder → mit den Kindern, die Freunde → mit den Freunden.", "den + Nomen-n", "Çoğulu zaten -n ile (die Frauen) ya da -s ile (die Autos) bitenler ek almaz."],
    ["Kelime türleri", "kein, dein, sein, ihr, unser, euer de aynı ekleri alır: keinem, ihrer, unseren.", "mit meinem Bruder · mit meiner Schwester · mit meinen Eltern", "euer ek alınca ortadaki e düşer: eurem, eurer, euren."]
  ],
  tables: [["Dativ", ["", "Eril", "Dişil", "Nötr", "Çoğul"], [["Belirli", "dem Mann", "der Frau", "dem Kind", "den Kindern"], ["Belirsiz", "einem Mann", "einer Frau", "einem Kind", "Kindern"], ["İyelik", "meinem Mann", "meiner Frau", "meinem Kind", "meinen Kindern"], ["Olumsuz", "keinem Mann", "keiner Frau", "keinem Kind", "keinen Kindern"]]]],
  ex: [
    ["Ich spreche mit den Kindern.", "Çocuklarla konuşuyorum.", "Çoğul Dativ: den Kindern."],
    ["Er wohnt bei seinen Eltern.", "Anne ve babasının yanında yaşıyor.", "seinen Eltern (Eltern zaten -n)."],
    ["Ich fahre mit einem Freund nach Berlin.", "Bir arkadaşla Berlin'e gidiyorum.", "einem Freund."],
    ["Sie arbeitet in einer Bäckerei.", "Bir fırında çalışıyor.", "in + einer (konum)."],
    ["Ich gebe meiner Tochter Geld.", "Kızıma para veriyorum.", "meiner Tochter."],
    ["Wir helfen unseren Nachbarn.", "Komşularımıza yardım ediyoruz.", "unseren Nachbarn."],
    ["Das Spielzeug gehört den Kindern.", "Oyuncak çocuklara ait.", "den Kindern."],
    ["Ich komme gerade von der Arbeit.", "İşten geliyorum.", "von der."],
    ["Mit den Autos gibt es Probleme.", "Arabalarla ilgili sorunlar var.", "-s çoğulu: ek yok."],
    ["Er schreibt seinen Freunden eine Nachricht.", "Arkadaşlarına bir mesaj yazıyor.", "seinen Freunden."],
    ["Ich telefoniere mit keinem Kunden mehr.", "Artık hiçbir müşteriyle telefonda konuşmuyorum.", "keinem."]
  ],
  cmp: [
    ["Nominativ çoğul / Dativ çoğul", [["Die Kinder spielen.", "Çocuklar oynuyor."], ["Ich spiele mit den Kindern.", "Çocuklarla oynuyorum."]], "Dativ çoğulda artikel den, isim -n."],
    ["Akkusativ / Dativ", [["Ich besuche meinen Bruder.", "Kardeşimi ziyaret ediyorum."], ["Ich helfe meinem Bruder.", "Kardeşime yardım ediyorum."]], "meinen (Akk.) / meinem (Dat.): son harf farkı."]
  ],
  err: [
    ["mit den Kinder", "mit den Kindern", "Dativ çoğulda isim -n alır."],
    ["Ich helfe meinen Bruder.", "Ich helfe meinem Bruder.", "helfen + Dativ eril: meinem."],
    ["Ich wohne bei meine Eltern.", "Ich wohne bei meinen Eltern.", "bei + Dativ çoğul: meinen."],
    ["mit den Autosn", "mit den Autos", "-s çoğulunda ek yok."]
  ],
  mem: [["rule", "Dativ'de -m, -r, -n: deM, deR, deN; çoğulda isim de -n alır."], ["image", "Dativ çoğulu çift -n taşır: deN KinderN."]],
  q: [
    gap("Ich spreche mit den ___. (Kind, çoğul)", "Dativ çoğul", ["Kindern"], "-n.", { Kinder: "Dativ çoğulda isim -n alır." }),
    gap("Ich helfe ___ Bruder. (mein)", "Dativ eril", ["meinem"], "meinem.", { meinen: "helfen Dativ ister: meinem." }),
    gap("Sie arbeitet in ___ Bäckerei. (ein)", "Dativ dişil", ["einer"], "einer."),
    gap("Wir helfen ___ Nachbarn. (unser, çoğul)", "Dativ çoğul", ["unseren"], "unseren."),
    gap("Ich gebe ___ Tochter Geld. (mein)", "Dativ dişil", ["meiner"], "meiner.", { meine: "Alıcı Dativ: meiner." }),
    mc("'Arabalarla ilgili sorunlar var.' hangisi?", ["Mit den Autos gibt es Probleme.", "Mit den Autosn gibt es Probleme.", "Mit die Autos gibt es Probleme."], 0, "-s çoğulu ek almaz; artikel den."),
    mc("Hangisi doğru?", ["Er wohnt bei seinen Eltern.", "Er wohnt bei seine Eltern.", "Er wohnt bei seinem Eltern."], 0, "Dativ çoğul: seinen."),
    ord("Sıraya koy: Arkadaşlarına bir mesaj yazıyor.", ["er", "schreibt", "seinen", "Freunden", "eine", "Nachricht"], ["Er schreibt seinen Freunden eine Nachricht."], "Dativ çoğul + Akk."),
    fix("Ich spiele mit den Kinder.", ["Ich spiele mit den Kindern."], "Kindern."),
    fix("Ich wohne bei meine Eltern.", ["Ich wohne bei meinen Eltern."], "meinen."),
    tr("Yalnız Dativ ismini çoğul yap.", "Ich spreche mit dem Kollegen.", ["Ich spreche mit den Kollegen."], "Kollegen zaten -n ile biter."),
    tr("Yalnız Dativ ismini çoğul yap.", "Das Buch gehört dem Kind.", ["Das Buch gehört den Kindern."], "den Kindern."),
    tl("Bir arkadaşla Berlin'e gidiyorum.", ["Ich fahre mit einem Freund nach Berlin.", "Ich fahre mit einer Freundin nach Berlin."], "einem / einer.")
  ],
  prod: [
    ["writing", "Kiminle neler yapıyorsun? Beş cümle, her birinde Dativ (mit meinem …, bei meiner …, den Kindern …).", "Am Wochenende gehe ich mit meinen Kindern in den Park. Mit meinem Mann koche ich gern. Ich telefoniere oft mit meiner Schwester. Meinen Eltern helfe ich im Garten. Bei meinen Freunden fühle ich mich wohl.", "Hafta sonu çocuklarımla parka giderim. Kocamla yemek yapmayı severim. Kız kardeşimle sık sık telefonlaşırım. Anneme babama bahçede yardım ederim. Arkadaşlarımın yanında kendimi iyi hissederim.", ["Dativ artikelleri", "Çoğulda -n", "Beş cümle"]],
    ["speaking", "Ailenden birine hediye seç: kime ne vereceğini ve neden söyle.", "Ich schenke meiner Mutter eine Tasche, denn ihre alte Tasche ist kaputt. Meinem Vater gebe ich ein Buch, und den Kindern kaufe ich Spiele.", "Anneme bir çanta hediye ediyorum çünkü eski çantası bozuk. Babama bir kitap veriyorum, çocuklara oyun alıyorum.", ["Dativ alıcı", "Çoğul -n", "denn + V2"]]
  ],
  rev: [["recall", "Çocuklarla konuşuyorum.", "Ich spreche mit den Kindern."], ["recognition", "Anne ve babasının yanında yaşıyor.", "Er wohnt bei seinen Eltern."], ["production", "Kızıma para veriyorum.", "Ich gebe meiner Tochter Geld."], ["contrast", "Kardeşimi ziyaret ediyorum. / Kardeşime yardım ediyorum.", "Ich besuche meinen Bruder. / Ich helfe meinem Bruder."]]
});

L({ id: "A2-08", cv: 4, related: ["A2-06", "A2-07", "A2-27"], src: "Verben mit Dativ- und Akkusativobjekt",
  sub: ["geben, schenken, zeigen, schicken, erklären, bringen", "kişi Dativ, şey Akkusativ", "iki isim: Dativ önce", "Akkusativ zamir: önce"],
  goals: ["İki nesneli fiillerde kişiyi Dativ'e, şeyi Akkusativ'e koyar.", "İki isim nesnede genellikle Dativ'i önce koyar (Ich gebe dem Kind den Ball).", "Akkusativ bir zamir olduğunda onu öne alır (Ich gebe ihn dem Kind / Ich gebe ihn ihm)."],
  rules: [
    ["Kim, ne?", "Bir şey verme, gösterme, gönderme, açıklama fiillerinde: kime? → Dativ, ne? → Akkusativ.", "geben + Dativ (Person) + Akkusativ (Sache)", "Fiiller: geben, schenken, zeigen, schicken, bringen, erklären, empfehlen, kaufen, leihen, erzählen."],
    ["İki isim", "İki nesne de isimse sıra çoğunlukla Dativ – Akkusativ: Ich gebe dem Kind den Ball.", "Dativ-Nomen + Akkusativ-Nomen", "Yeni bilgi sona gider; vurgu için sıra değişebilir."],
    ["Zamir", "Akkusativ zamirse önce gelir: Ich gebe ihn dem Kind. İkisi de zamirse: Akkusativ – Dativ: Ich gebe ihn ihm.", "Akk.-Pronomen + Dativ", "Yalnız Dativ zamirse o önce gelir: Ich gebe ihm den Ball."]
  ],
  tables: [["Sıra", ["Durum", "Örnek"], [["İki isim", "Ich gebe dem Kind den Ball."], ["Dativ zamir", "Ich gebe ihm den Ball."], ["Akkusativ zamir", "Ich gebe ihn dem Kind."], ["İkisi de zamir", "Ich gebe ihn ihm."]], "Kısaca (nötr, vurgusuz sıra): zamirler önce; iki zamirde Akkusativ önce. Vurgu ve bağlam başka sıralara izin verebilir."]],
  ex: [
    ["Ich gebe dir das Buch.", "Kitabı sana veriyorum.", "dir (Dat.) + das Buch (Akk.)."],
    ["Er zeigt den Gästen die Wohnung.", "Misafirlere daireyi gösteriyor.", "İki isim: Dativ önce."],
    ["Kannst du mir das erklären?", "Bunu bana açıklayabilir misin?", "mir + das."],
    ["Ich schicke meiner Mutter ein Paket.", "Anneme bir paket gönderiyorum.", "meiner Mutter + ein Paket."],
    ["Wir schenken ihm einen Gutschein.", "Ona bir alışveriş çeki hediye ediyoruz.", "ihm + einen Gutschein."],
    ["Das Buch? Ich gebe es dir morgen.", "Kitap mı? Onu sana yarın veririm.", "Akk. zamir önce: es dir."],
    ["Bringen Sie mir bitte die Rechnung.", "Lütfen bana hesabı getirin.", "mir + die Rechnung."],
    ["Die Lehrerin erklärt den Schülern die Regel.", "Öğretmen öğrencilere kuralı açıklıyor.", "den Schülern + die Regel."],
    ["Der Schlüssel? Ich habe ihn dem Hausmeister gegeben.", "Anahtar mı? Onu kapıcıya verdim.", "ihn + dem Hausmeister."],
    ["Kannst du mir dein Fahrrad leihen?", "Bisikletini bana ödünç verebilir misin?", "leihen."],
    ["Ich zeige es ihr.", "Onu ona gösteriyorum.", "İki zamir: Akk. önce."]
  ],
  cmp: [
    ["Dativ zamir / Akkusativ zamir", [["Ich gebe ihm den Ball.", "Topu ona veriyorum."], ["Ich gebe ihn dem Kind.", "Onu çocuğa veriyorum."]], "Hangisi zamirse o öne gelir."],
    ["İki isim / iki zamir", [["Ich gebe dem Kind den Ball.", "Çocuğa topu veriyorum."], ["Ich gebe ihn ihm.", "Onu ona veriyorum."]], "İsimlerde Dativ önce; zamirlerde Akkusativ önce."]
  ],
  err: [
    ["Ich gebe das Kind den Ball.", "Ich gebe dem Kind den Ball.", "Alıcı Dativ: dem Kind."],
    ["Ich gebe dir es.", "Ich gebe es dir.", "Akkusativ zamir önce."],
    ["Er zeigt die Wohnung den Gästen. (nötr sıra)", "Er zeigt den Gästen die Wohnung.", "İki isimde Dativ genelde önce; diğeri vurgu sırası."],
    ["Kannst du mich das erklären?", "Kannst du mir das erklären?", "Alıcı Dativ: mir."]
  ],
  mem: [["rule", "Nötr sırada kısa olan önce: vurgusuz zamir isimden önce; iki zamirde es / ihn / sie önce. Bu, vurgusuz cümle için temel sıradır."], ["image", "Kişi (Dativ) eli açık bekler, şey (Akkusativ) eline konur: dem Kind → den Ball."]],
  q: [
    gap("Ich gebe ___ Kind den Ball.", "alıcı, nötr", ["dem"], "Dativ: dem.", { das: "Alıcı Dativ'de: dem Kind." }),
    gap("Kannst du ___ das erklären? (ich)", "alıcı", ["mir"], "Dativ: mir.", { mich: "Alıcı Dativ'de: mir." }),
    gap("Ich schicke ___ Mutter ein Paket. (mein)", "alıcı, dişil", ["meiner"], "meiner."),
    gap("Das Buch? Ich gebe ___ dir morgen.", "das Buch → zamir", ["es"], "Akk. zamir: es."),
    mc("Nötr (vurgusuz) sıra hangisi?", ["Ich gebe es dir.", "Ich gebe dir es.", "Ich es gebe dir."], 0, "Akkusativ zamir önce.", { 1: "İki zamirde Akkusativ önce gelir.", 2: "Fiil ikinci öğe." }),
    mc("Nötr (vurgusuz) sıra hangisi?", ["Ich gebe ihn dem Kind.", "Ich gebe dem Kind ihn.", "Ich gebe ihm dem Kind."], 0, "Akk. zamir isimden önce."),
    ord("Sıraya koy: Misafirlere daireyi gösteriyor.", ["er", "zeigt", "den", "Gästen", "die", "Wohnung"], ["Er zeigt den Gästen die Wohnung."], "Dativ önce."),
    ord("Sıraya koy: Lütfen bana hesabı getirin.", ["bringen", "Sie", "mir", "bitte", "die", "Rechnung"], ["Bringen Sie mir bitte die Rechnung."], "mir + die Rechnung."),
    fix("Ich gebe dir es morgen.", ["Ich gebe es dir morgen."], "es dir."),
    fix("Ich gebe das Kind den Ball.", ["Ich gebe dem Kind den Ball."], "dem Kind."),
    tr("Akkusativ nesneyi zamirle değiştir.", "Ich gebe dem Kind den Ball.", ["Ich gebe ihn dem Kind."], "ihn önce."),
    tr("İki nesneyi de zamirle değiştir.", "Ich zeige meiner Schwester das Foto.", ["Ich zeige es ihr."], "es ihr."),
    tl("Bisikletini bana ödünç verebilir misin?", ["Kannst du mir dein Fahrrad leihen?", "Kannst du mir dein Rad leihen?", "Könntest du mir dein Fahrrad leihen?", "Leihst du mir dein Fahrrad?", "Kannst du mir dein Fahrrad ausleihen?"], "mir + dein Fahrrad.")
  ],
  prod: [
    ["writing", "Bir doğum günü için kime ne hediye ettiğini ve kimin sana ne verdiğini yaz (beş cümle).", "Zu meinem Geburtstag hat mir meine Frau eine Uhr geschenkt. Meine Kinder haben mir ein Bild gemalt. Ich habe den Gästen Kuchen gegeben. Meine Schwester hat mir ein Buch geschickt.", "Doğum günümde karım bana bir saat hediye etti. Çocuklarım bana bir resim yaptı. Misafirlere pasta verdim. Kız kardeşim bana bir kitap gönderdi.", ["Dativ + Akkusativ", "Sıra doğru", "Perfekt"]],
    ["speaking", "Bir iş arkadaşından yardım iste: bir şeyi sana açıklamasını, göstermesini ve göndermesini rica et.", "Kannst du mir bitte das Programm erklären? Zeig mir bitte, wo die Datei ist. Und kannst du sie mir per E-Mail schicken?", "Bana programı açıklayabilir misin? Dosyanın nerede olduğunu göster. Bana e-postayla gönderebilir misin?", ["mir + Akk.", "sie mir (zamir sırası)", "Nazik ton"]]
  ],
  rev: [["recall", "Kitabı sana veriyorum.", "Ich gebe dir das Buch."], ["recognition", "Misafirlere daireyi gösteriyor.", "Er zeigt den Gästen die Wohnung."], ["production", "Kitap mı? Onu sana yarın veririm.", "Das Buch? Ich gebe es dir morgen."], ["contrast", "Topu ona veriyorum. / Onu çocuğa veriyorum.", "Ich gebe ihm den Ball. / Ich gebe ihn dem Kind."]]
});

L({ id: "A2-09", cv: 3, related: ["A1-12", "A2-10", "A2-14"], src: "Präpositionen mit Akkusativ",
  sub: ["durch, für, gegen, ohne, um", "bis", "birleşme: fürs, ums, durchs", "zamirlerle: für dich, ohne mich"],
  goals: ["durch, für, gegen, ohne, um edatlarından sonra Akkusativ kullanır.", "Bu edatların temel anlamlarını bilir (için, -siz, -e karşı, içinden, etrafında / saat).", "bis'i zaman ve yer için kullanır (bis Montag, bis Köln)."],
  rules: [
    ["Akkusativ edatları", "durch (içinden, aracılığıyla), für (için), gegen (-e karşı, sularında), ohne (-sız), um (etrafında; saat).", "Präposition + Akkusativ", "Hafıza: DOGFU (durch, ohne, gegen, für, um)."],
    ["Biçimler", "Eril artikel değişir: für den Mann, ohne meinen Sohn. Dişil, nötr ve çoğul Nominativ gibi görünür.", "für den / einen / meinen", "Birleşmeler: fürs (für das), ums (um das), durchs (durch das) hem konuşmada hem yazıda standarttır. Artikel vurgulanıyor ya da işaret ediyorsa ayrı yazılır: für das Kind (o çocuk için), das dort steht."],
    ["bis", "bis zaman ve yer bildirir; artikelsiz isimle doğrudan kullanılır: bis Montag, bis Köln. Artikelli isimle çoğu zaman bis zu / bis in: bis zum Bahnhof.", "bis + zaman / yer", "ohne çoğu zaman artikelsiz: ohne Zucker, ohne Probleme."]
  ],
  tables: [["Akkusativ edatları", ["Edat", "Anlam", "Örnek"], [["durch", "içinden, boyunca", "Wir gehen durch den Park."], ["für", "için", "Das ist für meinen Bruder."], ["gegen", "-e karşı; sularında", "Er ist gegen den Plan. · gegen acht Uhr"], ["ohne", "-sız / -siz", "Ich trinke Kaffee ohne Zucker."], ["um", "etrafında; saat", "um den Tisch · um acht Uhr"], ["bis", "-e kadar", "bis Montag · bis Köln"]]]],
  ex: [
    ["Das ist für meinen Bruder.", "Bu kardeşim için.", "für + meinen."],
    ["Wir gehen durch den Park.", "Parkın içinden geçiyoruz.", "durch + den."],
    ["Ich trinke Kaffee ohne Zucker.", "Kahveyi şekersiz içiyorum.", "ohne + artikelsiz."],
    ["Er ist gegen den Plan.", "Plana karşı.", "gegen + den."],
    ["Wir sitzen um den Tisch.", "Masanın etrafında oturuyoruz.", "um + den."],
    ["Der Unterricht beginnt um acht Uhr.", "Ders saat sekizde başlıyor.", "um + saat."],
    ["Ohne dich gehe ich nicht.", "Sensiz gitmem.", "ohne + dich."],
    ["Ich komme gegen sieben.", "Yedi sularında gelirim.", "gegen: yaklaşık saat."],
    ["Der Zug fährt bis Köln.", "Tren Köln'e kadar gidiyor.", "bis + şehir."],
    ["Danke für deine Hilfe!", "Yardımın için teşekkürler!", "für + deine."],
    ["Das Auto ist gegen einen Baum gefahren.", "Araba bir ağaca çarptı.", "gegen: çarpma."]
  ],
  cmp: [
    ["für den / mit dem", [["Das Geschenk ist für den Lehrer.", "Hediye öğretmen için."], ["Ich spreche mit dem Lehrer.", "Öğretmenle konuşuyorum."]], "für Akkusativ (den), mit Dativ (dem)."],
    ["um / gegen + saat", [["Ich komme um acht.", "Sekizde gelirim."], ["Ich komme gegen acht.", "Sekiz sularında gelirim."]], "um kesin saat, gegen yaklaşık saat."]
  ],
  err: [
    ["Das ist für meinem Bruder.", "Das ist für meinen Bruder.", "für + Akkusativ."],
    ["Ohne mir gehe ich nicht.", "Ohne mich gehe ich nicht.", "ohne + Akkusativ."],
    ["Wir gehen durch dem Park.", "Wir gehen durch den Park.", "durch + Akkusativ."],
    ["Danke für deiner Hilfe.", "Danke für deine Hilfe.", "für + Akkusativ dişil: deine."]
  ],
  mem: [["rule", "DOGFU: durch, ohne, gegen, für, um: hepsi Akkusativ."], ["image", "für bir hediye paketi: 'für den …' etiketi eril alıcıda -n taşır."]],
  q: [
    gap("Das ist für ___ Bruder. (mein)", "für + eril", ["meinen"], "Akkusativ: meinen.", { meinem: "für Akkusativ ister: meinen." }),
    gap("Wir gehen durch ___ Park.", "der Park", ["den"], "durch + den.", { dem: "durch Akkusativ ister: den." }),
    gap("Ohne ___ gehe ich nicht. (du)", "zamir", ["dich"], "ohne + dich.", { dir: "ohne Akkusativ ister: dich." }),
    gap("Danke für ___ Hilfe! (dein)", "die Hilfe", ["deine"], "deine."),
    gap("Ich komme ___ sieben, vielleicht etwas später.", "yaklaşık saat", ["gegen"], "gegen: sularında.", { um: "um kesin saattir; burada yaklaşık: gegen." }),
    mc("'Kahveyi şekersiz içiyorum.' hangisi?", ["Ich trinke Kaffee ohne Zucker.", "Ich trinke Kaffee mit keinem Zucker.", "Ich trinke Kaffee ohne keinen Zucker."], 0, "ohne + artikelsiz."),
    mc("'Masanın etrafında oturuyoruz.' hangisi?", ["Wir sitzen um den Tisch.", "Wir sitzen um dem Tisch.", "Wir sitzen um der Tisch."], 0, "um + Akkusativ."),
    ord("Sıraya koy: Tren Köln'e kadar gidiyor.", ["der", "Zug", "fährt", "bis", "Köln"], ["Der Zug fährt bis Köln."], "bis + şehir."),
    fix("Das ist für meinem Bruder.", ["Das ist für meinen Bruder."], "meinen."),
    fix("Wir gehen durch dem Park.", ["Wir gehen durch den Park."], "den."),
    tr("Olumsuz anlamla yaz: 'mit' yerine 'ohne'.", "Ich fahre mit meinem Mann.", ["Ich fahre ohne meinen Mann."], "ohne + Akkusativ: meinen."),
    tl("Plana karşı.", ["Er ist gegen den Plan.", "Sie ist gegen den Plan."], "gegen + den."),
    tl("Yardımın için teşekkürler!", ["Danke für deine Hilfe!", "Vielen Dank für deine Hilfe!"], "für + deine.")
  ],
  prod: [
    ["writing", "Bir doğum günü hazırlığı: kimin için ne aldın, kimsiz yapamazsın, ne zaman başlıyor? für, ohne, um, gegen kullan.", "Ich habe einen Kuchen für meine Tochter gekauft. Die Party beginnt um drei. Ohne meine Schwester schaffe ich das nicht, sie kommt gegen zwei und hilft mir.", "Kızım için bir pasta aldım. Parti üçte başlıyor. Kız kardeşim olmadan yapamam, iki sularında gelip bana yardım edecek.", ["Akkusativ edatları", "Eril/dişil ekler", "um / gegen farkı"]],
    ["speaking", "Kafede sipariş ver: şekersiz/sütsüz bir şey iste, kimin için olduğunu söyle.", "Einen Tee ohne Zucker, bitte. Und einen Kakao für meinen Sohn, aber ohne Sahne.", "Şekersiz bir çay lütfen. Bir de oğlum için kakao, ama kremasız.", ["ohne + artikelsiz", "für + meinen", "Nazik sipariş"]]
  ],
  rev: [["recall", "Bu kardeşim için.", "Das ist für meinen Bruder."], ["recognition", "Parkın içinden geçiyoruz.", "Wir gehen durch den Park."], ["production", "Sensiz gitmem.", "Ohne dich gehe ich nicht."], ["contrast", "Sekizde gelirim. / Sekiz sularında gelirim.", "Ich komme um acht. / Ich komme gegen acht."]]
});

L({ id: "A2-10", cv: 4, related: ["A2-07", "A1-24", "A2-11"], src: "Präpositionen mit Dativ",
  sub: ["aus, bei, mit, nach, seit, von, zu", "außer, gegenüber", "birleşmeler: beim, vom, zum, zur", "seit + Präsens"],
  goals: ["aus, außer, bei, mit, nach, seit, von, zu, gegenüber'den sonra Dativ kullanır.", "Birleşmeleri (beim, vom, zum, zur) doğru yazar.", "seit ile hâlâ süren durumu Präsens'te anlatır (Ich wohne seit zwei Jahren hier)."],
  rules: [
    ["Dativ edatları", "aus (-den, içinden), außer (-den başka), bei (yanında, -de), mit (ile), nach (sonra; -e: şehir), seit (-den beri), von (-den; -in), zu (-e), gegenüber (karşısında).", "Präposition + Dativ", "Hafıza: aus-bei-mit-nach-seit-von-zu (+ außer, gegenüber). gegenüber zamirden sonra gelir: mir gegenüber."],
    ["Birleşmeler", "bei dem → beim, von dem → vom, zu dem → zum, zu der → zur.", "beim Arzt · vom Bahnhof · zum Markt · zur Post", "Vurgu varsa birleşmez: Ich gehe zu dem Arzt, den du kennst."],
    ["seit", "seit bir başlangıç noktası ve o noktadan bu yana geçen süreyi bildirir. Bugün de süren durum için Almancada çoğu zaman Präsens kullanılır (Türkçe '-den beri … -yor'). seit zamanı kendisi belirlemez: o zamandan beri olmayan ya da biten olaylar geçmiş zamanla da anlatılır: Seit gestern habe ich nichts gegessen.", "Ich wohne seit 2020 in Köln.", "Türkçedeki '-dir' / '-den beri'. Hâlâ orada oturuyorsan Ich habe seit … gewohnt yanlış anlam verir; doğru: Ich wohne seit … ."]
  ],
  tables: [["Dativ edatları", ["Edat", "Anlam", "Örnek"], [["aus", "-den (köken, içinden)", "aus dem Haus, aus der Türkei"], ["außer", "-den başka", "außer meinem Bruder"], ["bei", "yanında, -de", "beim Arzt, bei Siemens"], ["mit", "ile", "mit dem Bus"], ["nach", "sonra; -e (şehir)", "nach dem Essen, nach Berlin"], ["seit", "-den beri", "seit einem Jahr"], ["von", "-den; -in", "vom Bahnhof, das Auto von meinem Vater"], ["zu", "-e (kişi, kurum)", "zum Arzt, zur Schule"], ["gegenüber", "karşısında", "gegenüber dem Bahnhof"]]]],
  ex: [
    ["Ich fahre mit dem Bus.", "Otobüsle gidiyorum.", "mit + dem."],
    ["Ich wohne seit zwei Jahren hier.", "İki yıldır burada oturuyorum.", "seit + Präsens; Jahren: Dativ çoğul."],
    ["Nach dem Essen trinken wir Tee.", "Yemekten sonra çay içiyoruz.", "nach: sonra."],
    ["Er arbeitet bei einer Bank.", "Bir bankada çalışıyor.", "bei + işyeri."],
    ["Sie kommt aus dem Supermarkt.", "Süpermarketten çıkıyor.", "aus: içinden."],
    ["Außer meinem Bruder sind alle da.", "Kardeşim dışında herkes burada.", "außer + Dativ."],
    ["Die Apotheke ist gegenüber dem Bahnhof.", "Eczane istasyonun karşısında.", "gegenüber + Dativ."],
    ["Das ist das Auto von meinem Vater.", "Bu babamın arabası.", "von: sahiplik (konuşmada)."],
    ["Ich gehe zur Post.", "Postaneye gidiyorum.", "zu + der → zur."],
    ["Wir kommen gerade vom Arzt.", "Doktordan geliyoruz.", "von + dem → vom."],
    ["Seit einer Woche regnet es.", "Bir haftadır yağmur yağıyor.", "seit + einer."]
  ],
  cmp: [
    ["seit / vor", [["Ich wohne seit drei Jahren hier.", "Üç yıldır burada oturuyorum."], ["Ich bin vor drei Jahren hierhergekommen.", "Üç yıl önce buraya geldim."]], "seit başlangıç ve süre (süren durumda çoğu zaman Präsens); vor geçmişteki bir an (Perfekt)."],
    ["aus / von", [["Ich komme aus der Türkei.", "Türkiye'denim."], ["Ich komme von der Arbeit.", "İşten geliyorum."]], "aus köken ya da içinden; von bir yerden/kişiden dönüş."]
  ],
  err: [
    ["Ich fahre mit den Bus.", "Ich fahre mit dem Bus.", "mit + Dativ."],
    ["Ich habe seit zwei Jahren hier gewohnt. (hâlâ oturuyorum)", "Ich wohne seit zwei Jahren hier.", "seit + Präsens."],
    ["seit zwei Jahre", "seit zwei Jahren", "Dativ çoğulda -n."],
    ["Ich gehe zu die Post.", "Ich gehe zur Post.", "zu + Dativ dişil: zur."]
  ],
  mem: [["rule", "aus-bei-mit-nach-seit-von-zu: bir melodiyle tekrarla; hepsi Dativ."], ["image", "seit bir köprü: geçmişten bugüne uzanır. Durum bugün de sürüyorsa fiil çoğu zaman bugünde (Präsens) kalır."]],
  q: [
    gap("Ich fahre mit ___ Bus.", "der Bus", ["dem"], "mit + dem.", { den: "mit Dativ ister: dem." }),
    gap("Ich wohne seit zwei ___ hier. (Jahr, çoğul)", "Dativ çoğul", ["Jahren"], "-n.", { Jahre: "seit + Dativ çoğul: Jahren." }),
    gap("Er arbeitet bei ___ Bank. (ein)", "die Bank", ["einer"], "einer."),
    gap("___ meinem Bruder sind alle da.", "-den başka", ["Außer"], "außer + Dativ."),
    gap("Ich gehe ___ Post.", "zu + der", ["zur"], "zur."),
    mc("'İki yıldır burada oturuyorum.' hangisi?", ["Ich wohne seit zwei Jahren hier.", "Ich habe seit zwei Jahren hier gewohnt.", "Ich wohne vor zwei Jahren hier."], 0, "seit + Präsens.", { 1: "Bu, artık orada oturmadığını düşündürür.", 2: "vor 'önce' demektir." }),
    mc("'Eczane istasyonun karşısında.'", ["Die Apotheke ist gegenüber dem Bahnhof.", "Die Apotheke ist gegenüber den Bahnhof.", "Die Apotheke ist gegenüber der Bahnhof."], 0, "gegenüber + Dativ."),
    ord("Sıraya koy: Yemekten sonra çay içiyoruz.", ["nach", "dem", "Essen", "trinken", "wir", "Tee"], ["Nach dem Essen trinken wir Tee.", "Wir trinken nach dem Essen Tee."], "nach + Dativ; fiil ikinci."),
    fix("Ich fahre mit den Bus.", ["Ich fahre mit dem Bus."], "dem."),
    fix("Ich gehe zu die Post.", ["Ich gehe zur Post."], "zur."),
    tr("seit ile yaz: (2019'dan beri / hâlâ)", "Ich lerne Deutsch. (2019)", ["Ich lerne seit 2019 Deutsch.", "Seit 2019 lerne ich Deutsch.", "Ich lerne Deutsch seit 2019."], "seit + Präsens."),
    tl("Bu babamın arabası.", ["Das ist das Auto von meinem Vater.", "Das ist das Auto meines Vaters.", "Das ist Vaters Auto."], "von + Dativ (Genitiv da doğru)."),
    tl("Bir haftadır yağmur yağıyor.", ["Seit einer Woche regnet es.", "Es regnet seit einer Woche."], "seit + einer.")
  ],
  prod: [
    ["writing", "Kendini tanıt: nereden geldin, ne zamandan beri buradasın, kiminle oturuyorsun, işe neyle gidiyorsun?", "Ich komme aus dem Irak. Seit vier Jahren wohne ich in Hannover. Ich wohne mit meiner Frau und unseren Kindern zusammen. Ich arbeite bei einer Logistikfirma und fahre jeden Tag mit der Straßenbahn zur Arbeit.", "Irak'tan geliyorum. Dört yıldır Hannover'de oturuyorum. Karım ve çocuklarımızla birlikte oturuyorum. Bir lojistik firmasında çalışıyorum ve her gün işe tramvayla gidiyorum.", ["aus / seit / mit / bei / zu", "Dativ ekleri", "seit + Präsens"]],
    ["speaking", "Yeni bir komşuya yakındaki yerleri Dativ edatlarıyla (gegenüber, nach, von) tarif et.", "Die Bäckerei ist gegenüber dem Rathaus. Nach der Kreuzung kommt die Apotheke. Vom Bahnhof sind es nur fünf Minuten zu Fuß.", "Fırın belediyenin karşısında. Kavşaktan sonra eczane geliyor. İstasyondan yürüyerek sadece beş dakika.", ["Dativ edatları", "Birleşmeler", "Anlaşılır tarif"]]
  ],
  rev: [["recall", "Otobüsle gidiyorum.", "Ich fahre mit dem Bus."], ["recognition", "İki yıldır burada oturuyorum.", "Ich wohne seit zwei Jahren hier."], ["production", "Kardeşim dışında herkes burada.", "Außer meinem Bruder sind alle da."], ["contrast", "Üç yıldır burada oturuyorum. / Üç yıl önce buraya geldim.", "Ich wohne seit drei Jahren hier. / Ich bin vor drei Jahren hierhergekommen."]]
});
