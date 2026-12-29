// Sınav hazırlık Aşama 3: 2 tam DTZ denemesi ve 2 Goethe B1 Schreiben modül denemesi.
// Bütün metin ve sorular bu uygulama için yazıldı; resmî sınav sorusu değildir. Soru biçimi sinav2veri.js ile aynı.
(() => {
const Q = (q, o, a, h, tip, s) => ({ q, o, a, h, tip, s });
const RF = (q, a, h, tip) => ({ q, rf: true, a, h, tip });

window.DTZ_DN = [
/* =================== DENEME 1 =================== */
{ ad: 'Deneme 1',
h: { ad: 'Deneme 1', teile: [
{ n: 1, ad: 'Ansagen am Telefon', tr: 'Telefon mesajları', items: [
  { x: 'Hallo Herr Petrović, hier ist Frau Lindner von der Firma Möbel-Express. Wir liefern Ihren neuen Schrank am Freitag. Leider kommen wir nicht am Vormittag, sondern zwischen 13 und 15 Uhr. Bitte sorgen Sie dafür, dass jemand zu Hause ist.',
    qs: [Q('Wann kommt der Schrank?', ['am Freitagvormittag', 'am Freitag zwischen 13 und 15 Uhr', 'am Samstag'], 1, 'zwischen 13 und 15 Uhr', '„nicht … sondern …“: asıl bilgi „sondern“dan sonra gelir.', 'nicht am Vormittag')] },
  { x: 'Guten Tag, hier ist die Zahnarztpraxis Dr. Hoffmann. Sie haben morgen um 10 Uhr einen Termin. Dr. Hoffmann ist leider krank. Ihr Termin findet bei seiner Kollegin, Frau Dr. Yıldız, statt, zur gleichen Zeit und in derselben Praxis.',
    qs: [Q('Was ist bei dem Termin anders?', ['die Uhrzeit', 'die Ärztin', 'die Adresse'], 1, 'Ihr Termin findet bei seiner Kollegin, Frau Dr. Yıldız, statt', '„zur gleichen Zeit und in derselben Praxis“: saat ve yer aynı; sadece doktor değişiyor.', 'zur gleichen Zeit und in derselben Praxis')] },
  { x: 'Hi Leyla, hier ist Nina. Ich stehe gerade im Supermarkt. Für den Kuchen morgen habe ich Mehl und Zucker, aber die Eier habe ich vergessen. Kannst du welche mitbringen? Milch habe ich zu Hause. Danke!',
    qs: [Q('Was soll Leyla mitbringen?', ['Eier', 'Milch', 'Mehl'], 0, 'die Eier habe ich vergessen', '„vergessen“ = unuttum. Süt evde var, un da alınmış.', 'Milch habe ich zu Hause')] },
  { x: 'Guten Tag, hier ist Frau Graf vom Jobcenter. Vielen Dank für Ihre Unterlagen. Es fehlt aber noch Ihr Mietvertrag. Bitte bringen Sie ihn bis Ende der Woche vorbei oder schicken Sie ihn per E-Mail.',
    qs: [Q('Was fehlt noch?', ['der Ausweis', 'der Mietvertrag', 'das Zeugnis'], 1, 'Es fehlt aber noch Ihr Mietvertrag', '„es fehlt“ = eksik. „Mietvertrag“ = kira sözleşmesi.')] }] },
{ n: 2, ad: 'Radio und Durchsagen', tr: 'Radyo ve anonslar', items: [
  { x: 'Liebe Fahrgäste, wegen eines technischen Problems fällt die U-Bahn-Linie 3 zwischen Hauptbahnhof und Stadion bis 18 Uhr aus. Bitte nutzen Sie die Ersatzbusse vor dem Ausgang Nord.',
    qs: [Q('Was sollen die Fahrgäste tun?', ['bis 18 Uhr warten', 'mit dem Ersatzbus fahren', 'die Linie 3 nehmen'], 1, 'Bitte nutzen Sie die Ersatzbusse vor dem Ausgang Nord', '„fällt aus“ = çalışmıyor. „Ersatzbus“ = yerine konan otobüs.')] },
  { x: 'Eine gute Nachricht für alle Eltern: Ab nächstem Montag sind die städtischen Kitas auch am Samstagvormittag geöffnet. Anmelden können Sie Ihr Kind direkt bei Ihrer Kita.',
    qs: [Q('Was ist neu?', ['Die Kitas sind auch am Samstag geöffnet.', 'Die Kitas schließen früher.', 'Man muss sich online anmelden.'], 0, 'auch am Samstagvormittag geöffnet', 'Kayıt internetten değil, doğrudan kreşte.', 'direkt bei Ihrer Kita')] },
  { x: 'Liebe Kunden, unser Restaurant im ersten Stock bietet heute ab 14 Uhr Kaffee und Kuchen für nur 3 Euro an. Kinder unter sechs Jahren essen kostenlos.',
    qs: [Q('Wer isst im Restaurant kostenlos?', ['alle Kunden ab 14 Uhr', 'kleine Kinder', 'Kunden mit Kundenkarte'], 1, 'Kinder unter sechs Jahren essen kostenlos', '„kostenlos“ = ücretsiz. 14 Uhr sadece kahve-pasta fırsatının saati.', 'ab 14 Uhr Kaffee und Kuchen für nur 3 Euro')] },
  { x: 'Das Wetter am Wochenende: Am Samstag scheint überall die Sonne bei bis zu 25 Grad. Am Sonntag wird es kühler, und am Abend kann es Gewitter geben.',
    qs: [Q('Wie wird das Wetter am Sonntagabend?', ['sonnig und warm', 'vielleicht Gewitter', 'Schnee'], 1, 'am Abend kann es Gewitter geben', 'Güneş cumartesi için. „Gewitter“ = gök gürültülü fırtına.', 'Am Samstag scheint überall die Sonne')] },
  { x: 'Information zum Regionalexpress nach Bremen: Der Zug fährt heute ausnahmsweise nur bis Verden. Reisende nach Bremen fahren bitte ab Verden mit dem Bus weiter.',
    qs: [Q('Wie kommt man heute nach Bremen?', ['direkt mit dem Zug', 'mit Zug und Bus', 'nur mit dem Bus'], 1, 'ab Verden mit dem Bus weiter', 'Önce trenle Verden\'e, oradan otobüsle devam. „ausnahmsweise“ = istisna olarak.')] }] },
{ n: 3, ad: 'Gespräche', tr: 'Günlük konuşmalar', items: [
  { x: [['B', 'Herr Wolf, haben Sie kurz Zeit? Ich möchte im Juli zwei Wochen Urlaub nehmen.'], ['A', 'Im Juli? Da sind schon drei Kollegen im Urlaub. Geht es auch im August?'], ['B', 'Hm, im August sind die Ferien von meinen Kindern schon vorbei. Und die erste Juliwoche?'], ['A', 'Eine Woche im Juli geht. Die zweite Woche können Sie dann im Oktober nehmen.']],
    qs: [RF('Frau Arslan bekommt im Juli zwei Wochen Urlaub.', 1, 'Eine Woche im Juli geht', 'Temmuzda sadece bir hafta izin alabiliyor.'),
      Q('Wann kann sie die zweite Urlaubswoche nehmen?', ['im August', 'im Oktober', 'im Juli'], 1, 'Die zweite Woche können Sie dann im Oktober nehmen', 'Ağustos çocukların tatili bittiği için uygun değil; ikinci hafta ekimde.')] },
  { x: [['A', 'Praxis Dr. Meier, guten Morgen.'], ['B', 'Guten Morgen, hier ist Ali. Ich habe seit drei Tagen starke Halsschmerzen und Fieber. Kann ich heute noch kommen?'], ['A', 'Heute ist es sehr voll. Aber kommen Sie um halb zwölf, dann müssen Sie vielleicht ein bisschen warten.'], ['B', 'Gut, danke. Muss ich etwas mitbringen?'], ['A', 'Nur Ihre Versichertenkarte.']],
    qs: [RF('Herr Ali ist seit einer Woche krank.', 1, 'seit drei Tagen', 'Üç gündür hasta.'),
      Q('Wann soll er in die Praxis kommen?', ['heute um 11:30 Uhr', 'morgen früh', 'heute Abend'], 0, 'kommen Sie um halb zwölf', '„halb zwölf“ = 11:30.')] },
  { x: [['A', 'Frau Rossi, Marco ist ein sehr netter Schüler. Aber in Mathe hat er im Moment Probleme.'], ['B', 'Ja, das weiß ich. Er sagt, er versteht die Aufgaben nicht.'], ['A', 'Wir haben an der Schule eine kostenlose Hausaufgabenhilfe, dienstags und donnerstags nach dem Unterricht.'], ['B', 'Das ist super. Muss ich ihn anmelden?'], ['A', 'Ja, bitte füllen Sie dieses Formular aus und geben Sie es im Sekretariat ab.']],
    qs: [RF('Die Hausaufgabenhilfe kostet Geld.', 1, 'kostenlose Hausaufgabenhilfe', '„kostenlos“ = ücretsiz.'),
      Q('Was soll Frau Rossi tun?', ['mit Marco Mathe üben', 'ein Formular abgeben', 'die Lehrerin anrufen'], 1, 'bitte füllen Sie dieses Formular aus und geben Sie es im Sekretariat ab', '„ausfüllen“ = doldurmak, „abgeben“ = teslim etmek.')] },
  { x: [['B', 'Guten Tag, mein Fahrrad macht komische Geräusche, und die Bremse vorne funktioniert nicht richtig.'], ['A', 'Lassen Sie mal sehen … Ja, die Bremse muss neu. Das kostet ungefähr 40 Euro.'], ['B', 'Und wann ist es fertig?'], ['A', 'Heute schaffen wir das leider nicht mehr. Morgen Mittag können Sie es abholen.']],
    qs: [RF('Die Reparatur kostet ungefähr 40 Euro.', 0, 'Das kostet ungefähr 40 Euro', '„ungefähr“ = yaklaşık.'),
      Q('Wann ist das Fahrrad fertig?', ['heute Abend', 'morgen Mittag', 'übermorgen'], 1, 'Morgen Mittag können Sie es abholen', '„schaffen“ burada = yetiştirmek. Bugün yetişmiyor.', 'Heute schaffen wir das leider nicht mehr')] }] },
{ n: 4, ad: 'Meinungen', tr: 'Görüşleri eşleştir', intro: 'Thema: Sollen Kinder schon im Kindergarten eine Fremdsprache lernen?',
  m: ['Kleine Kinder lernen Sprachen besonders leicht.', 'Kinder sollten zuerst ihre Muttersprache gut lernen.', 'Im Kindergarten sollen Kinder vor allem spielen.', 'Gute Lehrer für kleine Kinder sind schwer zu finden.', 'Mit Fremdsprachen haben Kinder später bessere Chancen im Beruf.', 'Zu Hause spricht unsere Familie schon zwei Sprachen.'],
  items: [
  { x: 'Meine Tochter hat mit vier Jahren im Kindergarten englische Lieder gelernt. Sie hat die Wörter sofort behalten, viel schneller als ich.',
    qs: [Q('Welcher Satz passt?', null, 0, 'Sie hat die Wörter sofort behalten, viel schneller als ich', 'Küçük çocuk kelimeleri çok çabuk öğreniyor (a).')] },
  { x: 'Ich finde, der Druck ist für Kinder sowieso schon zu groß. Im Kindergarten sollen sie draußen sein, malen und Freunde finden. Lernen kommt später in der Schule.',
    qs: [Q('Welcher Satz passt?', null, 2, 'Im Kindergarten sollen sie draußen sein, malen und Freunde finden', 'Anaokulunda oyun, resim, arkadaşlık olmalı diyor (c).')] },
  { x: 'Mein Sohn spricht seine Muttersprache noch nicht richtig. Ich finde, er muss erst seine eigene Sprache gut können, bevor er eine neue lernt.',
    qs: [Q('Welcher Satz passt?', null, 1, 'er muss erst seine eigene Sprache gut können', 'Önce anadilini iyi öğrenmeli (b).')] }] }] },
l: { ad: 'Deneme 1', teile: [
{ n: 1, ad: 'Wegweiser', tr: 'Yön tabelası', typ: 'board',
  board: { t: 'KLINIKUM NORD · WEGWEISER', r: [['4. Etage', 'Kinderklinik · Geburtsstation'], ['3. Etage', 'Chirurgie · Orthopädie'], ['2. Etage', 'Innere Medizin · Kardiologie (Herz)'], ['1. Etage', 'Radiologie (Röntgen) · Labor'], ['EG', 'Anmeldung · Notaufnahme · Cafeteria']] },
  items: [
  { qs: [Q('Ihre Schwester hat ein Baby bekommen. Sie möchten sie besuchen.', ['4. Etage', '3. Etage', 'andere Etage'], 0, null, 'Doğum → „Geburtsstation“ (doğum servisi), 4. Etage.')] },
  { qs: [Q('Sie haben sich das Bein gebrochen und einen Termin beim Orthopäden.', ['1. Etage', '3. Etage', 'andere Etage'], 1, null, 'Kırık bacak → „Orthopädie“, 3. Etage.')] },
  { qs: [Q('Ihr Arzt möchte ein Röntgenbild von Ihrer Lunge.', ['1. Etage', '2. Etage', 'andere Etage'], 0, null, '„Röntgenbild“ → Radiologie, 1. Etage. Tuzak: akciğer dahiliye gibi görünür ama istenen röntgen.')] },
  { qs: [Q('Sie möchten einen Kaffee trinken, bevor Sie Ihren Vater besuchen.', ['EG', '4. Etage', 'andere Etage'], 0, null, '„Cafeteria“ zemin katta (EG).')] },
  { qs: [Q('Sie brauchen einen Termin beim Augenarzt.', ['2. Etage', 'EG', 'andere Etage'], 2, null, 'Tabelada göz bölümü (Augenklinik) yok → „andere Etage“.')] }] },
{ n: 2, ad: 'Anzeigen', tr: 'İlanlar · hangisi uygun?', typ: 'ads', items: [
  { qs: [Q('Sie möchten am Wochenende mit Ihrer Familie einen Ausflug machen.', ['Familienwanderung im Harz: Samstag, 9 Uhr ab Hauptbahnhof, Kinder fahren kostenlos mit. Anmeldung beim Wanderverein.', 'Abendwanderung für Singles ab 30: Freitag, 19 Uhr, mit Grillen am See.'], 0, null, 'a: aileler için, cumartesi. b: bekârlar için, cuma akşamı.')] },
  { qs: [Q('Sie suchen einen Computerkurs für Anfänger.', ['Programmieren für Fortgeschrittene: Java und Python, 10 Abende, Vorkenntnisse nötig.', 'Computer leicht gemacht: E-Mails schreiben, im Internet suchen – für alle, die noch nie am Computer gearbeitet haben.'], 1, null, '„Anfänger“ = yeni başlayan. „Fortgeschrittene“ = ileri seviye.')] },
  { qs: [Q('Ihr Sohn (15) möchte in den Sommerferien Geld verdienen.', ['Ferienjob für Schüler ab 15: Regale einräumen im Supermarkt, drei Wochen im Juli, 12 € pro Stunde.', 'Wir suchen eine Kinderbetreuung für die Sommerferien, erfahrene Erzieherin bevorzugt.'], 0, null, 'a: 15 yaş üstü öğrenciler için iş. b: deneyimli eğitmen arıyor.')] },
  { qs: [Q('Sie möchten Ihre alten Kindermöbel verschenken.', ['Verschenke Kinderbett und Schrank, gut erhalten, nur Abholung. Tel. 0172 333 21 09', 'Sozialkaufhaus „Zweite Chance“ holt gut erhaltene Möbel kostenlos bei Ihnen ab und gibt sie an Familien weiter.'], 1, null, 'a da eşya veriyor; senin eşyanı alıp götüren b.')] },
  { qs: [Q('Sie haben ein Problem mit Ihrem Vermieter und brauchen Rat.', ['Mieterverein: Beratung zu Mietvertrag, Nebenkosten und Problemen mit dem Vermieter. Mo und Mi 16–19 Uhr.', 'Hausverwaltung Schmidt vermietet schöne 2-Zimmer-Wohnungen in ruhiger Lage.'], 0, null, '„Beratung“ = danışmanlık. b sadece daire kiralıyor.')] }] },
{ n: 3, ad: 'Kurze Texte', tr: 'Kısa metinler', items: [
  { x: 'Liebe Kursteilnehmerinnen und Kursteilnehmer, der Integrationskurs macht vom 22. Dezember bis zum 6. Januar Pause. Am 7. Januar beginnt der Unterricht wieder um 8:30 Uhr, aber in Raum 204 im zweiten Stock. Die Bücher für Modul 5 können Sie ab sofort im Büro kaufen. Ihre Sprachschule',
    qs: [RF('Der Kurs beginnt im Januar wieder im selben Raum.', 1, 'aber in Raum 204 im zweiten Stock', 'Ocakta yeni sınıf: 204.'),
      Q('Was kann man jetzt im Büro machen?', ['Bücher kaufen', 'sich anmelden', 'Hausaufgaben abgeben'], 0, 'Die Bücher für Modul 5 können Sie ab sofort im Büro kaufen', '„ab sofort“ = hemen şimdiden.')] },
  { x: 'Sehr geehrte Kundin, sehr geehrter Kunde, Ihre Bestellung Nr. 48213 ist leider nicht vollständig. Die bestellte Jacke ist ausverkauft. Die Hose und die Schuhe schicken wir Ihnen heute. Den Betrag für die Jacke (59,90 €) bekommen Sie in den nächsten Tagen auf Ihr Konto zurück. Ihr Kundenservice',
    qs: [RF('Der Kunde bekommt heute alle bestellten Sachen.', 1, 'Die bestellte Jacke ist ausverkauft', '„ausverkauft“ = tükendi; ceket gelmiyor.'),
      Q('Was passiert mit dem Geld für die Jacke?', ['Der Kunde bekommt es zurück.', 'Der Kunde bekommt einen Gutschein.', 'Die Firma schickt eine andere Jacke.'], 0, 'bekommen Sie in den nächsten Tagen auf Ihr Konto zurück', 'Para hesaba geri ödeniyor.')] },
  { x: 'Viele Familien in der Stadt suchen eine größere Wohnung, aber es gibt zu wenige. Die Stadt hat deshalb ein neues Programm gestartet: Ältere Menschen, die allein in einer großen Wohnung leben, können in eine kleinere Wohnung umziehen. Die Stadt bezahlt den Umzug und hilft bei der Suche.',
    qs: [RF('Es gibt in der Stadt genug große Wohnungen.', 1, 'aber es gibt zu wenige', '„zu wenige“ = çok az.'),
      Q('Was bezahlt die Stadt?', ['die Miete', 'den Umzug', 'neue Möbel'], 1, 'Die Stadt bezahlt den Umzug', '„Umzug“ = taşınma.')] }] },
{ n: 4, ad: 'Meinungen', tr: 'Görüşler · evet mi hayır mı?', typ: 'yn', intro: 'In einer Zeitung lesen Sie Kommentare zum Thema „Kostenlose Busse und Bahnen für alle“.', items: [
  { x: 'Wenn Busse und Bahnen nichts kosten, lassen viele Leute ihr Auto stehen. Das ist gut für die Umwelt und gegen Staus. — Tobias, 34',
    qs: [Q('Ist Tobias für kostenlose Busse und Bahnen?', ['Ja', 'Nein'], 0, 'Das ist gut für die Umwelt und gegen Staus', 'Çevre ve trafik için iyi diyor → evet.')] },
  { x: 'Wer soll das bezahlen? Am Ende zahlen wir alle mit höheren Steuern. Ein günstiges Monatsticket reicht völlig. — Gabriele, 58',
    qs: [Q('Ist Gabriele für kostenlose Busse und Bahnen?', ['Ja', 'Nein'], 1, 'Ein günstiges Monatsticket reicht völlig', 'Ucuz aylık bilet yeter diyor → hayır.')] },
  { x: 'Ich bin Studentin und habe wenig Geld. Für mich wäre das eine große Hilfe, und ich könnte öfter meine Familie besuchen. — Mina, 22',
    qs: [Q('Ist Mina für kostenlose Busse und Bahnen?', ['Ja', 'Nein'], 0, 'Für mich wäre das eine große Hilfe', 'Büyük yardım olurdu diyor → evet.')] }] },
{ n: 5, ad: 'Brief', tr: 'Mektupta boşluk', typ: 'gap', items: [
  { x: 'Sehr geehrte Damen und Herren,\nich habe Ihre Anzeige in der Zeitung gelesen und interessiere mich [1] einen Schwimmkurs für meine Tochter. Sie ist sieben Jahre alt und kann noch nicht schwimmen. Ich möchte gern wissen, [2] der Kurs beginnt und wie viel er kostet. Meine Tochter hat nur am Nachmittag Zeit, [3] sie vormittags in der Schule ist. Gibt es auch Kurse am Wochenende? [4] das möglich ist, wäre das für uns ideal. Muss meine Tochter zum Kurs etwas [5]? Ich freue mich [6] Ihre Antwort.\nMit freundlichen Grüßen\nOlga Petrenko',
    qs: [Q(null, ['für', 'an', 'über'], 0, null, 'sich interessieren für + Akkusativ.'), Q(null, ['wann', 'wenn', 'als'], 0, null, 'Dolaylı soru, zaman: wann.'),
      Q(null, ['deshalb', 'weil', 'aber'], 1, null, 'Fiil sonda („ist“) → yan cümle: weil.'), Q(null, ['Wenn', 'Wann', 'Ob'], 0, null, 'Koşul: „Wenn …, wäre …“ = eğer …'),
      Q(null, ['mitbringen', 'mitgebracht', 'bringt mit'], 0, null, 'muss + mastar cümle sonunda.'), Q(null, ['auf', 'über', 'für'], 0, null, 'sich freuen auf = (gelecekteki bir şeyi) dört gözle beklemek.')] }] }] },
s: [
  { t: 'Sie können am Montag nicht zum Deutschkurs kommen. Schreiben Sie Ihrer Kursleiterin, Frau Wolf.', p: ['Grund für Ihr Fehlen', 'Hausaufgaben', 'Wann kommen Sie wieder?', 'Bitte um Kopien'],
    ex: 'Liebe Frau Wolf,\nleider kann ich am Montag nicht zum Deutschkurs kommen, weil mein Sohn krank ist und ich zu Hause bleiben muss. Können Sie mir bitte sagen, welche Hausaufgaben wir machen sollen? Am Mittwoch bin ich wieder im Kurs. Könnten Sie mir bitte die Kopien vom Montag aufheben?\nVielen Dank und viele Grüße\nAyşe Demir' },
  { t: 'Ihre Heizung ist seit drei Tagen kaputt. Schreiben Sie Ihrem Vermieter, Herrn Brandt.', p: ['Problem und seit wann', 'Folgen für Sie', 'Termin für die Reparatur', 'Bitte um schnelle Antwort'],
    ex: 'Sehr geehrter Herr Brandt,\nin meiner Wohnung funktioniert die Heizung seit drei Tagen nicht. Es ist sehr kalt, und meine Kinder sind schon erkältet. Bitte schicken Sie schnell einen Techniker. Ich bin jeden Tag ab 15 Uhr zu Hause, am Samstag den ganzen Tag. Bitte antworten Sie mir so schnell wie möglich.\nMit freundlichen Grüßen\nElif Doğan' }],
p: { b1: ['Wie schreibt man Ihren Vornamen?', 'Seit wann wohnen Sie in dieser Stadt?'],
  img: { f: 'markt.jpg', by: 'Dietmar Rabich', lic: 'CC BY-SA 4.0' }, b2a: 'Hier sehen Sie ein Foto. Was sehen Sie auf dem Bild? Und wo kaufen Sie selbst gern ein?', b2: ['Was kaufen Sie auf dem Markt?', 'Ist Einkaufen in Ihrem Heimatland anders?'],
  t3: 'Ihre Kursleiterin hat bald Geburtstag. Planen Sie zusammen mit Ihrem Partner eine kleine Überraschung im Kurs.', t3p: ['Wann?', 'Essen und Getränke?', 'Geschenk?', 'Wer kauft was?'],
  t3d: ['Hallo! Wollen wir für Frau Wolf eine Überraschung planen? Wann machen wir das?', 'Gute Idee. Und was bringen wir zum Essen mit? Ich kann einen Kuchen backen.', 'Was schenken wir ihr? Vielleicht Blumen?', 'Okay. Und wer kauft was? Ich kaufe die Getränke. Und du?'] } },

/* =================== DENEME 2 =================== */
{ ad: 'Deneme 2',
h: { ad: 'Deneme 2', teile: [
{ n: 1, ad: 'Ansagen am Telefon', tr: 'Telefon mesajları', items: [
  { x: 'Hallo Frau Becker, hier ist das Reisebüro Sonnenschein. Ihre Tickets für die Reise nach Izmir sind da. Sie können sie bei uns abholen, montags bis freitags von 9 bis 18 Uhr. Am Samstag haben wir nur bis 13 Uhr geöffnet.',
    qs: [Q('Wann kann Frau Becker die Tickets am Samstag abholen?', ['bis 13 Uhr', 'bis 18 Uhr', 'gar nicht'], 0, 'Am Samstag haben wir nur bis 13 Uhr geöffnet', '18 Uhr hafta içi için; cumartesi 13\'e kadar.', 'montags bis freitags von 9 bis 18 Uhr')] },
  { x: 'Hallo Dariusz, hier ist Paul. Das Fußballtraining heute Abend findet nicht auf dem Sportplatz statt, sondern in der Halle von der Goetheschule, weil es so stark regnet. Wir fangen wie immer um sieben an.',
    qs: [Q('Wo ist das Training heute?', ['auf dem Sportplatz', 'in der Sporthalle der Schule', 'im Park'], 1, 'in der Halle von der Goetheschule', 'Yağmur yüzünden salon. Saat aynı: yedi.', 'nicht auf dem Sportplatz')] },
  { x: 'Guten Tag, hier ist die Stadtverwaltung, Abteilung Wohngeld. Ihr Antrag ist bei uns angekommen. Wir brauchen aber noch Ihre Gehaltsabrechnungen der letzten drei Monate. Bitte schicken Sie sie uns per Post.',
    qs: [Q('Was soll man schicken?', ['den Antrag', 'die Gehaltsabrechnungen', 'den Mietvertrag'], 1, 'Wir brauchen aber noch Ihre Gehaltsabrechnungen der letzten drei Monate', '„Gehaltsabrechnung“ = maaş bordrosu. Başvuru zaten gelmiş.', 'Ihr Antrag ist bei uns angekommen')] },
  { x: 'Hallo Mama, ich bin es, Deniz. Ich bin heute bei Max und wir lernen zusammen für die Mathearbeit. Ich esse auch bei ihm. Sein Vater bringt mich um neun mit dem Auto nach Hause.',
    qs: [Q('Wie kommt Deniz nach Hause?', ['mit dem Bus', 'Max\' Vater fährt ihn', 'zu Fuß'], 1, 'Sein Vater bringt mich um neun mit dem Auto nach Hause', '„Sein Vater“ = Max\'in babası.')] }] },
{ n: 2, ad: 'Radio und Durchsagen', tr: 'Radyo ve anonslar', items: [
  { x: 'Achtung, eine Durchsage für den Fahrgast Herrn Kemal Aydın, Reisender nach München: Bitte kommen Sie zum Informationsschalter in der Bahnhofshalle. Ihr Koffer wurde gefunden.',
    qs: [Q('Was soll Herr Aydın tun?', ['zum Informationsschalter gehen', 'nach München fahren', 'seinen Koffer suchen'], 0, 'Bitte kommen Sie zum Informationsschalter in der Bahnhofshalle', 'Bavul bulunmuş; danışmaya gitmeli.')] },
  { x: 'Die Stadtbücherei bleibt wegen Renovierung vom 1. bis 14. August geschlossen. Ausgeliehene Bücher können Sie in dieser Zeit in den Rückgabekasten am Eingang werfen.',
    qs: [Q('Was kann man im August machen?', ['Bücher ausleihen', 'Bücher zurückgeben', 'im Lesesaal arbeiten'], 1, 'in den Rückgabekasten am Eingang werfen', '„Rückgabekasten“ = iade kutusu. Kütüphane kapalı, ödünç almak yok.')] },
  { x: 'Und jetzt ein Tipp für alle, die Geld sparen möchten: Am kommenden Samstag ist im Rathaus wieder Kleidertausch. Bringen Sie gut erhaltene Kleidung mit und nehmen Sie kostenlos andere Sachen mit nach Hause.',
    qs: [Q('Was macht man beim Kleidertausch?', ['Kleidung kaufen', 'Kleidung tauschen', 'Kleidung reparieren'], 1, 'nehmen Sie kostenlos andere Sachen mit nach Hause', '„tauschen“ = değiş tokuş etmek: getir, başkasını al.')] },
  { x: 'Liebe Kundinnen und Kunden, an Kasse 4 können Sie ab sofort nur mit Karte bezahlen. Möchten Sie bar bezahlen, gehen Sie bitte an die Kassen 1 bis 3.',
    qs: [Q('Wo kann man bar bezahlen?', ['an Kasse 4', 'an den Kassen 1 bis 3', 'an allen Kassen'], 1, 'gehen Sie bitte an die Kassen 1 bis 3', '„bar“ = nakit. Kasa 4 sadece kartla.', 'an Kasse 4 können Sie ab sofort nur mit Karte bezahlen')] },
  { x: 'Verkehrsmeldung: Die Brücke an der Hafenstraße ist ab Montag für vier Wochen gesperrt. Autofahrer fahren bitte über die Kanalstraße. Für Fußgänger und Radfahrer bleibt die Brücke offen.',
    qs: [Q('Wer darf über die Brücke?', ['nur Autos', 'Fußgänger und Radfahrer', 'niemand'], 1, 'Für Fußgänger und Radfahrer bleibt die Brücke offen', '„gesperrt“ = kapalı (arabalar için).')] }] },
{ n: 3, ad: 'Gespräche', tr: 'Günlük konuşmalar', items: [
  { x: [['A', 'Guten Tag, ich habe gestern diese Hose gekauft. Sie ist leider zu eng. Kann ich sie umtauschen?'], ['B', 'Natürlich. Haben Sie den Kassenbon dabei?'], ['A', 'Ja, hier. Haben Sie die Hose eine Nummer größer?'], ['B', 'In Blau leider nicht mehr, nur noch in Schwarz.'], ['A', 'Schwarz ist auch gut. Dann nehme ich die.']],
    qs: [RF('Die Hose ist zu groß.', 1, 'Sie ist leider zu eng', '„zu eng“ = çok dar.'),
      Q('Welche Hose nimmt die Kundin?', ['eine blaue Hose', 'eine schwarze Hose', 'keine Hose'], 1, 'Schwarz ist auch gut. Dann nehme ich die.', 'Mavi kalmamış; siyahı alıyor.', 'In Blau leider nicht mehr')] },
  { x: [['A', 'Hallo, Herr Novak. Schön, dass Sie da sind. Heute ist Ihr erster Arbeitstag bei uns.'], ['B', 'Guten Morgen! Ja, ich freue mich sehr.'], ['A', 'Zuerst zeige ich Ihnen das Lager. Um zehn haben wir dann eine kurze Besprechung mit dem Team.'], ['B', 'Und wann ist Mittagspause?'], ['A', 'Von zwölf bis halb eins. Die Kantine ist im Erdgeschoss.']],
    qs: [RF('Herr Novak arbeitet schon lange in der Firma.', 1, 'Heute ist Ihr erster Arbeitstag bei uns', 'Bugün ilk iş günü.'),
      Q('Was passiert um zehn Uhr?', ['eine Besprechung', 'die Mittagspause', 'eine Führung durch das Lager'], 0, 'Um zehn haben wir dann eine kurze Besprechung mit dem Team', '„Besprechung“ = toplantı. Depo gezisi ondan önce.', 'Zuerst zeige ich Ihnen das Lager')] },
  { x: [['A', 'Du, Selin, wollen wir am Sonntag zusammen grillen?'], ['B', 'Gern! Aber im Park ist Grillen doch verboten, oder?'], ['A', 'Im Stadtpark ja, aber am See gibt es extra Grillplätze.'], ['B', 'Super. Ich bringe Salat und Brot mit.'], ['A', 'Und ich kümmere mich um das Fleisch und die Getränke.']],
    qs: [RF('Am See darf man grillen.', 0, 'am See gibt es extra Grillplätze', '„Grillplatz“ = mangal alanı.'),
      Q('Was bringt Selin mit?', ['Fleisch', 'Getränke', 'Salat und Brot'], 2, 'Ich bringe Salat und Brot mit', 'Et ve içecekleri diğer kişi getiriyor.', 'Und ich kümmere mich um das Fleisch und die Getränke')] },
  { x: [['A', 'Bürgerbüro, guten Tag. Was kann ich für Sie tun?'], ['B', 'Guten Tag, ich möchte meinen Reisepass verlängern. Brauche ich einen Termin?'], ['A', 'Ja, ohne Termin geht es leider nicht. Der nächste freie Termin ist am Dienstag um 8:15 Uhr.'], ['B', 'Das passt. Was muss ich mitbringen?'], ['A', 'Ihren alten Pass, ein biometrisches Foto und 70 Euro Gebühr.']],
    qs: [RF('Man kann ohne Termin ins Bürgerbüro kommen.', 1, 'ohne Termin geht es leider nicht', 'Randevusuz olmuyor.'),
      Q('Was muss man nicht mitbringen?', ['ein Foto', 'den alten Pass', 'eine Meldebescheinigung'], 2, 'Ihren alten Pass, ein biometrisches Foto und 70 Euro Gebühr', 'Listede eski pasaport, fotoğraf ve ücret var; ikamet belgesi yok. Soru „nicht“ diye soruyor, dikkat!')] }] },
{ n: 4, ad: 'Meinungen', tr: 'Görüşleri eşleştir', intro: 'Thema: Ist das Leben auf dem Land besser als in der Stadt?',
  m: ['Auf dem Land ist das Leben für Kinder schöner.', 'Ohne Auto ist man auf dem Land verloren.', 'In der Stadt gibt es mehr Arbeit.', 'Die Mieten in der Stadt sind zu hoch.', 'Auf dem Dorf kennt jeder jeden.', 'Ich möchte nie wieder in einem Dorf wohnen.'],
  items: [
  { x: 'Wir sind vor zwei Jahren aufs Land gezogen. Unsere Kinder spielen jeden Tag draußen im Garten oder im Wald. In der Stadt war das nicht möglich.',
    qs: [Q('Welcher Satz passt?', null, 0, 'Unsere Kinder spielen jeden Tag draußen im Garten oder im Wald', 'Çocuklar için kırsal hayat daha güzel (a).')] },
  { x: 'Bei uns im Dorf fährt der Bus nur zweimal am Tag. Zum Einkaufen, zum Arzt, zur Arbeit – ich brauche für alles das Auto.',
    qs: [Q('Welcher Satz passt?', null, 1, 'ich brauche für alles das Auto', 'Arabasız hiçbir şey yapamıyor (b).')] },
  { x: 'Für eine kleine Wohnung in München bezahle ich die Hälfte von meinem Gehalt. Das ist einfach zu viel.',
    qs: [Q('Welcher Satz passt?', null, 3, 'Das ist einfach zu viel', 'Şehirde kiralar çok yüksek (d).')] }] }] },
l: { ad: 'Deneme 2', teile: [
{ n: 1, ad: 'Wegweiser', tr: 'Yön tabelası', typ: 'board',
  board: { t: 'EINKAUFSZENTRUM ALSTERPASSAGE', r: [['2. OG', 'Kino · Fitnessstudio · Spielplatz'], ['1. OG', 'Elektronik · Handyshop · Bücher'], ['EG', 'Mode · Schuhe · Apotheke · Post'], ['UG', 'Supermarkt · Drogerie · Parkhaus']] },
  items: [
  { qs: [Q('Ihr Handy ist kaputt. Sie brauchen ein neues Ladekabel.', ['1. OG', 'EG', 'anderer Stock'], 0, null, 'Şarj kablosu → „Handyshop“ / „Elektronik“, 1. OG.')] },
  { qs: [Q('Sie möchten ein Paket an Ihre Schwester schicken.', ['UG', 'EG', 'anderer Stock'], 1, null, 'Paket göndermek → „Post“, EG.')] },
  { qs: [Q('Sie brauchen Shampoo und Zahnpasta.', ['UG', '2. OG', 'anderer Stock'], 0, null, 'Şampuan, diş macunu → „Drogerie“, UG. (Apotheke ilaç için.)')] },
  { qs: [Q('Ihre Kinder möchten spielen, während Sie einkaufen.', ['1. OG', '2. OG', 'anderer Stock'], 1, null, '„Spielplatz“ = oyun alanı, 2. OG.')] },
  { qs: [Q('Sie möchten Ihre Jacke in die Reinigung bringen.', ['EG', 'UG', 'anderer Stock'], 2, null, 'Kuru temizleme (Reinigung) tabelada yok → „anderer Stock“.')] }] },
{ n: 2, ad: 'Anzeigen', tr: 'İlanlar · hangisi uygun?', typ: 'ads', items: [
  { qs: [Q('Sie möchten Ihre Deutschkenntnisse im Gespräch verbessern.', ['Sprachcafé: Jeden Mittwoch um 18 Uhr treffen sich Deutsche und Zugewanderte zum Plaudern. Kostenlos, ohne Anmeldung.', 'Übersetzungsbüro Klar: Wir übersetzen Ihre Dokumente schnell und zuverlässig.'], 0, null, '„Plaudern“ = sohbet etmek. b çeviri bürosu.')] },
  { qs: [Q('Sie suchen eine Hilfe für Ihre kranke Mutter zu Hause.', ['Pflegedienst Sonne: Wir pflegen ältere und kranke Menschen in ihrer Wohnung, Tag und Nacht erreichbar.', 'Seniorenheim Lindenhof: Freie Zimmer mit Balkon, Besuch jederzeit möglich.'], 0, null, '„in ihrer Wohnung“ = evinde bakım. b huzurevi.')] },
  { qs: [Q('Sie möchten am Abend tanzen lernen.', ['Tanzschule Rhythmus: Kurse für Kinder, montags bis freitags 15–17 Uhr.', 'Salsa für Anfänger: donnerstags 19:30 Uhr, auch ohne Partner. Erste Stunde gratis.'], 1, null, 'Akşam kursu b; a çocuklar için öğleden sonra.')] },
  { qs: [Q('Sie brauchen jemanden, der Ihre Wohnung streicht.', ['Malermeister Koch: Wände, Decken, Türen – sauber und preiswert. Kostenloses Angebot.', 'Kunstkurs: Malen mit Öl und Acryl für Erwachsene, samstags.'], 0, null, '„streichen“ = boyamak (duvar). b resim kursu.')] },
  { qs: [Q('Sie möchten einen gebrauchten Kinderwagen kaufen.', ['Babymarkt: Neue Kinderwagen aller Marken, jetzt 20 % günstiger!', 'Flohmarkt für Babysachen: Sonntag 10–14 Uhr im Gemeindehaus – Kleidung, Spielzeug, Kinderwagen.'], 1, null, '„gebraucht“ = ikinci el → bit pazarı (Flohmarkt). a yeni ürün satıyor.')] }] },
{ n: 3, ad: 'Kurze Texte', tr: 'Kısa metinler', items: [
  { x: 'Liebe Nachbarn, am Samstag, dem 14. September, feiern wir unser Hoffest. Ab 15 Uhr gibt es Kaffee und Kuchen im Innenhof, abends grillen wir zusammen. Bitte bringen Sie einen Salat oder einen Kuchen mit. Getränke kauft die Hausgemeinschaft. Bei Regen feiern wir im Keller.',
    qs: [RF('Die Nachbarn sollen Getränke mitbringen.', 1, 'Getränke kauft die Hausgemeinschaft', 'İçecekleri apartman ortak alıyor; sen salata ya da pasta getir.'),
      Q('Wo feiert man, wenn es regnet?', ['im Innenhof', 'im Keller', 'im Park'], 1, 'Bei Regen feiern wir im Keller', '„Bei Regen“ = yağmur yağarsa.')] },
  { x: 'Wichtige Information für alle Patienten: Unsere Praxis ist vom 23. Dezember bis zum 2. Januar geschlossen. In dieser Zeit vertritt uns die Praxis Dr. Sommer, Lindenallee 8. In Notfällen rufen Sie bitte die Nummer 116 117 an.',
    qs: [RF('Die Praxis ist über Weihnachten geöffnet.', 1, 'Unsere Praxis ist vom 23. Dezember bis zum 2. Januar geschlossen', 'Noel döneminde kapalı.'),
      Q('Wohin geht man in dieser Zeit?', ['in die Praxis Dr. Sommer', 'ins Krankenhaus', 'zur Apotheke'], 0, 'In dieser Zeit vertritt uns die Praxis Dr. Sommer', '„vertreten“ = yerine bakmak.')] },
  { x: 'Seit Januar kann man in unserer Stadt Fahrräder mieten. An 40 Stationen stehen insgesamt 500 Räder. Die erste halbe Stunde ist kostenlos, danach kostet jede weitere halbe Stunde einen Euro. Man bezahlt mit einer App.',
    qs: [RF('Die ersten 30 Minuten kosten nichts.', 0, 'Die erste halbe Stunde ist kostenlos', '„halbe Stunde“ = 30 dakika.'),
      Q('Wie bezahlt man?', ['bar an der Station', 'mit einer App', 'mit einer Monatskarte'], 1, 'Man bezahlt mit einer App', 'Ödeme uygulamayla.')] }] },
{ n: 4, ad: 'Meinungen', tr: 'Görüşler · evet mi hayır mı?', typ: 'yn', intro: 'In einem Forum lesen Sie Kommentare zum Thema „Sollen Geschäfte Plastiktüten verbieten?“.', items: [
  { x: 'Plastik liegt überall im Meer und in der Natur. Ich nehme sowieso immer meine Stofftasche mit. Ein Verbot ist längst überfällig! — Jana, 29',
    qs: [Q('Ist Jana für ein Verbot?', ['Ja', 'Nein'], 0, 'Ein Verbot ist längst überfällig', '„längst überfällig“ = çoktan yapılmalıydı → evet.')] },
  { x: 'Ich kaufe oft spontan nach der Arbeit ein und habe nicht immer eine Tasche dabei. Man sollte die Leute selbst entscheiden lassen. — Hakan, 41',
    qs: [Q('Ist Hakan für ein Verbot?', ['Ja', 'Nein'], 1, 'Man sollte die Leute selbst entscheiden lassen', 'İnsanlar kendileri karar versin diyor → hayır.')] },
  { x: 'Papiertüten sind auch nicht besser für die Umwelt, sie brauchen viel Wasser und Energie. Ein Verbot bringt also wenig. — Ralf, 55',
    qs: [Q('Ist Ralf für ein Verbot?', ['Ja', 'Nein'], 1, 'Ein Verbot bringt also wenig', 'Yasak pek işe yaramaz diyor → hayır.')] }] },
{ n: 5, ad: 'Brief', tr: 'Mektupta boşluk', typ: 'gap', items: [
  { x: 'Liebe Frau Hartmann,\nvielen Dank [1] die schöne Zeit in Ihrem Deutschkurs. Ich habe sehr viel gelernt. Seit zwei Wochen arbeite ich jetzt in einem Hotel, [2] ich jeden Tag Deutsch sprechen muss. Am Anfang war es schwer, aber jetzt verstehe ich meine Kollegen schon viel [3]. Meine Chefin ist sehr nett und hilft mir, [4] ich etwas nicht weiß. Nächsten Monat mache ich die B1-Prüfung. Ich hoffe, ich [5] sie. Ich schreibe Ihnen, [6] ich das Ergebnis habe.\nViele Grüße\nAhmad',
    qs: [Q(null, ['für', 'über', 'zu'], 0, null, 'sich bedanken / Danke für + Akkusativ.'), Q(null, ['wo', 'wann', 'wie'], 0, null, 'Yer bildiren ilgi cümlesi: „in einem Hotel, wo …“'),
      Q(null, ['gut', 'besser', 'am besten'], 1, null, '„viel besser“ = çok daha iyi (karşılaştırma).'), Q(null, ['wenn', 'als', 'dass'], 0, null, '„wenn“ = -diğinde (her seferinde).'),
      Q(null, ['bestehe', 'bestehen', 'bestanden'], 0, null, '„ich hoffe, ich bestehe sie“: ich → bestehe.'), Q(null, ['sobald', 'bevor', 'damit'], 0, null, '„sobald“ = -er -mez. Sonucu alır almaz yazacak.')] }] }] },
s: [
  { t: 'Sie haben im Internet einen Tisch gekauft, aber er ist kaputt angekommen. Schreiben Sie an den Kundenservice.', p: ['Was haben Sie bestellt?', 'Was ist das Problem?', 'Was möchten Sie? (neuer Tisch oder Geld zurück)', 'Bitte um Antwort'],
    ex: 'Sehr geehrte Damen und Herren,\nam 3. März habe ich bei Ihnen einen Esstisch aus Holz bestellt (Bestellnummer 55102). Gestern ist der Tisch angekommen, aber leider ist ein Bein gebrochen, und die Tischplatte hat einen Kratzer. Bitte schicken Sie mir einen neuen Tisch. Wenn das nicht möglich ist, möchte ich mein Geld zurück. Bitte antworten Sie mir bald.\nMit freundlichen Grüßen\nMarco Rossi' },
  { t: 'Ihre Nachbarin, Frau Schulz, hat Sie zu ihrem 60. Geburtstag eingeladen. Sie können nicht kommen. Schreiben Sie ihr.', p: ['Dank für die Einladung', 'Warum können Sie nicht kommen?', 'Vorschlag für ein Treffen', 'Glückwünsche'],
    ex: 'Liebe Frau Schulz,\nvielen Dank für Ihre nette Einladung zu Ihrem 60. Geburtstag. Leider kann ich am Samstag nicht kommen, weil ich an diesem Tag arbeiten muss. Darf ich Sie nächste Woche zu einem Kaffee einladen? Vielleicht am Dienstagnachmittag? Ich wünsche Ihnen alles Gute zum Geburtstag und eine schöne Feier!\nHerzliche Grüße\nFatma Kaya' }],
p: { b1: ['Was machen Sie in Ihrer Freizeit?', 'Warum lernen Sie Deutsch?'],
  img: { f: 'arzt.jpg', by: 'Shixart1985', lic: 'CC BY 2.0' }, b2a: 'Hier sehen Sie ein Foto. Was sehen Sie auf dem Bild? Und wann waren Sie zuletzt beim Arzt?', b2: ['Was machen Sie, wenn Sie krank sind?', 'Ist ein Arztbesuch in Ihrem Heimatland anders?'],
  t3: 'Ein Freund aus Ihrem Kurs zieht am Samstag um. Planen Sie zusammen mit Ihrem Partner, wie Sie ihm helfen.', t3p: ['Wann treffen?', 'Auto und Kartons?', 'Essen und Trinken?', 'Nach dem Umzug?'],
  t3d: ['Du, Karim zieht am Samstag um. Wollen wir ihm helfen? Wann können wir uns treffen?', 'Super. Ich habe leider kein Auto. Hast du eins? Und wer bringt Kartons mit?', 'Wir müssen auch etwas essen. Sollen wir Pizza bestellen oder etwas kochen?', 'Und nach dem Umzug? Wollen wir mit Karim noch etwas zusammen machen?'] } }
];

/* ---------------- GOETHE B1 · SCHREIBEN MODÜL DENEMESİ (60 dk) ---------------- */
window.G_SMOD = [
{ ad: 'Modül denemesi 1',
  t1: { t: 'Sie waren am Wochenende auf der Hochzeit von Freunden. Ihr Freund Lukas konnte nicht kommen. Schreiben Sie Lukas eine E-Mail.', p: ['Beschreiben Sie: Wie war die Hochzeit?', 'Begründen Sie: Was hat Ihnen besonders gut gefallen?', 'Machen Sie einen Vorschlag für ein Treffen.'],
    ex: 'Lieber Lukas,\nschade, dass du am Samstag nicht bei der Hochzeit von Anna und Tim warst! Die Feier war wunderschön. Sie war in einem alten Bauernhaus auf dem Land, und es waren ungefähr hundert Gäste da. Besonders gut hat mir die Musik gefallen, weil eine Band live gespielt hat und alle bis spät in die Nacht getanzt haben. Ich habe viele Fotos gemacht. Hast du nächsten Freitag Zeit? Dann können wir zusammen essen gehen, und ich zeige dir die Bilder.\nViele Grüße\nSara' },
  t2: 'homeoffice',
  t3: { t: 'Ihr Kursleiter, Herr Neumann, hat Sie zu einem Ausflug mit dem Kurs eingeladen. Sie können nicht teilnehmen. Schreiben Sie Herrn Neumann eine E-Mail. Entschuldigen Sie sich höflich und berichten Sie, warum Sie nicht kommen können.',
    ex: 'Sehr geehrter Herr Neumann,\nvielen Dank für die Einladung zum Ausflug. Leider kann ich nicht mitkommen, weil meine Tochter an diesem Tag ein Schulfest hat. Das tut mir sehr leid. Ich wünsche Ihnen und dem Kurs viel Spaß!\nMit freundlichen Grüßen\nOmar Haddad' } },
{ ad: 'Modül denemesi 2',
  t1: { t: 'Sie sind vor einem Monat in eine neue Stadt umgezogen. Schreiben Sie Ihrer Freundin Anna eine E-Mail.', p: ['Beschreiben Sie: Wie ist Ihre neue Wohnung?', 'Begründen Sie: Warum gefällt Ihnen die Stadt (nicht)?', 'Machen Sie einen Vorschlag für einen Besuch.'],
    ex: 'Liebe Anna,\nseit einem Monat wohne ich jetzt in Freiburg. Meine neue Wohnung ist zwar klein, aber sehr hell und hat einen Balkon mit Blick auf die Berge. Die Stadt gefällt mir sehr gut, weil sie nicht so groß ist und man überall mit dem Fahrrad hinfahren kann. Außerdem sind die Menschen hier sehr freundlich. Möchtest du mich nicht im Mai besuchen? Dann können wir zusammen eine Wanderung im Schwarzwald machen. Ich freue mich auf deine Antwort!\nLiebe Grüße\nMaria' },
  t2: 'autofrei',
  t3: { t: 'Sie haben am Donnerstag einen Termin bei Ihrer Ärztin, Frau Dr. Keller. Sie können nicht kommen. Schreiben Sie an die Praxis. Entschuldigen Sie sich und bitten Sie um einen neuen Termin.',
    ex: 'Sehr geehrte Frau Dr. Keller,\nleider kann ich meinen Termin am Donnerstag um 10 Uhr nicht wahrnehmen, weil ich kurzfristig arbeiten muss. Bitte entschuldigen Sie. Könnten Sie mir einen neuen Termin in der nächsten Woche geben?\nMit freundlichen Grüßen\nIvan Petrov' } }
];

/* Lesen Teil 2 ve Teil 4, resmî biçimde (v161): 8 ilan (a–h) + X; bilgi metni + 3 Richtig/Falsch. Biçim: DTZ Modellsatz (Goethe-Institut, 2009); metinler özgün.
   Eski bölümler lEski'de durur: v161'den önce çözülmüş ya da yarım kalmış denemelerin cevapları onlara göre kayıtlıdır (dnBol, sinav2.js). */
const S = (q, a, tip) => ({ qs: [{ q, a, h: null, tip }] }), NIX = 'Keine passende Anzeige';
const T2 = (m, items) => ({ n: 2, ad: 'Anzeigen', tr: '8 ilan · hangisi kime uygun?', typ: 'anz', nix: 'X', intro: 'Welche Anzeige passt zu welcher Situation? Für eine Situation gibt es keine passende Anzeige (X).', m: [...m, NIX], items });
const T4 = (x, qs) => ({ n: 4, ad: 'Informationstext', tr: 'Bilgi metni · doğru mu yanlış mı?', items: [{ x, qs }] });
const YENI = [[
  T2(['Familienwanderung im Harz: Samstag, 9 Uhr ab Hauptbahnhof. Kinder fahren kostenlos mit.',
    'Gitarrenlehrer gibt Unterricht für Kinder ab 6 Jahren, nur am Vormittag.',
    'Computer leicht gemacht: E-Mails schreiben, im Internet suchen. Für alle, die noch nie am Computer gearbeitet haben.',
    'Ferienjob für Schüler ab 15: Regale einräumen im Supermarkt, drei Wochen im Juli.',
    'Sozialkaufhaus „Zweite Chance“ holt gut erhaltene Möbel kostenlos bei Ihnen ab.',
    'Programmieren für Fortgeschrittene: Java und Python, 10 Abende. Vorkenntnisse nötig.',
    'Mieterverein: Beratung zu Mietvertrag und Nebenkosten, montags und mittwochs 16–19 Uhr.',
    'Schöne Zweizimmerwohnung mit Balkon in ruhiger Lage zu vermieten. Hausverwaltung Schmidt.'], [
    S('Frau Aziz ist 60 und möchte lernen, wie man E-Mails schreibt.', 2, 'Hiç bilgisayar kullanmamış kişiler için kurs. „Fortgeschrittene“ = ileri seviye, o ona uymaz.'),
    S('Der Vermieter von Herrn Popov möchte plötzlich viel mehr Geld für Heizung und Wasser.', 6, '„Nebenkosten“ = yan giderler (ısınma, su). „Beratung“ = danışmanlık.'),
    S('Jonas (16) möchte im Sommer Geld verdienen.', 3, '15 yaşından büyük öğrenciler için tatil işi.'),
    S('Die Tochter von Frau Lim möchte Gitarre lernen. Sie ist bis 15 Uhr in der Schule.', 8, 'Gitar ilanı var, ama ders yalnız sabahları („nur am Vormittag“). Bu yüzden uygun ilan yok.'),
    S('Familie Koch hat neue Möbel gekauft. Die alten sind noch gut, sie möchte sie weggeben.', 4, '„abholen“ = gelip almak: eski mobilyaları evden ücretsiz alıyorlar.')]),
  T4(`Paketstation: So holen Sie Ihr Paket ab

Was ist eine Paketstation?
An der Paketstation können Sie Ihre Pakete rund um die Uhr abholen, auch an Sonn- und Feiertagen. Sie bezahlen dafür nichts extra.
Anmeldung
Melden Sie sich zuerst im Internet oder in einer Filiale an. Sie bekommen dann eine Kundennummer. Diese Nummer schreiben Sie bei jeder Bestellung in Ihre Adresse.
Abholung
Wenn Ihr Paket da ist, schicken wir Ihnen eine Nachricht auf Ihr Handy. Darin steht ein Code mit vier Zahlen. Geben Sie den Code an der Station ein, dann öffnet sich das Fach. Eine andere Person darf das Paket für Sie abholen, wenn sie den Code hat.
Wichtig
Das Paket bleibt sieben Tage in der Station. Danach geht es an den Absender zurück. Sehr große Pakete passen nicht in die Fächer. Diese bekommen Sie in der nächsten Filiale. Dort brauchen Sie Ihren Ausweis.`, [
    RF('Auch am Sonntag kann man ein Paket an der Station abholen.', 0, 'rund um die Uhr abholen, auch an Sonn- und Feiertagen', '„rund um die Uhr“ = günün 24 saati.'),
    RF('Man muss sein Paket immer selbst abholen.', 1, 'Eine andere Person darf das Paket für Sie abholen', 'Kodu bilen başka biri de alabiliyor.'),
    RF('Nach sieben Tagen kommt das Paket in die nächste Filiale.', 1, 'Danach geht es an den Absender zurück', '„Absender“ = gönderen. Şubeye giden, yalnız çok büyük paketler.')])], [
  T2(['Sprachcafé: Jeden Mittwoch um 18 Uhr treffen sich Deutsche und Zugewanderte zum Plaudern. Kostenlos, ohne Anmeldung.',
    'Seniorenheim Lindenhof: Freie Zimmer mit Balkon, Besuch jederzeit möglich.',
    'Pflegedienst Sonne: Wir pflegen kranke und ältere Menschen in ihrer eigenen Wohnung.',
    'Tanzschule Rhythmus: Kurse für Kinder, montags bis freitags 15–17 Uhr.',
    'Malermeister Koch: Wände, Decken, Türen, sauber und preiswert.',
    'Übersetzungsbüro Klar: Wir übersetzen Ihre Zeugnisse und Dokumente.',
    'Kunstkurs: Malen mit Öl für Erwachsene, samstags 10–13 Uhr.',
    'Flohmarkt für Babysachen: Sonntag, 10–14 Uhr im Gemeindehaus. Kleidung, Spielzeug, Kinderwagen.'], [
    S('Frau Moreno spricht schon gut Deutsch, hat aber keine deutschen Freunde.', 0, '„plaudern“ = sohbet etmek: hem konuşma hem insan tanıma.'),
    S('Herr Tran zieht in eine neue Wohnung. Die Wände sind sehr schmutzig.', 4, '„Malermeister“ = boyacı ustası. „Kunstkurs“ resim kursu, duvar boyamıyor.'),
    S('Elena und ihr Mann möchten zusammen tanzen lernen.', 8, 'Dans okulu var, ama yalnız çocuklar için. Bu yüzden uygun ilan yok.'),
    S('Der Vater von Herrn Weiß ist krank. Er braucht Hilfe, möchte aber zu Hause bleiben.', 2, '„in ihrer eigenen Wohnung“ = kendi evinde bakım. „Seniorenheim“ huzurevi.'),
    S('Familie Sahin bekommt ein Kind und möchte nicht viel Geld ausgeben.', 7, '„Flohmarkt“ = bit pazarı: ikinci el bebek eşyası.')]),
  T4(`Richtig heizen und lüften: Tipps für Mieter

Warum ist Lüften wichtig?
Beim Kochen, Duschen und Schlafen entsteht viel feuchte Luft. Wenn sie in der Wohnung bleibt, kann an den Wänden Schimmel wachsen. Schimmel ist schlecht für die Gesundheit.
So lüften Sie richtig
Öffnen Sie die Fenster mehrmals am Tag für fünf bis zehn Minuten ganz. Stellen Sie die Heizung in dieser Zeit aus. Lassen Sie die Fenster im Winter nicht stundenlang ein wenig offen. Das kostet viel Energie, und die Wände werden kalt.
So heizen Sie richtig
Im Wohnzimmer sind 20 Grad genug, im Schlafzimmer reichen 17 Grad. Machen Sie die Heizung nicht ganz aus, wenn Sie zur Arbeit gehen. Stellen Sie große Möbel nicht direkt an kalte Wände.
Schimmel entdeckt?
Informieren Sie sofort Ihren Vermieter, am besten schriftlich, und machen Sie Fotos.`, [
    RF('Man soll die Fenster im Winter den ganzen Tag ein bisschen offen lassen.', 1, 'Lassen Sie die Fenster im Winter nicht stundenlang ein wenig offen', '„stundenlang“ = saatlerce. Doğrusu: kısa süre ama tamamen açmak.'),
    RF('Das Schlafzimmer darf kälter sein als das Wohnzimmer.', 0, 'im Schlafzimmer reichen 17 Grad', 'Oturma odası 20, yatak odası 17 derece. „reichen“ = yetmek.'),
    RF('Wenn man Schimmel findet, soll man dem Vermieter Bescheid sagen.', 0, 'Informieren Sie sofort Ihren Vermieter', '„Bescheid sagen“ = „informieren“ = haber vermek.')])]];
window.DTZ_DN.forEach((D, i) => { D.lEski = D.l; D.l = { ...D.l, teile: D.l.teile.map(t => YENI[i].find(y => y.n === t.n) || t) }; });
})();

