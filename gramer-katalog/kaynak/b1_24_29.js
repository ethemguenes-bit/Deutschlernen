// B1-24, B1-26 … B1-29 (B1-25 pilot)
L({ id: "B1-24", cv: 3, related: ["A2-21", "A2-26", "B1-25"], src: "Kausale und konsekutive Konnektoren",
  sub: ["weil / da (yan cümle)", "denn (sıfır konum)", "nämlich (orta alan)", "deshalb / daher / deswegen (sonuç zarfı)", "sodass / so … dass (sonuç yan cümlesi)"],
  goals: ["Neden bildiren weil, da, denn, nämlich arasındaki söz dizimi farkını uygular.", "Sonuç bildiren deshalb / daher ile sodass, so … dass kullanır.", "Aynı ilişkiyi farklı bağlaçlarla yeniden yazar."],
  rules: [
    ["Neden", "weil / da: yan cümle, fiil sonda (da çoğu zaman başta, bilinen neden). denn: sıfır konum, ana cümle düzeni. nämlich: ikinci cümlenin orta alanında.", "Ich bleibe zu Hause, weil ich krank bin. · …, denn ich bin krank. · Ich bin nämlich krank.", "nämlich hiçbir zaman cümle başında durmaz."],
    ["Sonuç", "deshalb, deswegen, daher, darum: zarf, 1. öğe → fiil + özne. sodass: yan cümle, fiil sonda.", "Es regnete stark, sodass das Spiel abgesagt wurde.", "Ayrık biçim: so + sıfat + dass: Es regnete so stark, dass …"],
    ["Edat karşılığı", "wegen + Genitiv (neden), infolge + Genitiv / aufgrund + Genitiv (resmî).", "Aufgrund des Regens wurde das Spiel abgesagt.", "B1-05 ile birlikte çalış."]
  ],
  tables: [["Neden ve sonuç", ["Sözcük", "Tür", "Sıra", "Örnek"], [["weil / da", "yan cümle", "fiil sonda", "…, weil ich müde bin."], ["denn", "sıfır konum", "özne + fiil", "…, denn ich bin müde."], ["nämlich", "zarf (orta alan)", "fiil + … nämlich", "Ich bin nämlich müde."], ["deshalb / daher", "zarf (1. öğe)", "fiil + özne", "…, deshalb gehe ich."], ["sodass", "yan cümle", "fiil sonda", "…, sodass ich ging."], ["so … dass", "yan cümle", "fiil sonda", "so müde, dass ich ging."]]]],
  ex: [
    ["Ich bleibe zu Hause, weil ich krank bin.", "Hasta olduğum için evde kalıyorum.", "weil."],
    ["Da der Zug Verspätung hatte, kamen wir zu spät.", "Tren geciktiği için geç kaldık.", "da başta."],
    ["Ich gehe früh ins Bett, denn ich bin müde.", "Erken yatıyorum, çünkü yorgunum.", "denn."],
    ["Ich kann heute nicht kommen. Ich muss nämlich arbeiten.", "Bugün gelemem. Çünkü çalışmam lazım.", "nämlich."],
    ["Es hat stark geregnet, deshalb ist das Spiel ausgefallen.", "Çok yağmur yağdı, bu yüzden maç iptal oldu.", "deshalb."],
    ["Es regnete stark, sodass das Spiel abgesagt wurde.", "Çok yağmur yağdı, öyle ki maç iptal edildi.", "sodass."],
    ["Er war so müde, dass er sofort einschlief.", "O kadar yorgundu ki hemen uyudu.", "so … dass."],
    ["Die Miete ist gestiegen, daher suchen wir eine neue Wohnung.", "Kira arttı, bu yüzden yeni bir daire arıyoruz.", "daher."],
    ["Aufgrund des Streiks fahren heute keine Busse.", "Grev nedeniyle bugün otobüs yok.", "aufgrund + Gen."],
    ["Das Essen war so lecker, dass ich zweimal nachgenommen habe.", "Yemek o kadar lezzetliydi ki iki kez daha aldım.", "so … dass."]
  ],
  cmp: [
    ["weil / denn / nämlich", [["…, weil ich müde bin.", "yorgun olduğum için"], ["…, denn ich bin müde.", "çünkü yorgunum"], ["Ich bin nämlich müde.", "Çünkü yorgunum."]], "Anlam aynı, sıra farklı."],
    ["deshalb / sodass", [["Es war kalt, deshalb blieben wir drinnen.", "Soğuktu, bu yüzden içeride kaldık."], ["Es war kalt, sodass wir drinnen blieben.", "Soğuktu, öyle ki içeride kaldık."]], "deshalb: V2; sodass: fiil sonda."]
  ],
  err: [
    ["Ich gehe früh ins Bett, denn ich müde bin.", "Ich gehe früh ins Bett, denn ich bin müde.", "denn: ana cümle düzeni."],
    ["Nämlich muss ich arbeiten.", "Ich muss nämlich arbeiten.", "nämlich başta olmaz."],
    ["Es regnete stark, sodass wurde das Spiel abgesagt.", "Es regnete stark, sodass das Spiel abgesagt wurde.", "sodass: fiil sonda."],
    ["Er war so müde, deshalb er schlief sofort ein.", "Er war so müde, dass er sofort einschlief.", "so … dass."]
  ],
  mem: [["rule", "weil/da/sodass fiili iter; denn dokunmaz; deshalb fiili öne çeker."], ["image", "nämlich bir açıklama notu: cümlenin ortasına iliştirilir."]],
  q: [
    gap("Ich gehe früh ins Bett, ___ ich bin müde.", "çünkü (sıfır konum)", ["denn"], "denn + ana cümle.", { weil: "Ana cümle düzeni: denn." }),
    gap("___ der Zug Verspätung hatte, kamen wir zu spät.", "neden (başta)", ["Da", "Weil"], "da / weil."),
    gap("Ich kann nicht kommen. Ich muss ___ arbeiten.", "açıklama", ["nämlich"], "nämlich orta alanda."),
    gap("Es regnete stark, ___ das Spiel abgesagt wurde.", "sonuç", ["sodass", "so dass", "weshalb", "weswegen"], "sodass + fiil sonda."),
    gap("Er war ___ müde, dass er sofort einschlief.", "o kadar", ["so", "derart", "dermaßen"], "so … dass."),
    mc("Doğru olan hangisi?", ["Es hat geregnet, deshalb ist das Spiel ausgefallen.", "Es hat geregnet, deshalb das Spiel ist ausgefallen.", "Es hat geregnet, deshalb das Spiel ausgefallen ist."], 0, "deshalb + fiil + özne."),
    mc("Hangisinde nämlich doğru yerde?", ["Ich bin nämlich krank.", "Nämlich bin ich krank.", "Ich bin krank nämlich, …"], 0, "Orta alanda."),
    ord("Sıraya koy: Kira arttı, bu yüzden yeni bir daire arıyoruz.", ["daher", "suchen", "wir", "eine", "neue", "Wohnung"], ["Die Miete ist gestiegen, daher suchen wir eine neue Wohnung."], "daher + fiil.", "Die Miete ist gestiegen, "),
    tr("denn ile yeniden yaz.", "Ich bleibe zu Hause, weil ich krank bin.", ["Ich bleibe zu Hause, denn ich bin krank."], "denn + ana cümle."),
    tr("so … dass ile birleştir.", "Das Essen war sehr lecker. Ich habe zweimal nachgenommen.", ["Das Essen war so lecker, dass ich zweimal nachgenommen habe."], "so lecker, dass."),
    fix("Ich gehe früh ins Bett, denn ich müde bin.", ["Ich gehe früh ins Bett, denn ich bin müde."], "denn ich bin."),
    fix("Es regnete stark, sodass wurde das Spiel abgesagt.", ["Es regnete stark, sodass das Spiel abgesagt wurde."], "Fiil sonda."),
    tl("Grev nedeniyle bugün otobüs yok.", ["Aufgrund des Streiks fahren heute keine Busse.", "Wegen des Streiks fahren heute keine Busse.", "Infolge des Streiks fahren heute keine Busse.", "Wegen des Streiks gibt es heute keine Busse."], "aufgrund / wegen + Genitiv.")
  ],
  prod: [
    ["writing", "Bir kursu neden bıraktığını açıklayan kısa bir e-posta: weil, denn, nämlich, deshalb, sodass.", "Liebe Frau Krüger, leider kann ich den Kurs nicht weitermachen, weil ich eine neue Stelle habe. Ich arbeite nämlich jetzt im Schichtdienst. Die Arbeitszeiten ändern sich jede Woche, sodass ich nicht regelmäßig kommen kann. Deshalb möchte ich mich abmelden.", "Sevgili Bayan Krüger, maalesef kursa devam edemiyorum, çünkü yeni bir işim var. Şu an vardiyalı çalışıyorum. Çalışma saatleri her hafta değişiyor, öyle ki düzenli gelemiyorum. Bu yüzden kaydımı sildirmek istiyorum.", ["Beş bağlaç doğru", "Söz dizimi", "Resmî ton"]],
    ["speaking", "Kötü bir güne neden ve sonuçlarıyla bak: so … dass, deshalb.", "Heute war ich so müde, dass ich den Wecker nicht gehört habe. Deshalb habe ich den Bus verpasst. Ich war nämlich bis spät in der Nacht wach.", "Bugün o kadar yorgundum ki alarmı duymadım. Bu yüzden otobüsü kaçırdım. Çünkü gece geç saate kadar uyanıktım.", ["so … dass", "deshalb / nämlich", "Doğal anlatım"]]
  ],
  rev: [["recall", "Erken yatıyorum, çünkü yorgunum.", "Ich gehe früh ins Bett, denn ich bin müde."], ["recognition", "O kadar yorgundu ki hemen uyudu.", "Er war so müde, dass er sofort einschlief."], ["production", "Bugün gelemem. Çünkü çalışmam lazım.", "Ich kann heute nicht kommen. Ich muss nämlich arbeiten."], ["contrast", "…, weil ich müde bin. / …, denn ich bin müde.", "Ich gehe, weil ich müde bin. / Ich gehe, denn ich bin müde."]]
});

