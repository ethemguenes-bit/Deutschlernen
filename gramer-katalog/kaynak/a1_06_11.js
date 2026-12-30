// A1-06 … A1-11
L({ id: "A1-06", cv: 3, related: ["A1-05", "A1-07"], src: "Interrogativsätze: W-Fragen",
  sub: ["wer, was, wo, wohin, woher", "wann, wie, warum", "wie viel / wie viele", "soru sözcüğü + fiil + özne"],
  goals: ["Sık soru sözcüklerini anlamlarıyla tanır.", "W-sorusunu soru öğesi + çekimli fiil + diğer öğeler sırasıyla kurar; soru öğesi özne değilse özne çoğunlukla fiilden sonra gelir (Wo wohnst du? · Wer kommt? · Wie viele Kinder hast du?).", "wo / wohin / woher ve wie viel / wie viele ayrımını yapar."],
  rules: [
    ["Sıra", "W-sorusunda soru öğesi başta, çekimli fiil ikinci öğededir. Soru öğesi özne değilse özne genellikle fiilden sonra gelir: Wo wohnst du? Wer ve was özneyi soruyorsa ayrı bir özne yoktur: Wer kommt?", "W-Wort + finites Verb + …? (Wo wohnst du? · Wer kommt?)", "Türkçede soru sözcüğü cümlenin ortasında olabilir (Nerede oturuyorsun?); Almancada başa gelir."],
    ["Yer soruları", "wo? nerede (konum), wohin? nereye (yön), woher? nereden (köken).", "Wo wohnst du? · Wohin fährst du? · Woher kommst du?", "Konuşmada wohin ayrılabilir: Wo fährst du hin?"],
    ["Diğerleri", "wer? kim, was? ne, wann? ne zaman, wie? nasıl, warum? neden, wie viel? ne kadar (sayılamayan), wie viele? kaç tane (sayılabilen, çoğul).", "Wie viel Geld? · Wie viele Kinder?", "Konuşmada wie viel çoğulla da duyulur; yazıda wie viele önerilir."]
  ],
  tables: [["Soru sözcükleri", ["Almanca", "Türkçe", "Örnek"], [["wer", "kim", "Wer ist das?"], ["was", "ne", "Was machst du?"], ["wo", "nerede", "Wo wohnst du?"], ["wohin", "nereye", "Wohin fährst du?"], ["woher", "nereden", "Woher kommst du?"], ["wann", "ne zaman", "Wann beginnt der Kurs?"], ["wie", "nasıl", "Wie geht es dir?"], ["warum", "neden", "Warum lernst du Deutsch?"], ["wie viel / wie viele", "ne kadar / kaç", "Wie viele Kinder hast du?"]]]],
  ex: [
    ["Wo wohnst du?", "Nerede oturuyorsun?", "wo + fiil + özne."],
    ["Woher kommen Sie?", "Nerelisiniz?", "woher: köken."],
    ["Wohin fährt der Bus?", "Otobüs nereye gidiyor?", "wohin: yön."],
    ["Wer ist das?", "Bu kim?", "wer: kişi."],
    ["Was machst du am Wochenende?", "Hafta sonu ne yapıyorsun?", "was: şey / eylem."],
    ["Wann beginnt der Kurs?", "Kurs ne zaman başlıyor?", "wann: zaman."],
    ["Wie heißt deine Tochter?", "Kızının adı ne?", "Türkçe 'ne' ama Almancada wie."],
    ["Warum lernst du Deutsch?", "Neden Almanca öğreniyorsun?", "warum: neden."],
    ["Wie viel kostet das?", "Bu ne kadar?", "wie viel: fiyat, miktar."],
    ["Wie viele Kinder haben Sie?", "Kaç çocuğunuz var?", "wie viele + çoğul."],
    ["Wie alt bist du?", "Kaç yaşındasın?", "wie + sıfat."]
  ],
  cmp: [
    ["wo / wohin / woher", [["Wo bist du?", "Neredesin?"], ["Wohin gehst du?", "Nereye gidiyorsun?"], ["Woher kommst du?", "Nereden geliyorsun / Nerelisin?"]], "Türkçe ekler gibi düşün: -de → wo, -e → wohin, -den → woher."],
    ["wie viel / wie viele", [["Wie viel Zeit hast du?", "Ne kadar vaktin var?"], ["Wie viele Stunden arbeitest du?", "Kaç saat çalışıyorsun?"]], "Sayılamayan (Zeit, Geld) → wie viel; sayılabilen çoğul → wie viele."]
  ],
  err: [
    ["Wo du wohnst?", "Wo wohnst du?", "Soru sözcüğünden hemen sonra çekimli fiil gelir."],
    ["Was heißt du?", "Wie heißt du?", "Ad sorarken heißen ile wie kullanılır (Was ist dein Name? de doğrudur)."],
    ["Wo fährst du? (yön)", "Wohin fährst du?", "Yön soruluyorsa wohin."],
    ["Wie viel Kinder hast du?", "Wie viele Kinder hast du?", "Sayılabilen çoğulda wie viele."]
  ],
  mem: [["rule", "-de / -e / -den: wo / wohin / woher. 'hin' oraya gitmektir, 'her' buraya gelmektir."], ["image", "W-sorusu bir tren: lokomotif soru öğesi (wo, wie viele Kinder …), ilk vagon çekimli fiil, sonra diğerleri. Soru öğesi özneyse (Wer kommt?) ayrı bir özne vagonu yoktur."]],
  q: [
    mc("'Nerelisin?' hangisi?", ["Woher kommst du?", "Wohin kommst du?", "Wo kommst du?"], 0, "Köken: woher.", { 1: "wohin yön sorar (nereye).", 2: "wo konum sorar (nerede)." }),
    gap("___ fährt der Bus? – Nach Köln.", "nereye", ["Wohin"], "Cevap bir yön: wohin.", { Wo: "Yön soruluyor: wohin." }),
    gap("___ heißt du? – Ali.", "ad sorusu", ["Wie"], "Ad: wie heißt du?", { Was: "Ad sorusu wie ile kurulur." }),
    gap("___ Kinder haben Sie?", "kaç tane", ["Wie viele"], "Sayılabilen çoğul: wie viele.", { "Wie viel": "Kinder sayılabilir çoğul: wie viele." }),
    gap("___ beginnt der Kurs? – Um neun.", "zaman", ["Wann"], "Saat cevabı: wann."),
    mc("Doğru soru hangisi?", ["Was machst du heute?", "Was du machst heute?", "Was heute du machst?"], 0, "Soru sözcüğü + fiil + özne.", { 1: "Fiil soru sözcüğünden hemen sonra gelmeli.", 2: "Fiil ikinci öğe olmalı." }),
    mc("'Wie viel kostet das?' ne demek?", ["Bu ne kadar?", "Bunlar kaç tane?", "Bu ne zaman?"], 0, "wie viel kostet: fiyat."),
    ord("Sıraya koy: Neden Almanca öğreniyorsun?", ["warum", "lernst", "du", "Deutsch"], ["Warum lernst du Deutsch?"], "warum + fiil + özne."),
    ord("Sıraya koy: Kızının adı ne?", ["wie", "heißt", "deine", "Tochter"], ["Wie heißt deine Tochter?"], "wie + heißt + özne."),
    fix("Wo du wohnst?", ["Wo wohnst du?"], "Fiil ikinci öğe."),
    tr("Altı çizili kısmı soran W-sorusunu yaz: Ich komme aus Syrien. (aus Syrien)", "Ich komme aus Syrien.", ["Woher kommst du?", "Woher kommen Sie?"], "Köken: woher; özne ich → du / Sie."),
    tl("Kaç yaşındasın?", ["Wie alt bist du?"], "wie alt + sein."),
    tl("Hafta sonu ne yapıyorsun?", ["Was machst du am Wochenende?"], "was + machst du.")
  ],
  prod: [
    ["speaking", "Kursta yeni biriyle tanış: ona en az beş farklı W-sorusu sor (wie, woher, wo, was, warum).", "Wie heißt du? Woher kommst du? Wo wohnst du? Was machst du beruflich? Warum lernst du Deutsch?", "Adın ne? Nerelisin? Nerede oturuyorsun? Ne iş yapıyorsun? Neden Almanca öğreniyorsun?", ["Beş farklı soru sözcüğü", "Soru sözcüğü + fiil + özne", "du biçimi doğru"]],
    ["writing", "Bir kurs ilanı için sorular yaz: ne zaman, nerede, ne kadar, kaç kişi.", "Wann beginnt der Kurs? Wo ist der Kurs? Wie viel kostet der Kurs? Wie viele Teilnehmer gibt es?", "Kurs ne zaman başlıyor? Kurs nerede? Kurs ne kadar? Kaç katılımcı var?", ["wann / wo / wie viel / wie viele doğru", "Fiil ikinci öğe", "Soru işareti"]]
  ],
  rev: [["recall", "Nerelisin?", "Woher kommst du?"], ["recognition", "Otobüs nereye gidiyor?", "Wohin fährt der Bus?"], ["production", "Kaç çocuğunuz var?", "Wie viele Kinder haben Sie?"], ["contrast", "Neredesin? / Nereye gidiyorsun?", "Wo bist du? / Wohin gehst du?"]]
});

