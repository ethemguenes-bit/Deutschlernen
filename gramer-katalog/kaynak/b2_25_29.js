// B2-25 … B2-29
L({ id: "B2-25", cv: 4, related: ["B2-12", "B2-13", "B1-05"], src: "Präpositionen und Konnektoren",
  sub: ["aufgrund / infolge / wegen ↔ weil, da", "trotz ↔ obwohl / trotzdem", "zwecks / zur ↔ um … zu, damit", "mithilfe / durch ↔ indem", "bei / im Falle ↔ wenn, falls"],
  goals: ["Aynı mantıksal ilişkiyi edat, bağlaç ve zarfla üç ayrı biçimde ifade eder.", "Genitiv isteyen resmî edatları (aufgrund, infolge, zwecks, mithilfe) doğru çeker.", "Üslup gereği resmî metinde edat, konuşmada bağlaç seçer."],
  rules: [
    ["Üç biçim", "Edat + isim (resmî), bağlaç + yan cümle, zarf + ana cümle (V2).", "Aufgrund des Regens … · Weil es regnete, … · Es regnete, deshalb …", "Anlam çoğunlukla aynı, söz dizimi ve üslup farklı; dönüştürürken özneyi, zamanı ve anlamın yönünü koru."],
    ["Genitiv edatları", "aufgrund, infolge, wegen, trotz, zwecks, mithilfe, anlässlich, während + Genitiv.", "infolge des Unfalls · zwecks Klärung · mithilfe eines Wörterbuchs", "zwecks çoğu zaman artikelsiz: zwecks Anmeldung. Artikelli Genitiv de mümkündür ama ağır üsluptur: zwecks der Anmeldung zum Kurs."],
    ["Eşleşmeler", "Neden: aufgrund/wegen ↔ weil/da ↔ deshalb. Karşıtlık: trotz ↔ obwohl ↔ trotzdem. Amaç: zur/zwecks ↔ um … zu/damit ↔ dafür. Yöntem: durch/mithilfe ↔ indem ↔ dadurch. Koşul: bei/im Falle ↔ wenn/falls; sonst ise ters koşuldur (aksi halde): Wenn du dich nicht anmeldest, kannst du nicht teilnehmen → Melde dich an, sonst kannst du nicht teilnehmen.", "Mithilfe einer App lernt sie Wörter. ↔ Sie lernt Wörter, indem sie eine App benutzt.", "infolge: sonuç doğuran olay (Unfall, Sturm)."]
  ],
  tables: [["İlişki ve biçim", ["İlişki", "Edat", "Bağlaç", "Zarf"], [["neden", "aufgrund / wegen", "weil / da", "deshalb / daher"], ["karşıtlık", "trotz", "obwohl", "trotzdem / dennoch"], ["amaç", "zur / zwecks", "um … zu / damit", "dafür / dazu"], ["yöntem", "durch / mithilfe", "indem", "dadurch"], ["koşul", "bei / im Falle", "wenn / falls", "sonst (olumsuz)"], ["zaman", "nach / vor / während", "nachdem / bevor / während", "danach / davor / währenddessen"]]]],
  ex: [
    ["Aufgrund des Streiks fielen viele Flüge aus.", "Grev nedeniyle birçok uçuş iptal edildi.", "aufgrund + Gen."],
    ["Infolge des Sturms war die Straße gesperrt.", "Fırtına sonucunda yol kapalıydı.", "infolge."],
    ["Trotz der hohen Kosten wurde das Projekt fortgesetzt.", "Yüksek maliyetlere rağmen proje sürdürüldü.", "trotz."],
    ["Zwecks Anmeldung bringen Sie bitte Ihren Ausweis mit.", "Kayıt için lütfen kimliğinizi getirin.", "zwecks (artikelsiz)."],
    ["Mithilfe eines Wörterbuchs hat er den Text übersetzt.", "Bir sözlük yardımıyla metni çevirdi.", "mithilfe + Gen."],
    ["Im Falle einer Verspätung informieren wir Sie.", "Gecikme durumunda sizi bilgilendiririz.", "im Falle + Gen."],
    ["Weil es stark regnete, wurde das Fest verschoben.", "Çok yağmur yağdığı için şenlik ertelendi.", "Bağlaç."],
    ["Es regnete stark, deshalb wurde das Fest verschoben.", "Çok yağmur yağdı, bu yüzden şenlik ertelendi.", "Zarf."],
    ["Anlässlich seines Geburtstags gab es eine Feier.", "Doğum günü vesilesiyle bir kutlama vardı.", "anlässlich."],
    ["Während des Essens klingelte das Telefon.", "Yemek sırasında telefon çaldı.", "während + Gen."]
  ],
  cmp: [
    ["edat / bağlaç / zarf (karşıtlık)", [["Trotz der Kälte gingen wir raus.", "Soğuğa rağmen dışarı çıktık."], ["Obwohl es kalt war, gingen wir raus.", "Soğuk olmasına rağmen dışarı çıktık."], ["Es war kalt, trotzdem gingen wir raus.", "Soğuktu, yine de dışarı çıktık."]], "Üç biçim, bir anlam."],
    ["mithilfe / indem", [["Mithilfe einer App lernt sie.", "Bir uygulama yardımıyla öğreniyor."], ["Sie lernt, indem sie eine App benutzt.", "Bir uygulama kullanarak öğreniyor."]], "Yöntem."]
  ],
  err: [
    ["Aufgrund dem Regen …", "Aufgrund des Regens …", "Genitiv."],
    ["Trotz es regnete, …", "Obwohl es regnete, …", "trotz edat, cümle alamaz."],
    ["Zwecks der Anmeldung zu …", "Zwecks Anmeldung …", "Gramer hatası değil: zwecks Genitiv alır, artikelli kullanım da mümkündür (zwecks der Anmeldung zum Kurs) ama ağır durur. Kısa idari dil: Zwecks Anmeldung …; daha nötr: Zur Anmeldung …", "style"],
    ["Mithilfe von einem Wörterbuch er übersetzte.", "Mithilfe eines Wörterbuchs übersetzte er.", "Hata fiilin yerinde: V2. mithilfe + Genitiv da mithilfe von + Dativ da doğrudur."]
  ],
  mem: [["rule", "Her ilişki için üçlü: edat (isim) · bağlaç (fiil sonda) · zarf (V2)."], ["image", "Aynı anlamın üç kıyafeti: edat (resmî), bağlaç (nötr), zarf (iki ana cümle)."]],
  q: [
    gap("___ des Sturms fielen alle Züge aus. (sonuç olarak)", "edat", ["Infolge", "Aufgrund", "Wegen"], "infolge + Gen."),
    gap("Trotz ___ Regens gingen wir spazieren.", "Genitiv", ["des"], "trotz des Regens."),
    gap("___ eines Wörterbuchs hat sie den Brief verstanden. (yardımıyla)", "edat", ["Mithilfe", "Mit Hilfe"], "mithilfe."),
    gap("Im ___ eines Feuers nicht den Aufzug benutzen!", "isim", ["Falle", "Fall"], "im Falle + Gen."),
    gap("Es war kalt, ___ gingen wir schwimmen.", "zarf", ["trotzdem", "dennoch"], "trotzdem + V2."),
    mc("„Weil der Zug Verspätung hatte, …“ edat karşılığı:", ["Wegen der Verspätung des Zuges …", "Trotz der Verspätung des Zuges …", "Zwecks Verspätung des Zuges …"], 0, "weil → wegen."),
    mc("„Sie lernt, indem sie eine App benutzt.“ edat karşılığı:", ["Mithilfe einer App lernt sie.", "Aufgrund einer App lernt sie.", "Trotz einer App lernt sie."], 0, "indem → mithilfe/durch."),
    ord("Sıraya koy: Kayıt için lütfen kimliğinizi getirin.", ["Zwecks", "Anmeldung", "bringen", "Sie", "bitte", "Ihren", "Ausweis", "mit"], ["Zwecks Anmeldung bringen Sie bitte Ihren Ausweis mit."], "zwecks + V2."),
    tr("Edat öbeğine çevir.", "Obwohl die Kosten hoch waren, wurde das Projekt fortgesetzt.", ["Trotz der hohen Kosten wurde das Projekt fortgesetzt."], "trotz der hohen Kosten."),
    tr("Bağlaçla yan cümleye çevir.", "Aufgrund der Krankheit konnte sie nicht kommen.", ["Weil sie krank war, konnte sie nicht kommen.", "Da sie krank war, konnte sie nicht kommen."], "weil/da."),
    fix("Aufgrund dem schlechten Wetter wurde das Spiel abgesagt.", ["Aufgrund des schlechten Wetters wurde das Spiel abgesagt."], "Genitiv."),
    fix("Trotz er müde war, arbeitete er weiter.", ["Obwohl er müde war, arbeitete er weiter."], "obwohl."),
    tl("Gecikme durumunda sizi bilgilendiririz.", ["Im Falle einer Verspätung informieren wir Sie.", "Bei einer Verspätung informieren wir Sie.", "Bei Verspätung informieren wir Sie."], "im Falle / bei.")
  ],
  prod: [
    ["writing", "Bir metni iki üslupta yaz: önce günlük (bağlaçlar), sonra resmî (edatlar).", "Günlük: Weil es stark geschneit hat, kamen viele zu spät. Obwohl die Straßen frei waren, gab es Staus. Resmî: Aufgrund starken Schneefalls kam es zu Verspätungen. Trotz geräumter Straßen bildeten sich Staus.", "Günlük: Çok kar yağdığı için birçok kişi geç kaldı. Yollar açık olmasına rağmen trafik vardı. Resmî: Yoğun kar yağışı nedeniyle gecikmeler yaşandı. Yollar temizlenmiş olmasına rağmen trafik oluştu.", ["İki üslup", "Doğru dönüşüm", "Genitiv"]],
    ["speaking", "Bir duyuruyu arkadaşına açıkla: „Wegen Bauarbeiten ist die Linie 3 gesperrt.“", "Die Linie 3 fährt nicht, weil gebaut wird. Deshalb musst du mit dem Bus fahren. Wenn du Fragen hast, kannst du am Schalter fragen.", "3 numaralı hat çalışmıyor, çünkü inşaat var. Bu yüzden otobüsle gitmen gerekiyor. Sorun olursa gişeye sorabilirsin.", ["weil / deshalb / wenn", "Dönüşüm", "Açıklık"]]
  ],
  rev: [["recall", "Grev nedeniyle birçok uçuş iptal edildi.", "Aufgrund des Streiks fielen viele Flüge aus."], ["recognition", "Bir sözlük yardımıyla metni çevirdi.", "Mithilfe eines Wörterbuchs hat er den Text übersetzt."], ["production", "Gecikme durumunda sizi bilgilendiririz.", "Im Falle einer Verspätung informieren wir Sie."], ["contrast", "Soğuğa rağmen / soğuk olmasına rağmen", "Trotz der Kälte … / Obwohl es kalt war, …"]]
});

