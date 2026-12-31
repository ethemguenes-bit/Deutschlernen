// B2-13 … B2-15, B2-17 … B2-19 (B2-16 2. aşamada yazıldı)
L({ id: "B2-13", cv: 4, related: ["B2-12", "B1-22", "C1-01"], src: "Verbalisierung",
  sub: ["isim öbeği → yan cümle", "nach / vor / bei → nachdem / bevor / wenn, als", "wegen / trotz → weil / obwohl", "zur / zum → um … zu / damit", "Genitiv → özne ya da nesne"],
  goals: ["Edat + isim öbeklerini uygun bağlaçla yan cümleye açar.", "İsimdeki gizli özneyi ve zamanı yan cümlede açıkça gösterir.", "Resmî metni günlük dile çevirirken fiilli üslubu kullanır."],
  rules: [
    ["Edat → bağlaç", "nach → nachdem (zaman kayması!), vor → bevor, bei → wenn/als, während → während, wegen → weil, trotz → obwohl, zu → um … zu / damit, durch → indem.", "Nach dem Essen … → Nachdem wir gegessen hatten, …", "nachdem: standart dilde ana cümle Präteritum ise yan cümle Plusquamperfekt (Präsens ise Perfekt). Diğer bağlaçlarda (bevor, wenn/als, während) zaman kaydırılmaz."],
    ["Özne ve nesne", "Genitiv nesne ya da özne olabilir; iyelik zamiri çoğunlukla özneye döner. Anlamı ve yapanı koruyan biçimi seç.", "die Reparatur des Autos → (jemand) repariert das Auto · seine Ankunft → er kommt an", "Edilgen de olabilir: Nach der Reparatur des Autos … → Nachdem das Auto repariert worden war, …"],
    ["Sıfat → zarf", "İsim önündeki sıfat fiilin yanında zarfa döner.", "die schnelle Antwort → er antwortet schnell", "Bkz. B2-12 (ters yön)."]
  ],
  tables: [["İsim öbeği → yan cümle", ["İsim öbeği", "Yan cümle"], [["Nach dem Studium …", "Nachdem ich studiert hatte, …"], ["Vor der Prüfung …", "Bevor ich die Prüfung schrieb, …"], ["Bei schlechtem Wetter …", "Wenn das Wetter schlecht ist, …"], ["Wegen der Verspätung …", "Weil der Zug Verspätung hatte, …"], ["Trotz des Lärms …", "Obwohl es laut war, …"], ["Zur Vorbereitung …", "Um mich vorzubereiten, …"], ["Durch tägliches Üben …", "Indem man täglich übt, …"]]]],
  ex: [
    ["Nachdem er angekommen war, rief er an.", "Vardıktan sonra aradı.", "Nach seiner Ankunft →"],
    ["Bevor wir abreisen, packen wir.", "Yola çıkmadan önce bavul hazırlıyoruz.", "Vor der Abreise →"],
    ["Wenn es regnet, bleiben wir zu Hause.", "Yağmur yağarsa evde kalırız.", "Bei Regen →"],
    ["Weil es stark geschneit hatte, waren die Straßen gesperrt.", "Çok kar yağdığı için yollar kapalıydı.", "Wegen des starken Schneefalls →"],
    ["Obwohl sie krank war, ging sie zur Arbeit.", "Hasta olmasına rağmen işe gitti.", "Trotz ihrer Krankheit →"],
    ["Um die Aussprache zu verbessern, übt er täglich.", "Telaffuzunu geliştirmek için her gün çalışıyor.", "Zur Verbesserung der Aussprache →"],
    ["Indem man regelmäßig liest, lernt man viele Wörter.", "Düzenli okuyarak çok kelime öğrenilir.", "Durch regelmäßiges Lesen →"],
    ["Während er studierte, arbeitete er in einem Café.", "Üniversitede okurken bir kafede çalıştı.", "Während seines Studiums →"],
    ["Nachdem das Auto repariert worden war, fuhren wir weiter.", "Araba tamir edildikten sonra yola devam ettik.", "Nach der Reparatur des Autos →"],
    ["Als die Kinder geboren wurden, zog die Familie aufs Land.", "Çocuklar doğduğunda aile kırsala taşındı.", "Bei der Geburt der Kinder →"]
  ],
  cmp: [
    ["nach / nachdem", [["Nach dem Essen gingen wir spazieren.", "Yemekten sonra yürüyüşe çıktık."], ["Nachdem wir gegessen hatten, gingen wir spazieren.", "Yemek yedikten sonra yürüyüşe çıktık."]], "Yan cümlede zaman kayması: hatten gegessen."],
    ["durch / indem", [["Durch Training wird man fit.", "Antrenmanla formda olunur."], ["Indem man trainiert, wird man fit.", "Antrenman yaparak formda olunur."]], "Yöntem: indem (B2-19)."]
  ],
  err: [
    ["Nachdem wir aßen, gingen wir spazieren.", "Nachdem wir gegessen hatten, gingen wir spazieren.", "nachdem: önceki zaman."],
    ["Trotz er krank war, …", "Obwohl er krank war, …", "trotz edat; bağlaç obwohl."],
    ["Wegen es regnete, …", "Weil es regnete, …", "wegen edat; bağlaç weil."],
    ["Um die Prüfung zu bestehen, damit ich lerne.", "Um die Prüfung zu bestehen, lerne ich.", "um … zu tek başına yeter."]
  ],
  mem: [["rule", "Edat → bağlaç; isim → fiil; Genitiv → özne/nesne; sıfat → zarf."], ["image", "Bir paketi aç: isim öbeğinin içindeki fiili dışarı çıkar."]],
  q: [
    gap("___ er angekommen war, rief er an. (Nach seiner Ankunft)", "bağlaç", ["Nachdem"], "nach → nachdem."),
    gap("___ es regnet, fällt das Spiel aus. (Bei Regen)", "bağlaç", ["Wenn", "Falls"], "bei → wenn."),
    gap("___ sie krank war, ging sie zur Arbeit. (Trotz ihrer Krankheit)", "bağlaç", ["Obwohl"], "trotz → obwohl.", { Trotz: "trotz edattır; bağlaç: obwohl." }),
    gap("___ man täglich übt, wird man besser. (Durch tägliches Üben)", "bağlaç", ["Indem", "Wenn"], "durch → indem."),
    gap("Nachdem wir gegessen ___, gingen wir los.", "zaman kayması", ["hatten"], "Plusquamperfekt."),
    mc("„Wegen der Verspätung des Zuges …“ fiilli karşılığı:", ["Weil der Zug Verspätung hatte, …", "Obwohl der Zug Verspätung hatte, …", "Damit der Zug Verspätung hatte, …"], 0, "wegen → weil."),
    mc("„Zur Vorbereitung auf die Prüfung …“", ["Um mich auf die Prüfung vorzubereiten, …", "Nachdem ich mich vorbereitet habe, …", "Obwohl ich mich vorbereite, …"], 0, "zu → um … zu."),
    ord("Sıraya koy: Yola çıkmadan önce bavul hazırlıyoruz.", ["Bevor", "wir", "abreisen", "packen", "wir"], ["Bevor wir abreisen, packen wir."], "bevor + fiil sonda; ana cümle fiille başlar."),
    tr("Yan cümleye aç.", "Während seines Studiums arbeitete er in einem Café.", ["Während er studierte, arbeitete er in einem Café."], "während + fiil sonda."),
    tr("Yan cümleye aç.", "Nach der Reparatur des Autos fuhren wir weiter.", ["Nachdem das Auto repariert worden war, fuhren wir weiter.", "Nachdem man das Auto repariert hatte, fuhren wir weiter."], "Edilgen ya da man."),
    fix("Trotz es kalt war, gingen wir schwimmen.", ["Obwohl es kalt war, gingen wir schwimmen."], "obwohl."),
    fix("Nachdem er ankam, rief er an.", ["Nachdem er angekommen war, rief er an."], "Plusquamperfekt."),
    tl("Hasta olmasına rağmen işe gitti.", ["Obwohl sie krank war, ging sie zur Arbeit.", "Obwohl er krank war, ging er zur Arbeit.", "Sie ging zur Arbeit, obwohl sie krank war.", "Er ging zur Arbeit, obwohl er krank war."], "obwohl.")
  ],
  prod: [
    ["writing", "Resmî bir duyuruyu bir arkadaşına günlük dille anlat (fiilli üslup).", "Die Bibliothek ist zu, weil gebaut wird. Wenn die Arbeiten fertig sind, macht sie wieder auf. Wenn du Fragen hast, kannst du an der Information fragen. Um Bücher zurückzugeben, kannst du den Briefkasten benutzen.", "Kütüphane kapalı, çünkü inşaat var. Çalışmalar bitince yeniden açılıyor. Sorun olursa danışmaya sorabilirsin. Kitapları iade etmek için posta kutusunu kullanabilirsin.", ["Dört yan cümle", "Doğru bağlaç", "Günlük üslup"]],
    ["speaking", "Bir haber başlığını kendi cümlelerinle açıkla: „Nach Streik: Züge fahren wieder“.", "Weil die Lokführer gestreikt hatten, fuhren drei Tage keine Züge. Nachdem sich die Bahn mit der Gewerkschaft geeinigt hatte, endete der Streik. Jetzt fahren die Züge wieder.", "Makinistler grev yaptığı için üç gün tren seferi yoktu. Demiryolu sendikayla anlaştıktan sonra grev sona erdi. Şimdi trenler yeniden çalışıyor.", ["weil / nachdem", "Zaman kayması", "Açıklık"]]
  ],
  rev: [["recall", "Vardıktan sonra aradı.", "Nachdem er angekommen war, rief er an."], ["recognition", "Yağmur yağarsa evde kalırız.", "Wenn es regnet, bleiben wir zu Hause."], ["production", "Telaffuzunu geliştirmek için her gün çalışıyor.", "Um die Aussprache zu verbessern, übt er täglich."], ["contrast", "trotz + isim / obwohl + cümle", "Trotz der Kälte … / Obwohl es kalt war, …"]]
});