L({ id: "A1-07", cv: 4, related: ["A1-06", "A1-16"], src: "Interrogativsätze: Entscheidungsfragen",
  sub: ["çekimli fiil başta", "ja / nein", "doch", "kısa cevaplar"],
  goals: ["Evet-hayır sorusunu çekimli fiil başta olacak şekilde kurar.", "ja, nein ve kısa cevaplarla yanıt verir.", "Olumsuz soruya olumlu cevapta doch kullanır."],
  rules: [
    ["Fiil başta", "Nötr evet-hayır sorusunda çekimli fiil birinci sıradadır; özne çoğu zaman hemen arkasından gelir, ama araya başka öğeler girebilir: Hat dir der Chef geholfen?", "Verb + Subjekt + …?", "Türkçedeki mi/mı ekinin karşılığı fiili başa almaktır: Geliyor musun? → Kommst du?"],
    ["ja / nein", "Olumlu soruya: Ja, … / Nein, … Cevap tam cümle ya da kısa olabilir.", "Hast du Zeit? – Ja. / Nein, leider nicht.", null],
    ["doch", "Olumsuz soruya (nicht / kein içeren) olumlu cevap doch ile verilir.", "Hast du keine Zeit? – Doch, ich habe Zeit. / – Nein, ich habe keine Zeit.", "Türkçede 'Var, var!' gibi; ja burada yanlış anlaşılır. Gerçek konuşmada kısa bir cümleyle netleştirmek en güvenlisidir: Doch, ich komme. / Nein, ich komme nicht."]
  ],
  tables: [["Cevaplar", ["Soru", "Olumlu", "Olumsuz"], [["Kommst du?", "Ja, ich komme.", "Nein, ich komme nicht."], ["Hast du ein Auto?", "Ja, ich habe ein Auto.", "Nein, ich habe kein Auto."], ["Kommst du nicht?", "Doch, ich komme.", "Nein, ich komme nicht."]]]],
  ex: [
    ["Hast du Zeit?", "Vaktin var mı?", "Fiil başta."],
    ["Kommst du mit?", "Sen de geliyor musun?", "mitkommen: ön ek sonda."],
    ["Sprechen Sie Englisch?", "İngilizce konuşuyor musunuz?", "Resmî soru."],
    ["Ist das Ihr Koffer?", "Bu sizin bavulunuz mu?", "sein başta."],
    ["Wohnt er in Köln? – Ja, er wohnt in Köln.", "Köln'de mi oturuyor? – Evet, Köln'de oturuyor.", "Kısa ya da tam cevap."],
    ["Arbeitest du heute? – Nein, heute habe ich frei.", "Bugün çalışıyor musun? – Hayır, bugün izinliyim.", "nein + açıklama."],
    ["Hast du keinen Hunger? – Doch!", "Aç değil misin? – Açım tabii!", "Olumsuz soruya olumlu cevap: doch."],
    ["Kannst du mir helfen?", "Bana yardım edebilir misin?", "Modal fiil başta, mastar sonda."],
    ["Ist der Supermarkt heute offen?", "Süpermarket bugün açık mı?", "sein + sıfat."],
    ["Trinken Sie Kaffee oder Tee?", "Kahve mi çay mı içersiniz?", "oder ile seçim sorusu."]
  ],
  cmp: [
    ["Bildirme / soru", [["Du hast Zeit.", "Vaktin var."], ["Hast du Zeit?", "Vaktin var mı?"]], "Aynı kelimeler; fiil başa gelince soru olur."],
    ["ja / doch", [["Kommst du? – Ja.", "Geliyor musun? – Evet."], ["Kommst du nicht? – Doch.", "Gelmiyor musun? – Geliyorum."]], "Olumsuz soruya olumlu cevap ja değil doch."]
  ],
  err: [
    ["Du hast Zeit? (nötr soru olarak)", "Hast du Zeit?", "Du hast Zeit? bir onay ya da şaşırma sorusu olabilir (Vaktin var, öyle mi?). Nötr evet-hayır sorusu çekimli fiille başlar."],
    ["Hast du kein Auto? – Ja, ich habe ein Auto.", "Doch, ich habe ein Auto.", "Olumsuz soruya olumlu cevap: doch."],
    ["Kommt ihr morgen? – Ja, wir kommt.", "Ja, wir kommen.", "wir ile kommen."],
    ["Kann du helfen?", "Kannst du helfen?", "du ile kannst."]
  ],
  mem: [["rule", "Türkçedeki 'mi' ekini fiilin başa zıplaması olarak düşün: Kommst du?"], ["image", "doch bir 'tersine!' düğmesi: olumsuz soruyu olumlu cevapla tersine çevirir."]],
  q: [
    mc("'Vaktin var mı?' anlamında, çekimli fiilin başta olduğu nötr evet-hayır sorusu hangisi?", ["Hast du Zeit?", "Du hast Zeit?", "Zeit hast du?"], 0, "Nötr evet-hayır sorusunda fiil başta.", { 1: "Bu biçim tonlamayla onay sorusu olabilir; aranan nötr soru fiille başlar.", 2: "Bu vurgulu bir bildirme ya da şaşırma sorusu olabilir; aranan nötr soru fiille başlar." }),
    mc("'Hast du keinen Hunger?' Açsan ne dersin?", ["Doch!", "Ja!", "Nein!"], 0, "Olumsuz soruya olumlu cevap: doch.", { 1: "ja burada belirsizdir; doch kullanılır.", 2: "nein 'aç değilim' anlamına gelir." }),
    tr("Soruya çevir.", "Du wohnst in Berlin.", ["Wohnst du in Berlin?"], "Fiil başa."),
    tr("Soruya çevir.", "Sie sprechen Englisch.", ["Sprechen Sie Englisch?"], "Fiil başa."),
    tr("Soruya çevir.", "Das ist dein Koffer.", ["Ist das dein Koffer?"], "sein başa."),
    ord("Sıraya koy: Bana yardım edebilir misin?", ["kannst", "du", "mir", "helfen"], ["Kannst du mir helfen?"], "Modal fiil başta, mastar sonda."),
    ord("Sıraya koy: Süpermarket bugün açık mı?", ["ist", "der", "Supermarkt", "heute", "offen"], ["Ist der Supermarkt heute offen?"], "sein başta."),
    gap("___ du heute? – Nein, heute habe ich frei.", "arbeiten", ["Arbeitest"], "du arbeitest; fiil başta."),
    gap("Kommst du nicht? – ___, ich komme.", "olumlu cevap", ["Doch"], "Olumsuz soru + olumlu cevap.", { Ja: "Olumsuz soruya olumlu cevap: doch." }),
    fix("Kann du mir helfen?", ["Kannst du mir helfen?"], "du kannst."),
    fix("Hast du kein Auto? – Ja, ich habe ein Auto.", ["Hast du kein Auto? – Doch, ich habe ein Auto."], "doch."),
    tl("Bu sizin bavulunuz mu?", ["Ist das Ihr Koffer?", "Ist das euer Koffer?"], "sein başta; resmî Ihr büyük harf, birkaç arkadaşa euer."),
    tl("İngilizce konuşuyor musunuz?", ["Sprechen Sie Englisch?", "Sprecht ihr Englisch?"], "Fiil başta; resmî Sie, birkaç arkadaşa ihr.")
  ],
  prod: [
    ["speaking", "Bir arkadaşını hafta sonu bir şeye davet et: en az üç evet-hayır sorusu sor ve gelen 'nein' cevabına bir öneriyle karşılık ver.", "Hast du am Samstag Zeit? Kommst du mit ins Kino? Magst du Komödien? – Nein? Dann gehen wir vielleicht am Sonntag?", "Cumartesi vaktin var mı? Sinemaya geliyor musun? Komedi sever misin? – Hayır mı? O zaman belki pazar gideriz?", ["Fiil başta", "ja/nein/doch doğru", "Doğal konuşma"]],
    ["writing", "Bir ev sahibine kısa mesaj yaz: daire hakkında dört evet-hayır sorusu sor.", "Ist die Wohnung noch frei? Hat sie einen Balkon? Sind Haustiere erlaubt? Kann ich die Wohnung am Freitag sehen?", "Daire hâlâ boş mu? Balkonu var mı? Evcil hayvan serbest mi? Daireyi cuma görebilir miyim?", ["Dört soru, fiil başta", "Resmî ton", "Soru işaretleri"]]
  ],
  rev: [["recall", "Vaktin var mı?", "Hast du Zeit?"], ["recognition", "Bana yardım edebilir misin?", "Kannst du mir helfen?"], ["production", "Aç değil misin? – Açım tabii!", "Hast du keinen Hunger? – Doch!"], ["contrast", "Vaktin var. / Vaktin var mı?", "Du hast Zeit. / Hast du Zeit?"]]
});