L({ id: "B1-26", cv: 3, related: ["A2-26", "A1-05", "B1-24"], src: "Mehrteilige Konnektoren",
  sub: ["sowohl … als auch", "weder … noch", "entweder … oder", "nicht nur … sondern auch", "zwar … aber", "je … desto"],
  goals: ["İkili bağlaçları (sowohl … als auch, weder … noch, entweder … oder, nicht nur … sondern auch, zwar … aber) anlamlarına göre kullanır.", "weder … noch ile olumsuzluğu tek kez ifade eder (ikinci olumsuz yok).", "je … desto + karşılaştırma ile orantı cümlesi kurar."],
  rules: [
    ["Ekleme ve seçim", "sowohl … als auch: hem … hem de. nicht nur … sondern auch: sadece … değil, … de. entweder … oder: ya … ya da. weder … noch: ne … ne de.", "Ich spreche sowohl Türkisch als auch Deutsch.", "weder … noch zaten olumsuzdur: ✗ weder … noch nicht."],
    ["zwar … aber", "Bir şeyi kabul edip karşıt bir şey ekler: gerçi … ama.", "Die Wohnung ist zwar klein, aber sie ist billig.", "zwar çoğunlukla orta alanda, Vorfeld'de de olabilir (sonra V2): Zwar ist die Wohnung klein, aber sie ist günstig. aber sıfır konumda. nicht nur … sondern auch ve je … desto ile virgül konur: Je länger ich hier lebe, desto mehr gefällt es mir."],
    ["je … desto", "Orantı: ne kadar …, o kadar. je-cümlesi yan cümle (fiil sonda); desto + karşılaştırma + fiil + özne.", "Je mehr ich lerne, desto besser verstehe ich.", "desto yerine umso da kullanılır."]
  ],
  tables: [["İkili bağlaçlar", ["Bağlaç", "Anlam", "Örnek"], [["sowohl … als auch", "hem … hem de", "sowohl Kaffee als auch Tee"], ["weder … noch", "ne … ne de", "weder Kaffee noch Tee"], ["entweder … oder", "ya … ya da", "entweder heute oder morgen"], ["nicht nur … sondern auch", "sadece … değil … de", "nicht nur klug, sondern auch nett"], ["zwar … aber", "gerçi … ama", "zwar teuer, aber gut"], ["je … desto", "ne kadar … o kadar", "je älter, desto klüger"]]]],
  ex: [
    ["Ich spreche sowohl Türkisch als auch Deutsch.", "Hem Türkçe hem Almanca konuşuyorum.", "sowohl … als auch."],
    ["Ich trinke weder Kaffee noch Tee.", "Ne kahve ne çay içerim.", "weder … noch."],
    ["Wir fahren entweder mit dem Zug oder mit dem Bus.", "Ya trenle ya da otobüsle gideceğiz.", "entweder … oder."],
    ["Sie ist nicht nur klug, sondern auch sehr nett.", "Sadece akıllı değil, aynı zamanda çok iyi biri.", "nicht nur … sondern auch."],
    ["Die Wohnung ist zwar klein, aber sie ist billig.", "Daire gerçi küçük ama ucuz.", "zwar … aber."],
    ["Je mehr ich lerne, desto besser verstehe ich.", "Ne kadar çok çalışırsam o kadar iyi anlıyorum.", "je … desto."],
    ["Er hat weder angerufen noch geschrieben.", "Ne aradı ne yazdı.", "Fiillerle weder … noch."],
    ["Entweder du hilfst mir, oder ich mache es allein.", "Ya bana yardım edersin ya da tek başıma yaparım.", "entweder sıfır konum."],
    ["Je früher wir losfahren, desto weniger Stau gibt es.", "Ne kadar erken çıkarsak o kadar az trafik olur.", "desto + weniger."],
    ["Das Hotel war zwar teuer, aber das Frühstück war super.", "Otel gerçi pahalıydı ama kahvaltı harikaydı.", "zwar … aber."]
  ],
  cmp: [
    ["sowohl … als auch / weder … noch", [["Ich mag sowohl Katzen als auch Hunde.", "Hem kedileri hem köpekleri severim."], ["Ich mag weder Katzen noch Hunde.", "Ne kedileri ne köpekleri severim."]], "Olumlu / olumsuz ikili."],
    ["aber / zwar … aber", [["Die Wohnung ist klein, aber billig.", "Daire küçük ama ucuz."], ["Die Wohnung ist zwar klein, aber billig.", "Daire gerçi küçük ama ucuz."]], "zwar karşıtlığı önceden haber verir."]
  ],
  err: [
    ["Ich trinke weder Kaffee noch keinen Tee.", "Ich trinke weder Kaffee noch Tee.", "weder … noch zaten olumsuz."],
    ["Je mehr ich lerne, desto ich verstehe besser.", "Je mehr ich lerne, desto besser verstehe ich.", "desto + karşılaştırma + fiil + özne."],
    ["Ich spreche sowohl Türkisch als Deutsch.", "Ich spreche sowohl Türkisch als auch Deutsch.", "als auch."],
    ["Sie ist nicht nur klug, aber auch nett.", "Sie ist nicht nur klug, sondern auch nett.", "nicht nur … sondern auch."]
  ],
  mem: [["rule", "weder … noch = tek olumsuzluk; başka nicht/kein ekleme."], ["image", "je … desto bir terazi: bir kefe artınca öteki de artar."]],
  q: [
    gap("Ich spreche sowohl Türkisch ___ auch Deutsch.", "ikili bağlaç", ["als"], "sowohl … als auch."),
    gap("Ich trinke ___ Kaffee noch Tee.", "ne … ne", ["weder"], "weder … noch."),
    gap("Sie ist nicht nur klug, ___ auch nett.", "ikili bağlaç", ["sondern"], "nicht nur … sondern auch.", { aber: "nicht nur … sondern auch." }),
    gap("Die Wohnung ist ___ klein, aber billig.", "gerçi", ["zwar"], "zwar … aber."),
    gap("Je mehr ich lerne, ___ besser verstehe ich.", "o kadar", ["desto", "umso"], "je … desto."),
    gap("Wir fahren ___ mit dem Zug oder mit dem Bus.", "ya … ya da", ["entweder"], "entweder … oder."),
    mc("Doğru olan hangisi?", ["Je früher wir losfahren, desto weniger Stau gibt es.", "Je früher wir losfahren, desto es gibt weniger Stau.", "Je früher fahren wir los, desto weniger Stau gibt es."], 0, "je: fiil sonda; desto + karş. + fiil."),
    mc("'Ne aradı ne yazdı.' hangisi?", ["Er hat weder angerufen noch geschrieben.", "Er hat weder angerufen noch nicht geschrieben.", "Er hat nicht angerufen noch geschrieben."], 0, "weder … noch."),
    ord("Sıraya koy: Ne kadar çok çalışırsam o kadar iyi anlıyorum.", ["desto", "besser", "verstehe", "ich"], ["Je mehr ich lerne, desto besser verstehe ich."], "desto + besser + fiil + özne.", "Je mehr ich lerne, "),
    tr("sowohl … als auch ile birleştir.", "Ich mag Katzen. Ich mag auch Hunde.", ["Ich mag sowohl Katzen als auch Hunde.", "Ich mag sowohl Hunde als auch Katzen."], "sowohl … als auch."),
    tr("weder … noch ile birleştir.", "Ich mag keine Katzen. Ich mag auch keine Hunde.", ["Ich mag weder Katzen noch Hunde.", "Ich mag weder Hunde noch Katzen."], "weder … noch: kein düşer."),
    fix("Ich trinke weder Kaffee noch keinen Tee.", ["Ich trinke weder Kaffee noch Tee."], "kein düşer."),
    tl("Daire gerçi küçük ama ucuz.", ["Die Wohnung ist zwar klein, aber billig.", "Die Wohnung ist zwar klein, aber sie ist billig.", "Die Wohnung ist zwar klein, aber günstig.", "Zwar ist die Wohnung klein, aber sie ist billig."], "zwar … aber.")
  ],
  prod: [
    ["writing", "İki şehri karşılaştır (memleketin ve Almanya'daki şehrin): en az dört ikili bağlaç.", "Sowohl in Izmir als auch in Hamburg gibt es einen Hafen. Izmir ist zwar wärmer, aber Hamburg hat mehr Grünflächen. In Hamburg gibt es weder Berge noch Strände. Je länger ich hier lebe, desto mehr gefällt mir die Stadt.", "Hem İzmir'de hem Hamburg'da liman var. İzmir gerçi daha sıcak, ama Hamburg'da daha çok yeşil alan var. Hamburg'da ne dağ ne plaj var. Burada ne kadar uzun yaşarsam şehir o kadar çok hoşuma gidiyor.", ["Dört farklı ikili bağlaç", "je … desto sırası", "Karşılaştırma"]],
    ["speaking", "Hafta sonu planı: ya … ya da, hem … hem de.", "Am Samstag gehen wir entweder ins Schwimmbad oder in den Zoo. Am Sonntag besuchen wir sowohl meine Eltern als auch meine Schwester.", "Cumartesi ya yüzme havuzuna ya da hayvanat bahçesine gideceğiz. Pazar hem annemleri hem kız kardeşimi ziyaret edeceğiz.", ["entweder … oder", "sowohl … als auch", "Doğal plan"]]
  ],
  rev: [["recall", "Hem Türkçe hem Almanca konuşuyorum.", "Ich spreche sowohl Türkisch als auch Deutsch."], ["recognition", "Ne kahve ne çay içerim.", "Ich trinke weder Kaffee noch Tee."], ["production", "Ne kadar çok çalışırsam o kadar iyi anlıyorum.", "Je mehr ich lerne, desto besser verstehe ich."], ["contrast", "Hem kedileri hem köpekleri … / Ne kedileri ne köpekleri …", "Ich mag sowohl Katzen als auch Hunde. / Ich mag weder Katzen noch Hunde."]]
});