L({ id: "B2-14", cv: 2, related: ["B1-33", "B2-15", "B2-16"], src: "Partizip I",
  sub: ["mastar + -d (lachend, wartend)", "sıfat eki (der wartende Gast)", "eşzaman ve etken anlam", "ilgi cümlesine dönüşüm", "zarf olarak: lachend kam sie herein"],
  goals: ["Partizip I'i mastar + -d ile kurar ve sıfat ekiyle kullanır.", "Partizip I'in etken ve eşzaman anlamını ilgi cümlesiyle eşleştirir.", "Partizip I'i zarf olarak (lächelnd, singend) kullanır."],
  rules: [
    ["Biçim", "Mastar + -d: lachen → lachend, schlafen → schlafend. sein → seiend (nadir), tun → tuend.", "ein schlafendes Kind · die steigenden Preise", "Sıfat gibi çekilir: der wartende Gast, mit wartenden Gästen."],
    ["Anlam", "Etken ve eşzamanlı: cümlenin anlattığı zamanda süren eylem (konuşma anı değil). İlgi cümlesine çevrilir: die damals lebende Frau = die Frau, die damals lebte. Bazıları sıfatlaşmıştır: spannend, reizend.", "die wartenden Gäste = die Gäste, die warten", "Türkçe: '-en / -an' (bekleyen misafirler)."],
    ["Zarf", "Çekimsiz kullanılırsa eylemin nasıl yapıldığını anlatır.", "Sie kam lachend herein. · Er antwortete zögernd.", "Bazı Partizip I'ler sıfatlaşmıştır: spannend, dringend, überzeugend."]
  ],
  tables: [["Partizip I", ["Mastar", "Partizip I", "Örnek"], [["warten", "wartend", "die wartenden Kunden"], ["schlafen", "schlafend", "ein schlafendes Baby"], ["steigen", "steigend", "steigende Preise"], ["kommen", "kommend", "in der kommenden Woche"], ["lächeln", "lächelnd", "Sie grüßte lächelnd."], ["folgen", "folgend", "die folgenden Fragen"]]]],
  ex: [
    ["Die wartenden Gäste sind müde.", "Bekleyen misafirler yorgun.", "Sıfat eki -en."],
    ["Ein schlafendes Kind lag auf dem Sofa.", "Kanepede uyuyan bir çocuk yatıyordu.", "Nötr: -es."],
    ["Wegen der steigenden Preise sparen viele Menschen.", "Artan fiyatlar nedeniyle birçok kişi tasarruf ediyor.", "Genitiv: -en."],
    ["In der kommenden Woche habe ich Urlaub.", "Gelecek hafta iznim var.", "kommend = nächst."],
    ["Sie kam lachend ins Zimmer.", "Odaya gülerek girdi.", "Zarf."],
    ["Bitte beantworten Sie die folgenden Fragen.", "Lütfen aşağıdaki soruları cevaplayın.", "folgend."],
    ["Der Film war sehr spannend.", "Film çok heyecanlıydı.", "Sıfatlaşmış."],
    ["Er hörte schweigend zu.", "Sessizce dinledi.", "Zarf."],
    ["Die streikenden Arbeiter fordern mehr Lohn.", "Grev yapan işçiler daha fazla ücret istiyor.", "= die Arbeiter, die streiken."],
    ["Das ist ein dringendes Problem.", "Bu acil bir sorun.", "dringend."]
  ],
  cmp: [
    ["Partizip I / ilgi cümlesi", [["die lachenden Kinder", "gülen çocuklar"], ["die Kinder, die lachen", "gülen çocuklar"]], "Anlam aynı; Partizip I daha kısa."],
    ["Partizip I / II", [["die kochende Suppe", "kaynayan çorba"], ["die gekochte Suppe", "pişmiş çorba"]], "I: süren, etken; II: bitmiş, edilgen."]
  ],
  err: [
    ["die wartende Gäste", "die wartenden Gäste", "Çoğul belirli: -en."],
    ["ein schlafend Kind", "ein schlafendes Kind", "Sıfat eki gerekir."],
    ["Sie kam lachende herein.", "Sie kam lachend herein.", "Zarf çekimsiz."],
    ["die gesteigten Preise (artan)", "die steigenden Preise", "Süren eylem: Partizip I."]
  ],
  mem: [["rule", "Partizip I = mastar + d + sıfat eki: wartend → der wartende Gast."], ["image", "-end = 'o sırada -en': lachend = gülen."]],
  q: [
    gap("Die ___ Gäste sind ungeduldig. (warten)", "Partizip I + ek", ["wartenden"], "wartenden."),
    gap("Ein ___ Baby lag im Bett. (schlafen)", "nötr", ["schlafendes"], "schlafendes."),
    gap("Sie grüßte ___. (lächeln, zarf)", "çekimsiz", ["lächelnd"], "Zarf: lächelnd."),
    gap("Wegen der ___ Mieten ziehen viele weg. (steigen)", "Genitiv çoğul", ["steigenden"], "steigenden."),
    gap("Bitte lesen Sie den ___ Text. (folgen)", "Akk. eril", ["folgenden"], "den folgenden Text."),
    mc("„die streikenden Arbeiter“ =", ["die Arbeiter, die streiken", "die Arbeiter, die gestreikt haben", "die Arbeiter, die bestreikt werden"], 0, "Etken, eşzaman."),
    mc("„kaynayan su“", ["das kochende Wasser", "das gekochte Wasser", "das kochend Wasser"], 0, "Partizip I + -e."),
    ord("Sıraya koy: Odaya gülerek girdi.", ["Sie", "kam", "lachend", "ins", "Zimmer"], ["Sie kam lachend ins Zimmer."], "Zarf."),
    tr("Partizip I'e çevir.", "Die Kinder, die spielen, sind laut.", ["Die spielenden Kinder sind laut."], "spielenden."),
    tr("İlgi cümlesine aç.", "Der weinende Junge sucht seine Mutter.", ["Der Junge, der weint, sucht seine Mutter."], "der weint."),
    fix("Die lachende Kinder spielen im Park.", ["Die lachenden Kinder spielen im Park."], "-en."),
    fix("Er hörte schweigende zu.", ["Er hörte schweigend zu."], "Zarf çekimsiz."),
    tl("Artan fiyatlar nedeniyle birçok kişi tasarruf ediyor.", ["Wegen der steigenden Preise sparen viele Menschen.", "Wegen der steigenden Preise sparen viele Leute."], "steigenden.")
  ],
  prod: [
    ["writing", "Bir tren istasyonunu betimle: en az beş Partizip I.", "Auf dem Bahnsteig stehen wartende Reisende. Ein weinendes Kind hält die Hand seiner Mutter. Ein laut telefonierender Mann läuft hin und her. Die ankommenden Züge sind voll, und die abfahrenden Züge haben Verspätung.", "Perende bekleyen yolcular duruyor. Ağlayan bir çocuk annesinin elini tutuyor. Yüksek sesle telefonda konuşan bir adam bir ileri bir geri yürüyor. Gelen trenler dolu, kalkan trenlerin gecikmesi var.", ["Beş Partizip I", "Sıfat ekleri", "Canlı betimleme"]],
    ["speaking", "Bir film sahnesini anlat: insanlar nasıl hareket ediyor?", "Ein Mann kommt schreiend ins Zimmer. Die Frau sitzt schweigend am Tisch. Dann steht sie zitternd auf und geht weinend hinaus.", "Bir adam bağırarak odaya giriyor. Kadın masada sessizce oturuyor. Sonra titreyerek kalkıyor ve ağlayarak çıkıyor.", ["Zarf Partizip I", "Çekimsiz", "Akıcılık"]]
  ],
  rev: [["recall", "Bekleyen misafirler yorgun.", "Die wartenden Gäste sind müde."], ["recognition", "Lütfen aşağıdaki soruları cevaplayın.", "Bitte beantworten Sie die folgenden Fragen."], ["production", "Odaya gülerek girdi.", "Sie kam lachend ins Zimmer."], ["contrast", "kaynayan / pişmiş çorba", "die kochende Suppe / die gekochte Suppe"]]
});

