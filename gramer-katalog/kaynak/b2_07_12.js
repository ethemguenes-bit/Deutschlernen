// B2-07 … B2-10, B2-12 (B2-11 2. aşamada yazıldı)
L({ id: "B2-07", cv: 4, related: ["B2-06", "B1-18", "B2-15"], src: "Zustandspassiv",
  sub: ["sein + Partizip II", "işlem (wird geöffnet) ↔ sonuç (ist geöffnet)", "Präteritum: war geschlossen", "sıfat gibi kullanılan Partizip", "Zustandspassiv ile Perfekt farkı"],
  goals: ["Bir işlemin sonucunda oluşan durumu sein + Partizip II ile anlatır.", "Vorgangspassiv (wird geöffnet) ile Zustandspassiv'i (ist geöffnet) anlamca ayırır.", "Zustandspassiv'i etken Perfekt ile karıştırmaz."],
  rules: [
    ["Yapı", "sein + Partizip II. Yapan kişi genellikle söylenmez; odak sonuç durumundadır.", "Die Tür ist geöffnet. · Das Geschäft war geschlossen.", "Türkçe: 'açık', 'kapalı', 'hazırlanmış'."],
    ["İşlem ↔ durum", "werden + Partizip II: süreç (açılıyor). sein + Partizip II: sonuç (açık).", "Die Tür wird geöffnet. → Die Tür ist geöffnet.", "Durum edilgeni, sonuç durumu bırakan geçişli fiillerle kurulur (geöffnet, repariert, reserviert); sonuç bırakmayan fiiller (grüßen, sehen) bunu pek almaz. Kişisiz kalıplar da vardır: Damit ist mir geholfen."],
    ["Perfekt ile karıştırma", "Er ist gefahren (etken Perfekt, sein ile çekilen fiil) ≠ Das Auto ist repariert (durum).", "Das Auto ist repariert. = Das Auto ist repariert worden + şimdi sağlam.", "Partizip çoğu zaman sıfat gibidir: Die Fenster sind geputzt."]
  ],
  tables: [["Vorgang ↔ Zustand", ["Vorgangspassiv", "Zustandspassiv", "Türkçe"], [["Die Tür wird geöffnet.", "Die Tür ist geöffnet.", "açılıyor / açık"], ["Der Tisch wird gedeckt.", "Der Tisch ist gedeckt.", "kuruluyor / kurulu"], ["Das Problem wird gelöst.", "Das Problem ist gelöst.", "çözülüyor / çözülmüş"], ["Der Laden wurde geschlossen.", "Der Laden war geschlossen.", "kapatıldı / kapalıydı"]]]],
  ex: [
    ["Die Tür ist geöffnet.", "Kapı açık.", "Durum."],
    ["Der Tisch ist schon gedeckt.", "Sofra çoktan kurulmuş.", "Sonuç."],
    ["Am Sonntag sind die Geschäfte geschlossen.", "Pazar günü mağazalar kapalı.", "Çoğul: sind."],
    ["Das Problem ist gelöst.", "Sorun çözülmüş.", "Sonuç durumu."],
    ["Als wir ankamen, war das Zimmer schon aufgeräumt.", "Vardığımızda oda çoktan toplanmıştı.", "Präteritum: war."],
    ["Der Brief ist an Sie adressiert.", "Mektup size hitaben yazılmış.", "Resmî."],
    ["Die Straße ist wegen Bauarbeiten gesperrt.", "Yol inşaat nedeniyle kapalı.", "Durum + neden."],
    ["Alle Plätze sind reserviert.", "Bütün yerler rezerve.", "Durum."],
    ["Das Formular muss ausgefüllt sein.", "Formun doldurulmuş olması gerekiyor.", "Modal + sein."],
    ["Die Fenster werden gerade geputzt. Am Abend sind alle Fenster geputzt.", "Pencereler şu an siliniyor. Akşam bütün pencereler silinmiş olacak.", "İşlem → durum."]
  ],
  cmp: [
    ["wird geöffnet / ist geöffnet", [["Das Museum wird um 9 Uhr geöffnet.", "Müze saat 9'da açılıyor (işlem)."], ["Das Museum ist bis 18 Uhr geöffnet.", "Müze saat 18'e kadar açık (durum)."]], "Süreç ↔ durum."],
    ["ist repariert / ist repariert worden", [["Das Auto ist repariert.", "Araba tamir edilmiş (şimdi sağlam)."], ["Das Auto ist gestern repariert worden.", "Araba dün tamir edildi (olay)."]], "worden olayı, onsuz biçim durumu anlatır."]
  ],
  err: [
    ["Die Tür wird geöffnet bis 18 Uhr.", "Die Tür ist bis 18 Uhr geöffnet.", "Kapının 18'e kadar açık durduğunu söylemek için sein: Die Tür ist bis 18 Uhr geöffnet. (Die Tür wird bis 18 Uhr geöffnet ise başka anlamdır: kapı en geç 18'de açılacak; Partizip de sona gider.)", "context"],
    ["Der Laden ist geschlossen worden seit gestern.", "Der Laden ist seit gestern geschlossen.", "seit + durum: worden'sız."],
    ["Das Zimmer hat aufgeräumt.", "Das Zimmer ist aufgeräumt.", "Durum: sein."],
    ["Die Plätze sind reservieren.", "Die Plätze sind reserviert.", "Partizip II."]
  ],
  mem: [["rule", "wird = işlem gerçekleşiyor · ist = işlem bitmiş, sonuç duruyor."], ["image", "Fotoğraf çek: o anda ne görünüyorsa (ist geöffnet) Zustandspassiv."]],
  q: [
    gap("Die Bank ___ am Samstag geschlossen. (durum)", "sein", ["ist"], "Durum: ist.", { wird: "İşlem değil, durum." }),
    gap("Der Tisch ist schon ___. (decken)", "Partizip II", ["gedeckt"], "gedeckt."),
    gap("Als ich kam, ___ die Tür schon abgeschlossen.", "geçmiş durum", ["war"], "war."),
    gap("Alle Zimmer sind ___. (reservieren)", "Partizip II", ["reserviert"], "reserviert."),
    gap("Das Museum ___ jeden Morgen um 9 Uhr geöffnet. (işlem)", "werden", ["wird"], "İşlem: wird."),
    mc("„Kapı açık“ hangisi?", ["Die Tür ist geöffnet.", "Die Tür wird geöffnet.", "Die Tür hat geöffnet."], 0, "Durum: ist geöffnet."),
    mc("„Das Problem ist gelöst.“ ne anlatır?", ["Sorun çözülmüş durumda.", "Sorun şu an çözülüyor.", "Sorunu biri çözecek."], 0, "Sonuç durumu."),
    ord("Sıraya koy: Yol inşaat nedeniyle kapalı.", ["Die", "Straße", "ist", "wegen", "Bauarbeiten", "gesperrt"], ["Die Straße ist wegen Bauarbeiten gesperrt."], "ist gesperrt."),
    tr("Zustandspassiv'e çevir (sonuç).", "Das Fenster wird geöffnet.", ["Das Fenster ist geöffnet."], "wird → ist."),
    tr("Zustandspassiv'e çevir (geçmiş).", "Man hatte das Essen schon gekocht.", ["Das Essen war schon gekocht."], "war gekocht."),
    fix("Die Geschäfte werden seit gestern geschlossen.", ["Die Geschäfte sind seit gestern geschlossen."], "seit + süren durum: sein + Partizip II."),
    fix("Das Zimmer hat schon aufgeräumt.", ["Das Zimmer ist schon aufgeräumt."], "sein."),
    tl("Bütün yerler rezerve.", ["Alle Plätze sind reserviert."], "sind reserviert.")
  ],
  prod: [
    ["writing", "Bir parti için hazırlıkları kontrol et: ne hazır, ne değil?", "Die Einladungen sind verschickt. Der Raum ist geschmückt, und die Getränke sind gekühlt. Nur der Kuchen ist noch nicht gebacken, er wird gerade gemacht.", "Davetiyeler gönderilmiş. Salon süslenmiş, içecekler soğutulmuş. Yalnız pasta henüz pişmedi, şu an yapılıyor.", ["Zustandspassiv", "Bir Vorgangspassiv karşıtı", "Liste mantığı"]],
    ["speaking", "Çalıştığın yerin açılış ve kapanış saatlerini anlat.", "Unser Büro ist montags bis freitags von 8 bis 17 Uhr geöffnet. Am Wochenende ist es geschlossen. Die Tür wird morgens um Viertel vor acht aufgeschlossen.", "Ofisimiz pazartesiden cumaya 8'den 17'ye kadar açık. Hafta sonu kapalı. Kapı sabah sekize çeyrek kala açılıyor.", ["ist geöffnet / geschlossen", "wird aufgeschlossen", "Saatler"]]
  ],
  rev: [["recall", "Kapı açık.", "Die Tür ist geöffnet."], ["recognition", "Sofra çoktan kurulmuş.", "Der Tisch ist schon gedeckt."], ["production", "Vardığımızda oda toplanmıştı.", "Als wir ankamen, war das Zimmer aufgeräumt."], ["contrast", "Açılıyor / açık", "Die Tür wird geöffnet. / Die Tür ist geöffnet."]]
});