L({ id: "A1-08", cv: 3, related: ["A1-09", "A1-10"], src: "Genus des Substantivs; Definitartikel",
  sub: ["der / die / das", "artikelle öğrenme", "bazı ipuçları (-ung, -chen …)", "çoğulda die"],
  goals: ["İsimleri artikelleriyle birlikte öğrenmenin gerekliliğini anlar.", "der, die, das'ı yalın hâlde doğru kullanır; çoğulda die'yi seçer.", "Birkaç yardımcı ipucunu (yapım ekleri -ung, -heit, -keit → die; küçültme ekleri -chen, -lein → das) uygular ve yeni isimleri artikel ve çoğuluyla öğrenir."],
  rules: [
    ["Üç cinsiyet", "Almancada her ismin dilbilgisel cinsiyeti vardır: eril (der), dişil (die), nötr (das). Cinsiyet çoğu zaman anlamdan tahmin edilemez.", "der Tisch · die Lampe · das Buch", "Türkçede artikel yok; her ismi artikeliyle birlikte ezberle: 'der Tisch', yalnız 'Tisch' değil."],
    ["Çoğul", "Nominativ'de belirli artikelin çoğul biçimi bütün cinsiyetler için die'dir.", "der Tisch → die Tische · das Buch → die Bücher", "Çoğul die ile dişil die karıştırılmasın: isim biçimine bak."],
    ["İpuçları", "Yapım ekleri: -ung, -heit, -keit, -schaft, -ion çoğunlukla die; küçültme ekleri -chen, -lein → das. Yalnız son harflerin benzemesi yetmez: der Spion, das Stadion, der Kuchen. Haftanın günleri, aylar ve mevsimler genellikle der.", "die Wohnung · das Mädchen · der Montag", "Bunlar yardımcıdır; istisnaları olan ipuçlarını (ör. -e → çoğu zaman die) kesin kural sanma."]
  ],
  tables: [["Belirli artikel (Nominativ)", ["Eril", "Dişil", "Nötr", "Çoğul"], [["der Mann", "die Frau", "das Kind", "die Kinder"], ["der Tisch", "die Lampe", "das Buch", "die Bücher"], ["der Montag", "die Wohnung", "das Mädchen", "die Wohnungen"]]]],
  ex: [
    ["Das ist der Schlüssel.", "Bu anahtar.", "der Schlüssel: eril."],
    ["Die Tür ist offen.", "Kapı açık.", "die Tür: dişil."],
    ["Das Auto ist neu.", "Araba yeni.", "das Auto: nötr."],
    ["Die Kinder spielen.", "Çocuklar oynuyor.", "Çoğul: die."],
    ["Die Wohnung ist groß.", "Daire büyük.", "-ung → die."],
    ["Das Mädchen heißt Lea.", "Kızın adı Lea.", "-chen → das (anlam dişil olsa da)."],
    ["Der Montag ist mein Lieblingstag.", "Pazartesi en sevdiğim gün.", "Günler: der."],
    ["Die Zeitung liegt auf dem Tisch.", "Gazete masanın üstünde.", "-ung → die."],
    ["Der Kaffee ist heiß.", "Kahve sıcak.", "der Kaffee."],
    ["Die Bücher sind teuer.", "Kitaplar pahalı.", "das Buch → die Bücher."]
  ],
  cmp: [
    ["Dişil die / çoğul die", [["Die Lampe ist neu.", "Lamba yeni."], ["Die Lampen sind neu.", "Lambalar yeni."]], "Artikel aynı; ismin biçimi ve fiil (ist / sind) farkı gösterir."],
    ["Anlam / dilbilgisi", [["Die Frau ist hier.", "Kadın burada."], ["Das Mädchen ist hier.", "Kız burada."]], "Mädchen anlamca dişil ama -chen yüzünden dilbilgisel olarak nötr."]
  ],
  err: [
    ["Die Tisch ist alt.", "Der Tisch ist alt.", "Tisch eril: der."],
    ["Der Mädchen spielt.", "Das Mädchen spielt.", "-chen → das."],
    ["Das Kinder spielen.", "Die Kinder spielen.", "Çoğul: die."],
    ["Der Wohnung ist klein.", "Die Wohnung ist klein.", "-ung → die."]
  ],
  mem: [["image", "Renk kodu kullan: der mavi, die kırmızı, das yeşil. Kartlarına isimleri bu renklerle yaz."], ["rule", "Yapım ekleri -ung, -heit, -keit, -schaft, -ion çoğunlukla die; küçültme ekleri -chen, -lein das verir. Yalnız son harflerin benzemesi yetmez: der Kuchen'deki -chen küçültme eki değildir."]],
  q: [
    gap("___ Wohnung ist groß.", "-ung", ["Die"], "-ung → die.", { Der: "-ung ile biten isimler dişildir: die.", Das: "-ung ile biten isimler dişildir: die." }),
    gap("___ Mädchen heißt Lea.", "-chen", ["Das"], "-chen → das.", { Die: "-chen ile biten isimler nötrdür: das." }),
    gap("___ Kinder spielen im Park.", "çoğul", ["Die"], "Çoğul: die.", { Das: "Kinder çoğul: die." }),
    gap("___ Montag ist mein Lieblingstag.", "gün", ["Der"], "Günler: der."),
    mc("Hangi artikel doğru? ___ Zeitung", ["die", "der", "das"], 0, "-ung → die."),
    mc("Hangi artikel doğru? ___ Brötchen", ["das", "der", "die"], 0, "-chen → das."),
    mc("'Die Lampen sind neu.' Burada die neden?", ["Çoğul olduğu için", "Lampe eril olduğu için", "Lampe nötr olduğu için"], 0, "Lampen çoğul; yalın çoğulda die."),
    ord("Sıraya koy: Bu anahtar.", ["das", "ist", "der", "Schlüssel"], ["Das ist der Schlüssel."], "Das ist + artikel + isim."),
    fix("Der Mädchen spielt.", ["Das Mädchen spielt."], "-chen → das."),
    fix("Das Kinder spielen.", ["Die Kinder spielen."], "Çoğul: die."),
    tr("Çoğula çevir.", "Das Buch ist teuer.", ["Die Bücher sind teuer."], "Çoğul: die Bücher sind."),
    tl("Kapı açık.", ["Die Tür ist offen.", "Die Tür ist auf."], "die Tür."),
    tl("Araba yeni.", ["Das Auto ist neu."], "das Auto.")
  ],
  prod: [
    ["writing", "Odandaki altı eşyayı artikeliyle yaz ve her birine bir sıfat ekle (Der Tisch ist alt.).", "Der Tisch ist alt. Die Lampe ist neu. Das Bett ist groß. Der Stuhl ist klein. Die Tür ist weiß. Das Fenster ist offen.", "Masa eski. Lamba yeni. Yatak büyük. Sandalye küçük. Kapı beyaz. Pencere açık.", ["Altı isim, artikelleri doğru", "sein + sıfat", "En az iki der, iki die, iki das"]],
    ["speaking", "Mutfağı göster: 'Das ist der/die/das …' ile beş eşya say, bir tanesini çoğul söyle.", "Das ist der Kühlschrank. Das ist die Mikrowelle. Das ist das Glas. Das sind die Teller. Das ist der Herd.", "Bu buzdolabı. Bu mikrodalga. Bu bardak. Bunlar tabaklar. Bu ocak.", ["Artikeller", "Çoğulda Das sind die …", "Akıcı söyleyiş"]]
  ],
  rev: [["recall", "Daire büyük.", "Die Wohnung ist groß."], ["recognition", "Kızın adı Lea.", "Das Mädchen heißt Lea."], ["production", "Kitaplar pahalı.", "Die Bücher sind teuer."], ["contrast", "Lamba yeni. / Lambalar yeni.", "Die Lampe ist neu. / Die Lampen sind neu."]]
});

