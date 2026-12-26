// A1-01 … A1-05 — kısa yazım biçimi (tools/ders_yaz.js)
L({ id: "A1-01", cv: 4, related: ["A1-02", "A1-13"], src: "Personalpronomen",
  sub: ["ich, du, er/sie/es, wir, ihr, sie/Sie", "du / Sie hitabı", "er/sie/es artikele göre", "sie / sie / Sie"],
  goals: ["Özne zamirlerini (ich, du, er, sie, es, wir, ihr, sie, Sie) tanır ve kullanır.", "Samimi du / ihr ile resmî Sie hitabını doğru yerde seçer.", "sie (o, kadın), sie (onlar) ve Sie (siz) biçimlerini fiil biçiminden ve bağlamdan ayırt eder; şeyler için zamiri artikele göre seçer."],
  rules: [
    ["Zamirler", "Özne zamirleri: ich (ben), du (sen), er (o, eril), sie (o, dişil), es (o, nötr), wir (biz), ihr (siz, samimi çoğul), sie (onlar), Sie (siz, resmî).", "ich · du · er/sie/es · wir · ihr · sie/Sie", "Türkçede özne zamiri çoğu zaman düşer (Geliyorum); Almancada özne yazılır: Ich komme."],
    ["er/sie/es: artikele göre", "Şeyler için de zamir artikele göre seçilir: der Tisch → er, die Lampe → sie, das Buch → es.", "der → er · die → sie · das → es", "das Mädchen dilbilgisel olarak nötrdür; hemen ardından gelen gönderimde çoğunlukla es kullanılır. Kişinin kendisi öne çıktığında, özellikle sonraki cümlelerde, sie de kullanılır: Das Mädchen heißt Lara. Sie ist zehn Jahre alt."],
    ["du ve Sie", "du: aile, arkadaş, çocuk, samimi ortamlar; gençler arasında da çoğu zaman du. Sie: resmî hitap; tanımadığın yetişkinlerin çoğu, resmî yerler, iş. Resmî Sie büyük harfle yazılır; fiil üçüncü çoğul kişi biçimini alır: Sie kommen, Sie sind.", "du kommst · Sie kommen", "ihr: birden fazla kişiye samimi hitap: Kommt ihr?"],
    ["sie, sie, Sie", "sie (o, kadın) üçüncü tekil kişi biçimini alır, sie (onlar) ve Sie (siz, resmî) üçüncü çoğul kişi biçimini: sie kommt / sie kommen; sie kann / sie können; sie ist / sie sind. Düzenli fiillerde bu biçimler -t ve -en ile biter.", "sie kommt · sie kommen · Sie kommen", "Cümle başında Sie/sie ayrımı bağlamdan anlaşılır."]
  ],
  tables: [["Zamirler ve fiil", ["Zamir", "Türkçe", "kommen"], [["ich", "ben", "komme"], ["du", "sen", "kommst"], ["er / sie / es", "o", "kommt"], ["wir", "biz", "kommen"], ["ihr", "siz (samimi)", "kommt"], ["sie", "onlar", "kommen"], ["Sie", "siz (resmî)", "kommen"]]]],
  ex: [
    ["Ich heiße Ali.", "Benim adım Ali.", "ich + heiße."],
    ["Woher kommst du?", "Nerelisin?", "du: samimi hitap; fiil -st."],
    ["Er arbeitet in Köln.", "O (erkek) Köln'de çalışıyor.", "er: eril tekil."],
    ["Sie ist Ärztin.", "O (kadın) doktor.", "sie + ist: tekil, fiil -t ile biten biçim."],
    ["Wir lernen Deutsch.", "Almanca öğreniyoruz.", "wir + lernen."],
    ["Kommt ihr heute?", "Bugün geliyor musunuz?", "ihr: birden çok kişiye samimi hitap."],
    ["Sie wohnen in Berlin.", "Onlar Berlin'de oturuyor.", "sie (çoğul) + wohnen."],
    ["Wie heißen Sie?", "Adınız ne?", "Sie: resmî hitap, büyük harf."],
    ["Wo ist der Schlüssel? – Er liegt auf dem Tisch.", "Anahtar nerede? – Masanın üstünde.", "der Schlüssel → er."],
    ["Die Lampe ist neu. Sie ist schön.", "Lamba yeni. Güzel.", "die Lampe → sie."],
    ["Das Buch ist gut. Es ist spannend.", "Kitap iyi. Sürükleyici.", "das Buch → es."]
  ],
  cmp: [
    ["du / Sie", [["Hast du Zeit?", "Vaktin var mı?"], ["Haben Sie Zeit?", "Vaktiniz var mı?"]], "Aynı soru: arkadaşa du, tanımadığın yetişkine Sie. Sie ile fiil üçüncü çoğul kişi biçimini alır: Sie haben."],
    ["sie (o) / sie (onlar)", [["Sie kommt aus Polen.", "O (kadın) Polonya'dan geliyor."], ["Sie kommen aus Polen.", "Onlar Polonya'dan geliyor."]], "Zamir aynı; fiil eki (-t / -en) farkı gösterir. İkinci cümle bağlama göre resmî 'siz' de olabilir."],
    ["Şeyler için zamir", [["Der Tisch ist alt. Er ist aus Holz.", "Masa eski. Ahşaptan."], ["Die Tasche ist alt. Sie ist aus Leder.", "Çanta eski. Deriden."]], "Türkçede şeyler için 'o' denir; Almancada zamir artikele göre seçilir."]
  ],
  err: [
    ["Komme aus der Türkei.", "Ich komme aus der Türkei.", "Nötr, tam bildirme cümlesinde özne yazılır: Ich komme aus der Türkei. (Emirde ve kısa, eksiltili konuşmada özne kullanılmayabilir.)"],
    ["Der Tisch ist neu. Es ist groß.", "Der Tisch ist neu. Er ist groß.", "der Tisch eril → er."],
    ["Wie heißen sie? (resmî soru)", "Wie heißen Sie?", "Resmî hitap Sie büyük harfle yazılır."],
    ["Du kommen morgen.", "Du kommst morgen.", "du ile fiil -st alır."]
  ],
  mem: [["image", "Artikelin son harfine bak: deR → eR, diE → siE, daS → eS."], ["rule", "Büyük S'li Sie bir saygı şapkası takar; fiil de 'onlar' biçimine geçer: Sie kommen, Sie sind."]],
  q: [
    mc("'Siz' (resmî) ile doğru soru hangisi?", ["Wie heißen Sie?", "Wie heißt du?", "Wie heißen sie?"], 0, "Resmî hitap: Sie, büyük harf, fiil -en.", { 1: "Bu samimi (du) hitaptır.", 2: "Küçük harfle sie 'onlar' demektir." }),
    gap("___ heiße Maria.", "ben", ["Ich"], "heiße → ich."),
    gap("Woher kommst ___?", "sen", ["du"], "kommst: du biçimi."),
    gap("Der Schlüssel? ___ liegt auf dem Tisch.", "der Schlüssel → zamir", ["Er"], "der → er.", { Es: "der Schlüssel eril: er.", Sie: "der Schlüssel eril: er." }),
    gap("Die Lampe ist neu. ___ ist schön.", "die Lampe → zamir", ["Sie"], "die → sie (cümle başında büyük harf).", { Er: "die Lampe dişil: sie.", Es: "die Lampe dişil: sie." }),
    mc("Boşluk: ___ lernen Deutsch. (biz)", ["Wir", "Ihr", "Er"], 0, "lernen + biz → wir.", { 1: "ihr ile fiil lernt olurdu.", 2: "er ile fiil lernt olurdu." }),
    mc("'Sie kommt aus Polen.' Burada Sie kim?", ["o (bir kadın)", "onlar", "siz (resmî)"], 0, "Fiil -t (kommt): tekil 'o'. Onlar ve siz için kommen olurdu."),
    ord("Sıraya koy: Bugün geliyor musunuz? (birkaç arkadaşa)", ["kommt", "ihr", "heute"], ["Kommt ihr heute?"], "ihr + kommt; evet-hayır sorusunda fiil başta."),
    fix("Der Tisch ist neu. Es ist groß.", ["Der Tisch ist neu. Er ist groß."], "der Tisch → er."),
    tr("Resmî hitaba (Sie) çevir.", "Hast du Zeit?", ["Haben Sie Zeit?"], "Sie ile haben; soru: fiil başta."),
    tl("Onlar Berlin'de oturuyor.", ["Sie wohnen in Berlin.", "Sie leben in Berlin.", "In Berlin wohnen sie.", "In Berlin leben sie."], "sie (onlar) + -en."),
    tl("O (erkek) Köln'de çalışıyor.", ["Er arbeitet in Köln.", "In Köln arbeitet er."], "er + arbeitet."),
    mc("Tanımadığın bir doktora nasıl sorarsın?", ["Sprechen Sie Türkisch?", "Sprichst du Türkisch?", "Spricht sie Türkisch?"], 0, "Tanımadığın yetişkine Sie.", { 1: "du samimidir.", 2: "Bu, 'O (kadın) Türkçe konuşuyor mu?' demektir." })
  ],
  prod: [
    ["writing", "Kendini ve aileni 4–5 cümleyle tanıt: ich, er/sie ve wir kullan.", "Ich heiße Ayşe. Ich komme aus der Türkei. Mein Mann heißt Murat. Er arbeitet in Köln. Wir wohnen in Bonn.", "Adım Ayşe. Türkiye'denim. Eşimin adı Murat. Köln'de çalışıyor. Bonn'da oturuyoruz.", ["ich, er/sie, wir doğru", "Fiil ekleri", "Özne her cümlede yazılmış"]],
    ["speaking", "Kursta tanışma: önce bir öğrenciye (du), sonra öğretmene (Sie) adını ve nereli olduğunu sor.", "Wie heißt du? Woher kommst du? – Wie heißen Sie? Woher kommen Sie?", "Adın ne? Nerelisin? – Adınız ne? Nerelisiniz?", ["du ve Sie doğru yerde", "Fiil ekleri (-st / -en)", "Soru düzeni"]]
  ],
  rev: [["recall", "Adınız ne? (resmî)", "Wie heißen Sie?"], ["recognition", "Onlar Berlin'de oturuyor.", "Sie wohnen in Berlin."], ["production", "Anahtar nerede? – Masanın üstünde. (er)", "Wo ist der Schlüssel? – Er liegt auf dem Tisch."], ["contrast", "Vaktin var mı? / Vaktiniz var mı?", "Hast du Zeit? / Haben Sie Zeit?"]]
});