/* ---------------- Goethe B2 / C1 · Schreiben modül denemesi (2 görev · 75 dk) ----------------
   Resmî yapı (Goethe-Institut örnek görevleri): B2 → forum yazısı ≈150 + mesaj ≈100 kelime; C1 → forum yazısı ≈230 + mesaj ≈120 kelime; toplam 75 dk.
   Görevler bu uygulama için yazıldı; resmî sınav sorusu değildir. */
window.G_SMOD_ADV = {
b2: { ad: 'Goethe B2 · Schreiben', min: 75, tasks: [
  { ad: 'Teil 1 · Forumsbeitrag', goal: 150, min: 50, kind: 'forum',
    t: 'In einem Online-Forum wird diskutiert: „Ein Kind mit acht Jahren braucht kein eigenes Smartphone. Es sollte lieber draußen spielen.“ Schreiben Sie einen Forumsbeitrag (circa 150 Wörter).',
    p: ['Ihre Meinung zum Thema', 'Gründe für Ihre Meinung', 'Erfahrungen aus Ihrem Umfeld', 'eine mögliche Alternative'],
    ex: 'Die Frage, ob Grundschulkinder ein eigenes Smartphone brauchen, wird in vielen Familien heftig diskutiert. Meiner Meinung nach ist ein eigenes Gerät in diesem Alter noch nicht nötig. Zum einen fällt es kleinen Kindern schwer, ihre Bildschirmzeit selbst zu begrenzen. Zum anderen sind sie im Internet Gefahren ausgesetzt, die sie noch nicht richtig einschätzen können. In meinem Bekanntenkreis habe ich beobachtet, dass Kinder mit Smartphone seltener draußen spielen und sich schlechter konzentrieren. Allerdings verstehe ich auch die Eltern, die ihr Kind auf dem Schulweg erreichen möchten. Für diesen Fall gibt es eine gute Alternative: ein einfaches Handy, mit dem man nur telefonieren und Nachrichten schicken kann. Damit ist das Kind erreichbar, ohne den ganzen Tag online zu sein. Außerdem lernt es so schrittweise, verantwortungsvoll mit Technik umzugehen. Insgesamt bin ich überzeugt, dass ein eigenes Smartphone erst ab etwa zwölf Jahren sinnvoll ist, wenn die Eltern es gemeinsam mit dem Kind einrichten.' },
  { ad: 'Teil 2 · Nachricht', goal: 100, min: 25, kind: 'formal',
    t: 'Ihre Kursleiterin, Frau Dr. Busch, hat Sie gebeten, beim Sommerfest des Sprachinstituts die Getränke zu organisieren. An diesem Wochenende sind Sie jedoch verreist. Schreiben Sie Frau Dr. Busch eine Nachricht (circa 100 Wörter).',
    p: ['sich höflich entschuldigen', 'die eigene Situation erklären', 'einen Vorschlag machen, wie Sie trotzdem helfen können'],
    ex: 'Sehr geehrte Frau Dr. Busch,\nvielen Dank für Ihr Vertrauen und Ihre Anfrage, beim Sommerfest die Getränke zu organisieren. Leider muss ich Ihnen absagen, denn ich bin an diesem Wochenende auf der Hochzeit meiner Cousine in Hamburg. Die Reise war schon lange geplant, deshalb kann ich sie nicht verschieben. Trotzdem würde ich gern helfen: Ich könnte in der Woche davor die Getränke bestellen und die Lieferung mit dem Getränkemarkt absprechen. Außerdem habe ich einen Kollegen gefragt, ob er am Tag selbst die Ausgabe übernimmt, und er hat zugesagt. Ich hoffe, dass Ihnen diese Lösung hilft.\nMit freundlichen Grüßen\nAyla Demir' }] },
c1: { ad: 'Goethe C1 · Schreiben', min: 75, tasks: [
  { ad: 'Teil 1 · Forumsbeitrag', goal: 230, min: 50, kind: 'forum',
    t: 'In einem Diskussionsforum zum Thema Arbeit lesen Sie: „Mit einer Vier-Tage-Woche wären die Beschäftigten zufriedener und genauso produktiv.“ Schreiben Sie einen Forumsbeitrag (circa 230 Wörter).',
    p: ['Stellung nehmen', 'Vor- und Nachteile für Beschäftigte und Unternehmen abwägen', 'auf Folgen für bestimmte Branchen eingehen', 'eigene Erfahrungen oder Beispiele nennen'],
    ex: 'Die Forderung nach einer Vier-Tage-Woche hat in den letzten Jahren deutlich an Zustimmung gewonnen, und ich halte sie grundsätzlich für einen Schritt in die richtige Richtung. Wer nur vier Tage arbeitet, hat mehr Zeit für Familie, Erholung und Weiterbildung. Erfahrungen aus Pilotprojekten deuten darauf hin, dass ausgeruhte Beschäftigte konzentrierter arbeiten, seltener krank sind und dem Unternehmen länger treu bleiben. Gerade in Zeiten des Fachkräftemangels kann dies ein entscheidender Vorteil bei der Suche nach Personal sein.\nAllerdings darf man die Schwierigkeiten nicht unterschätzen. In Branchen wie der Pflege, dem Einzelhandel oder dem öffentlichen Nahverkehr muss der Betrieb an sechs oder sieben Tagen laufen. Dort würde eine kürzere Woche zusätzliches Personal erfordern, das schon heute fehlt. Für kleine Betriebe könnten die Kosten außerdem eine erhebliche Belastung darstellen.\nIn meinem eigenen Umfeld habe ich erlebt, wie eine Freundin in einer Softwarefirma auf vier Tage umgestellt hat. Sie berichtet, dass Besprechungen kürzer und effizienter geworden sind, weil alle wissen, dass die Zeit knapp ist. Gleichzeitig gibt sie zu, dass an manchen Tagen der Druck spürbar gestiegen ist, weil dieselbe Arbeit in weniger Stunden erledigt werden muss. Eine Verkürzung der Arbeitszeit ist also nur dann ein Gewinn, wenn auch die Abläufe im Unternehmen kritisch überprüft werden.\nInsgesamt bin ich der Ansicht, dass es keine Einheitslösung geben sollte. Sinnvoll wären flexible Modelle, die je nach Branche ausgehandelt werden. Wo es möglich ist, sollte die Vier-Tage-Woche erprobt werden; wo nicht, könnten andere Formen der Entlastung, etwa zusätzliche Urlaubstage, einen Ausgleich schaffen.' },
  { ad: 'Teil 2 · Nachricht', goal: 120, min: 25, kind: 'formal',
    t: 'Sie sollen am kommenden Montag einem wichtigen Kunden ein Angebot präsentieren. Ihre Abteilungsleiterin, Frau Lorenz, hat Ihnen heute zusätzlich die Auswertung einer Kundenumfrage übertragen. Schreiben Sie Frau Lorenz eine Nachricht (circa 120 Wörter).',
    p: ['das Problem beschreiben', 'eine Lösung vorschlagen', 'um eine Entscheidung bitten'],
    ex: 'Sehr geehrte Frau Lorenz,\nvielen Dank für Ihre Nachricht von heute Morgen. Selbstverständlich übernehme ich gern die Auswertung der Kundenumfrage. Allerdings möchte ich Sie auf ein zeitliches Problem hinweisen: Am kommenden Montag präsentiere ich unser Angebot bei der Firma Berger, und die Vorbereitung wird mich bis Freitag vollständig in Anspruch nehmen. Wenn ich beide Aufgaben parallel bearbeite, kann ich die gewohnte Qualität nicht garantieren. Ich schlage daher vor, die Auswertung bis Mittwoch nächster Woche zu verschieben. Alternativ könnte Herr Kaya, der die Umfrage mit vorbereitet hat, die ersten Ergebnisse zusammenfassen, und ich ergänze sie nach der Präsentation. Könnten Sie mir bitte bis morgen Mittag mitteilen, welche Lösung Sie bevorzugen?\nMit freundlichen Grüßen\nDeniz Arslan' }] }
};
