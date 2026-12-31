// C1-07 … C1-11
L({ id: "C1-07", cv: 4, related: ["B2-04", "B2-05", "C1-10"], src: "Konjunktiv II",
  sub: ["gerçek dışı koşul (şimdi/geçmiş)", "olasılık ve varsayım (es wäre denkbar)", "nezaket ve mesafe (Ich hätte eine Frage)", "sentetik biçim / würde + mastar", "als ob / als + Konj. II, beinahe/fast + Konj. II"],
  goals: ["Konj. II'nin koşul, olasılık, nezaket ve mesafe işlevlerini ayırt eder.", "Sentetik biçim ile würde + mastar arasında üsluba göre seçim yapar.", "Geçmiş gerçek dışı durumları (hätte/wäre + Partizip II) doğru kurar."],
  rules: [
    ["Biçimler", "Sentetik: wäre, hätte, käme, ginge, wüsste; modal fiiller. Diğerlerinde çoğunlukla würde + mastar.", "Wenn ich Zeit hätte, käme ich. · …, würde ich kommen.", "Eski sentetik biçimler (hülfe, stürbe) yazıda bile nadir."],
    ["Geçmiş", "hätte/wäre + Partizip II; modal fiille hätte + iki mastar.", "Wenn du angerufen hättest, wäre ich gekommen. · Du hättest anrufen sollen.", "Pişmanlık ve eleştiri de bildirir."],
    ["Olasılık ve mesafe", "Kesin olmayan, temkinli ifadeler: es wäre möglich, man könnte sagen, ich würde meinen.", "Es wäre denkbar, dass sich die Lage ändert.", "Akademik ve diplomatik dilde yaygın."],
    ["Kıl payı", "beinahe / fast + Konjunktiv II der Vergangenheit: neredeyse olacaktı ama olmadı (Ich hätte beinahe den Zug verpasst). Indikativ de aynı anlamı verebilir: Ich habe den Zug fast verpasst.", "Ich hätte beinahe den Zug verpasst.", "Gerçekte olmadı."]
  ],
  tables: [["İşlevler", ["İşlev", "Örnek", "Türkçe"], [["koşul", "Wenn es nicht regnete, gingen wir raus.", "Yağmur yağmasa dışarı çıkardık."], ["dilek", "Wenn ich nur mehr Zeit hätte!", "Keşke daha çok vaktim olsa!"], ["nezaket", "Hätten Sie kurz Zeit?", "Kısa bir vaktiniz var mı?"], ["olasılık", "Das könnte stimmen.", "Bu doğru olabilir."], ["benzetme", "Er tut, als wäre er krank.", "Hastaymış gibi davranıyor."], ["kıl payı", "Fast wäre ich gestürzt.", "Az kalsın düşecektim."]]]],
  ex: [
    ["Es wäre denkbar, dass sich die Lage ändert.", "Durumun değişmesi düşünülebilir.", "Temkinli varsayım."],
    ["Wenn ich mehr Zeit hätte, würde ich Spanisch lernen.", "Daha çok vaktim olsa İspanyolca öğrenirdim.", "Şimdi gerçek dışı."],
    ["Wenn du früher angerufen hättest, wäre ich gekommen.", "Daha erken arasaydın gelirdim.", "Geçmiş gerçek dışı."],
    ["Du hättest mir das früher sagen sollen.", "Bunu bana daha önce söylemeliydin.", "hätte + iki mastar: eleştiri."],
    ["Hätten Sie einen Moment Zeit?", "Bir dakikanız var mı?", "Nezaket."],
    ["Ich würde meinen, dass wir noch warten sollten.", "Bence biraz daha beklemeliyiz.", "Görüşü yumuşatma."],
    ["Er tut so, als ob er nichts wüsste.", "Hiçbir şey bilmiyormuş gibi davranıyor.", "als ob + Konj. II."],
    ["Er tut so, als wüsste er nichts.", "Hiçbir şey bilmiyormuş gibi davranıyor.", "als + V2 sırası."],
    ["Ich hätte beinahe den Zug verpasst.", "Az kalsın treni kaçırıyordum.", "Kıl payı."],
    ["An deiner Stelle würde ich das Angebot annehmen.", "Senin yerinde olsam teklifi kabul ederdim.", "Koşulsuz öneri."]
  ],
  cmp: [
    ["Indikativ / Konj. II (nezaket)", [["Haben Sie Zeit?", "Vaktiniz var mı?"], ["Hätten Sie vielleicht kurz Zeit?", "Acaba kısa bir vaktiniz olur mu?"]], "Konj. II ricayı yumuşatır."],
    ["Sentetik / würde", [["Wenn er käme, wäre ich froh.", "Gelse sevinirdim."], ["Wenn er kommen würde, würde ich mich freuen.", "Gelse sevinirdim."]], "Anlam aynı; sentetik biçim yazıda daha akıcı, iki würde ağır."]
  ],
  err: [
    ["Wenn ich Zeit hätte, ich würde kommen.", "Wenn ich Zeit hätte, würde ich kommen.", "Yan cümleden sonra ana cümlede fiil önce."],
    ["Wenn du angerufen hättest, würde ich gekommen.", "Wenn du angerufen hättest, wäre ich gekommen.", "Geçmiş: wäre + Partizip II."],
    ["Du hättest mir das sagen gesollt.", "Du hättest mir das sagen sollen.", "İkame mastarı: sollen."],
    ["Er tut so, als ob er wüsste nichts.", "Er tut so, als ob er nichts wüsste.", "als ob: fiil sonda."]
  ],
  mem: [["rule", "Şimdi: wäre, hätte, modalın Konj. II biçimi ya da würde + mastar (Ich wäre zu Hause. Ich hätte Zeit. Ich würde kommen). Geçmiş (Konjunktiv II der Vergangenheit): hätte/wäre + Partizip II (Ich wäre gekommen)."], ["tip", "Bir cümlede iki würde ağır olur; birini sentetik biçime çevir."]],
  q: [
    mc("„Daha erken arasaydın gelirdim.“", ["Wenn du früher angerufen hättest, wäre ich gekommen.", "Wenn du früher anriefst, kam ich.", "Wenn du früher angerufen hast, würde ich kommen."], 0, "Geçmiş gerçek dışı."),
    mc("„Ich hätte beinahe den Zug verpasst.“ ne anlatır?", ["Treni neredeyse kaçırıyordu ama kaçırmadı.", "Treni kaçırdı.", "Treni kaçırmak istiyor."], 0, "Kıl payı."),
    mc("Hangisi en kibar ricadır?", ["Könnten Sie mir vielleicht helfen?", "Helfen Sie mir!", "Sie helfen mir."], 0, "Konj. II + vielleicht."),
    gap("Es ___ denkbar, dass sich die Lage ändert. (sein)", "Konj. II", ["wäre"], "wäre."),
    gap("Du ___ mir das früher sagen sollen.", "yardımcı fiil", ["hättest"], "hätte + iki mastar."),
    gap("Er tut so, als ob er nichts ___. (wissen)", "Konj. II", ["wüsste"], "wüsste."),
    gap("___ Sie einen Moment Zeit? (haben, nezaket)", "Konj. II", ["Hätten"], "Nezaket."),
    ord("Sıraya koy: Senin yerinde olsam teklifi kabul ederdim.", ["An", "deiner", "Stelle", "würde", "ich", "das", "Angebot", "annehmen"], ["An deiner Stelle würde ich das Angebot annehmen."], "Zarf + V2."),
    tr("Geçmiş gerçek dışı koşula dönüştür.", "Weil es geregnet hat, sind wir zu Hause geblieben.", ["Wenn es nicht geregnet hätte, wären wir nicht zu Hause geblieben.", "Hätte es nicht geregnet, wären wir nicht zu Hause geblieben."], "Gerçeğin tersi."),
    tr("als ile (V2) yeniden yaz.", "Er tut so, als ob er krank wäre.", ["Er tut so, als wäre er krank."], "als + fiil hemen ardından."),
    tr("Sentetik biçime çevir.", "Wenn er kommen würde, würde ich mich freuen.", ["Wenn er käme, würde ich mich freuen.", "Wenn er käme, freute ich mich."], "kommen → käme."),
    fix("Wenn du angerufen hättest, würde ich gekommen.", ["Wenn du angerufen hättest, wäre ich gekommen."], "wäre + Partizip II."),
    tl("Bunu bana daha önce söylemeliydin.", ["Du hättest mir das früher sagen sollen.", "Du hättest mir das vorher sagen sollen.", "Das hättest du mir früher sagen sollen.", "Du hättest mir das eher sagen sollen."], "hätte + iki mastar.")
  ],
  prod: [
    ["writing", "Bir şirkete temkinli bir öneri e-postası yaz (olasılık, nezaket, koşul).", "Es wäre denkbar, die Öffnungszeiten am Samstag zu verlängern. Wenn mehr Kunden kämen, könnte sich der Aufwand lohnen. Hätten Sie Interesse an einem kurzen Gespräch?", "Cumartesi çalışma saatlerini uzatmak düşünülebilir. Daha çok müşteri gelse bu çabaya değebilir. Kısa bir görüşmeye ilginiz olur mu?", ["Konj. II işlevleri", "Doğru biçim", "Temkinli ton"]],
    ["speaking", "Geçmişte farklı yapsaydın neyin değişeceğini anlat (en az üç cümle).", "Wenn ich früher mit Deutsch angefangen hätte, wäre ich jetzt schon fertig. Ich hätte mehr sprechen sollen. Dann hätte ich weniger Angst gehabt.", "Almancaya daha erken başlasaydım şimdi bitirmiş olurdum. Daha çok konuşmalıydım. O zaman daha az korkardım.", ["Geçmiş Konj. II", "hätte + iki mastar", "Akıcılık"]]
  ],
  rev: [["recall", "Durumun değişmesi düşünülebilir.", "Es wäre denkbar, dass sich die Lage ändert."], ["recognition", "Az kalsın treni kaçırıyordum (kıl payı).", "Ich hätte beinahe den Zug verpasst."], ["production", "Hiçbir şey bilmiyormuş gibi davranıyor (als ile).", "Er tut so, als wüsste er nichts."], ["contrast", "Vaktiniz var mı? (doğrudan) / Acaba vaktiniz olur mu? (kibar)", "Haben Sie Zeit? / Hätten Sie Zeit?"]]
});