L({ id: "A1-02", cv: 3, related: ["A1-01", "A1-18"], src: "Verbflexion: sein und haben",
  sub: ["sein çekimi", "haben çekimi", "kimlik ve sahiplik", "yaş, açlık, zaman kalıpları"],
  goals: ["sein ve haben fiillerini Präsens'te bütün kişilerde çekimler.", "Kimlik, meslek, yaş, yer ve durum için sein; sahiplik ve Hunger / Durst / Zeit gibi isim kalıpları için haben kullanır.", "Türkçedeki '-im var' ve yaş, açlık, zaman kalıplarını doğru fiille kurar."],
  rules: [
    ["sein", "sein düzensizdir: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.", "Subjekt + sein + Name / Beruf / Adjektiv / Ort", "Kimlik, meslek, nereli olma, durum: Ich bin Lehrer. Er ist müde. Wir sind in Köln."],
    ["haben", "haben: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.", "Subjekt + haben + Akkusativ", "Türkçedeki '-im var' yapısı: Arabam var → Ich habe ein Auto. Nesne Akkusativ'dedir (einen Bruder)."],
    ["Kalıplar", "Yaş sein ile; açlık, susuzluk ve zaman haben ile söylenir: Ich bin 30 (Jahre alt). Ich habe Hunger. Hast du Zeit?", "sein + Alter · haben + Hunger / Durst / Zeit", "Türkçede 'acıktım' bir fiildir; Almancada Ich habe Hunger (ya da Ich bin hungrig)."]
  ],
  tables: [["Çekim", ["", "sein", "haben"], [["ich", "bin", "habe"], ["du", "bist", "hast"], ["er / sie / es", "ist", "hat"], ["wir", "sind", "haben"], ["ihr", "seid", "habt"], ["sie / Sie", "sind", "haben"]]]],
  ex: [
    ["Ich bin Ali.", "Ben Ali'yim.", "sein: kimlik."],
    ["Sie ist Krankenschwester.", "O hemşire.", "Meslek: sein, artikelsiz."],
    ["Wir sind aus der Türkei.", "Türkiyeliyiz.", "sein + aus: nereli olma."],
    ["Bist du müde?", "Yorgun musun?", "Soru: fiil başta."],
    ["Wir haben zwei Kinder.", "İki çocuğumuz var.", "haben: sahiplik."],
    ["Hast du ein Auto?", "Araban var mı?", "du hast."],
    ["Er hat heute keine Zeit.", "Bugün vakti yok.", "er hat."],
    ["Ich bin 35 Jahre alt.", "35 yaşındayım.", "Yaş: sein."],
    ["Habt ihr Hunger?", "Acıktınız mı?", "ihr habt."],
    ["Seid ihr zu Hause?", "Evde misiniz?", "ihr seid."],
    ["Das ist mein Bruder. Er hat eine Wohnung in Köln.", "Bu benim erkek kardeşim (ya da ağabeyim). Köln'de bir dairesi var.", "sein (Das ist) ve haben (Er hat) yan yana."]
  ],
  cmp: [
    ["sein / haben: durum", [["Ich bin müde.", "Yorgunum."], ["Ich habe Hunger.", "Acıktım."]], "müde gibi durum sıfatlarında sein; Hunger, Durst, Zeit gibi belirli isim kalıplarında haben. Meslek gibi isim yüklemleri de sein ile kurulur: Ich bin Lehrer."],
    ["Kimlik / sahiplik", [["Er ist Arzt.", "O doktor."], ["Er hat ein Auto.", "Onun bir arabası var."]], "sein kimliği ya da mesleği, haben sahipliği bildirir."]
  ],
  err: [
    ["Ich habe 30 Jahre alt.", "Ich bin 30 Jahre alt.", "Yaş sein ile söylenir."],
    ["Ich bin Hunger.", "Ich habe Hunger.", "Hunger bir isimdir: haben."],
    ["Er habt zwei Kinder.", "Er hat zwei Kinder.", "er ile hat."],
    ["Wir seid aus Syrien.", "Wir sind aus Syrien.", "wir ile sind; seid yalnız ihr ile."]
  ],
  mem: [["rule", "Türkçede 'var' diyorsan çoğu zaman haben: Param var → Ich habe Geld. '-im / -sın' ile kimlik, meslek ya da durum söylüyorsan sein: Öğretmenim → Ich bin Lehrer. Dikkat: 'acıktım, susadım' Almancada haben ile: Ich habe Hunger / Durst."], ["image", "sein bir aile fotoğrafıdır, herkesin yüzü farklı: ich bin, du bist, er ist, wir sind, ihr seid, sie sind."]],
  q: [
    gap("Ich ___ müde.", "sein", ["bin"], "ich bin."),
    gap("Wir ___ zwei Kinder.", "haben", ["haben"], "wir haben."),
    gap("___ du Zeit?", "haben", ["Hast"], "du hast; soru: fiil başta.", { Habst: "Düzensiz: du hast." }),
    gap("Er ___ Lehrer.", "sein", ["ist"], "er ist."),
    mc("Boşluk: ___ ihr zu Hause?", ["Seid", "Sind", "Ist"], 0, "ihr seid.", { 1: "sind: wir ve sie/Sie ile.", 2: "ist: er/sie/es ile." }),
    mc("'35 yaşındayım.' doğru çeviri hangisi?", ["Ich bin 35 Jahre alt.", "Ich habe 35 Jahre alt.", "Ich habe 35 Jahre."], 0, "Yaş: sein + Jahre alt.", { 1: "Yaş haben ile söylenmez.", 2: "Yaş için sein kullanılır." }),
    mc("'Acıktım.' doğru çeviri hangisi?", ["Ich habe Hunger.", "Ich bin Hunger.", "Ich hat Hunger."], 0, "Hunger isim: haben.", { 1: "Hunger bir isimdir; sein ile kullanılmaz.", 2: "ich ile habe." }),
    ord("Sıraya koy: Araban var mı?", ["hast", "du", "ein", "Auto"], ["Hast du ein Auto?"], "Evet-hayır sorusu: fiil başta."),
    fix("Wir seid aus Syrien.", ["Wir sind aus Syrien."], "wir sind."),
    fix("Er habt keine Zeit.", ["Er hat keine Zeit."], "er hat."),
    tr("Cümleyi 'wir' ile yeniden yaz.", "Ich bin müde und habe Hunger.", ["Wir sind müde und haben Hunger."], "wir sind, wir haben."),
    tl("İki çocuğumuz var.", ["Wir haben zwei Kinder."], "Sahiplik: haben."),
    tl("O (kadın) hemşire.", ["Sie ist Krankenschwester.", "Sie ist Pflegerin.", "Sie ist Pflegefachfrau."], "Meslek: sein, artikelsiz.")
  ],
  prod: [
    ["writing", "Kendini 4 cümleyle tanıt: ad, yaş, meslek, aile (sein ve haben).", "Ich bin Emre. Ich bin 28 Jahre alt. Ich bin Koch. Ich habe eine Schwester und einen Bruder.", "Ben Emre. 28 yaşındayım. Aşçıyım. Bir kız kardeşim ve bir erkek kardeşim var.", ["sein ve haben doğru yerde", "Çekim", "Yaş sein ile"]],
    ["speaking", "Bir arkadaşına sor: Yorgun musun? Vaktin var mı? Acıktın mı? Sonra kendi cevabını ver.", "Bist du müde? Hast du Zeit? Hast du Hunger? – Ich bin nicht müde, aber ich habe Hunger.", "Yorgun musun? Vaktin var mı? Acıktın mı? – Yorgun değilim ama acıktım.", ["du bist / du hast", "Soru düzeni", "Cevapta ich bin / ich habe"]]
  ],
  rev: [["recall", "Yorgun musun?", "Bist du müde?"], ["recognition", "İki çocuğumuz var.", "Wir haben zwei Kinder."], ["production", "35 yaşındayım.", "Ich bin 35 Jahre alt."], ["contrast", "Yorgunum. / Acıktım.", "Ich bin müde. / Ich habe Hunger."]]
});

