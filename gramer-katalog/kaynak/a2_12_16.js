// A2-12 … A2-16
L({ id: "A2-12", cv: 4, related: ["A1-25", "A2-10"], src: "Temporale Präpositionen und Adverbien",
  sub: ["seit / vor / nach + Dativ", "ab / bis", "während'e giriş", "schon, noch, erst", "noch nicht / nicht mehr"],
  goals: ["seit, vor, nach, ab, bis, während edatlarıyla zaman ilişkisini kurar.", "vor ile geçmişteki bir anı, seit ile süreyi ayırt eder.", "schon, noch, erst, noch nicht, nicht mehr zarflarını doğru anlamda kullanır."],
  rules: [
    ["seit / vor / nach", "seit (+ Dativ): -den beri; bugün de süren durumda çoğu zaman Präsens ile (Seit gestern habe ich nichts gegessen gibi geçmiş zaman da mümkündür). vor (+ Dativ): önce: vor einem Jahr. nach (+ Dativ): sonra: nach dem Kurs.", "seit einem Jahr · vor einem Jahr · nach dem Kurs", "vor + süre geçmişi gösterir: Ich bin vor drei Jahren gekommen."],
    ["ab / bis / während", "ab: -den itibaren, bir başlangıç sınırı: ab Montag (gelecek), ab 2020 änderte sich vieles (geçmiş). bis: -e kadar. während: süresince (yazıda + Genitiv: während des Urlaubs; konuşmada Dativ da duyulur).", "ab · bis · während", "während ayrıntılı olarak B1'de."],
    ["schon / noch / erst", "schon: zaten, şimdiden (olay beklenenden erken, miktar beklenenden çok). noch: hâlâ, daha. erst: ancak, daha yeni (olay beklenenden geç, miktar beklenenden az). noch nicht: henüz değil. nicht mehr: artık değil.", "schon fertig · noch nicht fertig · erst um zehn", "erst 'ilk önce' anlamında da kullanılır: Erst essen wir, dann gehen wir."]
  ],
  tables: [["Zaman zarfları", ["Zarf", "Anlam", "Örnek"], [["schon", "zaten / şimdiden", "Ich bin schon fertig."], ["noch", "hâlâ", "Er schläft noch."], ["erst", "ancak / daha yeni", "Sie ist erst fünf."], ["noch nicht", "henüz … değil", "Ich habe noch nicht gegessen."], ["nicht mehr", "artık … değil", "Ich rauche nicht mehr."], ["schon mal", "hiç / daha önce", "Warst du schon mal in Rom?"]]]],
  ex: [
    ["Ich wohne seit zwei Jahren hier.", "İki yıldır burada oturuyorum.", "seit + Präsens."],
    ["Ich bin vor zwei Jahren nach Deutschland gekommen.", "İki yıl önce Almanya'ya geldim.", "vor + Dativ: geçmiş an."],
    ["Nach dem Kurs gehen wir essen.", "Kurstan sonra yemeğe gidiyoruz.", "nach + Dativ."],
    ["Ab Montag arbeite ich in Teilzeit.", "Pazartesiden itibaren yarı zamanlı çalışıyorum.", "ab."],
    ["Der Laden ist bis 20 Uhr geöffnet.", "Dükkân saat 20'ye kadar açık.", "bis."],
    ["Während des Urlaubs war ich bei meinen Eltern.", "Tatil süresince anne ve babamın yanındaydım.", "während + Genitiv."],
    ["Bist du schon fertig?", "Şimdiden bitirdin mi?", "schon."],
    ["Mein Sohn schläft noch.", "Oğlum hâlâ uyuyor.", "noch."],
    ["Der Bus kommt erst um zehn.", "Otobüs ancak onda geliyor.", "erst: geç."],
    ["Ich habe noch nicht gegessen.", "Henüz yemek yemedim.", "noch nicht."],
    ["Er arbeitet nicht mehr hier.", "Artık burada çalışmıyor.", "nicht mehr."]
  ],
  cmp: [
    ["seit / vor", [["Ich lerne seit einem Jahr Deutsch.", "Bir yıldır Almanca öğreniyorum."], ["Ich habe vor einem Jahr angefangen.", "Bir yıl önce başladım."]], "seit süre (süren durumda çoğu zaman Präsens); vor geçmiş an (Perfekt)."],
    ["schon / erst", [["Es ist schon zehn Uhr.", "Saat on olmuş bile (geç kaldık)."], ["Es ist erst zehn Uhr.", "Saat daha on (vakit var)."]], "Şu anki saatte schon: saat sandığından ileri; erst: saat sandığından geri. Bir olayın saatinde: Er kommt schon um zehn (erken) / Er kommt erst um zehn (geç)."],
    ["noch nicht / nicht mehr", [["Er ist noch nicht da.", "Henüz gelmedi."], ["Er ist nicht mehr da.", "Artık burada değil."]], "noch nicht: gelecekte olacak; nicht mehr: önceden vardı, şimdi yok."]
  ],
  err: [
    ["Ich bin seit zwei Jahren nach Deutschland gekommen.", "Ich bin vor zwei Jahren nach Deutschland gekommen.", "Geçmişteki an: vor."],
    ["Ich lerne vor einem Jahr Deutsch.", "Ich lerne seit einem Jahr Deutsch.", "Süren durum: seit."],
    ["Ich habe nicht noch gegessen.", "Ich habe noch nicht gegessen.", "Sıra: noch nicht."],
    ["Der Bus kommt schon um zehn. (geç anlamında)", "Der Bus kommt erst um zehn.", "Geç: erst.", "context"]
  ],
  mem: [["rule", "seit = -dir (hâlâ), vor = önce (bitti)."], ["image", "schon erken kalkan bir horoz, erst geç gelen bir otobüs."]],
  q: [
    gap("Ich wohne ___ zwei Jahren hier.", "süre, hâlâ", ["seit"], "seit + Präsens.", { vor: "Hâlâ oturuyorsun: seit." }),
    gap("Ich bin ___ zwei Jahren nach Deutschland gekommen.", "geçmiş an", ["vor"], "vor + Perfekt.", { seit: "Geçmişte bir an: vor." }),
    gap("___ dem Kurs gehen wir essen.", "sonra", ["Nach"], "nach + Dativ."),
    gap("___ Montag arbeite ich in Teilzeit.", "itibaren", ["Ab"], "ab."),
    gap("Der Bus kommt ___ um zehn. Wir müssen lange warten.", "geç", ["erst"], "erst: beklenenden geç.", { schon: "Beklemek gerekiyor: erst." }),
    gap("Mein Sohn schläft ___.", "hâlâ", ["noch", "immer noch", "noch immer"], "noch."),
    mc("'Henüz yemek yemedim.' hangisi?", ["Ich habe noch nicht gegessen.", "Ich habe nicht mehr gegessen.", "Ich habe schon nicht gegessen."], 0, "noch nicht.", { 1: "nicht mehr 'artık değil' demektir." }),
    mc("'Artık burada çalışmıyor.' hangisi?", ["Er arbeitet nicht mehr hier.", "Er arbeitet noch nicht hier.", "Er arbeitet erst nicht hier."], 0, "nicht mehr.", { 1: "noch nicht 'henüz değil' demektir." }),
    ord("Sıraya koy: Şimdiden bitirdin mi?", ["bist", "du", "schon", "fertig"], ["Bist du schon fertig?"], "schon."),
    fix("Ich lerne vor einem Jahr Deutsch.", ["Ich lerne seit einem Jahr Deutsch."], "seit."),
    fix("Ich habe nicht noch gegessen.", ["Ich habe noch nicht gegessen."], "noch nicht."),
    tr("seit ile yeniden yaz (hâlâ çalışıyor).", "Er hat vor drei Monaten hier angefangen.", ["Er arbeitet seit drei Monaten hier.", "Seit drei Monaten arbeitet er hier.", "Er arbeitet hier seit drei Monaten."], "seit + Präsens."),
    tl("Dükkân saat 20'ye kadar açık.", ["Der Laden ist bis 20 Uhr geöffnet.", "Der Laden ist bis 20 Uhr offen.", "Das Geschäft ist bis 20 Uhr geöffnet.", "Das Geschäft ist bis 20 Uhr offen.", "Der Laden hat bis 20 Uhr geöffnet.", "Der Laden hat bis 20 Uhr offen.", "Das Geschäft hat bis 20 Uhr geöffnet."], "bis.")
  ],
  prod: [
    ["writing", "Almanya'daki hayatının zaman çizelgesini yaz: vor, seit, nach, ab ve noch nicht kullan.", "Ich bin vor fünf Jahren nach Deutschland gekommen. Seit drei Jahren arbeite ich in einer Firma. Nach der Arbeit lerne ich Deutsch. Ab Januar mache ich einen B1-Kurs. Den Führerschein habe ich noch nicht.", "Beş yıl önce Almanya'ya geldim. Üç yıldır bir firmada çalışıyorum. İşten sonra Almanca öğreniyorum. Ocaktan itibaren B1 kursuna gidiyorum. Ehliyetim henüz yok.", ["vor / seit doğru", "seit + Präsens", "noch nicht konumu"]],
    ["speaking", "Bir arkadaşın 'Bist du schon fertig?' diye soruyor: hâlâ neler yapacağını, neleri henüz yapmadığını söyle.", "Nein, ich bin noch nicht fertig. Ich muss noch einkaufen und kochen. Die Wäsche habe ich auch noch nicht gemacht. Ich bin erst um acht fertig.", "Hayır, daha bitirmedim. Daha alışveriş yapıp yemek pişirmem lazım. Çamaşırı da henüz yıkamadım. Ancak sekizde bitiririm.", ["noch / noch nicht / erst", "Doğru konum", "Doğal konuşma"]]
  ],
  rev: [["recall", "İki yıldır burada oturuyorum.", "Ich wohne seit zwei Jahren hier."], ["recognition", "Otobüs ancak onda geliyor.", "Der Bus kommt erst um zehn."], ["production", "Henüz yemek yemedim.", "Ich habe noch nicht gegessen."], ["contrast", "Henüz gelmedi. / Artık burada değil.", "Er ist noch nicht da. / Er ist nicht mehr da."]]
});

