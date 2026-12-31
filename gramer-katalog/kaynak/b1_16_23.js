// B1-16 … B1-23
L({ id: "B1-16", cv: 4, related: ["A2-25", "B1-17", "A2-04"], src: "Konjunktiv II",
  sub: ["würde + mastar", "kendi biçimleri: wäre, hätte, könnte, müsste, dürfte, sollte, wüsste", "tavsiye: An deiner Stelle würde ich …", "Du solltest …", "gerçek / varsayım ayrımı"],
  goals: ["Konjunktiv II'yi çoğu fiilde würde + mastar ile kurar.", "sein, haben ve modal fiillerde kendi biçimleri (wäre, hätte, könnte …) kullanır.", "Tavsiye ve varsayım için An deiner Stelle würde ich …, Du solltest …, Ich würde gern … kalıplarını kullanır."],
  rules: [
    ["würde + mastar", "Çoğu fiilde Konjunktiv II: würde (çekimli, 2. sırada) + mastar (sonda).", "Ich würde gern reisen.", "ich würde, du würdest, er würde, wir würden, ihr würdet, sie würden."],
    ["Kendi biçimleri", "sein → wäre, haben → hätte, modallar → könnte, müsste, dürfte, sollte, wollte, möchte; ayrıca wissen → wüsste, kommen → käme (yazı), gehen → ginge (yazı).", "Das wäre toll. · Ich hätte gern mehr Zeit.", "würde sein / würde haben yerine wäre / hätte tercih edilir."],
    ["Kullanım", "Varsayım, dilek, tavsiye ve kibarlık.", "An deiner Stelle würde ich zum Arzt gehen. · Du solltest mehr schlafen.", "Gerçek: Ich habe Zeit. Varsayım: Ich hätte gern Zeit."]
  ],
  tables: [["Konjunktiv II", ["Mastar", "Präteritum", "Konjunktiv II"], [["sein", "war", "wäre"], ["haben", "hatte", "hätte"], ["können", "konnte", "könnte"], ["müssen", "musste", "müsste"], ["dürfen", "durfte", "dürfte"], ["sollen", "sollte", "sollte"], ["wissen", "wusste", "wüsste"], ["machen", "machte", "würde machen"]], "Konjunktiv II'nin çoğu biçimi Präteritum'dan + Umlaut ile oluşur."]],
  ex: [
    ["Ich würde gern nach Japan reisen.", "Japonya'ya seyahat etmek isterdim.", "würde + reisen."],
    ["An deiner Stelle würde ich zum Arzt gehen.", "Senin yerinde olsam doktora giderdim.", "Tavsiye."],
    ["Du solltest mehr Wasser trinken.", "Daha çok su içmelisin.", "sollte: tavsiye."],
    ["Das wäre eine gute Idee.", "Bu iyi bir fikir olurdu.", "wäre."],
    ["Ich hätte gern mehr Zeit für meine Familie.", "Ailem için daha çok vaktim olsun isterdim.", "hätte."],
    ["Könntest du mir das Salz geben?", "Tuzu verebilir misin?", "Kibar rica."],
    ["Ich wüsste gern, wie das funktioniert.", "Bunun nasıl çalıştığını bilmek isterdim.", "wüsste."],
    ["Wir müssten eigentlich früher losfahren.", "Aslında daha erken yola çıkmamız gerekirdi.", "müsste."],
    ["Was würdest du an meiner Stelle machen?", "Benim yerimde olsan ne yapardın?", "Soru."],
    ["Es wäre schön, wenn du kommen könntest.", "Gelebilsen çok güzel olurdu.", "wäre + könntest."]
  ],
  cmp: [
    ["Gerçek / varsayım", [["Ich habe ein Auto.", "Arabam var."], ["Ich hätte gern ein Auto.", "Arabam olsun isterdim."]], "Konjunktiv II gerçek olmayan durum."],
    ["würde / kendi biçimi", [["Ich würde gern helfen.", "Yardım etmek isterdim."], ["Ich könnte helfen.", "Yardım edebilirdim."]], "Modallarda genellikle kendi biçim kullanılır (könnte, müsste); würde + Modal pek doğal değildir."]
  ],
  err: [
    ["Ich würde gern ein Auto haben. (doğal söyleyiş olarak)", "Ich hätte gern ein Auto.", "Gramer bakımından mümkün, ama haben ile hätte çok daha doğal.", "style"],
    ["An deiner Stelle ich würde zum Arzt gehen.", "An deiner Stelle würde ich zum Arzt gehen.", "Fiil ikinci."],
    ["Du würdest mehr schlafen sollen.", "Du solltest mehr schlafen.", "Tavsiye: solltest."],
    ["Das würde toll sein. (doğal söyleyiş olarak)", "Das wäre toll.", "Gramer bakımından mümkün, ama sein ile wäre çok daha doğal.", "style"]
  ],
  mem: [["rule", "Modal, sein, haben: çoğunlukla kendi biçimi (wäre, hätte, könnte). Sık birkaç güçlü fiilde de kendi biçim yaygındır: wüsste, käme, ginge, gäbe, fände. Diğer çoğu fiilde würde + mastar pratik ve doğaldır."], ["image", "Konjunktiv II bir hayal balonu: çoğu biçimdeki iki nokta (wäre, hätte, könnte, würde) balonun ipi; sollte ve wollte Umlaut almaz."]],
  q: [
    gap("Ich ___ gern nach Japan reisen.", "Konjunktiv II", ["würde"], "würde + mastar."),
    gap("An deiner Stelle ___ ich zum Arzt gehen.", "Konjunktiv II", ["würde"], "würde."),
    gap("Du ___ mehr Wasser trinken. (sollen)", "tavsiye", ["solltest"], "du solltest."),
    gap("Das ___ eine gute Idee. (sein)", "Konjunktiv II", ["wäre"], "wäre.", { war: "Varsayım: wäre." }),
    gap("Ich ___ gern mehr Zeit. (haben)", "Konjunktiv II", ["hätte"], "hätte."),
    gap("Ich ___ gern, wie das funktioniert. (wissen)", "Konjunktiv II", ["wüsste"], "wüsste."),
    mc("En doğal tavsiye hangisi?", ["An deiner Stelle würde ich das nicht machen.", "An deiner Stelle ich würde das nicht machen.", "An deiner Stelle würde ich das nicht gemacht."], 0, "würde + mastar, fiil ikinci."),
    mc("'Yardım edebilirdim.' hangisi?", ["Ich könnte helfen.", "Ich konnte helfen.", "Ich würde können helfen."], 0, "könnte.", { 1: "konnte 'yardım edebildim' (geçmiş)." }),
    ord("Sıraya koy: Benim yerimde olsan ne yapardın?", ["was", "würdest", "du", "an", "meiner", "Stelle", "machen"], ["Was würdest du an meiner Stelle machen?"], "würdest … machen."),
    tr("Konjunktiv II'ye çevir (dilek).", "Ich habe mehr Zeit.", ["Ich hätte gern mehr Zeit.", "Ich hätte mehr Zeit."], "hätte."),
    fix("Das würde toll sein.", ["Das wäre toll."], "sein ile wäre daha doğal.", "Daha doğal söyle (tek fiille)."),
    fix("An deiner Stelle ich würde zum Arzt gehen.", ["An deiner Stelle würde ich zum Arzt gehen."], "Fiil ikinci."),
    tl("Daha çok su içmelisin.", ["Du solltest mehr Wasser trinken."], "solltest.", null, "Almancaya çevir (du, tavsiye: sollen, Konjunktiv II).")
  ],
  prod: [
    ["writing", "Bir arkadaşın stresli; ona dört tavsiye yaz (An deiner Stelle würde ich …, Du solltest …, Es wäre gut, …).", "An deiner Stelle würde ich mal eine Woche Urlaub nehmen. Du solltest auch mehr Sport machen. Es wäre gut, abends das Handy auszuschalten. Und vielleicht könntest du mit deinem Chef sprechen.", "Senin yerinde olsam bir hafta izin alırdım. Daha çok spor da yapmalısın. Akşamları telefonu kapatmak iyi olurdu. Belki de patronunla konuşabilirsin.", ["würde / solltest / wäre / könntest", "Fiil sırası", "Nazik ton"]],
    ["speaking", "Hayalindeki hayatı anlat: Ich würde …, Ich hätte …, Ich wäre …", "Ich würde gern am Meer wohnen. Ich hätte einen kleinen Garten und einen Hund. Ich wäre jeden Tag draußen und würde viel lesen.", "Deniz kenarında oturmak isterdim. Küçük bir bahçem ve bir köpeğim olurdu. Her gün dışarıda olurdum ve çok okurdum.", ["würde / hätte / wäre", "Varsayım dili", "Akıcı anlatım"]]
  ],
  rev: [["recall", "Senin yerinde olsam doktora giderdim.", "An deiner Stelle würde ich zum Arzt gehen."], ["recognition", "Bu iyi bir fikir olurdu.", "Das wäre eine gute Idee."], ["production", "Daha çok su içmelisin.", "Du solltest mehr Wasser trinken."], ["contrast", "Arabam var. / Arabam olsun isterdim.", "Ich habe ein Auto. / Ich hätte gern ein Auto."]]
});