L({ id: "C1-08", cv: 4, related: ["B2-11", "B2-06", "C1-19"], src: "Verbalkomplex",
  sub: ["iki ve üç fiilli kümeler", "ikame mastarı (Ersatzinfinitiv)", "yan cümlede yardımcı fiilin öne geçmesi (Oberfeld)", "edilgen + modal: hätte … werden können", "dizilim kuralları"],
  goals: ["Yan cümlede üç fiilli kümelerin dizilimini doğru kurar.", "Modal fiil + Perfekt yapılarında ikame mastarını ve yardımcı fiilin konumunu uygular.", "Edilgen ve modal fiilin birlikte olduğu karmaşık kümeleri anlar ve üretir."],
  rules: [
    ["Temel dizilim", "Yan cümlede fiiller sonda; normalde çekimli fiil en sonda.", "…, dass er kommen muss. · …, dass das Haus gebaut wird.", "Sıra sondan geriye: muss ← kommen."],
    ["İkame mastarı", "Modal fiil ve lassen başka bir mastarla Perfekt'te mastar biçiminde kalır. sehen, hören, helfen ile hem ikame mastarı hem Partizip II görülür: Ich habe ihn kommen sehen / kommen gesehen (B2-11).", "Er hat kommen müssen. (gemusst değil)", "brauchen de: Er hätte nicht zu kommen brauchen (konuşmada zu düşebilir)."],
    ["Oberfeld", "Yan cümlede ikame mastarı varsa çekimli yardımcı fiil kümenin başına geçer.", "…, dass er hat kommen müssen. · …, dass die Aufgabe hätte erledigt werden können.", "…, dass er kommen müssen hat değil."]
  ],
  tables: [["Kümelerin dizilimi (yan cümle)", ["Yapı", "Ana cümle", "Yan cümle (dass …)"], [["Modal + Präsens", "Er muss arbeiten.", "dass er arbeiten muss"], ["Modal + Perfekt", "Er hat arbeiten müssen.", "dass er hat arbeiten müssen"], ["Passiv + Modal", "Das muss erledigt werden.", "dass das erledigt werden muss"], ["Konj. II + Passiv + Modal", "Das hätte erledigt werden können.", "dass das hätte erledigt werden können"], ["Futur + Modal", "Er wird kommen müssen.", "dass er wird kommen müssen / kommen müssen wird"]]]],
  ex: [
    ["Sie behauptet, die Aufgabe hätte früher erledigt werden können.", "Görevin daha erken tamamlanabileceğini iddia ediyor.", "Konj. II + Passiv + Modal."],
    ["Er hat gestern länger arbeiten müssen.", "Dün daha uzun çalışmak zorunda kaldı.", "İkame mastarı."],
    ["Ich weiß, dass er hat arbeiten müssen.", "Çalışmak zorunda kaldığını biliyorum.", "Oberfeld: hat öne."],
    ["Das Problem muss sofort gelöst werden.", "Sorun hemen çözülmeli.", "Modal + Passiv."],
    ["Es ist klar, dass das Problem sofort gelöst werden muss.", "Sorunun hemen çözülmesi gerektiği açık.", "Yan cümlede çekimli fiil sonda."],
    ["Wir haben das Auto reparieren lassen.", "Arabayı tamir ettirdik.", "lassen: ikame mastarı."],
    ["Ich habe ihn kommen sehen.", "Onun geldiğini gördüm.", "sehen + mastar."],
    ["Der Bericht hätte gestern fertig sein sollen.", "Rapor dün hazır olmalıydı.", "hätte + sein + sollen."],
    ["Er sagt, dass er das nicht hätte tun dürfen.", "Bunu yapmaması gerektiğini söylüyor (genellikle yaptığı anlaşılır; bu bağlamdan çıkar).", "Oberfeld: hätte öne."],
    ["Das Gebäude wird abgerissen werden müssen.", "Binanın yıkılması gerekecek.", "Futur + Passiv + Modal."]
  ],
  cmp: [
    ["Ana cümle / yan cümle", [["Er hat kommen müssen.", "Gelmek zorunda kaldı."], ["…, weil er hat kommen müssen.", "…, gelmek zorunda kaldığı için."]], "Yan cümlede hat kümenin başına geçer."],
    ["Tam fiil / modal kullanım", [["Er hat das gemusst.", "Bunu yapmak zorundaydı (mastarsız)."], ["Er hat das machen müssen.", "Bunu yapmak zorunda kaldı."]], "İkame mastarı yalnız başka mastar varsa."]
  ],
  err: [
    ["Er hat kommen gemusst.", "Er hat kommen müssen.", "İkame mastarı."],
    ["…, dass er kommen müssen hat.", "…, dass er hat kommen müssen.", "Oberfeld: yardımcı fiil öne."],
    ["…, dass die Aufgabe erledigt werden hätte können. (Almanya'da yazı dilinde)", "…, dass die Aufgabe hätte erledigt werden können.", "Almanya'daki standart yazıda hätte kümenin başında; bu sıra Avusturya'da ve güneyde de kullanılır.", "style"],
    ["Wir haben das Auto reparieren gelassen.", "Wir haben das Auto reparieren lassen.", "lassen + mastar: ikame mastarı."]
  ],
  mem: [["rule", "İkame mastarı varsa hat/hätte bütün kümenin önüne çıkar. wird öne de sona da gelebilir."], ["tip", "Önce baştaki hätte'yi, sonra kümeyi sondan oku: hätte → können → werden → erledigt."]],
  q: [
    mc("„Er ___ gestern länger arbeiten müssen.“", ["hat", "ist", "wurde"], 0, "Perfekt + ikame mastarı."),
    mc("Yan cümlede doğru dizilim:", ["…, dass er hat arbeiten müssen.", "…, dass er arbeiten müssen hat.", "…, dass er arbeiten hat gemusst."], 0, "Oberfeld."),
    mc("„Das hätte erledigt werden können.“ ne demektir?", ["Bu tamamlanabilirdi (ama yapılmadı).", "Bu tamamlanmalı.", "Bu tamamlandı."], 0, "Geçmiş olanak, gerçek dışı."),
    gap("Wir haben das Auto reparieren ___.", "mastar", ["lassen"], "İkame mastarı."),
    gap("Er hat das nicht machen ___. (dürfen)", "mastar", ["dürfen"], "İkame mastarı."),
    gap("…, dass die Aufgabe ___ erledigt werden können. (Konj. II)", "yardımcı fiil", ["hätte"], "Oberfeld."),
    gap("Das Problem muss sofort gelöst ___.", "yardımcı fiil", ["werden"], "Modal + Passiv."),
    ord("Sıraya koy: Çalışmak zorunda kaldığını biliyorum.", ["Ich", "weiß", "dass", "er", "hat", "arbeiten", "müssen"], ["Ich weiß, dass er hat arbeiten müssen."], "Oberfeld."),
    tr("Perfekt'e çevir.", "Sie musste den Termin absagen.", ["Sie hat den Termin absagen müssen."], "İkame mastarı."),
    tr("Yan cümleye çevir (weil ile).", "Er hat länger bleiben müssen.", ["weil er länger hat bleiben müssen", "Weil er länger hat bleiben müssen", "weil er hat länger bleiben müssen", "Weil er hat länger bleiben müssen"], "Oberfeld: hat fiil kümesinin önüne geçer; länger Mittelfeld'de kalır."),
    fix("Er hat kommen gemusst.", ["Er hat kommen müssen."], "İkame mastarı."),
    fix("Sie sagt, dass die Arbeit erledigt werden hätte können.", ["Sie sagt, dass die Arbeit hätte erledigt werden können."], "hätte başa.", "Almanya'daki standart yazı sırasına koy."),
    tl("Rapor dün hazır olmalıydı.", ["Der Bericht hätte gestern fertig sein sollen.", "Der Bericht hätte gestern fertig sein müssen."], "hätte + sein + sollen.")
  ],
  prod: [
    ["writing", "Bir projede ters giden şeyleri raporla (en az üç karmaşık fiil kümesi).", "Die Software hätte früher getestet werden müssen. Wir haben den Termin zweimal verschieben müssen. Es ist bedauerlich, dass die Probleme nicht hätten vermieden werden können.", "Yazılım daha erken test edilmeliydi. Teslim tarihini iki kez ertelemek zorunda kaldık. Sorunların önlenememiş olması üzücü.", ["Doğru dizilim", "İkame mastarı", "Oberfeld"]],
    ["speaking", "Geçen hafta yapmak zorunda kaldığın ya da yaptırdığın şeyleri anlat.", "Letzte Woche habe ich viel arbeiten müssen. Außerdem habe ich mein Fahrrad reparieren lassen, weil ich es nicht selbst habe reparieren können.", "Geçen hafta çok çalışmak zorunda kaldım. Ayrıca bisikletimi tamir ettirdim, çünkü kendim tamir edemedim.", ["İkame mastarı", "lassen", "Yan cümle dizilimi"]]
  ],
  rev: [["recall", "Görevin daha erken tamamlanabileceğini iddia ediyor.", "Sie behauptet, die Aufgabe hätte früher erledigt werden können."], ["recognition", "…, çalışmak zorunda kaldığını (yan cümle, yardımcı fiil öne)", "…, dass er hat arbeiten müssen."], ["production", "Arabayı tamir ettirdik.", "Wir haben das Auto reparieren lassen."], ["contrast", "Bunu yapmak zorundaydı (mastarsız) / Bunu yapmak zorunda kaldı (mastarlı)", "Er hat das gemusst. / Er hat das machen müssen."]]
});