L({ id: "A2-13", cv: 4, related: ["A1-13", "A2-06", "A2-14"], src: "Reflexivpronomen und reflexive Verben",
  sub: ["mich, dich, sich, uns, euch, sich", "gerçek dönüşlü fiiller (sich freuen)", "dönüşlü kullanılabilen fiiller (sich waschen)", "Dativ dönüşlü: mir, dir (sich die Hände waschen)", "Perfekt: haben"],
  goals: ["Dönüşlü zamirleri bütün kişilerde kullanır; üçüncü kişide sich'i seçer.", "Sık dönüşlü fiilleri (sich freuen, sich anmelden, sich beeilen, sich setzen) cümlede kullanır.", "Başka bir Akkusativ nesne varsa dönüşlü zamirin Dativ'e geçtiğini bilir (Ich wasche mir die Hände)."],
  rules: [
    ["Zamirler", "ich → mich, du → dich, er/sie/es → sich, wir → uns, ihr → euch, sie/Sie → sich.", "Ich freue mich. · Er freut sich. · Sie freuen sich.", "Resmî Sie'de bile sich küçük harf: Setzen Sie sich!"],
    ["Fiil türleri", "Bazı fiiller yalnız dönüşlü kullanılır (sich beeilen, sich erholen, sich bedanken). sich freuen de çoğunlukla dönüşlüdür; ama Das freut mich (bu beni sevindiriyor) da doğrudur. Bazıları hem dönüşlü hem nesneli kullanılır: Ich wasche mich. / Ich wasche das Auto.", "sich freuen · sich waschen", "Türkçedeki -n- / -l- ekleriyle örtüşmeyebilir: sich anmelden = kaydolmak, sich erkälten = üşütmek."],
    ["Dativ dönüşlü", "Sık kalıp: cümlede başka bir Akkusativ nesne varsa dönüşlü zamir çoğunlukla Dativ olur: ich → mir, du → dir; diğerleri aynı. Ama asıl belirleyici fiilin yapısıdır: Ich vertraue mir (tek nesne, yine Dativ); Ich stelle mich vor (kendimi tanıtıyorum) / Ich stelle mir etwas vor (bir şeyi hayal ediyorum).", "Ich wasche mir die Hände. · Du putzt dir die Zähne.", "Perfekt haben ile kurulur: Ich habe mich gefreut."]
  ],
  tables: [["Dönüşlü zamirler", ["", "Akkusativ", "Dativ"], [["ich", "mich", "mir"], ["du", "dich", "dir"], ["er / sie / es", "sich", "sich"], ["wir", "uns", "uns"], ["ihr", "euch", "euch"], ["sie / Sie", "sich", "sich"]]], ["Sık dönüşlü fiiller", ["Fiil", "Türkçe"], [["sich freuen (auf/über)", "sevinmek, dört gözle beklemek"], ["sich anmelden", "kaydolmak"], ["sich beeilen", "acele etmek"], ["sich setzen", "oturmak"], ["sich erkälten", "üşütmek"], ["sich duschen", "duş almak"], ["sich vorstellen", "kendini tanıtmak"], ["sich treffen", "buluşmak"]]]],
  ex: [
    ["Ich freue mich auf morgen.", "Yarını dört gözle bekliyorum.", "sich freuen auf."],
    ["Er meldet sich für den Kurs an.", "Kursa kaydoluyor.", "sich anmelden: ayrılabilen."],
    ["Wir müssen uns beeilen.", "Acele etmemiz lazım.", "uns."],
    ["Setzen Sie sich, bitte!", "Lütfen oturun!", "Sie … sich (küçük harf)."],
    ["Ich habe mich erkältet.", "Üşüttüm.", "Perfekt: haben."],
    ["Ich wasche mir die Hände.", "Ellerimi yıkıyorum.", "Akk. nesne var: mir."],
    ["Darf ich mich vorstellen? Mein Name ist Can.", "Kendimi tanıtabilir miyim? Adım Can.", "sich vorstellen."],
    ["Wir treffen uns um sieben am Bahnhof.", "Yedide istasyonda buluşuyoruz.", "uns: karşılıklı."],
    ["Die Kinder freuen sich über die Geschenke.", "Çocuklar hediyelere seviniyor.", "sich freuen über."],
    ["Putz dir die Zähne!", "Dişlerini fırçala!", "dir + die Zähne."],
    ["Fühlst du dich besser?", "Kendini daha iyi hissediyor musun?", "dich."]
  ],
  cmp: [
    ["Dönüşlü / nesneli", [["Ich wasche mich.", "Yıkanıyorum."], ["Ich wasche das Baby.", "Bebeği yıkıyorum."]], "Aynı fiil: nesne kendisiyse mich."],
    ["mich / mir", [["Ich wasche mich.", "Yıkanıyorum."], ["Ich wasche mir die Haare.", "Saçımı yıkıyorum."]], "Başka bir Akkusativ (die Haare) varsa dönüşlü zamir çoğunlukla Dativ. Akk./Dat. farkı yalnız ich ve du'da görünür."]
  ],
  err: [
    ["Er freut ihn. (kendisi seviniyor)", "Er freut sich.", "Kendisi seviniyorsa üçüncü kişi dönüşlü zamiri sich gelir. Geçişli freuen genellikle cansız bir özneyle kurulur: Das freut ihn (bu onu sevindiriyor). Er freut sich über das Geschenk (hediyeye seviniyor)."],
    ["Ich wasche mich die Hände.", "Ich wasche mir die Hände.", "Akk. nesne varsa: mir."],
    ["Ich bin mich erkältet.", "Ich habe mich erkältet.", "Dönüşlü fiiller haben ile."],
    ["Setzen Sie Sich!", "Setzen Sie sich!", "sich hep küçük harf."]
  ],
  mem: [["rule", "sich üçüncü kişinin aynasıdır: er, sie, es, sie, Sie → hepsi sich."], ["image", "Ellerini yıkarken eller Akkusativ'i aldı; sen Dativ'e kaydın: mir die Hände."]],
  q: [
    gap("Ich freue ___ auf morgen.", "dönüşlü", ["mich"], "ich → mich."),
    gap("Er freut ___ über das Geschenk.", "dönüşlü", ["sich"], "er → sich.", { ihn: "Kendisi için: sich." }),
    gap("Wir müssen ___ beeilen.", "dönüşlü", ["uns"], "wir → uns."),
    gap("Ich wasche ___ die Hände.", "Dativ dönüşlü", ["mir"], "Akk. nesne var: mir.", { mich: "die Hände Akkusativ; dönüşlü Dativ: mir." }),
    gap("Putz ___ die Zähne!", "Dativ dönüşlü (du)", ["dir"], "dir."),
    mc("'Üşüttüm.' hangisi?", ["Ich habe mich erkältet.", "Ich bin mich erkältet.", "Ich habe mir erkältet."], 0, "haben + mich.", { 1: "Dönüşlü fiiller haben alır.", 2: "Akk. nesne yok: mich." }),
    mc("Resmî: 'Lütfen oturun!'", ["Setzen Sie sich, bitte!", "Setzen Sie Sie, bitte!", "Setzen Sie Sich, bitte!"], 0, "sich küçük harf."),
    ord("Sıraya koy: Kursa kaydoluyor.", ["er", "meldet", "sich", "für", "den", "Kurs", "an"], ["Er meldet sich für den Kurs an."], "sich + ön ek sonda."),
    fix("Er freut ihn auf den Urlaub.", ["Er freut sich auf den Urlaub."], "sich."),
    fix("Ich wasche mich die Haare.", ["Ich wasche mir die Haare."], "mir."),
    tr("Özneyi 'wir' yap.", "Ich treffe mich mit Freunden.", ["Wir treffen uns mit Freunden."], "uns."),
    tr("Perfekt'e çevir.", "Die Kinder freuen sich.", ["Die Kinder haben sich gefreut."], "haben + gefreut."),
    tl("Kendini daha iyi hissediyor musun?", ["Fühlst du dich besser?", "Geht es dir besser?"], "dich.")
  ],
  prod: [
    ["writing", "Sabah rutinini dönüşlü fiillerle yaz: sich duschen, sich anziehen, sich die Zähne putzen, sich beeilen.", "Ich stehe um sechs auf und dusche mich. Dann putze ich mir die Zähne und ziehe mich an. Meistens muss ich mich beeilen, weil der Bus um sieben fährt.", "Altıda kalkıp duş alıyorum. Sonra dişlerimi fırçalayıp giyiniyorum. Genelde acele etmem gerekiyor çünkü otobüs yedide kalkıyor.", ["mich / mir doğru", "Ayrılabilen dönüşlü fiil", "Dört fiil"]],
    ["speaking", "Bir iş görüşmesinde kendini tanıt ve neye sevindiğini söyle.", "Guten Tag, darf ich mich kurz vorstellen? Ich heiße Leyla Demir. Ich interessiere mich sehr für die Stelle und freue mich auf das Gespräch.", "İyi günler, kendimi kısaca tanıtabilir miyim? Adım Leyla Demir. Pozisyonla çok ilgileniyorum ve görüşmeyi dört gözle bekliyorum.", ["sich vorstellen / sich freuen", "mich doğru", "Resmî ton"]]
  ],
  rev: [["recall", "Yarını dört gözle bekliyorum.", "Ich freue mich auf morgen."], ["recognition", "Üşüttüm.", "Ich habe mich erkältet."], ["production", "Ellerimi yıkıyorum.", "Ich wasche mir die Hände."], ["contrast", "Yıkanıyorum. / Bebeği yıkıyorum.", "Ich wasche mich. / Ich wasche das Baby."]]
});