L({ id: "B1-17", cv: 3, related: ["B1-16", "A2-23", "B1-21"], src: "Irreale Konditionalsätze",
  sub: ["Wenn + Konjunktiv II, Konjunktiv II", "dilek: Wenn ich nur …! / Ich wünschte, …", "wenn'siz yapı: Hätte ich Zeit, …", "geçmişte: hätte / wäre + Partizip II", "gerçek koşul ile fark"],
  goals: ["Gerçek dışı koşul cümlesini iki tarafta Konjunktiv II ile kurar.", "Dilek kalıplarını kullanır (Wenn ich doch mehr Zeit hätte! / Ich wünschte, ich wäre …).", "Geçmişe ait gerçek dışı koşulu hätte/wäre + Partizip II ile tanır ve kurar."],
  rules: [
    ["Şimdi / gelecek", "Wenn-cümlesi ve ana cümle Konjunktiv II'dedir. wenn önde ise ana cümle fiille başlar.", "Wenn ich Zeit hätte, würde ich dich besuchen.", "Gerçek koşul: Wenn ich Zeit habe, besuche ich dich."],
    ["Dilek", "Wenn ich doch / nur … + Konjunktiv II + ! veya Ich wünschte, … (ana cümle düzeni).", "Wenn ich nur mehr Geld hätte! · Ich wünschte, ich könnte fliegen.", "wenn düşebilir: Hätte ich doch mehr Zeit!"],
    ["Geçmiş", "Olmamış bir geçmiş için: hätte / wäre + Partizip II.", "Wenn ich das gewusst hätte, wäre ich gekommen.", "Türkçe: bilseydim (bilmiş olsaydım) gelirdim. Karışık zaman da olur: Wenn ich früher mehr gelernt hätte, könnte ich heute besser Deutsch sprechen (geçmişteki koşul, bugünkü sonuç)."]
  ],
  tables: [["Koşul türleri", ["Tür", "Örnek", "Türkçe"], [["Gerçek", "Wenn es regnet, bleibe ich zu Hause.", "Yağmur yağarsa evde kalırım."], ["Gerçek dışı (şimdi)", "Wenn ich reich wäre, würde ich reisen.", "Zengin olsam seyahat ederdim."], ["Gerçek dışı (geçmiş)", "Wenn ich Zeit gehabt hätte, wäre ich gekommen.", "Vaktim olsaydı gelirdim."], ["Dilek", "Wenn ich nur Urlaub hätte!", "Keşke iznim olsa!"]]]],
  ex: [
    ["Wenn ich Zeit hätte, würde ich dich besuchen.", "Vaktim olsa seni ziyaret ederdim.", "hätte … würde."],
    ["Wenn ich reich wäre, würde ich um die Welt reisen.", "Zengin olsam dünyayı gezerdim.", "wäre … würde."],
    ["Was würdest du machen, wenn du im Lotto gewinnen würdest?", "Lotoda kazansan ne yapardın?", "Soru."],
    ["Wenn ich nur mehr Geld hätte!", "Keşke daha çok param olsa!", "Dilek."],
    ["Ich wünschte, ich könnte besser Deutsch.", "Keşke daha iyi Almanca bilsem.", "Ich wünschte + könnte."],
    ["Wenn das Wetter besser wäre, könnten wir grillen.", "Hava daha iyi olsa mangal yapabilirdik.", "könnten."],
    ["Hätte ich das früher gewusst, hätte ich dir geholfen.", "Bunu daha önce bilseydim sana yardım ederdim.", "wenn'siz, geçmiş."],
    ["Wenn du pünktlich gewesen wärst, hättest du den Zug erreicht.", "Dakik olsaydın trene yetişirdin.", "wärst … hättest."],
    ["Wenn ich du wäre, würde ich das Angebot annehmen.", "Ben sen olsam teklifi kabul ederdim.", "Tavsiye."],
    ["Wenn wir mehr Platz hätten, würden wir einen Hund nehmen.", "Daha çok yerimiz olsa bir köpek alırdık.", "hätten … würden."]
  ],
  cmp: [
    ["Gerçek / gerçek dışı", [["Wenn ich Zeit habe, komme ich.", "Vaktim olursa gelirim."], ["Wenn ich Zeit hätte, würde ich kommen.", "Vaktim olsa gelirdim (ama yok)."]], "Konjunktiv II: koşul büyük olasılıkla gerçekleşmez."],
    ["Şimdi / geçmiş", [["Wenn ich es wüsste, würde ich es dir sagen.", "Bilsem sana söylerdim."], ["Wenn ich es gewusst hätte, hätte ich es dir gesagt.", "Bilseydim sana söylerdim (söylemedim)."]], "Geçmişte hätte/wäre + Partizip II."]
  ],
  err: [
    ["Wenn ich Zeit hätte, ich würde kommen.", "Wenn ich Zeit hätte, würde ich kommen.", "wenn önde: fiil + özne."],
    ["Wenn ich reich bin, würde ich reisen.", "Wenn ich reich wäre, würde ich reisen.", "İki taraf da Konjunktiv II."],
    ["Wenn ich das gewusst hätte, würde ich gekommen.", "Wenn ich das gewusst hätte, wäre ich gekommen.", "Geçmiş: wäre + gekommen."],
    ["Ich wünschte, ich kann fliegen.", "Ich wünschte, ich könnte fliegen.", "Dilek: könnte."]
  ],
  mem: [["rule", "Gerçek dışı koşulda iki taraf da hayal: hätte / wäre / würde."], ["image", "Keşke = Wenn … nur …! (cümle sonunda ünlem)."]],
  q: [
    gap("Wenn ich Zeit ___, würde ich dich besuchen.", "Konjunktiv II", ["hätte"], "hätte.", { habe: "Gerçek dışı: hätte." }),
    gap("Wenn ich reich ___, würde ich reisen.", "Konjunktiv II", ["wäre"], "wäre."),
    gap("Ich wünschte, ich ___ besser Deutsch. (können)", "Konjunktiv II", ["könnte"], "könnte."),
    gap("Wenn ich das gewusst hätte, ___ ich gekommen.", "yardımcı fiil", ["wäre"], "kommen: wäre gekommen.", { hätte: "kommen sein alır: wäre." }),
    gap("Wenn du pünktlich gewesen ___, hättest du den Zug erreicht.", "yardımcı fiil", ["wärst", "wärest"], "wärst."),
    mc("'Vaktim olsa gelirdim.' hangisi?", ["Wenn ich Zeit hätte, würde ich kommen.", "Wenn ich Zeit habe, komme ich.", "Wenn ich Zeit hätte, ich würde kommen."], 0, "İki taraf Konjunktiv II, fiil + özne.", { 1: "Bu gerçek koşul: 'Vaktim olursa gelirim.'" }),
    mc("'Keşke daha çok param olsa!' hangisi?", ["Wenn ich nur mehr Geld hätte!", "Wenn ich nur mehr Geld habe!", "Wenn ich nur mehr Geld hatte!"], 0, "Dilek: hätte."),
    ord("Sıraya koy: Hava daha iyi olsa mangal yapabilirdik.", ["könnten", "wir", "grillen"], ["Wenn das Wetter besser wäre, könnten wir grillen."], "Fiil + özne.", "Wenn das Wetter besser wäre, "),
    tr("Gerçek dışı koşula çevir.", "Wenn wir mehr Platz haben, nehmen wir einen Hund.", ["Wenn wir mehr Platz hätten, würden wir einen Hund nehmen.", "Hätten wir mehr Platz, würden wir einen Hund nehmen."], "hätten … würden."),
    tr("Geçmişe çevir (gerçek dışı).", "Wenn ich es wüsste, würde ich es dir sagen.", ["Wenn ich es gewusst hätte, hätte ich es dir gesagt."], "hätte gewusst … hätte gesagt."),
    fix("Wenn ich reich bin, würde ich reisen.", ["Wenn ich reich wäre, würde ich reisen."], "wäre."),
    fix("Ich wünschte, ich kann fliegen.", ["Ich wünschte, ich könnte fliegen."], "könnte."),
    tl("Ben sen olsam teklifi kabul ederdim.", ["Wenn ich du wäre, würde ich das Angebot annehmen.", "An deiner Stelle würde ich das Angebot annehmen.", "Wenn ich an deiner Stelle wäre, würde ich das Angebot annehmen."], "Wenn ich du wäre …")
  ],
  prod: [
    ["writing", "'Wenn ich ein Jahr frei hätte …' – planlarını yaz (4–5 cümle) ve bir pişmanlığını geçmiş biçimle ekle.", "Wenn ich ein Jahr frei hätte, würde ich durch Südamerika reisen. Ich würde Spanisch lernen und in kleinen Dörfern wohnen. Das wäre ein Traum! Schade, dass ich das nicht nach der Schule gemacht habe. Wenn ich damals mutiger gewesen wäre, hätte ich es gemacht.", "Bir yıl boş olsam Güney Amerika'yı gezerdim. İspanyolca öğrenir ve küçük köylerde yaşardım. Bu bir rüya olurdu! Okuldan sonra bunu yapmamış olmam yazık. O zaman daha cesur olsaydım yapardım.", ["Konjunktiv II iki tarafta", "Geçmiş: wäre … hätte", "Akıcı metin"]],
    ["speaking", "Bir arkadaşınla 'olsaydı ne yapardın' oyunu oyna: iki soru sor, iki cevap ver.", "Was würdest du machen, wenn du eine Million Euro hättest? – Ich würde meinen Eltern ein Haus kaufen. Und wenn du jede Sprache sprechen könntest? – Dann würde ich als Dolmetscherin arbeiten.", "Bir milyon avron olsa ne yapardın? – Aileme bir ev alırdım. Peki her dili konuşabilsen? – O zaman tercüman olarak çalışırdım.", ["Soru ve cevap", "würde / hätte / könnte", "Doğal konuşma"]]
  ],
  rev: [["recall", "Vaktim olsa seni ziyaret ederdim.", "Wenn ich Zeit hätte, würde ich dich besuchen."], ["recognition", "Keşke daha iyi Almanca bilsem.", "Ich wünschte, ich könnte besser Deutsch."], ["production", "Bunu daha önce bilseydim sana yardım ederdim.", "Wenn ich das früher gewusst hätte, hätte ich dir geholfen."], ["contrast", "Vaktim olursa gelirim. / Vaktim olsa gelirdim.", "Wenn ich Zeit habe, komme ich. / Wenn ich Zeit hätte, würde ich kommen."]]
});

