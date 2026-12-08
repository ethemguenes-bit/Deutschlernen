// B1 mini denemeleri. "=deneme|ad" · "h|başlık" dinleme, "l|başlık" okuma · "> metin" · "?soru|doğru|yanlış|yanlış" (doğru hep ilk yazılır, uygulama karıştırır).
// Yeni deneme eklerken 2 dinleme + 2 okuma metni yaz. Metinler bu uygulama için yazıldı; resmî sınav sorusu değildir.
window.SINAV_B1 = `
=1|Deneme 1
h|Nachricht auf der Mailbox
> Guten Tag, Frau Yilmaz, hier ist die Zahnarztpraxis Doktor Berger. Sie haben am Dienstag um neun Uhr einen Termin bei uns. Leider ist Frau Doktor Berger die ganze Woche krank. Wir können Ihnen nächsten Montag um halb elf oder nächsten Mittwoch um sechzehn Uhr anbieten. Bitte rufen Sie uns bis Freitagmittag zurück und sagen Sie uns, welcher Termin Ihnen passt. Wenn Sie starke Schmerzen haben, gehen Sie bitte zu unserer Vertretung, Doktor Klein in der Gartenstraße.
?Warum ruft die Praxis an?|Der Termin am Dienstag fällt aus.|Frau Yilmaz hat ihren Termin vergessen.|Die Praxis zieht in die Gartenstraße um.
?Wann könnte Frau Yilmaz kommen?|Am Montag um 10:30 Uhr|Am Montag um 11:30 Uhr|Am Mittwoch um 6:00 Uhr
?Was soll Frau Yilmaz bis Freitagmittag tun?|Die Praxis anrufen|Zu Doktor Klein gehen|Ein Rezept abholen
h|Durchsage am Bahnhof
> Achtung auf Gleis fünf. Der Regionalexpress nach Koblenz, planmäßige Abfahrt vierzehn Uhr zwölf, fällt heute wegen eines technischen Problems aus. Reisende nach Koblenz nehmen bitte den Ersatzbus. Er fährt um vierzehn Uhr dreißig vor dem Hauptausgang ab. Ihre Fahrkarten gelten auch im Bus. Fahrräder können im Bus leider nicht mitgenommen werden. Der nächste Zug nach Koblenz fährt um fünfzehn Uhr zwölf von Gleis drei.
?Was ist das Problem?|Der Zug um 14:12 Uhr fährt nicht.|Der Zug um 14:12 Uhr hat Verspätung.|Der Zug um 14:12 Uhr fährt von Gleis drei.
?Was gilt für den Ersatzbus?|Man braucht keine neue Fahrkarte.|Man kann sein Fahrrad mitnehmen.|Er fährt von Gleis fünf ab.
?Was macht am besten eine Person mit Fahrrad?|Sie wartet auf den Zug um 15:12 Uhr.|Sie nimmt den Bus um 14:30 Uhr.|Sie kauft am Hauptausgang eine Karte.
l|E-Mail von der Hausverwaltung
> Liebe Mieterinnen und Mieter, vom 3. bis 7. März werden in unserem Haus die Heizungen erneuert. Die Arbeiter kommen täglich zwischen 8 und 16 Uhr und müssen in jede Wohnung. An welchem Tag sie zu Ihnen kommen, steht auf der Liste im Treppenhaus.
> Bitte sorgen Sie dafür, dass an diesem Tag jemand zu Hause ist. Wenn das nicht möglich ist, können Sie Ihren Schlüssel am Abend vorher beim Hausmeister abgeben. Stellen Sie bitte vorher alle Möbel weg, die vor den Heizungen stehen.
> Während der Arbeiten gibt es keine Heizung, warmes Wasser haben Sie aber wie gewohnt. Wer kleine Kinder hat, kann sich bei uns kostenlos ein elektrisches Heizgerät ausleihen. Mit freundlichen Grüßen, Ihre Hausverwaltung
?Wie erfahren die Mieter ihren genauen Termin?|Sie lesen ihn im Treppenhaus.|Der Hausmeister ruft sie an.|Er steht in dieser E-Mail.
?Was sollen Mieter tun, die an dem Tag nicht zu Hause sind?|Den Schlüssel beim Hausmeister abgeben|Einen neuen Termin vereinbaren|Die Arbeiter am Abend hereinlassen
?Was stimmt für die Zeit der Arbeiten?|Das warme Wasser funktioniert.|Alle Mieter bekommen ein Heizgerät.|Familien bezahlen weniger Miete.
l|Zeitungsartikel: Das Reparatur-Café
> Seit zwei Jahren treffen sich jeden ersten Samstag im Monat Menschen im Gemeindehaus, um kaputte Dinge zu reparieren. Die Idee hatte Petra Lang, eine pensionierte Lehrerin. „Meine Kaffeemaschine ging kaputt, und im Geschäft sagte man mir, eine neue sei billiger als die Reparatur. Das hat mich geärgert“, erzählt sie.
> Heute helfen zwölf Freiwillige, darunter Elektriker, Schneiderinnen und Studenten. Die Hilfe kostet nichts, man bezahlt nur die Ersatzteile. Wer möchte, kann etwas Geld für Kaffee und Kuchen geben.
> Am Anfang kamen vor allem ältere Leute. Inzwischen sind auch viele Familien dabei. Wichtig ist Petra Lang, dass die Besucher nicht einfach ihr Gerät abgeben, sondern mitmachen und etwas lernen. Im Herbst soll ein zweiter Termin im Monat dazukommen, denn die Wartezeiten sind lang geworden.
?Warum hat Petra Lang das Café gegründet?|Sie wollte ein Gerät nicht einfach wegwerfen.|Sie suchte nach der Schule eine bezahlte Arbeit.|Sie wollte billige Kaffeemaschinen verkaufen.
?Was müssen die Besucher bezahlen?|Die Ersatzteile|Die Arbeitszeit|Den Kuchen
?Was ist für den Herbst geplant?|Das Café öffnet öfter.|Das Café zieht um.|Es kommen mehr Lehrer.
=2|Deneme 2
h|Nachricht von einer Kollegin
> Hallo Murat, hier ist Sabine aus dem Büro. Du, ich habe eine Bitte. Ich sollte morgen die Frühschicht machen, aber mein Sohn hat Fieber und darf nicht in den Kindergarten. Könntest du meine Schicht übernehmen? Dafür arbeite ich am Samstag für dich, dann hast du das ganze Wochenende frei. Den Chef habe ich schon gefragt, er ist einverstanden. Schick mir bitte bis heute Abend um acht eine Nachricht. Anrufen geht nicht so gut, weil mein Sohn dann schläft. Danke dir!
?Warum kann Sabine morgen nicht arbeiten?|Ihr Kind ist krank.|Sie hat Fieber.|Der Kindergarten ist geschlossen.
?Was bietet Sabine Murat an?|Sie übernimmt seine Arbeit am Samstag.|Sie kocht für ihn am Wochenende.|Sie passt am Wochenende auf seinen Sohn auf.
?Wie soll Murat antworten?|Er soll eine Nachricht schreiben.|Er soll nach acht Uhr anrufen.|Er soll dem Chef Bescheid geben.
h|Veranstaltungstipps im Radio
> Und nun unsere Tipps fürs Wochenende. Am Samstag feiert die Stadtbibliothek ihren fünfzigsten Geburtstag. Ab zehn Uhr gibt es Lesungen für Kinder, am Abend spielt eine Jazzband. Der Eintritt ist frei, aber für das Konzert brauchen Sie eine kostenlose Karte, die Sie im Internet reservieren können. Am Sonntag findet dann auf dem Marktplatz der große Flohmarkt statt, allerdings nicht wie sonst um acht, sondern erst um neun Uhr. Und denken Sie an einen Regenschirm: Der Samstag bleibt trocken, aber am Sonntag kann es nachmittags regnen.
?Was braucht man für das Konzert?|Eine Reservierung aus dem Internet|Eine Eintrittskarte für zehn Euro|Einen Bibliotheksausweis
?Wann beginnt der Flohmarkt diesmal?|Um 9 Uhr|Um 8 Uhr|Um 10 Uhr
?Wie wird das Wetter?|Am Sonntag ist Regen möglich.|Am Samstag regnet es am Abend.|Es bleibt das ganze Wochenende trocken.
l|E-Mail vom Sportverein
> Liebe Mitglieder, viele von euch haben sich längere Öffnungszeiten gewünscht. Deshalb ist unser Fitnessraum ab dem 1. Oktober auch sonntags von 9 bis 14 Uhr geöffnet.
> Neu im Programm ist ein Schwimmkurs für Erwachsene. Er findet donnerstags um 19 Uhr statt und dauert zehn Wochen. Für Mitglieder kostet er 40 Euro, für alle anderen 75 Euro. Bitte meldet euch bis zum 20. September im Büro an. Es gibt nur zwölf Plätze.
> Noch etwas: In letzter Zeit lagen oft Handtücher und Flaschen im Umkleideraum herum. Was wir am Monatsende noch finden, geben wir ab sofort an eine soziale Einrichtung weiter. Sportliche Grüße, euer Vorstand
?Was ändert sich im Oktober?|Man kann auch am Sonntag trainieren.|Der Mitgliedsbeitrag wird teurer.|Der Fitnessraum schließt abends früher.
?Was stimmt für den Schwimmkurs?|Auch Nichtmitglieder können teilnehmen.|Er ist für Mitglieder kostenlos.|Er ist für Kinder und Erwachsene.
?Was passiert mit vergessenen Sachen?|Sie werden verschenkt.|Sie liegen im Büro.|Sie kommen in den Müll.
l|Zeitungsartikel: Mit dem Rad zur Arbeit
> Die Firma Holzmann hat vor einem Jahr ein Experiment begonnen: Wer mindestens drei Tage pro Woche mit dem Fahrrad zur Arbeit kommt, bekommt zwei zusätzliche Urlaubstage im Jahr. Von 180 Angestellten machen inzwischen 95 mit.
> „Zuerst ging es uns nur um die Parkplätze, denn wir hatten viel zu wenige“, sagt Personalchefin Anke Roth. „Dann haben wir gemerkt, dass unsere Mitarbeiter auch seltener krank sind.“ Die Firma hat nun Duschen eingebaut und einen sicheren Raum für die Räder.
> Nicht alle sind zufrieden. Markus Feld wohnt vierzig Kilometer entfernt: „Für mich ist das unmöglich. Ich finde es ungerecht.“ Die Firma sucht jetzt nach einer Lösung für Mitarbeiter mit langem Weg, zum Beispiel für Leute, die Bus und Bahn benutzen.
?Warum hat die Firma das Experiment begonnen?|Es gab nicht genug Parkplätze.|Viele Mitarbeiter waren krank.|Die Mitarbeiter wollten mehr Urlaub.
?Was bekommen die Radfahrer?|Mehr freie Tage|Ein neues Fahrrad|Mehr Geld
?Warum ist Markus Feld unzufrieden?|Er wohnt zu weit weg.|Er findet keinen Parkplatz.|Er darf nicht Bus fahren.
=3|Deneme 3
h|Nachricht von der Werkstatt
> Guten Tag, Herr Demir, Autohaus Schneider hier. Wir haben uns Ihren Wagen angesehen. Die Bremsen sind in Ordnung, aber die Batterie ist alt und sollte ausgetauscht werden. Das kostet mit Einbau hundertvierzig Euro. Ohne Ihre Zustimmung machen wir das natürlich nicht. Rufen Sie uns deshalb bitte heute noch bis achtzehn Uhr an. Wenn Sie einverstanden sind, können Sie das Auto morgen ab Mittag abholen. Bringen Sie bitte den Fahrzeugschein mit, der fehlt uns noch.
?Was ist am Auto nicht in Ordnung?|Die Batterie|Die Bremsen|Der Motor
?Warum soll Herr Demir heute anrufen?|Er muss der Reparatur zustimmen.|Er muss die Rechnung bezahlen.|Er muss einen neuen Termin machen.
?Was soll Herr Demir mitbringen?|Ein Dokument|Bargeld|Die alte Batterie
h|Ansage im Kaufhaus
> Liebe Kundinnen und Kunden, wir begrüßen Sie herzlich in unserem Haus. Nur heute erhalten Sie in der Schuhabteilung im zweiten Stock zwanzig Prozent Rabatt auf alle Winterschuhe. Für Kinderschuhe gilt das Angebot leider nicht. Müde vom Einkaufen? In unserem Restaurant im vierten Stock bekommen Sie bis siebzehn Uhr zu jedem Stück Kuchen einen Kaffee gratis. Bitte beachten Sie: Die Rolltreppe zum vierten Stock wird gerade repariert. Benutzen Sie bitte den Aufzug neben der Information.
?Was ist heute billiger?|Winterschuhe für Erwachsene|Alle Kinderschuhe|Alle Schuhe im Haus
?Was bekommt man im Restaurant kostenlos?|Einen Kaffee, wenn man Kuchen kauft|Ein Stück Kuchen nach 17 Uhr|Ein Mittagessen
?Wie kommt man ins Restaurant?|Mit dem Aufzug|Mit der Rolltreppe|Durch die Schuhabteilung
l|E-Mail von der Volkshochschule
> Sehr geehrte Frau Arslan, vielen Dank für Ihre Anmeldung zum Deutschkurs B2. Leider ist der Vormittagskurs, für den Sie sich interessieren, schon voll. Wir haben Sie auf die Warteliste gesetzt.
> Im Abendkurs, der am 15. September beginnt, haben wir noch drei freie Plätze. Er findet montags und mittwochs von 18 bis 21 Uhr statt und kostet genauso viel wie der Vormittagskurs. Falls Sie wechseln möchten, antworten Sie bitte bis zum 1. September auf diese E-Mail.
> Bitte beachten Sie außerdem, dass Sie für den Kurs ein B1-Zertifikat brauchen. Wenn Sie keines haben, können Sie bei uns jeden Freitag einen Einstufungstest machen. Dafür müssen Sie sich nicht anmelden. Mit freundlichen Grüßen, Jana Weiß
?Warum schreibt die Volkshochschule?|Im gewünschten Kurs ist kein Platz mehr.|Frau Arslan hat ihren Test nicht bestanden.|Der Vormittagskurs wird teurer.
?Was muss Frau Arslan tun, wenn sie abends lernen will?|Eine E-Mail schreiben|Mehr Geld bezahlen|Am 15. September anrufen
?Was stimmt für den Einstufungstest?|Man kann einfach hingehen.|Alle Teilnehmer müssen ihn machen.|Man muss sich online anmelden.
l|Zeitungsartikel: Oma auf Zeit
> Viele Familien in der Stadt haben keine Großeltern in der Nähe. Gleichzeitig gibt es ältere Menschen, die sich einsam fühlen. Der Verein „Brücke“ bringt beide zusammen. Rund sechzig „Leihomas“ und „Leihopas“ besuchen einmal pro Woche eine Familie, spielen mit den Kindern oder holen sie von der Schule ab.
> Geld bekommen sie dafür nicht, nur die Fahrkarten werden bezahlt. „Ich wollte in der Rente wieder gebraucht werden“, sagt Hannelore Vogt, 68. „Jetzt habe ich zwei Enkel mehr.“
> Bevor es losgeht, lernen sich beide Seiten im Büro des Vereins kennen. Danach gibt es eine Probezeit von vier Wochen. Meistens klappt es gut. Dem Verein fehlen allerdings Männer: Nur jeder zehnte Freiwillige ist ein „Leihopa“.
?Was machen die Freiwilligen?|Sie verbringen Zeit mit Kindern.|Sie besuchen einsame alte Menschen.|Sie arbeiten als Lehrer in der Schule.
?Warum macht Hannelore Vogt mit?|Sie möchte eine Aufgabe haben.|Sie braucht mehr Geld.|Ihre Enkel wohnen weit weg.
?Was wünscht sich der Verein?|Mehr Männer|Eine längere Probezeit|Ein größeres Büro
`;