L({ id: "B2-26", cv: 4, related: ["B1-23", "B1-22", "B2-01"], src: "Temporalsätze",
  sub: ["solange: süre boyunca", "sobald / sowie: … olur olmaz", "ehe = bevor", "seit / seitdem: başlangıçtan beri", "bis: … -e kadar", "zaman uyumu (eşzaman, öncelik, sonralık)"],
  goals: ["Zaman bağlaçlarını eşzaman, öncelik ve sonralık ilişkisine göre seçer.", "solange, sobald, seit(dem), bis, ehe bağlaçlarını doğru anlamda kullanır.", "Yan cümle ile ana cümle arasında zaman uyumunu (Plusquamperfekt, Perfekt) korur."],
  rules: [
    ["Eşzaman", "während (çakışma), solange (… sürdüğü müddetçe), wenn/als.", "Solange ich arbeite, bleibt das Handy aus.", "solange: ana cümledeki durum, yan cümledeki durum sürdüğü müddetçe geçerlidir (süre sınırı / koşul). während'da ise iki olayın süreleri eşit olmak zorunda değil, yalnız çakışırlar: Während ich frühstückte, klingelte das Telefon."],
    ["Öncelik / sonralık", "nachdem, sobald (hemen ardından); bevor/ehe (önce); bis (… -e kadar).", "Sobald ich zu Hause bin, rufe ich dich an. · Warte, bis ich komme.", "nachdem geçmişte: standart dilde yan cümle bir zaman öncede (Plusquam. / Perfekt). sobald'da bu zorunlu değildir: hem Sobald der Film angefangen hatte, schlief er ein hem Sobald der Film begann, schlief er ein doğrudur."],
    ["seit / seitdem", "Geçmişte başlayıp süren durum: bugün de sürüyorsa Almanca çoğu zaman şimdiki zaman, Türkçe '-den beri … -yor'. Başlangıç bir olaysa yan cümlede Perfekt olabilir: Seit ich angekommen bin, arbeite ich hier. Geçmişteki bir bakış noktasında Präteritum/Plusquamperfekt: Seit er umgezogen war, ging es ihm besser.", "Seit ich in Berlin wohne, fahre ich Fahrrad.", "seit + Dativ (edat) ↔ seit(dem) + yan cümle."]
  ],
  tables: [["Zaman bağlaçları", ["Bağlaç", "İlişki", "Örnek"], [["während", "eşzaman", "Während ich koche, …"], ["solange", "… sürdüğü müddetçe", "Solange es regnet, …"], ["sobald", "hemen ardından", "Sobald er kommt, …"], ["nachdem", "sonra", "Nachdem wir gegessen hatten, …"], ["bevor / ehe", "önce", "Bevor du gehst, …"], ["bis", "-e kadar", "…, bis der Bus kommt."], ["seit(dem)", "-den beri", "Seitdem sie hier wohnt, …"]]]],
  ex: [
    ["Solange ich arbeite, bleibt das Handy aus.", "Çalıştığım sürece telefon kapalı kalır.", "solange."],
    ["Sobald ich zu Hause bin, rufe ich dich an.", "Eve varır varmaz seni ararım.", "sobald."],
    ["Ehe wir losfahren, tanken wir.", "Yola çıkmadan önce benzin alıyoruz.", "ehe = bevor."],
    ["Seit ich in Berlin wohne, fahre ich Fahrrad.", "Berlin'de oturduğumdan beri bisiklete biniyorum.", "seit + şimdiki zaman."],
    ["Wir warten, bis der Regen aufhört.", "Yağmur dinene kadar bekliyoruz.", "bis."],
    ["Nachdem er das Studium beendet hatte, zog er nach München.", "Eğitimini bitirdikten sonra Münih'e taşındı.", "Plusquamperfekt."],
    ["Sobald der Film angefangen hatte, schlief er ein.", "Film başlar başlamaz uyuyakaldı.", "sobald + geçmiş."],
    ["Während die Kinder spielten, las ich ein Buch.", "Çocuklar oynarken ben kitap okudum.", "während."],
    ["Solange du Fieber hast, solltest du im Bett bleiben.", "Ateşin olduğu sürece yatakta kalmalısın.", "solange."],
    ["Seitdem sie Sport macht, fühlt sie sich besser.", "Spor yaptığından beri kendini daha iyi hissediyor.", "seitdem."]
  ],
  cmp: [
    ["während / solange", [["Während ich koche, höre ich Musik.", "Yemek yaparken müzik dinliyorum."], ["Solange ich koche, darf niemand in die Küche.", "Yemek yaptığım sürece kimse mutfağa giremez."]], "solange süreyi ve sınırı vurgular."],
    ["seit / bis", [["Seit Montag bin ich krank.", "Pazartesiden beri hastayım."], ["Bis Montag bin ich krank.", "Pazartesiye kadar hastayım."]], "Başlangıç ↔ bitiş."]
  ],
  err: [
    ["Seit ich in Berlin gewohnt habe, fahre ich Rad. (hâlâ oturuyor)", "Seit ich in Berlin wohne, fahre ich Rad.", "Süren durum: şimdiki zaman."],
    ["Sobald ich bin zu Hause, rufe ich an.", "Sobald ich zu Hause bin, rufe ich an.", "Fiil sonda."],
    ["Nachdem er aß, ging er.", "Nachdem er gegessen hatte, ging er.", "Standart dilde açık öncelik: Plusquamperfekt (Nachdem er gegessen hatte, ging er)."],
    ["Ich warte, bis du nicht kommst.", "Ich warte, bis du kommst.", "Türkçedeki 'gelmeyinceye kadar' gibi olumsuzluk eklenmez; bis sınırı zaten verir."]
  ],
  mem: [["rule", "solange = süre · sobald = anında sonra · seit = başlangıç · bis = bitiş."], ["image", "Zaman çizgisi: seit |———| bis; sobald ⚡ hemen ardından."]],
  q: [
    gap("___ ich zu Hause bin, rufe ich dich an. (varır varmaz)", "hemen ardından", ["Sobald", "Sowie"], "sobald."),
    gap("___ du Fieber hast, bleibst du im Bett.", "-dığı sürece", ["Solange"], "solange.", { Während: "Süre ve sınır: solange." }),
    gap("___ ich hier wohne, fühle ich mich wohl. ", "-den beri", ["Seit", "Seitdem"], "seit(dem)."),
    gap("Wir warten, ___ der Bus kommt.", "-e kadar", ["bis"], "bis."),
    gap("Nachdem sie gegessen ___, ging sie spazieren.", "öncelik", ["hatte"], "Plusquamperfekt."),
    mc("„Yola çıkmadan önce benzin alıyoruz.“", ["Ehe wir losfahren, tanken wir.", "Sobald wir losfahren, tanken wir.", "Seit wir losfahren, tanken wir."], 0, "ehe = bevor."),
    mc("„Spor yaptığından beri kendini iyi hissediyor.“", ["Seitdem sie Sport macht, fühlt sie sich besser.", "Seitdem sie Sport gemacht hat, fühlte sie sich besser.", "Bis sie Sport macht, fühlt sie sich besser."], 0, "seitdem + şimdiki zaman."),
    ord("Sıraya koy: Yağmur dinene kadar bekliyoruz.", ["Wir", "warten", "bis", "der", "Regen", "aufhört"], ["Wir warten, bis der Regen aufhört."], "bis + fiil sonda."),
    tr("sobald ile birleştir.", "Der Film beginnt. Dann mache ich das Licht aus.", ["Sobald der Film beginnt, mache ich das Licht aus."], "sobald."),
    tr("seit ile birleştir.", "Er hat ein Auto. Er fährt nicht mehr mit dem Bus.", ["Seit er ein Auto hat, fährt er nicht mehr mit dem Bus.", "Seitdem er ein Auto hat, fährt er nicht mehr mit dem Bus."], "seit + şimdiki zaman."),
    fix("Solange ich arbeite, ich höre keine Musik.", ["Solange ich arbeite, höre ich keine Musik."], "Ana cümle: fiil önde."),
    fix("Nachdem wir ankamen, aßen wir.", ["Nachdem wir angekommen waren, aßen wir."], "Plusquamperfekt."),
    tl("Eve varır varmaz seni ararım.", ["Sobald ich zu Hause bin, rufe ich dich an.", "Sobald ich zu Hause ankomme, rufe ich dich an.", "Sobald ich nach Hause komme, rufe ich dich an.", "Ich rufe dich an, sobald ich zu Hause bin."], "sobald.")
  ],
  prod: [
    ["writing", "Almanya'ya geldiğinden beri hayatını anlat: seit, sobald, solange, bis, nachdem.", "Seit ich in Deutschland lebe, lerne ich jeden Tag Deutsch. Nachdem ich einen Kurs abgeschlossen hatte, fand ich eine Stelle. Solange ich keine eigene Wohnung hatte, wohnte ich bei meinem Cousin. Sobald ich die B2-Prüfung bestanden habe, möchte ich studieren.", "Almanya'da yaşadığımdan beri her gün Almanca öğreniyorum. Bir kursu bitirdikten sonra iş buldum. Kendi dairem olmadığı sürece kuzenimde kaldım. B2 sınavını geçer geçmez üniversiteye gitmek istiyorum.", ["Beş bağlaç", "Zaman uyumu", "Kronoloji"]],
    ["speaking", "Bir günlük planını zaman bağlaçlarıyla anlat.", "Bevor ich zur Arbeit gehe, trinke ich Kaffee. Solange ich im Büro bin, esse ich wenig. Sobald ich nach Hause komme, koche ich. Ich lese, bis ich müde bin.", "İşe gitmeden önce kahve içiyorum. Ofiste olduğum sürece az yiyorum. Eve gelir gelmez yemek yapıyorum. Yorulana kadar okuyorum.", ["Dört bağlaç", "Söz dizimi", "Akıcılık"]]
  ],
  rev: [["recall", "Çalıştığım sürece telefon kapalı kalır.", "Solange ich arbeite, bleibt das Handy aus."], ["recognition", "Eve varır varmaz seni ararım.", "Sobald ich zu Hause bin, rufe ich dich an."], ["production", "Berlin'de oturduğumdan beri bisiklete biniyorum.", "Seit ich in Berlin wohne, fahre ich Fahrrad."], ["contrast", "Pazartesiden beri / pazartesiye kadar", "Seit Montag … / Bis Montag …"]]
});