L({ id: "B1-18", cv: 2, related: ["B1-03", "B1-19", "B1-20"], src: "Passiv",
  sub: ["werden + Partizip II", "eylem önemli, yapan önemsiz", "von + Dativ (yapan)", "Aktiv nesnesi → Passiv öznesi", "man ile karşılaştırma"],
  goals: ["Präsens'te süreç edilgenini werden + Partizip II ile kurar.", "Etken cümleyi edilgene çevirir: nesne özne olur, fiil çekimi yeni özneye uyar.", "Yapanı gerektiğinde von + Dativ ile ekler; man ile edilgeni karşılaştırır."],
  rules: [
    ["Kuruluş", "werden (çekimli, 2. sırada) + Partizip II (sonda).", "Das Haus wird gebaut.", "ich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie werden."],
    ["Dönüşüm", "Birçok geçişli eylem fiilinde etken cümlenin Akkusativ nesnesi edilgen cümlenin öznesi (Nominativ) olur: Der Brief wird geschrieben. Dativ nesne Dativ kalır: Dem Kind wird geholfen. Yapan ya düşer ya da von + Dativ ile eklenir. Her fiil edilgen yapılmaz (haben, bekommen, kennen gibi).", "Der Mechaniker repariert das Auto. → Das Auto wird (vom Mechaniker) repariert.", "Çoğul özne: Die Briefe werden verschickt."],
    ["Ne zaman?", "Süreçler, talimatlar, haberler, kurallar: kim yaptığının önemli olmadığı durumlar.", "Hier wird nicht geraucht.", "man ile aynı anlam: Man raucht hier nicht."]
  ],
  tables: [["Etken / edilgen", ["Etken (Aktiv)", "Edilgen (Passiv)"], [["Man baut hier ein Haus.", "Hier wird ein Haus gebaut."], ["Der Arzt untersucht den Patienten.", "Der Patient wird vom Arzt untersucht."], ["Die Firma liefert die Möbel.", "Die Möbel werden von der Firma geliefert."], ["Man spricht hier Deutsch.", "Hier wird Deutsch gesprochen."]]]],
  ex: [
    ["Das Haus wird gebaut.", "Ev inşa ediliyor.", "wird gebaut."],
    ["Der Patient wird vom Arzt untersucht.", "Hasta doktor tarafından muayene ediliyor.", "von + Dativ."],
    ["Die Briefe werden morgen verschickt.", "Mektuplar yarın gönderiliyor.", "Çoğul: werden."],
    ["Hier wird Deutsch gesprochen.", "Burada Almanca konuşulur.", "Kural / genel."],
    ["Der Müll wird jeden Dienstag abgeholt.", "Çöp her salı toplanıyor.", "abholen → abgeholt."],
    ["In Deutschland wird viel Brot gegessen.", "Almanya'da çok ekmek yenir.", "Genel bilgi."],
    ["Das Paket wird an der Tür abgegeben.", "Paket kapıda teslim ediliyor.", "Süreç."],
    ["Die Kartoffeln werden geschält und gekocht.", "Patatesler soyulur ve haşlanır.", "Tarif dili."],
    ["Wann wird das Ergebnis bekannt gegeben?", "Sonuç ne zaman açıklanıyor?", "Soru."],
    ["Hier wird nicht geraucht.", "Burada sigara içilmez.", "Öznesiz edilgen."]
  ],
  cmp: [
    ["Aktiv / Passiv", [["Der Bäcker backt das Brot.", "Fırıncı ekmeği pişiriyor."], ["Das Brot wird gebacken.", "Ekmek pişiriliyor."]], "Passiv'de eylem öne çıkar."],
    ["man / Passiv", [["Man trennt hier den Müll.", "Burada çöp ayrılır."], ["Hier wird der Müll getrennt.", "Burada çöp ayrılır."]], "Anlam aynı; Passiv daha resmî."]
  ],
  err: [
    ["Das Haus wird bauen.", "Das Haus wird gebaut.", "Partizip II gerekir."],
    ["Die Briefe wird verschickt.", "Die Briefe werden verschickt.", "Çoğul özne: werden."],
    ["Der Patient wird von dem Arzt untersuchen.", "Der Patient wird vom Arzt untersucht.", "untersucht (Partizip)."],
    ["Den Patienten wird untersucht.", "Der Patient wird untersucht.", "Edilgen özne Nominativ."]
  ],
  mem: [["rule", "werden + Partizip II = edilgen; werden + mastar = gelecek."], ["image", "Passiv'de sahne değişir: yapan perdenin arkasına geçer, nesne öne çıkar."]],
  q: [
    gap("Das Haus ___ gebaut.", "werden", ["wird"], "wird gebaut."),
    gap("Die Briefe ___ morgen verschickt.", "werden", ["werden"], "Çoğul: werden.", { wird: "Özne çoğul: werden." }),
    gap("Der Müll wird jeden Dienstag ___. (abholen)", "Partizip II", ["abgeholt"], "abgeholt."),
    gap("Der Patient wird ___ Arzt untersucht.", "von + dem", ["vom", "von dem"], "vom Arzt."),
    gap("Hier wird Deutsch ___. (sprechen)", "Partizip II", ["gesprochen"], "gesprochen."),
    mc("Hangisi edilgen (Passiv)?", ["Das Auto wird repariert.", "Das Auto wird alt.", "Er wird das Auto reparieren."], 0, "werden + Partizip II.", { 1: "werden + sıfat: olmak.", 2: "werden + mastar: gelecek." }),
    mc("'Burada sigara içilmez.' hangisi?", ["Hier wird nicht geraucht.", "Hier wird nicht rauchen.", "Hier raucht nicht."], 0, "wird … geraucht."),
    ord("Sıraya koy: Patatesler soyulur ve haşlanır.", ["die", "Kartoffeln", "werden", "geschält", "und", "gekocht"], ["Die Kartoffeln werden geschält und gekocht."], "werden + iki Partizip."),
    tr("Passiv'e çevir.", "Der Mechaniker repariert das Auto.", ["Das Auto wird vom Mechaniker repariert.", "Das Auto wird von dem Mechaniker repariert.", "Das Auto wird repariert."], "Nesne → özne."),
    tr("Passiv'e çevir.", "Man trennt hier den Müll.", ["Hier wird der Müll getrennt.", "Der Müll wird hier getrennt."], "man düşer."),
    fix("Die Briefe wird verschickt.", ["Die Briefe werden verschickt."], "werden."),
    fix("Das Haus wird bauen.", ["Das Haus wird gebaut."], "gebaut."),
    tl("Sonuç ne zaman açıklanıyor?", ["Wann wird das Ergebnis bekannt gegeben?", "Wann wird das Ergebnis bekanntgegeben?"], "wird … bekannt gegeben.")
  ],
  prod: [
    ["writing", "Sevdiğin bir yemeğin tarifini edilgen ile yaz (en az beş adım).", "Zuerst werden die Zwiebeln geschnitten. Dann wird das Hackfleisch in der Pfanne angebraten. Die Tomaten werden dazugegeben. Alles wird zehn Minuten gekocht. Zum Schluss wird das Gericht mit Petersilie serviert.", "Önce soğanlar doğranır. Sonra kıyma tavada kavrulur. Domatesler eklenir. Her şey on dakika pişirilir. En son yemek maydanozla servis edilir.", ["werden + Partizip II", "Tekil / çoğul uyumu", "Sıra bildiren zarflar"]],
    ["speaking", "Senin şehrinde neler yapılıyor / inşa ediliyor? Edilgen ile anlat.", "In meiner Stadt wird gerade ein neuer Bahnhof gebaut. Die Straßen werden repariert, und im Park werden viele Bäume gepflanzt.", "Şehrimde şu an yeni bir istasyon inşa ediliyor. Yollar onarılıyor ve parkta birçok ağaç dikiliyor.", ["Passiv Präsens", "gerade / jetzt", "Doğal anlatım"]]
  ],
  rev: [["recall", "Ev inşa ediliyor.", "Das Haus wird gebaut."], ["recognition", "Burada Almanca konuşulur.", "Hier wird Deutsch gesprochen."], ["production", "Çöp her salı toplanıyor.", "Der Müll wird jeden Dienstag abgeholt."], ["contrast", "Doktor oluyor. / Muayene ediliyor.", "Er wird Arzt. / Er wird untersucht."]]
});