L({ id: "B2-15", cv: 3, related: ["B2-14", "B2-07", "B2-16"], src: "Partizip II als Attribut",
  sub: ["Partizip II + sıfat eki", "edilgen anlam (geçişli fiiller)", "tamamlanmış hareket (sein'li fiiller)", "ilgi cümlesine dönüşüm", "sıfatlaşmış Partizip II"],
  goals: ["Partizip II'yi isim önünde sıfat ekiyle kullanır.", "Geçişli fiillerde edilgen, sein'li fiillerde tamamlanmış etken anlamı ayırt eder.", "Partizip II nitelemesini ilgi cümlesine ve tersine çevirir."],
  rules: [
    ["Biçim", "Partizip II + sıfat eki.", "das reparierte Auto · ein gekochtes Ei · die gestern gelieferten Pakete", "Ek, normal sıfat çekimine uyar."],
    ["Edilgen anlam", "Geçişli fiillerde: üzerinde iş yapılmış şey.", "das reparierte Auto = das Auto, das repariert worden ist", "Türkçe: '-miş / -ılmış' (tamir edilmiş araba)."],
    ["Tamamlanmış hareket", "sein ile çekilen değişim fiillerinde: olmuş, bitmiş durum.", "der angekommene Zug = der Zug, der angekommen ist · das gefallene Laub", "Her sein-fiili otomatik olmaz: tek başına der gegangene Mann doğal durmaz; uygun tamlayıcıyla olur: die ins Ausland gegangenen Fachkräfte. Durum değişimi bildiren fiiller en doğal olanlardır: der angekommene Zug, das eingeschlafene Kind."]
  ],
  tables: [["Partizip II nitelemesi", ["Partizip II", "Örnek", "İlgi cümlesi"], [["repariert", "das reparierte Auto", "das repariert worden ist"], ["gekocht", "ein gekochtes Ei", "das gekocht worden ist"], ["verloren", "der verlorene Schlüssel", "den man verloren hat / der verloren gegangen ist"], ["angekommen", "der angekommene Zug", "der angekommen ist"], ["gestohlen", "das gestohlene Fahrrad", "das gestohlen worden ist"]]]],
  ex: [
    ["Die gestern gelieferten Pakete sind hier.", "Dün teslim edilen paketler burada.", "Edilgen."],
    ["Ich esse gern ein gekochtes Ei.", "Haşlanmış yumurta yemeyi severim.", "Nötr: -es."],
    ["Die Polizei hat das gestohlene Fahrrad gefunden.", "Polis çalınan bisikleti buldu.", "Akk. nötr."],
    ["Der verspätete Zug kommt um 10 Uhr an.", "Geciken tren saat 10'da varıyor.", "verspätet."],
    ["Die angekommenen Gäste wurden begrüßt.", "Gelen misafirler karşılandı.", "sein-fiili: tamamlanmış."],
    ["Er sucht seinen verlorenen Schlüssel.", "Kaybolan anahtarını arıyor.", "Akk. eril."],
    ["Das renovierte Museum ist wieder geöffnet.", "Yenilenen müze yeniden açık.", "Edilgen."],
    ["Bitte füllen Sie das beigefügte Formular aus.", "Lütfen ekteki formu doldurun.", "Resmî."],
    ["Die gefallenen Blätter liegen auf dem Weg.", "Düşmüş yapraklar yolda duruyor.", "fallen → sein."],
    ["Sie ist eine bekannte Schriftstellerin.", "O tanınmış bir yazar.", "Sıfatlaşmış."]
  ],
  cmp: [
    ["Partizip I / II", [["die schließende Tür", "kapanan kapı"], ["die geschlossene Tür", "kapalı kapı"]], "I: süreç; II: sonuç."],
    ["Partizip II / ilgi cümlesi", [["das reparierte Auto", "tamir edilmiş araba"], ["das Auto, das repariert worden ist", "tamir edilmiş olan araba"]], "Partizip daha kısa; ilgi cümlesi daha açık."]
  ],
  err: [
    ["das reparierten Auto", "das reparierte Auto", "Nominativ nötr: -e."],
    ["ein gekocht Ei", "ein gekochtes Ei", "Sıfat eki."],
    ["der verlierte Schlüssel", "der verlorene Schlüssel", "verlieren → verloren."],
    ["die liefernden Pakete (teslim edilmiş)", "die gelieferten Pakete", "Edilgen: Partizip II."]
  ],
  mem: [["rule", "Partizip II nitelemesi = '-miş' + sıfat eki."], ["image", "Partizip I hareket hâlinde, Partizip II iş bitmiş."]],
  q: [
    gap("Das ___ Auto fährt wieder. (reparieren)", "Partizip II + ek", ["reparierte"], "reparierte."),
    gap("Ich hätte gern ein ___ Ei. (kochen)", "nötr, ein", ["gekochtes"], "gekochtes."),
    gap("Die Polizei fand das ___ Fahrrad. (stehlen)", "Akk. nötr", ["gestohlene"], "gestohlene."),
    gap("Er sucht seinen ___ Schlüssel. (verlieren)", "Akk. eril", ["verlorenen"], "verlorenen."),
    gap("Die ___ Gäste wurden begrüßt. (ankommen)", "çoğul", ["angekommenen"], "angekommenen."),
    mc("„das renovierte Haus“ =", ["das Haus, das renoviert worden ist", "das Haus, das renoviert", "das Haus, das renoviert wird"], 0, "Edilgen, tamamlanmış."),
    mc("„kapalı kapı“", ["die geschlossene Tür", "die schließende Tür", "die geschlossen Tür"], 0, "Partizip II + -e."),
    ord("Sıraya koy: Dün teslim edilen paketler burada.", ["Die", "gestern", "gelieferten", "Pakete", "sind", "hier"], ["Die gestern gelieferten Pakete sind hier."], "Zarf Partizip'in önünde."),
    tr("Partizip II nitelemesine çevir.", "Das Museum, das renoviert worden ist, ist wieder offen.", ["Das renovierte Museum ist wieder offen."], "renovierte."),
    tr("İlgi cümlesine aç.", "Der verspätete Zug kommt gleich.", ["Der Zug, der sich verspätet hat, kommt gleich.", "Der Zug, der Verspätung hat, kommt gleich."], "İlgi cümlesi."),
    fix("Das gestohlenen Fahrrad wurde gefunden.", ["Das gestohlene Fahrrad wurde gefunden."], "-e."),
    fix("Wir suchen den verlierten Ring.", ["Wir suchen den verlorenen Ring."], "verloren."),
    tl("Lütfen ekteki formu doldurun.", ["Bitte füllen Sie das beigefügte Formular aus."], "beigefügte.")
  ],
  prod: [
    ["writing", "Kayıp eşya bürosuna bir e-posta yaz: Partizip II nitelemeleri.", "Sehr geehrte Damen und Herren, ich habe gestern im Zug meine Tasche verloren. In der verlorenen Tasche waren ein geöffneter Brief und ein gebrauchtes Handy. Die Tasche ist ein Geschenk meiner verstorbenen Großmutter. Ich wäre für eine schnelle Antwort dankbar.", "Sayın yetkililer, dün trende çantamı kaybettim. Kayıp çantada açılmış bir mektup ve kullanılmış bir telefon vardı. Çanta, vefat etmiş büyükannemin bir hediyesi. Hızlı bir cevap için minnettar olurum.", ["Dört Partizip II", "Ekler", "Resmî"]],
    ["speaking", "Mutfakta ne var? Partizip II ile anlat.", "Im Kühlschrank gibt es gekochte Kartoffeln, geschnittenes Gemüse und gebratenes Hähnchen. Auf dem Tisch steht ein frisch gebackener Kuchen.", "Buzdolabında haşlanmış patates, doğranmış sebze ve kızarmış tavuk var. Masada taze pişmiş bir pasta duruyor.", ["Partizip II", "Sıfat ekleri", "Akıcılık"]]
  ],
  rev: [["recall", "Dün teslim edilen paketler burada.", "Die gestern gelieferten Pakete sind hier."], ["recognition", "Polis çalınan bisikleti buldu.", "Die Polizei hat das gestohlene Fahrrad gefunden."], ["production", "Kaybolan anahtarını arıyor.", "Er sucht seinen verlorenen Schlüssel."], ["contrast", "kapanan / kapalı kapı", "die schließende Tür / die geschlossene Tür"]]
});