L({ id: "B2-08", cv: 4, related: ["B2-07", "B1-32", "C1-05"], src: "Passiversatzformen",
  sub: ["man + etken", "sich lassen + mastar", "sein + zu + mastar", "-bar / -lich sıfatları", "anlam ve üslup farkları"],
  goals: ["Edilgen yerine man, sich lassen, sein + zu ve -bar sıfatlarını kullanır.", "Hangi biçimin olanak, hangisinin zorunluluk anlattığını ayırt eder.", "Edilgen + modal cümleleri bu biçimlere dönüştürür."],
  rules: [
    ["man", "Kişisiz özne, etken fiil. Gündelik dilde en yaygın.", "Man repariert das Auto. = Das Auto wird repariert.", "man her zaman tekil fiil alır."],
    ["sich lassen / -bar", "Olanak: können + edilgen. sich lassen + mastar ya da fiil gövdesi + -bar.", "Das Problem lässt sich lösen. = Das Problem ist lösbar. = Das Problem kann gelöst werden.", "Olumsuz: unlösbar, lässt sich nicht lösen."],
    ["sein + zu", "Bağlama göre zorunluluk (müssen) ya da olanak (können) + edilgen.", "Die Rechnung ist bis Freitag zu bezahlen. (= muss bezahlt werden) · Das ist nicht zu ändern. (= kann nicht geändert werden)", "Resmî yazılarda sık."]
  ],
  tables: [["Edilgen yerine", ["Biçim", "Örnek", "Anlam"], [["man", "Man öffnet die Tür.", "die Tür wird geöffnet"], ["sich lassen", "Die Tür lässt sich öffnen.", "kann geöffnet werden"], ["-bar", "Das Wasser ist trinkbar.", "kann getrunken werden"], ["sein + zu", "Die Tür ist zu öffnen.", "muss/kann geöffnet werden"]]]],
  ex: [
    ["Das Problem lässt sich leicht lösen.", "Sorun kolayca çözülebilir.", "sich lassen."],
    ["Das Wasser ist nicht trinkbar.", "Bu su içilemez.", "-bar."],
    ["Die Formulare sind bis Montag abzugeben.", "Formların pazartesiye kadar teslim edilmesi gerekiyor.", "sein + zu: zorunluluk."],
    ["Das ist leider nicht zu ändern.", "Maalesef bu değiştirilemez.", "sein + zu: olanak."],
    ["Man spricht hier Deutsch und Türkisch.", "Burada Almanca ve Türkçe konuşulur.", "man."],
    ["Der Fehler ist kaum erkennbar.", "Hata zor fark edilir.", "-bar."],
    ["Diese Tür lässt sich nicht schließen.", "Bu kapı kapanmıyor.", "Olumsuz olanak."],
    ["Der Antrag ist schriftlich zu stellen.", "Başvurunun yazılı yapılması gerekir.", "Resmî zorunluluk."],
    ["Seine Schrift ist unlesbar.", "El yazısı okunmuyor.", "un- + -bar."],
    ["Das lässt sich nicht beweisen.", "Bu kanıtlanamaz.", "sich lassen."]
  ],
  cmp: [
    ["lässt sich / ist zu", [["Das Fenster lässt sich öffnen.", "Pencere açılabilir."], ["Das Fenster ist zu öffnen.", "Pencere açılmalı / açılabilir."]], "sich lassen: olanak; sein + zu: çoğunlukla zorunluluk."],
    ["kann … werden / -bar", [["Das Wasser kann getrunken werden.", "Su içilebilir."], ["Das Wasser ist trinkbar.", "Su içilebilir."]], "-bar daha kısa ve sıfat gibi."]
  ],
  err: [
    ["Das Problem lässt lösen.", "Das Problem lässt sich lösen.", "sich gerekir."],
    ["Die Rechnung ist bis Freitag bezahlen.", "Die Rechnung ist bis Freitag zu bezahlen.", "sein + zu."],
    ["Man sprechen hier Deutsch.", "Man spricht hier Deutsch.", "man tekil."],
    ["Das Formular ist auszufüllen werden.", "Das Formular ist auszufüllen.", "sein + zu edilgen anlamı zaten taşır."]
  ],
  mem: [["rule", "lässt sich / -bar = kann · ist zu = bağlama göre muss / soll (Die Rechnung ist zu zahlen) ya da kann (Das Problem ist leicht zu lösen; Das ist nicht zu ändern)."], ["image", "-bar = 'yapılabilir' rozeti: trinkbar, lesbar, machbar."]],
  q: [
    gap("Das Problem ___ sich lösen.", "olanak", ["lässt"], "lässt sich."),
    gap("Die Rechnung ist sofort ___ bezahlen.", "zorunluluk", ["zu"], "sein + zu."),
    gap("Dieses Wasser ist nicht trink___.", "sıfat eki", ["bar"], "trinkbar."),
    gap("Der Antrag ist bis Ende März ___. (einreichen)", "sein + zu", ["einzureichen"], "ein-zu-reichen."),
    gap("Hier ___ man nicht rauchen. (dürfen)", "man", ["darf"], "man darf."),
    mc("„Das ist nicht zu ändern.“ genellikle ne demektir?", ["Bu değiştirilemez.", "Bu değiştirilmemeli.", "Bunu değiştirmek istemiyorum."], 0, "sein + zu: olanak (olumsuz)."),
    mc("„Das Formular kann online ausgefüllt werden.“ ile aynı:", ["Das Formular lässt sich online ausfüllen.", "Das Formular lässt online ausfüllen.", "Das Formular ist online ausgefüllt worden."], 0, "lässt sich + mastar."),
    ord("Sıraya koy: Bu kapı kapanmıyor.", ["Diese", "Tür", "lässt", "sich", "nicht", "schließen"], ["Diese Tür lässt sich nicht schließen."], "lässt sich nicht."),
    tr("sich lassen ile yeniden yaz.", "Der Fehler kann leicht korrigiert werden.", ["Der Fehler lässt sich leicht korrigieren."], "lässt sich korrigieren."),
    tr("sein + zu ile yeniden yaz.", "Die Unterlagen müssen bis Freitag abgegeben werden.", ["Die Unterlagen sind bis Freitag abzugeben."], "sind abzugeben."),
    fix("Das Wasser ist nicht trinken bar.", ["Das Wasser ist nicht trinkbar."], "trinkbar tek sözcük."),
    fix("Das Problem lässt sich lösen werden.", ["Das Problem lässt sich lösen."], "lässt sich + yalın mastar."),
    tl("Sorun kolayca çözülebilir (sich lassen).", ["Das Problem lässt sich leicht lösen.", "Das Problem lässt sich einfach lösen."], "lässt sich lösen.")
  ],
  prod: [
    ["writing", "Bir kurumun kurallarını yaz: sein + zu, sich lassen, -bar.", "Anträge sind schriftlich zu stellen. Die Formulare lassen sich auch online ausfüllen. Fehlende Unterlagen sind innerhalb von zwei Wochen nachzureichen. Unvollständige Anträge sind leider nicht bearbeitbar.", "Başvurular yazılı yapılmalıdır. Formlar çevrimiçi de doldurulabilir. Eksik belgeler iki hafta içinde tamamlanmalıdır. Eksik başvurular maalesef işleme alınamaz.", ["Üç farklı biçim", "Anlam doğru", "Resmî ton"]],
    ["speaking", "Evinde çalışmayan şeyleri anlat.", "Das Fenster im Bad lässt sich nicht öffnen. Die Heizung ist kaum regelbar, und die Schrift auf der Waschmaschine ist nicht mehr lesbar. Das ist so nicht auszuhalten!", "Banyodaki pencere açılmıyor. Kalorifer neredeyse ayarlanamıyor, çamaşır makinesindeki yazı artık okunmuyor. Böyle dayanılmaz!", ["sich lassen", "-bar", "sein + zu"]]
  ],
  rev: [["recall", "Sorun kolayca çözülebilir.", "Das Problem lässt sich leicht lösen."], ["recognition", "Bu su içilemez.", "Das Wasser ist nicht trinkbar."], ["production", "Formların pazartesiye kadar teslim edilmesi gerekiyor.", "Die Formulare sind bis Montag abzugeben."], ["contrast", "açılabilir / açılmalı", "Das Fenster lässt sich öffnen. / Das Fenster ist zu öffnen."]]
});

