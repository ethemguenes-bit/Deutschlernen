// C1-12 … C1-16
L({ id: "C1-12", cv: 4, related: ["B1-31", "C1-11", "C1-20"], src: "Fokuspartikeln",
  sub: ["nur / lediglich / bloß: kısıtlama", "auch / sogar / selbst: ekleme, beklenmedik dahil etme", "ausgerechnet / gerade: şaşırtıcı seçim", "erst / schon: zaman beklentisi", "kapsam: parçacığın konumu anlamı değiştirir"],
  goals: ["Odak parçacıklarının neyi odakladığını konuma göre belirler.", "nur/lediglich, sogar/selbst, ausgerechnet gibi parçacıkların örtük anlamlarını ayırt eder.", "Aynı cümlede parçacığın yerini değiştirerek farklı anlamlar üretir."],
  rules: [
    ["Kapsam", "Odak parçacığı genellikle hemen arkasındaki öğeyi (ya da vurgulananı) odaklar.", "Nur sie hat den Bericht gelesen. ≠ Sie hat nur den Bericht gelesen.", "Konum değişince anlam değişir."],
    ["Kısıtlama ve ekleme", "nur/lediglich/bloß: başkası değil. auch: başkası da. sogar/selbst: beklenmedik biçimde o da.", "Sogar der Chef war da.", "lediglich daha resmî."],
    ["Değerlendirme", "ausgerechnet: en olmayacak seçim (sitem). erst/schon: beklenenden geç/erken.", "Ausgerechnet heute regnet es!", "Konuşanın tutumunu taşır."]
  ],
  tables: [["Konum ve anlam", ["Cümle", "Anlam"], [["Nur sie hat den Bericht gelesen.", "Başka kimse okumadı."], ["Sie hat nur den Bericht gelesen.", "Başka bir şey okumadı."], ["Sie hat den Bericht nur gelesen.", "Okudu ama (ör.) yorum yazmadı."], ["Auch sie hat gelacht.", "Başkaları gibi o da güldü."], ["Sie hat auch gelacht.", "Güldü de (başka şeyler de yaptı) ya da o da."]]]],
  ex: [
    ["Nur sie hat den Bericht gelesen.", "Raporu sadece o okudu.", "Odak: sie."],
    ["Sie hat nur den Bericht gelesen.", "Sadece raporu okudu.", "Odak: den Bericht."],
    ["Er hat lediglich seine Pflicht getan.", "Yalnızca görevini yaptı.", "lediglich: resmî kısıtlama."],
    ["Sogar der Chef hat mitgeholfen.", "Müdür bile yardım etti.", "Beklenmedik dahil etme."],
    ["Selbst Experten waren überrascht.", "Uzmanlar bile şaşırdı.", "selbst = sogar."],
    ["Ausgerechnet heute ist mein Auto kaputt.", "Arabam tam da bugün bozuldu.", "Sitem."],
    ["Erst am Abend kam die Antwort.", "Cevap ancak akşam geldi.", "Beklenenden geç."],
    ["Schon am Morgen war alles erledigt.", "Sabahtan her şey bitmişti.", "Beklenenden erken."],
    ["Auch ich habe Fehler gemacht.", "Ben de hata yaptım.", "Ekleme."],
    ["Das kostet bloß zehn Euro.", "Sadece on euro tutuyor.", "bloß: konuşma dili."]
  ],
  cmp: [
    ["Konum değişimi", [["Nur Anna hat angerufen.", "Yalnız Anna aradı."], ["Anna hat nur angerufen.", "Anna sadece aradı (gelmedi)."]], "Parçacık arkasındakini odaklar."],
    ["sogar / nur", [["Sogar Peter kam.", "Peter bile geldi."], ["Nur Peter kam.", "Yalnız Peter geldi."]], "Ekleme / kısıtlama."]
  ],
  err: [
    ["Nur ich habe gestern einen Apfel gegessen. (anlam: yalnızca elma yedim)", "Ich habe gestern nur einen Apfel gegessen.", "nur odakladığı öğenin önüne gelir: nur ich (başka kimse değil); nur einen Apfel (başka bir şey değil; vurguyla: yalnız BİR elma). Yalnız elma yediysen, hiç başka şey yemediysen: Ich habe gestern nur Äpfel gegessen.", "context"],
    ["Er kam erst schon um zehn.", "Er kam erst um zehn.", "erst ve schon zıt; biri seçilir."],
    ["Lediglich bloß einer kam.", "Lediglich einer kam. / Bloß einer kam.", "Aynı anlamlı iki parçacık birden olmaz."],
    ["Sogar hat der Chef mitgeholfen.", "Sogar der Chef hat mitgeholfen.", "sogar odaklanan öğeyle birlikte Vorfeld'de."]
  ],
  mem: [["rule", "Odak parçacığı fener gibidir: hemen arkasındakini aydınlatır."], ["tip", "Cümleyi 'başkası değil / başka bir şey değil' diye test et."]],
  q: [
    mc("„Sie hat nur den Bericht gelesen.“ ne demektir?", ["Başka bir şey okumadı, yalnız raporu.", "Başka kimse okumadı.", "Raporu yazmadı, sadece okudu."], 0, "Odak: den Bericht."),
    mc("„Ausgerechnet heute regnet es!“ ne ifade eder?", ["Sitem: en olmayacak gün", "Sevinç", "Tahmin"], 0, "ausgerechnet."),
    mc("„Erst um zehn kam er.“ ne ima eder?", ["Beklenenden geç geldi.", "Erken geldi.", "Hiç gelmedi."], 0, "erst."),
    gap("___ der Chef hat mitgeholfen. (bile)", "parçacık", ["Sogar", "Selbst"], "Beklenmedik dahil etme."),
    gap("Er hat ___ seine Pflicht getan. (yalnızca, resmî)", "parçacık", ["lediglich"], "lediglich."),
    gap("___ ich habe Fehler gemacht. (de/da)", "parçacık", ["Auch"], "auch."),
    gap("___ am Morgen war alles fertig. (erken)", "parçacık", ["Schon", "Bereits"], "schon."),
    ord("Sıraya koy: Raporu sadece o okudu.", ["Nur", "sie", "hat", "den", "Bericht", "gelesen"], ["Nur sie hat den Bericht gelesen."], "nur + özne Vorfeld'de."),
    tr("Odağı nesneye kaydır: sadece raporu okudu.", "Nur sie hat den Bericht gelesen.", ["Sie hat nur den Bericht gelesen."], "Konum değişir."),
    tr("sogar ile yeniden yaz.", "Auch der Chef war überrascht, obwohl man das nicht erwartet hatte.", ["Sogar der Chef war überrascht.", "Selbst der Chef war überrascht."], "Beklenmedik."),
    fix("Er kam erst schon um zehn.", ["Er kam erst um zehn.", "Er kam schon um zehn."], "Bir parçacık seç."),
    fix("Sogar hat der Chef mitgeholfen.", ["Sogar der Chef hat mitgeholfen.", "Selbst der Chef hat mitgeholfen."], "Parçacık + öğe birlikte."),
    tl("Arabam tam da bugün bozuldu.", ["Ausgerechnet heute ist mein Auto kaputt.", "Ausgerechnet heute ist mein Auto kaputtgegangen.", "Mein Auto ist ausgerechnet heute kaputtgegangen."], "ausgerechnet.")
  ],
  prod: [
    ["writing", "Bir toplantıyı odak parçacıklarıyla özetle (en az dört farklı parçacık).", "Nur drei Kollegen kamen pünktlich. Sogar der Chef war zu spät. Erst um zehn begann die Sitzung, und lediglich ein Punkt wurde besprochen.", "Yalnız üç meslektaş zamanında geldi. Müdür bile geç kaldı. Toplantı ancak onda başladı ve yalnızca bir madde konuşuldu.", ["Doğru parçacık", "Doğru konum", "Örtük anlam"]],
    ["speaking", "Aynı cümleyi nur'un yerini üç kez değiştirerek söyle ve farkı açıkla.", "Nur ich habe Pizza bestellt. – Ich habe nur Pizza bestellt. – Ich habe Pizza nur bestellt, nicht gegessen.", "Pizzayı yalnız ben sipariş ettim. – Yalnız pizza sipariş ettim. – Pizzayı sadece sipariş ettim, yemedim.", ["Konum", "Açıklama", "Anlam farkı"]]
  ],
  rev: [["recall", "Raporu sadece o okudu.", "Nur sie hat den Bericht gelesen."], ["recognition", "Arabam tam da bugün bozuldu (sitem).", "Ausgerechnet heute ist mein Auto kaputt."], ["production", "Müdür bile yardım etti.", "Sogar der Chef hat mitgeholfen."], ["contrast", "Yalnız Anna aradı / Anna sadece aradı (gelmedi)", "Nur Anna hat angerufen. / Anna hat nur angerufen."]]
});

