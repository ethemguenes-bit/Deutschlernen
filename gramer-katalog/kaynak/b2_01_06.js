// B2-01 … B2-06
L({ id: "B2-01", cv: 2, related: ["B1-03", "B2-09", "B2-26"], src: "Futur II",
  sub: ["werden + Partizip II + haben/sein", "gelecekte tamamlanmış eylem (bis …)", "geçmişe dair tahmin (wird … haben)", "wohl / sicher / bestimmt ile çıkarım", "Perfekt ile gelecek anlatımı"],
  goals: ["Futur II'yi werden + Partizip II + haben/sein ile kurar.", "Gelecekte belli bir ana kadar tamamlanmış eylemi ve geçmişe dair tahmini ayırt eder.", "Günlük dilde Futur II yerine Perfekt + zaman zarfı kullanılabildiğini bilir."],
  rules: [
    ["Yapı", "Çekimli werden 2. sırada, sonda Partizip II + haben ya da sein (mastar). haben/sein seçimi Perfekt'teki gibidir.", "Bis Freitag werde ich den Bericht geschrieben haben. · Er wird schon angekommen sein.", "Yan cümlede werden en sona gider: …, dass er schon angekommen sein wird."],
    ["Gelecekte tamamlanmışlık", "bis + zaman, in + süre, morgen um … gibi bir zaman noktasıyla: o ana kadar eylem bitmiş olacak.", "In zwei Jahren werde ich das Studium abgeschlossen haben.", "Türkçe: '-miş olacak'."],
    ["Geçmişe dair tahmin", "Zaman belirtmeden, çoğu zaman wohl, sicher, bestimmt ile: konuşan geçmişte olmuş bir şeyi tahmin eder.", "Er ist nicht da. Er wird wohl den Zug verpasst haben.", "Türkçe: 'herhalde …-mıştır'."]
  ],
  tables: [["Futur II", ["Kişi", "haben ile", "sein ile"], [["ich", "werde gemacht haben", "werde gefahren sein"], ["du", "wirst gemacht haben", "wirst gefahren sein"], ["er/sie/es", "wird gemacht haben", "wird gefahren sein"], ["wir", "werden gemacht haben", "werden gefahren sein"], ["ihr", "werdet gemacht haben", "werdet gefahren sein"], ["sie/Sie", "werden gemacht haben", "werden gefahren sein"]]]],
  ex: [
    ["Bis morgen werde ich den Bericht geschrieben haben.", "Yarına kadar raporu yazmış olacağım.", "Gelecekte tamamlanmışlık."],
    ["In einem Jahr wird sie ihr Studium beendet haben.", "Bir yıl sonra eğitimini bitirmiş olacak.", "in + süre."],
    ["Um acht Uhr werden die Gäste schon gegangen sein.", "Saat sekizde misafirler çoktan gitmiş olacak.", "gehen → sein."],
    ["Er ist noch nicht da. Er wird wohl im Stau gestanden haben.", "Daha gelmedi. Herhalde trafikte kalmıştır.", "Geçmişe tahmin."],
    ["Sie wird den Schlüssel sicher vergessen haben.", "Anahtarı kesin unutmuştur.", "sicher + tahmin."],
    ["Das wird ein Missverständnis gewesen sein.", "Bu bir yanlış anlaşılma olmuştur.", "sein → gewesen sein."],
    ["Bis Ende des Monats werden wir umgezogen sein.", "Ay sonuna kadar taşınmış olacağız.", "umziehen → sein."],
    ["Ich glaube, dass er die Prüfung bestanden haben wird.", "Sınavı geçmiş olacağını düşünüyorum.", "Yan cümle: wird sonda."],
    ["Bis du kommst, habe ich das Essen gekocht.", "Sen gelene kadar yemeği pişirmiş olurum.", "Günlük dil: Perfekt ile gelecek."],
    ["Der Hund wird bestimmt Hunger gehabt haben.", "Köpek kesin acıkmıştır.", "haben → gehabt haben."]
  ],
  cmp: [
    ["Futur I / Futur II", [["Morgen werde ich den Brief schreiben.", "Yarın mektubu yazacağım."], ["Morgen werde ich den Brief geschrieben haben.", "Yarın mektubu yazmış olacağım."]], "Futur I eylemin kendisini, Futur II tamamlanmış hâlini anlatır."],
    ["Futur II / Perfekt + wohl", [["Er wird den Bus verpasst haben.", "Otobüsü kaçırmıştır."], ["Er hat wohl den Bus verpasst.", "Herhalde otobüsü kaçırdı."]], "İkisi de tahmin; Perfekt + wohl konuşmada daha sık."]
  ],
  err: [
    ["Bis morgen werde ich den Bericht schreiben haben.", "Bis morgen werde ich den Bericht geschrieben haben.", "Partizip II gerekir."],
    ["Er wird schon angekommen haben.", "Er wird schon angekommen sein.", "ankommen sein ile."],
    ["…, dass er die Prüfung wird bestanden haben. (yazı dilinde)", "…, dass er die Prüfung bestanden haben wird.", "Yan cümlede güvenli ve yaygın sıra: wird en sonda.", "style"],
    ["Bis Freitag werde ich das Projekt beendet sein.", "Bis Freitag werde ich das Projekt beendet haben.", "beenden geçişli: haben."]
  ],
  mem: [["rule", "Futur II = werden + Perfekt'in mastarı (gemacht haben / gefahren sein)."], ["image", "Geleceğe bir saat koy (bis Freitag): o saatte iş bitmiş durumda."]],
  q: [
    gap("Bis morgen werde ich die Arbeit ___ haben.", "beenden", ["beendet"], "Partizip II."),
    gap("Um zehn wird der Zug schon abgefahren ___.", "yardımcı fiil", ["sein"], "abfahren sein ile.", { haben: "Hareket fiili: sein." }),
    gap("Er ist nicht gekommen. Er ___ wohl krank gewesen sein.", "tahmin", ["wird"], "wird + gewesen sein."),
    gap("In zwei Jahren ___ wir das Haus gebaut haben.", "werden", ["werden"], "wir werden."),
    gap("Ich hoffe, dass du bis dahin alles erledigt haben ___.", "yan cümle sonu", ["wirst"], "wirst en sonda."),
    mc("„Sie wird den Termin vergessen haben.“ — zaman belirtilmemişse anlamı?", ["Herhalde randevuyu unutmuştur.", "Randevuyu unutacak.", "Randevuyu unutmuş olmalıydı (pişmanlık)."], 0, "Zaman belirtmeyen Futur II: geçmişe tahmin."),
    mc("Doğru olan hangisi?", ["Bis Montag werden wir umgezogen sein.", "Bis Montag werden wir umgezogen haben.", "Bis Montag werden wir umziehen sein."], 0, "umziehen → sein."),
    ord("Sıraya koy: Saat beşte toplantı bitmiş olacak.", ["Um", "fünf", "wird", "die", "Sitzung", "zu", "Ende", "gegangen", "sein"], ["Um fünf wird die Sitzung zu Ende gegangen sein."], "zu Ende gehen → sein."),
    tr("Futur II ile tahmine çevir.", "Er hat wohl den Zug verpasst.", ["Er wird wohl den Zug verpasst haben.", "Er wird den Zug wohl verpasst haben."], "wird + verpasst haben."),
    tr("Futur II ile yaz (bis Freitag).", "Ich schreibe die Hausarbeit.", ["Bis Freitag werde ich die Hausarbeit geschrieben haben.", "Ich werde die Hausarbeit bis Freitag geschrieben haben."], "bis Freitag + werde … geschrieben haben."),
    fix("Er wird schon nach Hause gegangen haben.", ["Er wird schon nach Hause gegangen sein."], "gehen sein ile."),
    fix("Ich denke, dass sie den Test wird bestanden haben.", ["Ich denke, dass sie den Test bestanden haben wird."], "Yan cümle: wird sonda.", "Yan cümleyi yaygın sıraya koy (wird en sonda)."),
    tl("Ay sonuna kadar kitabı okumuş olacağım.", ["Bis Ende des Monats werde ich das Buch gelesen haben.", "Bis zum Monatsende werde ich das Buch gelesen haben.", "Bis Monatsende werde ich das Buch gelesen haben.", "Ich werde das Buch bis Ende des Monats gelesen haben."], "werde … gelesen haben.")
  ],
  prod: [
    ["writing", "Beş yıl sonrası için hedeflerini yaz: en az dört Futur II cümlesi.", "In fünf Jahren werde ich mein Studium abgeschlossen haben. Ich werde eine feste Stelle gefunden haben und in eine größere Wohnung umgezogen sein. Außerdem werde ich mindestens drei Länder besucht haben.", "Beş yıl sonra eğitimimi tamamlamış olacağım. Kalıcı bir iş bulmuş ve daha büyük bir daireye taşınmış olacağım. Ayrıca en az üç ülkeyi ziyaret etmiş olacağım.", ["Dört Futur II", "haben/sein doğru", "Zaman ifadesi"]],
    ["speaking", "Bir arkadaşın randevuya gelmedi. Nedenini tahmin et (wohl, sicher).", "Komisch, Ayşe ist noch nicht da. Sie wird wohl den Bus verpasst haben. Oder sie wird den Termin vergessen haben. Vielleicht wird ihr Handy leer gewesen sein.", "Garip, Ayşe daha gelmedi. Herhalde otobüsü kaçırmıştır. Ya da randevuyu unutmuştur. Belki telefonunun şarjı bitmiştir.", ["Tahmin anlamı", "wohl/sicher", "Doğru Partizip"]]
  ],
  rev: [["recall", "Yarına kadar raporu yazmış olacağım.", "Bis morgen werde ich den Bericht geschrieben haben."], ["recognition", "Herhalde trafikte kalmıştır.", "Er wird wohl im Stau gestanden haben."], ["production", "Saat sekizde misafirler gitmiş olacak.", "Um acht Uhr werden die Gäste gegangen sein."], ["contrast", "Yazacağım / yazmış olacağım", "Ich werde schreiben. / Ich werde geschrieben haben."]]
});