L({ id: "B1-19", related: ["B1-18", "B1-01", "A2-02"], src: "Passiv",
  sub: ["Präteritum: wurde + Partizip II", "Perfekt: ist + Partizip II + worden", "worden / geworden ayrımı", "haber ve tarih dili"],
  goals: ["Geçmişte edilgeni wurde + Partizip II ile kurar.", "Perfekt edilgeni ist … worden ile kurar (geworden değil).", "Haber ve tarih metinlerinde edilgen geçmiş biçimlerini anlar."],
  rules: [
    ["Präteritum", "wurde (çekimli) + Partizip II.", "Das Haus wurde 1900 gebaut.", "ich wurde, du wurdest, er wurde, wir wurden, ihr wurdet, sie wurden."],
    ["Perfekt", "sein (çekimli) + Partizip II + worden (sonda).", "Das Haus ist 1900 gebaut worden.", "Edilgende 'worden', 'olmak' anlamında 'geworden': Er ist Arzt geworden."],
    ["Kullanım", "Präteritum edilgen yazıda (haber, tarih), Perfekt edilgen konuşmada daha sık.", "Der Täter wurde gestern festgenommen.", "Plusquamperfekt: war … worden (ileri)."]
  ],
  tables: [["Edilgen zamanlar", ["Zaman", "Örnek"], [["Präsens", "Das Auto wird repariert."], ["Präteritum", "Das Auto wurde repariert."], ["Perfekt", "Das Auto ist repariert worden."], ["Plusquamperfekt", "Das Auto war repariert worden."]]]],
  ex: [
    ["Das Haus wurde 1900 gebaut.", "Ev 1900'de inşa edildi.", "wurde gebaut."],
    ["Mein Fahrrad ist gestohlen worden.", "Bisikletim çalındı.", "ist … worden."],
    ["Amerika wurde 1492 von Kolumbus erreicht.", "Amerika'ya 1492'de Kolomb tarafından ulaşıldı.", "Tarih dili."],
    ["Der Täter wurde gestern festgenommen.", "Fail dün gözaltına alındı.", "Haber dili."],
    ["Die Rechnung ist schon bezahlt worden.", "Fatura zaten ödendi.", "Perfekt."],
    ["Wir wurden sehr freundlich empfangen.", "Çok güler yüzle karşılandık.", "wir wurden."],
    ["Bist du schon operiert worden?", "Ameliyat oldun mu?", "Soru: bist … worden."],
    ["Die Straße wurde wegen Bauarbeiten gesperrt.", "Yol inşaat çalışması nedeniyle kapatıldı.", "gesperrt."],
    ["Das Buch ist in viele Sprachen übersetzt worden.", "Kitap birçok dile çevrildi.", "übersetzt worden."],
    ["Er ist zum Chef gewählt worden.", "Şef seçildi.", "gewählt worden."]
  ],
  cmp: [
    ["worden / geworden", [["Er ist Arzt geworden.", "Doktor oldu."], ["Er ist operiert worden.", "Ameliyat edildi."]], "Edilgende kısa 'worden'."],
    ["Präteritum / Perfekt", [["Die Brücke wurde 1950 gebaut.", "Köprü 1950'de inşa edildi. (yazı)"], ["Die Brücke ist 1950 gebaut worden.", "Köprü 1950'de inşa edildi. (konuşma)"]], "Anlam aynı."]
  ],
  err: [
    ["Mein Fahrrad ist gestohlen geworden.", "Mein Fahrrad ist gestohlen worden.", "Edilgen: worden."],
    ["Das Haus hat gebaut worden.", "Das Haus ist gebaut worden.", "Edilgen Perfekt: sein."],
    ["Die Häuser wurde gebaut.", "Die Häuser wurden gebaut.", "Çoğul: wurden."],
    ["Der Täter wurde gestern festnehmen.", "Der Täter wurde gestern festgenommen.", "Partizip II."]
  ],
  mem: [["rule", "Passiv Perfekt üç parça: ist + Partizip + worden."], ["image", "worden geworden'in 'ge'sini kaybetmiş hâli: edilgen hafifler."]],
  q: [
    gap("Das Haus ___ 1900 gebaut.", "Präteritum", ["wurde"], "wurde gebaut."),
    gap("Mein Fahrrad ist gestohlen ___.", "Perfekt edilgen", ["worden"], "worden.", { geworden: "Edilgende worden." }),
    gap("Wir ___ sehr freundlich empfangen.", "Präteritum", ["wurden"], "wir wurden."),
    gap("Die Rechnung ___ schon bezahlt worden.", "yardımcı fiil", ["ist"], "ist … worden.", { hat: "Edilgen Perfekt: sein." }),
    gap("Der Täter wurde gestern ___. (festnehmen)", "Partizip II", ["festgenommen"], "festgenommen."),
    mc("'Bisikletim çalındı.' hangisi?", ["Mein Fahrrad ist gestohlen worden.", "Mein Fahrrad ist gestohlen geworden.", "Mein Fahrrad hat gestohlen worden."], 0, "ist … worden."),
    mc("Hangisi 'Doktor oldu.' anlamında?", ["Er ist Arzt geworden.", "Er ist Arzt worden.", "Er wurde operiert."], 0, "olmak: geworden."),
    ord("Sıraya koy: Kitap birçok dile çevrildi.", ["das", "Buch", "ist", "in", "viele", "Sprachen", "übersetzt", "worden"], ["Das Buch ist in viele Sprachen übersetzt worden."], "übersetzt worden sonda."),
    tr("Präteritum edilgene çevir.", "Man sperrte die Straße.", ["Die Straße wurde gesperrt."], "wurde gesperrt."),
    tr("Perfekt edilgene çevir.", "Das Auto wird repariert.", ["Das Auto ist repariert worden."], "ist … worden."),
    fix("Mein Fahrrad ist gestohlen geworden.", ["Mein Fahrrad ist gestohlen worden."], "worden."),
    fix("Das Haus hat gebaut worden.", ["Das Haus ist gebaut worden."], "ist."),
    tl("Ameliyat oldun mu?", ["Bist du schon operiert worden?", "Bist du operiert worden?", "Wurdest du operiert?"], "bist … worden.")
  ],
  prod: [
    ["writing", "Kısa bir haber yaz: bir olay (hırsızlık, kaza …) edilgen geçmiş biçimlerle.", "Gestern Abend wurde in der Bahnhofstraße ein Geschäft überfallen. Die Polizei wurde sofort informiert. Zwei Männer wurden kurz danach festgenommen. Niemand ist verletzt worden.", "Dün akşam Bahnhofstraße'de bir dükkân soyuldu. Polise hemen haber verildi. İki adam kısa süre sonra gözaltına alındı. Kimse yaralanmadı.", ["wurde / wurden", "ist … worden", "Haber dili"]],
    ["speaking", "Şehrinin tarihinden iki bilgi ver (edilgen geçmiş).", "Meine Heimatstadt Bursa wurde vor über 2000 Jahren gegründet. Die Große Moschee ist im 14. Jahrhundert gebaut worden.", "Memleketim Bursa 2000 yıldan uzun zaman önce kuruldu. Ulu Cami 14. yüzyılda inşa edildi.", ["Präteritum ve Perfekt edilgen", "Tarih dili", "Doğal anlatım"]]
  ],
  rev: [["recall", "Ev 1900'de inşa edildi.", "Das Haus wurde 1900 gebaut."], ["recognition", "Bisikletim çalındı.", "Mein Fahrrad ist gestohlen worden."], ["production", "Fail dün gözaltına alındı.", "Der Täter wurde gestern festgenommen."], ["contrast", "Doktor oldu. / Ameliyat edildi.", "Er ist Arzt geworden. / Er ist operiert worden."]]
});