L({ id: "C1-13", cv: 4, related: ["B2-24", "C1-01", "C1-24"], src: "Funktionsverbgefüge",
  sub: ["in Kraft treten / setzen", "zur Sprache bringen / kommen", "in Anspruch nehmen", "zur Verfügung stellen / stehen", "Entscheidung treffen, Kritik üben, Bezug nehmen", "etken / edilgen anlamlı çiftler"],
  goals: ["Resmî metinlerdeki ileri isim-fiil kalıplarını anlar ve doğru edatla kullanır.", "Etken (bringen, setzen, stellen) ve edilgen/süreç anlamlı (kommen, treten, stehen) çiftleri ayırt eder.", "Kalıbı tek fiille sadeleştirir ya da tersini yapar."],
  rules: [
    ["Yapı", "Anlamın büyük kısmı isimdedir; fiil (bringen, kommen, nehmen, stellen, treten) dilbilgisel çerçeveyi ve başlangıç / durum / etkenlik farkını verir.", "zur Sprache bringen = ansprechen", "İsim çoğu zaman artikelsiz ya da kaynaşmış edatla gelir."],
    ["Etken / edilgen çiftler", "bringen/setzen/stellen: biri bir şeyi yapar. kommen/treten/stehen: süreç ya da durum.", "Er bringt das Thema zur Sprache. → Das Thema kommt zur Sprache.", "Edilgen yapı yerine kullanılabilir."],
    ["Üslup", "Resmî, kurumsal; bazen sürecin aşamasını vurgular (in Gang kommen = başlamak).", "Das Gesetz tritt am 1. Mai in Kraft.", "Aşırı kullanım metni ağırlaştırır."]
  ],
  tables: [["Kalıp ve karşılık", ["Kalıp", "Tek fiil", "Türkçe"], [["in Kraft treten", "gültig werden", "yürürlüğe girmek"], ["zur Sprache bringen", "ansprechen", "gündeme getirmek"], ["in Anspruch nehmen", "nutzen / beanspruchen", "yararlanmak, kullanmak"], ["zur Verfügung stellen", "bereitstellen", "hizmete sunmak"], ["eine Entscheidung treffen", "entscheiden", "karar vermek"], ["Kritik üben an", "kritisieren", "eleştirmek"], ["Bezug nehmen auf", "sich beziehen auf", "atıfta bulunmak"], ["in Frage stellen", "bezweifeln", "sorgulamak"]]]],
  ex: [
    ["Das Problem wurde zur Sprache gebracht.", "Sorun gündeme getirildi.", "Edilgen."],
    ["Das Problem kam in der Sitzung zur Sprache.", "Sorun toplantıda gündeme geldi.", "kommen: süreç."],
    ["Das neue Gesetz tritt am 1. Mai in Kraft.", "Yeni yasa 1 Mayıs'ta yürürlüğe giriyor.", "in Kraft treten."],
    ["Die Regierung setzt die Regelung außer Kraft.", "Hükümet düzenlemeyi yürürlükten kaldırıyor.", "außer Kraft setzen."],
    ["Sie können die Beratung kostenlos in Anspruch nehmen.", "Danışmanlıktan ücretsiz yararlanabilirsiniz.", "in Anspruch nehmen."],
    ["Die Firma stellt den Mitarbeitern Laptops zur Verfügung.", "Şirket çalışanlara dizüstü bilgisayar sağlıyor.", "zur Verfügung stellen."],
    ["Für Fragen stehe ich Ihnen gern zur Verfügung.", "Sorularınız için memnuniyetle hazırım.", "zur Verfügung stehen."],
    ["Der Ausschuss hat noch keine Entscheidung getroffen.", "Komisyon henüz karar vermedi.", "Entscheidung treffen."],
    ["Die Opposition übte scharfe Kritik an dem Plan.", "Muhalefet planı sert eleştirdi.", "Kritik üben an."],
    ["Ich nehme Bezug auf Ihr Schreiben vom 3. März.", "3 Mart tarihli yazınıza atıfta bulunuyorum.", "Bezug nehmen auf."]
  ],
  cmp: [
    ["Etken / süreç", [["Er brachte das Thema zur Sprache.", "Konuyu gündeme getirdi."], ["Das Thema kam zur Sprache.", "Konu gündeme geldi."]], "bringen (fail var) / kommen (süreç)."],
    ["Kalıp / tek fiil", [["Wir müssen eine Entscheidung treffen.", "Bir karar vermemiz gerekiyor."], ["Wir müssen entscheiden.", "Karar vermemiz gerekiyor."]], "Anlam aynı; kalıp daha resmî."]
  ],
  err: [
    ["Das Gesetz kommt am 1. Mai in Kraft.", "Das Gesetz tritt am 1. Mai in Kraft.", "Sabit fiil: treten."],
    ["Eine Entscheidung machen", "Eine Entscheidung treffen", "Sabit fiil: treffen."],
    ["Kritik üben über den Plan", "Kritik üben an dem Plan", "Sabit edat: an."],
    ["Ich nehme Bezug zu Ihrem Schreiben.", "Ich nehme Bezug auf Ihr Schreiben.", "Bezug nehmen auf + Akk."]
  ],
  mem: [["rule", "Kalıbı bütün olarak öğren: isim + edat + sabit fiil."], ["tip", "bringen/setzen/stellen = biri yapar; kommen/treten/stehen = olur, durur."]],
  q: [
    mc("„Das Gesetz ___ am 1. Mai in Kraft.“", ["tritt", "kommt", "stellt"], 0, "in Kraft treten."),
    mc("„eine Entscheidung ___“", ["treffen", "machen", "geben"], 0, "Sabit fiil."),
    mc("„Das Thema kam zur Sprache.“ ne demektir?", ["Konu gündeme geldi.", "Konu dile çevrildi.", "Konu reddedildi."], 0, "zur Sprache kommen."),
    gap("Sie können die Beratung kostenlos in ___ nehmen.", "isim", ["Anspruch"], "in Anspruch nehmen."),
    gap("Die Firma stellt Laptops zur ___.", "isim", ["Verfügung"], "zur Verfügung stellen."),
    gap("Die Opposition übte Kritik ___ dem Plan.", "edat", ["an"], "Kritik üben an."),
    gap("Ich nehme Bezug ___ Ihr Schreiben.", "edat", ["auf"], "Bezug nehmen auf."),
    ord("Sıraya koy: Sorun gündeme getirildi.", ["Das", "Problem", "wurde", "zur", "Sprache", "gebracht"], ["Das Problem wurde zur Sprache gebracht."], "Edilgen."),
    tr("Tek fiille sadeleştir.", "Die Opposition übte scharfe Kritik an dem Plan.", ["Die Opposition kritisierte den Plan scharf.", "Die Opposition hat den Plan scharf kritisiert."], "kritisieren."),
    tr("Süreç anlamlı çiftine dönüştür (kommen ile).", "Man brachte das Thema zur Sprache.", ["Das Thema kam zur Sprache."], "bringen → kommen."),
    tr("İsim-fiil kalıbıyla resmîleştir.", "Wir haben noch nicht entschieden.", ["Wir haben noch keine Entscheidung getroffen."], "Entscheidung treffen."),
    fix("Das Gesetz kommt am 1. Mai in Kraft.", ["Das Gesetz tritt am 1. Mai in Kraft."], "treten."),
    tl("Sorularınız için memnuniyetle hazırım.", ["Für Fragen stehe ich Ihnen gern zur Verfügung.", "Bei Fragen stehe ich Ihnen gern zur Verfügung.", "Für Rückfragen stehe ich Ihnen gern zur Verfügung."], "zur Verfügung stehen.")
  ],
  prod: [
    ["writing", "Bir kurumun duyurusunu yaz (en az dört isim-fiil kalıbı).", "Ab dem 1. Juli tritt die neue Hausordnung in Kraft. Allen Mietern wird ein Schlüssel zur Verfügung gestellt. Wer Hilfe in Anspruch nehmen möchte, wendet sich an die Verwaltung. Eine endgültige Entscheidung über die Parkplätze wird im Herbst getroffen.", "1 Temmuz'dan itibaren yeni site yönetmeliği yürürlüğe giriyor. Bütün kiracılara bir anahtar verilecek. Yardım almak isteyen yönetime başvurur. Otoparklar hakkında kesin karar sonbaharda verilecek.", ["Doğru sabit fiil", "Doğru edat", "Resmî ton"]],
    ["speaking", "Bu duyuruyu bir komşuna günlük dille anlat (kalıpsız).", "Ab Juli gilt eine neue Hausordnung. Jeder bekommt einen Schlüssel. Wenn du Hilfe brauchst, frag die Verwaltung. Über die Parkplätze entscheiden sie im Herbst.", "Temmuz'dan itibaren yeni bir yönetmelik geçerli. Herkes bir anahtar alıyor. Yardıma ihtiyacın olursa yönetime sor. Otoparklar hakkında sonbaharda karar verecekler.", ["Sadeleştirme", "Anlam korunmuş", "Doğal ton"]]
  ],
  rev: [["recall", "Yeni yasa 1 Mayıs'ta yürürlüğe giriyor.", "Das neue Gesetz tritt am 1. Mai in Kraft."], ["recognition", "Danışmanlıktan yararlanabilirsiniz (isim-fiil kalıbıyla).", "Sie können die Beratung in Anspruch nehmen."], ["production", "Sorun gündeme getirildi.", "Das Problem wurde zur Sprache gebracht."], ["contrast", "Konuyu gündeme getirdi / Konu gündeme geldi", "Er brachte das Thema zur Sprache. / Das Thema kam zur Sprache."]]
});