L({ id: "B2-02", cv: 4, related: ["B2-03", "B1-16", "C1-06"], src: "Konjunktiv I",
  sub: ["Konjunktiv I biçimleri (gövde + -e)", "sein: sei, seiest, seien", "haben, werden, Modalverben", "3. tekil kişi en sık biçim", "Konjunktiv I ile Indikativ aynıysa"],
  goals: ["Konjunktiv I'i mastar gövdesi + -e, -est, -e, -en, -et, -en ekleriyle kurar.", "sein'in düzensiz biçimlerini (sei, seien) ve 3. tekil kişideki ayırt edici biçimleri tanır.", "Konjunktiv I'in haber ve resmî metinlerde aktarılan söz için kullanıldığını bilir."],
  rules: [
    ["Biçim", "Mastar gövdesi + -e, -est, -e, -en, -et, -en. Gövde ünlüsü değişmez (er fahre, er gebe).", "kommen → er komme · geben → er gebe · können → er könne", "En belirgin biçim 3. tekil kişidir: er komme (Indikativ: er kommt)."],
    ["sein", "sein düzensizdir ve bütün kişilerde Indikativ'den farklıdır.", "ich sei, du sei(e)st, er sei, wir seien, ihr seiet, sie seien", "Perfekt: er sei gekommen · er habe gemacht."],
    ["Kullanım", "Konjunktiv I bir sözün başkasına ait olduğunu işaretler (haber, rapor). Bu tek başına şüphe ya da ret bildirmez; konuşan yalnız aktardığını gösterir. Günlük dilde dolaylı anlatımda Indikativ de standarttır: Er sagt, dass er morgen kommt.", "Der Minister sagt, er habe keine Zeit.", "Bazı kalıplarda dilek: Es lebe die Freiheit! Gott sei Dank!"]
  ],
  tables: [["Konjunktiv I", ["Kişi", "sein", "haben", "kommen", "können"], [["ich", "sei", "habe", "komme", "könne"], ["du", "seist", "habest", "kommest", "könnest"], ["er/sie/es", "sei", "habe", "komme", "könne"], ["wir", "seien", "haben", "kommen", "können"], ["ihr", "seiet", "habet", "kommet", "könnet"], ["sie/Sie", "seien", "haben", "kommen", "können"]], "Koyu fark: 3. tekil (habe ↔ hat, komme ↔ kommt)."]],
  ex: [
    ["Er sagt, er sei krank.", "Hasta olduğunu söylüyor.", "sein → sei."],
    ["Sie behauptet, sie habe keine Zeit.", "Vakti olmadığını iddia ediyor.", "haben → habe."],
    ["Der Sprecher erklärte, der Minister komme morgen.", "Sözcü bakanın yarın geleceğini açıkladı.", "kommen → komme."],
    ["Die Polizei teilte mit, der Fahrer sei zu schnell gefahren.", "Polis, sürücünün çok hızlı gittiğini bildirdi.", "Perfekt: sei gefahren."],
    ["Er meint, man könne das Problem lösen.", "Sorunun çözülebileceğini düşünüyor.", "können → könne."],
    ["Sie sagt, sie wisse nichts davon.", "Bundan haberi olmadığını söylüyor.", "wissen → wisse."],
    ["Der Arzt meint, der Patient müsse sich ausruhen.", "Doktor hastanın dinlenmesi gerektiğini düşünüyor.", "müssen → müsse."],
    ["Die Firma teilt mit, die Preise würden steigen.", "Firma fiyatların artacağını bildiriyor.", "werden 3. çoğulda Konj. II ile değiştirilir."],
    ["Er sagt, er habe das Geld schon überwiesen.", "Parayı zaten havale ettiğini söylüyor.", "Perfekt: habe überwiesen."],
    ["Gott sei Dank!", "Allaha şükür!", "Kalıplaşmış dilek."]
  ],
  cmp: [
    ["Indikativ / Konjunktiv I", [["Er sagt: „Ich bin krank.“", "„Hastayım“ diyor."], ["Er sagt, er sei krank.", "Hasta olduğunu söylüyor."]], "Konjunktiv I: söz başkasına ait olarak işaretlenir (doğruluk konusunda yargı bildirmez)."],
    ["habe / hat", [["Sie sagt, sie habe Zeit.", "Vakti olduğunu söylüyor (aktarım)."], ["Sie hat Zeit.", "Vakti var (gerçek)."]], "3. tekilde fark açıkça görünür."]
  ],
  err: [
    ["Er sagt, er sein krank.", "Er sagt, er sei krank.", "sein'in Konjunktiv I biçimi sei; mastar kullanılmaz."],
    ["Sie sagt, sie habt keine Zeit.", "Sie sagt, sie habe keine Zeit.", "Konjunktiv I: gövde + -e → habe."],
    ["Er sagt, er kommt morgen. (resmî haber)", "Er sagt, er komme morgen.", "Resmî aktarımda Konjunktiv I.", "style"],
    ["Sie sagten, sie seiet müde.", "Sie sagten, sie seien müde.", "3. çoğul: seien."]
  ],
  mem: [["rule", "Konjunktiv I = mastar gövdesi + -e: er komme, er habe, er könne; istisna: er sei."], ["image", "Haber spikeri: „er sei …“ der, sözü kendine mal etmez."]],
  q: [
    gap("Er sagt, er ___ müde. (sein)", "Konj. I", ["sei"], "sein → sei.", { ist: "Aktarım: sei." }),
    gap("Sie behauptet, sie ___ keine Zeit. (haben)", "Konj. I", ["habe"], "haben → habe."),
    gap("Der Chef sagt, er ___ später. (kommen)", "Konj. I", ["komme"], "kommen → komme."),
    gap("Man sagt, das Museum ___ montags geschlossen. (sein)", "Konj. I", ["sei"], "sei."),
    gap("Die Ärztin meint, ich ___ mehr schlafen. (müssen)", "Konj. I", ["müsse"], "müssen → müsse."),
    mc("„Er komme morgen“ hangi biçimdir?", ["Konjunktiv I", "Indikativ", "Konjunktiv II"], 0, "Gövde + -e."),
    mc("sein, 3. çoğul (sie), Konjunktiv I:", ["seien", "sind", "wären"], 0, "sie seien."),
    ord("Sıraya koy: Bundan haberi olmadığını söylüyor.", ["Sie", "sagt", "sie", "wisse", "nichts", "davon"], ["Sie sagt, sie wisse nichts davon."], "wissen → wisse."),
    tr("Konjunktiv I ile aktar.", "Der Minister sagt: „Ich habe keine Zeit.“", ["Der Minister sagt, er habe keine Zeit."], "ich habe → er habe."),
    tr("Konjunktiv I ile aktar.", "Sie sagt: „Ich bin zu Hause.“", ["Sie sagt, sie sei zu Hause."], "ich bin → sie sei."),
    fix("Er sagt, er seie krank gewesen.", ["Er sagt, er sei krank gewesen."], "sei -e eki almaz; Perfekt: sei gewesen."),
    fix("Der Sprecher sagt, dass der Zug komme später.", ["Der Sprecher sagt, dass der Zug später komme.", "Der Sprecher sagt, der Zug komme später."], "dass ile fiil sonda; dass'sız aktarımda ana cümle sırası."),
    tl("Polis, sürücünün çok hızlı gittiğini bildirdi (Konj. I; bildirmek: mitteilen).", ["Die Polizei teilte mit, der Fahrer sei zu schnell gefahren.", "Die Polizei teilte mit, dass der Fahrer zu schnell gefahren sei.", "Die Polizei hat mitgeteilt, der Fahrer sei zu schnell gefahren.", "Die Polizei hat mitgeteilt, dass der Fahrer zu schnell gefahren sei."], "sei gefahren.")
  ],
  prod: [
    ["writing", "Kısa bir haber yaz: bir belediye başkanının açıklamasını Konjunktiv I ile aktar.", "Der Bürgermeister erklärte, die Stadt habe genug Geld für den neuen Park. Die Arbeiten würden im Frühling beginnen. Er sagte, der Park sei für alle Bürger offen. Man könne dort auch Sport treiben.", "Belediye başkanı şehrin yeni park için yeterli parası olduğunu açıkladı. Çalışmaların baharda başlayacağını belirtti. Parkın bütün vatandaşlara açık olacağını söyledi. Orada spor da yapılabileceğini ekledi.", ["En az üç Konj. I", "sei/habe doğru", "Haber dili"]],
    ["speaking", "Bir arkadaşının söylediklerini tarafsız aktar.", "Mehmet sagt, er sei sehr beschäftigt. Er habe eine neue Stelle und müsse viel lernen. Er komme vielleicht am Wochenende vorbei.", "Mehmet çok meşgul olduğunu söylüyor. Yeni bir işi olduğunu ve çok şey öğrenmesi gerektiğini söylüyor. Belki hafta sonu uğrayacakmış.", ["sei/habe/müsse", "Zamir dönüşümü", "Akıcılık"]]
  ],
  rev: [["recall", "Hasta olduğunu söylüyor.", "Er sagt, er sei krank."], ["recognition", "Vakti olmadığını iddia ediyor.", "Sie behauptet, sie habe keine Zeit."], ["production", "Sorunun çözülebileceğini düşünüyor.", "Er meint, man könne das Problem lösen."], ["contrast", "Vakti var / vakti olduğunu söylüyor", "Sie hat Zeit. / Sie sagt, sie habe Zeit."]]
});