L({ id: "A1-09", cv: 4, related: ["A1-08", "A1-15"], src: "Indefinitartikel und Nullartikel",
  sub: ["ein / eine", "çoğulda artikel yok", "meslek ve uyruk", "madde adları"],
  goals: ["ein / eine'yi yalın hâlde ismin cinsiyetine göre seçer.", "Belirsiz çoğulda artikel kullanmaz.", "Meslek, uyruk ve sayılamayan madde adlarında artikelsiz kullanımı uygular."],
  rules: [
    ["ein / eine", "Belirsiz artikel: eril ve nötr ein, dişil eine.", "ein Tisch · eine Lampe · ein Buch", "Belirli olmayan bir örnekten söz edince ein/eine; konuşan ve dinleyen için hangisi olduğu belli olan şeyden der/die/das. Bu, ilk kez anılsa da olabilir: Mach bitte die Tür zu! (odanın kapısı)"],
    ["Çoğulda yok", "Belirsiz çoğulda artikel kullanılmaz.", "ein Kind → Kinder", "Olumsuzu: keine Kinder."],
    ["Artikelsiz (Nullartikel)", "Meslek ve uyruk sein/werden ile artikelsiz: Ich bin Lehrer. Sayılamayan madde adları genel anlamda artikelsiz: Ich trinke Wasser.", "sein + Beruf · Stoffname", "Değerlendirme bildiren bir sıfat gelince genellikle ein/eine kullanılır: Er ist ein guter Lehrer. Unvan ya da görev bildiren bazı sıfatlı ifadeler artikelsiz kalabilir: Er ist leitender Arzt."]
  ],
  tables: [["Artikel seçimi (Nominativ)", ["", "Belirli", "Belirsiz", "Olumsuz"], [["Eril", "der Tisch", "ein Tisch", "kein Tisch"], ["Dişil", "die Lampe", "eine Lampe", "keine Lampe"], ["Nötr", "das Buch", "ein Buch", "kein Buch"], ["Çoğul", "die Bücher", "Bücher", "keine Bücher"]]]],
  ex: [
    ["Das ist ein Stuhl.", "Bu bir sandalye.", "ein + eril."],
    ["Das ist eine Tasche.", "Bu bir çanta.", "eine + dişil."],
    ["Dort ist ein Café.", "Orada bir kafe var.", "ein + nötr."],
    ["Das sind Äpfel.", "Bunlar elma.", "Belirsiz çoğul: artikel yok."],
    ["Sie ist Lehrerin.", "O öğretmen.", "Meslek: artikelsiz."],
    ["Er ist Türke.", "O Türk.", "Uyruk: artikelsiz."],
    ["Ich trinke Wasser.", "Su içiyorum.", "Madde adı: artikelsiz."],
    ["Da ist ein Hund. Der Hund ist groß.", "Orada bir köpek var. Köpek büyük.", "İlk söz: ein; sonra: der."],
    ["Er ist ein guter Arzt.", "O iyi bir doktor.", "Sıfat varsa artikel gelir."],
    ["Wir brauchen Milch und Eier.", "Süt ve yumurtaya ihtiyacımız var.", "Madde adı ve belirsiz çoğul."]
  ],
  cmp: [
    ["ein / der", [["Da ist ein Mann.", "Orada bir adam var."], ["Der Mann ist mein Nachbar.", "Adam benim komşum."]], "İlk kez söz edilince ein; artık bilinen kişi için der."],
    ["Meslek: artikelsiz / sıfatlı", [["Er ist Arzt.", "O doktor."], ["Er ist ein sehr guter Arzt.", "O çok iyi bir doktor."]], "Yalın meslek bildirimi genellikle artikelsizdir; değerlendirme bildiren sıfatla çoğunlukla ein/eine gelir."],
    ["Tekil / çoğul", [["Ich habe ein Kind.", "Bir çocuğum var."], ["Ich habe Kinder.", "Çocuklarım var."]], "Çoğulda belirsiz artikel düşer."]
  ],
  err: [
    ["Ich bin ein Lehrer. (yalnız meslek)", "Ich bin Lehrer.", "Mesleği nötr biçimde söylerken genellikle artikel kullanılmaz: Ich bin Lehrer. Ich bin ein Lehrer gramer hatası değildir, ama yalın meslek bildiriminde daha az doğaldır; çoğu zaman bir sınıflandırma ya da vurgu taşır.", "style"],
    ["Das sind eine Äpfel.", "Das sind Äpfel.", "Belirsiz çoğulda artikel yok."],
    ["Das ist ein Tasche.", "Das ist eine Tasche.", "Tasche dişil: eine."],
    ["Ich trinke ein Wasser. (genel olarak)", "Ich trinke Wasser.", "Madde adı genel anlamda artikelsiz; 'ein Wasser' bir şişe/bardak sipariş anlamında olur.", "context"]
  ],
  mem: [["rule", "eine'deki -e dişil işaretidir: die → eine."], ["image", "Çoğul bir kalabalık: 'bir' sayılmaz, artikel kaybolur."]],
  q: [
    gap("Das ist ___ Tasche.", "die Tasche", ["eine"], "Dişil: eine.", { ein: "Tasche dişil: eine." }),
    gap("Dort ist ___ Café.", "das Café", ["ein"], "Nötr: ein.", { eine: "Café nötr: ein." }),
    mc("'Bunlar elma.' hangisi?", ["Das sind Äpfel.", "Das sind eine Äpfel.", "Das sind ein Äpfel."], 0, "Belirsiz çoğulda artikel yok.", { 1: "Çoğulda belirsiz artikel kullanılmaz.", 2: "Çoğulda belirsiz artikel kullanılmaz." }),
    mc("'O öğretmen.' (kadın, yalnız meslek bildiriliyor) en doğal söyleyiş hangisi?", ["Sie ist Lehrerin.", "Sie ist eine Lehrerin.", "Sie ist die Lehrerin."], 0, "Meslek artikelsiz.", { 1: "Dilbilgisi hatası değil, ama yalın meslek bildirirken artikelsiz söylemek daha doğaldır. eine Lehrerin çoğu zaman bir sınıflandırma ya da niteleme taşır: Sie ist eine sehr gute Lehrerin.", 2: "die Lehrerin belirli bir öğretmeni anlatır." }),
    mc("Doğru olan hangisi?", ["Er ist ein guter Arzt.", "Er ist guter Arzt.", "Er ist eine gute Arzt."], 0, "Sıfatla meslek: ein + sıfat.", { 1: "Sıfat varsa artikel gerekir.", 2: "Arzt eril: ein guter." }),
    gap("Da ist ein Hund. ___ Hund ist groß.", "artık bilinen köpek", ["Der"], "İkinci söz: belirli artikel."),
    ord("Sıraya koy: Su içiyorum.", ["ich", "trinke", "Wasser"], ["Ich trinke Wasser."], "Madde adı artikelsiz."),
    fix("Das ist ein Tasche.", ["Das ist eine Tasche."], "Dişil: eine."),
    fix("Das sind eine Äpfel.", ["Das sind Äpfel."], "Çoğulda belirsiz artikel yok."),
    tr("Çoğula çevir.", "Ich habe ein Kind.", ["Ich habe Kinder."], "Çoğulda artikel düşer."),
    tr("Belirsiz artikelle yaz.", "Das ist der Stuhl.", ["Das ist ein Stuhl."], "der → ein."),
    tl("O Türk. (erkek)", ["Er ist Türke."], "Uyruk artikelsiz."),
    tl("Süt ve yumurtaya ihtiyacımız var.", ["Wir brauchen Milch und Eier."], "Artikelsiz.")
  ],
  prod: [
    ["writing", "Mahallende neler var? 5 cümle yaz: ein / eine ve artikelsiz çoğul kullan (Hier gibt es … ya da Da ist …).", "Da ist ein Supermarkt. Da ist eine Apotheke. Da ist ein Café. Da sind Bäume. Da ist auch eine Schule.", "Orada bir süpermarket var. Bir eczane var. Bir kafe var. Ağaçlar var. Bir de okul var.", ["ein / eine doğru", "Çoğulda artikelsiz", "Beş cümle"]],
    ["speaking", "Ailenden üç kişiyi meslekleriyle tanıt; birine sıfat ekle.", "Mein Vater ist Busfahrer. Meine Mutter ist Verkäuferin. Mein Bruder ist ein sehr guter Koch.", "Babam otobüs şoförü. Annem satış görevlisi. Kardeşim çok iyi bir aşçı.", ["Meslek artikelsiz", "Sıfatla ein", "Kadın meslek adı (-in)"]]
  ],
  rev: [["recall", "Bu bir çanta.", "Das ist eine Tasche."], ["recognition", "Bunlar elma.", "Das sind Äpfel."], ["production", "O iyi bir doktor.", "Er ist ein guter Arzt."], ["contrast", "O doktor. / O çok iyi bir doktor.", "Er ist Arzt. / Er ist ein sehr guter Arzt."]]
});