L({ id: "C1-09", cv: 4, related: ["B2-06", "B2-07", "C1-04"], src: "Unpersönliches Passiv",
  sub: ["öznesiz edilgen (Es wird gearbeitet.)", "Vorfeld-es ve düşmesi", "Dativ/Genitiv nesne edilgende kalır", "kişisiz edilgenle genel talimat", "man ile karşılaştırma"],
  goals: ["Geçişsiz fiillerle öznesiz edilgen kurar ve Vorfeld-es'in ne zaman düştüğünü bilir.", "Dativ ve Genitiv nesnelerin edilgende değişmediğini uygular (Dem Verletzten wurde geholfen).", "Kişisiz edilgen, man-cümlesi ve sein + zu arasında üsluba göre seçim yapar."],
  rules: [
    ["Öznesiz edilgen", "Eylem bildiren birçok geçişsiz fiil de edilgen olur (Hier wird gearbeitet / getanzt); özne yoktur, fiil hep 3. tekil. Her geçişsiz fiil edilgen olmaz: durum ve değişim fiilleri (sein, bleiben, ankommen, einschlafen) edilgen kurmaz.", "Hier wird nicht geraucht. · Gestern wurde lange diskutiert.", "Eylemin kendisi öne çıkar."],
    ["Vorfeld-es", "Başka bir öğe Vorfeld'de yoksa yer tutucu es gelir; başka öğe gelince düşer.", "Es wird getanzt. → Heute wird getanzt.", "es gerçek özne değildir."],
    ["Dativ değişmez", "Etken cümledeki Dativ (ya da Genitiv) nesne edilgende de Dativ kalır, özne olmaz.", "Man hilft dem Verletzten. → Dem Verletzten wird geholfen.", "Der Verletzte wird geholfen yanlıştır."]
  ],
  tables: [["Dönüşüm", ["Etken (man)", "Kişisiz edilgen"], [["Man arbeitet hier viel.", "Hier wird viel gearbeitet."], ["Man hilft ihm.", "Ihm wird geholfen."], ["Man dankt den Helfern.", "Den Helfern wird gedankt."], ["Man raucht hier nicht.", "Hier wird nicht geraucht."], ["Man gedenkt der Opfer.", "Der Opfer wird gedacht."]]]],
  ex: [
    ["Dem Verletzten wurde geholfen.", "Yaralıya yardım edildi.", "Dativ kalır."],
    ["Es wird hier nicht geraucht.", "Burada sigara içilmez.", "Vorfeld-es."],
    ["Hier wird nicht geraucht.", "Burada sigara içilmez.", "es düşer."],
    ["Am Wochenende wird nicht gearbeitet.", "Hafta sonu çalışılmaz.", "Zaman Vorfeld'de."],
    ["Den Mitarbeitern wurde gekündigt.", "Çalışanların işine son verildi.", "kündigen + Dativ."],
    ["Es wurde lange über den Plan diskutiert.", "Plan üzerinde uzun süre tartışıldı.", "Geçişsiz + edat öbeği."],
    ["Der Opfer wurde mit einer Schweigeminute gedacht.", "Kurbanlar bir dakikalık saygı duruşuyla anıldı.", "gedenken + Genitiv kalır."],
    ["Jetzt wird aber geschlafen!", "Hadi artık uyuma vakti!", "Emir anlamı."],
    ["Uns wurde mitgeteilt, dass der Kurs ausfällt.", "Kursun iptal edildiği bize bildirildi.", "Dativ + dass-cümlesi; dass-cümlesi burada özne işlevindedir: Dass der Kurs ausfällt, wurde uns mitgeteilt. (Öznesiz edilgenle karşılaştır: Hier wird gearbeitet.)"],
    ["Bei der Feier wurde viel gelacht.", "Kutlamada çok gülündü.", "Eylem öne."]
  ],
  cmp: [
    ["man / edilgen", [["Man hilft dem Kind.", "Çocuğa yardım ediliyor (birisi yapıyor)."], ["Dem Kind wird geholfen.", "Çocuğa yardım ediliyor."]], "Anlam yakın; edilgen eylemi, man failin varlığını hissettirir."],
    ["es var / es yok", [["Es wird heute gefeiert.", "Bugün kutlama yapılıyor."], ["Heute wird gefeiert.", "Bugün kutlama yapılıyor."]], "Vorfeld doluysa es gerekmez."]
  ],
  err: [
    ["Der Verletzte wurde geholfen.", "Dem Verletzten wurde geholfen.", "Dativ özne olmaz."],
    ["Heute wird es gefeiert.", "Heute wird gefeiert.", "Yer tutucu es (Es wird heute gefeiert) Vorfeld dolunca düşer: Heute wird gefeiert. es bir şeye gönderme yapıyorsa kalır: Das Jubiläum? Heute wird es gefeiert.", "context"],
    ["Die Mitarbeiter wurden gekündigt. (yazı standardında)", "Den Mitarbeitern wurde gekündigt.", "Almanya'da standart yazıda kündigen + Dativ (kişi): Den Mitarbeitern wurde gekündigt. Avusturya'da Akkusativ standarttır, Almanya'da konuşmada duyulur. (Der Vertrag wurde gekündigt: şey Akkusativ, kişisel edilgen.)", "style"],
    ["Hier werden nicht geraucht.", "Hier wird nicht geraucht.", "Öznesiz edilgende fiil tekil."]
  ],
  mem: [["rule", "Öznesiz edilgen: fiil hep 'wird/wurde', Dativ hep Dativ."], ["tip", "es yalnız Vorfeld boşsa gelir; başa başka bir şey koyunca es kaybolur."]],
  q: [
    mc("„Man hilft dem Verletzten.“ edilgen:", ["Dem Verletzten wird geholfen.", "Der Verletzte wird geholfen.", "Den Verletzten wird geholfen."], 0, "Dativ kalır."),
    mc("„Heute ___ gefeiert.“", ["wird", "wird es", "werden"], 0, "Vorfeld dolu, es yok, tekil."),
    mc("Almanya'daki standart yazı dilinde hangisi doğru?", ["Den Mitarbeitern wurde gekündigt.", "Die Mitarbeiter wurden gekündigt.", "Den Mitarbeitern wurden gekündigt."], 0, "kündigen + Dativ, tekil fiil."),
    gap("___ wird hier nicht geraucht. (yer tutucu)", "zamir", ["Es"], "Vorfeld-es."),
    gap("Am Wochenende ___ nicht gearbeitet.", "yardımcı fiil", ["wird"], "Tekil."),
    gap("___ Kind wurde sofort geholfen.", "artikel (Dativ)", ["Dem"], "Dativ."),
    gap("Uns ___ mitgeteilt, dass der Kurs ausfällt. (Präteritum)", "yardımcı fiil", ["wurde"], "Tekil."),
    ord("Sıraya koy: Plan üzerinde uzun süre tartışıldı.", ["Es", "wurde", "lange", "über", "den", "Plan", "diskutiert"], ["Es wurde lange über den Plan diskutiert."], "Vorfeld-es."),
    tr("Kişisiz edilgene çevir.", "Man arbeitet hier sehr viel.", ["Hier wird sehr viel gearbeitet.", "Es wird hier sehr viel gearbeitet."], "man → wird + Partizip II."),
    tr("Vorfeld'e zaman zarfı koyarak yeniden yaz.", "Es wird morgen getanzt.", ["Morgen wird getanzt."], "es düşer."),
    tr("Edilgene çevir.", "Man dankt den Helfern.", ["Den Helfern wird gedankt.", "Es wird den Helfern gedankt."], "Dativ kalır."),
    fix("Der Verletzte wurde geholfen.", ["Dem Verletzten wurde geholfen."], "Dativ."),
    tl("Kutlamada çok gülündü.", ["Bei der Feier wurde viel gelacht.", "Auf der Feier wurde viel gelacht.", "Es wurde bei der Feier viel gelacht.", "Auf der Party wurde viel gelacht."], "Öznesiz edilgen.")
  ],
  prod: [
    ["writing", "Bir iş yerinin kurallarını kişisiz edilgenle yaz (en az dört cümle).", "Im Büro wird nicht gegessen. Nach 18 Uhr wird nicht mehr telefoniert. Neuen Kollegen wird am ersten Tag geholfen. Es wird erwartet, dass alle pünktlich sind.", "Ofiste yemek yenmez. Saat 18'den sonra artık telefon edilmez. Yeni çalışanlara ilk gün yardım edilir. Herkesin dakik olması beklenir.", ["Öznesiz edilgen", "Dativ korunmuş", "es kullanımı"]],
    ["speaking", "Bir düğünü ya da bayramı eylemleri öne çıkararak anlat.", "Bei uns wird an Feiertagen viel gekocht. Es wird gesungen und getanzt, und den Kindern wird Geld geschenkt.", "Bizde bayramlarda çok yemek pişirilir. Şarkı söylenir, dans edilir ve çocuklara para hediye edilir.", ["Öznesiz edilgen", "Dativ", "Akıcılık"]]
  ],
  rev: [["recall", "Yaralıya yardım edildi.", "Dem Verletzten wurde geholfen."], ["recognition", "Bugün kutlama yapılıyor (es olmadan).", "Heute wird gefeiert."], ["production", "Burada sigara içilmez.", "Hier wird nicht geraucht."], ["contrast", "Ona yardım ediliyor (man ile) / Ona yardım ediliyor (kişisiz edilgen)", "Man hilft ihm. / Ihm wird geholfen."]]
});