L({ id: "B2-03", cv: 4, related: ["B2-02", "B1-16", "C1-06"], src: "Indirekte Rede",
  sub: ["zaman ilişkisi: şimdi, geçmiş, gelecek", "Konjunktiv I ile Indikativ aynıysa Konjunktiv II", "zamir ve zaman/yer zarfı dönüşümü", "dolaylı soru (ob, W-sözcüğü)", "dolaylı emir (sollen / mögen)"],
  goals: ["Doğrudan sözü dolaylı anlatıma çevirirken zamirleri ve zaman zarflarını uyarlar.", "Üç zaman ilişkisini (sei / sei gewesen / werde) doğru kurar; Konjunktiv I görünmezse Konjunktiv II'ye geçer.", "Dolaylı soru ve emri ob, W-sözcüğü ve sollen ile aktarır."],
  rules: [
    ["Zaman", "Zaman, aktarılan sözün söylendiği ana göre seçilir: o anla eşzaman → Konj. I şimdiki (er arbeite gerade); o andan önce → Konj. I geçmiş (er habe am Sonntag gearbeitet); o andan sonra → werde + mastar (er werde am Dienstag arbeiten).", "Er sagt, er arbeite / er habe gearbeitet / er werde arbeiten.", "Ana cümlenin zamanı (sagt / sagte) bu seçimi değiştirmez."],
    ["Yedek biçim", "Konjunktiv I Indikativ ile aynıysa (özellikle çoğulda: sie haben), aktarımı belirginleştirmek için yazıda çoğunlukla Konjunktiv II ya da würde kullanılır: sie hätten, sie würden kommen.", "Sie sagen, sie hätten keine Zeit.", "Günlük konuşmada çoğu zaman Indikativ ya da würde kullanılır."],
    ["Soru ve emir", "Evet/hayır sorusu → ob; W-sorusu → W-sözcüğü; emir → sollen (rica: mögen).", "Er fragt, ob ich komme. · Sie sagt, ich solle warten.", "Zamirleri ve hier/heute/morgen gibi zarfları yalnız bakış açısı değiştiyse değiştir: başka bir günün sözünü aktarıyorsan heute → an diesem Tag; aynı gün aktarıyorsan heute kalabilir."]
  ],
  tables: [["Dolaylı anlatım", ["Doğrudan", "Dolaylı", "İlişki"], [["„Ich bin müde.“", "Er sagt, er sei müde.", "eşzaman"], ["„Ich war müde.“", "Er sagt, er sei müde gewesen.", "öncelik"], ["„Ich habe gegessen.“", "Er sagt, er habe gegessen.", "öncelik"], ["„Ich werde kommen.“", "Er sagt, er werde kommen.", "sonralık"], ["„Wir haben Zeit.“", "Sie sagen, sie hätten Zeit.", "Konj. II yedek"], ["„Komm!“", "Er sagt, ich solle kommen.", "emir"]]]],
  ex: [
    ["Sie sagte, sie sei am Vortag beim Arzt gewesen.", "Bir gün önce doktorda olduğunu söyledi.", "Öncelik: sei gewesen."],
    ["Er erklärte, er werde das Projekt leiten.", "Projeyi yöneteceğini açıkladı.", "Sonralık: werde."],
    ["Die Kinder sagen, sie hätten Hunger.", "Çocuklar aç olduklarını söylüyor.", "haben = Indikativ → hätten."],
    ["Er fragte, ob ich morgen Zeit hätte.", "Yarın vaktim olup olmadığını sordu.", "Dolaylı soru: ob."],
    ["Sie wollte wissen, wann der Zug abfahre.", "Trenin ne zaman kalkacağını öğrenmek istedi.", "W-sorusu."],
    ["Der Lehrer sagt, wir sollen leise sein.", "Öğretmen sessiz olmamızı söylüyor.", "Emir → sollen. wir sollen Indikativ ile aynı olduğundan yazıda wir sollten de kullanılır."],
    ["Sie bat mich, ich möge sie anrufen.", "Kendisini aramamı rica etti.", "Rica → möge."],
    ["Er sagte, er komme am nächsten Tag.", "Ertesi gün geleceğini söyledi.", "morgen → am nächsten Tag."],
    ["Die Firma teilte mit, die Lieferung habe sich verzögert.", "Firma teslimatın geciktiğini bildirdi.", "Öncelik: habe sich verzögert."],
    ["Sie meinten, sie würden später kommen.", "Daha sonra geleceklerini söylediler.", "werden çoğulda → würden."]
  ],
  cmp: [
    ["sei / sei gewesen / werde", [["Er sagt, er sei krank.", "Hasta olduğunu söylüyor."], ["Er sagt, er sei krank gewesen.", "Hasta olmuş olduğunu söylüyor."], ["Er sagt, er werde kommen.", "Geleceğini söylüyor."]], "Zaman ilişkisi biçimi belirler."],
    ["Konj. I / Konj. II yedek", [["Er sagt, er habe Zeit.", "Vakti olduğunu söylüyor."], ["Sie sagen, sie hätten Zeit.", "Vakitleri olduğunu söylüyorlar."]], "sie haben = Indikativ → hätten."]
  ],
  err: [
    ["Er sagte, er war krank gewesen sei.", "Er sagte, er sei krank gewesen.", "Öncelik: sei gewesen."],
    ["Sie sagen, sie haben keine Zeit. (resmî)", "Sie sagen, sie hätten keine Zeit.", "Konj. I görünmüyor → hätten.", "style"],
    ["Er fragte, ob kommst du morgen.", "Er fragte, ob ich morgen komme.", "Dolaylı soru: fiil sonda, zamir değişir."],
    ["Sie sagte: „Ich komme morgen.“ → Sie sagte, ich komme morgen.", "Sie sagte, sie komme am nächsten Tag.", "Zamir ve zaman zarfı dönüşür."]
  ],
  mem: [["rule", "Üç kutu: sei (şimdi) · sei gewesen / habe gemacht (önce) · werde (sonra)."], ["image", "Konj. I görünmez olunca (sie haben) Konj. II maskesi takılır (sie hätten)."]],
  q: [
    gap("Sie sagt, sie ___ gestern im Kino gewesen. (sein)", "öncelik", ["sei"], "sei gewesen."),
    gap("Er erklärte, er ___ das Problem lösen. (werden)", "sonralık", ["werde"], "werde lösen."),
    gap("Die Schüler sagen, sie ___ keine Lust. (haben)", "Konj. II yedek", ["hätten"], "sie haben = Indikativ.", { haben: "Indikativ ile aynı: hätten." }),
    gap("Er fragt, ___ ich mitkomme.", "evet/hayır sorusu", ["ob"], "ob."),
    gap("Die Ärztin sagt, ich ___ viel trinken. (emir)", "sollen", ["solle", "soll"], "Emir: solle."),
    mc("„Ich habe die Rechnung bezahlt.“ → Er sagt, …", ["er habe die Rechnung bezahlt.", "er hat die Rechnung bezahlt habe.", "er habe die Rechnung bezahlen."], 0, "Öncelik: habe bezahlt."),
    mc("„Kommt pünktlich!“ → Der Trainer sagt, …", ["wir sollen pünktlich kommen.", "wir kommen pünktlich!", "ob wir pünktlich kommen."], 0, "Emir → sollen (wir sollen Indikativ ile aynı; yazıda wir sollten de olur)."),
    ord("Sıraya koy: Trenin ne zaman kalktığını sordu.", ["Sie", "fragte", "wann", "der", "Zug", "abfahre"], ["Sie fragte, wann der Zug abfahre."], "W-sorusu, fiil sonda."),
    tr("Dolaylı anlatıma çevir.", "Er sagte: „Ich war gestern zu Hause.“", ["Er sagte, er sei am Vortag zu Hause gewesen.", "Er sagte, er sei am Tag davor zu Hause gewesen.", "Er sagte, dass er am Vortag zu Hause gewesen sei."], "ich → er; gestern → am Vortag; sei gewesen.", null, [["Er sagte, er sei gestern zu Hause gewesen.", "Doğru; ama bakış açısı değiştiyse gestern → am Vortag daha uygun."]]),
    tr("Dolaylı soruya çevir.", "Sie fragt: „Hast du Zeit?“", ["Sie fragt, ob ich Zeit habe.", "Sie fragt, ob ich Zeit hätte."], "ob + zamir dönüşümü."),
    fix("Er sagt, er werde morgen kommen werde.", ["Er sagt, er werde morgen kommen."], "werde bir kez."),
    fix("Sie fragte, wann fährt der Bus ab.", ["Sie fragte, wann der Bus abfahre.", "Sie fragte, wann der Bus abfährt."], "Dolaylı soru: fiil sonda."),
    tl("Çocuklar aç olduklarını söylüyor (Konjunktiv ile).", ["Die Kinder sagen, sie hätten Hunger.", "Die Kinder sagen, dass sie Hunger hätten."], "hätten (Konj. II yedek).")
  ],
  prod: [
    ["writing", "Bir iş görüşmesinde duyduklarını bir arkadaşına aktar: zaman ilişkisi, soru ve emir.", "Die Personalchefin sagte, die Firma suche neue Mitarbeiter. Sie fragte, ob ich Erfahrung im Verkauf habe. Sie erklärte, die Stelle werde im März frei. Am Ende sagte sie, ich solle meine Zeugnisse schicken.", "İnsan kaynakları müdürü firmanın yeni çalışanlar aradığını söyledi. Satışta deneyimim olup olmadığını sordu. Pozisyonun martta boşalacağını açıkladı. Sonunda belgelerimi göndermemi söyledi.", ["Üç zaman ilişkisi", "ob / solle", "Zamir dönüşümü"]],
    ["speaking", "Dün telefonda konuştuğun birinin söylediklerini aktar.", "Meine Mutter sagte, sie sei beim Arzt gewesen. Es gehe ihr besser. Sie fragte, wann ich sie besuche, und sagte, ich solle einen Kuchen mitbringen.", "Annem doktorda olduğunu söyledi. Daha iyiymiş. Onu ne zaman ziyaret edeceğimi sordu ve bir pasta getirmemi söyledi.", ["sei gewesen", "Dolaylı soru", "Emir"]]
  ],
  rev: [["recall", "Bir gün önce doktorda olduğunu söyledi.", "Sie sagte, sie sei am Vortag beim Arzt gewesen."], ["recognition", "Ertesi gün vaktim olup olmadığını sordu.", "Er fragte, ob ich am nächsten Tag Zeit hätte."], ["production", "Öğretmen sessiz olmamızı söylüyor.", "Der Lehrer sagt, wir sollen leise sein."], ["contrast", "Vakti olduğunu / vakitleri olduğunu söylüyor", "Er sagt, er habe Zeit. / Sie sagen, sie hätten Zeit."]]
});