L({ id: "C1-14", cv: 4, related: ["B2-28", "B2-25", "C1-15"], src: "Konnektoren",
  sub: ["zumal: ek ve güçlendirici neden", "insofern / insofern als: sınırlayıcı onay", "indessen / indes: oysa, bu arada", "demgegenüber / hingegen: karşıtlık", "mithin / folglich / somit: sonuç", "zwar … aber / doch: ödünleme"],
  goals: ["İleri bağlayıcıları mantıksal ilişkilerine göre seçer.", "Bağlaç (fiil sonda) ile bağlayıcı zarf (V2) ayrımını uygular.", "Yakın anlamlı bağlayıcılar arasındaki nüansı (zumal ↔ weil, mithin ↔ deshalb) açıklar."],
  rules: [
    ["Söz dizimi", "zumal, insofern … als, wohingegen: yan cümle bağlacı (fiil sonda): Das stimmt insofern, als die Zahlen bestätigt wurden. indessen, demgegenüber, mithin, insofern, gleichwohl: zarf (V2): Gleichwohl blieb die Frage offen.", "…, zumal es spät ist. · Mithin ist der Vertrag ungültig.", "indessen yan cümle bağlacı olarak da kullanılabilir (eski/resmî)."],
    ["Nüans", "zumal: zaten var olan bir nedene ek, güçlendirici neden. insofern: ‘bu açıdan’. demgegenüber: iki durum karşılaştırması. mithin: mantıksal sonuç (resmî).", "Wir sollten gehen, zumal es schon spät ist.", "zumal ≈ vor allem weil."],
    ["Ödünleme", "zwar … aber/doch: karşı görüşü kısmen kabul edip asıl görüşe geçmek.", "Das Angebot ist zwar günstig, aber die Qualität ist schlecht.", "Tartışma metinlerinde temel kalıp."]
  ],
  tables: [["Bağlayıcı ve ilişki", ["Bağlayıcı", "Tür", "İlişki", "Türkçe"], [["zumal", "bağlaç", "ek neden", "hele ki, üstelik … olduğu için"], ["insofern als", "bağlaç", "sınırlama", "… olması bakımından"], ["insofern", "zarf", "sınırlı onay", "bu açıdan"], ["indessen", "zarf", "karşıtlık/zaman", "oysa, bu arada"], ["demgegenüber", "zarf", "karşılaştırma", "buna karşılık"], ["mithin", "zarf", "sonuç", "dolayısıyla"], ["gleichwohl", "zarf", "ödünleme", "buna rağmen"]]]],
  ex: [
    ["Wir sollten gehen, zumal es schon spät ist.", "Üstelik geç olduğu için gitmeliyiz.", "zumal: ek neden."],
    ["Insofern hast du recht.", "Bu açıdan haklısın.", "insofern: sınırlı onay."],
    ["Der Plan ist insofern problematisch, als er zu teuer ist.", "Plan, çok pahalı olması bakımından sorunlu.", "insofern … als."],
    ["Die Mieten steigen. Die Löhne bleiben indessen gleich.", "Kiralar artıyor. Ücretler ise aynı kalıyor.", "indessen: karşıtlık."],
    ["In der Stadt ist es laut, demgegenüber ist es auf dem Land ruhig.", "Şehir gürültülü; buna karşılık kırsal sakin.", "demgegenüber."],
    ["Die Frist ist abgelaufen; mithin ist der Antrag ungültig.", "Süre doldu; dolayısıyla başvuru geçersiz.", "mithin: sonuç."],
    ["Das Angebot ist zwar günstig, aber die Qualität ist schlecht.", "Teklif ucuz ama kalite kötü.", "zwar … aber."],
    ["Der Einwand ist berechtigt; gleichwohl halten wir an dem Plan fest.", "İtiraz haklı; buna rağmen plana bağlı kalıyoruz.", "gleichwohl."],
    ["Sie arbeitet viel, wohingegen er kaum etwas tut.", "Kadın çok çalışıyor, oysa adam neredeyse hiçbir şey yapmıyor.", "wohingegen: bağlaç."],
    ["Es regnete; folglich wurde das Spiel abgesagt.", "Yağmur yağdı; bu yüzden maç iptal edildi.", "folglich."]
  ],
  cmp: [
    ["zumal / weil", [["Ich bleibe zu Hause, weil ich krank bin.", "Hasta olduğum için evde kalıyorum."], ["Ich bleibe zu Hause, zumal ich auch noch krank bin.", "Üstelik bir de hasta olduğum için evde kalıyorum."]], "zumal ek ve güçlendirici neden."],
    ["mithin / deshalb", [["Es war spät, deshalb gingen wir.", "Geç olmuştu, bu yüzden gittik."], ["Die Bedingung ist erfüllt; mithin gilt der Vertrag.", "Koşul yerine geldi; dolayısıyla sözleşme geçerli."]], "mithin resmî ve mantıksal çıkarım."]
  ],
  err: [
    ["Wir sollten gehen, zumal es ist schon spät.", "Wir sollten gehen, zumal es schon spät ist.", "zumal: fiil sonda."],
    ["Mithin der Vertrag ist ungültig.", "Mithin ist der Vertrag ungültig.", "Zarf + V2."],
    ["Das ist zwar gut, und es ist teuer.", "Das ist zwar gut, aber es ist teuer.", "zwar … aber/doch."],
    ["Der Plan ist problematisch insofern, als er teuer ist. (yazı dilinde)", "Der Plan ist insofern problematisch, als er teuer ist.", "Yaygın sıra: insofern Mittelfeld'de, als-cümlesi Nachfeld'de. insofern'in sıfattan sonra gelmesi ağır durur.", "style"]
  ],
  mem: [["rule", "Bağlaç (fiil sonda): zumal, wohingegen, insofern als. Zarf (V2): mithin, demgegenüber, gleichwohl, indessen."], ["tip", "zumal'ı 'üstelik … olduğu için' diye çevir."]],
  q: [
    mc("„Wir bleiben hier, ___ es draußen stürmt.“ (üstelik … olduğu için)", ["zumal", "mithin", "demgegenüber"], 0, "zumal."),
    mc("„Die Frist ist abgelaufen; ___ ist der Antrag ungültig.“", ["mithin", "zumal", "obwohl"], 0, "Sonuç."),
    mc("„Insofern hast du recht.“ ne demektir?", ["Bu açıdan haklısın.", "Asla haklı değilsin.", "Bu yüzden haksızsın."], 0, "Sınırlı onay."),
    gap("Das Angebot ist ___ günstig, aber die Qualität ist schlecht.", "parçacık", ["zwar"], "zwar … aber."),
    gap("Der Plan ist insofern problematisch, ___ er zu teuer ist.", "bağlaç", ["als"], "insofern … als."),
    gap("In der Stadt ist es laut, ___ ist es auf dem Land ruhig. (buna karşılık)", "zarf", ["demgegenüber", "hingegen", "dagegen"], "Karşılaştırma."),
    gap("Der Einwand ist berechtigt; ___ bleibt die Entscheidung bestehen. (buna rağmen)", "zarf", ["gleichwohl", "dennoch", "trotzdem", "nichtsdestotrotz", "nichtsdestoweniger"], "Ödünleme."),
    ord("Sıraya koy: Süre doldu; dolayısıyla başvuru geçersiz.", ["Die", "Frist", "ist", "abgelaufen", "mithin", "ist", "der", "Antrag", "ungültig"], ["Die Frist ist abgelaufen, mithin ist der Antrag ungültig."], "mithin + V2."),
    tr("zumal ile birleştir.", "Wir sollten gehen. Es ist außerdem schon spät.", ["Wir sollten gehen, zumal es schon spät ist."], "zumal: fiil sonda."),
    tr("zwar … aber ile birleştir.", "Die Wohnung ist schön. Sie ist aber sehr teuer.", ["Die Wohnung ist zwar schön, aber sie ist sehr teuer.", "Die Wohnung ist zwar schön, aber sehr teuer.", "Die Wohnung ist zwar schön, doch sie ist sehr teuer.", "Die Wohnung ist zwar schön, doch sehr teuer.", "Zwar ist die Wohnung schön, aber sie ist sehr teuer."], "Ödünleme."),
    fix("Wir sollten gehen, zumal es ist schon spät.", ["Wir sollten gehen, zumal es schon spät ist."], "Fiil sonda."),
    fix("Mithin der Vertrag ist ungültig.", ["Mithin ist der Vertrag ungültig."], "V2."),
    tl("Bu açıdan haklısın.", ["Insofern hast du recht.", "In dieser Hinsicht hast du recht.", "Insofern haben Sie recht."], "insofern.")
  ],
  prod: [
    ["writing", "Bir tartışma paragrafı yaz: karşı görüşü kabul et, kendi görüşünü savun, sonuç çıkar (en az dört ileri bağlayıcı).", "Homeoffice spart zwar Zeit, aber es fehlt der persönliche Kontakt. Insofern ist es nicht für alle geeignet. Demgegenüber bietet das Büro mehr Austausch, zumal viele Probleme im Gespräch schneller gelöst werden. Mithin ist ein Mischmodell sinnvoll.", "Evden çalışma zaman kazandırır ama kişisel temas eksik kalır. Bu açıdan herkese uygun değildir. Buna karşılık ofis daha çok etkileşim sunar, üstelik birçok sorun konuşarak daha hızlı çözülür. Dolayısıyla karma bir model mantıklıdır.", ["Doğru bağlayıcı", "Söz dizimi", "Mantıksal akış"]],
    ["speaking", "Bir arkadaşının önerisine kısmen katıl, sonra itiraz et (zwar … aber, insofern, zumal).", "Du hast zwar recht, dass der Kurs günstig ist. Insofern ist er interessant. Aber ich nehme ihn nicht, zumal er sehr früh am Morgen ist.", "Kursun ucuz olduğu konusunda haklısın. Bu açıdan ilginç. Ama almayacağım, üstelik sabah çok erken.", ["Ödünleme", "zumal", "Akıcılık"]]
  ],
  rev: [["recall", "Üstelik geç olduğu için gitmeliyiz.", "Wir sollten gehen, zumal es schon spät ist."], ["recognition", "Dolayısıyla başvuru geçersiz (resmî sonuç).", "Mithin ist der Antrag ungültig."], ["production", "Bu açıdan haklısın.", "Insofern hast du recht."], ["contrast", "Hasta olduğum için evde kalıyorum / Üstelik bir de hasta olduğum için evde kalıyorum", "Ich bleibe zu Hause, weil ich krank bin. / Ich bleibe zu Hause, zumal ich auch noch krank bin."]]
});