L({ id: "A1-03", cv: 3, related: ["A1-04", "A1-05"], src: "Verbflexion im Präsens",
  sub: ["kök + kişi eki", "-t / -d köklerde -e-", "-s / -ß / -z köklerde du", "wir = mastar"],
  goals: ["Düzenli fiilleri kök + kişi eki ile bütün kişilerde çekimler.", "-t ya da -d ile biten köklerde araya -e- ekler (arbeitest, findet).", "-s, -ß, -z ile biten köklerde du biçimini yalnız -t ile kurar (heißt, tanzt)."],
  rules: [
    ["Kök + ek", "Mastardan -en (ya da -n) atılır, köke kişi eki eklenir: lern-en → ich lerne, du lernst, er lernt, wir lernen, ihr lernt, sie/Sie lernen.", "Stamm + -e · -st · -t · -en · -t · -en", "wir ve sie/Sie biçimi mastarla aynıdır. -eln / -ern ile biten fiillerde mastardan yalnız -n atılır: wandern → wir wandern, du wanderst; sammeln → wir sammeln, ich sammle (ich biçiminde e düşer)."],
    ["-t / -d köklerde -e-", "Kök -t ya da -d ile bitiyorsa du, er ve ihr biçimlerinde araya -e- girer: arbeiten → du arbeitest, er arbeitet; finden → er findet.", "arbeit-e-st · arbeit-e-t", "Aynı şey öffnen, rechnen gibi bazı köklerde de olur: er öffnet."],
    ["-s / -ß / -z köklerde du", "Kök -s, -ß, -z ya da -x ile bitiyorsa du biçimine yalnız -t eklenir: heißen → du heißt, tanzen → du tanzt.", "du heiß-t (heißst değil)", null]
  ],
  tables: [["Çekim", ["", "lernen", "arbeiten", "heißen"], [["ich", "lerne", "arbeite", "heiße"], ["du", "lernst", "arbeitest", "heißt"], ["er / sie / es", "lernt", "arbeitet", "heißt"], ["wir", "lernen", "arbeiten", "heißen"], ["ihr", "lernt", "arbeitet", "heißt"], ["sie / Sie", "lernen", "arbeiten", "heißen"]]]],
  ex: [
    ["Ich lerne Deutsch.", "Almanca öğreniyorum.", "lern-e."],
    ["Du wohnst in Hamburg.", "Hamburg'da oturuyorsun.", "wohn-st."],
    ["Er arbeitet heute.", "O bugün çalışıyor.", "arbeit-e-t: -t kökü."],
    ["Wir kaufen Brot.", "Ekmek alıyoruz.", "wir = mastar biçimi."],
    ["Ihr spielt Fußball.", "Futbol oynuyorsunuz.", "ihr: -t."],
    ["Sie machen eine Pause.", "Mola veriyorlar.", "sie (çoğul): -en."],
    ["Wie heißt du?", "Adın ne?", "heiß-t: -ß kökü."],
    ["Sie findet den Schlüssel nicht.", "Anahtarı bulamıyor.", "find-e-t: -d kökü."],
    ["Was kochst du heute?", "Bugün ne pişiriyorsun?", "koch-st."],
    ["Wartest du auf den Bus?", "Otobüsü mü bekliyorsun?", "wart-e-st."]
  ],
  cmp: [
    ["lernt / arbeitet", [["Er lernt viel.", "Çok ders çalışıyor."], ["Er arbeitet viel.", "Çok çalışıyor (işte)."]], "Kök -t ile bitince araya -e- girer: arbeitet."],
    ["du lernst / du heißt", [["Du lernst schnell.", "Hızlı öğreniyorsun."], ["Du heißt Can.", "Adın Can."]], "Kök -ß ile bitince du biçimi yalnız -t alır."]
  ],
  err: [
    ["Er arbeit heute.", "Er arbeitet heute.", "Kök -t ile bitiyor: arbeit-e-t."],
    ["Du heißst Ali.", "Du heißt Ali.", "-ß kökünde du yalnız -t alır."],
    ["Wir lernt Deutsch.", "Wir lernen Deutsch.", "wir biçimi mastarla aynı: lernen."],
    ["Ich wohnen in Köln.", "Ich wohne in Köln.", "ich: kök + -e."]
  ],
  mem: [["rule", "Ekleri tekerleme gibi say: ich -e, du -st, er -t, wir -en, ihr -t, sie -en."], ["image", "-t ya da -d ile biten kök kişi eki -t / -st ile yan yana gelince söylemek zorlaşır; araya bir -e- girer: arbeit-e-t, du arbeit-e-st, er find-e-t."]],
  q: [
    gap("Ich ___ Deutsch.", "lernen", ["lerne"], "ich: -e."),
    gap("Er ___ heute.", "arbeiten", ["arbeitet"], "-t kökü: arbeit-e-t.", { arbeit: "Kök -t ile bitiyor: arbeitet.", arbeitt: "Araya -e- girer: arbeitet." }),
    gap("Wie ___ du?", "heißen", ["heißt"], "-ß kökü: du heißt.", { "heißst": "-ß kökünde du yalnız -t alır: heißt." }),
    gap("Wir ___ Brot.", "kaufen", ["kaufen"], "wir = mastar biçimi."),
    gap("___ du auf den Bus?", "warten", ["Wartest"], "-t kökü: du wart-e-st; soru: fiil başta.", { Wartst: "Araya -e- girer: wartest." }),
    mc("Boşluk: Ihr ___ Fußball.", ["spielt", "spielen", "spielst"], 0, "ihr: -t.", { 1: "spielen: wir ve sie/Sie.", 2: "spielst: du." }),
    mc("Hangi biçim doğru?", ["sie findet", "sie findt", "sie finden (o, kadın)"], 0, "-d kökü: find-e-t.", { 1: "Araya -e- gerekir.", 2: "finden çoğul ya da Sie biçimidir." }),
    ord("Sıraya koy: Bugün ne pişiriyorsun?", ["was", "kochst", "du", "heute"], ["Was kochst du heute?"], "W-sorusu: soru sözcüğü + fiil + özne."),
    fix("Wir lernt Deutsch.", ["Wir lernen Deutsch."], "wir: -en."),
    fix("Du heißst Ali.", ["Du heißt Ali."], "du heißt."),
    tr("Özneyi 'er' yap.", "Ich arbeite in Köln.", ["Er arbeitet in Köln."], "er arbeitet."),
    tl("Mola veriyorlar.", ["Sie machen eine Pause.", "Sie machen Pause."], "sie (çoğul) + machen."),
    tl("Hamburg'da oturuyorsun.", ["Du wohnst in Hamburg.", "Du lebst in Hamburg.", "In Hamburg wohnst du.", "In Hamburg lebst du."], "du: -st.")
  ],
  prod: [
    ["writing", "Bir gününü 4 cümleyle anlat; düzenli fiiller kullan (arbeiten, kochen, lernen, spielen …).", "Ich arbeite bis 16 Uhr. Dann koche ich. Am Abend lerne ich Deutsch. Meine Kinder spielen draußen.", "16'ya kadar çalışıyorum. Sonra yemek pişiriyorum. Akşam Almanca öğreniyorum. Çocuklarım dışarıda oynuyor.", ["Doğru kişi ekleri", "Fiil ikinci sırada", "En az dört farklı fiil"]],
    ["speaking", "Bir arkadaşını tanı: nerede oturuyor, nerede çalışıyor, ne öğreniyor? du ile üç soru sor.", "Wo wohnst du? Wo arbeitest du? Was lernst du?", "Nerede oturuyorsun? Nerede çalışıyorsun? Ne öğreniyorsun?", ["du biçimi (-st, -est)", "Soru düzeni", "Anlaşılır söyleyiş"]]
  ],
  rev: [["recall", "O bugün çalışıyor.", "Er arbeitet heute."], ["recognition", "Adın ne?", "Wie heißt du?"], ["production", "Otobüsü mü bekliyorsun?", "Wartest du auf den Bus?"], ["contrast", "Çok ders çalışıyor. / Çok çalışıyor (işte).", "Er lernt viel. / Er arbeitet viel."]]
});