L({ id: "B1-27", cv: 3, related: ["A2-14", "B1-28", "B1-11"], src: "Verben mit Präpositionalobjekt",
  sub: ["edat sabittir, anlamla değil fiille öğrenilir", "Akkusativ edatlı: warten auf, sich freuen auf, denken an, sich kümmern um", "Dativ edatlı: teilnehmen an, sich beschäftigen mit, träumen von, Angst haben vor", "auf / über: sich freuen auf ≠ sich freuen über", "Türkçe hâl eki ile karşılaştırma"],
  goals: ["Sık edatlı fiilleri edatı ve hâliyle birlikte kullanır.", "Aynı fiilin farklı edatla farklı anlam taşıdığını bilir (sich freuen auf / über).", "Türkçedeki hâl ekinden farklı edatları (beklemek → warten auf) ezberler."],
  rules: [
    ["Sabit edat", "Bu fiillerde edat fiile bağlıdır ve hâli de edat belirler. auf ve über bu fiillerde çoğunlukla Akkusativ alır.", "Ich warte auf den Bus. · Ich denke an dich.", "Fiili hep edat + hâl ile öğren: warten auf + Akk."],
    ["Sık fiiller (Akk.)", "warten auf, sich freuen auf / über, denken an, sich erinnern an, sich kümmern um, sich interessieren für, sich ärgern über, sich bewerben um, sprechen über, sich verlassen auf.", "Ich interessiere mich für Musik.", "Türkçe: müziğe ilgi duyuyorum (yönelme), Almanca für."],
    ["Sık fiiller (Dat.)", "teilnehmen an, sich beschäftigen mit, anfangen mit, aufhören mit, träumen von, erzählen von, Angst haben vor, sich verabschieden von, fragen nach, abhängen von.", "Ich habe Angst vor Hunden.", "Türkçe: köpeklerden korkuyorum (ayrılma), Almanca vor."]
  ],
  tables: [["Türkçe / Almanca", ["Türkçe", "Almanca", "Hâl"], [["-i beklemek", "warten auf", "Akk."], ["-i düşünmek", "denken an", "Akk."], ["-e ilgi duymak", "sich interessieren für", "Akk."], ["-den korkmak", "Angst haben vor", "Dat."], ["-e katılmak", "teilnehmen an", "Dat."], ["ile uğraşmak", "sich beschäftigen mit", "Dat."], ["-i hayal etmek", "träumen von", "Dat."], ["-e bakmak (ilgilenmek)", "sich kümmern um", "Akk."]]]],
  ex: [
    ["Ich warte auf den Bus.", "Otobüsü bekliyorum.", "warten auf + Akk."],
    ["Ich freue mich auf den Urlaub.", "Tatili dört gözle bekliyorum.", "Gelecek: auf."],
    ["Ich freue mich über das Geschenk.", "Hediyeye sevindim.", "Olmuş şey: über."],
    ["Sie interessiert sich für Kunst.", "Sanata ilgi duyuyor.", "für + Akk."],
    ["Wir nehmen an einem Deutschkurs teil.", "Bir Almanca kursuna katılıyoruz.", "an + Dat."],
    ["Mein Sohn hat Angst vor Hunden.", "Oğlum köpeklerden korkuyor.", "vor + Dat."],
    ["Wer kümmert sich um die Kinder?", "Çocuklarla kim ilgileniyor?", "um + Akk."],
    ["Ich denke oft an meine Heimat.", "Memleketimi sık sık düşünüyorum.", "an + Akk."],
    ["Er träumt von einem eigenen Haus.", "Kendine ait bir ev hayal ediyor.", "von + Dat."],
    ["Ich habe mich über den Lärm geärgert.", "Gürültüye sinirlendim.", "über + Akk."],
    ["Das hängt vom Wetter ab.", "Bu havaya bağlı.", "abhängen von + Dat."]
  ],
  cmp: [
    ["sich freuen auf / über", [["Ich freue mich auf das Wochenende.", "Hafta sonunu dört gözle bekliyorum."], ["Ich freue mich über deinen Besuch.", "Ziyaretine sevindim."]], "auf: gelecek; über: olan şey."],
    ["denken an / denken über", [["Ich denke an dich.", "Seni düşünüyorum (aklımdasın)."], ["Was denkst du über den Film?", "Film hakkında ne düşünüyorsun?"]], "an: aklında olmak; über: görüş."]
  ],
  err: [
    ["Ich warte den Bus.", "Ich warte auf den Bus.", "warten auf."],
    ["Ich habe Angst von Hunden.", "Ich habe Angst vor Hunden.", "Angst haben vor."],
    ["Ich interessiere mich an Musik.", "Ich interessiere mich für Musik.", "sich interessieren für."],
    ["Ich nehme an einen Kurs teil.", "Ich nehme an einem Kurs teil.", "teilnehmen an + Dativ."]
  ],
  mem: [["rule", "Fiil + edat + hâl üçlüsünü kartla ezberle: warten | auf | Akk."], ["image", "auf ileriye (gelecek tatile), über yukarıdan bakar (olmuş hediyeye)."]],
  q: [
    gap("Ich warte ___ den Bus.", "edat", ["auf"], "warten auf."),
    gap("Ich freue mich ___ das Geschenk. (aldım)", "edat", ["über"], "Olmuş şey: über.", { auf: "Gelecek için auf; olan şey için über." }),
    gap("Ich freue mich ___ den Urlaub. (gelecek)", "edat", ["auf"], "Gelecek: auf."),
    gap("Sie interessiert sich ___ Kunst.", "edat", ["für"], "für."),
    gap("Mein Sohn hat Angst ___ Hunden.", "edat", ["vor"], "vor + Dat.", { von: "Angst haben vor." }),
    gap("Wir nehmen an ___ Deutschkurs teil.", "artikel", ["einem"], "an + Dativ."),
    mc("'Çocuklarla kim ilgileniyor?' hangisi?", ["Wer kümmert sich um die Kinder?", "Wer kümmert sich für die Kinder?", "Wer kümmert sich an die Kinder?"], 0, "sich kümmern um."),
    mc("'Kendine ait bir ev hayal ediyor.' hangisi?", ["Er träumt von einem eigenen Haus.", "Er träumt auf ein eigenes Haus.", "Er träumt ein eigenes Haus."], 0, "träumen von + Dat."),
    ord("Sıraya koy: Memleketimi sık sık düşünüyorum.", ["ich", "denke", "oft", "an", "meine", "Heimat"], ["Ich denke oft an meine Heimat.", "Oft denke ich an meine Heimat."], "denken an + Akk."),
    tr("Edatlı fiille yeniden yaz (sich ärgern über).", "Der Lärm macht mich wütend.", ["Ich ärgere mich über den Lärm."], "sich ärgern über + Akk."),
    fix("Ich warte den Bus.", ["Ich warte auf den Bus."], "auf."),
    fix("Ich interessiere mich an Musik.", ["Ich interessiere mich für Musik."], "für."),
    tl("Bu havaya bağlı.", ["Das hängt vom Wetter ab.", "Das hängt von dem Wetter ab."], "abhängen von.")
  ],
  prod: [
    ["writing", "Kendini tanıt: ilgi alanların, korkuların, hayallerin (en az beş edatlı fiil).", "Ich interessiere mich für Geschichte und Fotografie. Am Wochenende nehme ich an einem Fotokurs teil. Ich habe ein bisschen Angst vor dem Fliegen. Ich träume von einer Reise nach Japan, und ich freue mich schon auf den Sommer.", "Tarih ve fotoğrafçılığa ilgi duyuyorum. Hafta sonu bir fotoğraf kursuna katılıyorum. Uçmaktan biraz korkuyorum. Japonya'ya bir yolculuk hayal ediyorum ve şimdiden yazı dört gözle bekliyorum.", ["Edat doğru", "Hâl doğru", "Beş fiil"]],
    ["speaking", "Bir arkadaşına neye sevindiğini ve neye kızdığını anlat.", "Ich habe mich sehr über deine Nachricht gefreut! Aber ich ärgere mich über meinen Nachbarn – er hört jede Nacht laute Musik.", "Mesajına çok sevindim! Ama komşuma kızıyorum, her gece yüksek sesle müzik dinliyor.", ["sich freuen über", "sich ärgern über", "Doğal konuşma"]]
  ],
  rev: [["recall", "Otobüsü bekliyorum.", "Ich warte auf den Bus."], ["recognition", "Oğlum köpeklerden korkuyor.", "Mein Sohn hat Angst vor Hunden."], ["production", "Sanata ilgi duyuyor.", "Sie interessiert sich für Kunst."], ["contrast", "Tatili dört gözle bekliyorum. / Hediyeye sevindim.", "Ich freue mich auf den Urlaub. / Ich freue mich über das Geschenk."]]
});

