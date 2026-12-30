// Sınav hazırlık Aşama 2 içerikleri: DTZ Hören ve Lesen (2'şer set), Sprechen Rückfragen, Goethe B1 görüş yazısı ve sunum.
// Bütün metin ve sorular bu uygulama için yazıldı; resmî sınav sorusu değildir. Biçim g.a.s.t.'ın DTZ açıklamasına göre.
// Soru: { q, o: [seçenekler], a: doğru indeks, h: metinde doğru yeri gösteren parça, s: tuzak parça (isteğe bağlı), tip: Türkçe açıklama }
// rf: true → Richtig / Falsch sorusu (o yazılmaz; a: 0 = richtig, 1 = falsch). Diyalog metni: [['A', '…'], ['B', '…']].
(() => {
const Q = (q, o, a, h, tip, s) => ({ q, o, a, h, tip, s });
const RF = (q, a, h, tip) => ({ q, rf: true, a, h, tip });
// Lesen Teil 2 ve 4, v162'den beri resmî biçimde: 8 ilan (a–h) + X; bilgi metni + 3 Richtig/Falsch. rev: sorular değişti, sonuçlar yeni anahtarla tutulur (s2Key, sinav2.js).
const SIT = (q, a, tip) => ({ qs: [{ q, a, h: null, tip }] });
const ANZ = (m, items) => ({ n: 2, ad: 'Anzeigen', tr: '8 ilan · hangisi kime uygun?', typ: 'anz', nix: 'X', rev: 1, intro: 'Welche Anzeige passt zu welcher Situation? Für eine Situation gibt es keine passende Anzeige (X).', m: [...m, 'Keine passende Anzeige'], items });
const INFO = (x, qs) => ({ n: 4, ad: 'Informationstext', tr: 'Bilgi metni · doğru mu yanlış mı?', rev: 1, items: [{ x, qs }] });

window.DTZ_H = [
/* ---------------- HÖREN · SET 1 ---------------- */
{ ad: 'Set 1', teile: [
{ n: 1, ad: 'Ansagen am Telefon', tr: 'Telefon mesajları', items: [
  { x: 'Guten Tag, Frau Yılmaz, hier ist die Praxis Dr. Becker. Ihr Termin am Donnerstag um 9 Uhr ist bestätigt. Eine Überweisung brauchen Sie nicht mehr, aber bringen Sie bitte unbedingt Ihre Versichertenkarte mit. Vielen Dank und bis Donnerstag!',
    qs: [Q('Was soll Frau Yılmaz zum Termin mitbringen?', ['ihre Versichertenkarte', 'eine Überweisung', 'ihren Impfpass'], 0, 'bringen Sie bitte unbedingt Ihre Versichertenkarte mit', '„Überweisung“ metinde geçiyor ama „brauchen Sie nicht mehr“ deniyor. Soru kelimesi „mitbringen“ doğru cümlede aynen var.', 'Eine Überweisung brauchen Sie nicht mehr')] },
  { x: 'Hallo Mehmet, hier ist Jana. Du, wir wollten uns ja morgen um drei im Café Rosa treffen. Leider muss ich bis vier arbeiten. Können wir uns um halb fünf treffen? Gleicher Ort. Ruf mich bitte kurz zurück. Tschüss!',
    qs: [Q('Wann möchte Jana sich treffen?', ['um 15 Uhr', 'um 16 Uhr', 'um 16:30 Uhr'], 2, 'Können wir uns um halb fünf treffen?', '„halb fünf“ = 16:30. Almancada „halb“ bir sonraki saate göre söylenir. 15 Uhr eski plan, 16 Uhr Jana\'nın işinin bittiği saat.', 'Leider muss ich bis vier arbeiten')] },
  { x: 'Guten Tag, hier ist die Stadtbibliothek. Die Bücher, die Sie bestellt haben, sind jetzt da. Sie können sie bis zum 15. März an der Information im Erdgeschoss abholen. Bitte bringen Sie Ihren Bibliotheksausweis mit.',
    qs: [Q('Wo kann man die Bücher abholen?', ['an der Information', 'im ersten Stock', 'an der Kasse'], 0, 'an der Information im Erdgeschoss abholen', '„Information im Erdgeschoss“ = zemin kattaki danışma. „abholen“ = gidip almak.')] },
  { x: 'Autohaus Krüger, guten Tag, Herr Arslan, hier spricht Schulz. Ihr Auto ist fertig. Wir haben die Bremsen repariert und das Öl gewechselt. Sie können den Wagen heute bis 18 Uhr abholen, morgen haben wir leider geschlossen.',
    qs: [Q('Was soll Herr Arslan tun?', ['das Auto morgen abholen', 'das Auto heute abholen', 'die Werkstatt anrufen'], 1, 'Sie können den Wagen heute bis 18 Uhr abholen', '„morgen haben wir geschlossen“ = yarın kapalıyız. Bu yüzden arabayı bugün almalı.', 'morgen haben wir leider geschlossen')] }] },
{ n: 2, ad: 'Radio und Durchsagen', tr: 'Radyo, istasyon ve mağaza anonsları', items: [
  { x: 'Achtung am Gleis 5: Der Regionalexpress nach Hannover, planmäßige Abfahrt 14:20 Uhr, fährt heute von Gleis 7 ab. Bitte beachten Sie die geänderte Gleisangabe.',
    qs: [Q('Wo fährt der Zug nach Hannover ab?', ['von Gleis 5', 'von Gleis 7', 'von Gleis 14'], 1, 'fährt heute von Gleis 7 ab', '„Gleis 5“ anonsun yapıldığı yer; tren bugün 7. perondan kalkıyor. „geänderte Gleisangabe“ = değişen peron bilgisi.', 'Achtung am Gleis 5')] },
  { x: 'Liebe Kundinnen und Kunden, heute im Angebot: frische Erdbeeren aus der Region, die Schale für nur 1,99 Euro. Und an unserer Fleischtheke bekommen Sie bis 16 Uhr alle Würstchen zum halben Preis.',
    qs: [Q('Was ist bis 16 Uhr billiger?', ['Erdbeeren', 'Würstchen', 'Brot'], 1, 'bis 16 Uhr alle Würstchen zum halben Preis', '„zum halben Preis“ = yarı fiyatına. Çilek de indirimde ama saat sınırı yok.')] },
  { x: 'Und nun das Wetter für morgen: Am Vormittag ist es noch sonnig, aber ab Mittag kommen von Westen Wolken, und am Nachmittag regnet es in ganz Niedersachsen. Die Temperaturen liegen bei 14 Grad.',
    qs: [Q('Wie wird das Wetter morgen am Nachmittag?', ['sonnig', 'regnerisch', 'windig und kalt'], 1, 'am Nachmittag regnet es', 'Soru öğleden sonrayı soruyor. „sonnig“ sadece öğleden önce için.', 'Am Vormittag ist es noch sonnig')] },
  { x: 'Hier die Verkehrsmeldungen: Auf der A2 zwischen Hannover und Braunschweig gibt es nach einem Unfall fünf Kilometer Stau. Die Polizei empfiehlt, über die B1 zu fahren.',
    qs: [Q('Was soll man tun?', ['auf der A2 warten', 'über die B1 fahren', 'den Zug nehmen'], 1, 'Die Polizei empfiehlt, über die B1 zu fahren', '„empfiehlt“ (empfehlen) = tavsiye ediyor. Tavsiye edilen şey doğru cevap.')] },
  { x: 'Liebe Kunden, unser Haus schließt in fünfzehn Minuten. Bitte gehen Sie jetzt zu den Kassen im Erdgeschoss. Die Kassen im ersten Stock sind bereits geschlossen.',
    qs: [Q('Wohin sollen die Kunden gehen?', ['zu den Kassen im Erdgeschoss', 'zu den Kassen im ersten Stock', 'zum Kundenservice'], 0, 'Bitte gehen Sie jetzt zu den Kassen im Erdgeschoss', '„bereits geschlossen“ = zaten kapandı. Birinci kattaki kasalar kapalı.', 'Die Kassen im ersten Stock sind bereits geschlossen')] }] },
{ n: 3, ad: 'Gespräche', tr: 'Günlük konuşmalar', items: [
  { x: [['A', 'Herr Kaya, können Sie nächste Woche die Frühschicht übernehmen? Frau Lang ist krank.'], ['B', 'Montag bis Mittwoch geht das. Aber am Donnerstag habe ich einen Termin beim Jobcenter.'], ['A', 'Kein Problem, dann frage ich für Donnerstag und Freitag Herrn Peters.'], ['B', 'Gut. Fängt die Frühschicht wieder um sechs an?'], ['A', 'Nein, ab nächster Woche schon um halb sechs.']],
    qs: [RF('Herr Kaya arbeitet nächste Woche fünf Tage in der Frühschicht.', 1, 'Montag bis Mittwoch geht das', 'Sadece pazartesiden çarşambaya kadar (3 gün) çalışabiliyor.'),
      Q('Wann beginnt die Frühschicht ab nächster Woche?', ['um 5:30 Uhr', 'um 6 Uhr', 'um 6:30 Uhr'], 0, 'ab nächster Woche schon um halb sechs', '„halb sechs“ = 5:30. „um sechs“ eski saat.', 'wieder um sechs')] },
  { x: [['B', 'Guten Tag, Herr Brandt, hier ist Elif Doğan aus der Wohnung im dritten Stock. Bei uns funktioniert die Heizung seit gestern nicht.'], ['A', 'Oh, das tut mir leid. Haben Sie schon den Hausmeister angerufen?'], ['B', 'Ja, aber er ist diese Woche im Urlaub.'], ['A', 'Dann schicke ich Ihnen morgen früh einen Techniker. Ist um acht Uhr jemand zu Hause?'], ['B', 'Ich muss zur Arbeit, aber mein Mann ist da.']],
    qs: [RF('Der Hausmeister kann diese Woche nicht kommen.', 0, 'er ist diese Woche im Urlaub', '„im Urlaub“ = tatilde. Kapıcı bu hafta yok.'),
      Q('Wer ist morgen um acht Uhr in der Wohnung?', ['Frau Doğan', 'Herr Doğan', 'der Hausmeister'], 1, 'mein Mann ist da', '„mein Mann“ = eşim (kocam). Elif Hanım işe gidiyor.', 'Ich muss zur Arbeit')] },
  { x: [['A', 'Herr Nowak, morgen machen wir mit den Kindern einen Ausflug in den Zoo.'], ['B', 'Schön! Muss Lena etwas mitbringen?'], ['A', 'Ja, bitte geben Sie ihr etwas zu trinken und eine Regenjacke mit. Das Mittagessen bekommen die Kinder im Zoo.'], ['B', 'Und wann sind Sie zurück?'], ['A', 'Um 15 Uhr. Sie können Lena wie immer hier in der Kita abholen.']],
    qs: [RF('Lena braucht morgen ein Mittagessen von zu Hause.', 1, 'Das Mittagessen bekommen die Kinder im Zoo', 'Öğle yemeği hayvanat bahçesinde veriliyor; evden getirmeye gerek yok.'),
      Q('Wo holt Herr Nowak seine Tochter ab?', ['im Zoo', 'an der Bushaltestelle', 'in der Kita'], 2, 'Sie können Lena wie immer hier in der Kita abholen', '„wie immer“ = her zamanki gibi; yani kreşte.')] },
  { x: [['B', 'Guten Tag, ich habe hier ein Rezept von meinem Arzt.'], ['A', 'Danke. Das Medikament haben wir leider nicht da. Ich kann es bestellen, dann ist es morgen ab zehn Uhr hier.'], ['B', 'Gut. Wie oft muss ich die Tabletten nehmen?'], ['A', 'Dreimal am Tag, immer nach dem Essen. Und bitte keinen Alkohol trinken.']],
    qs: [RF('Der Kunde bekommt das Medikament sofort.', 1, 'Das Medikament haben wir leider nicht da', '„nicht da“ = elde yok. İlaç yarın gelecek.'),
      Q('Wann soll er die Tabletten nehmen?', ['vor dem Essen', 'nach dem Essen', 'nur am Abend'], 1, 'immer nach dem Essen', '„nach dem Essen“ = yemekten sonra; „vor dem Essen“ = yemekten önce.')] }] },
{ n: 4, ad: 'Meinungen', tr: 'Görüşleri eşleştir', intro: 'Thema: Sollen Geschäfte auch am Sonntag öffnen?',
  m: ['Am Sonntag soll die Familie Zeit füreinander haben.', 'Für Menschen mit langen Arbeitszeiten wäre das sehr praktisch.', 'Die Verkäuferinnen und Verkäufer brauchen auch einen freien Tag.', 'Ich kaufe sowieso lieber im Internet ein.', 'Kleine Geschäfte können sich zusätzliche Mitarbeiter nicht leisten.', 'In vielen anderen Ländern ist das ganz normal.'],
  items: [
  { x: 'Ich arbeite im Krankenhaus, oft bis acht Uhr abends. Unter der Woche habe ich kaum Zeit zum Einkaufen. Wenn die Läden auch sonntags offen wären, hätte ich viel weniger Stress.',
    qs: [Q('Welcher Satz passt?', null, 1, 'Wenn die Läden auch sonntags offen wären, hätte ich viel weniger Stress', 'Uzun çalışıyor, hafta içi zamanı yok → pazar açılışı onun için pratik olurdu (b).')] },
  { x: 'Meine Schwester arbeitet in einem Modegeschäft. Sie steht schon von Montag bis Samstag im Laden. Den Sonntag braucht sie, um sich zu erholen.',
    qs: [Q('Welcher Satz passt?', null, 2, 'Den Sonntag braucht sie, um sich zu erholen', 'Konuşan kişi satış elemanının dinlenme gününe ihtiyacı olduğunu söylüyor (c). „sich erholen“ = dinlenmek.')] },
  { x: 'Ich habe einen kleinen Bioladen. Wenn ich auch am Sonntag öffnen muss, brauche ich noch eine Person. Das kann ich nicht bezahlen.',
    qs: [Q('Welcher Satz passt?', null, 4, 'Das kann ich nicht bezahlen', 'Küçük dükkân, ek çalışana parası yetmiyor (e). „sich leisten können“ = parası yetmek.')] }] }] },

/* ---------------- HÖREN · SET 2 ---------------- */
{ ad: 'Set 2', teile: [
{ n: 1, ad: 'Ansagen am Telefon', tr: 'Telefon mesajları', items: [
  { x: 'Hallo, hier ist der Anschluss von Familie Schröder. Wir sind gerade nicht zu Hause. Wenn Sie wegen des Kinderwagens anrufen: Der ist leider schon verkauft. Für alle anderen Anrufe: Bitte hinterlassen Sie Ihre Nummer, wir rufen zurück.',
    qs: [Q('Was sagt Familie Schröder über den Kinderwagen?', ['Man kann ihn noch kaufen.', 'Er ist schon verkauft.', 'Man soll die Nummer hinterlassen.'], 1, 'Der ist leider schon verkauft', '„schon verkauft“ = çoktan satıldı. Numara bırakma diğer aramalar için.', 'Bitte hinterlassen Sie Ihre Nummer')] },
  { x: 'Guten Tag, hier ist das Bürgeramt Mitte. Sie haben einen Termin für Ihren neuen Personalausweis. Leider müssen wir den Termin am Dienstag absagen. Bitte vereinbaren Sie online einen neuen Termin.',
    qs: [Q('Was soll man tun?', ['am Dienstag zum Bürgeramt gehen', 'online einen neuen Termin machen', 'das Bürgeramt anrufen'], 1, 'Bitte vereinbaren Sie online einen neuen Termin', '„absagen“ = iptal etmek. „einen Termin vereinbaren“ = randevu almak.', 'Leider müssen wir den Termin am Dienstag absagen')] },
  { x: 'Hallo Aylin, hier ist Sabine vom Deutschkurs. Der Kurs morgen fällt aus, weil Frau Richter krank ist. Wir machen am Freitag weiter, zur gleichen Zeit, aber in Raum 12 statt in Raum 8.',
    qs: [Q('Wo ist der Kurs am Freitag?', ['in Raum 8', 'in Raum 12', 'in Raum 2'], 1, 'in Raum 12 statt in Raum 8', '„statt“ = yerine. Yeni sınıf 12, eski sınıf 8. „fällt aus“ = yapılmayacak.')] },
  { x: 'Guten Tag, hier ist die Firma Elektro-Kraus. Unser Techniker kann morgen leider nicht am Vormittag, sondern erst zwischen 14 und 16 Uhr zu Ihnen kommen, um die Waschmaschine zu reparieren.',
    qs: [Q('Wann kommt der Techniker?', ['morgen am Vormittag', 'morgen zwischen 14 und 16 Uhr', 'übermorgen'], 1, 'erst zwischen 14 und 16 Uhr', '„nicht … sondern …“ = … değil, … . Asıl bilgi „sondern“dan sonra gelir.', 'nicht am Vormittag')] }] },
{ n: 2, ad: 'Radio und Durchsagen', tr: 'Radyo, istasyon ve anonslar', items: [
  { x: 'Liebe Fahrgäste, wegen einer Baustelle fährt die Buslinie 12 ab heute nicht über den Marktplatz. Die Haltestelle Marktplatz ist bis Ende Mai in die Bahnhofstraße verlegt.',
    qs: [Q('Wo hält der Bus 12 bis Ende Mai?', ['am Marktplatz', 'in der Bahnhofstraße', 'am Bahnhof'], 1, 'in die Bahnhofstraße verlegt', '„verlegt“ = taşındı. Durak geçici olarak Bahnhofstraße\'de.', 'nicht über den Marktplatz')] },
  { x: 'Am Samstag feiert die Stadt Lindau ihr Sommerfest. Ab 11 Uhr gibt es Musik und Essen auf dem Rathausplatz. Für Kinder gibt es ein Programm im Stadtpark. Der Eintritt ist frei.',
    qs: [Q('Was kostet der Eintritt zum Sommerfest?', ['nichts', '5 Euro', 'nur für Kinder etwas'], 0, 'Der Eintritt ist frei', '„Eintritt frei“ = giriş ücretsiz.')] },
  { x: 'Information zum ICE 578 nach Frankfurt: Der Zug hat etwa 20 Minuten Verspätung. Reisende nach Mannheim steigen bitte in den Regionalzug auf Gleis 3 um. Er fährt in fünf Minuten.',
    qs: [Q('Was sollen Reisende nach Mannheim tun?', ['20 Minuten warten', 'in den Regionalzug umsteigen', 'nach Frankfurt fahren'], 1, 'Reisende nach Mannheim steigen bitte in den Regionalzug auf Gleis 3 um', '„umsteigen“ = aktarma yapmak, başka trene binmek.', 'etwa 20 Minuten Verspätung')] },
  { x: 'Viele Menschen schlafen im Sommer schlecht. Unser Tipp: Lüften Sie Ihr Schlafzimmer am frühen Morgen und schließen Sie tagsüber die Fenster und Vorhänge. Und trinken Sie abends keinen Kaffee.',
    qs: [Q('Wann soll man das Schlafzimmer lüften?', ['am frühen Morgen', 'am Mittag', 'am Abend'], 0, 'Lüften Sie Ihr Schlafzimmer am frühen Morgen', '„lüften“ = havalandırmak. Gündüz pencereler kapalı kalmalı.', 'schließen Sie tagsüber die Fenster')] },
  { x: 'Liebe Badegäste, das Hallenbad schließt heute wegen einer Veranstaltung schon um 18 Uhr. Das Außenbecken bleibt bis 20 Uhr geöffnet.',
    qs: [Q('Bis wann kann man heute draußen schwimmen?', ['bis 18 Uhr', 'bis 19 Uhr', 'bis 20 Uhr'], 2, 'Das Außenbecken bleibt bis 20 Uhr geöffnet', '„Außenbecken“ = açık havuz. Kapalı havuz (Hallenbad) 18\'de kapanıyor.', 'schon um 18 Uhr')] }] },
{ n: 3, ad: 'Gespräche', tr: 'Günlük konuşmalar', items: [
  { x: [['A', 'Hallo, Herr Özdemir! Ich fahre morgen für zwei Wochen zu meiner Tochter nach Hamburg. Könnten Sie meine Blumen gießen?'], ['B', 'Natürlich, Frau Klein, gern. Soll ich auch Ihren Briefkasten leeren?'], ['A', 'Das wäre sehr nett. Den Schlüssel bringe ich Ihnen heute Abend vorbei.'], ['B', 'Gut, ich bin ab sieben zu Hause.']],
    qs: [RF('Frau Klein fährt für eine Woche weg.', 1, 'für zwei Wochen', 'İki hafta gidiyor.'),
      Q('Wann bringt sie den Schlüssel?', ['heute Abend', 'morgen früh', 'in zwei Wochen'], 0, 'Den Schlüssel bringe ich Ihnen heute Abend vorbei', '„vorbeibringen“ = uğrayıp getirmek.')] },
  { x: [['A', 'Frau Haddad, Sie möchten als Pflegehelferin arbeiten?'], ['B', 'Ja, in meinem Land habe ich schon im Krankenhaus gearbeitet.'], ['A', 'Sehr gut. Es gibt einen Kurs. Er beginnt am 1. September und dauert sechs Monate.'], ['B', 'Ist der Kurs am Vormittag? Mein Sohn ist bis eins in der Schule.'], ['A', 'Ja, von acht bis zwölf Uhr.']],
    qs: [RF('Frau Haddad hat schon im Krankenhaus gearbeitet.', 0, 'in meinem Land habe ich schon im Krankenhaus gearbeitet', 'Kendi ülkesinde hastanede çalışmış.'),
      Q('Wie lange dauert der Kurs?', ['vier Stunden', 'sechs Monate', 'ein Jahr'], 1, 'dauert sechs Monate', 'Günlük süre 4 saat (8–12); kursun toplam süresi 6 ay.', 'von acht bis zwölf Uhr')] },
  { x: [['A', 'Restaurant Adria, guten Abend.'], ['B', 'Guten Abend, ich möchte für Samstag einen Tisch für sechs Personen reservieren, um 19 Uhr.'], ['A', 'Um 19 Uhr sind wir leider ausgebucht. Um 20:30 Uhr hätte ich noch einen Tisch frei.'], ['B', 'Hm, das ist spät für die Kinder. Und am Sonntag um 19 Uhr?'], ['A', 'Das geht. Auf welchen Namen, bitte?']],
    qs: [RF('Am Samstag um 19 Uhr ist kein Tisch frei.', 0, 'Um 19 Uhr sind wir leider ausgebucht', '„ausgebucht“ = tamamen dolu.'),
      Q('Wann geht die Familie essen?', ['am Samstag um 19 Uhr', 'am Samstag um 20:30 Uhr', 'am Sonntag um 19 Uhr'], 2, 'Das geht. Auf welchen Namen, bitte?', 'Cumartesi 20:30 çocuklar için geç; pazar 19:00 kabul edildi („Das geht“).', 'Um 20:30 Uhr hätte ich noch einen Tisch frei')] },
  { x: [['A', 'Sara, kommst du mit in die Kantine?'], ['B', 'Heute nicht, Tom. Ich habe mir Salat von zu Hause mitgebracht. Außerdem muss ich um eins beim Chef sein.'], ['A', 'Ach, wegen deines Urlaubs?'], ['B', 'Genau. Ich möchte im August drei Wochen in die Türkei fliegen.']],
    qs: [RF('Sara isst heute in der Kantine.', 1, 'Heute nicht, Tom', 'Evden salata getirmiş, yemekhaneye gitmiyor.'),
      Q('Warum geht Sara zum Chef?', ['wegen ihres Urlaubs', 'wegen ihres Gehalts', 'wegen eines Problems mit Kollegen'], 0, 'Genau. Ich möchte im August drei Wochen in die Türkei fliegen', '„Genau“ = aynen öyle: Tom\'un tahmini (izin) doğru.')] }] },
{ n: 4, ad: 'Meinungen', tr: 'Görüşleri eşleştir', intro: 'Thema: Ab wann soll ein Kind ein eigenes Handy haben?',
  m: ['Mit einem Handy können Eltern ihre Kinder immer erreichen.', 'Kinder sollten lieber draußen spielen.', 'Ein Handy ist für Kinder zu teuer.', 'Ohne Handy sind Kinder in der Klasse oft allein.', 'Eltern sollten klare Regeln für die Handyzeit machen.', 'In der Schule sollten Handys verboten sein.'],
  items: [
  { x: 'Mein Sohn fährt jeden Tag allein mit dem Bus zur Schule. Ich bin ruhiger, wenn ich ihn anrufen kann und weiß, wo er ist.',
    qs: [Q('Welcher Satz passt?', null, 0, 'Ich bin ruhiger, wenn ich ihn anrufen kann', 'Çocuğuna her zaman ulaşabilmek istiyor (a).')] },
  { x: 'Meine Tochter hat seit ihrem zehnten Geburtstag ein Handy. Aber sie darf es nur eine Stunde am Tag benutzen, und beim Essen bleibt es in der Küche.',
    qs: [Q('Welcher Satz passt?', null, 4, 'sie darf es nur eine Stunde am Tag benutzen', 'Günde bir saat, yemekte telefon yok: bunlar kurallar (e).')] },
  { x: 'Als Kind war ich jeden Nachmittag im Wald oder auf dem Fußballplatz. Heute sitzen die Kinder nur noch vor dem Bildschirm. Das finde ich schade.',
    qs: [Q('Welcher Satz passt?', null, 1, 'Heute sitzen die Kinder nur noch vor dem Bildschirm', 'Eskiden dışarıda oynardık diyor; çocuklar dışarıda oynamalı (b).')] }] }] }
];

window.DTZ_L = [
/* ---------------- LESEN · SET 1 ---------------- */
{ ad: 'Set 1', teile: [
{ n: 1, ad: 'Wegweiser', tr: 'Yön tabelası', typ: 'board',
  board: { t: 'KAUFHAUS MEYER · WEGWEISER', r: [['4. Stock', 'Restaurant · Kundenservice · Toiletten'], ['3. Stock', 'Haushaltswaren · Lampen · Bettwäsche'], ['2. Stock', 'Herrenmode · Sportbekleidung · Schuhe'], ['1. Stock', 'Damenmode · Kindermode · Spielwaren'], ['EG', 'Kosmetik · Schmuck · Zeitschriften'], ['UG', 'Lebensmittel · Getränke']] },
  items: [
  { qs: [Q('Sie möchten Ihrer Tochter ein Puzzle kaufen.', ['1. Stock', '3. Stock', 'anderer Stock'], 0, null, 'Puzzle bir oyuncak → „Spielwaren“ (oyuncak reyonu). Tabelada sorudaki kelime değil, üst kavram yazar.')] },
  { qs: [Q('Sie brauchen neue Bettwäsche für das Gästezimmer.', ['2. Stock', '3. Stock', 'anderer Stock'], 1, null, '„Bettwäsche“ = nevresim takımı → 3. Stock.')] },
  { qs: [Q('Sie suchen ein Geschenk für Ihre Mutter: eine Halskette.', ['1. Stock', 'EG', 'anderer Stock'], 1, null, '„Halskette“ = kolye → „Schmuck“ (takı), zemin kat (EG).')] },
  { qs: [Q('Sie haben eine Jacke gekauft, aber sie ist zu klein. Sie möchten sie umtauschen.', ['2. Stock', '4. Stock', 'anderer Stock'], 1, null, '„umtauschen“ = değiştirmek → „Kundenservice“ (müşteri hizmetleri), 4. Stock. Tuzak: ceket reyonu değil.')] },
  { qs: [Q('Sie brauchen einen neuen Fernseher.', ['3. Stock', 'EG', 'anderer Stock'], 2, null, 'Tabelada elektronik yok → „anderer Stock“ (başka kat).')] }] },
ANZ(['Schwimmschule Delfin: Kurse für Kinder von 6 bis 10 Jahren, samstags 10–11 Uhr.', 'Volkshochschule: Deutschkurs B1, Montag bis Freitag 8:30–12:30 Uhr. Beginn im März.', 'Verkaufe Waschmaschine, 3 Jahre alt, funktioniert gut, 120 Euro. Nur Abholung.', 'Möbelhaus Wohnwelt: große Auswahl an Sofas und Betten. Lieferung kostenlos ab 500 Euro.', 'Studenten helfen beim Umzug: zwei starke Leute mit Transporter, 25 Euro pro Stunde.', 'Schülerin (17) passt auf Ihre Kinder auf, abends und am Wochenende.', 'Aqua-Fitness für Erwachsene ab 50: dienstags und donnerstags 9 Uhr, Hallenbad Süd.', 'Reparatur von Waschmaschinen und Kühlschränken, schnell und günstig! Elektro Kraus.'], [
  SIT('Frau Omar arbeitet jeden Tag bis 17 Uhr und möchte einen Deutschkurs besuchen.', 8, 'Almanca kursu var, ama yalnız sabahları. Frau Omar gündüz çalışıyor: uygun ilan yok.'),
  SIT('Die Waschmaschine von Herrn Kim ist kaputt. Er möchte aber keine andere kaufen.', 7, '„Reparatur“ = tamir. Öbür ilan ikinci el makine satıyor, onu istemiyor.'),
  SIT('Familie Ruiz möchte am Samstagabend ins Theater. Die Kinder sind drei und fünf Jahre alt.', 5, '„auf Kinder aufpassen“ = çocuklara bakmak; akşam ve hafta sonu.'),
  SIT('Frau Berger ist 63 und möchte am Vormittag etwas für ihre Gesundheit tun.', 6, '50 yaş üstü için suda spor, saat 9’da.'),
  SIT('Ivo zieht in eine andere Straße und hat kein Auto für seine Möbel.', 4, '„Umzug“ = taşınma. Yanlarında „Transporter“ (kamyonet) var; mobilya mağazası yalnız kendi sattığını getirir.')]),
{ n: 3, ad: 'Kurze Texte', tr: 'Kısa metinler', items: [
  { x: 'Liebe Eltern, am Mittwoch, dem 12. Juni, ist unsere Schule wegen einer Lehrerfortbildung geschlossen. Für Kinder, deren Eltern arbeiten müssen, bieten wir von 8 bis 13 Uhr eine Betreuung in der Turnhalle an. Bitte melden Sie Ihr Kind bis Freitag im Sekretariat an. Ihre Schulleitung',
    qs: [RF('Am 12. Juni gibt es keinen Unterricht.', 0, 'ist unsere Schule wegen einer Lehrerfortbildung geschlossen', 'Okul kapalı → ders yok. „Lehrerfortbildung“ = öğretmen eğitimi.'),
      Q('Was müssen Eltern tun, wenn ihr Kind betreut werden soll?', ['das Kind bis Freitag anmelden', 'um 8 Uhr in die Turnhalle kommen', 'die Lehrer anrufen'], 0, 'Bitte melden Sie Ihr Kind bis Freitag im Sekretariat an', '„anmelden“ = kaydettirmek.')] },
  { x: 'Neue Öffnungszeiten im Bürgerbüro: Ab 1. April ist das Bürgerbüro montags bis freitags von 8 bis 14 Uhr geöffnet, donnerstags zusätzlich bis 18 Uhr. Termine buchen Sie bitte online. Ohne Termin können wir Sie leider nur in Notfällen bedienen.',
    qs: [RF('Am Donnerstag kann man auch am Nachmittag ins Bürgerbüro gehen.', 0, 'donnerstags zusätzlich bis 18 Uhr', 'Perşembe 18\'e kadar açık.'),
      Q('Was braucht man normalerweise für einen Besuch?', ['einen Notfall', 'einen Termin', 'einen Ausweis'], 1, 'Ohne Termin können wir Sie leider nur in Notfällen bedienen', 'Randevusuz sadece acil durumlarda → normalde randevu gerekli.')] },
  { x: 'Immer mehr Menschen fahren mit dem Fahrrad zur Arbeit. In unserer Stadt hat sich die Zahl der Radfahrer in den letzten fünf Jahren verdoppelt. Die Stadt will deshalb bis 2028 zwanzig Kilometer neue Radwege bauen. Nicht alle Autofahrer sind zufrieden: Für die Radwege fallen viele Parkplätze weg.',
    qs: [RF('Heute fahren weniger Menschen mit dem Rad als vor fünf Jahren.', 1, 'hat sich die Zahl der Radfahrer in den letzten fünf Jahren verdoppelt', '„verdoppelt“ = iki katına çıktı.'),
      Q('Warum sind manche Autofahrer unzufrieden?', ['Es gibt mehr Staus.', 'Es gibt weniger Parkplätze.', 'Die Radwege sind zu teuer.'], 1, 'Für die Radwege fallen viele Parkplätze weg', '„wegfallen“ = ortadan kalkmak.')] }] },
INFO(`Stadtauto Lindental: So funktioniert Carsharing

Wer kann mitmachen?
Sie müssen mindestens 21 Jahre alt sein und seit einem Jahr einen Führerschein haben. Die Anmeldung kostet einmal 20 Euro. Danach zahlen Sie nur, wenn Sie fahren.
Auto buchen
Sie buchen das Auto mit unserer App oder am Telefon. Mit der App öffnen Sie auch die Tür. Bitte prüfen Sie das Auto vor der Fahrt. Wenn Sie einen Schaden sehen, machen Sie ein Foto und schicken Sie es uns.
Unterwegs
Benzin ist im Preis enthalten. Im Auto liegt eine Karte, mit der Sie an der Tankstelle bezahlen. Rauchen ist verboten. Hunde dürfen nur in einer Transportbox mitfahren.
Rückgabe
Bringen Sie das Auto pünktlich an denselben Platz zurück. Der Tank muss mindestens zu einem Viertel voll sein. Wenn Sie später kommen, rufen Sie uns bitte vorher an.`, [
  RF('Man bezahlt jeden Monat 20 Euro.', 1, 'Die Anmeldung kostet einmal 20 Euro', '„einmal“ = bir kez. Sonra yalnız kullandıkça ödeniyor.'),
  RF('Für das Benzin muss man nicht extra bezahlen.', 0, 'Benzin ist im Preis enthalten', '„enthalten“ = dâhil.'),
  RF('Man kann das Auto auf jedem Parkplatz in der Stadt abstellen.', 1, 'an denselben Platz zurück', '„derselbe Platz“ = aynı yer: aldığın yere geri getiriyorsun.')]),
{ n: 5, ad: 'Brief', tr: 'Mektupta boşluk', typ: 'gap', items: [
  { x: 'Sehr geehrte Frau Schneider,\nvielen Dank für Ihre Einladung [1] Elternabend am Montag. Leider kann ich nicht kommen, [2] ich bis 19 Uhr arbeiten muss. Mein Mann ist an diesem Abend [3] nicht da, er ist auf Geschäftsreise. Können Sie mir bitte sagen, [4] das nächste Treffen stattfindet? Ich interessiere mich sehr [5] das Thema Schulwechsel. Vielleicht können Sie mir die Informationen auch per E-Mail [6]?\nMit freundlichen Grüßen\nAyşe Demir',
    qs: [Q(null, ['zum', 'zur', 'im'], 0, null, 'der Elternabend → zu + dem = zum.'), Q(null, ['deshalb', 'weil', 'trotzdem'], 1, null, 'Fiil sonda („arbeiten muss“) → yan cümle: weil.'),
      Q(null, ['auch', 'noch', 'schon'], 0, null, '„auch nicht da“ = o da yok.'), Q(null, ['wenn', 'wann', 'als'], 1, null, 'Dolaylı soru, zaman: wann. „wenn“ = -diğinde / eğer.'),
      Q(null, ['für', 'an', 'auf'], 0, null, 'sich interessieren für + Akkusativ.'), Q(null, ['schicken', 'schickt', 'geschickt'], 0, null, 'können + mastar cümle sonunda: schicken.')] }] }] },

/* ---------------- LESEN · SET 2 ---------------- */
{ ad: 'Set 2', teile: [
{ n: 1, ad: 'Wegweiser', tr: 'Yön tabelası', typ: 'board',
  board: { t: 'BÜRGERZENTRUM · WEGWEISER', r: [['3. Stock', 'Standesamt (Heirat, Geburt) · Jugendamt'], ['2. Stock', 'Ausländerbehörde · Sozialamt'], ['1. Stock', 'Bürgerbüro (Ausweis, Anmeldung) · Kfz-Zulassung'], ['EG', 'Information · Kasse · Café']] },
  items: [
  { qs: [Q('Sie sind umgezogen und müssen Ihre neue Adresse anmelden.', ['1. Stock', '2. Stock', 'anderer Stock'], 0, null, 'Adres kaydı („Anmeldung“) → Bürgerbüro, 1. Stock.')] },
  { qs: [Q('Sie möchten heiraten und brauchen Informationen.', ['3. Stock', 'EG', 'anderer Stock'], 0, null, '„heiraten“ = evlenmek → Standesamt (nikâh dairesi).')] },
  { qs: [Q('Sie haben ein Auto gekauft und brauchen ein Kennzeichen.', ['2. Stock', '1. Stock', 'anderer Stock'], 1, null, '„Kennzeichen“ = plaka → Kfz-Zulassung (araç tescil), 1. Stock.')] },
  { qs: [Q('Ihre Aufenthaltserlaubnis läuft bald ab.', ['1. Stock', '2. Stock', 'anderer Stock'], 1, null, '„Aufenthaltserlaubnis“ = oturma izni → Ausländerbehörde (yabancılar dairesi).')] },
  { qs: [Q('Sie möchten einen Bibliotheksausweis beantragen.', ['EG', '1. Stock', 'anderer Stock'], 2, null, 'Tabelada kütüphane yok → „anderer Stock“. Tuzak: „Ausweis“ kelimesi 1. Stock\'ta geçiyor ama kimlik kartı için.')] }] },
ANZ(['3-Zimmer-Wohnung mit großem Balkon, 78 Quadratmeter, Spielplatz im Hof, 890 Euro warm.', 'Apartment mit einem Zimmer und allen Möbeln, ideal für Studenten, 450 Euro warm.', 'Fahrradwerkstatt Kette: Reparatur aller Marken, Montag bis Samstag 9–18 Uhr.', 'Wir kaufen gebrauchte Fahrräder! Faire Preise, sofort Bargeld. Radhaus Nord.', 'Rückenfit: leichte Gymnastik für einen gesunden Rücken, mittwochs 18 Uhr. Die Krankenkasse zahlt mit.', 'Fußballverein Grün-Weiß sucht Spieler für die erste Mannschaft. Training dreimal pro Woche.', 'Bäckerei Sonnenschein sucht Verkäufer/in für Samstag und Sonntag, 7–12 Uhr.', 'Ferienprogramm im Jugendzentrum: Ausflüge, Basteln und Sport für Kinder von 6 bis 12 Jahren, 1. bis 12. August.'], [
  SIT('Nora beginnt ihr Studium und hat noch keine Möbel.', 1, 'Eşyalı tek oda, öğrenciler için.'),
  SIT('Herr Adam fährt nicht mehr Rad und braucht sein Fahrrad nicht mehr.', 3, '„Wir kaufen“ = biz satın alıyoruz, yani bisikletini onlara satabilir. Öbürü yalnız tamir ediyor.'),
  SIT('Lina sucht eine Arbeit für den Samstagabend.', 8, 'Fırın hafta sonu eleman arıyor, ama yalnız sabah 7–12 arası. Bu yüzden uygun ilan yok.'),
  SIT('Frau Wolf sitzt viel am Schreibtisch. Am Abend tut ihr der Rücken weh.', 4, 'Sırt için hafif jimnastik, akşam 18’de.'),
  SIT('Herr und Frau Dogan müssen im August arbeiten. Ihre Kinder sind sieben und neun.', 7, '„Ferienprogramm“ = tatil programı, 6–12 yaş için.')]),
{ n: 3, ad: 'Kurze Texte', tr: 'Kısa metinler', items: [
  { x: 'Liebe Mieterinnen und Mieter, am Dienstag, dem 8. Oktober, wird von 9 bis 15 Uhr das Wasser im ganzen Haus abgestellt, weil neue Leitungen eingebaut werden. Bitte füllen Sie vorher Wasser in Flaschen ab. Die Waschküche im Keller bleibt den ganzen Tag geschlossen. Ihre Hausverwaltung',
    qs: [RF('Am 8. Oktober gibt es den ganzen Tag kein Wasser.', 1, 'von 9 bis 15 Uhr', 'Su sadece 9–15 arası kesik. Bütün gün kapalı olan çamaşırhane.'),
      Q('Was sollen die Mieter tun?', ['vorher Wasser in Flaschen füllen', 'die Waschküche putzen', 'die Hausverwaltung anrufen'], 0, 'Bitte füllen Sie vorher Wasser in Flaschen ab', '„abfüllen“ = şişelere doldurmak.')] },
  { x: 'Hallo zusammen, unsere Weihnachtsfeier findet dieses Jahr am Freitag, dem 13. Dezember, im Restaurant „Zur Linde“ statt. Wir treffen uns um 18 Uhr. Die Firma bezahlt das Essen, Getränke bezahlt jeder selbst. Bitte sagt mir bis zum 1. Dezember, ob ihr kommt. Viele Grüße, Monika',
    qs: [RF('Das Essen ist für die Mitarbeiter kostenlos.', 0, 'Die Firma bezahlt das Essen', 'Yemeği şirket ödüyor; içecekleri herkes kendisi.'),
      Q('Bis wann soll man Monika antworten?', ['bis zum 1. Dezember', 'bis zum 13. Dezember', 'bis Freitag'], 0, 'bis zum 1. Dezember', '13 Aralık partinin tarihi; cevap 1 Aralık\'a kadar.')] },
  { x: 'Die Stadtbibliothek hat ab Januar einen neuen Service: Jeden Samstag von 10 bis 12 Uhr helfen Ehrenamtliche älteren Menschen bei Fragen rund um Smartphone und Computer. Die Beratung ist kostenlos, eine Anmeldung ist nicht nötig. Bringen Sie einfach Ihr eigenes Gerät mit.',
    qs: [RF('Man muss sich für die Beratung anmelden.', 1, 'eine Anmeldung ist nicht nötig', '„nicht nötig“ = gerekli değil.'),
      Q('Für wen ist das Angebot?', ['für Kinder', 'für ältere Menschen', 'für Studenten'], 1, 'älteren Menschen', '„ältere Menschen“ = yaşlılar. „Ehrenamtliche“ = gönüllüler.')] }] },
INFO(`Sperrmüll: So werden Sie große Dinge los

Was ist Sperrmüll?
Sperrmüll sind Möbel, Matratzen und Teppiche, die nicht in die Mülltonne passen. Elektrogeräte, Farben und Autoreifen gehören nicht dazu. Diese bringen Sie bitte zum Recyclinghof.
Termin
Sie können zweimal im Jahr kostenlos Sperrmüll abholen lassen. Jeder weitere Termin kostet 35 Euro. Melden Sie sich im Internet oder mit der Karte aus dem Müllkalender an. Nach etwa drei Wochen bekommen Sie einen Termin.
Am Tag der Abholung
Stellen Sie die Sachen bis 6 Uhr morgens an die Straße, aber nicht früher als am Abend vorher. Der Gehweg muss für Fußgänger frei bleiben. Unsere Mitarbeiter gehen nicht in Wohnungen oder Keller.
Tipp
Ist Ihr altes Sofa noch gut? Dann verschenken Sie es doch! Auf unserer Internetseite gibt es dafür einen kostenlosen Tauschmarkt.`, [
  RF('Einen alten Kühlschrank kann man zum Sperrmüll stellen.', 1, 'Elektrogeräte, Farben und Autoreifen gehören nicht dazu', 'Buzdolabı elektrikli alet („Elektrogerät“): geri dönüşüm merkezine („Recyclinghof“) götürülür.'),
  RF('Beim dritten Termin im Jahr muss man bezahlen.', 0, 'Jeder weitere Termin kostet 35 Euro', 'İki kez ücretsiz, sonraki her randevu 35 Euro.'),
  RF('Die Mitarbeiter holen die Sachen aus der Wohnung.', 1, 'Unsere Mitarbeiter gehen nicht in Wohnungen oder Keller', 'Eşyaları senin sokağa koyman gerekiyor.')]),
{ n: 5, ad: 'Brief', tr: 'Mektupta boşluk', typ: 'gap', items: [
  { x: 'Sehr geehrter Herr Brandt,\nich wohne seit drei Jahren [1] Ihrem Haus in der Gartenstraße 12. Leider gibt es seit zwei Wochen ein Problem: Das Fenster im Bad lässt sich nicht mehr richtig [2]. Ich habe den Hausmeister schon angerufen, [3] er hatte noch keine Zeit. Jetzt ist es nachts sehr kalt, und ich mache mir Sorgen [4] Schimmel. Könnten Sie bitte jemanden schicken, [5] das Fenster repariert? Ich bin jeden Tag ab 16 Uhr zu Hause.\nIch danke Ihnen [6] Voraus.\nMit freundlichen Grüßen\nElif Doğan',
    qs: [Q(null, ['im', 'in', 'an'], 1, null, '„in Ihrem Haus“: „Ihrem“ artikelin yerinde; „im“ (= in dem) olmaz.'), Q(null, ['schließen', 'schließt', 'geschlossen'], 0, null, 'sich lassen + mastar: „lässt sich nicht schließen“ = kapanmıyor.'),
      Q(null, ['denn', 'aber', 'oder'], 1, null, 'Zıtlık: aradım ama zamanı olmadı.'), Q(null, ['über', 'wegen', 'um'], 2, null, 'sich Sorgen machen um + Akkusativ.'),
      Q(null, ['der', 'den', 'dem'], 0, null, 'İlgi cümlesi: „jemand, der …“ (özne, yalın hâl).'), Q(null, ['im', 'vor', 'für'], 0, null, 'Kalıp: „im Voraus“ = şimdiden.')] }] }] }
];

/* ---------------- SPRECHEN · RÜCKFRAGEN (1B / 2B) ---------------- */
// [Almanca soru, Türkçesi, örnek cevap]
window.DTZ_RUECK = [
{ id: 'herkunft', t: '1B', ad: 'Name und Herkunft', tr: 'Ad ve memleket', qs: [
  ['Wie schreibt man Ihren Familiennamen? Können Sie ihn bitte buchstabieren?', 'Soyadınız nasıl yazılıyor? Harf harf söyler misiniz?', 'Mein Familienname ist Yılmaz. Ich buchstabiere: Y – I – L – M – A – Z.'],
  ['Woher kommen Sie genau?', 'Tam olarak nerelisiniz?', 'Ich komme aus der Türkei, aus einer kleinen Stadt in der Nähe von Ankara.'],
  ['Seit wann sind Sie in Deutschland?', 'Ne zamandan beri Almanya\'dasınız?', 'Ich bin seit zwei Jahren in Deutschland. Ich bin im Frühling gekommen.'],
  ['Welche Sprachen sprechen Sie?', 'Hangi dilleri konuşuyorsunuz?', 'Meine Muttersprache ist Türkisch. Ich spreche auch ein bisschen Englisch und jetzt natürlich Deutsch.'],
  ['Was vermissen Sie aus Ihrem Heimatland?', 'Memleketinizden neyi özlüyorsunuz?', 'Ich vermisse meine Familie und das Essen. Besonders das Frühstück bei meiner Mutter fehlt mir.']] },
{ id: 'wohnen', t: '1B', ad: 'Wohnen', tr: 'Ev ve semt', qs: [
  ['Wo wohnen Sie?', 'Nerede oturuyorsunuz?', 'Ich wohne in Hannover, im Stadtteil Linden. Dort wohne ich seit einem Jahr.'],
  ['Wie ist Ihre Wohnung?', 'Eviniz nasıl?', 'Meine Wohnung hat drei Zimmer und einen kleinen Balkon. Sie ist hell, aber die Küche ist ein bisschen klein.'],
  ['Wohnen Sie allein?', 'Yalnız mı oturuyorsunuz?', 'Nein, ich wohne mit meinem Mann und unseren zwei Kindern zusammen.'],
  ['Wie kommen Sie zum Deutschkurs?', 'Kursa nasıl geliyorsunuz?', 'Ich fahre meistens mit dem Bus. Das dauert ungefähr zwanzig Minuten.'],
  ['Was gefällt Ihnen an Ihrem Stadtteil?', 'Semtinizin nesini seviyorsunuz?', 'Es gibt viele Geschäfte und einen schönen Park. Außerdem sind die Nachbarn sehr freundlich.']] },
{ id: 'familie', t: '1B', ad: 'Familie', tr: 'Aile', qs: [
  ['Haben Sie Familie?', 'Aileniz var mı?', 'Ja, ich bin verheiratet und habe eine Tochter. Sie ist sieben Jahre alt.'],
  ['Was machen Ihre Kinder?', 'Çocuklarınız ne yapıyor?', 'Meine Tochter geht in die zweite Klasse. Mein Sohn ist drei und geht in den Kindergarten.'],
  ['Wohnt Ihre Familie auch in Deutschland?', 'Aileniz de Almanya\'da mı yaşıyor?', 'Meine Eltern wohnen noch in der Türkei. Mein Bruder lebt aber auch hier, in Köln.'],
  ['Wie oft sehen Sie Ihre Eltern?', 'Anne babanızı ne sıklıkla görüyorsunuz?', 'Ich besuche sie einmal im Jahr, meistens im Sommer. Wir telefonieren aber fast jeden Tag.'],
  ['Was machen Sie am Wochenende mit Ihrer Familie?', 'Hafta sonu ailenizle ne yapıyorsunuz?', 'Am Wochenende gehen wir oft in den Park oder wir besuchen Freunde. Manchmal kochen wir zusammen.']] },
{ id: 'arbeit', t: '1B', ad: 'Arbeit und Beruf', tr: 'İş ve meslek', qs: [
  ['Was sind Sie von Beruf?', 'Mesleğiniz ne?', 'Ich bin Schneiderin. In der Türkei habe ich zehn Jahre in einer Textilfirma gearbeitet.'],
  ['Arbeiten Sie zurzeit?', 'Şu anda çalışıyor musunuz?', 'Ja, ich arbeite in Teilzeit in einem Supermarkt, an drei Tagen pro Woche.'],
  ['Was machen Sie bei Ihrer Arbeit?', 'İşinizde ne yapıyorsunuz?', 'Ich räume die Regale ein, und manchmal sitze ich an der Kasse.'],
  ['Was möchten Sie in Zukunft beruflich machen?', 'Gelecekte hangi işi yapmak istiyorsunuz?', 'Ich möchte eine Ausbildung als Erzieherin machen, weil ich gern mit Kindern arbeite.'],
  ['Was ist für Sie bei der Arbeit wichtig?', 'İşte sizin için ne önemli?', 'Für mich sind nette Kollegen wichtig. Und die Arbeitszeiten sollen zu meiner Familie passen.']] },
{ id: 'deutsch', t: '1B', ad: 'Deutsch lernen', tr: 'Almanca öğrenmek', qs: [
  ['Warum lernen Sie Deutsch?', 'Neden Almanca öğreniyorsunuz?', 'Ich lerne Deutsch, weil ich hier arbeiten möchte. Außerdem möchte ich mit den Lehrern meiner Kinder sprechen.'],
  ['Wie lange lernen Sie schon Deutsch?', 'Ne zamandır Almanca öğreniyorsunuz?', 'Ich lerne seit einem Jahr Deutsch. Vorher habe ich nur ein paar Wörter gekannt.'],
  ['Was ist für Sie am schwierigsten?', 'Sizin için en zor olan ne?', 'Am schwierigsten sind die Artikel. Auch das Hören ist manchmal schwer, weil die Leute schnell sprechen.'],
  ['Wie lernen Sie zu Hause?', 'Evde nasıl çalışıyorsunuz?', 'Ich lerne jeden Abend mit einer App. Und ich sehe deutsche Serien mit Untertiteln.'],
  ['Wo sprechen Sie Deutsch außerhalb des Kurses?', 'Kurs dışında nerede Almanca konuşuyorsunuz?', 'Ich spreche Deutsch beim Einkaufen, beim Arzt und mit meiner Nachbarin.']] },
{ id: 'einkaufen', t: '2B', ad: 'Einkaufen', tr: 'Alışveriş', qs: [
  ['Wo kaufen Sie normalerweise ein?', 'Genelde nereden alışveriş yapıyorsunuz?', 'Ich kaufe meistens im Supermarkt ein. Obst und Gemüse kaufe ich lieber auf dem Wochenmarkt.'],
  ['Wo kaufen Sie in Ihrem Heimatland ein? Ist das anders als in Deutschland?', 'Memleketinizde nereden alışveriş yapıyorsunuz? Almanya\'dan farklı mı?', 'Bei uns kauft man Obst und Gemüse meistens auf dem Markt. In Deutschland gehe ich lieber in den Supermarkt, weil er näher ist.'],
  ['Kaufen Sie auch im Internet ein?', 'İnternetten de alışveriş yapıyor musunuz?', 'Ja, manchmal. Kleidung und Schuhe bestelle ich oft online, weil das bequem ist.'],
  ['Was war Ihr letzter großer Einkauf?', 'Son büyük alışverişiniz neydi?', 'Letzten Monat haben wir eine neue Waschmaschine gekauft. Die alte war kaputt.'],
  ['Gehen Sie gern einkaufen?', 'Alışveriş yapmayı sever misiniz?', 'Nicht so gern. Am Samstag sind die Geschäfte sehr voll, deshalb gehe ich lieber unter der Woche.']] },
{ id: 'freizeit', t: '2B', ad: 'Freizeit', tr: 'Boş zaman', qs: [
  ['Was machen Sie in Ihrer Freizeit?', 'Boş zamanınızda ne yapıyorsunuz?', 'In meiner Freizeit lese ich gern, und ich gehe zweimal pro Woche schwimmen.'],
  ['Was haben Sie letztes Wochenende gemacht?', 'Geçen hafta sonu ne yaptınız?', 'Letztes Wochenende haben wir einen Ausflug an einen See gemacht. Das Wetter war sehr schön.'],
  ['Was macht man in Ihrem Heimatland in der Freizeit?', 'Memleketinizde boş zamanda ne yapılır?', 'Bei uns trifft man sich oft mit der Familie und den Nachbarn. Man trinkt zusammen Tee und redet viel.'],
  ['Haben Sie ein Hobby?', 'Bir hobiniz var mı?', 'Ja, ich koche sehr gern. Am liebsten probiere ich neue Rezepte aus.'],
  ['Treiben Sie Sport?', 'Spor yapıyor musunuz?', 'Ich spiele jeden Sonntag mit Freunden Fußball. Das macht mir viel Spaß.']] },
{ id: 'gesundheit', t: '2B', ad: 'Gesundheit', tr: 'Sağlık', qs: [
  ['Was machen Sie, wenn Sie krank sind?', 'Hasta olunca ne yapıyorsunuz?', 'Ich rufe beim Arzt an und mache einen Termin. Bei einer Erkältung bleibe ich zu Hause und trinke viel Tee.'],
  ['Wie war Ihr letzter Arztbesuch?', 'Son doktor ziyaretiniz nasıldı?', 'Ich war im Herbst beim Hausarzt, weil ich Rückenschmerzen hatte. Ich musste lange warten, aber der Arzt war sehr nett.'],
  ['Was tun Sie für Ihre Gesundheit?', 'Sağlığınız için ne yapıyorsunuz?', 'Ich gehe jeden Tag spazieren und esse viel Gemüse. Außerdem rauche ich nicht.'],
  ['Ist ein Arztbesuch in Ihrem Heimatland anders?', 'Memleketinizde doktora gitmek farklı mı?', 'In der Türkei geht man oft direkt ins Krankenhaus. In Deutschland geht man zuerst zum Hausarzt.'],
  ['Wann haben Sie zuletzt Sport gemacht?', 'En son ne zaman spor yaptınız?', 'Gestern bin ich eine halbe Stunde Fahrrad gefahren. Danach habe ich mich sehr gut gefühlt.']] },
{ id: 'verkehr', t: '2B', ad: 'Verkehr und Reisen', tr: 'Ulaşım ve seyahat', qs: [
  ['Wie kommen Sie zur Arbeit oder zum Kurs?', 'İşe ya da kursa nasıl gidiyorsunuz?', 'Ich fahre mit dem Fahrrad, wenn das Wetter gut ist. Im Winter nehme ich die Straßenbahn.'],
  ['Haben Sie ein Auto?', 'Arabanız var mı?', 'Nein, ich habe kein Auto. Hier in der Stadt brauche ich keins, die Busse fahren oft.'],
  ['Wohin sind Sie zuletzt gereist?', 'En son nereye seyahat ettiniz?', 'Im Sommer bin ich mit meiner Familie nach Hamburg gefahren. Wir haben den Hafen besichtigt.'],
  ['Wie ist der Verkehr in Ihrem Heimatland?', 'Memleketinizde trafik nasıl?', 'In Istanbul gibt es sehr viel Verkehr und oft Stau. Hier ist es ruhiger, und die Leute fahren vorsichtiger.'],
  ['Fahren Sie lieber mit dem Zug oder mit dem Auto?', 'Trenle mi arabayla mı gitmeyi tercih edersiniz?', 'Ich fahre lieber mit dem Zug, weil ich unterwegs lesen kann. Aber manchmal hat der Zug Verspätung.']] },
{ id: 'feste', t: '2B', ad: 'Feste und Feiern', tr: 'Bayramlar ve kutlamalar', qs: [
  ['Welches Fest ist in Ihrem Heimatland besonders wichtig?', 'Memleketinizde hangi bayram özellikle önemli?', 'Bei uns ist das Zuckerfest sehr wichtig. Wir besuchen die Familie, und die Kinder bekommen Süßigkeiten.'],
  ['Wie haben Sie Ihren letzten Geburtstag gefeiert?', 'Son doğum gününüzü nasıl kutladınız?', 'Ich habe meinen Geburtstag zu Hause gefeiert. Meine Freunde sind gekommen, und wir haben zusammen gegessen.'],
  ['Feiern Sie auch deutsche Feste?', 'Alman bayramlarını da kutluyor musunuz?', 'Ja, an Silvester sehen wir uns das Feuerwerk an. Und meine Kinder freuen sich auf Ostern, weil sie dann Eier suchen.'],
  ['Was isst man bei Ihnen an Festtagen?', 'Sizde bayramlarda ne yenir?', 'Man isst viel Fleisch, Reis und süße Sachen wie Baklava. Meine Mutter kocht dann den ganzen Tag.'],
  ['Was ist für Sie bei einem Fest am wichtigsten?', 'Bir kutlamada sizin için en önemli şey ne?', 'Am wichtigsten ist für mich, dass die ganze Familie zusammen ist. Das Essen ist nicht so wichtig.']] }
];

/* ---------------- GOETHE B1 · SCHREIBEN 2 (görüş yazısı) ---------------- */
window.G_MEIN = [
{ id: 'handy', thema: 'Handys in der Schule', tr: 'Okulda cep telefonu', q: 'Handys sollten in der Schule verboten sein. Die Kinder spielen nur und lernen nichts.', who: 'Markus',
  fikir: ['+ Öğrenme uygulamaları, sözlük', '+ Acil durumda ulaşılabilirlik', '– Derste dikkat dağıtır'],
  s: 'Ich bin nicht ganz der Meinung von Markus. Einerseits stimmt es, dass viele Kinder in der Pause nur spielen. Andererseits kann man mit dem Handy auch lernen, zum Beispiel mit Wörterbuch-Apps oder Lernvideos. Außerdem können Eltern ihre Kinder im Notfall erreichen. Meiner Meinung nach sollte die Schule klare Regeln machen: Im Unterricht bleibt das Handy in der Tasche, aber für Projekte darf man es benutzen. Ein komplettes Verbot finde ich übertrieben.' },
{ id: 'homeoffice', thema: 'Arbeiten im Homeoffice', tr: 'Evden çalışmak', q: 'Im Homeoffice arbeitet doch niemand richtig. Man sollte jeden Tag ins Büro gehen.', who: 'Sabine',
  fikir: ['+ Yol süresi kazanılır', '+ Ev daha sessiz olabilir', '– İş arkadaşlarıyla az görüşme'],
  s: 'Ich sehe das anders als Sabine. Ich arbeite selbst zwei Tage pro Woche zu Hause und bin dort oft konzentrierter als im Büro, weil es ruhiger ist. Außerdem spare ich jeden Tag eine Stunde Fahrzeit. Natürlich hat Homeoffice auch Nachteile: Man sieht die Kollegen seltener, und manche Menschen fühlen sich allein. Deshalb finde ich eine Mischung am besten, zum Beispiel drei Tage im Büro und zwei Tage zu Hause.' },
{ id: 'essen', thema: 'Gesundes Essen für Kinder', tr: 'Çocuklar için sağlıklı beslenme', q: 'Kinder essen heute zu viel Fast Food. Die Eltern haben einfach keine Zeit mehr zum Kochen.', who: 'Thomas',
  fikir: ['+ Basit yemekler de sağlıklı olabilir', '+ Okullar sağlıklı öğle yemeği verebilir', '– Çalışan ebeveynlerin zamanı az'],
  s: 'Ich stimme Thomas teilweise zu. Viele Eltern arbeiten viel und haben abends wenig Zeit. Trotzdem glaube ich, dass gesundes Essen nicht kompliziert sein muss. Eine Suppe oder ein Salat sind schnell fertig. In meiner Familie kochen wir zum Beispiel am Wochenende für mehrere Tage vor. Außerdem sollten Schulen ein gesundes Mittagessen anbieten. Fast Food ab und zu ist kein Problem, aber es sollte nicht jeden Tag auf dem Tisch stehen.' },
{ id: 'hund', thema: 'Große Hunde in der Stadt', tr: 'Şehirde büyük köpekler', q: 'Große Hunde gehören nicht in eine kleine Stadtwohnung. Das ist nicht gut für die Tiere.', who: 'Julia',
  fikir: ['+ Büyük köpek hareket ister', '– Önemli olan sahibin ayırdığı zaman', '– Parklar ve yürüyüşler yardımcı olur'],
  s: 'Ich finde, Julia hat zum Teil recht. Ein großer Hund braucht viel Bewegung und Platz. Wenn er den ganzen Tag allein in einer kleinen Wohnung ist, ist das nicht gut für ihn. Aber es kommt auf den Besitzer an. Mein Nachbar wohnt zum Beispiel auch in einer Stadtwohnung, geht aber dreimal am Tag mit seinem Hund in den Park. Dem Hund geht es sehr gut. Wichtiger als die Größe der Wohnung ist also, wie viel Zeit man für das Tier hat.' },
{ id: 'ehrenamt', thema: 'Ehrenamtliche Arbeit', tr: 'Gönüllü çalışma', q: 'Jeder sollte ein paar Stunden pro Woche ehrenamtlich arbeiten, zum Beispiel im Altenheim.', who: 'Klaus',
  fikir: ['+ Başkalarına yardım, kendin de öğrenirsin', '– Herkesin zamanı yok', '– Zorunlu olmamalı'],
  s: 'Ich finde die Idee von Klaus grundsätzlich gut. Ehrenamtliche Arbeit hilft anderen Menschen, und man lernt selbst sehr viel. Ich habe zum Beispiel ein Jahr lang Kindern bei den Hausaufgaben geholfen, und das hat mir viel Freude gemacht. Aber man kann das nicht von jedem verlangen. Viele Menschen arbeiten Vollzeit und haben Kinder, sie haben einfach keine Zeit. Deshalb sollte Ehrenamt freiwillig bleiben, aber die Städte könnten mehr dafür werben.' },
{ id: 'online', thema: 'Sprachkurse online', tr: 'İnternetten dil kursu', q: 'Sprachkurse im Internet sind genauso gut wie Kurse im Klassenzimmer.', who: 'Aylin',
  fikir: ['+ Evden katılım, yol yok', '– Konuşma pratiği az', '– Öğretmen hataları zor duyar'],
  s: 'Ich bin nicht ganz derselben Meinung wie Aylin. Online-Kurse sind praktisch, weil man von zu Hause lernen kann und keine Fahrtzeit hat. Das ist besonders gut für Eltern mit kleinen Kindern. Aber beim Sprachenlernen ist das Sprechen sehr wichtig. Im Klassenzimmer kann man leichter mit anderen sprechen, und die Lehrerin hört die Fehler besser. Außerdem lernt man neue Leute kennen. Für mich ist ein Kurs vor Ort deshalb besser, online lerne ich lieber zusätzlich.' },
{ id: 'autofrei', thema: 'Autofreie Innenstadt', tr: 'Arabasız şehir merkezi', q: 'Autos sollten in der Innenstadt verboten werden. Dann ist die Luft besser, und es ist ruhiger.', who: 'Lena',
  fikir: ['+ Temiz hava, az gürültü', '– Yaşlılar ve ustalar arabaya muhtaç', '+ Önce otobüs ve tren iyileşmeli'],
  s: 'Ich verstehe Lena gut. In vielen Innenstädten gibt es zu viel Verkehr und Lärm, und ohne Autos wäre die Luft sauberer. Man könnte dort mehr Bäume pflanzen und Cafés eröffnen. Andererseits gibt es Menschen, die das Auto brauchen, zum Beispiel ältere Menschen oder Handwerker. Deshalb finde ich, dass man zuerst Busse und Bahnen verbessern muss. Wenn die öffentlichen Verkehrsmittel gut und günstig sind, lassen viele das Auto freiwillig stehen.' },
{ id: 'taschengeld', thema: 'Taschengeld für Kinder', tr: 'Çocuklara harçlık', q: 'Kinder sollten ihr Taschengeld nicht geschenkt bekommen. Sie sollten dafür im Haushalt helfen.', who: 'Peter',
  fikir: ['+ Ev işine yardım aileden olmanın parçası', '– Harçlık para yönetmeyi öğretir', '– Yardım ve parayı ayırmalı'],
  s: 'Ich sehe das ein bisschen anders als Peter. Ich finde, Kinder sollten im Haushalt helfen, weil sie Teil der Familie sind, zum Beispiel beim Tischdecken oder Aufräumen. Aber das sollte nichts mit Geld zu tun haben. Das Taschengeld ist dafür da, dass Kinder lernen, mit Geld umzugehen. Mein Sohn bekommt jede Woche fünf Euro und entscheidet selbst, was er kauft. So lernt er zu sparen. Hilfe im Haushalt und Taschengeld sollte man also trennen.' }
];

/* ---------------- GOETHE B1 · SPRECHEN 2 (sunum, 5 slayt) ---------------- */
window.G_PRAES_H = ['Konuyu tanıt ve sunumun planını söyle', 'Kendi deneyimin', 'Ülkendeki durum', 'Artılar, eksiler ve görüşün', 'Bitiriş ve teşekkür'];
window.G_PRAES = [
{ id: 'handy', thema: 'Kinder und Handys', tr: 'Çocuklar ve cep telefonu', s: [
  'Ich möchte heute über das Thema „Kinder und Handys“ sprechen. Zuerst erzähle ich von meinen Erfahrungen, dann von der Situation in meinem Heimatland, und am Ende sage ich meine Meinung.',
  'Mein Sohn hat sein erstes Handy mit zwölf Jahren bekommen. Am Anfang hat er sehr viel gespielt, deshalb haben wir Regeln gemacht.',
  'In der Türkei haben viele Kinder schon mit zehn Jahren ein Handy. Die Eltern wollen ihre Kinder immer erreichen können.',
  'Ein Vorteil ist, dass Kinder im Notfall anrufen können. Ein Nachteil ist, dass sie oft zu lange vor dem Bildschirm sitzen. Ich finde, ein Handy ist ab zwölf Jahren in Ordnung, aber nur mit klaren Regeln.',
  'Das war meine Präsentation. Vielen Dank fürs Zuhören! Haben Sie noch Fragen?'] },
{ id: 'land', thema: 'Leben auf dem Land oder in der Stadt', tr: 'Köyde mi şehirde mi yaşamak', s: [
  'Mein Thema ist „Leben auf dem Land oder in der Stadt“. Ich spreche zuerst über meine Erfahrungen, dann über mein Heimatland und zum Schluss über Vor- und Nachteile.',
  'Ich bin in einem kleinen Dorf aufgewachsen. Heute wohne ich in einer Großstadt, weil ich hier Arbeit gefunden habe.',
  'In meinem Heimatland ziehen viele junge Leute in die Städte. In den Dörfern wohnen vor allem ältere Menschen.',
  'In der Stadt gibt es mehr Arbeitsplätze und Freizeitangebote. Auf dem Land ist es ruhiger, und die Mieten sind billiger. Für Familien mit kleinen Kindern finde ich das Land besser.',
  'Damit bin ich am Ende meiner Präsentation. Danke für Ihre Aufmerksamkeit!'] },
{ id: 'sport', thema: 'Sport im Alltag', tr: 'Günlük hayatta spor', s: [
  'Ich präsentiere heute das Thema „Sport im Alltag“. Zuerst spreche ich über meine Erfahrungen, danach über die Situation in meinem Land und am Ende über Vor- und Nachteile.',
  'Früher habe ich kaum Sport gemacht. Seit einem Jahr fahre ich jeden Tag mit dem Fahrrad zur Arbeit und fühle mich viel fitter.',
  'In meinem Heimatland machen viele Menschen am Wochenende Sport, zum Beispiel Fußball oder Spaziergänge am Meer. Fitnessstudios werden immer beliebter.',
  'Sport ist gut für die Gesundheit und hilft gegen Stress. Aber viele Menschen haben wenig Zeit, und manche Sportarten sind teuer. Ich finde, schon zwanzig Minuten Bewegung pro Tag helfen sehr.',
  'Das war meine Präsentation. Vielen Dank! Gibt es noch Fragen?'] },
{ id: 'online', thema: 'Einkaufen im Internet', tr: 'İnternetten alışveriş', s: [
  'Mein Thema heute ist „Einkaufen im Internet“. Ich erzähle von meinen Erfahrungen, vergleiche dann mit meinem Heimatland und sage zum Schluss meine Meinung.',
  'Ich kaufe oft Kleidung und Bücher online. Einmal war eine Jacke zu klein, aber die Rücksendung war kein Problem.',
  'In meinem Heimatland kaufen besonders junge Leute im Internet ein. Ältere Menschen gehen lieber auf den Markt.',
  'Ein Vorteil ist, dass man rund um die Uhr bestellen und Preise vergleichen kann. Ein Nachteil ist, dass kleine Geschäfte in der Stadt schließen müssen. Deshalb kaufe ich Lebensmittel immer im Laden.',
  'Ich bin jetzt am Ende. Danke fürs Zuhören!'] },
{ id: 'ausland', thema: 'Arbeiten im Ausland', tr: 'Yurt dışında çalışmak', s: [
  'Ich möchte über das Thema „Arbeiten im Ausland“ sprechen. Zuerst berichte ich von mir, dann von meinem Heimatland, und am Ende kommen Vor- und Nachteile.',
  'Ich bin vor drei Jahren nach Deutschland gekommen. Am Anfang war die Sprache das größte Problem, aber meine Kollegen haben mir sehr geholfen.',
  'Aus meinem Heimatland gehen viele Ärzte und Ingenieure ins Ausland, weil sie dort mehr verdienen.',
  'Im Ausland sammelt man neue Erfahrungen und lernt eine Sprache. Aber man vermisst die Familie und die Freunde. Meiner Meinung nach lohnt es sich, wenn man gut vorbereitet ist.',
  'Das war meine Präsentation. Vielen Dank für Ihre Aufmerksamkeit!'] },
{ id: 'umwelt', thema: 'Umweltschutz im Alltag', tr: 'Günlük hayatta çevre koruma', s: [
  'Mein Thema ist „Umweltschutz im Alltag“. Ich erzähle zuerst, was ich selbst mache, dann, wie es in meinem Land ist, und am Ende sage ich meine Meinung.',
  'Ich trenne zu Hause den Müll und kaufe Obst ohne Plastikverpackung. Zum Einkaufen nehme ich immer eine Stofftasche mit.',
  'In meinem Heimatland wird der Müll noch nicht überall getrennt. Aber in den großen Städten gibt es jetzt mehr Recycling.',
  'Wenn jeder ein bisschen hilft, kann man viel erreichen. Leider sind Bio-Produkte oft teuer. Ich finde, die Regierung sollte umweltfreundliche Produkte billiger machen.',
  'Das war meine Präsentation. Danke schön! Haben Sie Fragen?'] },
{ id: 'tiere', thema: 'Haustiere', tr: 'Evcil hayvanlar', s: [
  'Ich spreche heute über das Thema „Haustiere“. Zuerst erzähle ich von meinem Haustier, dann von meinem Heimatland und am Ende von Vor- und Nachteilen.',
  'Wir haben seit zwei Jahren eine Katze. Sie heißt Minka, und meine Kinder spielen jeden Tag mit ihr.',
  'In meinem Heimatland gibt es viele Straßenkatzen. Die Nachbarn geben ihnen Futter und Wasser.',
  'Haustiere machen Freude, und Kinder lernen, Verantwortung zu übernehmen. Aber ein Tier kostet Geld und braucht viel Zeit, zum Beispiel im Urlaub. Man sollte sich das also gut überlegen.',
  'Vielen Dank fürs Zuhören! Ich beantworte gern Ihre Fragen.'] },
{ id: 'generationen', thema: 'Mehrere Generationen unter einem Dach', tr: 'Kuşaklar bir arada yaşamak', s: [
  'Mein Thema ist „Mehrere Generationen unter einem Dach“. Ich berichte von meiner Familie und von meinem Heimatland und sage dann meine Meinung.',
  'Als Kind habe ich mit meinen Großeltern zusammen gewohnt. Meine Oma hat oft auf mich aufgepasst und für uns gekocht.',
  'In meinem Heimatland ist es normal, dass alte Eltern bei ihren Kindern wohnen. In Deutschland leben viele ältere Menschen allein oder im Altenheim.',
  'Ein Vorteil ist, dass man sich gegenseitig hilft. Ein Nachteil ist, dass man wenig Privatsphäre hat. Ich finde es gut, wenn die Familie nah beieinander wohnt, aber nicht unbedingt in einer Wohnung.',
  'Das war meine Präsentation. Vielen Dank! Haben Sie noch Fragen?'] }
];

/* ---------------- GOETHE B1 · SPRECHEN 3 (geri bildirim ve soru) ---------------- */
window.G_RM = [
['Partnerinin sunumuna tepki ver', [['Vielen Dank für deine interessante Präsentation.', 'İlginç sunumun için teşekkürler.'], ['Das Thema finde ich sehr wichtig.', 'Bu konuyu çok önemli buluyorum.'], ['Bei mir ist das ganz ähnlich.', 'Bende de durum çok benzer.'], ['Das wusste ich noch nicht.', 'Bunu bilmiyordum.']]],
['Partnerine bir soru sor', [['Du hast gesagt, dass … Kannst du das genauer erklären?', '… dedin. Bunu biraz daha açıklar mısın?'], ['Wie ist das in deiner Familie?', 'Senin ailende durum nasıl?'], ['Was ist für dich der größte Vorteil?', 'Senin için en büyük avantaj ne?'], ['Hast du damit auch schlechte Erfahrungen gemacht?', 'Bununla ilgili kötü bir deneyimin oldu mu?'], ['Glaubst du, dass sich das in Zukunft ändert?', 'Sence bu gelecekte değişir mi?'], ['Was würdest du anderen Menschen empfehlen?', 'Başkalarına ne tavsiye edersin?']]],
['Sana sorulan soruya cevap ver', [['Gute Frage! Also, …', 'Güzel soru! Şöyle ki …'], ['Darüber habe ich noch nicht nachgedacht, aber ich glaube, …', 'Bunu daha önce düşünmemiştim ama sanırım …'], ['Ich meine damit, dass …', 'Bununla şunu kastediyorum: …'], ['Bei uns ist das so: …', 'Bizde durum şöyle: …']]]
];
})();