L({ id: "B1-20", cv: 3, related: ["B1-18", "A1-19", "B1-19"], src: "Passiv mit Modalverb",
  sub: ["modal + Partizip II + werden", "müssen / können / dürfen / sollen", "geçmiş: musste … werden", "yan cümlede sıra", "kurallar ve talimatlar"],
  goals: ["Modal fiille edilgeni kurar: Das muss repariert werden.", "Präteritum'da modal + Partizip II + werden kullanır (musste … werden).", "Yan cümlede çekimli modalı sona koyar (…, dass das repariert werden muss)."],
  rules: [
    ["Yapı", "Modal (çekimli, 2. sırada) + Partizip II + werden (mastar, sonda).", "Das Auto muss repariert werden.", "Özne Nominativ; modal özneye göre çekilir: Die Fenster müssen geputzt werden."],
    ["Geçmiş", "Präteritum: modal'ın Präteritum'u + Partizip II + werden.", "Das Auto musste repariert werden.", "Perfekt biçimi (hat … werden müssen) ağırdır; Präteritum tercih edilir."],
    ["Yan cümle", "Çekimli modal en sona gider.", "…, weil das Auto repariert werden muss.", "Kurallar: Hier darf nicht geraucht werden."]
  ],
  tables: [["Modal + Passiv", ["Modal", "Örnek", "Türkçe"], [["müssen", "Die Rechnung muss bezahlt werden.", "Faturanın ödenmesi gerek."], ["können", "Das Problem kann gelöst werden.", "Sorun çözülebilir."], ["dürfen", "Hier darf nicht geparkt werden.", "Buraya park edilemez."], ["sollen", "Die Medikamente sollen kühl gelagert werden.", "İlaçlar serin yerde saklanmalı."]]]],
  ex: [
    ["Das Auto muss repariert werden.", "Arabanın tamir edilmesi gerek.", "muss … werden."],
    ["Das Problem kann schnell gelöst werden.", "Sorun hızla çözülebilir.", "kann … werden."],
    ["Hier darf nicht geraucht werden.", "Burada sigara içilemez.", "Yasak."],
    ["Die Formulare müssen bis Freitag abgegeben werden.", "Formların cuma gününe kadar teslim edilmesi gerekiyor.", "Çoğul: müssen."],
    ["Das Medikament soll vor dem Essen eingenommen werden.", "İlaç yemekten önce alınmalı.", "soll … werden."],
    ["Die Wohnung musste renoviert werden.", "Dairenin yenilenmesi gerekti.", "Geçmiş: musste."],
    ["Kann das Paket morgen geliefert werden?", "Paket yarın teslim edilebilir mi?", "Soru."],
    ["Ich glaube, dass der Termin verschoben werden muss.", "Randevunun ertelenmesi gerektiğini düşünüyorum.", "Yan cümle: muss sonda."],
    ["Die Fenster sollten öfter geputzt werden.", "Pencereler daha sık silinmeli.", "sollten: tavsiye."],
    ["Der Fehler konnte nicht gefunden werden.", "Hata bulunamadı.", "konnte … werden."]
  ],
  cmp: [
    ["Etken / edilgen", [["Wir müssen das Auto reparieren.", "Arabayı tamir etmeliyiz."], ["Das Auto muss repariert werden.", "Arabanın tamir edilmesi gerek."]], "Edilgende yapan önemsiz."],
    ["Präsens / Präteritum", [["Das kann gemacht werden.", "Bu yapılabilir."], ["Das konnte nicht gemacht werden.", "Bu yapılamadı."]], "Geçmişte modal değişir."]
  ],
  err: [
    ["Das Auto muss repariert wird.", "Das Auto muss repariert werden.", "Modalden sonra mastar: werden."],
    ["Das Auto muss werden repariert.", "Das Auto muss repariert werden.", "Partizip önce, werden sonda."],
    ["Die Formulare muss abgegeben werden.", "Die Formulare müssen abgegeben werden.", "Çoğul: müssen."],
    ["…, weil das Auto muss repariert werden.", "…, weil das Auto repariert werden muss.", "Yan cümle: modal sonda."]
  ],
  mem: [["rule", "Fiil kümesi: Partizip + werden. Modal ana cümlede ikinci sırada, yan cümlede temel sırada en sonda."], ["image", "Bir tren: muss (lokomotif) … repariert (vagon) werden (son vagon)."]],
  q: [
    gap("Das Auto muss repariert ___.", "mastar", ["werden"], "werden.", { wird: "Modalden sonra mastar: werden." }),
    gap("Hier darf nicht ___ werden. (rauchen)", "Partizip II", ["geraucht"], "geraucht."),
    gap("Die Formulare ___ bis Freitag abgegeben werden.", "müssen", ["müssen"], "Çoğul: müssen."),
    gap("Die Wohnung ___ renoviert werden. (müssen, geçmiş)", "Präteritum", ["musste"], "musste."),
    gap("Der Fehler ___ nicht gefunden werden. (können, geçmiş)", "Präteritum", ["konnte"], "konnte."),
    mc("Doğru olan hangisi?", ["Das Problem kann gelöst werden.", "Das Problem kann werden gelöst.", "Das Problem kann gelöst wird."], 0, "Partizip + werden sonda."),
    mc("Yan cümlede doğru olan hangisi?", ["…, dass der Termin verschoben werden muss.", "…, dass der Termin muss verschoben werden.", "…, dass der Termin verschoben muss werden."], 0, "Modal en sonda."),
    ord("Sıraya koy: İlaç yemekten önce alınmalı.", ["das", "Medikament", "soll", "vor", "dem", "Essen", "eingenommen", "werden"], ["Das Medikament soll vor dem Essen eingenommen werden."], "soll … eingenommen werden."),
    tr("Passiv'e çevir.", "Wir müssen das Auto reparieren.", ["Das Auto muss repariert werden."], "muss … werden."),
    tr("Passiv'e çevir.", "Man kann das Paket morgen liefern.", ["Das Paket kann morgen geliefert werden."], "kann … werden."),
    fix("Das Auto muss repariert wird.", ["Das Auto muss repariert werden."], "werden."),
    fix("Die Formulare muss abgegeben werden.", ["Die Formulare müssen abgegeben werden."], "müssen."),
    tl("Buraya park edilemez.", ["Hier darf nicht geparkt werden."], "darf … geparkt werden.", null, "Almancaya çevir (edilgen ile).")
  ],
  prod: [
    ["writing", "Ev sahibine bir dairede yapılması gerekenleri yaz (müssen / sollten + edilgen).", "Sehr geehrter Herr Wagner, in meiner Wohnung müssen einige Dinge repariert werden. Die Heizung im Bad muss überprüft werden. Das Fenster in der Küche kann nicht mehr geschlossen werden. Außerdem sollten die Wände bald gestrichen werden.", "Sayın Bay Wagner, dairemde bazı şeylerin tamir edilmesi gerekiyor. Banyodaki kaloriferin kontrol edilmesi lazım. Mutfaktaki pencere artık kapatılamıyor. Ayrıca duvarların yakında boyanması gerekir.", ["Modal + Partizip + werden", "Çoğul uyumu", "Resmî ton"]],
    ["speaking", "İş yerindeki kuralları anlat (darf nicht / muss + edilgen).", "Bei uns im Lager darf nicht geraucht werden. Die Sicherheitsschuhe müssen immer getragen werden, und am Abend muss alles aufgeräumt werden.", "Bizim depoda sigara içilemez. Güvenlik ayakkabıları her zaman giyilmeli ve akşamları her şey toplanmalı.", ["darf / muss + Passiv", "Kurallar", "Doğal anlatım"]]
  ],
  rev: [["recall", "Arabanın tamir edilmesi gerek.", "Das Auto muss repariert werden."], ["recognition", "Burada sigara içilemez.", "Hier darf nicht geraucht werden."], ["production", "Sorun hızla çözülebilir.", "Das Problem kann schnell gelöst werden."], ["contrast", "Bu yapılabilir. / Bu yapılamadı.", "Das kann gemacht werden. / Das konnte nicht gemacht werden."]]
});