L({ id: "B2-27", cv: 2, related: ["B1-30", "B2-16", "C1-19"], src: "Wortstellung: Mittelfeld und Nachfeld",
  sub: ["orta alan sırası: zamir önce", "Dativ – Akkusativ (isim) / Akkusativ – Dativ (zamir)", "TeKaMoLo eğilimi", "bilinen önce, yeni sonra", "son alan: yan cümle, karşılaştırma, uzun edat öbeği"],
  goals: ["Orta alanda zamirleri isimlerden önce, bilinen bilgiyi yeni bilgiden önce sıralar.", "Dativ ve Akkusativ nesnelerin isim/zamir durumuna göre sırasını uygular.", "Yan cümleleri ve karşılaştırmaları sağ paranteze değil son alana (Nachfeld) koyar."],
  rules: [
    ["Zamir ve nesneler", "Zamirler önce (Akk. zamir > Dat. zamir), sonra isimler (Dat. isim > Akk. isim).", "Ich gebe dem Kind das Buch. · Ich gebe es dem Kind. · Ich gebe es ihm.", "İsim + zamir: zamir önce: Ich gebe ihm das Buch."],
    ["Zarflar ve bilgi yapısı", "Eğilim: zaman – neden – tarz – yer (TeKaMoLo). Bilinen bilgi önce, yeni ve vurgulu bilgi sağ paranteze yakın.", "Ich fahre morgen wegen der Arbeit mit dem Zug nach Köln.", "nicht genellikle olumsuzladığı öğenin önünde."],
    ["Son alan (Nachfeld)", "Sağ parantezden sonra: yan cümleler; çoğu zaman als/wie karşılaştırmaları; konuşmada bazen edat öbekleri.", "Er hat gestern den Termin bestätigt, von dem ich erzählt habe. · Sie ist schneller gelaufen als ich.", "Uzun öğeyi sona taşımak cümleyi okunur kılar."]
  ],
  tables: [["Cümle alanları", ["Vorfeld", "Sol parantez", "Orta alan", "Sağ parantez", "Son alan"], [["Gestern", "hat", "er mir das Buch", "gegeben", "—"], ["Er", "hat", "gestern den Termin", "bestätigt", "von dem ich erzählt habe"], ["Sie", "ist", "heute schneller", "gelaufen", "als ich"], ["Ich", "gebe", "es ihm", "—", "—"]]]],
  ex: [
    ["Ich gebe dem Kind das Buch.", "Çocuğa kitabı veriyorum.", "Dat. isim + Akk. isim."],
    ["Ich gebe es dem Kind.", "Onu çocuğa veriyorum.", "Zamir önce."],
    ["Ich gebe es ihm.", "Onu ona veriyorum.", "Akk. zamir + Dat. zamir."],
    ["Ich habe ihm gestern das Paket geschickt.", "Ona dün paketi gönderdim.", "Zamir önce, yeni bilgi sona."],
    ["Er hat gestern den Termin bestätigt, von dem ich erzählt habe.", "Dün bahsettiğim randevuyu onayladı.", "İlgi cümlesi son alanda."],
    ["Sie ist heute schneller gelaufen als ich.", "Bugün benden hızlı koştu.", "Karşılaştırma son alanda."],
    ["Wir fahren morgen wegen des Streiks mit dem Auto nach Köln.", "Yarın grev nedeniyle arabayla Köln'e gidiyoruz.", "TeKaMoLo."],
    ["Ich habe mich sehr gefreut über deinen Besuch.", "Ziyaretine çok sevindim.", "Konuşmada edat öbeği son alana kayabilir."],
    ["Kannst du mir das bitte morgen erklären?", "Bunu bana yarın açıklayabilir misin?", "Zamirler önce."],
    ["Er hat das Buch nicht gelesen, das ich ihm empfohlen habe.", "Ona önerdiğim kitabı okumadı.", "İlgi cümlesi sonda."]
  ],
  cmp: [
    ["isim / zamir sırası", [["Ich zeige dem Gast das Zimmer.", "Misafire odayı gösteriyorum."], ["Ich zeige es ihm.", "Onu ona gösteriyorum."]], "İsimde Dat. önce; zamirde Akk. önce."],
    ["orta alan / son alan", [["Er hat den Mann, den ich kenne, gesehen.", "Tanıdığım adamı gördü."], ["Er hat den Mann gesehen, den ich kenne.", "Tanıdığım adamı gördü."]], "Uzun ilgi cümlesi son alanda daha okunur."]
  ],
  err: [
    ["Ich gebe ihm es.", "Ich gebe es ihm.", "Akk. zamir önce."],
    ["Ich gebe das Buch ihm. (vurgusuz cümlede)", "Ich gebe ihm das Buch.", "Nötr sırada zamir isimden önce. ihm özellikle vurgulanıyorsa sona gelebilir: … das Buch IHM, nicht ihr.", "context"],
    ["Ich zeige dem Gast es.", "Ich zeige es dem Gast.", "Zamir isimden önce."],
    ["Er hat, dass er kommt, gesagt. (doğal söyleyiş olarak)", "Er hat gesagt, dass er kommt.", "dass-cümlesi son alanda; orta alanda çok ağır durur.", "style"]
  ],
  mem: [["rule", "Zamir önce, isim sonra · bilinen önce, yeni sonra · uzun cümle en sona."], ["image", "Bavul yerleştirme: küçükler (zamirler) önce, büyük paket (yan cümle) en arkaya."]],
  q: [
    gap("Ich gebe ___ dem Kind. (das Buch → zamir)", "Akk. zamir", ["es"], "es dem Kind."),
    gap("Kannst du ___ das erklären? (bana)", "Dat. zamir", ["mir"], "mir das."),
    gap("Sie ist schneller gelaufen ___ ich.", "karşılaştırma", ["als"], "als ich (son alan)."),
    gap("Ich zeige es ___. (dem Gast → zamir)", "Dat. zamir", ["ihm"], "es ihm."),
    gap("Er hat den Termin bestätigt, ___ ich erzählt habe.", "edat + ilgi zamiri", ["von dem"], "von dem."),
    mc("Vurgusuz (nötr) sıra hangisi?", ["Ich habe ihm gestern das Paket geschickt.", "Ich habe das Paket ihm gestern geschickt.", "Ich habe gestern das Paket ihm geschickt."], 0, "Zamir önce."),
    mc("Hangisi daha doğal?", ["Er hat gesagt, dass er später kommt.", "Er hat, dass er später kommt, gesagt.", "Er hat dass er später kommt gesagt."], 0, "dass-cümlesi son alanda."),
    ord("Sıraya koy: Onu ona veriyorum.", ["Ich", "gebe", "es", "ihm"], ["Ich gebe es ihm."], "Akk. zamir + Dat. zamir."),
    tr("İki nesneyi de zamire çevir.", "Ich schenke meiner Mutter die Blumen.", ["Ich schenke sie ihr."], "Akk. zamir önce: sie ihr."),
    tr("İlgi cümlesini son alana taşı.", "Ich habe das Buch, das du mir geliehen hast, gelesen.", ["Ich habe das Buch gelesen, das du mir geliehen hast."], "İlgi cümlesi sonda."),
    fix("Ich habe gegeben es ihr.", ["Ich habe es ihr gegeben."], "Partizip sağ parantezde."),
    fix("Ich schenke das Buch ihm.", ["Ich schenke ihm das Buch."], "Nötr sırada zamir isimden önce.", "Nötr (vurgusuz) sıraya koy."),
    tl("Bunu bana yarın açıklayabilir misin?", ["Kannst du mir das morgen erklären?", "Kannst du mir das bitte morgen erklären?", "Kannst du es mir morgen erklären?", "Können Sie mir das morgen erklären?", "Können Sie mir das bitte morgen erklären?"], "Zamirler önce.")
  ],
  prod: [
    ["writing", "Bir hediye alışverişini anlat: nesneleri zamire çevirerek tekrarsız yaz.", "Ich habe meiner Schwester zum Geburtstag ein Buch gekauft. Ich habe es ihr gestern gegeben. Sie hat sich mehr gefreut, als ich gedacht hatte. Das Buch ist von einer Autorin, die sie sehr mag.", "Kız kardeşime doğum günü için bir kitap aldım. Onu ona dün verdim. Düşündüğümden daha çok sevindi. Kitap çok sevdiği bir yazarın.", ["Zamir sırası", "Son alan", "Akıcılık"]],
    ["speaking", "Birine yol tarif et ya da bir şey ödünç ver: zamirlerle.", "Kannst du mir dein Fahrrad leihen? – Ja, ich leihe es dir gern. Ich bringe es dir morgen vorbei, wenn ich Zeit habe.", "Bisikletini bana ödünç verir misin? – Evet, memnuniyetle veririm. Vaktim olursa yarın sana getiririm.", ["es dir / mir dein", "wenn-cümlesi sonda", "Doğallık"]]
  ],
  rev: [["recall", "Onu ona veriyorum.", "Ich gebe es ihm."], ["recognition", "Dün bahsettiğim randevuyu onayladı.", "Er hat gestern den Termin bestätigt, von dem ich erzählt habe."], ["production", "Bugün benden hızlı koştu.", "Sie ist heute schneller gelaufen als ich."], ["contrast", "Misafire odayı / onu ona", "Ich zeige dem Gast das Zimmer. / Ich zeige es ihm."]]
});