L({ id: "B1-28", cv: 3, related: ["B1-27", "A2-24", "B1-11"], src: "Pronominaladverbien",
  sub: ["da(r) + edat: darauf, daran, damit", "wo(r) + edat: worauf, woran, womit", "ünlüyle başlayan edatta r: darüber, worüber", "kişiler için edat + zamir: auf ihn", "dass / zu öncesinde ilerletici: darauf, dass …"],
  goals: ["Şeyler ve olaylar için da(r)+edat zamir zarfı kullanır (Ich warte darauf).", "Soru için wo(r)+edat kullanır (Worauf wartest du?); kişiler için edat + zamir (Auf wen?).", "da(r)-sözcüğünü dass-cümlesi ve zu-mastar öncesinde ileri işaretleyici olarak kullanır."],
  rules: [
    ["Şeyler için da(r)-", "Edatlı fiilin nesnesi bir şey veya olaysa edat + zamir yerine da + edat kullanılır; edat ünlüyle başlıyorsa dar-.", "Ich warte auf den Bus. → Ich warte darauf.", "damit, dafür, davon, dabei / darauf, daran, darüber, darum."],
    ["Soru: wo(r)-", "Şeyler için wo + edat (ünlüde wor-); kişiler için edat + wen / wem.", "Worauf wartest du? – Auf den Bus. · Auf wen wartest du? – Auf meine Frau.", "Konuşmada 'Auf was?' duyulur ama standart değil."],
    ["İleri işaret", "da(r)-sözcüğü ardından gelen dass-cümlesini veya zu-mastarı işaret eder.", "Ich freue mich darauf, dass du kommst. · Ich denke daran, dich anzurufen.", "Kişiler için da- kullanılmaz: ✗ Ich warte darauf (→ meine Frau) → Ich warte auf sie."]
  ],
  tables: [["Şey / kişi", ["Fiil", "Şey", "Kişi", "Soru (şey / kişi)"], [["warten auf", "darauf", "auf ihn / sie", "Worauf? / Auf wen?"], ["denken an", "daran", "an ihn / sie", "Woran? / An wen?"], ["sprechen über", "darüber", "über ihn / sie", "Worüber? / Über wen?"], ["sich beschäftigen mit", "damit", "mit ihm / ihr", "Womit? / Mit wem?"], ["Angst haben vor", "davor", "vor ihm / ihr", "Wovor? / Vor wem?"]]]],
  ex: [
    ["Wartest du auf den Bus? – Ja, ich warte darauf.", "Otobüsü mü bekliyorsun? – Evet, onu bekliyorum.", "darauf."],
    ["Worauf wartest du?", "Neyi bekliyorsun?", "worauf."],
    ["Auf wen wartest du? – Auf meine Schwester.", "Kimi bekliyorsun? – Kız kardeşimi.", "Kişi: auf wen."],
    ["Denkst du an den Termin? – Ja, ich denke daran.", "Randevuyu unutmadın değil mi? – Evet, aklımda.", "daran."],
    ["Worüber habt ihr gesprochen?", "Ne hakkında konuştunuz?", "worüber."],
    ["Ich freue mich darauf, dass du kommst.", "Gelmeni dört gözle bekliyorum.", "darauf + dass."],
    ["Denk bitte daran, Milch zu kaufen.", "Süt almayı unutma lütfen.", "daran + zu."],
    ["Womit fährst du zur Arbeit? – Mit dem Fahrrad.", "İşe neyle gidiyorsun? – Bisikletle.", "womit."],
    ["Sie hat Angst davor, allein zu sein.", "Yalnız kalmaktan korkuyor.", "davor + zu."],
    ["Ich habe mich sehr darüber gefreut.", "Buna çok sevindim.", "darüber."]
  ],
  cmp: [
    ["Şey / kişi", [["Ich denke an die Prüfung. → Ich denke daran.", "Sınavı düşünüyorum. → Onu düşünüyorum."], ["Ich denke an meine Mutter. → Ich denke an sie.", "Annemi düşünüyorum. → Onu düşünüyorum."]], "Kişi: edat + zamir."],
    ["Soru: şey / kişi", [["Worüber sprecht ihr?", "Ne hakkında konuşuyorsunuz?"], ["Über wen sprecht ihr?", "Kimin hakkında konuşuyorsunuz?"]], "wo(r)- yalnız şeyler."]
  ],
  err: [
    ["Ich warte auf es.", "Ich warte darauf.", "Şey: darauf."],
    ["Woran wartest du?", "Worauf wartest du?", "warten auf → worauf."],
    ["Ich freue mich auf, dass du kommst.", "Ich freue mich darauf, dass du kommst.", "Edat tek başına kalmaz: darauf."],
    ["Womit sprichst du? (kişi)", "Mit wem sprichst du?", "Kişi: mit wem."]
  ],
  mem: [["rule", "Şey ve olay → da/wo; kişi → edat + zamir (auf ihn, mit ihr, Auf wen?). Ünlüde araya r: darauf, worüber. Konuşmada kişi için de da- duyulabilir, ama yazıda edat + zamir güvenlidir."], ["image", "da- yerini gösteren bir ok: 'oraya' (bir şeye) işaret eder, kişiye değil."]],
  q: [
    gap("Wartest du auf den Bus? – Ja, ich warte ___.", "zamir zarfı", ["darauf"], "darauf.", { "auf ihn": "Şeyler için darauf." }),
    gap("___ wartest du? – Auf den Bus.", "soru", ["Worauf"], "worauf."),
    gap("Auf ___ wartest du? – Auf meine Schwester.", "kişi", ["wen"], "Kişi: auf wen."),
    gap("___ habt ihr gesprochen? – Über den Film.", "soru", ["Worüber"], "worüber."),
    gap("Denk bitte ___, Milch zu kaufen.", "ileri işaret", ["daran"], "daran + zu."),
    gap("Sie hat Angst ___, allein zu sein.", "ileri işaret", ["davor"], "davor + zu."),
    mc("'Annemi düşünüyorum.' → zamirle?", ["Ich denke an sie.", "Ich denke daran.", "Ich denke woran."], 0, "Kişi: an sie.", { 1: "daran şeyler için." }),
    mc("'İşe neyle gidiyorsun?' standart dilde hangisi?", ["Womit fährst du zur Arbeit?", "Mit was fährst du zur Arbeit?", "Wodurch fährst du zur Arbeit?"], 0, "womit (standart).", { 1: "Konuşmada duyulur ama standart: womit." }),
    tr("'über das Geschenk' öbeğini zamir zarfıyla değiştir.", "Ich habe mich über das Geschenk gefreut.", ["Ich habe mich darüber gefreut."], "darüber."),
    tr("Soru sor (şey).", "Ich beschäftige mich mit Geschichte.", ["Womit beschäftigst du dich?", "Womit beschäftigen Sie sich?"], "womit."),
    fix("Ich warte auf es.", ["Ich warte darauf."], "darauf."),
    fix("Woran wartest du?", ["Worauf wartest du?"], "worauf."),
    tl("Gelmeni dört gözle bekliyorum.", ["Ich freue mich darauf, dass du kommst.", "Ich freue mich, dass du kommst."], "darauf, dass.")
  ],
  prod: [
    ["writing", "Bir arkadaşına cevap yaz: soruları da(r)- ile yanıtla ve iki wo(r)- sorusu sor.", "Ja, ich denke an deinen Geburtstag – ich freue mich schon sehr darauf! Über das Geschenk habe ich lange nachgedacht, aber ich verrate nichts darüber. Und du? Worauf freust du dich am meisten? Womit beschäftigst du dich gerade?", "Evet, doğum gününü unutmadım, şimdiden dört gözle bekliyorum! Hediye üzerine uzun düşündüm ama onunla ilgili hiçbir şey söylemiyorum. Ya sen? En çok neyi dört gözle bekliyorsun? Şu an neyle uğraşıyorsun?", ["darauf / darüber", "worauf / womit", "Şey / kişi ayrımı"]],
    ["speaking", "Bir iş arkadaşına hatırlatma yap ve ne hakkında konuşulduğunu sor.", "Denk bitte daran, dass wir morgen um neun ein Meeting haben. Worüber habt ihr gestern gesprochen? Ich konnte leider nicht dabei sein.", "Yarın saat dokuzda toplantımız olduğunu unutma lütfen. Dün ne hakkında konuştunuz? Maalesef orada olamadım.", ["daran, dass", "worüber", "dabei"]]
  ],
  rev: [["recall", "Neyi bekliyorsun?", "Worauf wartest du?"], ["recognition", "Süt almayı unutma lütfen.", "Denk bitte daran, Milch zu kaufen."], ["production", "Buna çok sevindim.", "Ich habe mich sehr darüber gefreut."], ["contrast", "Sınavı düşünüyorum → … / Annemi düşünüyorum → …", "Ich denke daran. / Ich denke an sie."]]
});

