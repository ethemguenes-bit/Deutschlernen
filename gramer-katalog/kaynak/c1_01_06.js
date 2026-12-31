// C1-01 … C1-06 (C1-04 pilot dersi ayrı JSON'da)
L({ id: "C1-01", cv: 4, related: ["B2-12", "B2-13", "C1-13"], src: "Nominalstil",
  sub: ["Nominalstil: isimleşme + edat", "Verbalstil: fiil + yan cümle", "iki yönlü dönüşüm", "bilgi yoğunluğu ve resmîlik", "isimleşmede Genitiv ve edat seçimi"],
  goals: ["Fiil ağırlıklı bir cümleyi isim ağırlıklı (resmî) biçime ve tersine dönüştürür.", "İsimleşmede fiilin öznesini/nesnesini Genitiv ya da von/durch ile doğru bağlar.", "Metin türüne göre hangi üslubun uygun olduğuna karar verir."],
  rules: [
    ["Nominalstil", "Yan cümlenin fiili çoğu zaman isme dönüşür, bağlaç yerine edat gelir. Bilgi yoğunlaşır, metin resmîleşir. Her dönüşümde birebir karşılık yoktur; anlam, zaman ve yapan korunmalıdır: Nach Abschluss der Arbeiten → nachdem die Arbeiten abgeschlossen sind / waren (bağlama göre). Resmî bir metin de kısa ve fiilli cümlelerle yazılabilir.", "wenn der Antrag abgelehnt wird → bei Ablehnung des Antrags", "Yasa, yönetmelik, rapor ve bilim dilinde yaygın."],
    ["Verbalstil", "İsim tekrar fiile, edat bağlaca döner. Metin daha akıcı ve anlaşılır olur.", "nach Abschluss der Arbeiten → nachdem die Arbeiten abgeschlossen sind", "Konuşma, e-posta, açıklama metinlerinde tercih edilir."],
    ["Özne ve nesne", "Fiilin Akkusativ nesnesi çoğu zaman Genitiv olur; faili von/durch ile verilir. Dativ nesne genellikle edatla kalır: Er hilft den Kindern → die Hilfe für die Kinder.", "Die Stadt baut die Brücke. → der Bau der Brücke durch die Stadt", "Özne-geçişsiz fiilde özne Genitiv olur: die Ankunft des Zuges."]
  ],
  tables: [["Edat ↔ bağlaç eşleşmeleri", ["Edat (Nominalstil)", "Bağlaç (Verbalstil)", "İlişki"], [["bei", "wenn / als", "koşul, zaman"], ["nach", "nachdem", "öncelik"], ["vor", "bevor", "sonralık"], ["während", "während", "eşzaman"], ["wegen / aufgrund", "weil / da", "neden"], ["trotz", "obwohl", "karşıtlık"], ["zur / zwecks", "um … zu / damit", "amaç"], ["durch", "indem", "yöntem"], ["ohne", "ohne dass / ohne … zu", "eksik eşlik"]]]],
  ex: [
    ["Bei Ablehnung des Antrags informieren wir Sie schriftlich.", "Başvurunuz reddedilirse sizi yazılı olarak bilgilendiririz.", "bei + isimleşme = wenn-cümlesi."],
    ["Wenn der Antrag abgelehnt wird, informieren wir Sie schriftlich.", "Başvuru reddedilirse sizi yazılı olarak bilgilendiririz.", "Verbalstil karşılığı."],
    ["Nach Abschluss der Bauarbeiten wird die Straße geöffnet.", "İnşaat çalışmaları bittikten sonra yol açılacak.", "nach + Genitiv zinciri."],
    ["Vor Beginn der Prüfung müssen alle Handys ausgeschaltet werden.", "Sınav başlamadan önce bütün telefonlar kapatılmalı.", "vor = bevor."],
    ["Wegen der Erhöhung der Preise sank die Nachfrage.", "Fiyatların artırılması nedeniyle talep düştü.", "wegen + isimleşme."],
    ["Trotz intensiver Bemühungen wurde keine Lösung gefunden.", "Yoğun çabalara rağmen çözüm bulunamadı.", "trotz + sıfatlı isim."],
    ["Zur Vermeidung von Missverständnissen bitten wir um schriftliche Bestätigung.", "Yanlış anlamaları önlemek için yazılı onay rica ediyoruz.", "zur = um … zu."],
    ["Durch die Einführung neuer Regeln wurde die Sicherheit verbessert.", "Yeni kuralların getirilmesiyle güvenlik iyileştirildi.", "durch = indem."],
    ["Der Bau der Brücke durch die Stadt dauerte drei Jahre.", "Köprünün belediye tarafından inşası üç yıl sürdü.", "Nesne Genitiv, fail durch."],
    ["Die Ankunft des Zuges verzögert sich.", "Trenin varışı gecikiyor.", "Geçişsiz fiilde özne Genitiv."]
  ],
  cmp: [
    ["Nominal / verbal (koşul)", [["Bei Nichtzahlung erfolgt eine Mahnung.", "Ödeme yapılmazsa ihtar gönderilir."], ["Wenn Sie nicht zahlen, bekommen Sie eine Mahnung.", "Ödemezseniz ihtar alırsınız."]], "Aynı içerik; birincisi resmî ve kişisiz, ikincisi doğrudan."],
    ["Nominal / verbal (yöntem)", [["Durch regelmäßiges Üben verbessert man die Aussprache.", "Düzenli alıştırmayla telaffuz gelişir."], ["Man verbessert die Aussprache, indem man regelmäßig übt.", "Düzenli alıştırma yaparak telaffuz geliştirilir."]], "durch ↔ indem."]
  ],
  err: [
    ["Bei Ablehnung von dem Antrag …", "Bei Ablehnung des Antrags …", "Resmî üslupta Genitiv beklenir.", "style"],
    ["Nach Abschluss der Arbeiten sind beendet, …", "Nach Abschluss der Arbeiten …", "İsimleşmeden sonra ayrıca fiil gelmez."],
    ["Wegen die Preise steigen, …", "Weil die Preise steigen, … / Wegen steigender Preise …", "wegen edat; yan cümle alamaz."],
    ["Die Ankunft vom Zug von dem Bahnhof …", "Die Ankunft des Zuges am Bahnhof …", "Genitiv ve doğru yer edatı."]
  ],
  mem: [["rule", "Fiil → isim, bağlaç → edat, özne/nesne → Genitiv."], ["tip", "Bir cümlede iki üç isimleşmeden fazlası okunurluğu düşürür; gerekirse bir yan cümleye geri aç."]],
  q: [
    mc("„Wenn der Vertrag gekündigt wird, …“ Nominalstil karşılığı:", ["Bei Kündigung des Vertrags …", "Trotz Kündigung des Vertrags …", "Zur Kündigung des Vertrags …"], 0, "wenn → bei."),
    mc("„Nach Prüfung der Unterlagen …“ Verbalstil karşılığı:", ["Nachdem die Unterlagen geprüft worden sind, …", "Bevor die Unterlagen geprüft werden, …", "Obwohl die Unterlagen geprüft werden, …"], 0, "nach → nachdem."),
    mc("Hangi metin türünde Nominalstil en uygundur?", ["Bir yönetmelik maddesi", "Arkadaşa WhatsApp mesajı", "Çocuğa masal"], 0, "Resmî, yoğun metin."),
    gap("___ Beginn der Sitzung bitte die Handys ausschalten. (önce)", "edat", ["Vor"], "vor = bevor."),
    gap("Zur Vermeidung ___ Fehlern bitte genau lesen.", "edat", ["von"], "Artikelsiz çoğulda von."),
    gap("Der Bau ___ Brücke dauerte drei Jahre.", "Genitiv", ["der"], "Nesne Genitiv olur."),
    ord("Sıraya koy: Ödeme yapılmazsa ihtar gönderilir.", ["Bei", "Nichtzahlung", "erfolgt", "eine", "Mahnung"], ["Bei Nichtzahlung erfolgt eine Mahnung."], "bei + isim + V2."),
    tr("Nominalstil'e çevir (wegen ile).", "Weil die Preise erhöht wurden, sank die Nachfrage.", ["Wegen der Erhöhung der Preise sank die Nachfrage.", "Wegen der Preiserhöhung sank die Nachfrage.", "Aufgrund der Erhöhung der Preise sank die Nachfrage.", "Aufgrund der Preiserhöhung sank die Nachfrage."], "weil → wegen + isimleşme."),
    tr("Verbalstil'e çevir (indem ile).", "Durch regelmäßiges Üben verbessert man die Aussprache.", ["Man verbessert die Aussprache, indem man regelmäßig übt."], "durch → indem."),
    tr("Verbalstil'e çevir (obwohl ile).", "Trotz intensiver Bemühungen wurde keine Lösung gefunden.", ["Obwohl man sich intensiv bemüht hat, wurde keine Lösung gefunden.", "Obwohl man sich intensiv bemühte, wurde keine Lösung gefunden.", "Obwohl man sich intensiv bemüht hatte, wurde keine Lösung gefunden."], "trotz → obwohl."),
    fix("Bei Ablehnung von dem Antrag informieren wir Sie.", ["Bei Ablehnung des Antrags informieren wir Sie."], "Genitiv.", "Resmî üsluba çevir (Genitiv ile)."),
    fix("Wegen die Preise steigen, kaufen weniger Leute.", ["Weil die Preise steigen, kaufen weniger Leute."], "wegen edat, yan cümle için weil."),
    tl("Sınav başlamadan önce bütün telefonlar kapatılmalı (vor Beginn ile).", ["Vor Beginn der Prüfung müssen alle Handys ausgeschaltet werden.", "Vor Beginn der Prüfung müssen alle Telefone ausgeschaltet werden.", "Vor Prüfungsbeginn müssen alle Handys ausgeschaltet werden.", "Vor Beginn der Prüfung sind alle Handys auszuschalten."], "vor + Genitiv.")
  ],
  prod: [
    ["writing", "Bir e-postadaki üç cümleyi resmî bir duyuruya çevir (Nominalstil).", "E-Mail: Wenn Sie sich nicht anmelden, können Sie nicht teilnehmen. Nachdem wir die Unterlagen geprüft haben, melden wir uns. — Duyuru: Ohne Anmeldung ist keine Teilnahme möglich. Nach Prüfung der Unterlagen erhalten Sie eine Rückmeldung.", "E-posta: Kayıt olmazsanız katılamazsınız. Belgeleri inceledikten sonra size döneriz. — Duyuru: Kayıt olmadan katılım mümkün değildir. Belgeler incelendikten sonra size geri dönüş yapılır.", ["Edat ↔ bağlaç doğru", "Genitiv", "Anlam korunmuş"]],
    ["speaking", "Resmî bir duyuruyu bir arkadaşına günlük dille anlat: „Bei Verlust der Karte ist eine Gebühr zu entrichten.“", "Wenn du die Karte verlierst, musst du eine Gebühr bezahlen. Also pass gut darauf auf.", "Kartı kaybedersen ücret ödemen gerekiyor. O yüzden ona iyi dikkat et.", ["Verbalstil", "Anlam korunmuş", "Doğal ton"]]
  ],
  rev: [["recall", "Başvurunuz reddedilirse sizi yazılı olarak bilgilendiririz (bei ile).", "Bei Ablehnung des Antrags informieren wir Sie schriftlich."], ["recognition", "İnşaat bittikten sonra yol açılacak (nach ile, isim üslubu).", "Nach Abschluss der Bauarbeiten wird die Straße geöffnet."], ["production", "Düzenli alıştırmayla telaffuz gelişir (durch ile).", "Durch regelmäßiges Üben verbessert man die Aussprache."], ["contrast", "Ödeme yapılmazsa (resmî) / Ödemezseniz (doğrudan)", "Bei Nichtzahlung … / Wenn Sie nicht zahlen, …"]]
});