L({ id: "B2-28", cv: 3, related: ["B1-26", "B2-20", "B2-25"], src: "Textkonnektoren",
  sub: ["ekleme: außerdem, zudem, darüber hinaus", "karşıtlık: hingegen, dagegen, jedoch, vielmehr", "sonuç: folglich, demnach, somit", "ödünleme: dennoch, trotzdem", "sıralama: zunächst, anschließend, schließlich"],
  goals: ["Metin bağlayıcılarını işlevlerine (ekleme, karşıtlık, sonuç, sıralama) göre seçer.", "Bağlayıcı zarfları Vorfeld'de (V2) ya da orta alanda doğru konumlandırır.", "Noktalamayı (virgül, noktalı virgül, nokta) bağlayıcıya göre kullanır."],
  rules: [
    ["Ekleme ve sıralama", "außerdem, zudem, darüber hinaus, ferner; zunächst, anschließend, schließlich.", "Die Wohnung ist hell. Außerdem ist sie günstig.", "Zarf Vorfeld'de → fiil + özne."],
    ["Karşıtlık", "hingegen/dagegen: iki şeyi karşılaştırır. jedoch: ama. vielmehr: 'aksine, daha doğrusu' (olumsuzdan sonra).", "Er liebt Berge, sie hingegen das Meer. · Das ist kein Fehler, vielmehr ist es eine Chance.", "jedoch ve hingegen orta alanda da durabilir."],
    ["Sonuç ve ödünleme", "folglich, somit, demnach: mantıksal sonuç. dennoch, trotzdem: beklenmeyen sonuç.", "Die Straße war gesperrt; folglich kamen wir zu spät.", "Noktalı virgül iki bağımsız cümleyi bağlar."]
  ],
  tables: [["Metin bağlayıcıları", ["İşlev", "Bağlayıcılar", "Örnek"], [["ekleme", "außerdem, zudem, darüber hinaus", "Zudem ist sie günstig."], ["karşıtlık", "hingegen, dagegen, jedoch", "Er hingegen bleibt."], ["düzeltme", "vielmehr", "…, vielmehr ist es eine Chance."], ["sonuç", "folglich, somit, demnach", "Folglich müssen wir sparen."], ["ödünleme", "dennoch, trotzdem", "Dennoch gebe ich nicht auf."], ["sıralama", "zunächst, anschließend, schließlich", "Zunächst lesen Sie den Text."]]]],
  ex: [
    ["Die Wohnung ist teuer; dennoch möchte ich sie mieten.", "Daire pahalı; yine de kiralamak istiyorum.", "dennoch."],
    ["Die Lage ist gut. Außerdem ist die Wohnung hell.", "Konum iyi. Ayrıca daire aydınlık.", "außerdem."],
    ["Er arbeitet gern im Team, sie hingegen arbeitet lieber allein.", "O ekip çalışmasını sever, kadın ise yalnız çalışmayı tercih eder.", "hingegen orta alanda."],
    ["Das ist kein Problem, vielmehr ist es eine Chance.", "Bu bir sorun değil, aksine bir fırsat.", "vielmehr."],
    ["Die Preise sind gestiegen; folglich kaufen die Leute weniger.", "Fiyatlar arttı; dolayısıyla insanlar daha az alıyor.", "folglich."],
    ["Zunächst lesen Sie den Text, anschließend beantworten Sie die Fragen.", "Önce metni okuyun, ardından soruları cevaplayın.", "Sıralama."],
    ["Darüber hinaus bieten wir kostenlose Kurse an.", "Bunun ötesinde ücretsiz kurslar sunuyoruz.", "darüber hinaus."],
    ["Die Studie zeigt jedoch, dass das nicht stimmt.", "Ancak çalışma bunun doğru olmadığını gösteriyor.", "jedoch orta alanda."],
    ["Er hat alle Prüfungen bestanden. Somit kann er studieren.", "Bütün sınavları geçti. Böylece üniversiteye gidebilir.", "somit."],
    ["Schließlich haben wir uns für das kleinere Auto entschieden.", "Sonunda küçük arabada karar kıldık.", "schließlich."]
  ],
  cmp: [
    ["aber / jedoch / hingegen", [["Er ist reich, aber unglücklich.", "Zengin ama mutsuz."], ["Er ist reich, jedoch unglücklich.", "Zengin, ancak mutsuz."], ["Er ist reich, sein Bruder hingegen arm.", "O zengin, kardeşi ise fakir."]], "hingegen iki kişiyi/şeyi karşılaştırır."],
    ["sondern / vielmehr", [["Das ist nicht billig, sondern teuer.", "Bu ucuz değil, pahalı."], ["Das ist nicht billig, vielmehr ist es sehr teuer.", "Bu ucuz değil, daha doğrusu çok pahalı."]], "vielmehr zarf: V2."]
  ],
  err: [
    ["Außerdem die Wohnung ist hell.", "Außerdem ist die Wohnung hell.", "Zarf + V2."],
    ["Die Preise sind gestiegen, folglich die Leute kaufen weniger.", "Die Preise sind gestiegen, folglich kaufen die Leute weniger.", "folglich + V2."],
    ["Das ist kein Problem, vielmehr es ist eine Chance.", "Das ist kein Problem, vielmehr ist es eine Chance.", "vielmehr + V2."],
    ["Zunächst Sie lesen den Text.", "Zunächst lesen Sie den Text.", "V2."]
  ],
  mem: [["rule", "Bağlayıcı zarf Vorfeld'deyse fiil hemen arkasından gelir."], ["image", "Metin köprüleri: außerdem (+), hingegen (↔), folglich (→), dennoch (↯)."]],
  q: [
    gap("Die Wohnung ist hell. ___ ist sie günstig. (ayrıca)", "ekleme", ["Außerdem", "Zudem", "Darüber hinaus", "Ferner"], "außerdem + V2."),
    gap("Er mag Kaffee, sie ___ trinkt lieber Tee.", "karşılaştırma", ["hingegen", "dagegen", "jedoch"], "hingegen."),
    gap("Das ist kein Nachteil, ___ ist es ein Vorteil.", "düzeltme", ["vielmehr"], "vielmehr.", { sondern: "sondern bağlaçtır; V2'li zarf: vielmehr." }),
    gap("Die Straße war gesperrt; ___ kamen wir zu spät.", "sonuç", ["folglich", "deshalb", "daher", "somit", "deswegen", "darum", "demnach", "also"], "folglich."),
    gap("___ lesen Sie den Text, dann beantworten Sie die Fragen.", "sıralama", ["Zunächst", "Zuerst"], "zunächst."),
    mc("Doğru olan hangisi?", ["Die Lage ist gut; dennoch ist die Miete niedrig.", "Die Lage ist gut; dennoch die Miete ist niedrig.", "Die Lage ist gut; dennoch die Miete niedrig ist."], 0, "dennoch + V2."),
    mc("„O dağları sever, kadın ise denizi.“", ["Er liebt die Berge, sie hingegen das Meer.", "Er liebt die Berge, folglich sie das Meer.", "Er liebt die Berge, außerdem sie das Meer."], 0, "hingegen: karşılaştırma."),
    ord("Sıraya koy: Bunun ötesinde ücretsiz kurslar sunuyoruz.", ["Darüber", "hinaus", "bieten", "wir", "kostenlose", "Kurse", "an"], ["Darüber hinaus bieten wir kostenlose Kurse an."], "darüber hinaus + V2."),
    tr("folglich ile yeniden yaz.", "Weil die Preise gestiegen sind, kaufen die Leute weniger.", ["Die Preise sind gestiegen, folglich kaufen die Leute weniger.", "Die Preise sind gestiegen; folglich kaufen die Leute weniger."], "folglich + V2."),
    tr("vielmehr ile yeniden yaz.", "Das ist kein Problem, sondern eine Chance.", ["Das ist kein Problem, vielmehr ist es eine Chance.", "Das ist kein Problem; vielmehr ist es eine Chance."], "vielmehr ist es."),
    fix("Außerdem wir haben einen Garten.", ["Außerdem haben wir einen Garten."], "V2."),
    fix("Er ist müde, dennoch er arbeitet weiter.", ["Er ist müde, dennoch arbeitet er weiter."], "V2."),
    tl("Önce metni okuyun, ardından soruları cevaplayın.", ["Zunächst lesen Sie den Text, anschließend beantworten Sie die Fragen.", "Zuerst lesen Sie den Text, anschließend beantworten Sie die Fragen.", "Zunächst lesen Sie den Text, danach beantworten Sie die Fragen.", "Lesen Sie zuerst den Text und beantworten Sie dann die Fragen.", "Lesen Sie zunächst den Text, beantworten Sie anschließend die Fragen."], "zunächst … anschließend.")
  ],
  prod: [
    ["writing", "Uzaktan çalışmanın artı ve eksilerini tartışan bir paragraf: en az beş bağlayıcı.", "Homeoffice hat viele Vorteile. Zunächst spart man Zeit, weil man nicht pendeln muss. Außerdem kann man flexibler arbeiten. Viele fühlen sich jedoch einsam. Der Kontakt zu Kollegen fehlt; folglich leidet manchmal die Teamarbeit. Dennoch möchten die meisten nicht mehr jeden Tag ins Büro.", "Evden çalışmanın birçok avantajı var. Öncelikle yol gitmek gerekmediği için zamandan tasarruf edilir. Ayrıca daha esnek çalışılabilir. Ancak birçok kişi kendini yalnız hissediyor. Meslektaşlarla temas eksik; dolayısıyla ekip çalışması bazen zarar görüyor. Yine de çoğu kişi artık her gün ofise gitmek istemiyor.", ["Beş bağlayıcı", "V2 sırası", "Mantıklı akış"]],
    ["speaking", "İki şehri karşılaştır: hingegen, außerdem, folglich.", "Berlin ist groß und laut. München hingegen ist ruhiger. Außerdem ist München sehr sauber. Die Mieten sind dort aber hoch; folglich wohnen viele außerhalb.", "Berlin büyük ve gürültülü. Münih ise daha sakin. Ayrıca Münih çok temiz. Ama oradaki kiralar yüksek; dolayısıyla birçok kişi şehir dışında oturuyor.", ["hingegen", "außerdem / folglich", "Karşılaştırma"]]
  ],
  rev: [["recall", "Daire pahalı; yine de kiralamak istiyorum.", "Die Wohnung ist teuer; dennoch möchte ich sie mieten."], ["recognition", "Bu bir sorun değil, aksine bir fırsat.", "Das ist kein Problem, vielmehr ist es eine Chance."], ["production", "Önce metni okuyun, ardından soruları cevaplayın.", "Zunächst lesen Sie den Text, anschließend beantworten Sie die Fragen."], ["contrast", "ama / ise (karşılaştırma)", "Er ist reich, aber unglücklich. / Er ist reich, sein Bruder hingegen arm."]]
});