L({ id: "B2-09", cv: 4, related: ["B2-03", "B2-10", "C1-10"], src: "Modalverben: epistemischer Gebrauch",
  sub: ["muss: kesine yakın çıkarım", "dürfte / könnte: olasılık", "kann nicht: imkânsızlık", "soll: başkasının iddiası (duyum)", "will: öznenin kendi iddiası", "geçmiş: muss … gewesen sein"],
  goals: ["Modal fiillerin öznel (tahmin/iddia) anlamını nesnel anlamından ayırır.", "Kesinlik derecesine göre muss, dürfte, könnte, kann nicht seçer.", "soll ve will ile aktarılan iddiayı anlatır; geçmiş için modal + Partizip II + haben/sein kullanır."],
  rules: [
    ["Çıkarım dereceleri", "muss: güçlü çıkarım (neredeyse eminim); dürfte: ihtiyatlı, muhtemel çıkarım; kann / könnte: olasılık; kann nicht: olanaksızlık çıkarımı. Bu bir sabit ölçek değildir; bağlam, kanıt ve wohl / sicher gibi sözcükler yorumu değiştirir.", "Er muss zu Hause sein. · Sie dürfte schon da sein. · Das könnte stimmen.", "Türkçe: '-malı (tahmin)', 'muhtemelen', 'olabilir'."],
    ["soll / will", "soll: başkaları öyle söylüyor (duyum). will: özne kendisi öyle iddia ediyor (şüphe).", "Er soll sehr reich sein. · Er will den Unfall nicht gesehen haben.", "Türkçe: '-mış (duyum)', 'iddiasına göre'."],
    ["Geçmiş", "Modal (şimdiki zaman) + Partizip II + haben/sein. Modal çekimli, tahmin şimdi yapılıyor.", "Er muss den Zug verpasst haben. · Sie soll gestern angekommen sein.", "Nesnel geçmişle karıştırma: Er hat arbeiten müssen (zorundaydı)."]
  ],
  tables: [["Öznel modal fiiller", ["Modal", "Anlam", "Örnek"], [["muss", "neredeyse kesin", "Er muss krank sein."], ["dürfte", "muhtemelen", "Er dürfte krank sein."], ["kann / könnte", "mümkün", "Er könnte krank sein."], ["kann nicht", "imkânsız", "Er kann nicht krank sein."], ["soll", "duyum", "Er soll krank sein."], ["will", "kendi iddiası", "Er will krank gewesen sein."]]]],
  ex: [
    ["Er muss zu Hause sein, das Licht brennt.", "Evde olmalı, ışık yanıyor.", "Kesine yakın çıkarım."],
    ["Sie dürfte jetzt schon in Berlin angekommen sein.", "Muhtemelen şimdiye Berlin'e varmıştır.", "dürfte + geçmiş."],
    ["Das könnte der Grund sein.", "Sebep bu olabilir.", "Olasılık."],
    ["Das kann nicht stimmen!", "Bu doğru olamaz!", "İmkânsızlık."],
    ["Der neue Chef soll sehr streng sein.", "Yeni patronun çok sert olduğu söyleniyor.", "Duyum."],
    ["Er will nichts davon gewusst haben.", "Bundan haberi olmadığını iddia ediyor.", "Kendi iddiası, geçmiş."],
    ["Sie muss den Termin vergessen haben.", "Randevuyu unutmuş olmalı.", "Geçmiş çıkarım."],
    ["In Hamburg soll es gestern stark geregnet haben.", "Hamburg'da dün çok yağmur yağmış.", "Duyum, geçmiş."],
    ["Er kann das nicht allein gemacht haben.", "Bunu tek başına yapmış olamaz.", "Geçmiş imkânsızlık."],
    ["Es dürfte etwa zwei Stunden dauern.", "Muhtemelen iki saat kadar sürer.", "Tahmin."]
  ],
  cmp: [
    ["nesnel / öznel muss", [["Ich muss heute arbeiten.", "Bugün çalışmak zorundayım."], ["Er muss krank sein.", "Hasta olmalı (tahmin)."]], "Öznel kullanımda konuşanın tahmini."],
    ["soll / will", [["Er soll reich sein.", "Zengin olduğu söyleniyor."], ["Er will reich gewesen sein.", "(Eskiden) zengin olduğunu iddia ediyor."]], "soll: başkaları; will: kendisi. Er will reich sein çoğu zaman 'zengin olmak istiyor' demektir; iddia anlamı geçmiş mastarla belirginleşir."]
  ],
  err: [
    ["Er muss den Zug verpasst.", "Er muss den Zug verpasst haben.", "Geçmiş: + haben."],
    ["Sie soll gestern angekommen haben.", "Sie soll gestern angekommen sein.", "ankommen sein ile."],
    ["Er hat krank sein müssen. (tahmin anlamında)", "Er muss krank gewesen sein.", "Öznel geçmiş: muss … gewesen sein."],
    ["Das muss nicht stimmen! (imkânsız anlamında)", "Das kann nicht stimmen!", "İmkânsızlık: kann nicht.", "context"]
  ],
  mem: [["rule", "muss (güçlü çıkarım) · dürfte (muhtemel) · könnte (olası) · kann nicht (olanaksız); soll = duymuşlar; will = kendisi diyor."], ["image", "Dedektif: 'Er muss es gewesen sein!' – ipuçlarından çıkarım."]],
  q: [
    gap("Das Licht brennt. Er ___ zu Hause sein.", "neredeyse kesin", ["muss"], "muss."),
    gap("Das ___ nicht stimmen, ich war doch dabei!", "imkânsız", ["kann"], "kann nicht.", { muss: "İmkânsızlık: kann nicht." }),
    gap("Die neue Kollegin ___ sehr nett sein. (duyum)", "başkaları söylüyor", ["soll"], "soll."),
    gap("Er ___ den Unfall nicht gesehen haben. (kendi iddiası)", "iddia", ["will"], "will."),
    gap("Sie muss den Schlüssel vergessen ___.", "geçmiş", ["haben"], "muss … vergessen haben."),
    mc("„Er dürfte schon zu Hause sein.“", ["Muhtemelen evdedir.", "Eve gitmesine izin var.", "Kesinlikle evde değil."], 0, "dürfte: muhtemelen."),
    mc("„Bunu tek başına yapmış olamaz.“", ["Er kann das nicht allein gemacht haben.", "Er hat das nicht allein machen können.", "Er muss das nicht allein gemacht haben."], 0, "kann nicht + Partizip + haben."),
    ord("Sıraya koy: Randevuyu unutmuş olmalı.", ["Sie", "muss", "den", "Termin", "vergessen", "haben"], ["Sie muss den Termin vergessen haben."], "muss … haben."),
    tr("soll ile duyum yap.", "Man sagt, dass er sehr reich ist.", ["Er soll sehr reich sein."], "soll."),
    tr("muss ile tahmine çevir.", "Ich bin sicher, dass sie den Bus verpasst hat.", ["Sie muss den Bus verpasst haben."], "muss … verpasst haben."),
    fix("Er soll gestern nach Paris geflogen haben.", ["Er soll gestern nach Paris geflogen sein."], "fliegen sein ile."),
    fix("Sie muss sehr müde gewesen.", ["Sie muss sehr müde gewesen sein."], "gewesen sein."),
    tl("Yeni patronun çok sert olduğu söyleniyor.", ["Der neue Chef soll sehr streng sein.", "Die neue Chefin soll sehr streng sein."], "soll.")
  ],
  prod: [
    ["writing", "Gizemli bir olayı tahminlerle anlat: muss, dürfte, könnte, kann nicht, soll.", "Gestern ist im Büro ein Laptop verschwunden. Es muss jemand aus dem Haus gewesen sein, denn die Tür war abgeschlossen. Der Hausmeister kann es nicht gewesen sein, er war im Urlaub. Ein Kollege soll am Abend noch im Büro gewesen sein. Er dürfte mehr wissen.", "Dün ofiste bir dizüstü bilgisayar kayboldu. Binadan biri olmalı, çünkü kapı kilitliydi. Kapıcı olamaz, izindeydi. Bir meslektaşın akşam hâlâ ofiste olduğu söyleniyor. Muhtemelen o daha fazlasını biliyordur.", ["Beş modal", "Geçmiş yapı", "Mantıklı anlatım"]],
    ["speaking", "Ünlü biri hakkında duyduklarını anlat (soll, will).", "Der Sänger soll sehr schüchtern sein. Er soll früher Lehrer gewesen sein. In einem Interview will er nie Gesangsunterricht gehabt haben.", "Şarkıcının çok utangaç olduğu söyleniyor. Eskiden öğretmenmiş. Bir röportajda hiç şan dersi almadığını iddia ediyor.", ["soll / will", "Geçmiş", "Akıcılık"]]
  ],
  rev: [["recall", "Evde olmalı, ışık yanıyor.", "Er muss zu Hause sein, das Licht brennt."], ["recognition", "Bu doğru olamaz!", "Das kann nicht stimmen!"], ["production", "Randevuyu unutmuş olmalı.", "Sie muss den Termin vergessen haben."], ["contrast", "Zengin olduğu söyleniyor / (eskiden) zengin olduğunu iddia ediyor", "Er soll reich sein. / Er will reich gewesen sein."]]
});