L({ id: "A1-10", cv: 4, related: ["A1-08", "A1-17"], src: "Pluralbildung des Substantivs",
  sub: ["-e / ¨-e", "-er / ¨-er", "-(e)n", "-s", "eksiz / ¨"],
  goals: ["Almancadaki beş temel çoğul yapısını tanır.", "Sözlükteki çoğul bilgisini (der Tisch, -e) okur.", "Bazı yaygın eğilimleri uygular: -ung → -en, dişil -e → -n, -er/-el ile biten eril/nötr → çoğu zaman eksiz."],
  rules: [
    ["Beş tip", "Çoğul ekleri: -e (Tische), ¨-e (Stühle), -er / ¨-er (Kinder, Bücher), -(e)n (Lampen, Frauen), -s (Autos), eksiz ya da yalnız Umlaut (Lehrer, Väter).", "-e · -er · -(e)n · -s · –", "Çoğul her zaman ismin kendisiyle ezberlenir: der Tisch, die Tische."],
    ["Sözlük biçimi", "Sözlükte çoğul kısaltılır: der Tisch, -e → die Tische; das Buch, ¨-er → die Bücher; der Lehrer, - → die Lehrer.", "Tisch, -e · Buch, ¨-er · Lehrer, -", null],
    ["Eğilimler", "-ung, -heit, -keit, -ion → -en (Wohnungen). -e ile biten dişil isimler → -n (Lampen). -er, -el, -en ile biten eril/nötr isimler → çoğu zaman eksiz (Lehrer, Zimmer). Yabancı kökenli ve kısaltmalar → -s (Autos, Handys).", "Wohnung → Wohnungen · Zimmer → Zimmer", "Bunlar eğilimdir; istisnalar vardır (die Mutter → die Mütter)."]
  ],
  tables: [["Çoğul tipleri", ["Tip", "Tekil", "Çoğul"], [["-e", "der Tag", "die Tage"], ["¨-e", "der Stuhl", "die Stühle"], ["-er", "das Kind", "die Kinder"], ["¨-er", "das Buch", "die Bücher"], ["-n", "die Lampe", "die Lampen"], ["-en", "die Wohnung", "die Wohnungen"], ["-s", "das Auto", "die Autos"], ["eksiz", "der Lehrer", "die Lehrer"], ["¨", "der Vater", "die Väter"]]]],
  ex: [
    ["Zwei Kinder spielen.", "İki çocuk oynuyor.", "das Kind → die Kinder."],
    ["Die Stühle sind neu.", "Sandalyeler yeni.", "Stuhl → Stühle."],
    ["Wir haben drei Zimmer.", "Üç odamız var.", "Zimmer: eksiz."],
    ["Die Wohnungen sind teuer.", "Daireler pahalı.", "-ung → -en."],
    ["Ich habe zwei Brüder.", "İki erkek kardeşim var.", "Bruder → Brüder (yalnız Umlaut)."],
    ["Die Autos stehen vor dem Haus.", "Arabalar evin önünde duruyor.", "Auto → Autos."],
    ["Die Bücher liegen auf dem Tisch.", "Kitaplar masanın üstünde.", "Buch → Bücher."],
    ["Die Frauen arbeiten im Krankenhaus.", "Kadınlar hastanede çalışıyor.", "Frau → Frauen."],
    ["Ich kaufe fünf Äpfel.", "Beş elma alıyorum.", "Apfel → Äpfel."],
    ["Die Handys sind kaputt.", "Cep telefonları bozuk.", "Handy → Handys."]
  ],
  cmp: [
    ["Tekil / çoğul: fiil", [["Das Kind spielt.", "Çocuk oynuyor."], ["Die Kinder spielen.", "Çocuklar oynuyor."]], "Nominativ çoğulda belirli artikel die olur; fiil çoğul kişi biçimini alır: die Kinder spielen, die Kinder sind müde."],
    ["Eksiz çoğul", [["Der Lehrer kommt.", "Öğretmen geliyor."], ["Die Lehrer kommen.", "Öğretmenler geliyor."]], "İsim değişmiyor; artikel ve fiil çoğulu gösteriyor."]
  ],
  err: [
    ["zwei Kinds", "zwei Kinder", "Almancada genel çoğul eki -s değildir; Kind → Kinder."],
    ["die Bruders", "die Brüder", "Bruder → Brüder."],
    ["Die Wohnung sind teuer. (çoğul anlam)", "Die Wohnungen sind teuer.", "Çoğulda isim de değişir: Wohnungen."],
    ["drei Zimmers", "drei Zimmer", "-er ile biten nötr isim: eksiz."]
  ],
  mem: [["rule", "Her yeni ismi üçlü kartla öğren: der Tisch – die Tische."], ["image", "Yapım eki -ung ile biten isimler -en kuyruğu takar: Wohnungen, Zeitungen, Rechnungen. Ama yalnız harfler benziyorsa dikkat: der Sprung → die Sprünge. Her ismi artikel ve çoğuluyla kaydet."]],
  q: [
    gap("Zwei ___ spielen. (Kind)", "çoğul", ["Kinder"], "Kind → Kinder.", { Kinds: "Kind'in çoğulu Kinder." }),
    gap("Die ___ sind teuer. (Wohnung)", "çoğul", ["Wohnungen"], "-ung → -en."),
    gap("Ich habe zwei ___. (Bruder)", "çoğul", ["Brüder"], "Bruder → Brüder.", { Bruders: "Bruder → Brüder (Umlaut, ek yok)." }),
    gap("Wir haben drei ___. (Zimmer)", "çoğul", ["Zimmer"], "Eksiz çoğul.", { Zimmers: "Zimmer'in çoğulu değişmez: Zimmer." }),
    mc("'die Lampe' çoğulu hangisi?", ["die Lampen", "die Lampes", "die Lämpe"], 0, "Dişil -e → -n."),
    mc("'das Buch' çoğulu hangisi?", ["die Bücher", "die Buchs", "die Buche"], 0, "Buch → Bücher."),
    mc("Sözlükte 'der Stuhl, ¨-e' yazıyor. Çoğul hangisi?", ["die Stühle", "die Stuhle", "die Stühler"], 0, "¨-e: Umlaut + -e."),
    ord("Sıraya koy: Kitaplar masanın üstünde.", ["die", "Bücher", "liegen", "auf", "dem", "Tisch"], ["Die Bücher liegen auf dem Tisch."], "Çoğul özne + liegen."),
    fix("Ich kaufe fünf Apfel.", ["Ich kaufe fünf Äpfel."], "Apfel → Äpfel."),
    fix("Die Lehrers kommen.", ["Die Lehrer kommen."], "Lehrer: eksiz çoğul."),
    tr("Çoğula çevir.", "Das Kind spielt im Garten.", ["Die Kinder spielen im Garten."], "die Kinder spielen."),
    tr("Çoğula çevir.", "Die Frau arbeitet im Krankenhaus.", ["Die Frauen arbeiten im Krankenhaus."], "Frau → Frauen; fiil -en."),
    tl("Arabalar evin önünde duruyor.", ["Die Autos stehen vor dem Haus.", "Vor dem Haus stehen die Autos."], "Auto → Autos.")
  ],
  prod: [
    ["writing", "Alışveriş listesi yaz: en az altı ürün, sayılarıyla ve çoğul biçimleriyle (zwei Äpfel, drei Tomaten …).", "zwei Äpfel, drei Tomaten, sechs Eier, zwei Flaschen Wasser, vier Brötchen, zwei Zwiebeln", "iki elma, üç domates, altı yumurta, iki şişe su, dört küçük ekmek, iki soğan", ["Altı doğru çoğul", "En az üç farklı çoğul tipi", "Sayı + çoğul"]],
    ["speaking", "Evini anlat: kaç oda, kaç pencere, kaç kişi var? Çoğul isimler kullan.", "Unsere Wohnung hat drei Zimmer und zwei Balkone. Die Fenster sind groß. Wir sind vier Personen: zwei Erwachsene und zwei Kinder.", "Dairemizin üç odası ve iki balkonu var. Pencereler büyük. Dört kişiyiz: iki yetişkin ve iki çocuk.", ["Çoğullar doğru", "Fiil çoğulla uyumlu", "Anlaşılır anlatım"]]
  ],
  rev: [["recall", "İki çocuk oynuyor.", "Zwei Kinder spielen."], ["recognition", "Daireler pahalı.", "Die Wohnungen sind teuer."], ["production", "İki erkek kardeşim var.", "Ich habe zwei Brüder."], ["contrast", "Öğretmen geliyor. / Öğretmenler geliyor.", "Der Lehrer kommt. / Die Lehrer kommen."]]
});