L({ id: "B1-21", cv: 2, related: ["A2-23", "B1-01", "B1-22"], src: "Temporalsätze: als, wenn",
  sub: ["als: geçmişte tek olay / dönem", "wenn: tekrar (geçmiş dahil), şimdi, gelecek", "immer wenn / jedes Mal wenn", "als Kind / als ich klein war", "wann (soru) ile karıştırmama"],
  goals: ["Geçmişteki tek bir olay veya dönem için als kullanır.", "Tekrarlanan olaylar (geçmişte de) ve şimdi/gelecek için wenn kullanır.", "wann'ı yalnız soru ve dolaylı soru için kullanır."],
  rules: [
    ["als", "Geçmişte bir kez olan olay ya da bir dönem: -dığında / -iken.", "Als ich nach Deutschland kam, sprach ich kein Deutsch.", "Als ich ein Kind war, … (bir dönem, tek seferlik)."],
    ["wenn", "Şimdi ve gelecekte her zaman wenn; geçmişte tekrarlanan olaylar için de wenn (çoğu zaman immer / jedes Mal ile).", "Immer wenn ich Oma besuchte, backte sie Kuchen.", "Gelecek: Wenn ich in Rente bin, ziehe ich ans Meer."],
    ["wann", "wann yalnız soru sözcüğüdür (doğrudan veya dolaylı).", "Weißt du, wann der Kurs beginnt?", "✗ Wann ich Zeit habe, … → Wenn ich Zeit habe, …"]
  ],
  tables: [["als / wenn", ["", "Bir kez", "Tekrar"], [["Geçmiş", "als", "(immer) wenn"], ["Şimdi", "wenn", "wenn"], ["Gelecek", "wenn", "wenn"]], "Soru: wann."]],
  ex: [
    ["Als ich nach Deutschland kam, sprach ich kein Deutsch.", "Almanya'ya geldiğimde hiç Almanca konuşmuyordum.", "als: tek olay."],
    ["Als ich ein Kind war, wohnten wir in Izmir.", "Çocukken İzmir'de oturuyorduk.", "als: dönem."],
    ["Immer wenn ich Oma besuchte, backte sie Kuchen.", "Nineme her gittiğimde pasta yapardı.", "Geçmiş tekrar: wenn."],
    ["Wenn ich müde bin, trinke ich Tee.", "Yorgun olduğumda çay içerim.", "Şimdi: wenn."],
    ["Wenn ich in Rente bin, ziehe ich ans Meer.", "Emekli olduğumda deniz kenarına taşınacağım.", "Gelecek: wenn."],
    ["Als das Telefon klingelte, war ich unter der Dusche.", "Telefon çaldığında duştaydım.", "Tek olay."],
    ["Jedes Mal wenn er kommt, bringt er Blumen mit.", "Her geldiğinde çiçek getirir.", "jedes Mal wenn."],
    ["Als wir uns kennenlernten, studierten wir beide.", "Tanıştığımızda ikimiz de öğrenciydik.", "als."],
    ["Weißt du, wann der Kurs beginnt?", "Kursun ne zaman başladığını biliyor musun?", "Dolaylı soru: wann."],
    ["Wenn es im Winter schneite, bauten wir einen Schneemann.", "Kışın kar yağınca kardan adam yapardık.", "Geçmiş tekrar."]
  ],
  cmp: [
    ["als / wenn (geçmiş)", [["Als ich in Berlin war, habe ich das Museum besucht.", "Berlin'deyken müzeyi gezdim. (bir kez)"], ["Wenn ich in Berlin war, habe ich immer das Museum besucht.", "Berlin'e her gittiğimde müzeyi gezerdim."]], "Bir kez: als; her seferinde: wenn."],
    ["wenn / wann", [["Ruf mich an, wenn du ankommst.", "Vardığında beni ara."], ["Sag mir, wann du ankommst.", "Ne zaman varacağını söyle."]], "wann = ne zaman (soru)."]
  ],
  err: [
    ["Wenn ich nach Deutschland kam, sprach ich kein Deutsch.", "Als ich nach Deutschland kam, sprach ich kein Deutsch.", "Geçmişte tek olay: als."],
    ["Als ich müde bin, trinke ich Tee.", "Wenn ich müde bin, trinke ich Tee.", "Şimdi: wenn."],
    ["Wann ich Zeit habe, komme ich.", "Wenn ich Zeit habe, komme ich.", "wann yalnız soru."],
    ["Als ich ein Kind war, ich wohnte in Izmir.", "Als ich ein Kind war, wohnte ich in Izmir.", "Yan cümle başta: fiil + özne."]
  ],
  mem: [["rule", "Geçmişte BİR kez → als. Geri kalan her şey → wenn. Soru → wann."], ["image", "als bir fotoğraf (tek kare), wenn bir film (tekrar eden sahneler)."]],
  q: [
    gap("___ ich nach Deutschland kam, sprach ich kein Deutsch.", "zaman bağlacı", ["Als"], "Geçmişte tek olay: als.", { Wenn: "Geçmişte bir kez: als." }),
    gap("Immer ___ ich Oma besuchte, backte sie Kuchen.", "zaman bağlacı", ["wenn"], "Tekrar: wenn.", { als: "Tekrar eden olay: wenn." }),
    gap("___ ich müde bin, trinke ich Tee.", "zaman bağlacı", ["Wenn"], "Şimdi: wenn."),
    gap("Weißt du, ___ der Kurs beginnt?", "ne zaman", ["wann"], "Dolaylı soru: wann."),
    gap("___ das Telefon klingelte, war ich unter der Dusche.", "zaman bağlacı", ["Als"], "Tek olay: als."),
    gap("___ ich in Rente bin, ziehe ich ans Meer.", "zaman bağlacı", ["Wenn"], "Gelecek: wenn."),
    mc("'Çocukken İzmir'de oturuyorduk.' hangisi?", ["Als ich ein Kind war, wohnten wir in Izmir.", "Wenn ich ein Kind war, wohnten wir in Izmir.", "Wann ich ein Kind war, wohnten wir in Izmir."], 0, "Dönem: als."),
    mc("Hangisi geçmişte tekrar eden olay?", ["Jedes Mal wenn er kam, brachte er Blumen mit.", "Als er kam, brachte er Blumen mit.", "Wann er kam, brachte er Blumen mit."], 0, "jedes Mal wenn.", { 1: "als tek bir geliş anlatır." }),
    ord("Sıraya koy: Tanıştığımızda ikimiz de öğrenciydik.", ["studierten", "wir", "beide"], ["Als wir uns kennenlernten, studierten wir beide."], "Fiil + özne.", "Als wir uns kennenlernten, "),
    tr("als ya da wenn ile birleştir.", "Es schneite im Winter (immer). Wir bauten einen Schneemann.", ["Wenn es im Winter schneite, bauten wir einen Schneemann.", "Immer wenn es im Winter schneite, bauten wir einen Schneemann.", "Wir bauten einen Schneemann, wenn es im Winter schneite.", "Wir bauten immer einen Schneemann, wenn es im Winter schneite."], "Tekrar: wenn."),
    fix("Wenn ich nach Deutschland kam, sprach ich kein Deutsch.", ["Als ich nach Deutschland kam, sprach ich kein Deutsch."], "als."),
    fix("Wann ich Zeit habe, komme ich.", ["Wenn ich Zeit habe, komme ich."], "wenn."),
    tl("Telefon çaldığında duştaydım.", ["Als das Telefon klingelte, war ich unter der Dusche.", "Als das Telefon geklingelt hat, war ich unter der Dusche.", "Ich war unter der Dusche, als das Telefon klingelte.", "Als das Telefon klingelte, stand ich unter der Dusche."], "als.")
  ],
  prod: [
    ["writing", "Çocukluğunu anlat: bir tek olay (als) ve tekrar eden alışkanlıklar (immer wenn).", "Als ich sieben Jahre alt war, bin ich in die Schule gekommen. Immer wenn die Schule zu Ende war, habe ich mit meinen Freunden Fußball gespielt. Wenn es regnete, spielten wir bei uns zu Hause. Als wir nach Ankara umzogen, war ich sehr traurig.", "Yedi yaşındayken okula başladım. Okul her bittiğinde arkadaşlarımla futbol oynardım. Yağmur yağınca bizim evde oynardık. Ankara'ya taşındığımızda çok üzgündüm.", ["als / wenn doğru", "Fiil + özne", "Präteritum / Perfekt"]],
    ["speaking", "Almanya'daki ilk gününü ve şimdi yaptığın bir alışkanlığı karşılaştır.", "Als ich zum ersten Mal in einen deutschen Supermarkt ging, habe ich nichts verstanden. Heute ist es anders: Wenn ich einkaufe, spreche ich mit der Kassiererin.", "Bir Alman süpermarketine ilk gittiğimde hiçbir şey anlamamıştım. Bugün farklı: Alışveriş yaptığımda kasiyerle konuşuyorum.", ["als / wenn", "Zaman farkı", "Akıcı anlatım"]]
  ],
  rev: [["recall", "Almanya'ya geldiğimde hiç Almanca konuşmuyordum.", "Als ich nach Deutschland kam, sprach ich kein Deutsch."], ["recognition", "Nineme her gittiğimde pasta yapardı.", "Immer wenn ich Oma besuchte, backte sie Kuchen."], ["production", "Çocukken İzmir'de oturuyorduk.", "Als ich ein Kind war, wohnten wir in Izmir."], ["contrast", "Vardığında beni ara. / Ne zaman varacağını söyle.", "Ruf mich an, wenn du ankommst. / Sag mir, wann du ankommst."]]
});