L({ id: "C1-02", cv: 4, related: ["B2-16", "B1-04", "C1-03"], src: "Nominalphrase",
  sub: ["Genitiv zinciri", "edatlı niteleme (die Angst vor …)", "sol niteleme: artikel + sıfat + isim", "sağ niteleme: Genitiv, edat, ilgi cümlesi", "çekim uyumu"],
  goals: ["Karmaşık bir isim grubunun çekirdeğini ve niteleyicilerini ayırt eder.", "Genitiv zincirinde ve edatlı nitelemelerde artikel ve sıfat çekimini doğru yapar.", "Uzun isim gruplarını gerektiğinde ilgi cümlesine açarak sadeleştirir."],
  rules: [
    ["Yapı", "Sol niteleme (artikel, sıfat, ortaç) + çekirdek isim + sağ niteleme (Genitiv, edat öbeği, ilgi cümlesi).", "die neuen Regeln [der Universität] [für Studierende]", "Çekirdek isim fiil uyumunu belirler."],
    ["Genitiv zinciri", "Genitiv zincirinde her Genitiv çoğunlukla hemen önündeki ismi niteler. İkiden fazlası ağırlaşır. Sağ nitelemelerin hangi isme bağlandığı belirsiz olabilir: die neuen Regeln für Studierende der Universität (üniversitenin öğrencileri mi, üniversitenin kuralları mı?); netlik için sırayı değiştir: die neuen Regeln der Universität für Studierende.", "die Folgen der Änderung des Vertrags", "Sadeleştirme: die Folgen, wenn der Vertrag geändert wird."],
    ["Edatlı niteleme", "Fiilin edatı çoğu zaman isimde de kalır: Angst haben vor → die Angst vor …, teilnehmen an → die Teilnahme an. Ama her zaman değil: sich interessieren für → das Interesse an (für da olur). İsmin edatını sözlükle birlikte öğren.", "das Interesse an Politik · die Teilnahme an der Sitzung", "Edat değişirse hâl de değişebilir: sich interessieren für + Akk. → das Interesse an + Dat. / für + Akk.; teilnehmen an + Dat. → die Teilnahme an + Dat.; sich bewerben um + Akk. → die Bewerbung um + Akk."]
  ],
  tables: [["Fiil → isim: edat korunur", ["Fiil", "İsim", "Örnek"], [["sich interessieren für", "das Interesse an/für", "das Interesse an Kunst"], ["Angst haben vor", "die Angst vor", "die Angst vor Prüfungen"], ["teilnehmen an", "die Teilnahme an", "die Teilnahme am Kurs"], ["sich beschweren über", "die Beschwerde über", "die Beschwerde über den Lärm"], ["warten auf", "das Warten auf", "das Warten auf den Bus"]]]],
  ex: [
    ["Die Folgen der Änderung des Vertrags sind unklar.", "Sözleşmenin değiştirilmesinin sonuçları belirsiz.", "Çekirdek: Folgen; iki Genitiv."],
    ["Die Zahl der Teilnehmer ist gestiegen.", "Katılımcı sayısı arttı.", "Çekirdek Zahl (tekil) → ist."],
    ["Die Angst vieler Studierender vor Prüfungen ist groß.", "Birçok öğrencinin sınav korkusu büyük.", "Genitiv + edatlı niteleme."],
    ["Das Interesse junger Menschen an Politik wächst.", "Gençlerin siyasete ilgisi artıyor.", "an + Dativ korunur."],
    ["die Beschwerde der Mieter über den Lärm", "kiracıların gürültü hakkındaki şikâyeti", "über + Akk."],
    ["der Leiter der Abteilung für internationale Beziehungen", "uluslararası ilişkiler bölümünün başkanı", "Genitiv + für."],
    ["die Ergebnisse der im Mai durchgeführten Umfrage", "mayısta yapılan anketin sonuçları", "Genitiv içinde ortaç."],
    ["ein Bericht über die Lage der Flüchtlinge im Süden", "güneydeki mültecilerin durumu hakkında bir rapor", "Üç katmanlı sağ niteleme."],
    ["Die Teilnahme an der Sitzung ist Pflicht.", "Toplantıya katılım zorunlu.", "teilnehmen an → die Teilnahme an."],
    ["Die Kosten des Umbaus der alten Schule werden geteilt.", "Eski okulun tadilatının masrafları paylaşılacak.", "Genitiv zinciri; çoğul çekirdek."]
  ],
  cmp: [
    ["Genitiv zinciri / ilgi cümlesi", [["die Folgen der Änderung des Vertrags", "sözleşme değişikliğinin sonuçları"], ["die Folgen, die eine Änderung des Vertrags hätte", "sözleşmenin değiştirilmesinin doğuracağı sonuçlar"]], "İlgi cümlesi daha okunaklı, zinciri kırar."],
    ["Genitiv / von", [["die Meinung der Experten", "uzmanların görüşü"], ["die Meinung von Experten", "uzmanların görüşü (artikelsiz)"]], "Artikelsiz çoğulda von + Dativ."]
  ],
  err: [
    ["Die Zahl der Teilnehmer sind gestiegen.", "Die Zahl der Teilnehmer ist gestiegen.", "Çekirdek isim tekil."],
    ["das Interesse für Politik von jungen Menschen …", "das Interesse junger Menschen an Politik …", "Yazıda Genitiv tamlayan isimden hemen sonra gelir (junger Menschen), edat öbeği sonra. Interesse an daha yaygın; Interesse für da standarttır.", "style"],
    ["die Angst von Prüfungen", "die Angst vor Prüfungen", "Fiilin edatı korunur: vor."],
    ["die Meinung Experten", "die Meinung von Experten", "Artikelsiz çoğulda von."]
  ],
  mem: [["rule", "Önce çekirdeği bul, sonra sağa doğru niteleyicileri tek tek oku."], ["tip", "Çoğu zaman fiilin edatı isme geçer (Angst vor, Teilnahme an); istisnayı ezberle: sich interessieren für → Interesse an."]],
  q: [
    mc("„Die Zahl der neuen Mitglieder ___ gestiegen.“", ["ist", "sind", "werden"], 0, "Çekirdek: Zahl (tekil)."),
    mc("„die Angst ___ Prüfungen“", ["vor", "von", "über"], 0, "Angst haben vor."),
    mc("„die Ergebnisse der Studie des Instituts“ — çekirdek isim?", ["Ergebnisse", "Studie", "Instituts"], 0, "İlk isim çekirdektir."),
    gap("die Teilnahme ___ Kurs (an + dem)", "edat + artikel", ["am"], "teilnehmen an."),
    gap("das Interesse junger Menschen ___ Politik", "edat", ["an", "für"], "Interesse an (yaygın) / Interesse für."),
    gap("die Meinung ___ Experten (artikelsiz çoğul)", "edat", ["von"], "von + Dativ."),
    gap("Die Folgen der Änderung ___ Vertrags sind unklar.", "Genitiv", ["des"], "des Vertrags."),
    ord("Sıraya koy: Gençlerin siyasete ilgisi artıyor.", ["Das", "Interesse", "junger", "Menschen", "an", "Politik", "wächst"], ["Das Interesse junger Menschen an Politik wächst."], "Genitiv + edat öbeği."),
    tr("İsim grubuna dönüştür.", "Viele Studierende haben Angst vor Prüfungen.", ["die Angst vieler Studierender vor Prüfungen", "Die Angst vieler Studierender vor Prüfungen"], "Özne Genitiv olur, edat kalır."),
    tr("Genitiv zincirini ilgi cümlesiyle sadeleştir.", "die Folgen der Änderung des Vertrags", ["die Folgen, die eine Änderung des Vertrags hätte", "die Folgen, die eine Änderung des Vertrags hat", "die Folgen, wenn der Vertrag geändert wird"], "Zincir kırılır."),
    fix("Die Zahl der Teilnehmer sind gestiegen.", ["Die Zahl der Teilnehmer ist gestiegen."], "Uyum."),
    fix("Die Angst von Prüfungen ist groß.", ["Die Angst vor Prüfungen ist groß."], "vor."),
    tl("Toplantıya katılım zorunlu.", ["Die Teilnahme an der Sitzung ist Pflicht.", "Die Teilnahme an der Sitzung ist verpflichtend.", "Die Teilnahme an der Sitzung ist obligatorisch.", "Die Teilnahme am Treffen ist Pflicht."], "Teilnahme an.")
  ],
  prod: [
    ["writing", "Bir anket sonucunu üç cümleyle özetle; her cümlede en az bir Genitiv ya da edatlı niteleme olsun.", "Die Ergebnisse der Umfrage zeigen ein großes Interesse junger Menschen an Umweltthemen. Die Angst vieler Befragter vor dem Klimawandel ist gestiegen. Die Zahl der Teilnehmer an Demonstrationen hat sich verdoppelt.", "Anketin sonuçları gençlerin çevre konularına büyük ilgisini gösteriyor. Katılımcıların birçoğunun iklim değişikliği korkusu arttı. Gösterilere katılanların sayısı iki katına çıktı.", ["Doğru Genitiv", "Edat korunmuş", "Fiil uyumu"]],
    ["speaking", "Uzun bir isim grubunu bir arkadaşına sade cümlelerle açıkla: „die Kosten des Umbaus der alten Schule“.", "Die alte Schule wird umgebaut. Das kostet viel Geld, und die Kosten werden geteilt.", "Eski okul yeniden düzenleniyor. Bu çok pahalı ve masraflar paylaşılıyor.", ["Sadeleştirme", "Anlam korunmuş", "Doğal dil"]]
  ],
  rev: [["recall", "Sözleşmenin değiştirilmesinin sonuçları belirsiz.", "Die Folgen der Änderung des Vertrags sind unklar."], ["recognition", "Katılımcı sayısı arttı (çekirdek isim tekil).", "Die Zahl der Teilnehmer ist gestiegen."], ["production", "birçok öğrencinin sınav korkusu", "die Angst vieler Studierender vor Prüfungen"], ["contrast", "uzmanların görüşü (artikelli) / uzmanların görüşü (artikelsiz çoğul)", "die Meinung der Experten / die Meinung von Experten"]]
});