L({ id: "A1-11", cv: 4, related: ["A1-12", "A1-18"], src: "Kasus: Nominativ",
  sub: ["özne Nominativ'de", "wer? / was?", "sein / werden / bleiben + Nominativ", "Nominativ artikel tablosu"],
  goals: ["Cümlenin öznesini bulur ve Nominativ'de olduğunu bilir.", "wer? / was? sorusuyla özneyi sorar.", "sein, werden, bleiben'den sonra gelen ismin de Nominativ olduğunu bilir (Das ist der Lehrer)."],
  rules: [
    ["Özne", "Özne Nominativ'dedir; çekimli fiil öznenin kişi ve sayısına uyar: Der Bus kommt. / Die Busse kommen. Özne kişi için wer?, şey için was? sorusunun cevabıdır.", "Wer kommt? – Der Lehrer. · Was kommt? – Der Bus.", "Özne her zaman ilk sırada olmak zorunda değildir: Heute kommt der Bus."],
    ["Nominativ biçimleri", "Belirli: der / die / das / die. Belirsiz: ein / eine / ein / –. Olumsuz: kein / keine / kein / keine.", "der Mann · ein Mann · kein Mann", "Akkusativ'de yalnız eril değişir (den / einen); bu yüzden özneyi doğru bulmak önemlidir."],
    ["Yüklem adı", "sein, werden ve bleiben'den sonraki isim de Nominativ'dedir; öznenin kim/ne olduğunu söyler.", "Das ist der Chef. · Er wird Arzt. · Er bleibt mein Freund.", "Burada nesne yoktur; den kullanılmaz: Das ist der Chef (den Chef değil)."]
  ],
  tables: [["Nominativ", ["", "Eril", "Dişil", "Nötr", "Çoğul"], [["Belirli", "der", "die", "das", "die"], ["Belirsiz", "ein", "eine", "ein", "–"], ["Olumsuz", "kein", "keine", "kein", "keine"]]]],
  ex: [
    ["Der Bus kommt.", "Otobüs geliyor.", "Özne: der Bus."],
    ["Heute kommt der Bus spät.", "Bugün otobüs geç geliyor.", "Özne fiilden sonra; yine Nominativ."],
    ["Ein Mann wartet vor der Tür.", "Kapının önünde bir adam bekliyor.", "ein Mann: belirsiz Nominativ."],
    ["Das ist der Chef.", "Bu şef.", "sein + Nominativ."],
    ["Er wird Arzt.", "O doktor olacak.", "werden + Nominativ (artikelsiz meslek)."],
    ["Wer ist das? – Das ist mein Nachbar.", "Bu kim? – Bu benim komşum.", "wer? → Nominativ."],
    ["Was liegt auf dem Tisch? – Das Buch.", "Masanın üstünde ne var? – Kitap.", "was? → Nominativ."],
    ["Die Kinder sind in der Schule.", "Çocuklar okulda.", "Çoğul özne."],
    ["Kein Zug fährt heute.", "Bugün hiç tren gitmiyor.", "kein: olumsuz Nominativ."],
    ["Mein Bruder bleibt mein bester Freund.", "Kardeşim en iyi arkadaşım olarak kalıyor.", "bleiben + Nominativ."]
  ],
  cmp: [
    ["Nominativ / Akkusativ", [["Der Mann sieht den Hund.", "Adam köpeği görüyor."], ["Den Mann sieht der Hund.", "Adamı köpek görüyor."]], "Bu iki eril isimli örnekte der Nominativ özneyi, den Akkusativ nesneyi gösterir; sözcük sırası tek başına belirleyici değildir. (der başka bağlamlarda Dativ ya da Genitiv dişil de olabilir.)"],
    ["sein / haben", [["Das ist ein Garten.", "Bu bir bahçe."], ["Wir haben einen Garten.", "Bir bahçemiz var."]], "sein'dan sonra Nominativ (ein); haben'den sonra Akkusativ (einen)."]
  ],
  err: [
    ["Das ist den Chef.", "Das ist der Chef.", "sein'dan sonra Nominativ."],
    ["Heute kommt den Bus.", "Heute kommt der Bus.", "Bus öznedir: der."],
    ["Er wird einen Arzt.", "Er wird Arzt.", "werden + Nominativ; meslek artikelsiz."],
    ["Wen ist das?", "Wer ist das?", "Özne sorusu: wer."]
  ],
  mem: [["rule", "Fiile 'kim/ne yapıyor?' diye sor: cevap öznedir, Nominativ'dir."], ["image", "sein bir eşittir işaretidir: Das = der Chef. İki tarafta da Nominativ."]],
  q: [
    mc("'Heute kommt der Bus spät.' Özne hangisi?", ["der Bus", "heute", "spät"], 0, "Fiili çekimleyen öğe: der Bus."),
    gap("Das ist ___ Chef.", "sein + eril", ["der"], "sein'dan sonra Nominativ.", { den: "sein'dan sonra Nominativ: der." }),
    gap("Heute kommt ___ Zug spät.", "der Zug · özne", ["der"], "Özne: Nominativ.", { den: "Zug öznedir: der." }),
    gap("___ ist das? – Meine Schwester.", "kişi sorusu", ["Wer"], "Özne sorusu: wer.", { Wen: "Özne sorusu wer'dir; wen Akkusativ'dir." }),
    gap("___ Mann wartet vor der Tür.", "belirsiz, eril", ["Ein"], "Belirsiz eril Nominativ: ein.", { Einen: "Mann öznedir: ein." }),
    mc("Doğru olan hangisi?", ["Er wird Arzt.", "Er wird einen Arzt.", "Er wird den Arzt."], 0, "werden + Nominativ; meslek artikelsiz."),
    mc("'Den Hund sieht der Mann.' Kim görüyor?", ["der Mann", "der Hund", "belli değil"], 0, "der = Nominativ = özne; den = nesne."),
    ord("Sıraya koy: Bugün hiç tren gitmiyor.", ["kein", "Zug", "fährt", "heute"], ["Kein Zug fährt heute.", "Heute fährt kein Zug."], "kein Zug: olumsuz Nominativ."),
    fix("Das ist den Chef.", ["Das ist der Chef."], "sein + Nominativ."),
    fix("Wen ist das?", ["Wer ist das?"], "Özne sorusu: wer."),
    tr("'Heute' ile başlat.", "Der Bus kommt heute spät.", ["Heute kommt der Bus spät."], "Özne fiilden sonra; artikel değişmez."),
    tl("Bu benim komşum.", ["Das ist mein Nachbar.", "Das ist meine Nachbarin."], "sein + Nominativ."),
    tl("Kapının önünde bir adam bekliyor.", ["Ein Mann wartet vor der Tür.", "Vor der Tür wartet ein Mann."], "ein Mann: Nominativ.")
  ],
  prod: [
    ["writing", "Bir aile fotoğrafını anlat: 'Das ist …' ile dört kişi, her birine bir cümle daha ekle.", "Das ist mein Vater. Er ist Busfahrer. Das ist meine Mutter. Sie ist Köchin. Das ist mein Bruder. Er wird Lehrer. Das sind meine Großeltern.", "Bu babam. Otobüs şoförü. Bu annem. Aşçı. Bu kardeşim. Öğretmen olacak. Bunlar büyükannem ve büyükbabam.", ["Das ist + Nominativ", "sein / werden + meslek", "Çoğulda Das sind"]],
    ["speaking", "Sınıftaki birini tarif et, arkadaşın 'Wer ist das?' diye sorsun, sen cevap ver.", "Wer ist das? – Das ist Frau Klein. Sie ist unsere Lehrerin. Der Mann neben ihr ist ein neuer Student.", "Bu kim? – Bu Bayan Klein. Bizim öğretmenimiz. Yanındaki adam yeni bir öğrenci.", ["wer? sorusu", "Nominativ biçimleri", "Doğal anlatım"]]
  ],
  rev: [["recall", "Bu şef.", "Das ist der Chef."], ["recognition", "Bugün otobüs geç geliyor.", "Heute kommt der Bus spät."], ["production", "O doktor olacak.", "Er wird Arzt."], ["contrast", "Bu bir bahçe. / Bir bahçemiz var.", "Das ist ein Garten. / Wir haben einen Garten."]]
});