L({ id: "B1-22", cv: 4, related: ["B1-02", "B1-21", "A2-21"], src: "Temporalsätze: bevor, nachdem",
  sub: ["bevor: -meden önce", "nachdem: -dikten sonra", "nachdem'de zaman kayması", "vor / nach + isim", "bevor ile aynı zaman"],
  goals: ["bevor ile önceki eylemi anlatır (Bevor ich esse, wasche ich mir die Hände).", "nachdem ile zaman kaymasını uygular: Perfekt → Präsens, Plusquamperfekt → Präteritum.", "Yan cümleyi edat öbeğine (vor dem Essen, nach der Arbeit) çevirir."],
  rules: [
    ["bevor", "Ana cümledeki olay önce gelir; bevor-cümlesi sonra olanı söyler. İki cümle çoğu zaman aynı zaman kipindedir.", "Bevor ich esse, wasche ich mir die Hände.", "Türkçe: -meden önce."],
    ["nachdem", "nachdem-cümlesindeki olay önce olmuştur; standart dilde bu, bir zaman basamağı geride gösterilir: Perfekt + Präsens/Futur, Plusquamperfekt + Präteritum/Perfekt. Konuşmada Perfekt + Perfekt de olur: Nachdem sie den Brief gelesen hat, hat sie ihn weggeworfen.", "Nachdem ich gegessen habe, gehe ich spazieren. · Nachdem ich gegessen hatte, ging ich spazieren.", "Türkçe: -dikten sonra."],
    ["Edat öbeği", "bevor ↔ vor + Dativ, nachdem ↔ nach + Dativ.", "Bevor ich arbeite … = Vor der Arbeit … · Nachdem ich gegessen habe … = Nach dem Essen …", "ohne … zu / statt … zu gibi bir bevor … zu yapısı yoktur: ✗ Bevor zu essen, … → Bevor ich esse, … / Vor dem Essen …"]
  ],
  tables: [["nachdem: zaman kayması", ["nachdem-cümlesi", "Ana cümle", "Örnek"], [["Perfekt", "Präsens", "Nachdem er angekommen ist, ruft er an."], ["Plusquamperfekt", "Präteritum", "Nachdem er angekommen war, rief er an."], ["Plusquamperfekt", "Perfekt", "Nachdem er angekommen war, hat er angerufen."]]]],
  ex: [
    ["Bevor ich esse, wasche ich mir die Hände.", "Yemekten önce ellerimi yıkarım.", "bevor."],
    ["Nachdem ich gegessen habe, gehe ich spazieren.", "Yemek yedikten sonra yürüyüşe çıkarım.", "Perfekt → Präsens."],
    ["Nachdem sie die Prüfung bestanden hatte, feierte sie.", "Sınavı geçtikten sonra kutladı.", "Plusquamperfekt → Präteritum."],
    ["Bevor wir in Urlaub fahren, gießen wir die Blumen.", "Tatile gitmeden önce çiçekleri sularız.", "bevor."],
    ["Ruf mich an, bevor du losfährst.", "Yola çıkmadan önce beni ara.", "Emir."],
    ["Nachdem er angekommen war, rief er seine Mutter an.", "Vardıktan sonra annesini aradı.", "war angekommen."],
    ["Vor dem Essen wasche ich mir die Hände.", "Yemekten önce ellerimi yıkarım.", "vor + Dativ."],
    ["Nach der Arbeit gehe ich ins Fitnessstudio.", "İşten sonra spor salonuna giderim.", "nach + Dativ."],
    ["Bevor ich nach Deutschland kam, hatte ich nie Schnee gesehen.", "Almanya'ya gelmeden önce hiç kar görmemiştim.", "bevor + Plusquamperfekt ana cümlede."],
    ["Nachdem die Kinder eingeschlafen sind, lesen wir noch ein bisschen.", "Çocuklar uyuduktan sonra biraz daha okuruz.", "eingeschlafen sind."]
  ],
  cmp: [
    ["bevor / nachdem", [["Bevor ich dusche, mache ich Sport.", "Duş almadan önce spor yaparım."], ["Nachdem ich Sport gemacht habe, dusche ich.", "Spor yaptıktan sonra duş alırım."]], "Aynı sıra, farklı bakış."],
    ["Yan cümle / edat", [["Nachdem ich gegessen habe, …", "Yedikten sonra …"], ["Nach dem Essen …", "Yemekten sonra …"]], "Edat öbeği daha kısa."]
  ],
  err: [
    ["Nachdem ich esse, gehe ich spazieren.", "Nachdem ich gegessen habe, gehe ich spazieren.", "nachdem: bir zaman öncesi."],
    ["Nachdem sie angekommen ist, rief sie an.", "Nachdem sie angekommen war, rief sie an.", "Standart dilde Präteritum ana cümle → Plusquamperfekt."],
    ["Bevor ich esse, ich wasche mir die Hände.", "Bevor ich esse, wasche ich mir die Hände.", "Fiil + özne."],
    ["Vor ich esse, wasche ich mir die Hände.", "Bevor ich esse, wasche ich mir die Hände.", "Bağlaç bevor; vor edattır."]
  ],
  mem: [["rule", "Yazıda güvenli eşleşme: nachdem bir basamak geri: Präsens ↔ Perfekt, Präteritum ↔ Plusquamperfekt. Bu yalnız nachdem içindir; sobald, als, während zaman kaydırmaz: Sobald der Film begann, schlief er ein."], ["image", "bevor = kapıdan girmeden önce; nachdem = kapıdan girdikten sonra."]],
  q: [
    gap("___ ich esse, wasche ich mir die Hände.", "-meden önce", ["Bevor"], "bevor.", { Vor: "Bağlaç: bevor." }),
    gap("Nachdem ich gegessen ___, gehe ich spazieren.", "yardımcı fiil", ["habe"], "Perfekt → Präsens."),
    gap("Nachdem sie die Prüfung bestanden ___, feierte sie.", "yardımcı fiil", ["hatte"], "Plusquamperfekt → Präteritum.", { hat: "Ana cümle Präteritum: hatte." }),
    gap("Nachdem er angekommen ___, rief er seine Mutter an.", "yardımcı fiil", ["war"], "war angekommen."),
    gap("___ der Arbeit gehe ich ins Fitnessstudio.", "edat", ["Nach"], "nach + Dativ."),
    mc("Doğru olan hangisi?", ["Nachdem ich gegessen habe, gehe ich spazieren.", "Nachdem ich esse, gehe ich spazieren.", "Nachdem ich gegessen hatte, gehe ich spazieren."], 0, "Perfekt + Präsens.", { 1: "nachdem bir zaman öncesini ister.", 2: "Plusquamperfekt'ten sonra Präteritum gelir." }),
    mc("'Yola çıkmadan önce beni ara.' hangisi?", ["Ruf mich an, bevor du losfährst.", "Ruf mich an, nachdem du losfährst.", "Ruf mich an, vor du losfährst."], 0, "bevor."),
    ord("Sıraya koy: Tatile gitmeden önce çiçekleri sularız.", ["gießen", "wir", "die", "Blumen"], ["Bevor wir in Urlaub fahren, gießen wir die Blumen."], "Fiil + özne.", "Bevor wir in Urlaub fahren, "),
    tr("nachdem ile birleştir (geçmiş).", "Er kam an. Danach rief er an.", ["Nachdem er angekommen war, rief er an.", "Nachdem er angekommen war, hat er angerufen.", "Er rief an, nachdem er angekommen war."], "war angekommen … rief."),
    tr("Edat öbeğiyle yaz.", "Bevor ich esse, wasche ich mir die Hände.", ["Vor dem Essen wasche ich mir die Hände."], "vor dem Essen."),
    fix("Nachdem ich esse, gehe ich spazieren.", ["Nachdem ich gegessen habe, gehe ich spazieren."], "gegessen habe."),
    fix("Nachdem sie angekommen ist, rief sie an.", ["Nachdem sie angekommen war, rief sie an."], "war."),
    tl("Almanya'ya gelmeden önce hiç kar görmemiştim.", ["Bevor ich nach Deutschland kam, hatte ich nie Schnee gesehen.", "Bevor ich nach Deutschland gekommen bin, hatte ich nie Schnee gesehen.", "Bevor ich nach Deutschland kam, hatte ich noch nie Schnee gesehen.", "Ich hatte nie Schnee gesehen, bevor ich nach Deutschland kam."], "bevor.")
  ],
  prod: [
    ["writing", "Sabah rutinini bevor ve nachdem ile anlat (en az dört cümle).", "Bevor ich aufstehe, schaue ich kurz aufs Handy. Nachdem ich geduscht habe, mache ich Frühstück. Bevor ich das Haus verlasse, bringe ich meine Tochter zum Kindergarten. Nachdem ich im Büro angekommen bin, trinke ich einen Kaffee.", "Kalkmadan önce telefona kısaca bakarım. Duş aldıktan sonra kahvaltı hazırlarım. Evden çıkmadan önce kızımı anaokuluna bırakırım. Ofise vardıktan sonra bir kahve içerim.", ["bevor / nachdem", "Zaman kayması", "Fiil + özne"]],
    ["speaking", "Almanya'ya taşınma sürecini anlat: önce ne yaptın, sonra ne oldu?", "Bevor ich nach Deutschland gezogen bin, habe ich einen Deutschkurs gemacht. Nachdem ich angekommen war, musste ich mich beim Bürgeramt anmelden.", "Almanya'ya taşınmadan önce bir Almanca kursuna gittim. Vardıktan sonra belediyeye kayıt yaptırmam gerekti.", ["bevor / nachdem geçmişte", "Plusquamperfekt", "Doğal anlatım"]]
  ],
  rev: [["recall", "Yemekten önce ellerimi yıkarım.", "Bevor ich esse, wasche ich mir die Hände."], ["recognition", "Sınavı geçtikten sonra kutladı.", "Nachdem sie die Prüfung bestanden hatte, feierte sie."], ["production", "İşten sonra spor salonuna giderim.", "Nach der Arbeit gehe ich ins Fitnessstudio."], ["contrast", "Duş almadan önce … / Spor yaptıktan sonra …", "Bevor ich dusche, mache ich Sport. / Nachdem ich Sport gemacht habe, dusche ich."]]
});