L({ id: "C1-15", cv: 4, related: ["B2-21", "C1-14", "C1-17"], src: "Restriktivsätze",
  sub: ["soweit / sofern: … olduğu sürece/ölçüde", "es sei denn: … olmadıkça", "außer wenn / außer dass", "insofern als: … olması bakımından", "nur dass: tek fark … olması"],
  goals: ["Sınırlama ve istisna bildiren bağlaçları anlamlarına göre seçer.", "es sei denn'in ana cümle düzenini (V2) ve diğer bağlaçların fiil sonda yapısını uygular.", "Bir kuralı istisnasıyla birlikte resmî ve günlük üslupta ifade eder."],
  rules: [
    ["soweit / sofern", "Koşul ya da sınır: … olduğu sürece/ölçüde. Fiil sonda.", "Soweit ich weiß, ist er im Urlaub. · Sofern nichts dazwischenkommt, komme ich.", "soweit bilgi sınırı için sık: soweit ich weiß."],
    ["es sei denn", "İstisna: … olmadıkça. Ardından ana cümle düzeni (V2) ya da dass-cümlesi gelir.", "Ich komme morgen, es sei denn, ich werde krank.", "= außer wenn ich krank werde."],
    ["außer wenn / nur dass", "außer wenn: koşullu istisna. nur dass: bir farkı belirtir.", "Das Hotel war schön, nur dass es laut war.", "nur dass: olumlu bir yargıyı sınırlar."]
  ],
  tables: [["Bağlaç ve dizilim", ["Bağlaç", "Dizilim", "Örnek"], [["soweit", "fiil sonda", "soweit ich weiß"], ["sofern", "fiil sonda", "sofern es möglich ist"], ["es sei denn", "V2 (ya da dass)", "es sei denn, es regnet"], ["außer wenn", "fiil sonda", "außer wenn es regnet"], ["nur dass", "fiil sonda", "nur dass es teuer ist"], ["insofern als", "fiil sonda", "insofern als er recht hat"]]]],
  ex: [
    ["Ich komme morgen, es sei denn, ich werde krank.", "Hasta olmadığım sürece yarın geleceğim.", "es sei denn + V2."],
    ["Soweit ich weiß, ist er im Urlaub.", "Bildiğim kadarıyla tatilde.", "soweit: bilgi sınırı."],
    ["Sofern nichts dazwischenkommt, beginnen wir um neun.", "Bir aksilik olmazsa dokuzda başlarız.", "sofern: koşul."],
    ["Wir fahren am Wochenende ans Meer, außer wenn es regnet.", "Yağmur yağmadıkça hafta sonu denize gidiyoruz.", "außer wenn."],
    ["Das Hotel war schön, nur dass es sehr laut war.", "Otel güzeldi, yalnız çok gürültülüydü.", "nur dass."],
    ["Die Regel gilt für alle, es sei denn, es liegt ein Attest vor.", "Rapor yoksa kural herkes için geçerlidir.", "Resmî istisna."],
    ["Soweit es die Zeit erlaubt, beantworten wir auch Fragen.", "Zaman elverdiği ölçüde soruları da yanıtlarız.", "soweit: ölçü."],
    ["Er hat recht, insofern als die Kosten wirklich hoch sind.", "Masrafların gerçekten yüksek olması bakımından haklı.", "insofern als."],
    ["Sofern Sie Fragen haben, melden Sie sich bitte.", "Sorunuz olursa lütfen bize ulaşın.", "Resmî koşul."],
    ["Ich trinke keinen Kaffee, außer wenn ich sehr müde bin.", "Çok yorgun olmadıkça kahve içmem.", "İstisna."]
  ],
  cmp: [
    ["es sei denn / wenn … nicht", [["Ich komme, es sei denn, es regnet.", "Yağmur yağmadıkça gelirim."], ["Ich komme, wenn es nicht regnet.", "Yağmur yağmazsa gelirim."]], "Anlam yakın; es sei denn istisnayı vurgular."],
    ["soweit / sofern", [["Soweit ich informiert bin, ist das richtig.", "Bilgim olduğu kadarıyla doğru."], ["Sofern das richtig ist, ändern wir den Plan.", "Bu doğruysa planı değiştiririz."]], "soweit: ölçü/sınır; sofern: koşul."]
  ],
  err: [
    ["Ich komme, es sei denn, ich krank werde.", "Ich komme, es sei denn, ich werde krank.", "es sei denn'den sonra V2."],
    ["Soweit ich weiß es, …", "Soweit ich es weiß, … / Soweit ich weiß, …", "soweit: fiil sonda."],
    ["Das Hotel war schön, nur dass es war laut.", "Das Hotel war schön, nur dass es laut war.", "nur dass: fiil sonda."],
    ["Es sei denn regnet es, wir kommen.", "Wir kommen, es sei denn, es regnet.", "es sei denn ana cümleden sonra gelir."]
  ],
  mem: [["rule", "es sei denn = '… olmadıkça / -mazsa', ardından düz cümle (V2): Ich fahre morgen, es sei denn, ich werde krank = Hastalanmazsam yarın giderim. dass ile de olur: …, es sei denn, dass jemand widerspricht."], ["tip", "Soweit ich weiß = Bildiğim kadarıyla: hazır kalıp."]],
  q: [
    mc("„Ich komme, ___ ich werde krank.“", ["es sei denn,", "sofern", "außer dass"], 0, "es sei denn + V2."),
    mc("„Soweit ich weiß, …“ ne demektir?", ["Bildiğim kadarıyla …", "Bilmediğim için …", "Bilsem de …"], 0, "Bilgi sınırı."),
    mc("„Das Essen war gut, nur dass es kalt war.“ — nur dass ne yapar?", ["Olumlu yargıyı bir farkla sınırlar.", "Neden bildirir.", "Sonuç bildirir."], 0, "nur dass."),
    gap("Ich komme morgen, es sei ___, ich werde krank.", "sözcük", ["denn"], "es sei denn."),
    gap("___ nichts dazwischenkommt, beginnen wir um neun. (koşul)", "bağlaç", ["Sofern", "Wenn", "Falls", "Soweit"], "sofern."),
    gap("Wir fahren ans Meer, außer ___ es regnet.", "bağlaç", ["wenn"], "außer wenn."),
    gap("___ es die Zeit erlaubt, beantworten wir Fragen. (ölçüde)", "bağlaç", ["Soweit", "Sofern"], "soweit."),
    ord("Sıraya koy: Bildiğim kadarıyla tatilde.", ["Soweit", "ich", "weiß", "ist", "er", "im", "Urlaub"], ["Soweit ich weiß, ist er im Urlaub."], "soweit-cümlesi Vorfeld'de (fiil sonda), ardından çekimli fiil: ist."),
    tr("es sei denn ile yeniden yaz.", "Ich komme, wenn es nicht regnet.", ["Ich komme, es sei denn, es regnet.", "Ich komme, es sei denn, dass es regnet."], "es sei denn + V2."),
    tr("nur dass ile birleştir.", "Die Wohnung ist toll. Allerdings ist sie zu klein.", ["Die Wohnung ist toll, nur dass sie zu klein ist."], "nur dass."),
    fix("Ich komme, es sei denn, ich krank werde.", ["Ich komme, es sei denn, ich werde krank."], "V2."),
    fix("Das Hotel war schön, nur dass es war laut.", ["Das Hotel war schön, nur dass es laut war."], "Fiil sonda."),
    tl("Çok yorgun olmadıkça kahve içmem.", ["Ich trinke keinen Kaffee, außer wenn ich sehr müde bin.", "Ich trinke keinen Kaffee, es sei denn, ich bin sehr müde."], "außer wenn / es sei denn.")
  ],
  prod: [
    ["writing", "Bir kursun katılım kurallarını istisnalarıyla yaz (en az dört farklı bağlaç).", "Die Teilnahme ist Pflicht, es sei denn, Sie legen ein Attest vor. Sofern Sie verhindert sind, melden Sie sich bitte vorher. Soweit es möglich ist, werden versäumte Stunden nachgeholt. Der Kurs findet immer statt, außer wenn weniger als fünf Personen kommen.", "Rapor sunmadıkça katılım zorunludur. Katılamayacaksanız lütfen önceden bildirin. Mümkün olduğu ölçüde kaçırılan dersler telafi edilir. Beş kişiden az gelmedikçe kurs her zaman yapılır.", ["Bağlaç anlamı", "Dizilim", "Resmî ton"]],
    ["speaking", "Hafta sonu planını istisnalarıyla anlat.", "Am Samstag gehe ich wandern, es sei denn, es regnet. Soweit ich weiß, kommt Ayşe mit. Das wird schön, nur dass wir sehr früh aufstehen müssen.", "Cumartesi yürüyüşe gidiyorum, yağmur yağmadıkça. Bildiğim kadarıyla Ayşe de geliyor. Güzel olacak, yalnız çok erken kalkmamız gerekiyor.", ["es sei denn", "soweit", "nur dass"]]
  ],
  rev: [["recall", "Hasta olmadığım sürece yarın geleceğim.", "Ich komme morgen, es sei denn, ich werde krank."], ["recognition", "Bildiğim kadarıyla tatilde.", "Soweit ich weiß, ist er im Urlaub."], ["production", "Otel güzeldi, yalnız çok gürültülüydü.", "Das Hotel war schön, nur dass es sehr laut war."], ["contrast", "Bilgim olduğu kadarıyla doğru / Bu doğruysa planı değiştiririz", "Soweit ich informiert bin, ist das richtig. / Sofern das richtig ist, ändern wir den Plan."]]
});