L({ id: "B2-17", related: ["B1-04", "B1-11", "B1-08"], src: "Relativsatz im Genitiv",
  sub: ["dessen (eril/nötr)", "deren (dişil/çoğul)", "dessen/deren + isim (artikelsiz)", "sıfat eki: dessen neues Auto", "edat + dessen/deren"],
  goals: ["Sahiplik bildiren ilgi cümlelerini dessen ve deren ile kurar.", "dessen/deren'i öncül isme göre seçer; ardından gelen ismin artikelini düşürür.", "Ardından gelen sıfatı güçlü çekimle çeker ve edatla kullanır."],
  rules: [
    ["Seçim", "Öncül eril/nötr → dessen; dişil/çoğul → deren. Seçim sahip olana göre, sahip olunana göre değil.", "der Mann, dessen Frau … · die Frau, deren Sohn … · die Kinder, deren Eltern …", "Türkçe: '-ının … olduğu' (oğlu burada okuyan kadın)."],
    ["Artikel düşer", "dessen/deren'den sonra isim artikelsiz gelir.", "die Frau, deren Sohn hier studiert (✗ deren der Sohn)", "Sıfat güçlü çekilir: dessen neues Auto, deren kleine Tochter."],
    ["Edatla", "Edat başa gelir, hâli dessen/deren değil, arkadaki isim taşır.", "der Kollege, mit dessen Hilfe ich das geschafft habe", "Resmî ve yazı dilinde sık."]
  ],
  tables: [["dessen / deren", ["Öncül", "İlgi zamiri", "Örnek"], [["der Mann", "dessen", "der Mann, dessen Auto kaputt ist"], ["das Kind", "dessen", "das Kind, dessen Mutter Ärztin ist"], ["die Frau", "deren", "die Frau, deren Sohn hier studiert"], ["die Leute (çoğul)", "deren", "die Leute, deren Haus verkauft wurde"]]]],
  ex: [
    ["Das ist die Frau, deren Sohn hier studiert.", "Bu, oğlu burada üniversite okuyan kadın.", "deren (dişil öncül)."],
    ["Der Mann, dessen Auto gestohlen wurde, ruft die Polizei.", "Arabası çalınan adam polisi arıyor.", "dessen."],
    ["Das Kind, dessen Mutter Ärztin ist, ist krank.", "Annesi doktor olan çocuk hasta.", "dessen (nötr)."],
    ["Die Nachbarn, deren Hund immer bellt, sind umgezogen.", "Köpeği sürekli havlayan komşular taşındı.", "deren (çoğul)."],
    ["Ich kenne einen Autor, dessen Bücher sehr bekannt sind.", "Kitapları çok tanınan bir yazar tanıyorum.", "dessen + çoğul isim."],
    ["Die Firma, deren Produkte wir kaufen, kommt aus Japan.", "Ürünlerini aldığımız firma Japon.", "deren Produkte (Akk., artikelsiz)."],
    ["Mein Kollege, mit dessen Hilfe ich das geschafft habe, ist toll.", "Yardımıyla bunu başardığım meslektaşım harika.", "mit dessen Hilfe."],
    ["Die Stadt, deren alte Brücke berühmt ist, liegt am Fluss.", "Eski köprüsü ünlü olan şehir nehir kenarında.", "deren alte (güçlü)."],
    ["Der Schüler, dessen neues Fahrrad rot ist, wohnt hier.", "Yeni bisikleti kırmızı olan öğrenci burada oturuyor.", "dessen neues."],
    ["Das Projekt, an dessen Ende wir jetzt stehen, war schwer.", "Sonuna geldiğimiz proje zordu.", "an dessen Ende."]
  ],
  cmp: [
    ["dessen / deren", [["der Mann, dessen Tochter …", "kızı … olan adam"], ["die Frau, deren Tochter …", "kızı … olan kadın"]], "Sahibe (öncüle) bakılır."],
    ["iki cümle / Genitiv ilgi", [["Die Frau hat einen Sohn. Ihr Sohn studiert hier.", "Kadının bir oğlu var. Oğlu burada okuyor."], ["die Frau, deren Sohn hier studiert", "oğlu burada okuyan kadın"]], "ihr Sohn → deren Sohn."]
  ],
  err: [
    ["die Frau, dessen Sohn …", "die Frau, deren Sohn …", "Dişil öncül: deren."],
    ["der Mann, dessen der Sohn …", "der Mann, dessen Sohn …", "Artikel düşer."],
    ["die Stadt, deren alten Brücke …", "die Stadt, deren alte Brücke …", "Güçlü çekim: alte."],
    ["der Kollege, dessen mit Hilfe …", "der Kollege, mit dessen Hilfe …", "Edat başa."]
  ],
  mem: [["rule", "dessen = sein (eril/nötr sahip) · deren = ihr (dişil/çoğul sahip)."], ["image", "Sahibi göster: der Mann → sein Auto → dessen Auto."]],
  q: [
    gap("Das ist die Frau, ___ Mann Arzt ist.", "dişil öncül", ["deren"], "deren.", { dessen: "Öncül dişil: deren." }),
    gap("Der Junge, ___ Fahrrad kaputt ist, weint.", "eril öncül", ["dessen"], "dessen."),
    gap("Die Kinder, ___ Eltern arbeiten, essen hier.", "çoğul", ["deren"], "deren."),
    gap("Das Haus, ___ Dach neu ist, gehört uns.", "nötr", ["dessen"], "dessen."),
    gap("Die Kollegin, mit ___ Hilfe ich das geschafft habe, ist nett.", "edat + Gen.", ["deren"], "mit deren Hilfe."),
    mc("„Arabası çalınan adam“", ["der Mann, dessen Auto gestohlen wurde", "der Mann, deren Auto gestohlen wurde", "der Mann, dessen das Auto gestohlen wurde"], 0, "dessen + artikelsiz isim."),
    mc("Doğru olan hangisi?", ["die Stadt, deren alte Kirche berühmt ist", "die Stadt, deren alten Kirche berühmt ist", "die Stadt, dessen alte Kirche berühmt ist"], 0, "deren + güçlü çekim."),
    ord("Sıraya koy: Bu, oğlu burada okuyan kadın.", ["Das", "ist", "die", "Frau", "deren", "Sohn", "hier", "studiert"], ["Das ist die Frau, deren Sohn hier studiert."], "deren + fiil sonda."),
    tr("Genitiv ilgi cümlesiyle birleştir.", "Ich kenne einen Autor. Seine Bücher sind bekannt.", ["Ich kenne einen Autor, dessen Bücher bekannt sind."], "sein → dessen."),
    tr("Genitiv ilgi cümlesiyle birleştir.", "Die Firma ist groß. Ihre Produkte sind teuer.", ["Die Firma, deren Produkte teuer sind, ist groß."], "ihr → deren."),
    fix("Die Frau, dessen Tochter hier wohnt, ist nett.", ["Die Frau, deren Tochter hier wohnt, ist nett."], "deren."),
    fix("Der Mann, dessen der Hund bellt, ist mein Nachbar.", ["Der Mann, dessen Hund bellt, ist mein Nachbar."], "Artikel düşer."),
    tl("Köpeği sürekli havlayan komşular taşındı.", ["Die Nachbarn, deren Hund immer bellt, sind umgezogen.", "Die Nachbarn, deren Hund ständig bellt, sind umgezogen."], "deren.")
  ],
  prod: [
    ["writing", "Ailenden ya da arkadaşlarından üç kişiyi Genitiv ilgi cümleleriyle tanıt.", "Meine Tante, deren Kinder schon erwachsen sind, wohnt in Bursa. Mein bester Freund, dessen Frau aus Spanien kommt, ist Lehrer. Meine Nachbarn, deren Garten wunderschön ist, laden uns oft ein.", "Çocukları artık yetişkin olan teyzem Bursa'da oturuyor. Karısı İspanyol olan en iyi arkadaşım öğretmen. Bahçesi çok güzel olan komşularımız bizi sık sık davet ediyor.", ["dessen / deren doğru", "Artikelsiz isim", "Fiil sonda"]],
    ["speaking", "Bir şehri tanıt: dessen/deren ile.", "Wien ist eine Stadt, deren Kaffeehäuser weltberühmt sind. Der Stephansdom, dessen Turm man von weitem sieht, steht im Zentrum.", "Viyana, kahvehaneleri dünyaca ünlü bir şehir. Kulesi uzaktan görülen Stephansdom merkezde duruyor.", ["Genitiv ilgi", "Sıfat çekimi", "Akıcılık"]]
  ],
  rev: [["recall", "Bu, oğlu burada okuyan kadın.", "Das ist die Frau, deren Sohn hier studiert."], ["recognition", "Arabası çalınan adam polisi arıyor.", "Der Mann, dessen Auto gestohlen wurde, ruft die Polizei."], ["production", "Yardımıyla bunu başardığım meslektaşım …", "Mein Kollege, mit dessen Hilfe ich das geschafft habe, …"], ["contrast", "kızı … olan adam / kadın", "der Mann, dessen Tochter … / die Frau, deren Tochter …"]]
});