L({ id: "A1-04", cv: 2, related: ["A1-03", "A1-19"], src: "Starke Verben: Vokalwechsel im Präsens",
  sub: ["a → ä", "e → i", "e → ie", "nehmen", "değişmeyen güçlü fiiller"],
  goals: ["Sık fiillerde du ve er/sie/es biçimindeki ünlü değişimini uygular (fährt, spricht, liest).", "nehmen'in özel biçimlerini (nimmst, nimmt) kullanır.", "Her güçlü fiilin Präsens'te ünlü değiştirmediğini bilir (er geht, er kommt)."],
  rules: [
    ["a → ä", "Bazı fiillerde du ve er/sie/es biçiminde a → ä olur: fahren → du fährst, er fährt; schlafen → er schläft; tragen → er trägt.", "du fährst · er fährt", "Diğer kişiler düzenlidir: wir fahren, ihr fahrt."],
    ["e → i / e → ie", "Bazı fiillerde e → i: sprechen → du sprichst, er spricht; helfen → er hilft; essen → er isst. e → ie: lesen → er liest; sehen → er sieht.", "du sprichst · er liest", "nehmen: du nimmst, er nimmt (çift m)."],
    ["Her güçlü fiil değişmez", "Präsens'te ünlüsü değişen fiiller ezberlenir. gehen, kommen, trinken, schreiben güçlü fiillerdir ama Präsens'te ünlüleri değişmez: er geht, er kommt.", "er geht · er kommt", "Sözlükte verilen 'er fährt' gibi biçime bak."]
  ],
  tables: [["Ünlü değişimi", ["", "fahren", "sprechen", "lesen", "nehmen"], [["ich", "fahre", "spreche", "lese", "nehme"], ["du", "fährst", "sprichst", "liest", "nimmst"], ["er / sie / es", "fährt", "spricht", "liest", "nimmt"], ["wir", "fahren", "sprechen", "lesen", "nehmen"], ["ihr", "fahrt", "sprecht", "lest", "nehmt"], ["sie / Sie", "fahren", "sprechen", "lesen", "nehmen"]], "Değişim yalnız du ve er/sie/es satırlarında."]],
  ex: [
    ["Du liest ein Buch.", "Bir kitap okuyorsun.", "e → ie: liest."],
    ["Er fährt mit dem Bus.", "Otobüsle gidiyor.", "a → ä: fährt."],
    ["Sprichst du Deutsch?", "Almanca konuşuyor musun?", "e → i: sprichst."],
    ["Sie nimmt einen Kaffee.", "Bir kahve alıyor.", "nehmen: nimmt."],
    ["Das Baby schläft.", "Bebek uyuyor.", "a → ä: schläft."],
    ["Er hilft seiner Mutter.", "Annesine yardım ediyor.", "e → i: hilft."],
    ["Was isst du gern?", "Ne yemeyi seversin?", "essen: du isst."],
    ["Siehst du das Schild?", "Tabelayı görüyor musun?", "e → ie: siehst."],
    ["Wir fahren nach Berlin.", "Berlin'e gidiyoruz.", "wir: değişim yok."],
    ["Er kommt aus Syrien.", "Suriye'den geliyor.", "kommen: değişmez."]
  ],
  cmp: [
    ["ich / du", [["Ich fahre nach Hause.", "Eve gidiyorum."], ["Du fährst nach Hause.", "Eve gidiyorsun."]], "Değişim ich'te yok, du'da var."],
    ["wir / er", [["Wir sprechen Türkisch.", "Türkçe konuşuyoruz."], ["Er spricht Türkisch.", "Türkçe konuşuyor."]], "wir biçimi düzenli, er biçiminde e → i."],
    ["Değişen / değişmeyen", [["Sie liest die Zeitung.", "Gazeteyi okuyor."], ["Sie schreibt eine E-Mail.", "Bir e-posta yazıyor."]], "lesen değişir (liest), schreiben değişmez (schreibt)."]
  ],
  err: [
    ["Er fahrt nach Köln.", "Er fährt nach Köln.", "fahren: er fährt."],
    ["Du sprechst gut Deutsch.", "Du sprichst gut Deutsch.", "e → i."],
    ["Sie nehmt den Bus.", "Sie nimmt den Bus.", "nehmen: sie nimmt."],
    ["Wir fährt nach Hause.", "Wir fahren nach Hause.", "wir biçiminde ünlü değişmez ve -en eklenir."]
  ],
  mem: [["rule", "Değişim yalnız 'sen' ve 'o'da: du ve er/sie/es fiilin şapkalı hâlini alır (fährt, liest)."], ["sound", "nehmen → nimmt: kısa i ve çift m."]],
  q: [
    gap("Du ___ ein Buch.", "lesen", ["liest"], "e → ie: du liest.", { lest: "du biçiminde e → ie: liest." }),
    gap("Er ___ mit dem Bus.", "fahren", ["fährt"], "a → ä: er fährt.", { fahrt: "er biçiminde a → ä: fährt." }),
    gap("___ du Deutsch?", "sprechen", ["Sprichst"], "e → i; soru: fiil başta.", { Sprechst: "du biçiminde e → i: sprichst." }),
    gap("Sie ___ einen Kaffee.", "nehmen · o (kadın)", ["nimmt"], "nehmen: sie nimmt.", { nehmt: "Düzensiz: sie nimmt." }),
    gap("Wir ___ nach Berlin.", "fahren", ["fahren"], "wir: değişim yok.", { "fähren": "wir biçiminde ünlü değişmez." }),
    mc("Boşluk: Das Baby ___.", ["schläft", "schlaft", "schlafen"], 0, "a → ä: es schläft.", { 1: "Ünlü değişimi eksik.", 2: "schlafen çoğul ya da wir biçimidir." }),
    mc("Hangi fiil Präsens'te ünlü DEĞİŞTİRMEZ?", ["kommen", "sehen", "helfen"], 0, "kommen: er kommt.", { 1: "sehen: er sieht.", 2: "helfen: er hilft." }),
    ord("Sıraya koy: Ne yemeyi seversin?", ["was", "isst", "du", "gern"], ["Was isst du gern?"], "essen: du isst."),
    fix("Du sprechst gut Deutsch.", ["Du sprichst gut Deutsch."], "du sprichst."),
    fix("Er fahrt heute nach Köln.", ["Er fährt heute nach Köln."], "er fährt."),
    tr("Özneyi 'er' yap ve fiili uyarla. (Kendi annesi kastediliyorsa seiner, konuşanın annesiyse meiner.)", "Ich helfe meiner Mutter.", ["Er hilft seiner Mutter.", "Er hilft meiner Mutter."], "helfen: er hilft."),
    tl("Tabelayı görüyor musun?", ["Siehst du das Schild?"], "sehen: du siehst."),
    tl("Gazeteyi okuyor. (o, kadın)", ["Sie liest die Zeitung."], "lesen: sie liest.")
  ],
  prod: [
    ["writing", "Ailenden üç kişinin bir alışkanlığını yaz; lesen, fahren, sprechen, essen fiillerinden kullan.", "Mein Vater liest jeden Tag die Zeitung. Meine Schwester fährt mit dem Fahrrad zur Arbeit. Mein Bruder spricht gut Englisch.", "Babam her gün gazete okur. Kız kardeşim işe bisikletle gider. Erkek kardeşim iyi İngilizce konuşur.", ["er/sie biçiminde ünlü değişimi", "Fiil ikinci sırada", "Üç farklı fiil"]],
    ["speaking", "Arkadaşına sor: hangi dilleri konuşuyor, ne okuyor, işe neyle gidiyor? Sonra cevaplarını 'sie/er' ile başkasına anlat.", "Welche Sprachen sprichst du? Was liest du gern? Wie fährst du zur Arbeit? – Sie spricht Arabisch und Deutsch. Sie liest gern Romane. Sie fährt mit der U-Bahn.", "Hangi dilleri konuşuyorsun? Ne okumayı seversin? İşe nasıl gidiyorsun? – Arapça ve Almanca konuşuyor. Roman okumayı seviyor. Metroyla gidiyor.", ["du ve sie biçimleri", "Ünlü değişimi", "Soru düzeni"]]
  ],
  rev: [["recall", "Bir kitap okuyorsun.", "Du liest ein Buch."], ["recognition", "Otobüsle gidiyor.", "Er fährt mit dem Bus."], ["production", "Bir kahve alıyor. (o, kadın)", "Sie nimmt einen Kaffee."], ["contrast", "Türkçe konuşuyoruz. / Türkçe konuşuyor.", "Wir sprechen Türkisch. / Er spricht Türkisch."]]
});

