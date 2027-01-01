/* Goethe B1 Sprechen modül denemesi: içerik (v179). Ekranlar: goethesprech.js.
   Metinler bu uygulama için yapay zekâ ile yazıldı; resmî sınav sorusu değildir, öğretmen ya da uzman incelemesi yapılmadı.
   Biçim: Goethe-Institut, B1 Modellsatz ve Übungssatz (Kandidatenblätter, Hinweise zur Moderation, Sprechen – Bewertung).
   t1: { t: durum, h: başlık, p: 4 madde + …, d: [[partnerin cümlesi, örnek cevabın], …] }
   th: iki konu { thema, u: alt başlık, tr, s: 5 slayt örneği, f: [[kim, soru, örnek cevap], …] } (kim: 1 = partner, 0 = sınav görevlisi)
   pr: partnerin sunumu { thema, tr, s: 5 slayt, rm: örnek geri bildirim, q: örnek soru, a: partnerin genel cevabı } */
window.GOETHE_SP = [
{ ad: 'Set 1', w: 'Lena',
  t1: { h: 'Kochabend planen', tr: 'Kursta yemek akşamı',
    t: 'Ihr Deutschkurs geht bald zu Ende. Sie möchten vorher mit der ganzen Gruppe einen Abend lang zusammen kochen und essen. Jeder soll etwas aus seinem Land kennenlernen. Planen Sie den Abend gemeinsam.',
    p: ['Wann? (Tag, Uhrzeit)', 'Wo kochen? (Kursraum, zu Hause, …)', 'Was kochen? Wer kauft ein?', 'Was machen wir nach dem Essen?', '…'],
    d: [
      ['Hallo! Ich finde die Idee mit dem Kochabend super. Wann sollen wir das machen? Unter der Woche haben viele abends wenig Zeit.', 'Dann schlage ich den Samstag vor. Wir könnten um 17 Uhr anfangen, dann haben wir genug Zeit zum Kochen.'],
      ['Ja, das passt mir. Und wo kochen wir? Meine Wohnung ist leider zu klein für zwölf Leute.', 'Wie wäre es mit der Küche im Gemeindezentrum? Dort ist viel Platz. Ich kann morgen anrufen und fragen, was sie kostet.'],
      ['Gut, dann klären wir das so. Was wollen wir kochen? Denk bitte daran, dass zwei Leute im Kurs kein Fleisch essen.', 'Ich finde, jede Gruppe sollte ein Gericht ohne Fleisch machen. Ich könnte gefüllte Weinblätter mit Reis zeigen. Was möchtest du kochen?'],
      ['Ich mache einen Kartoffelsalat. Aber wer kauft ein, und wie bezahlen wir alles?', 'Am besten gibt jeder acht Euro. Ich kaufe das Gemüse ein. Könntest du dich um die Getränke kümmern?'],
      ['Gut, dann ist das auch geklärt. Hast du eine Idee, was wir nach dem Essen machen können?', 'Jeder könnte ein Lied aus seinem Land mitbringen, und wir hören zusammen Musik. Und danach räumen alle gemeinsam auf.'],
      ['Schön! Dann haben wir fast alles. Kannst du noch einmal kurz sagen, was wir jetzt geplant haben?', 'Also: Wir treffen uns am Samstag um 17 Uhr im Gemeindezentrum. Ich kaufe Gemüse, du bringst die Getränke mit, und jeder zahlt acht Euro. Ich schreibe heute noch eine Nachricht an alle.']] },
  th: [
    { id: 'auto', thema: 'Mit dem Auto oder mit Bus und Bahn?', u: 'Brauchen wir noch ein eigenes Auto?', tr: 'Araba mı, toplu taşıma mı?', s: [
      'Ich möchte Ihnen heute mein Thema vorstellen: „Mit dem Auto oder mit Bus und Bahn?“ Zuerst erzähle ich von meinen eigenen Erfahrungen. Danach spreche ich über die Situation in meinem Heimatland. Dann nenne ich Vor- und Nachteile, und am Ende sage ich meine Meinung.',
      'Ich selbst habe kein Auto. Ich fahre jeden Morgen mit der Straßenbahn zur Arbeit. Das dauert ungefähr eine halbe Stunde, und in dieser Zeit lese ich oder höre Musik. Nur beim Einkaufen ist es manchmal schwierig, weil die Taschen schwer sind.',
      'In der Türkei ist es in großen Städten ähnlich. In Istanbul fahren sehr viele Menschen mit der Metro oder mit dem Schiff, denn auf den Straßen gibt es oft Stau. In den Dörfern sieht es anders aus. Dort fährt der Bus nur selten, deshalb brauchen viele Familien ein Auto.',
      'Ein großer Vorteil von Bus und Bahn ist, dass man die Umwelt schützt. Außerdem muss man keinen Parkplatz suchen. Ein Nachteil ist, dass die Züge oft Verspätung haben. Mit dem Auto ist man freier, aber Benzin und Versicherung sind teuer. Meiner Meinung nach braucht man in der Stadt kein eigenes Auto. Auf dem Land ist das anders.',
      'Damit bin ich am Ende meiner Präsentation. Ich hoffe, sie war interessant für Sie. Vielen Dank, dass Sie mir zugehört haben. Jetzt beantworte ich gern Ihre Fragen.'],
      f: [[1, 'Danke, das war sehr interessant. Ich fahre auch oft mit der Bahn. Was machst du, wenn du etwas Großes transportieren musst, zum Beispiel einen Schrank?', 'Dann frage ich einen Freund, der ein Auto hat. Oder ich leihe mir für ein paar Stunden ein Auto. Das ist billiger als ein eigenes.'],
        [0, 'Vielen Dank. Ich habe auch eine Frage: Was müsste sich ändern, damit mehr Menschen mit Bus und Bahn fahren?', 'Ich denke, die Tickets müssten billiger sein. Und auf dem Land sollten die Busse öfter fahren, auch am Abend und am Wochenende.']] },
    { id: 'kochen', thema: 'Selbst kochen oder fertig kaufen?', u: 'Was kommt bei uns auf den Tisch?', tr: 'Evde yemek mi, hazır yemek mi?', s: [
      'Mein Thema heute ist „Selbst kochen oder fertig kaufen?“. Ich beginne mit meiner persönlichen Situation. Dann berichte ich von meinem Heimatland. Danach spreche ich über Vor- und Nachteile und sage, was ich darüber denke.',
      'In meiner Familie kochen wir fast jeden Tag. Meistens koche ich am Sonntag eine große Suppe, die für zwei Tage reicht. Aber wenn ich spät von der Arbeit komme, kaufe ich auch manchmal eine Pizza aus der Tiefkühltruhe.',
      'In meinem Heimatland ist das gemeinsame Essen sehr wichtig. Viele Familien sitzen abends zusammen am Tisch, und die Großmutter kocht oft für alle. Aber in den großen Städten bestellen junge Leute immer öfter Essen, weil sie lange arbeiten.',
      'Wenn man selbst kocht, weiß man, was im Essen ist. Das ist gesünder und meistens auch billiger. Ein Nachteil ist, dass man viel Zeit braucht. Fertiges Essen geht schnell, aber es enthält oft zu viel Salz und Zucker, und man hat mehr Müll. Ich finde, man sollte so oft wie möglich selbst kochen. Einmal in der Woche ist fertiges Essen aber kein Problem.',
      'Das war meine Präsentation über das Kochen. Ich danke Ihnen für Ihre Aufmerksamkeit. Wenn Sie Fragen haben, können Sie sie mir jetzt gern stellen.'],
      f: [[1, 'Vielen Dank, das hat mir gut gefallen. Jetzt habe ich richtig Hunger! Wer hat dir eigentlich das Kochen beigebracht?', 'Das habe ich von meiner Mutter gelernt. Als Kind habe ich ihr oft in der Küche geholfen. Später habe ich auch Videos im Internet angeschaut.'],
        [0, 'Danke schön. Sollten Kinder Ihrer Meinung nach auch in der Schule kochen lernen?', 'Ja, das finde ich sehr sinnvoll. Nicht alle Kinder lernen es zu Hause. In der Schule könnten sie einfache und gesunde Gerichte kochen.']] }],
  pr: { thema: 'Urlaub zu Hause oder in der Ferne?', tr: 'Tatilde evde kalmak mı, uzağa gitmek mi?', s: [
      'Guten Tag. Mein Thema heißt „Urlaub zu Hause oder in der Ferne?“. Ich spreche zuerst über meinen letzten Urlaub, dann über mein Heimatland Polen und danach über Vor- und Nachteile.',
      'Letzten Sommer bin ich zum ersten Mal zu Hause geblieben, weil ich wenig Geld hatte. Ich war oft am See und habe meine eigene Stadt neu entdeckt. Das hat mir überraschend gut gefallen.',
      'In Polen fahren viele Familien im Sommer an die Ostsee oder in die Berge. Weite Reisen mit dem Flugzeug machen vor allem jüngere Leute.',
      'Zu Hause ist der Urlaub billig, und man hat keinen Stress mit dem Koffer. Aber man denkt leichter an die Arbeit. Auf einer Reise lernt man neue Menschen und Länder kennen. Ich finde, eine gute Mischung ist am besten.',
      'Das war mein Thema. Vielen Dank fürs Zuhören.'],
    rm: 'Vielen Dank für deine Präsentation. Ich fand besonders interessant, dass du deine eigene Stadt neu entdeckt hast. Ich bin im Urlaub auch schon einmal zu Hause geblieben.',
    q: 'Was hast du in deiner Stadt gemacht, wenn das Wetter schlecht war?',
    a: 'Danke für die Frage! Darüber habe ich auch nachgedacht. Ich glaube, das ist für jeden ein bisschen anders. Ich selbst würde es im nächsten Sommer wieder so machen.' } },

{ ad: 'Set 2', w: 'Marta',
  t1: { h: 'Wochenende mit einem Gast planen', tr: 'Misafirle bir hafta sonu',
    t: 'Eine gemeinsame Freundin aus dem Ausland kommt für ein Wochenende in Ihre Stadt. Sie war noch nie dort. Sie möchten ihr zusammen die Stadt zeigen und eine schöne Zeit mit ihr verbringen. Planen Sie das Wochenende gemeinsam.',
    p: ['Wer holt sie ab? (Bahnhof, Flughafen)', 'Wo schlafen?', 'Was zeigen? (auch bei schlechtem Wetter)', 'Wo und was essen?', '…'],
    d: [
      ['Hallo! Nur noch eine Woche, dann kommt Carla. Ihr Zug kommt am Freitag um halb sieben an. Ich muss an dem Tag bis sieben arbeiten. Was machen wir da?', 'Kein Problem, ich kann sie am Bahnhof abholen. Ich habe am Freitag schon um vier Uhr Feierabend. Wir treffen dich dann später in der Stadt.'],
      ['Das ist gut. Und wo soll sie schlafen? Ein Hotel ist für sie ein bisschen teuer.', 'Sie kann bei mir übernachten. Ich habe ein Sofa im Wohnzimmer. Hast du vielleicht noch eine warme Decke für sie?'],
      ['Schön, dann wäre das geklärt. Was wollen wir ihr am Samstag zeigen? Ich dachte an die Altstadt.', 'Die Altstadt ist eine gute Idee. Ich würde am Vormittag einen Spaziergang machen und danach auf den Turm steigen. Von dort sieht man die ganze Stadt.'],
      ['Das klingt schön. Aber was machen wir, wenn es den ganzen Tag regnet?', 'Dann könnten wir ins Museum gehen oder einen Film im Kino sehen. Carla interessiert sich sehr für Kunst, deshalb wäre ich für das Museum.'],
      ['Ja, das machen wir bei Regen. Und wie ist es mit dem Essen? Wollen wir kochen oder in ein Restaurant gehen?', 'Am Samstagabend könnten wir in ein kleines Restaurant gehen und dort etwas Typisches essen. Am Sonntag frühstücken wir gemütlich bei mir. Ich reserviere einen Tisch für acht Uhr.'],
      ['Prima. Ich glaube, wir haben an das Wichtigste gedacht. Oder fehlt noch etwas?', 'Wir sollten Carla noch schreiben, dass sie bequeme Schuhe mitbringen soll. Ich schicke ihr heute Abend unseren Plan. Dann ist alles klar.']] },
  th: [
    { id: 'medien', thema: 'Soziale Medien im Alltag', u: 'Immer online – gut oder schlecht?', tr: 'Günlük hayatta sosyal medya', s: [
      'Guten Tag. Ich spreche heute über soziale Medien im Alltag. Meine Präsentation hat vier Teile: Zuerst rede ich über mich, dann über mein Heimatland. Danach komme ich zu den Vor- und Nachteilen, und zum Schluss sage ich meine Meinung.',
      'Ich benutze soziale Medien jeden Tag. So bleibe ich mit meinen Verwandten in Kontakt, die weit weg wohnen. Letztes Jahr habe ich aber gemerkt, dass ich abends oft zwei Stunden am Handy bin. Deshalb lege ich das Handy jetzt um neun Uhr weg.',
      'In der Türkei sind soziale Medien sehr beliebt. Nicht nur Jugendliche, sondern auch viele ältere Leute schicken sich Fotos und Nachrichten. Viele kleine Geschäfte verkaufen ihre Produkte sogar direkt über das Internet.',
      'Ein Vorteil ist, dass man schnell Informationen bekommt und Freunde auf der ganzen Welt haben kann. Andererseits verliert man leicht viel Zeit. Außerdem ist nicht alles wahr, was man dort liest. Ich bin der Meinung, dass soziale Medien nützlich sind. Man muss aber lernen, sie vernünftig zu benutzen.',
      'Ich komme jetzt zum Schluss. Vielen Dank für Ihr Interesse an meinem Thema. Haben Sie vielleicht Fragen an mich?'],
      f: [[1, 'Danke für deine Präsentation. Das Thema ist für uns alle wichtig. Wie viel Zeit verbringst du am Tag ungefähr mit sozialen Medien?', 'Ungefähr eine Stunde. Früher war es mehr. Aber seit ich das Handy abends weglege, lese ich wieder Bücher und schlafe besser.'],
        [0, 'Vielen Dank. Ab welchem Alter sollten Kinder Ihrer Meinung nach soziale Medien benutzen dürfen?', 'Ich denke, frühestens mit vierzehn Jahren. Jüngere Kinder verstehen die Gefahren noch nicht. Die Eltern sollten mit ihnen darüber sprechen.']] },
    { id: 'lernen', thema: 'Als Erwachsener etwas Neues lernen', u: 'Ist man irgendwann zu alt?', tr: 'Yetişkinken yeni bir şey öğrenmek', s: [
      'Das Thema meiner Präsentation ist „Als Erwachsener etwas Neues lernen“. Zu Beginn erzähle ich, was ich selbst gelernt habe. Danach geht es um mein Heimatland und um Vor- und Nachteile. Am Ende hören Sie meine Meinung.',
      'Ich habe mit fünfunddreißig Jahren angefangen, Deutsch zu lernen. Am Anfang konnte ich mir die Wörter kaum merken. Aber ich bin jeden Tag in den Kurs gegangen und habe viel geübt. Heute kann ich allein zum Arzt oder zur Behörde gehen. Darauf bin ich stolz.',
      'In meinem Heimatland lernen die meisten Menschen nur in der Schule und in der Ausbildung. Später haben viele keine Zeit mehr, weil sie arbeiten und Kinder haben. Es gibt aber immer mehr kostenlose Kurse, zum Beispiel zum Nähen oder für den Computer.',
      'Wenn man etwas Neues lernt, bleibt man im Kopf fit und lernt nette Leute kennen. Vielleicht findet man sogar eine bessere Arbeit. Der Nachteil ist, dass Kurse Geld kosten und man nach der Arbeit müde ist. Trotzdem glaube ich, dass man nie zu alt zum Lernen ist. Man braucht nur ein bisschen mehr Geduld.',
      'Jetzt bin ich am Ende. Vielen Dank fürs Zuhören! Ich freue mich auf Ihre Fragen.'],
      f: [[1, 'Das war eine schöne Präsentation, danke. Ich lerne auch gern neue Dinge. Was möchtest du als Nächstes lernen?', 'Ich möchte gern schwimmen lernen. Als Kind hatte ich keine Möglichkeit dazu. Im Sommer beginnt ein Kurs für Erwachsene.'],
        [0, 'Danke schön. Sollten Firmen ihren Mitarbeitern Kurse bezahlen? Was denken Sie?', 'Ja, auf jeden Fall, wenn der Kurs für die Arbeit wichtig ist. Davon haben beide Seiten etwas: Die Mitarbeiter lernen mehr, und die Firma bekommt bessere Arbeit.']] }],
  pr: { thema: 'Gebraucht statt neu', tr: 'Yeni yerine ikinci el', s: [
      'Hallo zusammen. Ich möchte über das Thema „Gebraucht statt neu“ sprechen. Ich erzähle von mir, dann von Spanien, und danach vergleiche ich Vor- und Nachteile.',
      'Als ich nach Deutschland kam, war meine Wohnung leer. Fast alle Möbel habe ich gebraucht gekauft, sogar meinen Kühlschrank. Nur das Bett ist neu.',
      'In Spanien haben früher nur wenige Leute gebrauchte Kleidung gekauft. Heute ist das bei jungen Menschen modern, und in den Städten gibt es viele kleine Läden dafür.',
      'Gebrauchte Sachen sind billiger, und man wirft weniger weg. Leider bekommt man meistens keine Garantie, und manchmal geht etwas schnell kaputt. Ich persönlich kaufe Elektrogeräte lieber neu, aber Möbel und Kleidung gebraucht.',
      'So, das war meine Präsentation. Danke für eure Aufmerksamkeit!'],
    rm: 'Danke, deine Präsentation hat mir sehr gut gefallen. Neu war für mich, dass gebrauchte Kleidung in Spanien jetzt modern ist. Bei uns kaufen viele Familien auch gebrauchte Kindersachen.',
    q: 'Wo findest du gute gebrauchte Möbel, und worauf achtest du beim Kauf?',
    a: 'Das ist eine gute Frage. Ich nehme mir immer viel Zeit und vergleiche. Am Ende muss jeder selbst entscheiden, was ihm wichtig ist. Ich bin bis jetzt sehr zufrieden.' } },

{ ad: 'Set 3', w: 'Nora',
  t1: { h: 'Stand auf dem Flohmarkt planen', tr: 'Bit pazarında tezgâh',
    t: 'In Ihrem Stadtteil findet nächsten Monat ein Flohmarkt statt. Sie möchten zusammen einen Stand machen und alte Sachen verkaufen. Mit dem Geld möchten Sie etwas Gutes tun. Planen Sie den Stand gemeinsam.',
    p: ['Was verkaufen?', 'Was brauchen wir? (Tisch, Kleingeld, …)', 'Wer macht was? (Transport, Verkauf)', 'Was machen wir mit dem Geld?', '…'],
    d: [
      ['Hallo! Schön, dass du beim Flohmarkt mitmachst. Ich habe zu Hause viele alte Bücher. Was könntest du verkaufen?', 'Ich habe Kinderkleidung und Spielzeug, das meine Kinder nicht mehr brauchen. Wir könnten auch unsere Nachbarn fragen, ob sie etwas haben.'],
      ['Gut, dann haben wir genug Sachen. Was brauchen wir noch für den Stand? Ich habe leider keinen Tisch.', 'Ich kann einen großen Campingtisch mitbringen. Außerdem brauchen wir Kleingeld und ein paar Taschen für die Kunden. Könntest du das besorgen?'],
      ['Alles klar, ich schreibe das auf unsere Liste. Wie bringen wir alles dorthin? Der Aufbau beginnt schon um sieben Uhr morgens.', 'Mein Bruder hat ein großes Auto. Ich frage ihn, ob er uns fährt. Dann holen wir dich um halb sieben ab. Ist das in Ordnung?'],
      ['Gut, so machen wir das. Der Flohmarkt dauert bis 16 Uhr. Müssen wir beide die ganze Zeit dort sein?', 'Nein, wir können uns abwechseln. Ich schlage vor, dass ich am Vormittag verkaufe und du am Nachmittag. Aber auf- und abbauen sollten wir zusammen.'],
      ['Einverstanden. Und was machen wir mit dem Geld, das wir verdienen?', 'Wir könnten es dem Tierheim spenden. Dort werden immer Futter und Decken gebraucht. Oder hast du eine andere Idee?'],
      ['Damit bin ich einverstanden. Gibt es noch etwas, was wir vorher erledigen müssen?', 'Ja, wir müssen uns noch anmelden und die Preise auf die Sachen schreiben. Ich melde uns morgen an. Die Preise machen wir am besten am Abend davor zusammen.']] },
  th: [
    { id: 'teilzeit', thema: 'Weniger arbeiten, mehr leben?', u: 'Teilzeit: Vor- und Nachteile', tr: 'Yarı zamanlı çalışmak', s: [
      'Ich habe das Thema „Weniger arbeiten, mehr leben?“ gewählt. Es geht um Arbeit in Teilzeit. Ich spreche zuerst über meine Situation und dann über mein Heimatland. Danach erkläre ich Vor- und Nachteile und sage meine Meinung.',
      'Früher habe ich vierzig Stunden pro Woche gearbeitet. Seit mein Sohn in die Schule geht, arbeite ich nur noch fünfundzwanzig Stunden. Am Nachmittag bin ich zu Hause und kann ihm bei den Hausaufgaben helfen. Wir müssen allerdings mehr sparen als vorher.',
      'In der Türkei arbeiten die meisten Menschen in Vollzeit, viele sogar am Samstag. Teilzeitstellen findet man nicht so leicht. Oft helfen die Großeltern und passen auf die Kinder auf, wenn beide Eltern arbeiten.',
      'Der wichtigste Vorteil ist, dass man mehr Zeit für die Familie und für sich selbst hat. Man ist auch weniger gestresst. Auf der anderen Seite verdient man weniger und bekommt später weniger Rente. Ich finde Teilzeit gut, solange die Kinder klein sind. Auch Väter sollten diese Möglichkeit nutzen.',
      'Das war alles, was ich zu diesem Thema sagen wollte. Herzlichen Dank für Ihre Aufmerksamkeit. Gibt es Fragen?'],
      f: [[1, 'Vielen Dank, das Thema finde ich sehr aktuell. Könntest du dir vorstellen, nur drei Tage in der Woche zu arbeiten?', 'Ja, das würde mir gefallen. Aber ich müsste vorher genau rechnen, ob das Geld für die Miete und das Essen reicht.'],
        [0, 'Danke. Was machen die Menschen Ihrer Meinung nach mit der freien Zeit, wenn sie weniger arbeiten?', 'Viele kümmern sich um ihre Familie. Andere treiben Sport oder besuchen einen Kurs. Ich denke, die meisten sind dann zufriedener.']] },
    { id: 'instrument', thema: 'Soll jedes Kind ein Instrument lernen?', u: 'Musik in der Kindheit', tr: 'Her çocuk enstrüman öğrenmeli mi?', s: [
      'Meine Präsentation hat das Thema „Soll jedes Kind ein Instrument lernen?“. Als Erstes erzähle ich von meiner Kindheit. Dann beschreibe ich, wie es in meinem Heimatland ist. Danach nenne ich Argumente dafür und dagegen.',
      'Als ich neun Jahre alt war, habe ich zwei Jahre lang Gitarre gelernt. Der Unterricht hat mir Spaß gemacht, aber zu Hause wollte ich nicht üben. Deshalb habe ich aufgehört. Heute finde ich das ein bisschen schade.',
      'In der Türkei spielen viele Kinder in der Schule Flöte. Manche lernen auch Saz, das ist ein traditionelles Instrument. Privater Unterricht ist aber für viele Familien zu teuer.',
      'Musik macht Freude, und Kinder lernen dabei, sich zu konzentrieren. Wenn sie in einer Gruppe spielen, finden sie auch Freunde. Dagegen spricht, dass Instrumente und Unterricht Geld kosten. Außerdem interessiert sich nicht jedes Kind dafür. Meiner Meinung nach sollte jedes Kind ein Instrument ausprobieren können. Aber man sollte kein Kind dazu zwingen.',
      'Hier endet meine Präsentation. Ich bedanke mich fürs Zuhören und freue mich, wenn Sie Fragen haben.'],
      f: [[1, 'Danke, das hat mir gut gefallen. Ich habe als Kind Klavier gespielt. Welches Instrument würdest du heute gern lernen?', 'Ich würde gern wieder Gitarre spielen. Meine alte Gitarre liegt noch bei meinen Eltern. Vielleicht fange ich nach der Prüfung wieder an.'],
        [0, 'Vielen Dank. Was ist Ihrer Meinung nach wichtiger für Kinder: Musik oder Sport?', 'Ich finde beides wichtig. Sport ist gut für den Körper, und Musik ist gut für den Kopf. Am besten wählt das Kind selbst, was ihm mehr Spaß macht.']] }],
  pr: { thema: 'Allein wohnen oder in einer WG?', tr: 'Yalnız mı, ev arkadaşıyla mı yaşamak?', s: [
      'Guten Tag. In meiner Präsentation geht es um die Frage: Allein wohnen oder in einer WG? Ich berichte zuerst von mir, dann von Italien und danach von den Vor- und Nachteilen.',
      'Ich wohne seit zwei Jahren mit drei anderen Frauen in einer Wohnung. Am Anfang gab es oft Streit wegen der Küche. Jetzt haben wir einen Putzplan, und es funktioniert gut.',
      'In Italien wohnen viele junge Leute lange bei ihren Eltern, weil die Mieten hoch sind. Eine WG haben meistens nur Studenten, die in einer anderen Stadt studieren.',
      'In einer WG zahlt man weniger Miete und ist nicht allein. Aber man hat weniger Ruhe und muss Kompromisse machen. Für mich ist die WG im Moment ideal. Später möchte ich aber lieber allein oder mit meiner Familie wohnen.',
      'Ich bin nun am Ende. Vielen Dank, dass ihr zugehört habt.'],
    rm: 'Vielen Dank, das war sehr lebendig erzählt. Die Idee mit dem Putzplan finde ich gut. In meinem Heimatland ziehen auch viele erst aus, wenn sie heiraten.',
    q: 'Was macht ihr, wenn sich eine Mitbewohnerin nicht an den Putzplan hält?',
    a: 'Gute Frage! Bei uns ist das Wichtigste, dass wir offen miteinander reden. Dann findet man fast immer eine Lösung. Perfekt ist es natürlich nicht.' } }
];
/* Giriş sohbeti: puanlanmaz */
window.GOETHE_SP_GIRIS = ['Guten Tag und herzlich willkommen zur Prüfung. Wie heißen Sie, und woher kommen Sie?', 'Wie lange lernen Sie schon Deutsch, und was hat Ihnen dabei geholfen?'];
/* Resmî puanlama formu (Sprechen – Bewertung): ölçüt, A puanı; B, C, D, E = A'nın 3/4, 1/2, 1/4, 0'ı. Açıklamalar „Bewertungskriterien Sprechen“ tablosundan Türkçeye özetlendi. */
window.GOETHE_SP_K = (() => {
  const G = ['uygun', 'çoğunlukla uygun', 'kısmen uygun', 'pek uygun değil'],
    W = ['duruma uygun ve çeşitli; tek tük yanlış kelime anlamayı bozmuyor', 'çoğunlukla uygun; birkaç yanlış kelime var ama anlaşılıyor', 'sınırlı; yanlış kelimeler anlamayı yer yer zorlaştırıyor', 'çok az kelime; anlamak çok zor', 'söylediklerinin çoğu anlaşılmıyor'],
    Y = ['çeşitli yapılar; tek tük hata rahatsız etmiyor', 'çoğunlukla uygun; birkaç hata var ama rahatsız etmiyor', 'sınırlı yapılar; hatalar yer yer rahatsız ediyor', 'hatalar anlamayı ciddi biçimde bozuyor', 'söylediklerinin çoğu anlaşılmıyor'];
  return [
    { t: 1, k: 'Erfüllung', tr: 'Öneri yaptın, tepki verdin, dört maddeyi konuştun', m: 8, e: [...G.map(x => 'içerik ve uzunluk ' + x), 'değerlendirilecek kadar konuşmadın: Teil 1 tamamen 0 olur'] },
    { t: 1, k: 'Interaktion', tr: 'Konuşmayı başlattın, sürdürdün, hızlı tepki verdin', m: 4, e: [...G, 'değerlendirilemez'] },
    { t: 1, k: 'Wortschatz', tr: 'Kelime seçimi', m: 8, e: W }, { t: 1, k: 'Strukturen', tr: 'Cümle yapısı ve dilbilgisi', m: 8, e: Y },
    { t: 2, k: 'Erfüllung', tr: 'Beş slaytı da işledin mi?', m: 12, e: ['5 slaytın hepsi yeterli uzunlukta', '3–4 slayt yeterli', '2 slayt yeterli ya da hepsi çok kısa', 'yalnız 1 slayt yeterli', 'sunum değerlendirilemez: Teil 2 tamamen 0 olur'] },
    { t: 2, k: 'Kohärenz', tr: 'Cümleler birbirine bağlı, düşünce sırası anlaşılır', m: 4, e: [...G, 'değerlendirilemez'] },
    { t: 2, k: 'Wortschatz', tr: 'Kelime seçimi', m: 12, e: W }, { t: 2, k: 'Strukturen', tr: 'Cümle yapısı ve dilbilgisi', m: 12, e: Y },
    { t: 3, k: 'Erfüllung', tr: 'Geri bildirim verdin, soru sordun, soruları cevapladın', m: 16, e: [...G.map(x => 'içerik ve uzunluk ' + x), 'değerlendirilemez'] },
    { t: 0, k: 'Aussprache', tr: 'Telaffuz: cümle ezgisi, kelime vurgusu, tek tek sesler', m: 16, e: ['göze çarpan sapma yok', 'sapmalar duyuluyor ama anlaşılıyorsun', 'sapmalar yer yer anlamayı zorlaştırıyor', 'sapmalar anlamayı ciddi biçimde zorlaştırıyor', 'anlaşılmıyor'] }];
})();