L({ id: "B2-18", cv: 3, related: ["B1-11", "B1-28", "C1-16"], src: "Relativsätze mit was und wo",
  sub: ["alles, etwas, nichts, vieles + was", "das, das Einzige, das Beste + was", "bütün cümleye gönderme: was", "wo(r) + edat (worüber, wofür)", "yer: wo / in dem; zaman: als, wo (günlük)"],
  goals: ["Belirsiz zamirler ve sıfatlaşmış üstünlük derecelerinden sonra was kullanır.", "Edatlı fiillerle wo(r) + edat ilgi zamirini kurar.", "Yer bildiren ilgi cümlesinde wo ile in dem/in der seçeneğini bilir."],
  rules: [
    ["was", "alles, nichts, vieles, weniges, das, das Einzige, das Beste (üstünlük) + was. etwas'tan sonra was ve das ikisi de olur. Üstünlükten sonra was çok daha yaygın ve önerilir; das da belgelenmiştir (das Beste, das ich kenne). Bütün cümleye gönderme hep was: Er kam zu spät, was mich ärgerte. Somut bir isimde das: das Buch, das ich lese.", "Alles, was du sagst, ist wichtig. · Das ist das Beste, was ich je gegessen habe. · Er kam zu spät, was mich ärgerte.", "das Buch, das … (belirli isim) ↔ alles, was … (belirsiz)."],
    ["wo(r) + edat", "was'tan sonra edat gerekiyorsa: wo + edat (ünlüyle başlayan edatta wor-).", "Das ist etwas, worüber ich nicht sprechen möchte.", "worüber, wofür, womit, woran, wovon."],
    ["wo (yer)", "Yer isimlerinden sonra wo ya da edat + ilgi zamiri.", "die Stadt, wo ich wohne = die Stadt, in der ich wohne", "Yer ilişkisinde şehir/ülke adlarından sonra wo doğaldır: in Berlin, wo ich wohne, … Başka ilişkilerde normal ilgi zamiri gelir: Berlin, das eine große Stadt ist, … / Berlin, in dessen Zentrum ich arbeite, …"]
  ],
  tables: [["was / wo", ["Öncül", "İlgi sözcüğü", "Örnek"], [["alles / nichts / etwas", "was", "Alles, was er sagt, …"], ["das Beste / das Einzige", "was", "Das Einzige, was fehlt, …"], ["bütün cümle", "was", "…, was mich freut."], ["was + edat", "wo(r)-", "etwas, worauf ich mich freue"], ["yer", "wo / in dem", "das Dorf, wo ich geboren bin"]]]],
  ex: [
    ["Alles, was du sagst, ist wichtig.", "Söylediğin her şey önemli.", "alles + was."],
    ["Das ist das Schönste, was ich je gesehen habe.", "Bu gördüğüm en güzel şey.", "Üstünlük + was."],
    ["Es gibt nichts, was ich nicht für dich tun würde.", "Senin için yapmayacağım hiçbir şey yok.", "nichts + was."],
    ["Er hat die Prüfung bestanden, was mich sehr freut.", "Sınavı geçti, bu beni çok sevindiriyor.", "Cümleye gönderme."],
    ["Das ist etwas, worüber wir sprechen müssen.", "Bu, konuşmamız gereken bir şey.", "sprechen über → worüber."],
    ["Es gibt vieles, wofür ich dankbar bin.", "Minnettar olduğum çok şey var.", "dankbar für → wofür."],
    ["Das Dorf, wo ich geboren bin, ist klein.", "Doğduğum köy küçük.", "wo (yer)."],
    ["In Hamburg, wo meine Schwester wohnt, regnet es oft.", "Kız kardeşimin oturduğu Hamburg'da sık yağmur yağar.", "Şehir adı + wo."],
    ["Das Einzige, was fehlt, ist Zeit.", "Eksik olan tek şey zaman.", "das Einzige + was."],
    ["Sie hat etwas gesagt, woran ich mich nicht erinnere.", "Hatırlamadığım bir şey söyledi.", "sich erinnern an → woran."]
  ],
  cmp: [
    ["das / was", [["Das Buch, das ich lese, ist spannend.", "Okuduğum kitap heyecanlı."], ["Alles, was ich lese, ist spannend.", "Okuduğum her şey heyecanlı."]], "Belirli isim → das; belirsiz zamir → was."],
    ["wo / in der", [["die Stadt, wo ich wohne", "oturduğum şehir"], ["die Stadt, in der ich wohne", "oturduğum şehir"]], "İkisi de doğru; in der daha yazınsal."]
  ],
  err: [
    ["Alles, das du sagst, ist richtig.", "Alles, was du sagst, ist richtig.", "alles + was."],
    ["Das ist das Beste, das ich kenne.", "Das ist das Beste, was ich kenne.", "Gramer hatası sayılmaz: das da belgelenmiştir. Ama isimleşmiş üstünlükten sonra was çok daha yaygın ve önerilir.", "style"],
    ["Das ist etwas, über was ich nicht spreche.", "Das ist etwas, worüber ich nicht spreche.", "Yazı dilinde worüber.", "style"],
    ["Er kam spät, das mich ärgerte.", "Er kam spät, was mich ärgerte.", "Cümleye gönderme: was."]
  ],
  mem: [["rule", "Belirsiz (alles, nichts, etwas, das Beste) → was; edat lazımsa wo(r)-."], ["image", "was = içi boş kutu: ne olduğu belli değil."]],
  q: [
    gap("Alles, ___ er erzählt, ist wahr.", "alles", ["was"], "alles + was.", { das: "alles'ten sonra was." }),
    gap("Das ist das Beste, ___ mir passiert ist.", "üstünlük", ["was", "das"], "was (yaygın ve önerilen); das da mümkündür."),
    gap("Es gibt etwas, ___ ich mich freue. (sich freuen auf)", "wo(r) + edat", ["worauf"], "worauf."),
    gap("Die Stadt, ___ ich geboren bin, ist schön.", "yer", ["wo", "in der"], "wo / in der."),
    gap("Er hat gelogen, ___ mich enttäuscht.", "cümleye gönderme", ["was"], "was."),
    mc("Doğru olan hangisi?", ["Nichts, was du sagst, hilft.", "Nichts, das du sagst, hilft.", "Nichts, wo du sagst, hilft."], 0, "nichts + was."),
    mc("„Minnettar olduğum çok şey var.“ Yazı dilinde hangisi?", ["Es gibt vieles, wofür ich dankbar bin.", "Es gibt vieles, für was ich dankbar bin.", "Es gibt vieles, das ich dankbar bin."], 0, "dankbar für → wofür."),
    ord("Sıraya koy: Söylediğin her şey önemli.", ["Alles", "was", "du", "sagst", "ist", "wichtig"], ["Alles, was du sagst, ist wichtig."], "alles, was …, ist."),
    tr("was ile birleştir.", "Sie hat gekündigt. Das hat alle überrascht.", ["Sie hat gekündigt, was alle überrascht hat."], "Cümleye gönderme."),
    tr("wo ile yeniden yaz.", "Das ist das Café, in dem wir uns kennengelernt haben.", ["Das ist das Café, wo wir uns kennengelernt haben."], "in dem → wo."),
    fix("Das Einzige, das fehlt, ist Geld.", ["Das Einzige, was fehlt, ist Geld."], "das Einzige + was (yaygın ve önerilen); das da mümkündür.", "Daha yaygın ilgi sözcüğüyle yaz."),
    fix("Das ist etwas, an was ich oft denke.", ["Das ist etwas, woran ich oft denke."], "Yazı dilinde woran; an was konuşmada duyulur.", "Yazı diline çevir (wo(r) + edat)."),
    tl("Bu gördüğüm en güzel şey.", ["Das ist das Schönste, was ich je gesehen habe.", "Das ist das Schönste, was ich jemals gesehen habe.", "Das ist das Schönste, das ich je gesehen habe."], "das Schönste + was.")
  ],
  prod: [
    ["writing", "Bir yılı değerlendir: was, wo(r)- ile en az beş ilgi cümlesi.", "Das Beste, was mir dieses Jahr passiert ist, war meine neue Stelle. Es gab vieles, worüber ich mich gefreut habe. Nur wenig, was ich geplant hatte, hat nicht geklappt. In Izmir, wo meine Familie wohnt, war ich zweimal.", "Bu yıl başıma gelen en iyi şey yeni işimdi. Sevindiğim çok şey oldu. Planladığım şeylerden çok azı tutmadı. Ailemin oturduğu İzmir'e iki kez gittim.", ["was / wo(r)-", "Doğru öncül", "Değerlendirme"]],
    ["speaking", "En sevdiğin yeri ve orada yapabildiklerini anlat.", "Der Ort, wo ich mich am wohlsten fühle, ist das Meer. Dort gibt es nichts, was mich stört. Es ist alles, wovon ich träume.", "Kendimi en iyi hissettiğim yer deniz. Orada beni rahatsız eden hiçbir şey yok. Hayal ettiğim her şey orası.", ["wo / was / wovon", "Fiil sonda", "Akıcılık"]]
  ],
  rev: [["recall", "Söylediğin her şey önemli.", "Alles, was du sagst, ist wichtig."], ["recognition", "Bu, konuşmamız gereken bir şey.", "Das ist etwas, worüber wir sprechen müssen."], ["production", "Doğduğum köy küçük.", "Das Dorf, wo ich geboren bin, ist klein."], ["contrast", "Okuduğum kitap / okuduğum her şey", "Das Buch, das ich lese … / Alles, was ich lese …"]]
});