L({ id: "B2-04", cv: 3, related: ["B1-16", "B1-17", "B2-05"], src: "Konjunktiv II der Vergangenheit",
  sub: ["hätte / wäre + Partizip II", "gerçekleşmemiş geçmiş koşul (wenn …)", "geçmişe dair pişmanlık ve dilek", "modal fiil: hätte … machen sollen/können", "bağlaçsız koşul: Hätte ich …"],
  goals: ["Geçmişte gerçekleşmemiş durumları hätte/wäre + Partizip II ile anlatır.", "Gerçek dışı geçmiş koşul, dilek ve pişmanlık cümleleri kurar.", "Modal fiillerle 'yapmalıydım / yapabilirdim' anlamını hätte … sollen/können ile verir."],
  rules: [
    ["Yapı", "hätte ya da wäre (Perfekt'teki haben/sein seçimine göre) + Partizip II.", "Ich hätte angerufen. · Sie wäre gekommen.", "Türkçe: '-ardım / -saydım'."],
    ["Koşul ve dilek", "Wenn-cümlesi ve ana cümle Konj. II geçmişte. Dilek: Wenn ich doch … hätte! / Hätte ich nur …!", "Wenn ich das gewusst hätte, wäre ich früher gekommen.", "Bağlaçsız: Hätte ich das gewusst, wäre ich gekommen."],
    ["Modal fiil", "hätte + mastar + modal mastar (ikame mastarı). Yan cümlede hätte fiil kümesinin önüne geçer.", "Du hättest früher gehen sollen. · …, dass du hättest anrufen können.", "Bkz. B2-10, B2-11."]
  ],
  tables: [["Konjunktiv II geçmiş", ["Anlam", "Örnek", "Türkçe"], [["koşul", "Wenn ich Zeit gehabt hätte, …", "Vaktim olsaydı …"], ["sonuç", "… wäre ich gekommen.", "… gelirdim."], ["dilek", "Hätte ich nur gelernt!", "Keşke çalışsaydım!"], ["pişmanlık", "Ich hätte anrufen sollen.", "Aramalıydım."], ["olasılık", "Er hätte das schaffen können.", "Bunu başarabilirdi."]]]],
  ex: [
    ["Wenn ich das gewusst hätte, wäre ich früher gekommen.", "Bunu bilseydim daha erken gelirdim.", "Koşul + sonuç."],
    ["Hätte ich nur mehr gelernt!", "Keşke daha çok çalışsaydım!", "Dilek."],
    ["Wir wären gern länger geblieben.", "Daha uzun kalmak isterdik.", "bleiben → wäre."],
    ["Du hättest mich anrufen sollen.", "Beni aramalıydın.", "Pişmanlık/eleştiri."],
    ["Sie hätte den Zug fast verpasst.", "Treni neredeyse kaçırıyordu.", "fast + Konj. II geçmiş."],
    ["Ohne deine Hilfe hätte ich das nicht geschafft.", "Senin yardımın olmasa bunu başaramazdım.", "ohne + Konj. II."],
    ["Wäre der Bus pünktlich gewesen, hätten wir den Film gesehen.", "Otobüs zamanında olsaydı filmi görürdük.", "Bağlaçsız koşul."],
    ["Er hätte die Prüfung bestehen können.", "Sınavı geçebilirdi.", "Olasılık."],
    ["Ich wünschte, ich wäre mitgefahren.", "Keşke ben de gitseydim.", "wünschte + Konj. II."],
    ["An deiner Stelle hätte ich das Angebot angenommen.", "Senin yerinde olsam teklifi kabul ederdim.", "an deiner Stelle."]
  ],
  cmp: [
    ["şimdiki / geçmiş Konj. II", [["Wenn ich Zeit hätte, käme ich.", "Vaktim olsa gelirdim (şimdi)."], ["Wenn ich Zeit gehabt hätte, wäre ich gekommen.", "Vaktim olsaydı gelirdim (o zaman)."]], "Geçmiş: hätte/wäre + Partizip II."],
    ["hätte / wäre", [["Ich hätte gearbeitet.", "Çalışırdım."], ["Ich wäre gefahren.", "Giderdim."]], "Perfekt'teki seçim korunur."]
  ],
  err: [
    ["Wenn ich das gewusst hätte, hätte ich früher gekommen.", "Wenn ich das gewusst hätte, wäre ich früher gekommen.", "kommen → wäre."],
    ["Du hättest anrufen gesollt.", "Du hättest anrufen sollen.", "İkame mastarı: sollen."],
    ["Wenn ich hätte mehr Zeit gehabt, …", "Wenn ich mehr Zeit gehabt hätte, …", "Yan cümle: hätte sonda."],
    ["Ich würde gekommen sein, wenn … (doğal söyleyiş olarak)", "Ich wäre gekommen, wenn …", "Gramer bakımından mümkün ama ağır; geçmişte wäre/hätte + Partizip II kullanılır.", "style"]
  ],
  mem: [["rule", "Geçmiş gerçek dışı = hätte/wäre + Partizip II; modal ile: hätte + 2 mastar."], ["image", "Zaman makinesi: geri dönüp hätte/wäre koyuyorsun."]],
  q: [
    gap("Wenn ich das gewusst ___, wäre ich gekommen.", "haben", ["hätte"], "gewusst hätte."),
    gap("Wenn der Zug pünktlich gewesen wäre, ___ wir nicht gewartet.", "haben", ["hätten"], "warten → hätten."),
    gap("Wir ___ gern länger geblieben.", "sein", ["wären"], "bleiben → wären.", { hätten: "bleiben sein ile." }),
    gap("Du hättest früher losfahren ___.", "modal: -malıydın", ["sollen", "müssen"], "İkame mastarı."),
    gap("___ ich nur mehr geübt!", "dilek", ["Hätte"], "Hätte ich nur …"),
    mc("„Bunu bilseydim gelirdim“ hangisi?", ["Wenn ich das gewusst hätte, wäre ich gekommen.", "Wenn ich das wüsste, käme ich.", "Wenn ich das gewusst habe, bin ich gekommen."], 0, "Geçmiş Konj. II."),
    mc("Doğru olan hangisi?", ["Sie hätte das schaffen können.", "Sie hätte das schaffen gekonnt.", "Sie wäre das schaffen können."], 0, "hätte + 2 mastar."),
    ord("Sıraya koy: Beni aramalıydın.", ["Du", "hättest", "mich", "anrufen", "sollen"], ["Du hättest mich anrufen sollen."], "hättest … anrufen sollen."),
    tr("Geçmiş Konj. II'ye çevir.", "Wenn ich Geld hätte, würde ich reisen.", ["Wenn ich Geld gehabt hätte, wäre ich gereist."], "gehabt hätte · wäre gereist."),
    tr("Bağlaçsız koşul yap.", "Wenn wir früher gekommen wären, hätten wir ihn gesehen.", ["Wären wir früher gekommen, hätten wir ihn gesehen."], "Wären başta."),
    fix("Ohne dich hätte ich das nicht geschafft haben.", ["Ohne dich hätte ich das nicht geschafft."], "hätte + Partizip II."),
    fix("Wenn sie angerufen hätte, hätte ich gekommen.", ["Wenn sie angerufen hätte, wäre ich gekommen."], "kommen → wäre."),
    tl("Senin yerinde olsam teklifi kabul ederdim (geçmiş).", ["An deiner Stelle hätte ich das Angebot angenommen.", "Ich hätte an deiner Stelle das Angebot angenommen.", "Wenn ich du gewesen wäre, hätte ich das Angebot angenommen."], "hätte angenommen.")
  ],
  prod: [
    ["writing", "Geçmişte farklı yapmak istediğin bir şeyi yaz: koşul, pişmanlık, dilek.", "Wenn ich in der Schule mehr Englisch gelernt hätte, hätte ich mehr Chancen gehabt. Ich hätte auch früher nach Deutschland kommen sollen. Hätte ich nur meine Großmutter öfter besucht!", "Okulda daha çok İngilizce öğrenseydim daha çok şansım olurdu. Almanya'ya da daha erken gelmeliydim. Keşke büyükannemi daha sık ziyaret etseydim!", ["Koşul + sonuç", "hätte … sollen", "Dilek"]],
    ["speaking", "Kötü geçen bir yolculuğu anlat: ne olsaydı daha iyi olurdu?", "Wenn wir früher losgefahren wären, hätten wir den Stau vermieden. Wir hätten auch das Hotel vorher buchen sollen. Mit einem Navi hätten wir uns nicht verfahren.", "Daha erken yola çıksaydık trafiğe takılmazdık. Oteli de önceden ayırtmalıydık. Navigasyon olsaydı yolumuzu kaybetmezdik.", ["wäre/hätte doğru", "Modal yapı", "Akıcılık"]]
  ],
  rev: [["recall", "Bunu bilseydim daha erken gelirdim.", "Wenn ich das gewusst hätte, wäre ich früher gekommen."], ["recognition", "Keşke daha çok çalışsaydım!", "Hätte ich nur mehr gelernt!"], ["production", "Beni aramalıydın.", "Du hättest mich anrufen sollen."], ["contrast", "Vaktim olsa gelirdim (şimdi) / olsaydı gelirdim (o zaman)", "Wenn ich Zeit hätte, käme ich. / Wenn ich Zeit gehabt hätte, wäre ich gekommen."]]
});