L({ id: "B1-29", cv: 4, related: ["A2-13", "A2-08", "B1-27"], src: "Reflexive Verben",
  sub: ["Akkusativ dönüşlü: mich, dich, sich", "Dativ dönüşlü: mir, dir, sich", "başka nesne varsa Dativ", "sich etwas wünschen / ansehen / vorstellen", "sich vorstellen: tanıtmak / hayal etmek"],
  goals: ["Cümlede başka bir Akkusativ nesne olunca dönüşlü zamirin Dativ olduğunu uygular (Ich wasche mir die Hände).", "Dativ dönüşlü fiilleri kullanır: sich etwas wünschen, sich etwas ansehen, sich etwas leisten, sich etwas merken.", "sich vorstellen'in iki anlamını ayırt eder (Ich stelle mich vor / Ich stelle mir das vor)."],
  rules: [
    ["Akk. / Dat.", "Sık kalıp: dönüşlü zamir tek nesneyse çoğunlukla Akkusativ (mich, dich); başka bir Akkusativ nesne de varsa Dativ olur (mir, dir). Belirleyici fiilin yapısıdır: helfen, vertrauen gibi Dativ fiilleri tek nesneyle de Dativ alır (Ich vertraue mir); sich vorstellen iki yapıda farklı anlamdadır (Ich stelle mich vor / Ich stelle mir das vor).", "Ich wasche mich. · Ich wasche mir die Hände.", "Fark yalnız ich ve du'da görünür: er/sie/es/sie hep sich, wir uns, ihr euch."],
    ["Dativ dönüşlü fiiller", "sich etwas wünschen, sich etwas ansehen, sich etwas leisten, sich etwas merken, sich etwas überlegen, sich etwas kaufen, sich die Zähne putzen.", "Ich wünsche mir ein Fahrrad.", "Vücut parçalarında Almanca iyelik yerine Dativ dönüşlü kullanır: Ich putze mir die Zähne."],
    ["sich vorstellen", "Akk.: kendini tanıtmak (Ich stelle mich vor). Dat. + Akk.: bir şeyi hayal etmek (Ich stelle mir das schwierig vor).", "Darf ich mich vorstellen? · Das kann ich mir gut vorstellen.", "Ayrılabilen fiil: vor sonda."]
  ],
  tables: [["Dönüşlü zamirler", ["Kişi", "Akkusativ", "Dativ"], [["ich", "mich", "mir"], ["du", "dich", "dir"], ["er/sie/es", "sich", "sich"], ["wir", "uns", "uns"], ["ihr", "euch", "euch"], ["sie/Sie", "sich", "sich"]]]],
  ex: [
    ["Ich wasche mich.", "Yıkanıyorum.", "Akk.: mich."],
    ["Ich wasche mir die Hände.", "Ellerimi yıkıyorum.", "die Hände Akk. → mir."],
    ["Putz dir bitte die Zähne!", "Lütfen dişlerini fırçala!", "dir."],
    ["Ich wünsche mir ein neues Fahrrad.", "Yeni bir bisiklet istiyorum (dileğim).", "sich etwas wünschen."],
    ["Darf ich mich kurz vorstellen?", "Kendimi kısaca tanıtabilir miyim?", "Akk.: mich."],
    ["Ich kann mir das gut vorstellen.", "Bunu iyi hayal edebiliyorum.", "Dat.: mir."],
    ["Das kann ich mir nicht leisten.", "Buna gücüm yetmez.", "sich etwas leisten."],
    ["Hast du dir den Film schon angesehen?", "Filmi izledin mi?", "sich etwas ansehen."],
    ["Merk dir bitte die Adresse.", "Adresi aklında tut lütfen.", "sich etwas merken."],
    ["Er kauft sich eine neue Jacke.", "Kendine yeni bir ceket alıyor.", "sich (Dat.)."],
    ["Ich habe mich erkältet.", "Üşüttüm.", "Akk.: mich."]
  ],
  cmp: [
    ["mich / mir", [["Ich kämme mich.", "Saçımı tarıyorum (kendimi)."], ["Ich kämme mir die Haare.", "Saçlarımı tarıyorum."]], "Başka Akk. nesne → mir."],
    ["sich vorstellen", [["Ich stelle mich vor.", "Kendimi tanıtıyorum."], ["Ich stelle mir das schön vor.", "Bunu güzel hayal ediyorum."]], "Akk.: tanıtmak; Dat.: hayal etmek."]
  ],
  err: [
    ["Ich wasche mich die Hände.", "Ich wasche mir die Hände.", "Başka Akk. nesne var: mir."],
    ["Ich wünsche mich ein Fahrrad.", "Ich wünsche mir ein Fahrrad.", "sich (Dat.) etwas wünschen."],
    ["Ich putze meine Zähne. (doğal söyleyiş olarak)", "Ich putze mir die Zähne.", "Gramer bakımından mümkün, ama vücut parçalarında Dativ dönüşlü zamir + artikel çok daha doğal.", "style"],
    ["Ich kann mich das nicht vorstellen.", "Ich kann mir das nicht vorstellen.", "Hayal etmek: mir."]
  ],
  mem: [["rule", "Cümlede iki nesne varsa: kişi → mir/dir, şey → Akk."], ["image", "mir = bana (bir şey ver): Ich wünsche mir … (bana bir dilek)."]],
  q: [
    gap("Ich wasche ___ die Hände.", "dönüşlü", ["mir"], "Başka Akk. nesne: mir.", { mich: "die Hände Akkusativ; dönüşlü zamir Dativ olur." }),
    gap("Ich wasche ___ jeden Morgen.", "dönüşlü", ["mich"], "Tek nesne: mich."),
    gap("Putz ___ bitte die Zähne!", "dönüşlü (du)", ["dir"], "dir."),
    gap("Ich wünsche ___ ein neues Fahrrad.", "dönüşlü", ["mir"], "sich etwas wünschen."),
    gap("Darf ich ___ kurz vorstellen?", "dönüşlü", ["mich"], "Tanıtmak: mich."),
    gap("Das kann ich ___ nicht leisten.", "dönüşlü", ["mir"], "sich etwas leisten."),
    mc("'Bunu hayal edemiyorum.' hangisi?", ["Ich kann mir das nicht vorstellen.", "Ich kann mich das nicht vorstellen.", "Ich kann das nicht vorstellen."], 0, "mir."),
    mc("'Üşüttüm.' hangisi?", ["Ich habe mich erkältet.", "Ich habe mir erkältet.", "Ich bin mich erkältet."], 0, "sich erkälten: Akk.; haben."),
    ord("Sıraya koy: Filmi izledin mi?", ["hast", "du", "dir", "den", "Film", "schon", "angesehen"], ["Hast du dir den Film schon angesehen?"], "dir + den Film."),
    tr("Nesne ekle: die Haare.", "Ich kämme mich.", ["Ich kämme mir die Haare."], "mich → mir."),
    fix("Ich wasche mich die Hände.", ["Ich wasche mir die Hände."], "mir."),
    fix("Ich wünsche mich ein Fahrrad.", ["Ich wünsche mir ein Fahrrad."], "mir."),
    tl("Adresi aklında tut lütfen.", ["Merk dir bitte die Adresse.", "Merken Sie sich bitte die Adresse.", "Merk dir die Adresse bitte.", "Bitte merk dir die Adresse."], "sich etwas merken.")
  ],
  prod: [
    ["writing", "Doğum günün için dilek listesi ve bir hayal: sich wünschen, sich leisten, sich vorstellen.", "Zum Geburtstag wünsche ich mir ein gutes Buch und einen Tag am Meer. Ein neues Handy kann ich mir gerade nicht leisten. Ich stelle mir vor, wie wir am Strand frühstücken – das wäre schön!", "Doğum günüm için iyi bir kitap ve denizde bir gün istiyorum. Yeni bir telefona şu an gücüm yetmez. Plajda kahvaltı ettiğimizi hayal ediyorum, güzel olurdu!", ["mir doğru", "sich vorstellen (Dat.)", "Doğal metin"]],
    ["speaking", "Bir iş görüşmesinde kendini tanıt ve yeni işi nasıl hayal ettiğini söyle.", "Guten Tag, darf ich mich kurz vorstellen? Mein Name ist Selin Demir. Ich habe mir Ihre Firma genau angesehen und kann mir gut vorstellen, hier zu arbeiten.", "İyi günler, kendimi kısaca tanıtabilir miyim? Adım Selin Demir. Firmanızı dikkatle inceledim ve burada çalışmayı iyi hayal edebiliyorum.", ["mich / mir ayrımı", "sich etwas ansehen", "Resmî ton"]]
  ],
  rev: [["recall", "Ellerimi yıkıyorum.", "Ich wasche mir die Hände."], ["recognition", "Kendimi kısaca tanıtabilir miyim?", "Darf ich mich kurz vorstellen?"], ["production", "Buna gücüm yetmez.", "Das kann ich mir nicht leisten."], ["contrast", "Kendimi tanıtıyorum. / Bunu güzel hayal ediyorum.", "Ich stelle mich vor. / Ich stelle mir das schön vor."]]
});