L({ id: "C1-10", cv: 4, related: ["B2-09", "B2-01", "C1-06"], src: "Modalverben (epistemisch)",
  sub: ["muss / dürfte / könnte / kann nicht: kesinlik derecesi", "soll / will: aktarım ve iddia", "geçmişe çıkarım: Modal + Perfekt mastar", "werden + mastar: tahmin", "bağlama göre nesnel/öznel okuma"],
  goals: ["Öznel modal fiilleri kesinlik derecesine göre sıralar ve seçer.", "Geçmiş bir olay hakkında çıkarımı Modal + Perfekt mastarla ifade eder.", "soll ile will'in aktarım/iddia işlevini nesnel kullanımdan ayırt eder."],
  rules: [
    ["Kesinlik ölçeği", "muss: güçlü çıkarım; dürfte / wird (wohl): muhtemel; kann / könnte: olası; kann nicht: olanaksızlık çıkarımı. Bunlar eğilimdir; bağlam ve kanıt yorumu değiştirir.", "Er muss zu Hause sein. · Er dürfte zu Hause sein. · Er könnte zu Hause sein.", "Bu tahmin anlamı yalnız dürfte (Konj. II) biçimiyle kurulur; darf bu anlamı taşımaz."],
    ["Geçmişe çıkarım", "Modal (Präsens/Konj. II) + Partizip II + haben/sein.", "Er dürfte bereits angekommen sein.", "Şimdi yapılan çıkarımda Präsens modal: Er muss schon angekommen sein. Geçmiş bir anlatıda o anki çıkarım için Präteritum da doğrudur: Ich sah auf die Uhr. Er musste schon angekommen sein."],
    ["Aktarım", "soll: başkaları söylüyor. will: özne kendisi iddia ediyor (konuşan şüpheli).", "Sie soll sehr reich sein. · Er will das allein geschafft haben.", "Nesnel soll/will ile karıştırma: Er will Arzt werden."]
  ],
  tables: [["Kesinlik ve kaynak", ["Biçim", "Anlam", "Örnek"], [["muss", "neredeyse kesin çıkarım", "Das muss ein Fehler sein."], ["wird", "tahmin", "Er wird im Stau stehen."], ["dürfte", "muhtemel", "Das dürfte genügen."], ["könnte / kann", "olası", "Sie könnte recht haben."], ["kann nicht", "olanaksız", "Das kann nicht stimmen."], ["soll", "duyum", "Er soll krank sein."], ["will", "öznenin iddiası", "Er will nichts gesehen haben."]]]],
  ex: [
    ["Er dürfte bereits angekommen sein.", "Muhtemelen çoktan varmıştır.", "dürfte + Perfekt mastar."],
    ["Das muss ein Missverständnis sein.", "Bu bir yanlış anlama olmalı.", "Güçlü çıkarım."],
    ["Sie könnte den Termin vergessen haben.", "Randevuyu unutmuş olabilir.", "Olasılık, geçmiş."],
    ["Das kann nicht stimmen.", "Bu doğru olamaz.", "Olanaksızlık."],
    ["Er wird wohl im Stau stehen.", "Herhalde trafikte kalmıştır.", "werden + wohl: tahmin."],
    ["Der Täter soll über die Grenze geflohen sein.", "Failin sınırdan kaçtığı söyleniyor.", "soll: duyum."],
    ["Er will das ganz allein geschafft haben.", "Bunu tek başına başardığını iddia ediyor.", "will: şüpheli iddia."],
    ["Sie muss sehr müde gewesen sein.", "Çok yorgun olmuş olmalı.", "muss + Perfekt mastar."],
    ["Er will Arzt werden.", "Doktor olmak istiyor.", "Nesnel will (karşılaştırma)."],
    ["Das dürfte für heute genügen.", "Bugünlük bu yeterli olsa gerek.", "Kibar, temkinli kapanış."]
  ],
  cmp: [
    ["muss / dürfte / könnte", [["Er muss krank sein.", "Hasta olmalı (eminim)."], ["Er dürfte krank sein.", "Muhtemelen hasta."], ["Er könnte krank sein.", "Hasta olabilir."]], "Kesinlik azalıyor."],
    ["Nesnel / öznel will", [["Er will morgen kommen.", "Yarın gelmek istiyor."], ["Er will gestern gekommen sein.", "Dün geldiğini iddia ediyor."]], "Perfekt mastar öznel okumayı gösterir."]
  ],
  err: [
    ["Er musste schon angekommen sein. (şimdiki çıkarım)", "Er muss schon angekommen sein.", "Çıkarım şimdi yapılıyorsa Präsens modal + Perfekt mastar. (Geçmiş bir anlatıda o anki çıkarım için Er musste schon angekommen sein doğrudur.)", "context"],
    ["Er dürfte bereits ankommen haben.", "Er dürfte bereits angekommen sein.", "Partizip II + sein."],
    ["Das kann nicht stimmen haben.", "Das kann nicht gestimmt haben.", "Geçmiş: Partizip II + haben."],
    ["Sie soll sehr reich gewesen.", "Sie soll sehr reich gewesen sein.", "Perfekt mastar: gewesen sein."]
  ],
  mem: [["rule", "Kabaca güçlüden zayıfa: muss → wird (wohl) / dürfte → könnte; kann nicht = olanaksızlık çıkarımı. Kesin bir sıra değildir; bağlam belirler."], ["tip", "Geçmişe çıkarımda modal şimdiki zamanda kalır; geçmişi mastar taşır."]],
  q: [
    mc("En güçlü çıkarım hangisi?", ["Er muss zu Hause sein.", "Er dürfte zu Hause sein.", "Er könnte zu Hause sein."], 0, "muss."),
    mc("„Sie soll sehr reich sein.“ ne demektir?", ["Çok zengin olduğu söyleniyor.", "Çok zengin olmalı (zorunluluk).", "Çok zengin olmak istiyor."], 0, "Duyum."),
    mc("„Er will nichts gesehen haben.“ ne demektir?", ["Hiçbir şey görmediğini iddia ediyor.", "Hiçbir şey görmek istemiyor.", "Hiçbir şey görmemiş olmalı."], 0, "will + Perfekt mastar."),
    gap("Er dürfte bereits angekommen ___.", "yardımcı fiil", ["sein"], "sein-fiili."),
    gap("Sie könnte den Termin vergessen ___.", "yardımcı fiil", ["haben"], "haben-fiili."),
    gap("Das ___ nicht stimmen. (olanaksız)", "modal", ["kann"], "kann nicht."),
    gap("Er ___ wohl im Stau stehen. (tahmin)", "yardımcı fiil", ["wird"], "werden + wohl."),
    ord("Sıraya koy: Çok yorgun olmuş olmalı.", ["Sie", "muss", "sehr", "müde", "gewesen", "sein"], ["Sie muss sehr müde gewesen sein."], "muss + Perfekt mastar."),
    tr("Modal fiille yeniden yaz (muhtemelen → dürfte).", "Er ist wahrscheinlich schon gegangen.", ["Er dürfte schon gegangen sein."], "dürfte + Perfekt mastar."),
    tr("Modal fiille yeniden yaz (söylentiye göre → soll).", "Man sagt, dass der Minister zurückgetreten ist.", ["Der Minister soll zurückgetreten sein."], "soll."),
    tr("Modal fiille yeniden yaz (iddia → will).", "Er behauptet, dass er das allein geschafft hat.", ["Er will das allein geschafft haben."], "will."),
    fix("Er dürfte bereits ankommen haben.", ["Er dürfte bereits angekommen sein."], "Perfekt mastar."),
    tl("Bu bir yanlış anlama olmalı.", ["Das muss ein Missverständnis sein."], "muss.")
  ],
  prod: [
    ["writing", "Bir olay hakkında kısa haber yaz: duyum, iddia ve kendi çıkarımını ayır.", "Der Fahrer soll zu schnell gefahren sein. Er selbst will die Ampel nicht gesehen haben. Bei dem Wetter dürfte die Straße sehr glatt gewesen sein.", "Sürücünün çok hızlı gittiği söyleniyor. Kendisi trafik ışığını görmediğini iddia ediyor. Bu havada yol muhtemelen çok kaygandı.", ["soll / will / dürfte ayrımı", "Perfekt mastar", "Nesnel ton"]],
    ["speaking", "Arkadaşın gelmedi; nedenleri hakkında tahminler yürüt (en az üç farklı kesinlik).", "Er muss den Termin vergessen haben. Er könnte aber auch krank sein. Er wird wohl gleich anrufen.", "Randevuyu unutmuş olmalı. Ama hasta da olabilir. Herhalde birazdan arar.", ["Kesinlik derecesi", "Doğru biçim", "Akıcılık"]]
  ],
  rev: [["recall", "Muhtemelen çoktan varmıştır.", "Er dürfte bereits angekommen sein."], ["recognition", "Failin kaçtığı söyleniyor (soll ile).", "Der Täter soll geflohen sein."], ["production", "Bu doğru olamaz.", "Das kann nicht stimmen."], ["contrast", "Gelmek istiyor / Geldiğini iddia ediyor", "Er will kommen. / Er will gekommen sein."]]
});