L({ id: "B2-05", cv: 5, related: ["B1-16", "B2-04", "B1-26"], src: "Irreale Vergleichssätze",
  sub: ["als ob / als wenn + Konj. II (fiil sonda)", "als + Konj. II (fiil hemen arkada)", "eşzaman ve öncelik (wäre / wäre gewesen)", "so tun, als ob", "Konjunktiv I ile benzetme (resmî)"],
  goals: ["Gerçek olmayan benzetmeleri als ob / als wenn ve als + fiil ile kurar.", "Eşzaman için şimdiki, öncelik için geçmiş Konjunktiv II seçer.", "so tun, als ob; aussehen, als ob; sich fühlen, als ob kalıplarını kullanır."],
  rules: [
    ["als ob / als wenn", "Yan cümle, fiil sonda; fiil çoğunlukla Konjunktiv II (yazıda Konjunktiv I de görülür, bkz. Zaman).", "Er tut so, als ob er alles wüsste.", "Türkçe: '… -mış gibi'."],
    ["als + fiil", "ob/wenn düşer, çekimli fiil als'den hemen sonra gelir.", "Er tut so, als wüsste er alles.", "Anlam aynı, daha yazınsal."],
    ["Zaman", "Ana cümleyle eşzaman → wüsste, wäre, hätte; öncelik → hätte/wäre + Partizip II.", "Sie sieht aus, als ob sie nicht geschlafen hätte.", "Resmî metinde Konj. I de olabilir: als ob er krank sei."]
  ],
  tables: [["Gerçek dışı benzetme", ["Yapı", "Örnek", "Sıra"], [["als ob", "…, als ob er krank wäre.", "fiil sonda"], ["als wenn", "…, als wenn er krank wäre.", "fiil sonda"], ["als", "…, als wäre er krank.", "fiil als'den sonra"], ["öncelik", "…, als ob er nicht geschlafen hätte.", "hätte + Partizip II"]]]],
  ex: [
    ["Er tut so, als ob er alles wüsste.", "Her şeyi biliyormuş gibi davranıyor.", "als ob + wüsste."],
    ["Sie redet, als wäre sie die Chefin.", "Patronmuş gibi konuşuyor.", "als + wäre."],
    ["Du siehst aus, als ob du krank wärst.", "Hastaymışsın gibi görünüyorsun.", "aussehen, als ob."],
    ["Er sieht aus, als hätte er tagelang nicht geschlafen.", "Günlerdir uyumamış gibi görünüyor.", "Öncelik: hätte geschlafen."],
    ["Ich fühle mich, als ob ich hundert Jahre alt wäre.", "Yüz yaşındaymışım gibi hissediyorum.", "sich fühlen, als ob."],
    ["Es klingt, als wenn jemand weinen würde.", "Biri ağlıyormuş gibi geliyor.", "würde + mastar."],
    ["Sie lächelte, als ob nichts passiert wäre.", "Hiçbir şey olmamış gibi gülümsedi.", "Öncelik: wäre passiert."],
    ["Er gibt Geld aus, als hätte er ein Vermögen.", "Servet sahibiymiş gibi para harcıyor.", "als + hätte."],
    ["Es scheint, als ob es bald regnen würde.", "Yakında yağmur yağacakmış gibi görünüyor.", "Es scheint, als ob."],
    ["Tu nicht so, als ob du mich nicht kennen würdest!", "Beni tanımıyormuş gibi yapma!", "so tun, als ob."]
  ],
  cmp: [
    ["als ob / als", [["Er tut so, als ob er müde wäre.", "Yorgunmuş gibi yapıyor."], ["Er tut so, als wäre er müde.", "Yorgunmuş gibi yapıyor."]], "als ob: fiil sonda; als: fiil hemen arkada."],
    ["eşzaman / öncelik", [["Sie sieht aus, als ob sie krank wäre.", "Hastaymış gibi görünüyor."], ["Sie sieht aus, als ob sie krank gewesen wäre.", "Hasta olmuş gibi görünüyor."]], "Öncelik: wäre/hätte + Partizip II."]
  ],
  err: [
    ["Er tut so, als ob er wäre müde.", "Er tut so, als ob er müde wäre.", "als ob: fiil sonda."],
    ["Er tut so, als er wäre müde.", "Er tut so, als wäre er müde.", "als + fiil + özne."],
    ["Sie sieht aus, als ob sie krank ist. (yazı dilinde)", "Sie sieht aus, als ob sie krank wäre.", "Gerçek dışı: Konj. II. Konuşmada als ob + Indikativ da duyulur.", "style"],
    ["Er lacht, als ob nichts passiert hätte.", "Er lacht, als ob nichts passiert wäre.", "passieren sein ile."]
  ],
  mem: [["rule", "als ob → fiil sonda · als → fiil hemen arkada · fiil çoğunlukla Konj. II (güvenli seçim); resmî dilde Konj. I de olur: als ob er krank sei."], ["image", "Sahnede bir oyuncu: 'so tun, als ob' – rol yapıyor."]],
  q: [
    gap("Er tut so, als ob er reich ___. (sein)", "Konj. II", ["wäre"], "wäre.", { ist: "Gerçek dışı: wäre." }),
    gap("Sie redet, als ___ sie alles. (wissen)", "als + fiil", ["wüsste"], "als wüsste sie."),
    gap("Du siehst aus, als ob du nicht geschlafen ___.", "öncelik", ["hättest"], "hättest geschlafen."),
    gap("Er lächelte, als ob nichts passiert ___.", "öncelik", ["wäre", "sei"], "passieren → wäre."),
    gap("Tu nicht so, ___ ob du nichts verstehen würdest!", "benzetme", ["als"], "als ob."),
    mc("Doğru olan hangisi?", ["Er tut so, als wäre er krank.", "Er tut so, als er wäre krank.", "Er tut so, als ob wäre er krank."], 0, "als + fiil + özne."),
    mc("„Günlerdir yemek yememiş gibi görünüyor.“", ["Er sieht aus, als hätte er tagelang nichts gegessen.", "Er sieht aus, als ob er tagelang nichts isst.", "Er sieht aus, als hätte er tagelang nichts essen."], 0, "Öncelik: hätte gegessen."),
    ord("Sıraya koy: Hastaymışsın gibi görünüyorsun.", ["Du", "siehst", "aus", "als", "ob", "du", "krank", "wärst"], ["Du siehst aus, als ob du krank wärst."], "als ob + fiil sonda."),
    tr("als ile (ob'suz) yeniden yaz.", "Sie tut so, als ob sie müde wäre.", ["Sie tut so, als wäre sie müde."], "als + wäre."),
    tr("als ob ile yeniden yaz.", "Er redet, als hätte er alles allein gemacht.", ["Er redet, als ob er alles allein gemacht hätte."], "Fiil sonda."),
    fix("Er tut so, als ob er wäre der Chef.", ["Er tut so, als ob er der Chef wäre.", "Er tut so, als wäre er der Chef."], "Fiil sonda."),
    fix("Sie sieht aus, als ob sie krank ist.", ["Sie sieht aus, als ob sie krank wäre.", "Sie sieht aus, als wäre sie krank.", "Sie sieht aus, als ob sie krank sei.", "Sie sieht aus, als sei sie krank."], "Yazıda gerçek dışı benzetme: Konj. II (resmî dilde Konj. I de olur)."),
    tl("Her şeyi biliyormuş gibi davranıyor.", ["Er tut so, als ob er alles wüsste.", "Er tut so, als wüsste er alles.", "Sie tut so, als ob sie alles wüsste.", "Sie tut so, als wüsste sie alles.", "Er tut so, als ob er alles wisse.", "Er tut so, als wisse er alles.", "Sie tut so, als ob sie alles wisse.", "Sie tut so, als wisse sie alles."], "als ob / als + wüsste (resmî dilde Konj. I wisse da olur).")
  ],
  prod: [
    ["writing", "Abartılı davranan birini anlat: en az dört gerçek dışı benzetme.", "Mein Nachbar tut so, als ob ihm die ganze Straße gehören würde. Er redet, als wäre er Bürgermeister. Morgens sieht er aus, als hätte er die ganze Nacht gearbeitet. Und er lacht, als ob alles ein Witz wäre.", "Komşum bütün sokak kendisininmiş gibi davranıyor. Belediye başkanıymış gibi konuşuyor. Sabahları bütün gece çalışmış gibi görünüyor. Ve her şey şakaymış gibi gülüyor.", ["Dört benzetme", "als ob / als sırası", "Zaman ilişkisi"]],
    ["speaking", "Bir fotoğrafı yorumla: kişiler nasıl görünüyor?", "Die Frau sieht aus, als ob sie gerade eine gute Nachricht bekommen hätte. Der Mann wirkt, als wäre er sehr müde. Es sieht aus, als würde es gleich regnen.", "Kadın az önce iyi bir haber almış gibi görünüyor. Adam çok yorgunmuş gibi görünüyor. Birazdan yağmur yağacakmış gibi.", ["aussehen / wirken", "Konj. II", "Betimleme"]]
  ],
  rev: [["recall", "Her şeyi biliyormuş gibi davranıyor.", "Er tut so, als ob er alles wüsste."], ["recognition", "Patronmuş gibi konuşuyor.", "Sie redet, als wäre sie die Chefin."], ["production", "Hiçbir şey olmamış gibi gülümsedi.", "Sie lächelte, als ob nichts passiert wäre."], ["contrast", "als ob … wäre / als wäre …", "Er tut so, als ob er krank wäre. / Er tut so, als wäre er krank."]]
});