L({ id: "A2-14", cv: 3, related: ["A2-09", "A2-10", "A2-13", "B1-27"], src: "Verben mit Präpositionalobjekt",
  sub: ["warten auf + Akk.", "sprechen mit + Dat. / über + Akk.", "sich interessieren für + Akk.", "sich freuen auf / über", "fiil + edat birlikte öğrenilir"],
  goals: ["Sık edatlı fiilleri edatlarıyla birlikte öğrenir ve kullanır.", "Edatın istediği hâli (Akkusativ / Dativ) seçer.", "sich freuen auf (gelecek) ve sich freuen über (olmuş şey) ayrımını yapar."],
  rules: [
    ["Sabit edat", "Bazı fiiller belirli bir edatla kullanılır; edatı Türkçeden tahmin etmek zordur: warten auf (beklemek), denken an (düşünmek).", "Verb + feste Präposition + Kasus", "Fiili her zaman edatı ve hâliyle ezberle: warten auf + Akk."],
    ["Hâl", "Hâl edata bağlıdır: auf ve über bu fiillerde çoğu zaman Akkusativ; mit, von, nach, zu her zaman Dativ.", "warten auf den Bus · sprechen mit dem Chef", "an ve auf iki hâlli edatlardır; sabit edatlı fiilde hâl ezberlenir (denken an + Akk., teilnehmen an + Dat.)."],
    ["freuen auf / über", "sich freuen auf + Akk.: gelecekteki bir şeyi dört gözle beklemek. sich freuen über + Akk.: olmuş/var olan bir şeye sevinmek.", "Ich freue mich auf den Urlaub. · Ich freue mich über das Geschenk.", "Edatlı soru ve zamirler (worauf? darauf) B1-28'de."]
  ],
  tables: [["Sık edatlı fiiller", ["Fiil", "Edat + hâl", "Türkçe"], [["warten", "auf + Akk.", "-i beklemek"], ["denken", "an + Akk.", "-i düşünmek"], ["sich interessieren", "für + Akk.", "-e ilgi duymak"], ["sich freuen", "auf / über + Akk.", "-i dört gözle beklemek / -e sevinmek"], ["sprechen", "mit + Dat. / über + Akk.", "-le / hakkında konuşmak"], ["fragen", "nach + Dat.", "-i sormak"], ["sich kümmern", "um + Akk.", "-e bakmak, ilgilenmek"], ["teilnehmen", "an + Dat.", "-e katılmak"], ["träumen", "von + Dat.", "-i hayal etmek"], ["sich ärgern", "über + Akk.", "-e kızmak"]]]],
  ex: [
    ["Ich warte auf den Bus.", "Otobüsü bekliyorum.", "warten auf + Akk."],
    ["Ich denke oft an meine Familie.", "Ailemi sık sık düşünüyorum.", "denken an + Akk."],
    ["Er interessiert sich für Fußball.", "Futbolla ilgileniyor.", "für + Akk."],
    ["Wir freuen uns auf den Urlaub.", "Tatili dört gözle bekliyoruz.", "auf: gelecek."],
    ["Sie freut sich über die Blumen.", "Çiçeklere seviniyor.", "über: var olan şey."],
    ["Ich muss mit dem Chef sprechen.", "Şefle konuşmam lazım.", "mit + Dat."],
    ["Wir sprechen über das Problem.", "Sorun hakkında konuşuyoruz.", "über + Akk."],
    ["Ein Mann hat nach dir gefragt.", "Bir adam seni sordu.", "fragen nach + Dat."],
    ["Wer kümmert sich um die Kinder?", "Çocuklarla kim ilgileniyor?", "um + Akk."],
    ["Ich nehme an einem Kurs teil.", "Bir kursa katılıyorum.", "teilnehmen an + Dat."],
    ["Er träumt von einem eigenen Haus.", "Kendi evinin hayalini kuruyor.", "von + Dat."]
  ],
  cmp: [
    ["freuen auf / über", [["Ich freue mich auf das Wochenende.", "Hafta sonunu dört gözle bekliyorum."], ["Ich freue mich über deinen Besuch.", "Ziyaretine sevindim."]], "auf: henüz gelmedi; über: geldi ya da var."],
    ["sprechen mit / über", [["Ich spreche mit meiner Lehrerin.", "Öğretmenimle konuşuyorum."], ["Ich spreche über meine Lehrerin.", "Öğretmenim hakkında konuşuyorum."]], "mit + Dat. kişiyle; über + Akk. konu hakkında."]
  ],
  err: [
    ["Ich warte den Bus.", "Ich warte auf den Bus.", "warten auf."],
    ["Ich denke an meiner Familie.", "Ich denke an meine Familie.", "denken an + Akk."],
    ["Er interessiert sich an Fußball.", "Er interessiert sich für Fußball.", "sich interessieren für."],
    ["Ich freue mich über den Urlaub nächste Woche.", "Ich freue mich auf den Urlaub nächste Woche.", "Gelecek: auf."]
  ],
  mem: [["rule", "Kelime kartına fiili hep 'paketle' yaz: warten auf + A, denken an + A, teilnehmen an + D."], ["image", "auf: ileriye bakan dürbün (gelecek); über: elindeki hediyeye bakmak (şimdi)."]],
  q: [
    gap("Ich warte ___ den Bus.", "edat", ["auf"], "warten auf.", { für: "warten auf + Akkusativ." }),
    gap("Ich denke oft an ___ Familie. (mein)", "an + Akk.", ["meine"], "denken an + Akk.", { meiner: "denken an Akkusativ ister: meine." }),
    gap("Er interessiert sich ___ Fußball.", "edat", ["für"], "sich interessieren für.", { an: "sich interessieren für." }),
    gap("Wir freuen uns ___ den Urlaub nächste Woche.", "gelecek", ["auf"], "auf: gelecek.", { "über": "Tatil henüz gelmedi: auf." }),
    gap("Sie freut sich ___ die Blumen, die sie bekommen hat.", "olmuş şey", ["über"], "über.", { auf: "Çiçekler geldi: über." }),
    mc("'Bir kursa katılıyorum.' hangisi?", ["Ich nehme an einem Kurs teil.", "Ich nehme an einen Kurs teil.", "Ich nehme einen Kurs teil."], 0, "teilnehmen an + Dat."),
    mc("'Bir adam seni sordu.' hangisi?", ["Ein Mann hat nach dir gefragt.", "Ein Mann hat für dich gefragt.", "Ein Mann hat dich nach gefragt."], 0, "fragen nach + Dat."),
    ord("Sıraya koy: Çocuklarla kim ilgileniyor?", ["wer", "kümmert", "sich", "um", "die", "Kinder"], ["Wer kümmert sich um die Kinder?"], "sich kümmern um."),
    fix("Ich warte den Bus.", ["Ich warte auf den Bus."], "auf."),
    fix("Er interessiert sich an Fußball.", ["Er interessiert sich für Fußball."], "für."),
    tr("'mit' yerine 'über' kullanarak yaz (onun hakkında konuşuyoruz).", "Wir sprechen mit dem Lehrer.", ["Wir sprechen über den Lehrer."], "über + Akk."),
    tl("Kendi evinin hayalini kuruyor.", ["Er träumt von einem eigenen Haus.", "Sie träumt von einem eigenen Haus."], "träumen von + Dat."),
    tl("Şefle konuşmam lazım.", ["Ich muss mit dem Chef sprechen.", "Ich muss mit der Chefin sprechen.", "Ich muss mit meinem Chef sprechen.", "Ich muss mit meiner Chefin sprechen.", "Ich muss mit dem Chef reden."], "mit + Dat.")
  ],
  prod: [
    ["writing", "Bir arkadaşına mesaj: neyi dört gözle beklediğini, neye sevindiğini, neye kızdığını ve kimi beklediğini yaz.", "Hallo Ayla, ich freue mich schon auf unser Treffen am Samstag! Ich habe mich sehr über deine Karte gefreut. Heute habe ich mich über den Bus geärgert: Ich habe 30 Minuten auf ihn gewartet.", "Merhaba Ayla, cumartesiki buluşmamızı şimdiden dört gözle bekliyorum! Kartına çok sevindim. Bugün otobüse kızdım: 30 dakika onu bekledim.", ["auf / über doğru", "Hâller doğru", "Dört edatlı fiil"]],
    ["speaking", "Hobilerini anlat: neyle ilgileniyorsun, neye katılıyorsun, neyin hayalini kuruyorsun?", "Ich interessiere mich für Musik und Kochen. Jeden Mittwoch nehme ich an einem Gitarrenkurs teil. Ich träume von einer Reise nach Japan.", "Müzik ve yemek yapmayla ilgileniyorum. Her çarşamba bir gitar kursuna katılıyorum. Japonya'ya bir yolculuğun hayalini kuruyorum.", ["für / an / von", "Doğru hâl", "Akıcı anlatım"]]
  ],
  rev: [["recall", "Otobüsü bekliyorum.", "Ich warte auf den Bus."], ["recognition", "Futbolla ilgileniyor.", "Er interessiert sich für Fußball."], ["production", "Bir kursa katılıyorum.", "Ich nehme an einem Kurs teil."], ["contrast", "Hafta sonunu dört gözle bekliyorum. / Ziyaretine sevindim.", "Ich freue mich auf das Wochenende. / Ich freue mich über deinen Besuch."]]
});