L({ id: "A1-05", cv: 3, related: ["A1-06", "A1-07", "A1-26"], src: "Verbzweitstellung im Aussagesatz",
  sub: ["çekimli fiil ikinci öğe", "özne fiilden sonra", "öğe = kelime grubu", "zaman–yer eğilimi"],
  goals: ["Bildirme cümlesinde çekimli fiili ikinci öğeye koyar.", "Zaman, yer ya da başka bir öğe başa gelince özneyi fiilden sonraya alır (Heute arbeite ich).", "Kelime gruplarını tek öğe olarak sayar (Am Montag, mein Bruder)."],
  rules: [
    ["Fiil ikinci öğe", "Nötr bildirme cümlesinde çekimli fiil ikinci öğedir (V2). Birinci öğe özne, zaman, yer ya da nesne olabilir.", "Position 1 + finites Verb + …", "Öğe bir kelime grubu olabilir: Am Montag (1) arbeite (2) ich."],
    ["Özne fiilden sonra", "Birinci öğede özne yoksa çekimli fiil yine ikinci öğede kalır; özne fiilden sonra gelir. Çoğu zaman hemen arkasındadır, ama zamir gibi öğeler araya girebilir: Heute hat mir der Chef geholfen.", "Heute + arbeite + ich", "Türkçede yüklem sondadır; Almancada çekimli fiil ikinci yerdedir."],
    ["Sıra eğilimi", "Özne başta olduğunda zaman bilgisi çoğunlukla yer bilgisinden önce gelir: Ich arbeite heute in Köln.", "Subjekt + Verb + Zeit + Ort", "Bu bir eğilimdir; başka sıralar vurgu için mümkündür ve hata sayılmaz."]
  ],
  tables: [["Aynı cümle, farklı başlangıç", ["1. öğe", "2. öğe (fiil)", "devamı"], [["Ich", "arbeite", "heute in Köln."], ["Heute", "arbeite", "ich in Köln."], ["In Köln", "arbeite", "ich heute."]]]],
  ex: [
    ["Ich arbeite heute.", "Bugün çalışıyorum.", "ich (1) arbeite (2)."],
    ["Heute arbeite ich.", "Bugün çalışıyorum.", "heute (1) arbeite (2) ich."],
    ["Am Montag beginnt der Kurs.", "Kurs pazartesi başlıyor.", "Am Montag tek öğe."],
    ["Mein Bruder wohnt in Bremen.", "Erkek kardeşim Bremen'de oturuyor.", "Mein Bruder tek öğe."],
    ["Jetzt trinken wir Tee.", "Şimdi çay içiyoruz.", "jetzt (1) trinken (2) wir."],
    ["In Deutschland lebe ich seit zwei Jahren.", "İki yıldır Almanya'da yaşıyorum.", "Yer öğesi başta."],
    ["Morgen hat sie frei.", "Yarın izinli.", "morgen (1) hat (2) sie."],
    ["Den Kaffee trinke ich ohne Zucker.", "Kahveyi şekersiz içiyorum.", "Nesne başta (vurgu); fiil yine ikinci."],
    ["Um acht Uhr frühstücken wir.", "Saat sekizde kahvaltı yapıyoruz.", "Um acht Uhr tek öğe."],
    ["Leider habe ich keine Zeit.", "Maalesef vaktim yok.", "leider (1) habe (2) ich."]
  ],
  cmp: [
    ["Özne başta / zaman başta", [["Wir essen um sieben.", "Saat yedide yemek yiyoruz."], ["Um sieben essen wir.", "Saat yedide yemek yiyoruz."]], "Anlam aynı; bildirme cümlesinde fiil ikinci öğede kalır, özne yer değiştirir."],
    ["Türkçe / Almanca sıra", [["Ich lerne heute Deutsch.", "Bugün Almanca öğreniyorum."], ["Heute lerne ich Deutsch.", "Bugün Almanca öğreniyorum."]], "Türkçede fiil sonda; Almancada iki sırada da çekimli fiil ikinci öğe."]
  ],
  err: [
    ["Heute ich arbeite.", "Heute arbeite ich.", "Fiil ikinci öğe; özne fiilden sonra."],
    ["Ich heute arbeite.", "Ich arbeite heute.", "Fiil ikinci öğe."],
    ["Am Montag der Kurs beginnt.", "Am Montag beginnt der Kurs.", "Am Montag tek öğe; fiil hemen sonra."],
    ["Leider ich habe keine Zeit.", "Leider habe ich keine Zeit.", "leider birinci öğe; fiil ikinci."]
  ],
  mem: [["image", "Fiil cümlenin ikinci sandalyesinde oturur; birinci sandalyeye kim oturursa otursun, fiil yerini bırakmaz."], ["rule", "Kelimeleri değil öğeleri say: 'Am Montag' 1 öğe, 'mein Bruder' 1 öğe."]],
  q: [
    mc("Doğru cümleyi seç.", ["Heute arbeite ich.", "Heute ich arbeite.", "Ich heute arbeite."], 0, "Fiil ikinci öğe.", { 1: "Özne fiilden sonra gelmeli.", 2: "Fiil ikinci öğe olmalı." }),
    ord("Sıraya koy (morgen ile başla): Yarın izinli.", ["morgen", "hat", "sie", "frei"], ["Morgen hat sie frei."], "Morgen (1) hat (2) sie."),
    ord("Sıraya koy (Am Montag ile başla): Kurs pazartesi başlıyor.", ["am", "Montag", "beginnt", "der", "Kurs"], ["Am Montag beginnt der Kurs."], "Am Montag tek öğe; fiil ikinci."),
    tr("'Heute' ile başlat.", "Ich lerne heute Deutsch.", ["Heute lerne ich Deutsch."], "Heute (1) lerne (2) ich.", { "Heute ich lerne Deutsch.": "Fiil ikinci öğe: Heute lerne ich." }),
    tr("'Um acht Uhr' ile başlat.", "Wir frühstücken um acht Uhr.", ["Um acht Uhr frühstücken wir."], "Zaman öğesi başta; fiil ikinci."),
    tr("'Leider' ile başlat.", "Ich habe leider keine Zeit.", ["Leider habe ich keine Zeit."], "leider (1) habe (2) ich."),
    fix("Am Montag der Kurs beginnt.", ["Am Montag beginnt der Kurs."], "Fiil ikinci öğe."),
    fix("Jetzt wir trinken Tee.", ["Jetzt trinken wir Tee."], "Jetzt (1) trinken (2) wir."),
    mc("Boşluk: In Deutschland ___ seit zwei Jahren.", ["lebe ich", "ich lebe", "leben ich"], 0, "Yer öğesi başta; fiil + özne.", { 1: "Fiil ikinci öğe olmalı.", 2: "ich ile lebe." }),
    mc("'Mein Bruder wohnt in Bremen.' Birinci öğe hangisi?", ["Mein Bruder", "Mein", "wohnt"], 0, "Mein Bruder birlikte tek öğedir."),
    gap("Den Kaffee ___ ich ohne Zucker.", "trinken", ["trinke"], "Nesne başta; fiil ikinci: trinke ich."),
    tl("Bugün çalışıyorum. (Heute ile başla)", ["Heute arbeite ich."], "Heute (1) arbeite (2) ich.", { "Heute ich arbeite.": "Fiil ikinci öğe: Heute arbeite ich." }),
    tl("Şimdi çay içiyoruz.", ["Jetzt trinken wir Tee.", "Wir trinken jetzt Tee."], "Fiil ikinci öğe.")
  ],
  prod: [
    ["writing", "Bir gününü 4 cümleyle yaz; her cümleye farklı bir zaman ifadesiyle başla (Am Morgen, Dann, Am Nachmittag, Am Abend).", "Am Morgen trinke ich Tee. Dann fahre ich zur Arbeit. Am Nachmittag lerne ich Deutsch. Am Abend koche ich für meine Familie.", "Sabah çay içiyorum. Sonra işe gidiyorum. Öğleden sonra Almanca öğreniyorum. Akşam ailem için yemek pişiriyorum.", ["Her cümlede fiil ikinci", "Özne fiilden sonra", "Dört farklı başlangıç"]],
    ["speaking", "Hafta sonu planını anlat: üç cümle, her biri bir zaman ifadesiyle başlasın (Am Samstag, Am Sonntag, Danach).", "Am Samstag kaufe ich ein. Am Sonntag besuche ich meine Eltern. Danach gehen wir spazieren.", "Cumartesi alışveriş yapıyorum. Pazar anne ve babamı ziyaret ediyorum. Sonra yürüyüşe çıkıyoruz.", ["Fiil ikinci öğe", "Özne fiilden sonra", "Anlaşılır plan"]]
  ],
  rev: [["recall", "Bugün çalışıyorum. (Heute ile)", "Heute arbeite ich."], ["recognition", "Kurs pazartesi başlıyor.", "Am Montag beginnt der Kurs."], ["production", "Maalesef vaktim yok. (Leider ile)", "Leider habe ich keine Zeit."], ["contrast", "Saat yedide yemek yiyoruz. (iki sıra)", "Wir essen um sieben. / Um sieben essen wir."]]
});