L({ id: "B2-10", cv: 3, related: ["B2-11", "A2-04", "B2-04"], src: "Ersatzinfinitiv",
  sub: ["modal fiil + başka fiil: hat arbeiten müssen", "modal fiil tek başına: hat gemusst", "lassen, sehen, hören ile ikame mastarı", "Plusquamperfekt: hatte … müssen", "Konjunktiv II: hätte … sollen"],
  goals: ["Modal fiilin Perfekt'inde başka bir fiil varsa ikame mastarını (müssen, können) kullanır.", "Modal fiil tek başına kullanıldığında Partizip II'yi (gemusst, gekonnt) seçer.", "lassen ve algı fiilleriyle (sehen, hören) aynı yapıyı tanır."],
  rules: [
    ["İkame mastarı", "haben + … + mastar + modal mastar. Partizip II (gemusst) yerine mastar (müssen) gelir.", "Ich habe arbeiten müssen. · Sie hat nicht kommen können.", "Yardımcı fiil hep haben."],
    ["Tek başına modal", "Modal fiil başka bir fiil olmadan kullanılırsa normal Partizip II.", "Ich habe das nicht gewollt. · Er hat es gekonnt.", "Konuşmada çoğu zaman Präteritum tercih edilir: Ich musste arbeiten."],
    ["lassen / sehen / hören", "Aynı yapı: hat … reparieren lassen; hat … kommen sehen (sehen/hören'de Partizip de mümkündür).", "Ich habe mein Auto reparieren lassen.", "Yan cümlede sıra: …, dass ich habe arbeiten müssen (B2-11)."]
  ],
  tables: [["Perfekt'te modal", ["Durum", "Örnek", "Türkçe"], [["+ başka fiil", "Ich habe lernen müssen.", "Ders çalışmak zorunda kaldım."], ["tek başına", "Ich habe es gemusst.", "Mecburdum."], ["lassen", "Ich habe mir die Haare schneiden lassen.", "Saçımı kestirdim."], ["Plusquam.", "Ich hatte warten müssen.", "Beklemek zorunda kalmıştım."], ["Konj. II", "Ich hätte kommen sollen.", "Gelmeliydim."]]]],
  ex: [
    ["Ich habe gestern lange arbeiten müssen.", "Dün uzun süre çalışmak zorunda kaldım.", "İkame mastarı."],
    ["Sie hat leider nicht kommen können.", "Maalesef gelemedi.", "können."],
    ["Wir haben das Formular zweimal ausfüllen müssen.", "Formu iki kez doldurmak zorunda kaldık.", "müssen."],
    ["Das habe ich nicht gewollt.", "Bunu istemedim.", "Tek başına: gewollt."],
    ["Er hat sein Fahrrad reparieren lassen.", "Bisikletini tamir ettirdi.", "lassen."],
    ["Du hättest früher anrufen sollen.", "Daha erken aramalıydın.", "Konj. II."],
    ["Wir hatten zwei Stunden warten müssen.", "İki saat beklemek zorunda kalmıştık.", "Plusquamperfekt."],
    ["Die Kinder haben lange aufbleiben dürfen.", "Çocukların geç yatmasına izin verildi.", "dürfen."],
    ["Ich habe ihn kommen sehen.", "Onun geldiğini gördüm.", "sehen."],
    ["Er hat Deutsch schon als Kind gekonnt.", "Almancayı çocukken biliyordu.", "Tek başına: gekonnt."]
  ],
  cmp: [
    ["müssen / gemusst", [["Ich habe gehen müssen.", "Gitmek zorunda kaldım."], ["Ich habe gemusst.", "Mecburdum."]], "Başka fiil varsa mastar, yoksa Partizip."],
    ["Perfekt / Präteritum", [["Ich habe arbeiten müssen.", "Çalışmak zorunda kaldım."], ["Ich musste arbeiten.", "Çalışmak zorundaydım."]], "Anlam aynı; Präteritum daha yaygın."]
  ],
  err: [
    ["Ich habe arbeiten gemusst.", "Ich habe arbeiten müssen.", "Başka fiil var → müssen."],
    ["Ich bin nicht kommen können.", "Ich habe nicht kommen können.", "Yardımcı fiil haben."],
    ["Er hat das Auto reparieren gelassen.", "Er hat das Auto reparieren lassen.", "lassen + mastar."],
    ["Das habe ich nicht wollen.", "Das habe ich nicht gewollt.", "Tek başına → gewollt."]
  ],
  mem: [["rule", "Modal başka bir mastarla Perfekt'teyse (arbeiten müssen) Partizip yok; yalnız modal varsa gemusst. lassen de böyle (reparieren lassen); sehen / hören / helfen ile iki biçim de görülür (kommen sehen / gesehen)."], ["image", "İki mastar yan yana: tren vagonları gibi – sonuncusu modal."]],
  q: [
    gap("Ich habe gestern lange warten ___.", "müssen", ["müssen"], "İkame mastarı.", { gemusst: "Başka fiil var: müssen." }),
    gap("Sie hat leider nicht kommen ___.", "können", ["können"], "können."),
    gap("Das habe ich nicht ___. (wollen, tek başına)", "Partizip II", ["gewollt"], "gewollt."),
    gap("Er hat sein Auto waschen ___.", "lassen", ["lassen"], "lassen."),
    gap("Du ___ früher losfahren sollen.", "Konj. II", ["hättest"], "hättest … sollen."),
    mc("Doğru olan hangisi?", ["Wir haben lange suchen müssen.", "Wir haben lange suchen gemusst.", "Wir sind lange suchen müssen."], 0, "haben + 2 mastar."),
    mc("„Bunu istemedim.“", ["Das habe ich nicht gewollt.", "Das habe ich nicht wollen.", "Das bin ich nicht gewollt."], 0, "Tek başına: gewollt."),
    ord("Sıraya koy: Formu iki kez doldurmak zorunda kaldık.", ["Wir", "haben", "das", "Formular", "zweimal", "ausfüllen", "müssen"], ["Wir haben das Formular zweimal ausfüllen müssen."], "ausfüllen müssen."),
    tr("Perfekt'e çevir.", "Ich musste den Termin absagen.", ["Ich habe den Termin absagen müssen."], "habe … absagen müssen."),
    tr("Perfekt'e çevir.", "Er ließ sich die Haare schneiden.", ["Er hat sich die Haare schneiden lassen."], "hat … schneiden lassen."),
    fix("Sie hat nicht schlafen gekonnt.", ["Sie hat nicht schlafen können."], "können."),
    fix("Wir sind zu Hause bleiben müssen.", ["Wir haben zu Hause bleiben müssen."], "haben."),
    tl("Maalesef gelemedi (Perfekt).", ["Sie hat leider nicht kommen können.", "Er hat leider nicht kommen können."], "hat … kommen können.")
  ],
  prod: [
    ["writing", "Zor bir haftayı Perfekt ile anlat: en az dört ikame mastarı.", "Letzte Woche habe ich jeden Tag Überstunden machen müssen. Am Mittwoch habe ich mein Auto reparieren lassen. Deshalb habe ich mit dem Bus fahren müssen. Am Wochenende habe ich endlich ausschlafen können.", "Geçen hafta her gün fazla mesai yapmak zorunda kaldım. Çarşamba arabamı tamir ettirdim. Bu yüzden otobüsle gitmek zorunda kaldım. Hafta sonu nihayet uzun uzun uyuyabildim.", ["Dört ikame mastarı", "haben", "Bağlam"]],
    ["speaking", "Çocukluğunda neye izin vardı, neye yoktu?", "Als Kind habe ich nicht lange fernsehen dürfen. Ich habe jeden Tag Hausaufgaben machen müssen. Im Sommer haben wir aber lange draußen spielen dürfen.", "Çocukken uzun süre televizyon izlememe izin yoktu. Her gün ödev yapmak zorundaydım. Ama yazın uzun süre dışarıda oynamamıza izin vardı.", ["dürfen / müssen", "Perfekt", "Akıcılık"]]
  ],
  rev: [["recall", "Dün uzun süre çalışmak zorunda kaldım.", "Ich habe gestern lange arbeiten müssen."], ["recognition", "Bisikletini tamir ettirdi.", "Er hat sein Fahrrad reparieren lassen."], ["production", "Maalesef gelemedi.", "Sie hat leider nicht kommen können."], ["contrast", "Gitmek zorunda kaldım / mecburdum", "Ich habe gehen müssen. / Ich habe gemusst."]]
});