L({ id: "C1-03", cv: 4, related: ["B2-16", "C1-02", "C1-04"], src: "Partizipialkonstruktionen",
  sub: ["genişletilmiş Partizip I/II niteleme", "serbest ortaç grubu (Von … überrascht, …)", "Partizip I = eşzaman, etken; Partizip II = tamamlanmış, edilgen", "ilgi cümlesine açma", "okunabilirlik"],
  goals: ["Genişletilmiş ortaç nitelemelerini ilgi cümlesine açar ve tersini yapar.", "Cümle başındaki serbest ortaç gruplarını doğru anlar ve kurar.", "Partizip I ile Partizip II arasındaki zaman ve çatı farkını gözetir."],
  rules: [
    ["Genişletilmiş niteleme", "Artikel ile isim arasına ortaç ve onun tamlayıcıları girer.", "die [seit Jahren steigenden] Mieten · der [vom Chef gelobte] Mitarbeiter", "Tamlayıcılar ortaçtan önce gelir."],
    ["Serbest ortaç grubu", "Cümle başındaki ortaç grubu; genişletilmişse genellikle virgülle ayrılır (Von den Ergebnissen überrascht, änderte sie ihre Meinung), kısa gruplarda virgül konmayabilir (Laut lachend kam er ins Zimmer). Eylemsel grubun yapanı ana cümlenin öznesidir. Kurz gesagt, … gibi kalıplaşmış yorum ifadeleri bu kurala bağlı değildir.", "Von den Ergebnissen überrascht, änderte sie ihre Meinung.", "Özne farklıysa yapı yanlış olur."],
    ["Zaman ve çatı", "Partizip I: cümlenin zamanında süren, etken (der lachende Junge; die damals lebende Frau). Partizip II: geçişli fiilde edilgen/sonuç (das reparierte Auto), sein ile Perfekt yapan geçişsiz fiilde etken ve tamamlanmış (der angekommene Zug).", "die schlafenden Kinder · die geschlossene Tür", "Geçişsiz sein-fiillerinde Partizip II etken: der angekommene Zug."]
  ],
  tables: [["Ortaç ↔ ilgi cümlesi", ["Ortaç niteleme", "İlgi cümlesi"], [["die seit Jahren steigenden Mieten", "die Mieten, die seit Jahren steigen"], ["der vom Chef gelobte Mitarbeiter", "der Mitarbeiter, der vom Chef gelobt wurde"], ["der gerade angekommene Zug", "der Zug, der gerade angekommen ist"], ["die im Mai veröffentlichte Studie", "die Studie, die im Mai veröffentlicht wurde"]]]],
  ex: [
    ["Von den Ergebnissen überrascht, änderte sie ihre Meinung.", "Sonuçlara şaşırarak fikrini değiştirdi.", "Serbest Partizip II grubu."],
    ["Laut lachend kam er ins Zimmer.", "Yüksek sesle gülerek odaya girdi.", "Serbest Partizip I grubu."],
    ["Die seit Jahren steigenden Mieten belasten viele Familien.", "Yıllardır artan kiralar birçok aileye yük oluyor.", "Partizip I: süren."],
    ["Der vom Chef gelobte Mitarbeiter bekam eine Prämie.", "Müdür tarafından övülen çalışan prim aldı.", "Partizip II: edilgen."],
    ["Der gerade angekommene Zug fährt gleich weiter.", "Az önce gelen tren birazdan yola devam ediyor.", "sein-fiili: etken Partizip II."],
    ["Die im Mai veröffentlichte Studie wurde viel diskutiert.", "Mayısta yayımlanan çalışma çok tartışıldı.", "Tamlayıcı ortaçtan önce."],
    ["In Berlin angekommen, rief sie sofort ihre Mutter an.", "Berlin'e varınca hemen annesini aradı.", "Serbest grup: öncelik."],
    ["Die vor dem Haus spielenden Kinder sind laut.", "Evin önünde oynayan çocuklar gürültülü.", "Partizip I + yer."],
    ["Kurz gesagt, das Projekt ist gescheitert.", "Kısacası proje başarısız oldu.", "Kalıplaşmış serbest ortaç."],
    ["Die von vielen Bürgern unterschriebene Petition wurde übergeben.", "Birçok vatandaşın imzaladığı dilekçe teslim edildi.", "von + fail."]
  ],
  cmp: [
    ["Partizip I / Partizip II", [["der lobende Chef", "öven müdür"], ["der gelobte Mitarbeiter", "övülen çalışan"]], "I: etken ve süren; II: tamamlanmış/edilgen."],
    ["Serbest ortaç / yan cümle", [["Von der Reise erschöpft, ging er früh schlafen.", "Yolculuktan yorgun düşmüş olarak erkenden yattı."], ["Weil er von der Reise erschöpft war, ging er früh schlafen.", "Yolculuktan yorgun olduğu için erkenden yattı."]], "Serbest grup yazı dilinde; yan cümle daha açık."]
  ],
  err: [
    ["die von vielen Menschen lesende Zeitung", "die von vielen Menschen gelesene Zeitung", "Edilgen anlam: Partizip II. Partizip I edilgen anlam taşımaz."],
    ["Von der Polizei kontrolliert, fehlte dem Auto ein Licht.", "Bei der Polizeikontrolle stellte sich heraus, dass dem Auto ein Licht fehlte.", "Serbest grubun öznesi ana cümlenin öznesi olmalı."],
    ["die gelobte vom Chef Mitarbeiterin", "die vom Chef gelobte Mitarbeiterin", "Tamlayıcı ortaçtan önce."],
    ["Der vor einer Stunde ankommende Zug steht noch am Gleis.", "Der vor einer Stunde angekommene Zug steht noch am Gleis.", "Tamamlanmış: Partizip II."]
  ],
  mem: [["rule", "Artikel ile isim arasındaki kutuyu aç: içi bir ilgi cümlesidir."], ["tip", "Serbest ortaç grubunda öznenin kim olduğunu sor: ana cümlenin öznesiyle aynı mı?"]],
  q: [
    mc("„Die ___ Kinder spielen im Garten.“ (lachen)", ["lachenden", "gelachten", "lachende"], 0, "Partizip I + çoğul ek."),
    mc("„die im Mai ___ Studie“ (veröffentlichen)", ["veröffentlichte", "veröffentlichende", "veröffentlicht"], 0, "Partizip II + ek."),
    mc("Hangisi doğru bir serbest ortaç grubudur?", ["Vom Lärm geweckt, stand sie auf.", "Vom Lärm geweckt, war die Nacht kurz.", "Vom Lärm geweckt, das Haus war laut."], 0, "Özne aynı: sie."),
    gap("die seit Jahren ___ Mieten (steigen)", "Partizip I", ["steigenden"], "Süren eylem."),
    gap("der vom Chef ___ Mitarbeiter (loben)", "Partizip II", ["gelobte"], "Edilgen."),
    gap("Von den Ergebnissen ___, änderte sie ihre Meinung. (überraschen)", "Partizip II", ["überrascht"], "Serbest grup, eksiz."),
    gap("In Berlin ___, rief sie sofort an. (ankommen)", "Partizip II", ["angekommen"], "Öncelik."),
    ord("Sıraya koy: Mayısta yayımlanan çalışma tartışıldı.", ["Die", "im", "Mai", "veröffentlichte", "Studie", "wurde", "diskutiert"], ["Die im Mai veröffentlichte Studie wurde diskutiert."], "Tamlayıcı önce."),
    tr("İlgi cümlesine aç.", "Der gerade angekommene Zug fährt gleich weiter.", ["Der Zug, der gerade angekommen ist, fährt gleich weiter."], "sein + Partizip II."),
    tr("Ortaç nitelemeye dönüştür.", "Die Petition, die von vielen Bürgern unterschrieben wurde, wurde übergeben.", ["Die von vielen Bürgern unterschriebene Petition wurde übergeben."], "von + ortaç."),
    tr("Serbest ortaç grubuna dönüştür.", "Weil er von der Reise erschöpft war, ging er früh schlafen.", ["Von der Reise erschöpft, ging er früh schlafen."], "weil-cümlesi → ortaç."),
    fix("Die gelobte vom Chef Mitarbeiterin bekam eine Prämie.", ["Die vom Chef gelobte Mitarbeiterin bekam eine Prämie."], "Tamlayıcı ortaçtan önce."),
    tl("Evin önünde oynayan çocuklar gürültülü (ortaç nitelemesiyle).", ["Die vor dem Haus spielenden Kinder sind laut."], "Partizip I.")
  ],
  prod: [
    ["writing", "Bir haber paragrafını iki biçimde yaz: önce ilgi cümleleriyle, sonra ortaç nitelemeleriyle.", "Die Studie, die im Mai veröffentlicht wurde, zeigt, dass die Mieten, die seit Jahren steigen, viele Familien belasten. — Die im Mai veröffentlichte Studie zeigt, dass die seit Jahren steigenden Mieten viele Familien belasten.", "Mayısta yayımlanan çalışma, yıllardır artan kiraların birçok aileye yük olduğunu gösteriyor (iki biçim).", ["Doğru ortaç türü", "Ek uyumu", "Anlam korunmuş"]],
    ["speaking", "Dün başına gelen bir şeyi serbest ortaç gruplarıyla anlat (en az iki).", "Zu Hause angekommen, merkte ich, dass mein Schlüssel fehlte. Völlig genervt, rief ich meinen Nachbarn an.", "Eve varınca anahtarımın olmadığını fark ettim. İyice sinirlenmiş halde komşumu aradım.", ["Özne aynı", "Virgül", "Doğru ortaç"]]
  ],
  rev: [["recall", "Sonuçlara şaşırarak fikrini değiştirdi.", "Von den Ergebnissen überrascht, änderte sie ihre Meinung."], ["recognition", "yıllardır artan kiralar (ortaçlı niteleme)", "die seit Jahren steigenden Mieten"], ["production", "müdür tarafından övülen çalışan", "der vom Chef gelobte Mitarbeiter"], ["contrast", "öven müdür (Partizip I) / övülen çalışan (Partizip II)", "der lobende Chef / der gelobte Mitarbeiter"]]
});