L({ id: "C1-11", cv: 3, related: ["B2-28", "B1-31", "C1-12"], src: "Modalpartikeln",
  sub: ["doch: hatırlatma, ısrar, ricayı yumuşatma", "ja: bilinen bilgi, şaşkınlık", "mal: ricayı hafifletme", "denn: soruya ilgi/şaşkınlık katma", "eben / halt: değiştirilemez durum", "wohl: tahmin; eigentlich: konu değiştirme ya da itiraz"],
  goals: ["Yaygın kiplik parçacıklarının konuşmadaki işlevlerini tanır.", "Rica, soru ve açıklamalarda parçacıklarla tonu ayarlar.", "Parçacıkların Mittelfeld'deki konumunu ve vurgusuz olduklarını uygular."],
  rules: [
    ["Konum", "Modal parçacıklar çoğunlukla vurgusuzdur ve Vorfeld'e çıkamaz; Mittelfeld'de bilinen öğelerden sonra, yeni bilgiden önce gelir. Vurgulu özel kullanımlar vardır: Mach das JA nicht! Aynı sözcük başka işlevde başa gelebilir: Doch (= ama) komm mal vorbei, wenn du kannst.", "Komm doch mal vorbei. · Das ist ja interessant.", "Birden fazlası belli sırada: doch mal, ja doch, denn eigentlich."],
    ["İşlevler", "doch: ısrar/hatırlatma; ja: ortak bilgi; mal: hafifletme; denn: soruda ilgi; eben/halt: kabullenme; wohl: tahmin; eigentlich: nazik soru, aslında.", "Was ist denn los? · Das ist halt so.", "Anlam bağlama ve tonlamaya bağlı."],
    ["Üslup", "Parçacıklar konuşma ve kişisel yazışmada doğaldır; resmî metinde azdır.", "Könnten Sie mir mal helfen? (konuşma)", "Resmî raporda modal parçacıklar çoğu zaman tercih edilmez (yasak değil, üslup)."]
  ],
  tables: [["Parçacık ve işlev", ["Parçacık", "Cümle türü", "Örnek", "Etki"], [["doch", "emir", "Komm doch mit!", "teşvik"], ["mal", "emir/rica", "Hilf mir mal.", "hafifletme"], ["ja", "bildirme", "Du bist ja schon da!", "şaşkınlık"], ["denn", "soru", "Wo warst du denn?", "ilgi/merak"], ["eben/halt", "bildirme", "Das ist halt so.", "kabullenme"], ["wohl", "bildirme", "Er ist wohl krank.", "tahmin"], ["eigentlich", "soru", "Wie spät ist es eigentlich?", "konu değişimi"]]]],
  ex: [
    ["Komm doch mal vorbei.", "Bir ara uğrasana.", "doch + mal: samimi davet."],
    ["Das ist ja interessant!", "Bu ilginçmiş!", "ja: şaşkınlık."],
    ["Du weißt ja, dass ich keine Zeit habe.", "Biliyorsun ya, vaktim yok.", "ja: ortak bilgi."],
    ["Was ist denn hier los?", "Burada ne oluyor böyle?", "denn: merak."],
    ["Das ist halt so.", "Durum böyle işte.", "halt: kabullenme."],
    ["Dann nehmen wir eben den Bus.", "O zaman otobüse bineriz, olsun.", "eben: başka çare yok."],
    ["Er ist wohl schon nach Hause gegangen.", "Herhalde eve gitmiştir.", "wohl: tahmin."],
    ["Wie heißt du eigentlich?", "Bu arada adın ne?", "eigentlich: konu değişimi."],
    ["Das habe ich dir doch gesagt!", "Bunu sana söylemiştim ya!", "doch: sitem/hatırlatma."],
    ["Kannst du mir mal das Salz geben?", "Tuzu verir misin?", "mal: ricayı yumuşatır."]
  ],
  cmp: [
    ["Parçacıksız / parçacıklı rica", [["Komm vorbei.", "Uğra. (sert olabilir)"], ["Komm doch mal vorbei.", "Bir ara uğrasana. (samimi)"]], "Parçacık emri yumuşatır."],
    ["Soru: denn var / yok", [["Wo warst du?", "Neredeydin?"], ["Wo warst du denn?", "Nerelerdeydin? (merak/sitem)"]], "denn duygusal katılım ekler."]
  ],
  err: [
    ["Doch komm mal vorbei.", "Komm doch mal vorbei.", "Modal parçacık doch Vorfeld'e çıkmaz: Komm doch mal vorbei. (Başta doch ancak ama anlamında bağlaç gibi, önceki bir cümleye karşıtlıkla mümkündür.)", "context"],
    ["Wo denn warst du?", "Wo warst du denn?", "denn Mittelfeld'de."],
    ["Der Bericht ist halt fertig. (resmî rapor)", "Der Bericht ist fertiggestellt.", "Resmî metinde parçacık uygunsuz.", "style"],
    ["Komm mal doch vorbei.", "Komm doch mal vorbei.", "Sıra: doch mal."]
  ],
  mem: [["rule", "Parçacıklar tonun baharatıdır: vurgusuz, ortada, resmî metinde az."], ["tip", "Rica: mal; ısrar: doch; soru: denn; kabullenme: halt/eben."]],
  q: [
    mc("„Wo warst du ___?“ (merak/sitem)", ["denn", "halt", "mal"], 0, "denn: soruda."),
    mc("„Das ist ___ so, wir können nichts ändern.“", ["halt", "denn", "mal"], 0, "Kabullenme."),
    mc("„Du bist ja schon da!“ ne ifade eder?", ["Şaşkınlık", "Ret", "Emir"], 0, "ja: şaşkınlık."),
    gap("Komm ___ mal vorbei! (teşvik)", "parçacık", ["doch"], "doch mal."),
    gap("Kannst du mir ___ helfen? (hafifletme)", "parçacık", ["mal"], "mal."),
    gap("Er ist ___ krank, er antwortet nicht. (tahmin)", "parçacık", ["wohl"], "wohl."),
    gap("Wie spät ist es ___? (konu değişimi)", "parçacık", ["eigentlich"], "eigentlich."),
    ord("Sıraya koy: Bunu sana söylemiştim ya!", ["Das", "habe", "ich", "dir", "doch", "gesagt"], ["Das habe ich dir doch gesagt!"], "doch Mittelfeld'de."),
    tr("Parçacıklarla yumuşat (doch mal).", "Ruf mich an.", ["Ruf mich doch mal an."], "doch mal."),
    tr("denn ile soruya merak kat.", "Was ist passiert?", ["Was ist denn passiert?"], "denn."),
    fix("Wo denn warst du gestern?", ["Wo warst du denn gestern?", "Wo warst du gestern denn?"], "denn Mittelfeld'de."),
    fix("Komm mal doch vorbei.", ["Komm doch mal vorbei."], "Sıra: doch mal."),
    tl("O zaman otobüse bineriz, olsun (eben ile).", ["Dann nehmen wir eben den Bus.", "Dann fahren wir eben mit dem Bus."], "eben.")
  ],
  prod: [
    ["speaking", "Bir arkadaşınla kısa bir diyalog yaz/söyle (en az dört farklı parçacık).", "A: Was machst du denn hier? B: Ich warte halt auf den Bus. Der kommt ja immer zu spät. A: Komm doch mal mit, ich fahre dich.", "A: Burada ne yapıyorsun böyle? B: Otobüsü bekliyorum işte. Hep geç geliyor ya. A: Gelsene, seni bırakayım.", ["Doğru işlev", "Doğru konum", "Doğal ton"]],
    ["writing", "Aynı ricayı iki kez yaz: resmî e-posta (parçacıksız) ve arkadaşa mesaj (parçacıklı).", "Resmî: Könnten Sie mir bitte die Unterlagen schicken? — Mesaj: Schick mir doch mal die Unterlagen, ja?", "Resmî: Belgeleri bana gönderebilir misiniz? — Mesaj: Belgeleri bana bir gönderiversene, olur mu?", ["Register farkı", "Parçacık seçimi", "Anlam korunmuş"]]
  ],
  rev: [["recall", "Bir ara uğrasana.", "Komm doch mal vorbei."], ["recognition", "Durum böyle işte (halt ile).", "Das ist halt so."], ["production", "Burada ne oluyor böyle?", "Was ist denn hier los?"], ["contrast", "Neredeydin? (nötr) / Nerelerdeydin? (merak, sitem)", "Wo warst du? / Wo warst du denn?"]]
});