L({ id: "A2-15", cv: 3, related: ["A1-18", "A2-16", "B1-06"], src: "Adjektivdeklination: schwache Flexion",
  sub: ["der/die/das + sıfat-e", "eril Akkusativ -en", "Dativ hep -en", "çoğul hep -en", "dieser, welcher, jeder de aynı"],
  goals: ["Belirli artikelden sonra sıfata -e ya da -en ekler.", "Nominativ'de ve dişil/nötr Akkusativ'de -e; diğer bütün durumlarda -en kullanır.", "dieser, jeder, welcher'den sonra da aynı ekleri uygular."],
  rules: [
    ["Temel kural", "Belirli artikel hâli zaten gösterdiği için sıfat yalnız -e ya da -en alır.", "der rote Mantel · den roten Mantel", "Sıfat yalnız isimden önce ek alır: Der Mantel ist rot (ek yok)."],
    ["-e nerede?", "Beş yerde -e: Nominativ tekil (der/die/das …-e) ve Akkusativ dişil ve nötr (die/das …-e). Geri kalan her yerde -en.", "-e: Nom. tekil + Akk. die/das", "Belirli artikelden sonra: eril Akkusativ (den …-en), bütün Dativ ve bütün çoğul -en."],
    ["Aynı ekleri alan kelimeler", "dieser, jener, jeder, welcher, alle (çoğul) ve belirli artikelle aynı davranır.", "dieser neue Film · welchen roten Mantel · alle neuen Bücher", null]
  ],
  tables: [["Belirli artikelden sonra", ["", "Eril", "Dişil", "Nötr", "Çoğul"], [["Nom.", "der rote Mantel", "die rote Jacke", "das rote Hemd", "die roten Schuhe"], ["Akk.", "den roten Mantel", "die rote Jacke", "das rote Hemd", "die roten Schuhe"], ["Dat.", "dem roten Mantel", "der roten Jacke", "dem roten Hemd", "den roten Schuhen"]], "Kalın yazılmasa da kural: beş -e, gerisi -en."]],
  ex: [
    ["Ich nehme den roten Mantel.", "Kırmızı paltoyu alıyorum.", "Akk. eril: -en."],
    ["Der neue Kollege ist nett.", "Yeni iş arkadaşı iyi biri.", "Nom. eril: -e."],
    ["Die kleine Wohnung ist teuer.", "Küçük daire pahalı.", "Nom. dişil: -e."],
    ["Ich suche das blaue Hemd.", "Mavi gömleği arıyorum.", "Akk. nötr: -e."],
    ["Wir wohnen im alten Haus.", "Eski evde oturuyoruz.", "Dativ: -en (in dem → im)."],
    ["Die neuen Schuhe sind bequem.", "Yeni ayakkabılar rahat.", "Çoğul: -en."],
    ["Mit der neuen Kollegin verstehe ich mich gut.", "Yeni iş arkadaşımla iyi anlaşıyorum.", "Dat. dişil: -en."],
    ["Welchen grünen Pullover meinst du?", "Hangi yeşil kazağı kastediyorsun?", "welchen + -en."],
    ["Dieser alte Film ist toll.", "Bu eski film harika.", "dieser + -e."],
    ["Kennst du den jungen Mann?", "Genç adamı tanıyor musun?", "Akk. eril: -en."],
    ["Ich gebe den kleinen Kindern Bonbons.", "Küçük çocuklara şeker veriyorum.", "Dat. çoğul: -en, Kindern."]
  ],
  cmp: [
    ["Nominativ / Akkusativ (eril)", [["Der rote Mantel ist schön.", "Kırmızı palto güzel."], ["Ich kaufe den roten Mantel.", "Kırmızı paltoyu alıyorum."]], "Yalnız erilde Akkusativ farklı: -e → -en."],
    ["Dişil Akkusativ / Dativ", [["Ich kaufe die rote Jacke.", "Kırmızı ceketi alıyorum."], ["Mit der roten Jacke sehe ich gut aus.", "Kırmızı ceketle iyi görünüyorum."]], "Akkusativ dişil -e; Dativ -en."]
  ],
  err: [
    ["Ich nehme den rote Mantel.", "Ich nehme den roten Mantel.", "Akk. eril: -en."],
    ["Die neue Schuhe sind bequem.", "Die neuen Schuhe sind bequem.", "Çoğul: -en."],
    ["im alte Haus", "im alten Haus", "Dativ: -en."],
    ["Der Mantel ist rote.", "Der Mantel ist rot.", "İsimden önce değilse ek yok."]
  ],
  mem: [["image", "'Beş -e' tablosu bir ayakkabı gibi: Nominativ'in üç tekil hücresi ve Akkusativ'in die/das hücresi -e; geri kalanı -en."], ["rule", "Belirli artikelden (der, dieser, jeder …) sonra Dativ'de ve çoğulda hiç düşünme: -en. Artikelsiz sıfat başka ek alır: mit gutem Wetter, gute Freunde (B1-06)."]],
  q: [
    gap("Ich nehme den ___ Mantel. (rot)", "Akk. eril", ["roten"], "-en.", { rote: "Eril Akkusativ: -en." }),
    gap("Der ___ Kollege ist nett. (neu)", "Nom. eril", ["neue"], "-e.", { neuen: "Nominativ tekil: -e." }),
    gap("Ich suche das ___ Hemd. (blau)", "Akk. nötr", ["blaue"], "-e."),
    gap("Wir wohnen im ___ Haus. (alt)", "Dativ", ["alten"], "-en.", { alte: "Dativ: -en." }),
    gap("Die ___ Schuhe sind bequem. (neu)", "çoğul", ["neuen"], "-en.", { neue: "Çoğul: -en." }),
    mc("Doğru olan hangisi?", ["Mit der neuen Kollegin", "Mit der neue Kollegin", "Mit die neue Kollegin"], 0, "Dativ dişil: der + -en."),
    mc("Doğru olan hangisi?", ["Welchen grünen Pullover meinst du?", "Welchen grüne Pullover meinst du?", "Welcher grünen Pullover meinst du?"], 0, "Akk. eril: welchen + -en."),
    ord("Sıraya koy: Genç adamı tanıyor musun?", ["kennst", "du", "den", "jungen", "Mann"], ["Kennst du den jungen Mann?"], "den jungen."),
    fix("Ich nehme den rote Mantel.", ["Ich nehme den roten Mantel."], "-en."),
    fix("Die neue Schuhe sind bequem.", ["Die neuen Schuhe sind bequem."], "-en."),
    tr("Sıfatı isimden önceye al.", "Der Film ist alt. Er ist toll.", ["Der alte Film ist toll."], "Nom. eril: -e."),
    tr("Sıfatı isimden önceye al.", "Ich kaufe die Jacke. Sie ist rot.", ["Ich kaufe die rote Jacke."], "Akk. dişil: -e."),
    tl("Küçük çocuklara şeker veriyorum.", ["Ich gebe den kleinen Kindern Bonbons.", "Ich gebe den kleinen Kindern Süßigkeiten."], "Dat. çoğul: -en, Kindern.")
  ],
  prod: [
    ["writing", "Bir mağazada ne alacağına karar ver: dört cümlede belirli artikel + sıfat (den blauen …, die schwarze …).", "Ich nehme den blauen Pullover und die schwarze Hose. Das weiße Hemd ist zu teuer. Die braunen Schuhe passen mir leider nicht.", "Mavi kazağı ve siyah pantolonu alıyorum. Beyaz gömlek çok pahalı. Kahverengi ayakkabılar maalesef olmuyor.", ["-e / -en doğru", "Nominativ ve Akkusativ", "Dört cümle"]],
    ["speaking", "Bir fotoğraftaki kişileri tarif et: der große Mann, die junge Frau, mit dem kleinen Hund …", "Der große Mann links ist mein Onkel. Die junge Frau mit dem kleinen Hund ist meine Cousine. Und die alten Leute im Hintergrund sind meine Großeltern.", "Soldaki uzun adam amcam. Küçük köpekli genç kadın kuzenim. Arka plandaki yaşlılar da büyükannem ve büyükbabam.", ["Nom. -e", "Dat. -en", "Çoğul -en"]]
  ],
  rev: [["recall", "Kırmızı paltoyu alıyorum.", "Ich nehme den roten Mantel."], ["recognition", "Yeni ayakkabılar rahat.", "Die neuen Schuhe sind bequem."], ["production", "Eski evde oturuyoruz.", "Wir wohnen im alten Haus."], ["contrast", "Kırmızı palto güzel. / Kırmızı paltoyu alıyorum.", "Der rote Mantel ist schön. / Ich kaufe den roten Mantel."]]
});