L({ id: "C1-05", cv: 4, related: ["B2-08", "B1-12", "C1-04"], src: "Modalverbähnliche Verben",
  sub: ["sein + zu: zorunluluk/olanak (edilgen)", "haben + zu: zorunluluk (etken)", "nicht brauchen + zu", "scheinen + zu", "versprechen / drohen + zu (kiplik anlam)"],
  goals: ["sein + zu ve haben + zu yapılarını edilgen/etken anlamlarıyla ayırt eder.", "brauchen + zu, scheinen + zu, drohen/versprechen + zu yapılarını doğru kurar.", "Bu yapıları modal fiillerle karşılıklı dönüştürür."],
  rules: [
    ["sein + zu", "Edilgen zorunluluk ya da olanak: müssen/können + Passiv.", "Der Antrag ist bis Freitag einzureichen. = … muss eingereicht werden.", "Bağlam zorunluluk mu olanak mı olduğunu belirler."],
    ["haben + zu", "Etken zorunluluk: müssen.", "Sie haben die Gebühr bis Montag zu zahlen. = … müssen … zahlen.", "Resmî, emreden ton."],
    ["brauchen + zu", "Olumsuz ya da sınırlayıcı bağlamda (nicht, kein, nur, erst, kaum): nicht müssen. Du brauchst nicht zu kommen. Du brauchst nur anzurufen. Du brauchst dir keine Sorgen zu machen. Du brauchst erst morgen zu kommen. Konuşmada zu düşebilir (Du brauchst nicht kommen); yazıda zu kullan. Çok parçalı yüklem: virgül yok.", "Sie brauchen nicht zu kommen. = Sie müssen nicht kommen.", "Konuşmada zu düşebilir; yazı standardında zu kalır."],
    ["scheinen / drohen / versprechen", "scheinen: izlenim. drohen: kötü bir şey olmak üzere. versprechen: iyi bir şey vaat etmek.", "Das Haus droht einzustürzen. · Der Abend verspricht interessant zu werden.", "Bu anlamda özne kişi olmayabilir."]
  ],
  tables: [["Dönüşümler", ["Yapı", "Modal fiil karşılığı"], [["Das ist zu erledigen.", "Das muss erledigt werden."], ["Das ist nicht zu ändern.", "Das kann nicht geändert werden."], ["Sie haben zu warten.", "Sie müssen warten."], ["Du brauchst nicht zu warten.", "Du musst nicht warten."], ["Er scheint krank zu sein.", "Er ist anscheinend krank."]]]],
  ex: [
    ["Der Antrag ist bis Freitag einzureichen.", "Başvurunun cumaya kadar teslim edilmesi gerekiyor.", "sein + zu: zorunluluk."],
    ["Der Fehler ist leicht zu beheben.", "Hata kolayca giderilebilir.", "sein + zu: olanak."],
    ["Sie haben die Gebühr bis Montag zu zahlen.", "Ücreti pazartesiye kadar ödemeniz gerekiyor.", "haben + zu."],
    ["Sie brauchen nicht zu kommen.", "Gelmenize gerek yok.", "nicht brauchen + zu."],
    ["Du brauchst nur anzurufen.", "Sadece araman yeterli.", "nur brauchen + zu."],
    ["Er scheint die Nachricht nicht bekommen zu haben.", "Mesajı almamış görünüyor.", "scheinen + Perfekt mastar."],
    ["Das alte Haus droht einzustürzen.", "Eski ev çökmek üzere.", "drohen: tehlike."],
    ["Der Abend verspricht spannend zu werden.", "Akşam heyecanlı geçecek gibi görünüyor.", "versprechen: olumlu beklenti."],
    ["Das ist nicht zu glauben!", "Buna inanılmaz!", "Kalıp: olanaksızlık."],
    ["Bei Fragen ist das Sekretariat zu kontaktieren.", "Sorularda sekreterliğe başvurulmalı.", "Resmî talimat."]
  ],
  cmp: [
    ["sein + zu: zorunluluk / olanak", [["Die Rechnung ist sofort zu bezahlen.", "Fatura hemen ödenmeli."], ["Das Problem ist leicht zu lösen.", "Sorun kolayca çözülebilir."]], "Zarf (leicht, kaum) olanak okumasını destekler."],
    ["drohen: tam fiil / kiplik", [["Er droht mir mit einer Klage.", "Beni dava açmakla tehdit ediyor."], ["Die Brücke droht einzustürzen.", "Köprü çökmek üzere."]], "Kiplik drohen'de özne çoğu zaman kişi değildir."]
  ],
  err: [
    ["Der Antrag hat bis Freitag einzureichen.", "Der Antrag ist bis Freitag einzureichen.", "Edilgen anlam: sein + zu."],
    ["Sie brauchen kommen nicht.", "Sie brauchen nicht zu kommen.", "Yazı standardında zu, nicht önce."],
    ["Du brauchst zu kommen.", "Du musst kommen.", "brauchen + zu olumsuz ya da sınırlayıcı bağlamda (nicht, nur, erst …) kullanılır; olumlu zorunlulukta müssen."],
    ["Er scheint krank sein.", "Er scheint krank zu sein.", "scheinen + zu."]
  ],
  mem: [["rule", "sein + zu = edilgen (muss/kann … werden); haben + zu = etken (muss)."], ["tip", "brauchen + zu'yu olumsuz ya da sınırlayıcı bir sözcükle kullan: nicht, kein, nur, erst, kaum."]],
  q: [
    mc("„Der Antrag ist bis Freitag einzureichen.“ =", ["Der Antrag muss bis Freitag eingereicht werden.", "Der Antrag kann bis Freitag einreichen.", "Der Antrag will bis Freitag eingereicht werden."], 0, "sein + zu: zorunluluk, edilgen."),
    mc("„Das Problem ist kaum zu lösen.“ =", ["Das Problem kann kaum gelöst werden.", "Das Problem muss kaum gelöst werden.", "Das Problem soll kaum gelöst werden."], 0, "kaum → olanak."),
    mc("„Die Brücke droht einzustürzen.“ ne demektir?", ["Köprü çökmek üzere.", "Köprü çökmekle tehdit ediyor (birini).", "Köprü çökmeyecek."], 0, "Kiplik drohen."),
    gap("Sie haben die Gebühr bis Montag ___ zahlen.", "parçacık", ["zu"], "haben + zu."),
    gap("Sie brauchen nicht ___ kommen.", "parçacık", ["zu"], "brauchen + zu."),
    gap("Der Fehler ist leicht ___. (beheben)", "zu-mastar", ["zu beheben"], "sein + zu."),
    gap("Er scheint die Nachricht nicht bekommen zu ___.", "yardımcı fiil", ["haben"], "Perfekt mastar."),
    ord("Sıraya koy: Akşam heyecanlı geçecek gibi görünüyor.", ["Der", "Abend", "verspricht", "spannend", "zu", "werden"], ["Der Abend verspricht spannend zu werden."], "versprechen + zu."),
    tr("sein + zu ile yeniden yaz.", "Die Unterlagen müssen vollständig eingereicht werden.", ["Die Unterlagen sind vollständig einzureichen."], "müssen + Passiv → sein + zu."),
    tr("Modal fiille yeniden yaz.", "Sie haben im Büro zu warten.", ["Sie müssen im Büro warten."], "haben + zu = müssen."),
    tr("brauchen ile yeniden yaz.", "Du musst nicht mitkommen.", ["Du brauchst nicht mitzukommen."], "nicht müssen → nicht brauchen + zu."),
    fix("Der Antrag hat bis Freitag einzureichen.", ["Der Antrag ist bis Freitag einzureichen."], "Edilgen: sein."),
    tl("Buna inanılmaz! (sein + zu ile)", ["Das ist nicht zu glauben!", "Das ist kaum zu glauben!"], "sein + zu: olanaksızlık.")
  ],
  prod: [
    ["writing", "Bir kurs için resmî bir talimat listesi yaz (en az üç sein/haben + zu).", "Die Anmeldung ist bis zum 1. März abzuschicken. Die Teilnehmer haben einen Ausweis mitzubringen. Die Gebühr ist vor Kursbeginn zu überweisen. Handys sind während des Unterrichts auszuschalten.", "Kayıt 1 Mart'a kadar gönderilmeli. Katılımcılar kimlik getirmeli. Ücret kurs başlamadan önce havale edilmeli. Ders sırasında telefonlar kapatılmalı.", ["sein/haben doğru", "zu-mastar biçimi", "Resmî ton"]],
    ["speaking", "Bu talimatları bir arkadaşına günlük dille aktar (müssen, brauchen nicht zu).", "Du musst dich bis zum 1. März anmelden und einen Ausweis mitbringen. Du brauchst nicht bar zu bezahlen, du kannst überweisen.", "1 Mart'a kadar kaydolman ve kimlik getirmen gerekiyor. Nakit ödemene gerek yok, havale yapabilirsin.", ["Dönüşüm doğru", "brauchen + zu", "Doğal ton"]]
  ],
  rev: [["recall", "Başvurunun cumaya kadar teslim edilmesi gerekiyor.", "Der Antrag ist bis Freitag einzureichen."], ["recognition", "Eski ev çökmek üzere (drohen ile).", "Das alte Haus droht einzustürzen."], ["production", "Gelmenize gerek yok.", "Sie brauchen nicht zu kommen."], ["contrast", "Bu ödenmeli (edilgen) / Ödemeniz gerekiyor (etken)", "Das ist zu bezahlen. / Sie haben zu bezahlen."]]
});