L({ id: "C1-16", cv: 4, related: ["B2-18", "B2-28", "C1-23"], src: "Weiterführende Relativsätze",
  sub: ["was: bütün önermeye gönderme", "weshalb / weswegen: … yüzünden", "wodurch / womit / worüber: wo(r) + edat", "virgül ve fiil sonda", "bağımsız cümleyle karşılaştırma"],
  goals: ["Önceki cümlenin tamamına gönderme yapan ilgi cümlelerini kurar.", "Edat gerektiren fiillerde wo(r) + edat biçimini doğru seçer.", "Bu yapıları iki ayrı cümleyle (das, deshalb) karşılaştırır."],
  rules: [
    ["was", "Gönderilen şey bir isim değil, bütün bir önermedir.", "Er kam zu spät, was mich ärgerte.", "das mich ärgerte yanlış: das bir isme gönderir."],
    ["weshalb / weswegen", "Önceki olgunun sonucunu bildirir: … ve bu yüzden.", "Der Zug fiel aus, weshalb wir ein Taxi nahmen.", "Fiil sonda."],
    ["wo(r) + edat", "Edatlı fiillerde: worüber (sich freuen über), wodurch, womit, woran.", "Sie hat bestanden, worüber sich alle freuten.", "Ünlüyle başlayan edatta r eklenir: worauf, woran."]
  ],
  tables: [["Seçim", ["Fiil/ilişki", "İlgi sözcüğü", "Örnek"], [["Nom./Akk.", "was", "…, was niemand verstand."], ["neden-sonuç", "weshalb / weswegen", "…, weshalb wir gingen."], ["sich freuen über", "worüber", "…, worüber ich mich freute."], ["durch (yöntem)", "wodurch", "…, wodurch Kosten sanken."], ["rechnen mit", "womit", "…, womit niemand gerechnet hatte."], ["denken an", "woran", "…, woran ich nicht gedacht hatte."]]]],
  ex: [
    ["Er kam zu spät, was mich ärgerte.", "Geç geldi; bu beni kızdırdı.", "was: önermeye."],
    ["Der Zug fiel aus, weshalb wir ein Taxi nehmen mussten.", "Tren iptal oldu, bu yüzden taksiye binmek zorunda kaldık.", "weshalb."],
    ["Sie hat die Prüfung bestanden, worüber sich alle freuten.", "Sınavı geçti; buna herkes sevindi.", "worüber."],
    ["Die Firma automatisierte die Produktion, wodurch die Kosten sanken.", "Şirket üretimi otomatikleştirdi, böylece maliyetler düştü.", "wodurch."],
    ["Er gewann das Spiel, womit niemand gerechnet hatte.", "Maçı kazandı; bunu kimse beklemiyordu.", "womit."],
    ["Ich habe den Schlüssel vergessen, woran ich erst an der Tür dachte.", "Anahtarı unuttum; bunu ancak kapıda fark ettim.", "woran."],
    ["Es regnete den ganzen Tag, weswegen das Fest ausfiel.", "Bütün gün yağmur yağdı, bu nedenle şenlik iptal oldu.", "weswegen."],
    ["Sie spricht fünf Sprachen, was sehr beeindruckend ist.", "Beş dil konuşuyor, ki bu çok etkileyici.", "was + değerlendirme."],
    ["Man hat den Termin verschoben, was ich nicht verstehe.", "Randevu ertelendi; bunu anlamıyorum.", "was: Akk. görevinde."],
    ["Er hat sich entschuldigt, wofür ich ihm dankbar bin.", "Özür diledi; bunun için ona minnettarım.", "wofür."]
  ],
  cmp: [
    ["İlgi cümlesi / iki cümle", [["Er kam zu spät, was mich ärgerte.", "Geç geldi, ki bu beni kızdırdı."], ["Er kam zu spät. Das ärgerte mich.", "Geç geldi. Bu beni kızdırdı."]], "İlgi cümlesi bağlantıyı sıkılaştırır."],
    ["das / was", [["Er kaufte ein Auto, das sehr teuer war.", "Çok pahalı olan bir araba aldı (araba pahalı)."], ["Er kaufte ein Auto, was mich überraschte.", "Bir araba aldı, ki bu beni şaşırttı (satın alma olayı)."]], "das isme, was önermeye."]
  ],
  err: [
    ["Er kam zu spät, das mich ärgerte.", "Er kam zu spät, was mich ärgerte.", "Önermeye was."],
    ["Sie hat bestanden, über was sich alle freuten.", "Sie hat bestanden, worüber sich alle freuten.", "Yazı dilinde wo(r) + edat.", "style"],
    ["Der Zug fiel aus, weshalb nahmen wir ein Taxi.", "Der Zug fiel aus, weshalb wir ein Taxi nahmen.", "Fiil sonda."],
    ["Er gewann, womit niemand rechnete damit.", "Er gewann, womit niemand rechnete.", "Edat tekrarlanmaz."]
  ],
  mem: [["rule", "Bütün cümleye gönderme: was. Edat varsa: wo(r) + edat. Sonuç: weshalb."], ["tip", "Türkçede 'ki bu …' ile çevirmeyi dene."]],
  q: [
    mc("„Er kam zu spät, ___ mich ärgerte.“", ["was", "das", "der"], 0, "Önermeye was."),
    mc("„Sie hat bestanden, ___ sich alle freuten.“", ["worüber", "was", "über das"], 0, "sich freuen über."),
    mc("„Der Zug fiel aus, ___ wir ein Taxi nahmen.“", ["weshalb", "deshalb", "obwohl"], 0, "İlgi bağlacı, fiil sonda."),
    gap("Er gewann das Spiel, ___ niemand gerechnet hatte. (rechnen mit)", "ilgi sözcüğü", ["womit"], "womit."),
    gap("Die Firma automatisierte die Produktion, ___ die Kosten sanken. (durch …)", "ilgi sözcüğü", ["wodurch"], "wodurch."),
    gap("Er hat sich entschuldigt, ___ ich ihm dankbar bin. (dankbar für)", "ilgi sözcüğü", ["wofür"], "wofür."),
    gap("Sie spricht fünf Sprachen, ___ beeindruckend ist.", "ilgi sözcüğü", ["was"], "was."),
    ord("Sıraya koy: Geç geldi; bu beni kızdırdı.", ["Er", "kam", "zu", "spät", "was", "mich", "ärgerte"], ["Er kam zu spät, was mich ärgerte."], "was + fiil sonda."),
    tr("weshalb ile birleştir.", "Es regnete. Deshalb fiel das Fest aus.", ["Es regnete, weshalb das Fest ausfiel.", "Es regnete, weswegen das Fest ausfiel."], "weshalb."),
    tr("worüber ile birleştir.", "Sie hat die Stelle bekommen. Darüber freut sie sich sehr.", ["Sie hat die Stelle bekommen, worüber sie sich sehr freut."], "darüber → worüber."),
    fix("Er kam zu spät, das mich ärgerte.", ["Er kam zu spät, was mich ärgerte."], "was."),
    fix("Der Zug fiel aus, weshalb nahmen wir ein Taxi.", ["Der Zug fiel aus, weshalb wir ein Taxi nahmen."], "Fiil sonda."),
    tl("Maçı kazandı; bunu kimse beklemiyordu (womit ile).", ["Er gewann das Spiel, womit niemand gerechnet hatte.", "Er hat das Spiel gewonnen, womit niemand gerechnet hatte."], "womit.")
  ],
  prod: [
    ["writing", "Kötü geçen bir günü anlat; olayları ilgi cümleleriyle bağla (en az dört farklı ilgi sözcüğü).", "Mein Wecker klingelte nicht, weshalb ich zu spät kam. Der Chef sagte nichts, was mich überraschte. Dann stürzte der Computer ab, wodurch alle Daten verloren gingen. Am Abend rief meine Freundin an, worüber ich mich sehr freute.", "Çalar saatim çalmadı, bu yüzden geç kaldım. Müdür bir şey söylemedi, ki bu beni şaşırttı. Sonra bilgisayar çöktü, böylece bütün veriler kayboldu. Akşam kız arkadaşım aradı, buna çok sevindim.", ["İlgi sözcüğü seçimi", "Fiil sonda", "Bağlantı"]],
    ["speaking", "Bir haberi yorumla: olayı söyle, sonra was/worüber ile değerlendir.", "Die Stadt baut einen neuen Park, was ich toll finde. Es gibt aber weniger Parkplätze, worüber sich viele Leute ärgern.", "Belediye yeni bir park yapıyor, ki bunu harika buluyorum. Ama daha az park yeri var, buna birçok kişi kızıyor.", ["was / worüber", "Değerlendirme", "Akıcılık"]]
  ],
  rev: [["recall", "Geç geldi; bu beni kızdırdı.", "Er kam zu spät, was mich ärgerte."], ["recognition", "Tren iptal oldu, bu yüzden taksiye bindik (ilgi bağlacıyla).", "Der Zug fiel aus, weshalb wir ein Taxi nahmen."], ["production", "Sınavı geçti; buna herkes sevindi.", "Sie hat die Prüfung bestanden, worüber sich alle freuten."], ["contrast", "Çok pahalı olan bir araba aldı / Bir araba aldı, ki bu beni şaşırttı", "Er kaufte ein Auto, das sehr teuer war. / Er kaufte ein Auto, was mich überraschte."]]
});