L({ id: "B2-19", cv: 4, related: ["B1-15", "B2-13", "B1-24"], src: "Modalsätze",
  sub: ["indem: yöntem/araç", "dadurch, dass", "ohne dass / ohne … zu", "statt dass / anstatt … zu", "wobei (eşlik eden durum)"],
  goals: ["Bir sonuca nasıl ulaşıldığını indem ve dadurch, dass ile anlatır.", "ohne dass / ohne … zu ve statt dass / statt … zu arasında özneye göre seçim yapar.", "durch + isim öbeğini indem-cümlesine çevirir."],
  rules: [
    ["indem / dadurch, dass", "Yöntem: indem + fiil sonda. dadurch ana cümlede, dass yan cümlede.", "Sie lernt, indem sie laut liest. · Er hat dadurch abgenommen, dass er jeden Tag läuft.", "Türkçe: '-arak / -mek suretiyle'. Soru: Wie? Wodurch?"],
    ["ohne dass / ohne … zu", "Aynı özne → ohne … zu; farklı özne → ohne dass.", "Er ging, ohne sich zu verabschieden. · Er ging, ohne dass ich es merkte.", "Türkçe: '-madan'."],
    ["statt dass / statt … zu", "Beklenen eylemin yerine. Aynı özne → statt … zu; farklı → statt dass.", "Statt zu lernen, sieht er fern. · Statt dass er anruft, schreibt sie ihm. (Özne aynıysa statt … zu daha doğal.)", "wobei: aynı anda olan ek durum: Er erklärte alles, wobei er sehr nervös war."]
  ],
  tables: [["Yöntem ve eksiklik", ["Bağlaç", "Anlam", "Örnek"], [["indem", "yöntem", "…, indem man übt."], ["dadurch, dass", "yöntem (vurgulu)", "Dadurch, dass er spart, …"], ["ohne … zu", "-madan (aynı özne)", "…, ohne zu fragen."], ["ohne dass", "-madan (farklı özne)", "…, ohne dass es jemand sah."], ["statt … zu", "yerine (aynı özne)", "Statt zu arbeiten, …"], ["statt dass", "yerine (farklı özne)", "Statt dass er kommt, …"]]]],
  ex: [
    ["Sie lernt Vokabeln, indem sie Karten schreibt.", "Kart yazarak kelime öğreniyor.", "indem."],
    ["Man spart Energie, indem man das Licht ausschaltet.", "Işığı kapatarak enerji tasarrufu yapılır.", "indem."],
    ["Dadurch, dass er täglich läuft, ist er fit.", "Her gün koşması sayesinde formda.", "dadurch, dass."],
    ["Er ging, ohne sich zu verabschieden.", "Vedalaşmadan gitti.", "Aynı özne."],
    ["Sie hat das Zimmer verlassen, ohne dass es jemand bemerkte.", "Kimse fark etmeden odadan çıktı.", "Farklı özne."],
    ["Statt zu lernen, spielt er Computerspiele.", "Ders çalışmak yerine bilgisayar oyunu oynuyor.", "statt … zu."],
    ["Statt dass die Firma die Kosten übernimmt, müssen die Mitarbeiter zahlen.", "Masrafları firma karşılayacağı yerde çalışanlar ödemek zorunda.", "statt dass (farklı özne)."],
    ["Er hat das Problem gelöst, indem er den Chef anrief.", "Şefi arayarak sorunu çözdü.", "indem + geçmiş."],
    ["Wir kamen pünktlich an, ohne dass wir uns beeilen mussten.", "Acele etmek zorunda kalmadan zamanında vardık.", "Özne aynı: ohne uns beeilen zu müssen de olur, daha kısadır."],
    ["Sie hielt eine Rede, wobei sie sehr nervös war.", "Bir konuşma yaptı, bu sırada çok gergindi.", "wobei."]
  ],
  cmp: [
    ["ohne … zu / ohne dass", [["Er ging, ohne zu grüßen.", "Selam vermeden gitti."], ["Er ging, ohne dass ich ihn sah.", "Ben onu görmeden gitti."]], "Özne aynı mı, farklı mı?"],
    ["indem / damit", [["Er spart, indem er weniger ausgibt.", "Daha az harcayarak tasarruf ediyor."], ["Er spart, damit er ein Auto kaufen kann.", "Araba alabilmek için tasarruf ediyor."]], "indem: nasıl; damit: ne için."]
  ],
  err: [
    ["Sie lernt, indem sie liest laut.", "Sie lernt, indem sie laut liest.", "indem: fiil sonda."],
    ["Er ging, ohne sich verabschieden.", "Er ging, ohne sich zu verabschieden.", "ohne … zu: zu unutulmaz."],
    ["Statt lernen, sieht er fern.", "Statt zu lernen, sieht er fern.", "statt … zu."],
    ["Er ging, ohne zu ich es merkte.", "Er ging, ohne dass ich es merkte.", "Farklı özne: ohne dass."]
  ],
  mem: [["rule", "Wie? → indem · ohne/statt: temel kural: yapan aynıysa zu, açıkça farklıysa dass. Kişisiz cümlede yapan bağlamdan anlaşılabilir."], ["image", "indem = bir alet çantası: bu aletle (yöntemle) işi yapıyorsun."]],
  q: [
    gap("Sie lernt, ___ sie jeden Tag Podcasts hört.", "yöntem", ["indem"], "indem.", { damit: "Amaç değil yöntem: indem." }),
    gap("Er ging, ohne sich ___ verabschieden.", "aynı özne", ["zu"], "ohne … zu."),
    gap("Sie ging, ohne ___ ich es merkte.", "farklı özne", ["dass"], "ohne dass."),
    gap("___ zu arbeiten, schläft er.", "yerine", ["Statt", "Anstatt"], "statt … zu."),
    gap("___, dass er jeden Tag übt, spielt er sehr gut.", "yöntem, vurgulu", ["Dadurch"], "dadurch, dass."),
    mc("„Işığı kapatarak enerji tasarrufu yapılır.“", ["Man spart Energie, indem man das Licht ausschaltet.", "Man spart Energie, damit man das Licht ausschaltet.", "Man spart Energie, ohne das Licht auszuschalten."], 0, "indem."),
    mc("Doğru olan hangisi?", ["Er hat das gemacht, ohne mich zu fragen.", "Er hat das gemacht, ohne dass mich fragen.", "Er hat das gemacht, ohne zu mich fragen."], 0, "ohne + nesne + zu + mastar."),
    ord("Sıraya koy: Vedalaşmadan gitti.", ["Er", "ging", "ohne", "sich", "zu", "verabschieden"], ["Er ging, ohne sich zu verabschieden."], "ohne sich zu …"),
    tr("indem ile yeniden yaz.", "Durch regelmäßiges Training wird man fit.", ["Indem man regelmäßig trainiert, wird man fit.", "Man wird fit, indem man regelmäßig trainiert."], "durch → indem."),
    tr("statt … zu ile birleştir.", "Er sieht fern. Er sollte lernen.", ["Statt zu lernen, sieht er fern.", "Er sieht fern, statt zu lernen.", "Anstatt zu lernen, sieht er fern.", "Er sieht fern, anstatt zu lernen."], "statt zu lernen."),
    fix("Sie spart Geld, indem sie kocht selbst.", ["Sie spart Geld, indem sie selbst kocht."], "Fiil sonda."),
    fix("Er nahm mein Buch, ohne zu ich es wusste.", ["Er nahm mein Buch, ohne dass ich es wusste."], "ohne dass."),
    tl("Kart yazarak kelime öğreniyor.", ["Sie lernt Vokabeln, indem sie Karten schreibt.", "Er lernt Vokabeln, indem er Karten schreibt."], "indem.")
  ],
  prod: [
    ["writing", "Almanca öğrenme yöntemini anlat: indem, ohne … zu, statt … zu.", "Ich verbessere mein Deutsch, indem ich jeden Tag deutsche Nachrichten höre. Statt nur Grammatik zu lernen, spreche ich viel mit Kollegen. Ich lese Bücher, ohne jedes Wort nachzuschlagen. Dadurch, dass ich viel übe, mache ich schnelle Fortschritte.", "Her gün Almanca haber dinleyerek Almancamı geliştiriyorum. Sadece gramer öğrenmek yerine meslektaşlarla çok konuşuyorum. Her kelimeye bakmadan kitap okuyorum. Çok pratik yaptığım için hızlı ilerliyorum.", ["Dört yapı", "Özne kuralı", "Akıcı metin"]],
    ["speaking", "Bir sorunu nasıl çözdüğünü anlat.", "Mein Computer war kaputt. Ich habe das Problem gelöst, indem ich ein Video angeschaut habe. Ich habe es repariert, ohne einen Techniker anzurufen.", "Bilgisayarım bozuktu. Bir video izleyerek sorunu çözdüm. Bir teknisyeni aramadan tamir ettim.", ["indem", "ohne … zu", "Anlatım"]]
  ],
  rev: [["recall", "Kart yazarak kelime öğreniyor.", "Sie lernt Vokabeln, indem sie Karten schreibt."], ["recognition", "Vedalaşmadan gitti.", "Er ging, ohne sich zu verabschieden."], ["production", "Ders çalışmak yerine oyun oynuyor.", "Statt zu lernen, spielt er."], ["contrast", "Selam vermeden / ben görmeden gitti", "Er ging, ohne zu grüßen. / Er ging, ohne dass ich ihn sah."]]
});