L({ id: "B2-06", cv: 3, related: ["B1-18", "B1-19", "B2-07"], src: "Vorgangspassiv",
  sub: ["Präsens, Präteritum, Perfekt (tekrar)", "Plusquamperfekt: war … worden", "Futur I: wird … werden", "Futur II tanıma: wird … worden sein", "yan cümlede fiil kümesi"],
  goals: ["Edilgen yapıyı bütün temel zamanlarda kurar ve tanır.", "Perfekt ve Plusquamperfekt'te worden (geworden değil) kullanır.", "Yan cümlede çekimli yardımcı fiili en sona koyar."],
  rules: [
    ["Temel", "werden + Partizip II. Zaman çekimli werden ile gösterilir.", "Das Haus wird gebaut. · Das Haus wurde gebaut.", "Yapan: von + Dativ, araç/neden: durch + Akkusativ."],
    ["Perfekt / Plusquamperfekt", "sein + Partizip II + worden. Edilgende geworden değil worden.", "Das Haus ist gebaut worden. · Das Haus war gebaut worden.", "Türkçe: 'yapılmıştı' → war … worden."],
    ["Futur", "Futur I: wird + Partizip II + werden. Futur II (tanıma): wird + Partizip II + worden sein.", "Die Straße wird gesperrt werden. · Bis Montag wird alles erledigt worden sein.", "Yan cümlede werden en sonda: …, dass die Straße gesperrt werden wird."]
  ],
  tables: [["Edilgenin zamanları", ["Zaman", "Örnek", "Türkçe"], [["Präsens", "Der Brief wird geschrieben.", "Mektup yazılıyor."], ["Präteritum", "Der Brief wurde geschrieben.", "Mektup yazıldı."], ["Perfekt", "Der Brief ist geschrieben worden.", "Mektup yazıldı."], ["Plusquamperfekt", "Der Brief war geschrieben worden.", "Mektup yazılmıştı."], ["Futur I", "Der Brief wird geschrieben werden.", "Mektup yazılacak."], ["Futur II", "Der Brief wird geschrieben worden sein.", "Mektup yazılmış olacak."]]]],
  ex: [
    ["Der Brief war bereits verschickt worden.", "Mektup zaten gönderilmişti.", "Plusquamperfekt."],
    ["Die Brücke wird nächstes Jahr renoviert werden.", "Köprü gelecek yıl yenilenecek.", "Futur I."],
    ["Das Museum ist 1990 eröffnet worden.", "Müze 1990'da açıldı.", "Perfekt."],
    ["Als wir ankamen, war das Essen schon serviert worden.", "Vardığımızda yemek çoktan servis edilmişti.", "Plusquamperfekt + als."],
    ["Der Täter wurde von der Polizei festgenommen.", "Fail polis tarafından yakalandı.", "von + Dativ."],
    ["Die Stadt wurde durch ein Erdbeben zerstört.", "Şehir bir depremle yıkıldı.", "durch + Akk."],
    ["Ich weiß, dass der Vertrag unterschrieben worden ist.", "Sözleşmenin imzalandığını biliyorum.", "Yan cümle: ist sonda."],
    ["Bis Freitag wird die Ware geliefert worden sein.", "Cumaya kadar mal teslim edilmiş olacak.", "Futur II."],
    ["In diesem Haus wurde früher viel gefeiert.", "Bu evde eskiden çok kutlama yapılırdı.", "Öznesiz edilgen."],
    ["Die Ergebnisse werden morgen veröffentlicht werden.", "Sonuçlar yarın yayımlanacak.", "Futur I."]
  ],
  cmp: [
    ["worden / geworden", [["Das Haus ist gebaut worden.", "Ev inşa edildi."], ["Er ist Arzt geworden.", "Doktor oldu."]], "Edilgende worden; 'olmak' anlamında geworden."],
    ["Perfekt / Plusquamperfekt", [["Der Brief ist geschrieben worden.", "Mektup yazıldı."], ["Der Brief war geschrieben worden.", "Mektup yazılmıştı."]], "Öncelik: war … worden."]
  ],
  err: [
    ["Das Haus ist gebaut geworden.", "Das Haus ist gebaut worden.", "Edilgende worden."],
    ["Der Brief hat geschrieben worden.", "Der Brief ist geschrieben worden.", "Edilgen Perfekt: sein."],
    ["…, dass der Vertrag ist unterschrieben worden.", "…, dass der Vertrag unterschrieben worden ist.", "Yan cümle: ist sonda."],
    ["Die Straße wird gesperrt geworden.", "Die Straße wird gesperrt werden.", "Futur I: werden."]
  ],
  mem: [["rule", "Perfekt edilgen: ist … worden; Plusquam.: war … worden; Futur: wird … werden."], ["image", "worden = 'ge'siz, edilgende 'ge' kaybolur."]],
  q: [
    gap("Der Brief ist gestern verschickt ___.", "edilgen Perfekt", ["worden"], "worden.", { geworden: "Edilgende worden." }),
    gap("Als ich kam, ___ das Problem schon gelöst worden.", "Plusquam.", ["war"], "war … worden."),
    gap("Die Straße wird morgen gesperrt ___.", "Futur I", ["werden"], "wird … werden."),
    gap("Der Dieb wurde ___ der Polizei gefasst.", "yapan", ["von"], "von + Dativ."),
    gap("Ich glaube, dass das Paket schon geliefert worden ___.", "yan cümle, Perfekt", ["ist"], "ist sonda."),
    mc("„Mektup gönderilmişti.“", ["Der Brief war verschickt worden.", "Der Brief ist verschickt worden.", "Der Brief hatte verschickt worden."], 0, "Plusquamperfekt: war … worden."),
    mc("Doğru olan hangisi?", ["Das Museum wird nächstes Jahr eröffnet werden.", "Das Museum wird nächstes Jahr eröffnet worden.", "Das Museum wird nächstes Jahr eröffnen werden."], 0, "Futur I edilgen."),
    ord("Sıraya koy: Köprü 2010'da inşa edildi.", ["Die", "Brücke", "ist", "2010", "gebaut", "worden"], ["Die Brücke ist 2010 gebaut worden."], "ist … worden."),
    tr("Edilgen Perfekt'e çevir.", "Man hat das Fenster geöffnet.", ["Das Fenster ist geöffnet worden."], "ist … worden."),
    tr("Edilgen Plusquamperfekt'e çevir.", "Man hatte die Tür abgeschlossen.", ["Die Tür war abgeschlossen worden."], "war … worden."),
    fix("Das Auto ist repariert geworden.", ["Das Auto ist repariert worden."], "worden."),
    fix("Der Vertrag hat unterschrieben worden.", ["Der Vertrag ist unterschrieben worden."], "sein."),
    tl("Vardığımızda yemek çoktan servis edilmişti.", ["Als wir ankamen, war das Essen schon serviert worden.", "Als wir ankamen, war das Essen bereits serviert worden."], "war … worden.")
  ],
  prod: [
    ["writing", "Şehrindeki bir binanın tarihini edilgenle yaz (farklı zamanlar).", "Das Rathaus wurde 1890 gebaut. Im Krieg war es teilweise zerstört worden. Nach dem Krieg ist es renoviert worden. Nächstes Jahr wird es modernisiert werden.", "Belediye binası 1890'da inşa edildi. Savaşta kısmen yıkılmıştı. Savaştan sonra yenilendi. Gelecek yıl modernleştirilecek.", ["Dört zaman", "worden doğru", "Kronoloji"]],
    ["speaking", "Bir proje raporu: ne yapıldı, ne yapılacak?", "Die Pläne sind schon gezeichnet worden. Das Material wurde letzte Woche bestellt. Die Arbeiten werden im Mai beginnen, und bis Juli wird alles fertiggestellt worden sein.", "Planlar çoktan çizildi. Malzeme geçen hafta sipariş edildi. Çalışmalar mayısta başlayacak ve temmuza kadar her şey tamamlanmış olacak.", ["Perfekt / Futur edilgen", "Zaman zarfları", "Rapor dili"]]
  ],
  rev: [["recall", "Mektup zaten gönderilmişti.", "Der Brief war bereits verschickt worden."], ["recognition", "Köprü gelecek yıl yenilenecek.", "Die Brücke wird nächstes Jahr renoviert werden."], ["production", "Sözleşmenin imzalandığını biliyorum.", "Ich weiß, dass der Vertrag unterschrieben worden ist."], ["contrast", "inşa edildi / doktor oldu", "Das Haus ist gebaut worden. / Er ist Arzt geworden."]]
});