L({ id: "C1-06", cv: 4, related: ["B2-03", "B2-04", "C1-10"], src: "Indirekte Rede",
  sub: ["Konj. I ve yedek Konj. II", "aktarımda zaman: sei gekommen, werde kommen", "aktarılan soru (ob, W-sözcüğü) ve emir (solle/möge)", "zamir ve zaman zarflarının kaydırılması", "aktarım fiilleri (betonen, einräumen, bestreiten)"],
  goals: ["Uzun bir açıklamayı Konj. I ile tutarlı biçimde aktarır, gerektiğinde Konj. II'ye geçer.", "Aktarılan sözde geçmiş, şimdi ve geleceği doğru biçimlerle verir.", "Aktarım fiili seçerek konuşanın tutumunu (kabul, ret, vurgu) yansıtır."],
  rules: [
    ["Biçim seçimi", "Resmî dolaylı anlatımda Konj. I sık tercih edilir; Indikativ'le aynıysa aktarımı belirginleştirmek için çoğunlukla Konj. II (ya da würde) seçilir. Günlük dilde Indikativ de standarttır.", "er habe · sie seien · sie hätten (haben = Indikativ)", "würde + mastar da yedek biçimdir."],
    ["Zaman", "Şimdi: er komme. Geçmiş: er sei gekommen / habe gesagt. Gelecek: er werde kommen.", "Sie sagte, sie habe das nicht gewusst.", "Aktarımda tek bir geçmiş biçimi vardır."],
    ["Soru ve emir", "Soru: ob / W-sözcüğü + Konj. Emir: sollen (kesin) ya da mögen (kibar).", "Er fragte, ob ich Zeit hätte. · Sie sagte, ich solle warten.", "möge daha resmî ve yumuşak."]
  ],
  tables: [["Konjunktiv I ve yedek biçim", ["Kişi", "sein", "haben", "kommen"], [["ich", "sei", "hätte (habe = Ind.)", "käme / würde kommen"], ["du", "sei(e)st", "habest", "kommest"], ["er/sie", "sei", "habe", "komme"], ["wir", "seien", "hätten", "kämen / würden kommen"], ["sie/Sie", "seien", "hätten", "kämen / würden kommen"]]]],
  ex: [
    ["Die Sprecherin erklärte, man werde die Entscheidung prüfen.", "Sözcü kararın inceleneceğini açıkladı.", "werde + mastar: gelecek."],
    ["Der Minister betonte, er habe von nichts gewusst.", "Bakan hiçbir şeyden haberi olmadığını vurguladı.", "habe gewusst: geçmiş."],
    ["Die Firma teilte mit, die Produktion sei eingestellt worden.", "Şirket üretimin durdurulduğunu bildirdi.", "Edilgen geçmiş."],
    ["Die Kunden behaupten, sie hätten keine Rechnung erhalten.", "Müşteriler fatura almadıklarını iddia ediyor.", "haben → hätten (çoğul)."],
    ["Er fragte, ob wir morgen Zeit hätten.", "Yarın vaktimiz olup olmadığını sordu.", "Aktarılan evet/hayır sorusu."],
    ["Sie wollte wissen, wann der Zug ankomme.", "Trenin ne zaman varacağını öğrenmek istedi.", "W-sorusu."],
    ["Der Arzt sagte, ich solle mich schonen.", "Doktor dinlenmem gerektiğini söyledi.", "Emir: sollen."],
    ["Man bat uns, wir möchten pünktlich erscheinen.", "Bizden dakik gelmemiz rica edildi.", "Kibar emir: möchten/mögen."],
    ["Der Angeklagte bestritt, am Tatort gewesen zu sein.", "Sanık olay yerinde bulunduğunu inkâr etti.", "bestreiten + mastar."],
    ["Sie räumte ein, dass Fehler gemacht worden seien.", "Hatalar yapıldığını kabul etti.", "einräumen: kabul."]
  ],
  cmp: [
    ["Konj. I / Indikativ", [["Er sagt, er sei krank.", "Hasta olduğunu söylüyor (aktarım)."], ["Er sagt, dass er krank ist.", "Hasta olduğunu söylüyor (gündelik)."]], "Haber dilinde Konj. I sözün kaynağını işaretler (aktarım); kendi başına şüphe bildirmez."],
    ["sollen / mögen (emir)", [["Sie sagte, ich solle sofort kommen.", "Hemen gelmemi söyledi."], ["Sie bat mich, ich möge sofort kommen.", "Hemen gelmemi rica etti."]], "möge daha kibar ve resmî."]
  ],
  err: [
    ["Er sagte, er sei gestern gekommen sein.", "Er sagte, er sei gestern gekommen.", "Geçmiş: sei + Partizip II."],
    ["Sie sagten, sie haben keine Zeit. (haber metni)", "Sie sagten, sie hätten keine Zeit.", "Konj. I = Indikativ olduğundan resmî aktarımda Konj. II. Günlük dilde Indikativ de kullanılır.", "style"],
    ["Er fragte, ob ich habe Zeit.", "Er fragte, ob ich Zeit hätte.", "Yan cümlede fiil sonda; habe = Ind. olduğundan hätte."],
    ["Er sagte, ich soll warten (haber metni).", "Er sagte, ich solle warten.", "Aktarımda Konj. I.", "style"]
  ],
  mem: [["rule", "Konj. I'i dene; Indikativ'le aynıysa Konj. II'ye geç."], ["tip", "Aktarım fiili tutumu taşır: betonen (vurgu), einräumen (kabul), bestreiten (ret)."]],
  q: [
    mc("„Sie sagten: ‚Wir haben keine Zeit.‘“ haber dilinde aktarım:", ["Sie sagten, sie hätten keine Zeit.", "Sie sagten, sie haben keine Zeit.", "Sie sagten, sie hatten keine Zeit."], 0, "haben = Ind. → hätten."),
    mc("„Er sagte: ‚Ich bin gestern gekommen.‘“ aktarım:", ["Er sagte, er sei gestern gekommen.", "Er sagte, er komme gestern.", "Er sagte, er wäre gestern kommen."], 0, "sei + Partizip II."),
    mc("Hangi fiil kabul (ödün) bildirir?", ["einräumen", "bestreiten", "behaupten"], 0, "einräumen = kabul etmek."),
    gap("Die Sprecherin erklärte, man ___ die Entscheidung prüfen. (werden, Konj. I)", "Konj. I", ["werde"], "Gelecek."),
    gap("Der Minister betonte, er ___ von nichts gewusst. (haben, Konj. I)", "Konj. I", ["habe"], "habe gewusst."),
    gap("Er fragte, ___ wir morgen Zeit hätten.", "bağlaç", ["ob"], "Evet/hayır sorusu."),
    gap("Der Arzt sagte, ich ___ mich schonen. (sollen, Konj. I)", "Konj. I", ["solle"], "Emir aktarımı."),
    ord("Sıraya koy: Trenin ne zaman varacağını öğrenmek istedi.", ["Sie", "wollte", "wissen", "wann", "der", "Zug", "ankomme"], ["Sie wollte wissen, wann der Zug ankomme."], "W-sorusu, fiil sonda."),
    tr("Dolaylı anlatıma çevir.", "Die Firma: „Die Produktion wird eingestellt.“", ["Die Firma teilte mit, die Produktion werde eingestellt.", "Die Firma sagte, die Produktion werde eingestellt.", "Die Firma teilte mit, dass die Produktion eingestellt werde.", "Die Firma sagte, dass die Produktion eingestellt werde."], "werde + Partizip II (edilgen)."),
    tr("Dolaylı anlatıma çevir (emir).", "Sie sagte zu mir: „Warte hier!“", ["Sie sagte, ich solle hier warten.", "Sie sagte mir, ich solle hier warten.", "Sie sagte zu mir, ich solle hier warten.", "Sie sagte, dass ich hier warten solle.", "Sie sagte mir, dass ich hier warten solle.", "Sie sagte, ich solle dort warten."], "Emir → solle."),
    tr("Dolaylı anlatıma çevir (soru).", "Er fragte: „Wo wohnst du?“", ["Er fragte, wo ich wohnte.", "Er fragte mich, wo ich wohnte.", "Er fragte, wo ich wohnen würde.", "Er fragte mich, wo ich wohnen würde.", "Er fragte, wo ich wohne.", "Er fragte mich, wo ich wohne."], "W-sorusu, zamir kayar. ich wohne Indikativ ile aynı olduğundan wohnte / wohnen würde; wohne da sık kullanılır."),
    fix("Sie sagten, sie haben keine Rechnung erhalten.", ["Sie sagten, sie hätten keine Rechnung erhalten."], "Konj. II yedek biçimi.", "Haber diline çevir (Konjunktiv ile)."),
    tl("Sanık olay yerinde bulunduğunu inkâr etti.", ["Der Angeklagte bestritt, am Tatort gewesen zu sein.", "Der Angeklagte bestritt, dass er am Tatort gewesen sei."], "bestreiten.")
  ],
  prod: [
    ["writing", "Kısa bir basın açıklamasını haber diliyle aktar (en az dört Konj. I/II biçimi).", "Der Bürgermeister erklärte, die Stadt werde das Schwimmbad renovieren. Man habe die Kosten genau geprüft. Die Arbeiten sollten im Frühjahr beginnen. Er räumte ein, dass es zu Verzögerungen kommen könne.", "Belediye başkanı şehrin yüzme havuzunu yenileyeceğini açıkladı. Maliyetlerin dikkatle incelendiğini, çalışmaların ilkbaharda başlaması gerektiğini söyledi. Gecikmeler olabileceğini kabul etti.", ["Biçim seçimi", "Zaman doğru", "Aktarım fiilleri"]],
    ["speaking", "Bir toplantıda söylenenleri müdürüne aktar (soru ve emir dahil).", "Herr Kaya hat gefragt, ob wir das Budget erhöhen könnten. Frau Lenz meinte, wir sollten erst die Zahlen abwarten. Sie betonte, das Projekt sei trotzdem wichtig.", "Bay Kaya bütçeyi artırıp artıramayacağımızı sordu. Bayan Lenz önce rakamları beklememiz gerektiğini düşünüyor. Projenin yine de önemli olduğunu vurguladı.", ["ob / W-soru", "sollen", "Konj. biçimleri"]]
  ],
  rev: [["recall", "Sözcü kararın inceleneceğini açıkladı.", "Die Sprecherin erklärte, man werde die Entscheidung prüfen."], ["recognition", "Doktor dinlenmem gerektiğini söyledi (emir aktarımı).", "Der Arzt sagte, ich solle mich schonen."], ["production", "Müşteriler fatura almadıklarını iddia ediyor.", "Die Kunden behaupten, sie hätten keine Rechnung erhalten."], ["contrast", "Hata yapıldığını kabul etti / Olay yerinde bulunduğunu inkâr etti", "Sie räumte ein, dass Fehler gemacht worden seien. / Er bestritt, am Tatort gewesen zu sein."]]
});