L({ id: "B2-12", cv: 4, related: ["B2-13", "B1-05", "C1-01"], src: "Nominalisierung",
  sub: ["fiil → isim (-ung, mastar, gövde)", "sıfat → isim (-heit, -keit)", "özne/nesne → Genitiv ya da von", "yan cümle → edat öbeği (nach, vor, bei, wegen, trotz, zur)", "isimlerin artikelleri"],
  goals: ["Fiil ve sıfatları yaygın eklerle isimleştirir ve artikellerini bilir.", "Yan cümleleri nach, vor, bei, wegen, trotz, zu gibi edatlarla isim öbeğine çevirir.", "Fiilin öznesini/nesnesini Genitiv ya da von + Dativ ile isim öbeğine taşır."],
  rules: [
    ["Ekler", "-ung (die), mastar (das), fiil gövdesi (çoğu der: der Besuch, der Anfang; ama die Ankunft), -heit/-keit (die).", "ankommen → die Ankunft · entscheiden → die Entscheidung · lesen → das Lesen · möglich → die Möglichkeit", "-ung, -heit, -keit, -ion: hep die."],
    ["Yan cümle → edat", "nachdem → nach + Dativ; bevor → vor + Dativ; wenn/als → bei + Dativ; weil → wegen + Genitiv; obwohl → trotz + Genitiv; um … zu → zu + Dativ.", "Nachdem er angekommen war, … → Nach seiner Ankunft …", "Yazı ve resmî dilde sık."],
    ["Özne ve nesne", "Çoğu zaman fiilin Akkusativ nesnesi Genitiv olur; yapan iyelik zamiri ya da durch/von ile verilir: Die Stadt baut die Brücke → der Bau der Brücke durch die Stadt. Geçişsiz fiilde özne Genitiv olur: der Zug kommt an → die Ankunft des Zuges. Dönüşüm mekanik değildir: isim başka edat isteyebilir (sich interessieren für → das Interesse an), bazı bilgiler örtük kalabilir.", "Man repariert die Brücke. → die Reparatur der Brücke · Er kommt an. → seine Ankunft", "Sıfat isim öncesine geçer: schnell reagieren → die schnelle Reaktion."]
  ],
  tables: [["Yan cümle → isim öbeği", ["Yan cümle", "İsim öbeği"], [["Nachdem er angekommen war, …", "Nach seiner Ankunft …"], ["Bevor wir abreisen, …", "Vor unserer Abreise …"], ["Wenn es regnet, …", "Bei Regen …"], ["Weil es stark schneite, …", "Wegen des starken Schneefalls …"], ["Obwohl er krank war, …", "Trotz seiner Krankheit …"], ["Um Geld zu sparen, …", "Zum Geldsparen …"]]]],
  ex: [
    ["Nach der Ankunft rief er an.", "Vardıktan sonra aradı.", "nach + Dativ."],
    ["Vor der Abfahrt prüfen wir die Reifen.", "Hareketten önce lastikleri kontrol ediyoruz.", "vor + Dativ."],
    ["Bei Regen fällt das Spiel aus.", "Yağmurda maç iptal olur.", "bei = wenn."],
    ["Wegen des Streiks fahren keine Züge.", "Grev nedeniyle tren yok.", "wegen + Gen."],
    ["Trotz der Kälte gingen wir spazieren.", "Soğuğa rağmen yürüyüşe çıktık.", "trotz + Gen."],
    ["Zur Verbesserung der Aussprache übt sie täglich.", "Telaffuzunu geliştirmek için her gün çalışıyor.", "zu + Dativ (amaç)."],
    ["Die Reparatur der Heizung dauert zwei Tage.", "Kaloriferin tamiri iki gün sürer.", "Nesne → Genitiv."],
    ["Seine Entscheidung hat uns überrascht.", "Kararı bizi şaşırttı.", "Özne → iyelik."],
    ["Die Pünktlichkeit der Züge hat sich verbessert.", "Trenlerin dakikliği iyileşti.", "pünktlich → Pünktlichkeit."],
    ["Das Rauchen ist hier verboten.", "Burada sigara içmek yasak.", "Mastar → das."]
  ],
  cmp: [
    ["fiilli / isimli", [["Weil es stark regnete, wurde das Spiel abgesagt.", "Çok yağmur yağdığı için maç iptal edildi."], ["Wegen des starken Regens wurde das Spiel abgesagt.", "Şiddetli yağmur nedeniyle maç iptal edildi."]], "İsimli üslup daha kısa ve resmî."],
    ["das Lesen / die Lektüre", [["Das Lesen fällt ihm schwer.", "Okumak ona zor geliyor."], ["Die Lektüre des Romans dauerte eine Woche.", "Romanın okunması bir hafta sürdü."]], "Mastar isim süreci; -ung/başka isim sonucu ya da tek olayı anlatır."]
  ],
  err: [
    ["Nach der Ankunft von ihm … (doğal söyleyiş olarak)", "Nach seiner Ankunft …", "Gramer bakımından mümkün, ama iyelik zamiri çok daha doğal.", "style"],
    ["Wegen dem Streik …", "Wegen des Streiks …", "Yazı dilinde wegen + Genitiv.", "style"],
    ["Der Entscheidung war schwer.", "Die Entscheidung war schwer.", "-ung: die."],
    ["Die Reparatur die Heizung …", "Die Reparatur der Heizung …", "Nesne Genitiv."]
  ],
  mem: [["rule", "-ung, -heit, -keit, -ion = die; mastar = das."], ["image", "Fiil cümlesini sıkıştır: yan cümle → edat + isim, nesne → Genitiv."]],
  q: [
    gap("___ der Ankunft rief sie ihre Mutter an. (nachdem)", "edat", ["Nach"], "nachdem → nach."),
    gap("Bei ___ fällt das Konzert aus. (regnen)", "isim", ["Regen"], "bei Regen."),
    gap("Trotz ___ Kälte gingen wir raus.", "Genitiv", ["der"], "trotz der Kälte."),
    gap("Die ___ des Autos war teuer. (reparieren)", "isim", ["Reparatur"], "reparieren → Reparatur."),
    gap("Die Möglich___ besteht. (sıfattan isim)", "ek", ["keit"], "Möglichkeit."),
    mc("„Bevor wir abreisen, …“ isim öbeği:", ["Vor unserer Abreise …", "Nach unserer Abreise …", "Bei unserer Abreise …"], 0, "bevor → vor."),
    mc("„entscheiden“ isminin artikeli?", ["die Entscheidung", "der Entscheidung", "das Entscheidung"], 0, "-ung: die."),
    ord("Sıraya koy: Grev nedeniyle tren yok.", ["Wegen", "des", "Streiks", "fahren", "keine", "Züge"], ["Wegen des Streiks fahren keine Züge."], "wegen + Gen."),
    tr("İsim öbeğine çevir.", "Nachdem er angekommen war, rief er an.", ["Nach seiner Ankunft rief er an."], "nach seiner Ankunft."),
    tr("İsim öbeğine çevir.", "Obwohl sie krank war, ging sie zur Arbeit.", ["Trotz ihrer Krankheit ging sie zur Arbeit."], "trotz ihrer Krankheit."),
    fix("Wegen dem starken Regen blieben wir zu Hause.", ["Wegen des starken Regens blieben wir zu Hause."], "Yazı dilinde wegen + Genitiv; Dativ konuşmada yaygındır.", "Yazı diline çevir (Genitiv)."),
    fix("Der Lösung des Problems ist schwierig.", ["Die Lösung des Problems ist schwierig."], "die Lösung."),
    tl("Soğuğa rağmen yürüyüşe çıktık.", ["Trotz der Kälte gingen wir spazieren.", "Trotz der Kälte sind wir spazieren gegangen."], "trotz + Gen.")
  ],
  prod: [
    ["writing", "Bir duyuru yaz: isimleşmiş yapılarla (bei, nach, wegen, zur).", "Wegen Bauarbeiten bleibt die Bibliothek ab Montag geschlossen. Nach Abschluss der Arbeiten öffnen wir wieder. Bei Fragen wenden Sie sich bitte an die Information. Zur Rückgabe der Bücher nutzen Sie bitte den Briefkasten.", "İnşaat nedeniyle kütüphane pazartesiden itibaren kapalı. Çalışmalar bittikten sonra yeniden açılıyoruz. Sorularınız için lütfen danışmaya başvurun. Kitapları iade etmek için lütfen posta kutusunu kullanın.", ["Dört edat öbeği", "Doğru hâl", "Resmî üslup"]],
    ["speaking", "Günlük rutinini isimlerle özetle.", "Nach dem Aufstehen trinke ich Kaffee. Vor der Arbeit gehe ich joggen. Beim Kochen höre ich Musik, und nach dem Abendessen lese ich.", "Kalktıktan sonra kahve içerim. İşten önce koşuya giderim. Yemek yaparken müzik dinlerim, akşam yemeğinden sonra okurum.", ["nach/vor/bei + isim", "Artikel", "Akıcılık"]]
  ],
  rev: [["recall", "Vardıktan sonra aradı.", "Nach der Ankunft rief er an."], ["recognition", "Grev nedeniyle tren yok.", "Wegen des Streiks fahren keine Züge."], ["production", "Soğuğa rağmen yürüyüşe çıktık.", "Trotz der Kälte gingen wir spazieren."], ["contrast", "yağdığı için / yağmur nedeniyle", "Weil es regnete, … / Wegen des Regens …"]]
});