L({ id: "B1-23", cv: 4, related: ["B1-21", "B1-22", "A2-12"], src: "Temporalsätze",
  sub: ["während: -iken (aynı anda)", "seit / seitdem: -den beri", "bis: -e kadar", "sobald: -er -mez", "solange: -dığı sürece"],
  goals: ["während, seit(dem), bis, sobald, solange ile zaman yan cümlesi kurar.", "seit(dem) cümlesinde süren durum için Präsens kullanır.", "Bağlaçları edat karşılıklarından (während des Essens, seit einem Jahr, bis Montag) ayırır."],
  rules: [
    ["Eşzamanlılık", "während: iki olay zamanda çakışır; kısa bir olay uzun olanın içinde de olabilir: Während ich frühstückte, klingelte das Telefon. solange: bir durum sürdüğü müddetçe (süre bir sınır ya da koşul): Solange du Fieber hast, bleibst du zu Hause.", "Während ich koche, hört mein Mann Musik.", "während karşıtlık da bildirebilir: Er ist fleißig, während sein Bruder faul ist."],
    ["Başlangıç ve son", "seit / seitdem: bir başlangıçtan beri (bugün de süren durum için çoğu zaman Präsens; yan cümledeki olay bitmişse Perfekt: Seit ich angekommen bin, arbeite ich hier). bis: bir sona kadar.", "Seit ich in Berlin wohne, fahre ich Fahrrad. · Warte, bis ich zurückkomme.", "Türkçe: -den beri / -e kadar."],
    ["Hemen sonra", "sobald: bir olay olur olmaz.", "Sobald ich ankomme, rufe ich dich an.", "Fiil hepsinde sonda; yan cümle başta ise ana cümle fiille başlar."]
  ],
  tables: [["Zaman bağlaçları", ["Bağlaç", "Anlam", "Örnek"], [["während", "-iken", "Während ich koche, …"], ["seit / seitdem", "-den beri", "Seit ich hier wohne, …"], ["bis", "-e kadar", "…, bis der Bus kommt."], ["sobald", "-er -mez", "Sobald ich Zeit habe, …"], ["solange", "-dığı sürece", "Solange du Fieber hast, …"]]]],
  ex: [
    ["Während ich koche, hört mein Mann Musik.", "Ben yemek yaparken eşim müzik dinliyor.", "während."],
    ["Seit ich in Berlin wohne, fahre ich Fahrrad.", "Berlin'de oturduğumdan beri bisiklete biniyorum.", "seit + Präsens."],
    ["Seitdem sie ein Kind hat, schläft sie wenig.", "Çocuğu olduğundan beri az uyuyor.", "seitdem."],
    ["Warte hier, bis ich zurückkomme.", "Ben dönene kadar burada bekle.", "bis."],
    ["Sobald ich ankomme, rufe ich dich an.", "Varır varmaz seni ararım.", "sobald."],
    ["Solange du Fieber hast, bleibst du im Bett.", "Ateşin olduğu sürece yatakta kalıyorsun.", "solange."],
    ["Während wir frühstückten, klingelte das Telefon.", "Biz kahvaltı ederken telefon çaldı.", "Geçmiş."],
    ["Ich bleibe im Büro, bis die Arbeit fertig ist.", "İş bitene kadar ofiste kalıyorum.", "bis."],
    ["Sobald der Film zu Ende war, gingen wir nach Hause.", "Film biter bitmez eve gittik.", "Geçmiş sobald."],
    ["Während des Essens spricht man nicht mit vollem Mund.", "Yemek sırasında ağız doluyken konuşulmaz.", "Edat: während + Genitiv."]
  ],
  cmp: [
    ["Bağlaç / edat", [["Während ich esse, …", "Ben yerken …"], ["Während des Essens …", "Yemek sırasında …"]], "Bağlaç + yan cümle; edat + Genitiv."],
    ["seit / seitdem", [["Seit einem Jahr lerne ich Deutsch.", "Bir yıldır Almanca öğreniyorum."], ["Seit(dem) ich hier wohne, lerne ich Deutsch.", "Burada oturduğumdan beri Almanca öğreniyorum."]], "seit edat (Dativ) da, bağlaç da olabilir; seitdem bağlaç ya da zarf olur (Seitdem lerne ich Deutsch: o zamandan beri)."]
  ],
  err: [
    ["Seit ich in Berlin wohne, bin ich Fahrrad gefahren. (bugün de süren alışkanlık için)", "Seit ich in Berlin wohne, fahre ich Fahrrad.", "Bugüne kadar süren durum: Präsens."],
    ["Sobald ich ankomme, ich rufe dich an.", "Sobald ich ankomme, rufe ich dich an.", "Fiil + özne."],
    ["Warte hier, bis ich komme zurück.", "Warte hier, bis ich zurückkomme.", "Fiil sonda."],
    ["Während ich koche, mein Mann hört Musik.", "Während ich koche, hört mein Mann Musik.", "Ana cümle fiille başlar."]
  ],
  mem: [["rule", "seit = bugüne kadar süren çizgi → durum hâlâ sürüyorsa çoğu zaman Präsens. Geçmişe bakarken Präteritum da olur: Damals wohnte ich seit zwei Jahren dort."], ["image", "sobald bir düğme: basar basmaz olur."]],
  q: [
    gap("___ ich koche, hört mein Mann Musik.", "-iken", ["Während"], "während."),
    gap("Seit ich in Berlin wohne, ___ ich Fahrrad. (fahren)", "Präsens", ["fahre"], "Süren durum: Präsens.", { "bin gefahren": "Süren durum için Präsens." }),
    gap("Warte hier, ___ ich zurückkomme.", "-e kadar", ["bis"], "bis."),
    gap("___ ich ankomme, rufe ich dich an.", "-er -mez", ["Sobald"], "sobald."),
    gap("___ du Fieber hast, bleibst du im Bett.", "-dığı sürece", ["Solange"], "solange."),
    gap("Während ___ Essens spricht man nicht.", "artikel", ["des"], "während + Genitiv."),
    mc("'Biz kahvaltı ederken telefon çaldı.' hangisi?", ["Während wir frühstückten, klingelte das Telefon.", "Bis wir frühstückten, klingelte das Telefon.", "Während wir frühstückten, das Telefon klingelte."], 0, "während; fiil + özne."),
    mc("'Film biter bitmez eve gittik.' hangisi?", ["Sobald der Film zu Ende war, gingen wir nach Hause.", "Solange der Film zu Ende war, gingen wir nach Hause.", "Bis der Film zu Ende war, gingen wir nach Hause."], 0, "sobald."),
    ord("Sıraya koy: İş bitene kadar ofiste kalıyorum.", ["bis", "die", "Arbeit", "fertig", "ist"], ["Ich bleibe im Büro, bis die Arbeit fertig ist."], "ist sonda.", "Ich bleibe im Büro, "),
    tr("seitdem ile birleştir.", "Sie hat ein Kind. Seitdem schläft sie wenig.", ["Seitdem sie ein Kind hat, schläft sie wenig.", "Seit sie ein Kind hat, schläft sie wenig."], "seitdem + Präsens."),
    fix("Sobald ich ankomme, ich rufe dich an.", ["Sobald ich ankomme, rufe ich dich an."], "rufe ich."),
    fix("Warte hier, bis ich komme zurück.", ["Warte hier, bis ich zurückkomme."], "zurückkomme."),
    tl("Berlin'de oturduğumdan beri bisiklete biniyorum.", ["Seit ich in Berlin wohne, fahre ich Fahrrad.", "Seitdem ich in Berlin wohne, fahre ich Fahrrad.", "Seit ich in Berlin wohne, fahre ich Rad.", "Ich fahre Fahrrad, seit ich in Berlin wohne."], "seit + Präsens.")
  ],
  prod: [
    ["writing", "Almanya'daki hayatının değişimini anlat: seit, während, sobald, bis.", "Seit ich in Deutschland lebe, habe ich viele neue Freunde. Während ich arbeite, sind meine Kinder in der Schule. Sobald ich die B1-Prüfung bestanden habe, suche ich eine bessere Stelle. Bis es so weit ist, lerne ich jeden Abend.", "Almanya'da yaşadığımdan beri birçok yeni arkadaşım var. Ben çalışırken çocuklarım okulda. B1 sınavını geçer geçmez daha iyi bir iş arayacağım. O zamana kadar her akşam çalışıyorum.", ["Beş bağlaç", "seit + Präsens", "Fiil sırası"]],
    ["speaking", "Bir arkadaşına yolculuk planı anlat: varır varmaz, beklerken, dönene kadar.", "Sobald ich in Istanbul lande, schicke ich dir eine Nachricht. Während ich auf den Koffer warte, rufe ich meine Mutter an. Und bis ich zurückkomme, kannst du meine Pflanzen gießen?", "İstanbul'a iner inmez sana mesaj atarım. Valizi beklerken annemi ararım. Ben dönene kadar bitkilerimi sulayabilir misin?", ["sobald / während / bis", "Fiil + özne", "Doğal rica"]]
  ],
  rev: [["recall", "Ben yemek yaparken eşim müzik dinliyor.", "Während ich koche, hört mein Mann Musik."], ["recognition", "Varır varmaz seni ararım.", "Sobald ich ankomme, rufe ich dich an."], ["production", "Ben dönene kadar burada bekle.", "Warte hier, bis ich zurückkomme."], ["contrast", "Ben yerken … / Yemek sırasında …", "Während ich esse, … / Während des Essens …"]]
});