L({ id: "B2-29", cv: 4, related: ["B1-32", "B2-12", "A1-17"], src: "Wortbildung: Komposition und Derivation",
  sub: ["birleşik isim: son öğe artikeli belirler", "bağlantı sesleri (-s-, -n-, -en-, -er-)", "üç ve daha fazla öğeli birleşikler", "türetme ekleri: -ung, -heit, -keit, -schaft, -nis", "sıfat ekleri: -bar, -los, -voll, -haft, -ig"],
  goals: ["Birleşik isimleri öğelerine ayırır ve artikelini son öğeden belirler.", "Yaygın bağlantı seslerini (Arbeitszeit, Sonnenbrille) tanır.", "Türetme eklerinin anlamını ve artikelini (die Freundschaft, das Ergebnis) bilir."],
  rules: [
    ["Birleşik isim", "Son öğe (Grundwort) anlam türünü ve artikeli belirler; önceki öğeler niteler.", "die Arbeit + die Zeit + die Regelung → die Arbeitszeitregelung", "der Hausschlüssel: bir anahtar türü; das Schlüsselhaus olsaydı bir ev türü olurdu."],
    ["Bağlantı sesleri", "Öğeler arasında -s-, -n-, -en-, -er-, -e- gelebilir; kısmen yapım ekine (aşağıdaki not), kısmen sözlüksel geleneğe bağlıdır; emin değilsen sözlüğe bak.", "Arbeit-s-platz · Sonne-n-brille · Kind-er-garten · Hund-e-hütte", "-ung, -heit, -keit, -ion, -tät'ten sonra -s- çok yaygındır: Wohnungsmarkt, Gesundheitsamt, Qualitätskontrolle. Son öğe birleşiğin cinsini belirler."],
    ["Türetme", "İsim ekleri: -ung, -heit, -keit, -schaft (die); -nis (das Ergebnis / die Erlaubnis), -tum (çoğunlukla das: das Eigentum, das Wachstum; bazıları der: der Reichtum, der Irrtum), -er (kişi ya da araç bildirince der: der Lehrer, der Wecker). Artikeli sözlükten doğrula. Sıfat ekleri: -bar (yapılabilir), -los (-sız), -voll (dolu), -haft, -ig, -lich.", "die Freundschaft · das Ergebnis · der Reichtum · arbeitslos · wertvoll", "un- olumsuzluk: unmöglich, unbekannt."]
  ],
  tables: [["Ekler ve artikeller", ["Ek", "Artikel / tür", "Örnek"], [["-ung", "die", "die Wohnung"], ["-heit / -keit", "die", "die Freiheit, die Möglichkeit"], ["-schaft", "die", "die Mannschaft"], ["-nis", "das (çoğu)", "das Ergebnis"], ["-tum", "das (çoğu)", "das Eigentum"], ["-bar", "sıfat: yapılabilir", "lesbar"], ["-los", "sıfat: -sız", "arbeitslos"], ["-voll", "sıfat: dolu", "wertvoll"]]]],
  ex: [
    ["Die Arbeitszeitregelung wurde geändert.", "Çalışma süresi düzenlemesi değiştirildi.", "Üç öğe, -s-."],
    ["Wo ist der Haustürschlüssel?", "Ev kapısının anahtarı nerede?", "der (Schlüssel)."],
    ["Ich brauche eine neue Sonnenbrille.", "Yeni bir güneş gözlüğüne ihtiyacım var.", "-n-."],
    ["Mein Sohn geht in den Kindergarten.", "Oğlum anaokuluna gidiyor.", "-er-."],
    ["Die Wohnungssuche in Berlin ist schwer.", "Berlin'de ev aramak zor.", "-ung + -s-."],
    ["Unsere Freundschaft ist mir wichtig.", "Arkadaşlığımız benim için önemli.", "-schaft: die."],
    ["Das Ergebnis der Prüfung kommt morgen.", "Sınav sonucu yarın geliyor.", "-nis: das."],
    ["Seit zwei Monaten ist er arbeitslos.", "İki aydır işsiz.", "-los."],
    ["Das ist ein wertvoller Tipp.", "Bu değerli bir ipucu.", "-voll."],
    ["Das Gesundheitsamt hat die Schule kontrolliert.", "Sağlık dairesi okulu denetledi.", "-heit + -s-."]
  ],
  cmp: [
    ["son öğe belirler", [["der Hausschlüssel", "ev anahtarı"], ["das Schlüsselbrett", "anahtar panosu"]], "Ne olduğunu son öğe söyler: Schlüssel (anahtar) / Brett (pano)."],
    ["-los / -voll", [["Das Gespräch war sinnlos.", "Konuşma anlamsızdı."], ["Das Gespräch war sinnvoll.", "Konuşma anlamlıydı."]], "-los: yok; -voll: dolu."]
  ],
  err: [
    ["das Arbeitszeit", "die Arbeitszeit", "Son öğe: die Zeit."],
    ["der Wohnungmarkt", "der Wohnungsmarkt", "-ung'dan sonra -s-."],
    ["die Ergebnis", "das Ergebnis", "-nis: das."],
    ["die Kindgarten", "der Kindergarten", "-er- ve der Garten."]
  ],
  mem: [["rule", "Artikel = son öğenin artikeli; -ung/-heit/-keit/-schaft = die."], ["image", "Birleşik isim bir tren: lokomotif (artikel) en sondaki vagon."]],
  q: [
    gap("___ Haustürschlüssel liegt auf dem Tisch.", "artikel", ["Der"], "der Schlüssel."),
    gap("Die Wohnung___suche ist schwer. (bağlantı sesi)", "ses", ["s"], "Wohnungssuche."),
    gap("Das Gespräch war sinn___. (anlamsız)", "ek", ["los"], "sinnlos."),
    gap("___ Ergebnis ist gut.", "artikel", ["Das"], "das Ergebnis."),
    gap("Unsere Freund___ hält schon lange. (arkadaşlık)", "ek", ["schaft"], "Freundschaft."),
    mc("„Arbeitszeitregelung“ hangi artikeli alır?", ["die", "der", "das"], 0, "die Regelung."),
    mc("„wertvoll“ ne demektir?", ["değerli", "değersiz", "değerlendirilebilir"], 0, "-voll: dolu."),
    ord("Sıraya koy: Yeni bir güneş gözlüğüne ihtiyacım var.", ["Ich", "brauche", "eine", "neue", "Sonnenbrille"], ["Ich brauche eine neue Sonnenbrille."], "die Brille."),
    tr("Birleşik isme çevir.", "die Suche nach einer Wohnung", ["die Wohnungssuche"], "Wohnung + s + Suche."),
    tr("Sıfat ekiyle yeniden yaz.", "Er hat keine Arbeit.", ["Er ist arbeitslos."], "-los."),
    fix("Der Wohnungmarkt ist schwierig.", ["Der Wohnungsmarkt ist schwierig."], "-s-."),
    fix("Die Ergebnis ist da.", ["Das Ergebnis ist da."], "das."),
    tl("Sağlık sigortası tedaviyi ödüyor.", ["Die Krankenversicherung zahlt die Behandlung.", "Die Krankenversicherung bezahlt die Behandlung.", "Die Krankenversicherung übernimmt die Behandlung.", "Die Krankenkasse zahlt die Behandlung.", "Die Krankenkasse bezahlt die Behandlung.", "Die Krankenkasse übernimmt die Behandlung."], "Almanya'da yerleşik terim: Kranken + Versicherung.")
  ],
  prod: [
    ["writing", "İş yerini tanıt: en az beş birleşik isim ve üç türemiş sözcük.", "Ich arbeite in einer Softwarefirma. Mein Arbeitsplatz ist im dritten Stock. Die Arbeitszeiten sind flexibel, und die Zusammenarbeit im Team ist sehr angenehm. Die Firma bietet auch eine kostenlose Mitgliedschaft im Fitnessstudio an. Die Weiterbildungsmöglichkeiten sind wertvoll.", "Bir yazılım firmasında çalışıyorum. Çalışma yerim üçüncü katta. Çalışma saatleri esnek ve ekipteki işbirliği çok hoş. Firma spor salonunda ücretsiz üyelik de sunuyor. Eğitim olanakları değerli.", ["Beş birleşik isim", "Doğru artikel", "Türetme ekleri"]],
    ["speaking", "Mutfaktaki eşyaları birleşik isimlerle say.", "In meiner Küche gibt es eine Kaffeemaschine, einen Kühlschrank und eine Spülmaschine. Im Küchenschrank stehen Weingläser und Suppenteller.", "Mutfağımda bir kahve makinesi, bir buzdolabı ve bir bulaşık makinesi var. Mutfak dolabında şarap kadehleri ve çorba tabakları duruyor.", ["Birleşik isimler", "Artikel", "Akıcılık"]]
  ],
  rev: [["recall", "Çalışma süresi düzenlemesi değiştirildi.", "Die Arbeitszeitregelung wurde geändert."], ["recognition", "Berlin'de ev aramak zor.", "Die Wohnungssuche in Berlin ist schwer."], ["production", "İki aydır işsiz.", "Seit zwei Monaten ist er arbeitslos."], ["contrast", "anlamsız / anlamlı", "sinnlos / sinnvoll"]]
});