L({ id: "A2-16", cv: 4, related: ["A2-15", "A1-14", "B1-06"], src: "Adjektivdeklination: gemischte Flexion",
  sub: ["ein/kein/mein + sıfat", "ein roter Mantel (-er)", "ein rotes Hemd (-es)", "eine rote Jacke (-e)", "Dativ ve çoğul -en"],
  goals: ["ein, kein ve iyelik artikelinden sonra sıfat eklerini seçer.", "Artikel cinsiyeti göstermeyince sıfatın -er (eril) ve -es (nötr) ile gösterdiğini bilir.", "Dativ ve çoğulda (meine neuen Schuhe) -en kullanır."],
  rules: [
    ["Mantık", "ein, eril Nominativ'de ve nötr Nominativ/Akkusativ'de ek almaz, cinsiyeti göstermez; bu yüzden sıfat görevi üstlenir: ein roter Mantel (der → -er), ein rotes Hemd (das → -es).", "ein + Adj-er (m) · ein + Adj-es (n)", "der → -er, das → -es: artikelin son harfi sıfata geçer."],
    ["Diğer durumlar", "Dişilde -e (eine rote Jacke). Eril Akkusativ -en (einen roten Mantel). Bütün Dativ -en. Çoğulda (keine, meine) -en.", "eine rote · einen roten · einem roten", null],
    ["Artikelsiz çoğul", "Artikel yoksa sıfat güçlü ek alır: rote Äpfel, frische Brötchen (ayrıntı B1-06).", "Ich kaufe frische Brötchen.", "Belirsiz çoğul artikeli olmadığı için 'ein' çoğul tablosu boştur."]
  ],
  tables: [["ein / kein / mein'den sonra", ["", "Eril", "Dişil", "Nötr", "Çoğul (kein/mein)"], [["Nom.", "ein roter Mantel", "eine rote Jacke", "ein rotes Hemd", "keine roten Schuhe"], ["Akk.", "einen roten Mantel", "eine rote Jacke", "ein rotes Hemd", "keine roten Schuhe"], ["Dat.", "einem roten Mantel", "einer roten Jacke", "einem roten Hemd", "keinen roten Schuhen"]]]],
  ex: [
    ["Ich suche eine kleine Wohnung.", "Küçük bir daire arıyorum.", "Akk. dişil: -e."],
    ["Das ist ein guter Film.", "Bu iyi bir film.", "Nom. eril: -er."],
    ["Er hat ein neues Auto.", "Yeni bir arabası var.", "Akk. nötr: -es."],
    ["Ich habe einen neuen Job.", "Yeni bir işim var.", "Akk. eril: -en."],
    ["Sie wohnt in einer großen Stadt.", "Büyük bir şehirde oturuyor.", "Dativ: -en."],
    ["Das ist mein bester Freund.", "Bu benim en iyi arkadaşım.", "mein + -er."],
    ["Wir haben keine großen Probleme.", "Büyük sorunlarımız yok.", "Çoğul: -en."],
    ["Ich fahre mit meinem alten Fahrrad.", "Eski bisikletimle gidiyorum.", "Dat.: -en."],
    ["Ein kleines Kind weint.", "Küçük bir çocuk ağlıyor.", "Nom. nötr: -es."],
    ["Hast du einen warmen Pullover für mich?", "Bana sıcak bir kazağın var mı?", "Akk. eril: -en."],
    ["Ich kaufe frische Brötchen.", "Taze sandviç ekmeği alıyorum.", "Artikelsiz çoğul: -e."]
  ],
  cmp: [
    ["der / ein (eril Nominativ)", [["Der neue Kollege ist nett.", "Yeni iş arkadaşı iyi biri."], ["Ein neuer Kollege kommt morgen.", "Yarın yeni bir iş arkadaşı geliyor."]], "der hâli gösterir → -e; ein göstermez → sıfat -er alır."],
    ["das / ein (nötr)", [["Das neue Auto ist rot.", "Yeni araba kırmızı."], ["Er hat ein neues Auto.", "Yeni bir arabası var."]], "ein'den sonra nötrde -es."]
  ],
  err: [
    ["ein gute Film", "ein guter Film", "ein + eril Nom.: -er."],
    ["ein neue Auto", "ein neues Auto", "ein + nötr: -es."],
    ["Ich habe einen neue Job.", "Ich habe einen neuen Job.", "Akk. eril: -en."],
    ["in einer große Stadt", "in einer großen Stadt", "Dativ: -en."]
  ],
  mem: [["rule", "ein suskun kalınca sıfat konuşur: deR → eiN gutER; daS → eiN gutES."], ["image", "ein-, kein- ve iyelik sözcüklerinden sonra Dativ ve çoğul yine kolay: -en (einem roten, meine roten). Artikelsizse güçlü ek: mit rotem, rote Äpfel."]],
  q: [
    gap("Das ist ein ___ Film. (gut)", "Nom. eril", ["guter"], "-er.", { gute: "ein + eril Nominativ: guter." }),
    gap("Er hat ein ___ Auto. (neu)", "Akk. nötr", ["neues"], "-es.", { neue: "ein + nötr: neues." }),
    gap("Ich suche eine ___ Wohnung. (klein)", "Akk. dişil", ["kleine"], "-e."),
    gap("Ich habe einen ___ Job. (neu)", "Akk. eril", ["neuen"], "-en.", { neuer: "Eril Akkusativ: einen neuen." }),
    gap("Sie wohnt in einer ___ Stadt. (groß)", "Dativ", ["großen"], "-en.", { "große": "Dativ: -en." }),
    mc("Doğru olan hangisi?", ["Ein kleines Kind weint.", "Ein kleine Kind weint.", "Ein kleiner Kind weint."], 0, "ein + nötr Nom.: -es."),
    mc("Doğru olan hangisi?", ["Wir haben keine großen Probleme.", "Wir haben keine große Probleme.", "Wir haben keine großer Probleme."], 0, "Çoğul: -en."),
    ord("Sıraya koy: Eski bisikletimle gidiyorum.", ["ich", "fahre", "mit", "meinem", "alten", "Fahrrad"], ["Ich fahre mit meinem alten Fahrrad."], "Dat.: -en."),
    fix("Das ist ein gute Film.", ["Das ist ein guter Film."], "-er."),
    fix("Er hat ein neue Auto.", ["Er hat ein neues Auto."], "-es."),
    tr("Belirsiz artikelle yaz.", "Der neue Kollege kommt morgen.", ["Ein neuer Kollege kommt morgen."], "ein + -er."),
    tr("Sıfatı isimden önceye al.", "Ich habe einen Pullover. Er ist warm.", ["Ich habe einen warmen Pullover."], "einen + -en."),
    tl("Bu benim en iyi arkadaşım.", ["Das ist mein bester Freund.", "Das ist meine beste Freundin."], "mein + -er / meine + -e.")
  ],
  prod: [
    ["writing", "Bir ilan için daireni tarif et: ein/eine + sıfat ile dört özellik.", "Wir vermieten eine helle Wohnung mit einem großen Balkon. Die Wohnung hat ein modernes Bad und eine neue Küche. Sie liegt in einer ruhigen Straße.", "Büyük balkonlu aydınlık bir daire kiraya veriyoruz. Dairenin modern bir banyosu ve yeni bir mutfağı var. Sakin bir sokakta.", ["-er / -es / -e / -en doğru", "Dativ -en", "İlan dili"]],
    ["speaking", "Kayıp eşya bürosunda kaybettiğin şeyi tarif et.", "Ich habe einen schwarzen Rucksack verloren. Darin sind ein blaues Heft und eine kleine Brieftasche. Er hat einen roten Anhänger.", "Siyah bir sırt çantası kaybettim. İçinde mavi bir defter ve küçük bir cüzdan var. Kırmızı bir anahtarlığı var.", ["Akk. -en / -es / -e", "ein-ekleri", "Anlaşılır tarif"]]
  ],
  rev: [["recall", "Küçük bir daire arıyorum.", "Ich suche eine kleine Wohnung."], ["recognition", "Bu iyi bir film.", "Das ist ein guter Film."], ["production", "Yeni bir arabası var.", "Er hat ein neues Auto."], ["contrast", "Yeni iş arkadaşı iyi biri. / Yarın yeni bir iş arkadaşı geliyor.", "Der neue Kollege ist nett. / Ein neuer Kollege kommt morgen."]]
});
