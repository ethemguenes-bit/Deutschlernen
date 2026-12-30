// Goethe-Zertifikat B1 biçiminde Lesen ve Hören: 3'er set, her sette 30 soru (v159; Set 3 v164).
// Bütün metin ve sorular bu uygulama için yapay zekâ ile yazıldı; resmî sınav sorusu değildir, uzman incelemesi yapılmadı.
// Biçim (bölüm, soru sayısı, süre, dinleme sayısı): Goethe-Institut "Zertifikat B1 Modellsatz Erwachsene"; metinleri kullanılmadı.
// Puan: "Durchführungsbestimmungen B1": doğru sayısı × 3,33, yuvarlanır; modülde geçme 60 / 100.
// Alanlar sinav2veri.js ile aynı (q, o, a, h, s, tip). Seçenekli sorularda doğru cevap burada hep ilk sıradadır; ekranda karıştırılır,
// bu yüzden açıklamalar harf söylemez. t.m: sabit sıralı ortak seçenekler. t.dk: önerilen süre. t.mal: sınavda dinleme sayısı.
(() => {
const Q = (q, o, h, tip, s) => ({ q, o, a: 0, h, tip, s });
const R = (q, r, h, tip, s) => ({ q, rf: true, a: r ? 0 : 1, h, tip, s });
const M = (q, a, h, tip) => ({ q, a, h, tip }); // ortak seçenekli (t.m)
const J = (x, q, ja, h, tip) => ({ x, qs: [{ q, o: ['Ja', 'Nein'], a: ja ? 0 : 1, h, tip }] });
const SIT = (q, a, tip) => ({ qs: [M(q, a, null, tip)] });
const NIX = 'Keine passende Anzeige';
const L1 = { n: 1, ad: 'Blog oder E-Mail', tr: 'Blog ya da e-posta', dk: 10 }, L2 = { n: 2, ad: 'Texte aus der Presse', tr: 'İki gazete metni', dk: 20 }, L3 = { n: 3, ad: 'Anzeigen und Situationen', tr: 'Hangi ilan kime uygun?', dk: 10, typ: 'anz' },
  L4 = { n: 4, ad: 'Meinungen', tr: 'Görüşler · evet mi hayır mı?', dk: 15, typ: 'yn' }, L5 = { n: 5, ad: 'Ordnungen und Regeln', tr: 'Kural metni', dk: 10 };
const H1 = { n: 1, ad: 'Kurze Texte', tr: 'Mesaj, radyo, anons', mal: 2, aud: '📞 Mesaj ve anons' }, H2 = { n: 2, ad: 'Vortrag oder Führung', tr: 'Tek kişinin konuşması', mal: 1, aud: '🧑‍🏫 Konuşma' }, H3 = { n: 3, ad: 'Gespräch', tr: 'İki kişinin sohbeti', mal: 1, aud: '💬 Sohbet' }, H4 = { n: 4, ad: 'Diskussion im Radio', tr: 'Kim ne dedi?', mal: 2, aud: '📻 Tartışma' };

window.GOETHE_L = [
{ ad: 'Set 1', teile: [
  { ...L1, items: [{ x: `Mein erster Monat auf dem Land

Hallo ihr Lieben,
seit vier Wochen wohnen wir nun nicht mehr in Köln, sondern in einem Dorf mit 800 Einwohnern. Viele von euch haben gefragt, warum wir das gemacht haben. Ganz einfach: Unsere Wohnung in der Stadt war zu klein geworden, und eine größere konnten wir nicht bezahlen. Dabei wollte ich eigentlich gar nicht weg! Mein Mann Jonas ist auf einem Bauernhof aufgewachsen und hat jahrelang von einem Haus mit Garten geträumt. Am Ende habe ich Ja gesagt, aber nur unter einer Bedingung: Wenn es mir nach zwei Jahren nicht gefällt, ziehen wir zurück.
Die erste Woche war furchtbar. Es hat nur geregnet, das Internet funktionierte nicht, und der letzte Bus fuhr schon um 18 Uhr. Ich kannte niemanden und habe jeden Abend mit meinen Freundinnen in Köln telefoniert.
Dann aber ist etwas Schönes passiert. Am Samstag klingelte es, und vor der Tür stand die halbe Straße: acht Nachbarn mit Kuchen, Brot und Salz. In Köln haben wir sechs Jahre im selben Haus gewohnt, und ich wusste nicht einmal, wie die Leute über uns heißen! Frau Albers von nebenan hat mir gleich angeboten, auf unsere Tochter Mia aufzupassen, wenn ich arbeiten muss. Das ist eine große Hilfe, denn im Kindergarten haben wir erst ab September einen Platz bekommen.
Zur Arbeit fahre ich jetzt zweimal pro Woche mit dem Auto nach Köln, eine Stunde hin und eine zurück. An den anderen drei Tagen arbeite ich zu Hause. Das klappt besser, als ich gedacht habe. Mein Chef war am Anfang dagegen, inzwischen ist er aber zufrieden.
Was mir fehlt? Das Kino um die Ecke und spontane Treffen im Café. Dafür sitzen wir abends im Garten und hören nur die Vögel. Nächsten Monat kommen die ersten Freundinnen zu Besuch. Das Gästezimmer ist noch nicht fertig, aber bis dahin schaffen wir das bestimmt.
Eure Katrin`, qs: [
    R('Katrin wollte schon lange auf dem Land leben.', 0, 'Dabei wollte ich eigentlich gar nicht weg!', 'Köy hayalini kuran Katrin değil, eşi Jonas. Katrin „gar nicht weg“ diyor: hiç gitmek istemiyordu.', 'hat jahrelang von einem Haus mit Garten geträumt'),
    R('Katrin und Jonas haben beschlossen, für immer im Dorf zu bleiben.', 0, 'Wenn es mir nach zwei Jahren nicht gefällt, ziehen wir zurück', '„unter einer Bedingung“ = bir şartla. İki yıl sonra beğenmezse geri dönecekler.'),
    R('Am Anfang fühlte sich Katrin im Dorf allein.', 1, 'Ich kannte niemanden', 'Kimseyi tanımıyordu ve her akşam Köln’deki arkadaşlarını aradı.'),
    R('In Köln hatte Katrin wenig Kontakt zu ihren Nachbarn.', 1, 'ich wusste nicht einmal, wie die Leute über uns heißen', '„nicht einmal“ = bile değil: üst kattakilerin adını bile bilmiyordu.'),
    R('Mia geht schon in den Kindergarten.', 0, 'erst ab September einen Platz', '„erst ab September“ = ancak eylülden itibaren. Şimdilik gitmiyor.'),
    R('Katrins Chef findet die Arbeit von zu Hause jetzt in Ordnung.', 1, 'inzwischen ist er aber zufrieden', '„am Anfang dagegen“ eski durum; „inzwischen“ = artık, bu arada.', 'Mein Chef war am Anfang dagegen')] }] },
  { ...L2, items: [
    { x: `Reparieren statt wegwerfen

Der Toaster wird nicht mehr warm, am Lieblingspullover fehlt ein Knopf: Viele Menschen werfen solche Dinge einfach weg. In der Stadtbibliothek Neustadt gibt es seit einem Jahr eine andere Möglichkeit. Jeden ersten Samstag im Monat öffnet dort das Reparatur-Café. Zwölf Freiwillige helfen den Besuchern, ihre kaputten Sachen selbst wieder in Ordnung zu bringen. „Wir sind keine Werkstatt“, erklärt Gründer Paul Renner. „Niemand gibt hier sein Radio ab und holt es später wieder. Die Leute sitzen neben uns und machen mit. So lernen sie etwas für das nächste Mal.“
Die Hilfe kostet nichts. Nur wenn ein neues Teil gebraucht wird, müssen die Besucher es selbst bezahlen. Wer möchte, kann etwas Geld für Kaffee und Kuchen spenden.
Nicht immer klappt die Reparatur: Von zehn Geräten funktionieren am Ende etwa sieben wieder. Trotzdem gehen die meisten zufrieden nach Hause. Viele kommen sogar, ohne etwas Kaputtes mitzubringen, weil sie gern mit anderen ins Gespräch kommen. Für Renner ist das kein Problem. Sorgen macht ihm etwas anderes: Es fehlen Helfer, die sich mit Handys und Computern auskennen. „Danach werden wir jeden Monat gefragt“, sagt er.`, qs: [
      Q('In diesem Text geht es darum, dass …', ['Besucher lernen, kaputte Dinge selbst zu reparieren.', 'eine Werkstatt alte Geräte billig verkauft.', 'eine Bibliothek neue Geräte verleiht.'], 'ihre kaputten Sachen selbst wieder in Ordnung zu bringen', '„selbst“ anahtar kelime: gönüllüler yardım ediyor, ama onaran ziyaretçinin kendisi.', 'Wir sind keine Werkstatt'),
      Q('Die Besucher müssen …', ['neue Teile selbst bezahlen.', 'für jede Reparatur etwas bezahlen.', 'ihre Geräte später wieder abholen.'], 'müssen die Besucher es selbst bezahlen', 'Yardım ücretsiz („kostet nichts“); yalnız yeni parça gerekirse parasını ziyaretçi verir.', 'Die Hilfe kostet nichts'),
      Q('Paul Renner sucht …', ['Helfer, die Handys und Computer reparieren können.', 'mehr Besucher mit kaputten Geräten.', 'einen größeren Raum für das Café.'], 'Es fehlen Helfer, die sich mit Handys und Computern auskennen', '„sich auskennen mit“ = bir şeyden anlamak. „fehlen“ = eksik.')] },
    { x: `Schlafen und ankommen

Nachtzüge galten lange als altmodisch. Jetzt steigen wieder mehr Menschen am Abend in den Zug und wachen am nächsten Morgen in einem anderen Land auf. Das Reisemagazin „Unterwegs“ hat 2000 Fahrgäste gefragt, warum sie den Nachtzug nehmen. An erster Stelle steht nicht der Umweltschutz, wie viele vermuten würden. Die meisten wollen Zeit sparen: Sie schlafen während der Fahrt und brauchen für die erste Nacht kein Hotel.
Ganz zufrieden sind die Reisenden aber nicht. Über den Service in den Zügen gibt es kaum Klagen, und auch die Pünktlichkeit ist besser geworden. Viele ärgern sich jedoch darüber, dass man die Fahrkarten sehr früh kaufen muss. „Wer im Sommer einen Platz im Schlafwagen möchte, sollte schon im Winter buchen“, rät Reiseexpertin Sonja Behrens. Günstiger sei ein einfacher Sitzplatz, den bekomme man oft noch kurz vor der Reise. Ihr Tipp für alle, die leicht aufwachen: ein Bett unten und in der Mitte des Wagens, weil es dort am ruhigsten ist.`, qs: [
      Q('Die meisten Fahrgäste nehmen den Nachtzug, weil sie …', ['so Zeit gewinnen.', 'die Umwelt schützen wollen.', 'altmodische Züge mögen.'], 'Die meisten wollen Zeit sparen', '„Zeit sparen“ = „Zeit gewinnen“. Çevre koruma için metin „nicht“ diyor.', 'An erster Stelle steht nicht der Umweltschutz'),
      Q('Viele Reisende finden es schlecht, dass …', ['man lange vor der Reise buchen muss.', 'der Service unfreundlich ist.', 'die Züge oft zu spät kommen.'], 'dass man die Fahrkarten sehr früh kaufen muss', '„sich ärgern über“ = kızmak. Hizmet için „kaum Klagen“ (şikâyet neredeyse yok), dakiklik de iyileşmiş.', 'gibt es kaum Klagen'),
      Q('Sonja Behrens empfiehlt Menschen, die leicht aufwachen, …', ['einen Platz in der Mitte des Wagens.', 'ein Bett oben im Wagen.', 'einen einfachen Sitzplatz.'], 'ein Bett unten und in der Mitte des Wagens', 'En sessiz yer vagonun ortası ve alt yatak. Koltuk yalnız daha ucuz olduğu için anılıyor.')] }] },
  { ...L3, intro: 'Einige Bekannte suchen etwas für ihre Freizeit. Welche Anzeige passt? Für eine Situation gibt es keine passende Anzeige.', m: [
    'Schwimmschule Delfin: Schwimmkurse für Erwachsene, die noch nie geschwommen sind. Kleine Gruppen, mittwochs 19 Uhr.',
    'Kochstudio Löffel: Vegetarisch kochen an einem Abend! Jeden Freitag 18–22 Uhr, 45 Euro inklusive Getränke.',
    'Radtour für Familien: Sonntags 10 Uhr, 15 Kilometer ohne Berge. Für Kinder ab 6 Jahren. Räder kann man leihen.',
    'Gitarre online: Einzelunterricht per Video, Termine auch am späten Abend. Die erste Stunde ist gratis.',
    'Fotokurs „Meine Stadt“: Zwei Samstage, mit Kamera oder Handy. Am Ende machen wir eine Ausstellung.',
    'Tanzschule Mertens: Tanzkurse für Paare, dienstags 20 Uhr. Anmeldung bitte nur zu zweit.',
    'Chor der Lindenkirche: Wir suchen neue Stimmen! Donnerstags 19.30 Uhr. Noten lesen ist nicht nötig. Kostenlos.',
    'Kletterhalle Gipfel: Klettern zum Ausprobieren für Jugendliche ab 14, samstags 15–17 Uhr. Schuhe inklusive.',
    'Nähwerkstatt: Aus alter Kleidung wird neue! Nähmaschinen vorhanden. Kurse Montag bis Mittwoch am Vormittag.',
    'Wandergruppe 60 plus: Jeden zweiten Mittwoch gemeinsam in die Natur, danach Kaffee. Leichte Wege.', NIX], items: [
    SIT('Pia möchte gern singen, kann aber keine Noten lesen und will nichts bezahlen.', 6, 'Koro: nota bilmek gerekmiyor („nicht nötig“) ve ücretsiz.'),
    SIT('Herr Ott ist Rentner und möchte mit anderen Menschen in der Natur unterwegs sein.', 9, '„60 plus“ = 60 yaş üstü; birlikte doğada yürüyüş.'),
    SIT('Lena möchte tanzen lernen, hat aber keinen Partner.', 10, 'Dans okulu var, ama „nur zu zweit“ (yalnız iki kişi) kayıt alıyor. Bu yüzden uygun ilan yok.'),
    SIT('Familie Kern (Kinder: 7 und 9 Jahre) möchte am Wochenende einen Ausflug machen, hat aber keine Fahrräder.', 2, 'Pazar günü, 6 yaşından itibaren ve bisiklet kiralanabiliyor („kann man leihen“).'),
    SIT('Tarek arbeitet bis 20 Uhr und möchte zu Hause ein Instrument lernen.', 3, 'Gitar dersi videoyla, geç saatte de randevu var.'),
    SIT('Der 15-jährige Ben möchte am Wochenende eine neue Sportart kennenlernen.', 7, 'Tırmanma: 14 yaşından itibaren, cumartesi, „zum Ausprobieren“ (denemek için).'),
    SIT('Frau Yıldız isst kein Fleisch und möchte neue Rezepte lernen.', 1, '„vegetarisch“ = etsiz.')] },
  { ...L4, intro: 'Sie lesen Kommentare zum Thema „Handyverbot an Schulen“.', items: [
    J('Meine Tochter fährt jeden Tag eine Stunde mit dem Bus. Natürlich hat sie ein Handy dabei, und das beruhigt mich. Aber in der Schule selbst braucht sie es nicht. Dort soll es ausgeschaltet im Schrank bleiben, und zwar bei allen. — Oliver, 44', 'Ist Oliver für ein Handyverbot an Schulen?', 1, 'Dort soll es ausgeschaltet im Schrank bleiben', 'Telefonu yolda iyi buluyor, ama okulda herkesinki kapalı kalsın istiyor.'),
    J('Wir suchen im Unterricht oft Informationen im Internet, und unsere Schule hat viel zu wenige Computer. Wer Handys verbieten will, sollte erst einmal neue Geräte kaufen. Außerdem lernt man den richtigen Umgang nur, wenn man sie benutzen darf. — Selin, 17', 'Ist Selin für ein Handyverbot an Schulen?', 0, 'lernt man den richtigen Umgang nur, wenn man sie benutzen darf', 'Doğru kullanım ancak kullanarak öğrenilir diyor → yasağa karşı.'),
    J('Früher war ich dagegen, immer gleich alles zu verbieten. Doch seit einigen Jahren sehe ich in jeder Pause dasselbe: Niemand spricht, alle schauen auf den Bildschirm. Ich habe meine Meinung geändert. Ohne eine feste Regel bleiben die Geräte nicht in der Tasche. — Herr Brandt, 58, Lehrer', 'Ist Herr Brandt für ein Handyverbot an Schulen?', 1, 'Ich habe meine Meinung geändert', 'İlk cümle eski görüşü. „Meinung geändert“ = fikrini değiştirdi, artık kural istiyor.'),
    J('Unsere Schule hat die Handys vor einem Jahr verboten. Und was ist passiert? Die Schüler benutzen sie heimlich auf der Toilette, und die Lehrer spielen Polizei. Das bringt doch nichts. Man sollte lieber mit den Jugendlichen reden. — Maria, 39', 'Ist Maria für ein Handyverbot an Schulen?', 0, 'Das bringt doch nichts', '„Das bringt nichts“ = bir işe yaramıyor. Yasak yerine konuşmayı öneriyor.'),
    J('Meine Freunde finden mich komisch, aber ich war letzte Woche ohne Handy auf Klassenfahrt, und es war toll. Wir haben Karten gespielt und viel gelacht. Von mir aus könnte das in der Schule immer so sein. — Jannis, 16', 'Ist Jannis für ein Handyverbot an Schulen?', 1, 'Von mir aus könnte das in der Schule immer so sein', '„Von mir aus“ = bana kalsa. Okulda hep telefonsuz olsun istiyor.'),
    J('Auch mich stört es, wenn mein Sohn beim Essen aufs Handy schaut. Zu Hause gelten deshalb meine Regeln. Aber was im Unterricht passiert, kann jeder Lehrer selbst entscheiden. Dafür brauchen wir keine Regel von oben. — Petra, 50', 'Ist Petra für ein Handyverbot an Schulen?', 0, 'Dafür brauchen wir keine Regel von oben', 'Evde kuralı var, ama okullar için genel bir yasak istemiyor.'),
    J('Immer mehr Kinder kommen mit Kopfschmerzen zu mir, weil sie zu lange auf kleine Bildschirme sehen. Ein paar Stunden Pause am Tag würden ihnen guttun. Die Schule ist der einzige Ort, an dem das für alle möglich ist. — Dr. Weiss, 47, Kinderärztin', 'Ist Dr. Weiss für ein Handyverbot an Schulen?', 1, 'Ein paar Stunden Pause am Tag würden ihnen guttun', '„guttun“ = iyi gelmek. Bu molanın okulda herkes için olmasını istiyor.')] },
  { ...L5, items: [{ intro: 'Sie möchten sich in der Stadtbibliothek anmelden und lesen die Benutzungsordnung.', x: `Stadtbibliothek Neustadt: Benutzungsordnung

Anmeldung
Für die Anmeldung brauchen Sie einen gültigen Ausweis. Kinder unter 16 Jahren brauchen außerdem die Unterschrift der Eltern. Der Bibliotheksausweis kostet 20 Euro im Jahr, für Schüler und Studierende ist er kostenlos.
Ausleihe
Bücher können Sie vier Wochen ausleihen, Filme und Spiele eine Woche. Bücher kann man zweimal verlängern, auch telefonisch oder im Internet. Das gilt nicht, wenn eine andere Person das Buch vorbestellt hat. Filme und Spiele kann man nicht verlängern.
Rückgabe
Wenn die Bibliothek geschlossen ist, können Sie Bücher in den Kasten neben dem Eingang legen. Spiele geben Sie bitte immer persönlich an der Information ab, weil wir prüfen müssen, ob alle Teile vorhanden sind. Für jede Woche Verspätung zahlen Sie 2 Euro.
Lesesaal
Telefonieren ist nur im Eingangsbereich erlaubt. Wasser in geschlossenen Flaschen dürfen Sie in den Lesesaal mitbringen, Essen und andere Getränke nicht. Taschen und Jacken schließen Sie bitte in die Schränke im Erdgeschoss ein.`, qs: [
    Q('Studierende …', ['bekommen den Bibliotheksausweis umsonst.', 'zahlen 20 Euro im Jahr.', 'brauchen die Unterschrift der Eltern.'], 'für Schüler und Studierende ist er kostenlos', '„umsonst“ = „kostenlos“ = ücretsiz.', 'kostet 20 Euro im Jahr'),
    Q('Ein Buch kann man nicht verlängern, wenn …', ['jemand anderes es haben möchte.', 'man es schon vier Wochen hat.', 'man nicht selbst in die Bibliothek kommt.'], 'wenn eine andere Person das Buch vorbestellt hat', '„vorbestellen“ = önceden istemek. Uzatma telefonla da yapılabiliyor.', 'auch telefonisch oder im Internet'),
    Q('Spiele muss man …', ['an der Information abgeben.', 'in den Kasten neben dem Eingang legen.', 'nach vier Wochen zurückbringen.'], 'Spiele geben Sie bitte immer persönlich an der Information ab', 'Kutu yalnız kitaplar için. Oyunların süresi bir hafta.', 'können Sie Bücher in den Kasten neben dem Eingang legen'),
    Q('Im Lesesaal darf man …', ['eine geschlossene Flasche Wasser dabeihaben.', 'leise telefonieren.', 'seine Jacke über den Stuhl hängen.'], 'Wasser in geschlossenen Flaschen dürfen Sie in den Lesesaal mitbringen', 'Telefon yalnız giriş bölümünde, ceket ve çanta dolapta.', 'Telefonieren ist nur im Eingangsbereich erlaubt')] }] }] },
{ ad: 'Set 2', teile: [
  { ...L1, items: [{ x: `Liebe Elif,

endlich finde ich Zeit, dir zu schreiben. Seit drei Monaten mache ich nun meine Ausbildung zum Koch in einem Hotel in Salzburg. Du erinnerst dich sicher: Nach dem Abitur wollte ich studieren wie alle anderen. Drei Semester habe ich es mit Wirtschaft versucht, aber ich saß nur müde in den Vorlesungen. Gekocht habe ich dagegen jeden Tag, für die ganze Wohngemeinschaft. Irgendwann hat meine Mitbewohnerin gesagt: „Warum machst du das nicht als Beruf?“
Meine Eltern waren zuerst gar nicht begeistert. Mein Vater hat zwei Wochen kaum mit mir gesprochen. Letzten Monat haben sie aber im Hotelrestaurant gegessen, und ich durfte die Suppe allein kochen. Danach hat mein Vater dem Chef erzählt, wie stolz er auf mich ist. Das hat mich sehr gefreut!
Die Arbeit ist anstrengender, als ich dachte. Ich stehe fast den ganzen Tag, und am Wochenende, wenn andere feiern, habe ich meistens Dienst. Frei habe ich montags und dienstags. Das hat aber auch Vorteile: Dann sind die Berge leer, und der Skipass ist billiger. Mein Chef, Herr Gruber, ist streng, aber er erklärt alles geduldig. Wenn ich einen Fehler mache, muss ich das Gericht eben noch einmal kochen.
Ein Zimmer habe ich direkt im Hotel. Das ist praktisch und kostet mich nichts. Leider ist es ziemlich klein, und die Küche darf ich privat nicht benutzen. Deshalb suche ich mit einem Kollegen eine Wohnung in der Stadt. Einfach ist das nicht, denn die Mieten sind hoch.
Im Februar muss ich für einige Wochen in die Berufsschule. Danach habe ich eine Woche Urlaub und komme nach Hause. Hast du da Zeit? Ich koche auch für dich!
Viele Grüße
Yannick`, qs: [
    R('Yannick hat vor der Ausbildung ein Studium begonnen.', 1, 'Drei Semester habe ich es mit Wirtschaft versucht', 'Üç dönem ekonomi okumuş, sonra bırakmış.'),
    R('Yannicks Eltern waren sofort mit der Ausbildung einverstanden.', 0, 'Meine Eltern waren zuerst gar nicht begeistert', '„zuerst gar nicht begeistert“ = başta hiç memnun değillerdi.'),
    R('Yannicks Vater freut sich heute über die Arbeit seines Sohnes.', 1, 'wie stolz er auf mich ist', '„stolz auf“ = ile gurur duymak.', 'hat zwei Wochen kaum mit mir gesprochen'),
    R('Yannick hat am Wochenende meistens frei.', 0, 'Frei habe ich montags und dienstags', '„Dienst haben“ = görevde olmak. Hafta sonu çalışıyor.', 'habe ich meistens Dienst'),
    R('Für sein Zimmer im Hotel muss Yannick Miete bezahlen.', 0, 'kostet mich nichts', 'Otel odası ücretsiz. Yüksek kiralar şehirdeki evler için söyleniyor.', 'denn die Mieten sind hoch'),
    R('Yannick möchte Elif nach der Zeit in der Berufsschule treffen.', 1, 'Danach habe ich eine Woche Urlaub und komme nach Hause', '„Danach“ = ondan sonra. „Hast du da Zeit?“ ile buluşmak istediğini söylüyor.')] }] },
  { ...L2, items: [
    { x: `Eine Oma für die Nachbarskinder

Viele junge Familien wohnen weit weg von den eigenen Großeltern. Gleichzeitig gibt es ältere Menschen, die gern Zeit mit Kindern verbringen würden. Der Verein „Gemeinsam“ bringt beide zusammen. 60 sogenannte Leih-Großeltern besuchen einmal in der Woche eine Familie, spielen mit den Kindern oder lesen ihnen vor.
„Wir sind kein Babysitter-Dienst“, betont Leiterin Ines Kaufmann. „Es geht um eine lange Beziehung, nicht um ein paar freie Stunden für die Eltern.“ Deshalb bekommen die Senioren auch kein Geld, sondern nur die Fahrkosten. Bevor es losgeht, führt der Verein mit allen ein Gespräch. Danach treffen sich Familie und Leih-Oma oder Leih-Opa dreimal zur Probe. Erst dann entscheiden beide Seiten, ob sie weitermachen möchten.
Renate Vogt, 71, besucht seit zwei Jahren die Geschwister Emil und Juna. „Am Anfang hatte ich Angst, dass ich zu alt bin und schnell müde werde“, erzählt sie. „Heute fühle ich mich jünger als vorher.“ Der Verein könnte noch viel mehr Familien helfen: Auf jede neue Leih-Oma warten zurzeit fünf Familien. Besonders Männer melden sich selten.`, qs: [
      Q('Der Verein „Gemeinsam“ möchte, dass …', ['zwischen Senioren und Familien eine lange Beziehung entsteht.', 'Eltern abends öfter ausgehen können.', 'Senioren etwas Geld verdienen.'], 'Es geht um eine lange Beziehung', '„Es geht um …“ = asıl konu şu. Boş saatler için „nicht“ diyor, yaşlılar da para almıyor.', 'nicht um ein paar freie Stunden für die Eltern'),
      Q('Bevor sie sich fest entscheiden, …', ['lernen sich beide Seiten bei einigen Treffen kennen.', 'müssen die Senioren einen Kurs besuchen.', 'bezahlen die Familien einen Beitrag.'], 'dreimal zur Probe', '„zur Probe“ = deneme için. Üç buluşmadan sonra karar veriliyor.'),
      Q('Zurzeit gibt es …', ['zu wenige Leih-Großeltern.', 'zu wenige Familien.', 'vor allem männliche Helfer.'], 'Auf jede neue Leih-Oma warten zurzeit fünf Familien', 'Bir kişiye beş aile düşüyor: gönüllü az. Erkekler ise nadiren başvuruyor.', 'Besonders Männer melden sich selten')] },
    { x: `Umsonst mit dem Bus

Seit März fahren in Bergstadt alle Busse am Samstag kostenlos. Die Stadt wollte damit erreichen, dass weniger Menschen mit dem Auto ins Zentrum kommen. Nach sechs Monaten gibt es nun das erste Ergebnis. Samstags fahren 40 Prozent mehr Menschen mit dem Bus als vorher. Die Zahl der Autos in der Innenstadt hat sich dagegen kaum verändert. „Viele neue Fahrgäste sind früher zu Fuß gegangen oder mit dem Rad gefahren“, erklärt Verkehrsplanerin Carla Winter.
Freuen können sich trotzdem die Geschäfte: Weil mehr Leute in die Stadt kommen, verkaufen sie am Samstag deutlich mehr. Auch ältere Menschen sind zufrieden. Kritik kommt von den Busfahrern. Die Busse sind mittags oft so voll, dass nicht alle einsteigen können, und dadurch gibt es Verspätungen.
Die Stadt will das Angebot bis zum Jahresende weiterführen. Damit auch Autofahrer umsteigen, sollen ab Oktober außerdem die Parkplätze im Zentrum teurer werden. Ob die Busse danach kostenlos bleiben, hängt vom Geld ab: Der Versuch kostet die Stadt jeden Monat 30 000 Euro.`, qs: [
      Q('Seit die Busse kostenlos sind, …', ['benutzen mehr Menschen den Bus.', 'fahren viel weniger Autos im Zentrum.', 'gehen mehr Menschen zu Fuß.'], 'Samstags fahren 40 Prozent mehr Menschen mit dem Bus als vorher', 'Araba sayısı „kaum verändert“ = neredeyse değişmedi. Yeni yolcular eskiden yürüyordu.', 'hat sich dagegen kaum verändert'),
      Q('Die Busfahrer kritisieren, dass …', ['mittags zu viele Menschen mitfahren wollen.', 'sie samstags länger arbeiten müssen.', 'die Fahrgäste unfreundlich sind.'], 'Die Busse sind mittags oft so voll', '„so voll, dass …“ = o kadar dolu ki herkes binemiyor.'),
      Q('Ab Oktober …', ['wird das Parken in der Innenstadt teurer.', 'muss man für den Bus wieder bezahlen.', 'fahren die Busse auch sonntags kostenlos.'], 'die Parkplätze im Zentrum teurer werden', 'Otobüs yıl sonuna kadar ücretsiz kalıyor; ekimde pahalanan park yeri.', 'bis zum Jahresende weiterführen')] }] },
  { ...L3, intro: 'Einige Bekannte suchen Arbeit oder einen Ausbildungsplatz. Welche Anzeige passt? Für eine Situation gibt es keine passende Anzeige.', m: [
    'Bäckerei Krume: Verkäufer/in für die Frühschicht, Montag bis Freitag 5–11 Uhr. Erfahrung nicht nötig.',
    'Nachhilfe-Institut Plus: Wir suchen Studierende, die Schülern in Mathematik helfen. Dienstag- und Donnerstagnachmittag.',
    'Hotel Seeblick: Mitarbeiter/in für die Rezeption, Vollzeit, auch nachts. Sehr gutes Englisch und Französisch.',
    'Umzüge Blitz: Starke Helfer für samstags gesucht! Bezahlung noch am selben Tag.',
    'Tierpension Pfote: Wer geht mit unseren Hunden spazieren? Täglich ein bis zwei Stunden, gern auch Rentner.',
    'Taxi Zentral: Fahrer/in mit Führerschein gesucht. Nur Nachtschicht!',
    'Übersetzungsbüro Wort: Wir suchen Muttersprachler für Türkisch und Arabisch. Sie arbeiten von zu Hause.',
    'Gärtnerei Grün: Ausbildungsplatz ab August. Sie sind gern an der frischen Luft? Dann bewerben Sie sich!',
    'Praxis Dr. Sommer: Medizinische Fachangestellte, Teilzeit, nur vormittags. Fertige Ausbildung notwendig.',
    'Café Mokka: Bedienung für Freitag- und Samstagabend gesucht. Gute Deutschkenntnisse, gern Studierende.', NIX], items: [
    SIT('Murat hat kleine Kinder und möchte zu Hause arbeiten. Seine Muttersprache ist Türkisch.', 6, 'Çeviri bürosu: Türkçe ana dili ve evden çalışma.'),
    SIT('Frau Lorenz ist Rentnerin, mag Tiere und möchte sich jeden Tag bewegen.', 4, 'Köpek gezdirme: her gün, emekliler de uygun („gern auch Rentner“).'),
    SIT('Daria hat in einer Arztpraxis gelernt und kann nur arbeiten, wenn ihr Sohn vormittags in der Schule ist.', 8, '„nur vormittags“ ve tamamlanmış meslek eğitimi şartı ona uyuyor.'),
    SIT('Leon ist mit der Schule fertig und möchte einen Beruf lernen, am liebsten draußen.', 7, '„Ausbildungsplatz“ = meslek eğitimi yeri; „an der frischen Luft“ = açık havada.'),
    SIT('Amir hat einen Führerschein und möchte tagsüber als Fahrer arbeiten.', 10, 'Taksi şoförü aranıyor, ama „nur Nachtschicht“ (yalnız gece). Amir gündüz çalışmak istiyor: uygun ilan yok.'),
    SIT('Nina studiert Mathematik und sucht einen Nebenjob. Am Wochenende hat sie keine Zeit.', 1, 'Matematik dersi vermek için öğrenci aranıyor, salı ve perşembe. Kafe hafta sonu olduğu için uymaz.'),
    SIT('Herr Novak steht gern sehr früh auf und sucht eine Arbeit, für die man keine Erfahrung braucht.', 0, '„Frühschicht“ = sabah vardiyası, 5’te başlıyor; deneyim gerekmiyor.')] },
  { ...L4, intro: 'Sie lesen Kommentare zum Thema „Eine Innenstadt ohne Autos“.', items: [
    J('Mein Blumengeschäft liegt mitten im Zentrum. Viele Kunden kaufen große Pflanzen und kommen mit dem Auto. Wenn sie nicht mehr bis vor die Tür fahren können, bestellen sie im Internet. Dann kann ich zumachen. — Heike, 52', 'Ist Heike für eine Innenstadt ohne Autos?', 0, 'Dann kann ich zumachen', 'Müşterilerini kaybetmekten korkuyor: „zumachen“ = dükkânı kapatmak.'),
    J('Klar, am Anfang würden alle schimpfen. Das war bei den Fahrradstraßen genauso, und heute will sie keiner mehr abschaffen. Man muss es einfach einmal machen, dann merken die Leute, wie schön die Stadt sein kann. — Timo, 24', 'Ist Timo für eine Innenstadt ohne Autos?', 1, 'Man muss es einfach einmal machen', 'İtirazların geçeceğini söylüyor, uygulansın istiyor.'),
    J('Ich habe selbst kein Auto und ärgere mich oft über den Lärm. Trotzdem: Mein Mann kann schlecht laufen, und unsere Tochter fährt ihn zum Arzt in der Innenstadt. Solange es keine Lösung für solche Leute gibt, kann ich dem nicht zustimmen. — Frau Şahin, 67', 'Ist Frau Şahin für eine Innenstadt ohne Autos?', 0, 'kann ich dem nicht zustimmen', '„zustimmen“ = onaylamak. Gürültüden şikâyetçi ama yine de onaylamıyor.'),
    J('Ich fahre jeden Tag mit dem Auto zur Arbeit, und ich fahre gern. Aber ins Zentrum? Da steht man nur im Stau. Am Stadtrand parken und dann mit der Bahn weiter, das wäre für alle besser. Die Straßen im Zentrum sollten den Fußgängern gehören. — Robert, 41', 'Ist Robert für eine Innenstadt ohne Autos?', 1, 'Die Straßen im Zentrum sollten den Fußgängern gehören', 'Araba sürmeyi seviyor, ama merkezin yayalara ait olmasını istiyor.'),
    J('Mit zwei kleinen Kindern habe ich an jeder Kreuzung Angst. Auf dem Marktplatz in unserer Nachbarstadt fährt seit einem Jahr niemand mehr, und dort können die Kinder endlich frei herumlaufen. Worauf warten wir noch? — Nadja, 35', 'Ist Nadja für eine Innenstadt ohne Autos?', 1, 'Worauf warten wir noch?', '„Daha neyi bekliyoruz?“ = bizde de olsun.'),
    J('Saubere Luft wollen wir alle, das ist keine Frage. Aber mit Elektroautos haben wir das Problem in ein paar Jahren sowieso gelöst. Die Leute ganz aus der Stadt zu vertreiben, halte ich für übertrieben. — Georg, 60', 'Ist Georg für eine Innenstadt ohne Autos?', 0, 'halte ich für übertrieben', '„für übertrieben halten“ = abartılı bulmak.'),
    J('Alle reden von den Geschäften. In anderen Städten haben die Läden aber sogar mehr verkauft, weil die Leute länger geblieben sind. Dieses Argument überzeugt mich also nicht. Es spricht mehr dafür als dagegen. — Lisa, 29', 'Ist Lisa für eine Innenstadt ohne Autos?', 1, 'Es spricht mehr dafür als dagegen', '„dafür“ = lehine. Onu ikna etmeyen, karşı tarafın dükkân gerekçesi.')] },
  { ...L5, items: [{ intro: 'Sie ziehen in eine neue Wohnung und lesen die Hausordnung.', x: `Hausordnung Gartenstraße 14

Ruhezeiten
Zwischen 22 und 7 Uhr sowie an Sonn- und Feiertagen soll es im Haus ruhig sein. Musikinstrumente dürfen Sie nur an Werktagen bis 20 Uhr spielen, aber höchstens zwei Stunden am Tag. Wenn Sie eine Feier planen, informieren Sie bitte vorher Ihre Nachbarn.
Reinigung
Das Treppenhaus wird einmal in der Woche von einer Firma geputzt. Für den Keller sind die Mieter selbst verantwortlich. Der Putzplan hängt neben der Haustür. Wer in seiner Woche verreist ist, tauscht bitte mit einem Nachbarn.
Waschküche
Die Waschmaschinen im Keller können alle Mieter benutzen. Tragen Sie sich dafür in die Liste ein. Waschmarken bekommen Sie beim Hausmeister.
Sicherheit und Haustiere
Fahrräder und Kinderwagen gehören in den Fahrradraum und nicht ins Treppenhaus, denn dieser Weg muss bei einem Brand frei sein. Grillen ist auf dem Balkon verboten, im Hof aber erlaubt. Kleine Tiere wie Vögel oder Hamster sind erlaubt. Für Hunde und Katzen brauchen Sie die schriftliche Erlaubnis des Vermieters.`, qs: [
    Q('Klavier spielen darf man …', ['werktags höchstens zwei Stunden am Tag.', 'auch sonntags bis 20 Uhr.', 'nur, wenn die Nachbarn einverstanden sind.'], 'höchstens zwei Stunden am Tag', '„höchstens“ = en fazla. Komşulara haber verme kuralı parti için.', 'informieren Sie bitte vorher Ihre Nachbarn'),
    Q('Den Keller …', ['putzen die Mieter.', 'putzt eine Firma.', 'putzt der Hausmeister.'], 'Für den Keller sind die Mieter selbst verantwortlich', 'Firma yalnız merdivenleri temizliyor.', 'Das Treppenhaus wird einmal in der Woche von einer Firma geputzt'),
    Q('Fahrräder …', ['dürfen nicht im Treppenhaus stehen.', 'stellt man in die Waschküche.', 'darf man nur nachts ins Treppenhaus stellen.'], 'gehören in den Fahrradraum und nicht ins Treppenhaus', 'Yangında yol açık kalmalı. „gehören in“ = yeri orasıdır.'),
    Q('Wer eine Katze haben möchte, muss …', ['den Vermieter fragen.', 'die Nachbarn informieren.', 'nichts weiter tun.'], 'brauchen Sie die schriftliche Erlaubnis des Vermieters', '„Erlaubnis“ = izin. İzinsiz olanlar yalnız küçük hayvanlar.', 'Kleine Tiere wie Vögel oder Hamster sind erlaubt')] }] }] },
{ ad: 'Set 3', teile: [
  { ...L1, items: [{ x: `Ein halbes Jahr auf der Insel

Hallo zusammen,
heute schreibe ich euch zum letzten Mal von der Insel. Morgen fährt mein Schiff, und mein halbes Jahr als Freiwillige im Vogelschutz ist vorbei.
Vor einem Jahr saß ich noch jeden Tag in Kassel im Büro und habe Rechnungen geprüft. Die Arbeit war nicht schlecht, aber irgendwann konnte ich keine Zahlen mehr sehen. Als mir mein Chef eine Pause ohne Gehalt anbot, habe ich nicht lange überlegt. Von der Stelle hier hat mir meine Cousine erzählt. Eine Anzeige hatte ich gar nicht gesehen.
Unser Haus liegt allein am Strand, zum nächsten Laden braucht man zu Fuß fast eine Stunde. Wir waren zu viert: zwei Studenten, ein Rentner und ich. Ich hatte Sorge, dass es mit so verschiedenen Leuten Streit gibt. Das Gegenteil war der Fall: Abends haben wir zusammen gekocht und stundenlang geredet.
Mein Tag begann um fünf Uhr. Dann habe ich die Vögel gezählt und alles in eine Liste geschrieben. Das klingt langweilig, aber diese ruhigen Stunden mochte ich am liebsten. Schwieriger waren die Führungen für Touristen. Vor Gruppen zu sprechen, macht mich nervös, und daran hat sich bis heute nichts geändert.
Im April gab es einen starken Sturm. Drei Tage lang fuhr kein Schiff, und am Ende hatten wir nur noch Nudeln. Angst hatte ich nicht, aber ich habe gelernt, wie wenig man eigentlich braucht.
Und jetzt? Am Montag sitze ich wieder in meinem alten Büro. Ich freue mich sogar darauf, vor allem auf die Kollegen. Ganz ohne Natur geht es aber nicht mehr: In Kassel habe ich schon eine Gruppe gefunden, die am Wochenende Vögel beobachtet. Beim nächsten Treffen bin ich dabei.
Eure Judith`, qs: [
    R('Judith hat durch eine Anzeige von der Stelle auf der Insel erfahren.', 0, 'hat mir meine Cousine erzählt', 'İşi kuzeninden duymuş; ilanı hiç görmemiş.', 'Eine Anzeige hatte ich gar nicht gesehen'),
    R('Judith hat sich mit den anderen Freiwilligen gut verstanden.', 1, 'Das Gegenteil war der Fall', 'Kavga çıkar diye korkmuş, ama tam tersi olmuş („das Gegenteil“).', 'dass es mit so verschiedenen Leuten Streit gibt'),
    R('Judith hat es Spaß gemacht, die Vögel zu zählen.', 1, 'diese ruhigen Stunden mochte ich am liebsten', '„Das klingt langweilig, aber …“: kulağa sıkıcı geliyor, ama en sevdiği saatler bunlarmış.', 'Das klingt langweilig'),
    R('Heute ist es für Judith kein Problem mehr, vor Gruppen zu sprechen.', 0, 'daran hat sich bis heute nichts geändert', 'Hâlâ heyecanlanıyor: „bis heute nichts geändert“ = bugüne kadar değişmedi.'),
    R('Während des Sturms hatte Judith große Angst.', 0, 'Angst hatte ich nicht', 'Yalnız yiyecek azalmış; korkmamış.', 'am Ende hatten wir nur noch Nudeln'),
    R('Judith geht zurück an ihren früheren Arbeitsplatz.', 1, 'Am Montag sitze ich wieder in meinem alten Büro', '„früher“ = „alt“: eski iş yerine dönüyor.')] }] },
  { ...L2, items: [
    { x: `Ein Kino für 900 Einwohner

Als das letzte Kino in der Nähe schloss, mussten die Menschen in Oberfeld 40 Kilometer fahren, um einen Film zu sehen. Das wollten einige von ihnen nicht akzeptieren. Vor drei Jahren haben sie deshalb in der alten Feuerwehr ihres Dorfes ein eigenes Kino eröffnet. Es hat 60 Plätze, und die Sessel stammen aus einem Theater, das umgebaut wurde.
Verdienen möchte hier niemand etwas. 25 Freiwillige verkaufen Karten, kümmern sich um die Technik und putzen nach der Vorstellung. „Das Schwierigste ist nicht das Geld“, sagt Vereinsleiter Bernd Acker. „Schwierig war immer die Frage, welchen Film wir zeigen.“ Darum entscheidet seit letztem Jahr das Publikum: Nach jeder Vorstellung kann man einen Zettel mit einem Wunsch in einen Kasten werfen. Gezeigt wird der Film, den die meisten sehen möchten.
Am beliebtesten ist der Sonntagnachmittag. Dann gibt es vor dem Film selbst gebackenen Kuchen, und danach bleiben fast alle noch sitzen, um sich zu unterhalten. „Manche kennen den Film schon und kommen trotzdem“, erzählt Acker. „Ihnen geht es um die Gemeinschaft.“ Im nächsten Winter will der Verein zum ersten Mal auch Filme in anderen Sprachen zeigen, denn im Dorf leben inzwischen Familien aus neun Ländern.`, qs: [
      Q('In diesem Text geht es um ein Kino, …', ['das Dorfbewohner selbst organisieren.', 'das in einem alten Theater liegt.', 'das bald schließen muss.'], 'in der alten Feuerwehr ihres Dorfes ein eigenes Kino eröffnet', 'Köylüler sinemayı kendileri kurmuş, gönüllüler çalışıyor. Tiyatrodan gelen yalnız koltuklar.', 'die Sessel stammen aus einem Theater'),
      Q('Welcher Film gezeigt wird, …', ['bestimmen die Besucher.', 'bestimmt Bernd Acker.', 'hängt vom Preis ab.'], 'Darum entscheidet seit letztem Jahr das Publikum', '„das Publikum“ = seyirciler. En çok istenen film gösteriliyor.'),
      Q('Manche Leute kommen am Sonntagnachmittag vor allem, weil sie …', ['gern mit anderen zusammen sind.', 'dann weniger für die Karte bezahlen.', 'einen neuen Film sehen wollen.'], 'Ihnen geht es um die Gemeinschaft', '„Gemeinschaft“ = birliktelik. Filmi zaten biliyorlar.', 'Manche kennen den Film schon und kommen trotzdem')] },
    { x: `Eine Stunde länger schlafen

Am Gymnasium in Bergstadt beginnt der Unterricht seit einem Jahr erst um neun Uhr statt um acht. Die Idee kam nicht von den Schülern, sondern von der Schulärztin. Sie hatte bemerkt, dass viele Jugendliche schon am Morgen mit Kopfschmerzen zu ihr kamen.
Jetzt hat die Schule 600 Schülerinnen und Schüler gefragt, wie sie die neue Zeit finden. Drei von vier sind zufrieden. Sie fühlen sich im Unterricht wacher und frühstücken häufiger zu Hause. Die Noten sind allerdings nicht besser geworden. „Das haben wir auch nicht erwartet“, sagt Schulleiterin Petra Lindner. „Wichtiger ist mir, dass die Jugendlichen jetzt seltener fehlen.“
Nicht alle sind begeistert. Weil der Unterricht nun bis 16 Uhr dauert, bleibt manchen weniger Zeit für Sport und Freunde. Auch für Familien, in denen die Eltern früh zur Arbeit müssen, war die neue Zeit zuerst ein Problem. Für sie hat die Schule eine Lösung gefunden: Die Bibliothek öffnet schon um halb acht. Dort kann man lesen oder Hausaufgaben machen. Im Sommer entscheidet die Schule, ob es bei der neuen Zeit bleibt. Vorher sollen auch die Lehrer ihre Meinung sagen.`, qs: [
      Q('Der Unterricht beginnt später, weil …', ['es vielen Jugendlichen morgens nicht gut ging.', 'die Schüler selbst diese Idee hatten.', 'die Lehrer morgens zu müde waren.'], 'dass viele Jugendliche schon am Morgen mit Kopfschmerzen zu ihr kamen', 'Fikir öğrencilerden değil, baş ağrılarını fark eden okul doktorundan geliyor.', 'Die Idee kam nicht von den Schülern'),
      Q('Seit der Änderung …', ['kommen die Schüler regelmäßiger zum Unterricht.', 'bekommen die Schüler bessere Noten.', 'frühstücken die Schüler öfter in der Schule.'], 'dass die Jugendlichen jetzt seltener fehlen', '„seltener fehlen“ = daha az devamsızlık. Notlar değişmedi, kahvaltı da evde.', 'Die Noten sind allerdings nicht besser geworden'),
      Q('Schüler, die schon früh kommen, …', ['können in der Bibliothek bleiben.', 'bekommen dort ein Frühstück.', 'dürfen nachmittags früher gehen.'], 'Die Bibliothek öffnet schon um halb acht', '„halb acht“ = 7.30. Orada okuyabilir ya da ödev yapabilirler.')] }] },
  { ...L3, intro: 'Einige Bekannte planen ihren Urlaub. Welche Anzeige passt? Für eine Situation gibt es keine passende Anzeige.', m: [
    'Bauernhof Huber: Ferien mit Kühen und Ziegen! Große Familienzimmer, Kinder dürfen im Stall helfen. Hunde sind leider nicht erlaubt.',
    'Städtereise Wien: Drei Tage mit dem Bus, Hotel im Zentrum, Stadtführung inklusive. Abfahrt jeden Freitag.',
    'Segelschule Wind: Kurs für Anfänger ab 18 Jahren, eine Woche. Sie schlafen auf dem Schiff.',
    'Berghütte Adler: Kein Internet, kein Fernseher, keine Straße. Für alle, die Ruhe suchen.',
    'Sprachreise Dublin: Vormittags Englischkurs, nachmittags Ausflüge. Wohnen bei Gastfamilien. Für Erwachsene.',
    'Ferienwohnung am Meer: Zwei Zimmer, Garten, Hunde willkommen. Nur von Oktober bis März.',
    'Feriencamp am See: Zwei Wochen Sport und Spaß für 12- bis 16-Jährige, mit Betreuern. Im Juli und August.',
    'Kurhotel Sonnenhof: Massagen und Gymnastik für einen gesunden Rücken. Aufzug vorhanden.',
    'Radreise Bodensee: Sieben Tage, jeden Tag 40 Kilometer. Ihr Gepäck bringen wir mit dem Auto ins nächste Hotel.',
    'Last Minute Kreta: Eine Woche Strandhotel, Flug inklusive. Abflug schon diesen Samstag!', NIX], items: [
    SIT('Herr Ahrens hat im November Urlaub und möchte seinen Hund mitnehmen.', 5, 'Köpek kabul ediliyor („willkommen“) ve ev ekimden marta kadar açık.'),
    SIT('Emma ist 14. Ihre Eltern müssen im Sommer arbeiten, aber sie möchte gern wegfahren.', 6, '12–16 yaş için, görevliler eşliğinde („mit Betreuern“), temmuz ve ağustosta.'),
    SIT('Familie Blum möchte mit ihren Kindern und ihrem Hund auf einem Bauernhof wohnen.', 10, 'Çiftlik ilanı var, ama köpek yasak („nicht erlaubt“). Bu yüzden uygun ilan yok.'),
    SIT('Kadir hat ein neues Fahrrad und möchte damit eine Woche unterwegs sein, aber ohne schweres Gepäck.', 8, 'Yedi günlük bisiklet turu; bagajı („Gepäck“) araba taşıyor.'),
    SIT('Olga hat ganz plötzlich eine Woche frei bekommen und möchte sofort in den Süden fliegen.', 9, 'Uçak bu cumartesi kalkıyor. „Last Minute“ = son dakika.'),
    SIT('Jens braucht eine Fremdsprache für seinen Beruf und möchte sie im Urlaub üben.', 4, 'Sabahları İngilizce kursu, konaklama aile yanında.'),
    SIT('Frau Nowak hat oft Rückenschmerzen und möchte im Urlaub etwas dagegen tun.', 7, 'Sırt için masaj ve jimnastik.')] },
  { ...L4, intro: 'Sie lesen Kommentare zum Thema „Geschäfte ohne Bargeld“.', items: [
    J('Meine Enkel bekommen von mir ab und zu fünf Euro für ein Eis. Kinder verstehen erst, was etwas kostet, wenn sie das Geld in der Hand halten und an der Kasse abgeben. Mit einer Karte lernen sie das nie. — Birgit, 58', 'Ist Birgit für Geschäfte ohne Bargeld?', 0, 'Mit einer Karte lernen sie das nie', 'Çocukların paranın değerini kartla öğrenemeyeceğini söylüyor.'),
    J('In meiner Bäckerei zähle ich jeden Abend eine Stunde lang Münzen und bringe sie dann zur Bank. Wenn jemand mit der Karte zahlt, ist alles in drei Sekunden erledigt. Von mir aus könnten wir morgen damit anfangen. — Kemal, 37', 'Ist Kemal für Geschäfte ohne Bargeld?', 1, 'Von mir aus könnten wir morgen damit anfangen', '„Von mir aus“ = bana kalsa: hemen yarın başlayalım.'),
    J('Ich selbst habe seit Monaten keinen Geldschein mehr benutzt, ich zahle alles mit dem Handy. Aber letzte Woche hat im Supermarkt die Technik nicht funktioniert. Einkaufen konnten nur die Leute mit Münzen und Scheinen. Beides muss möglich bleiben. — Svenja, 26', 'Ist Svenja für Geschäfte ohne Bargeld?', 0, 'Beides muss möglich bleiben', 'Kendisi telefonla ödüyor, ama nakit de kalsın istiyor.'),
    J('Viele denken, dass Leute in meinem Alter nur mit Scheinen zahlen. So ein Unsinn! Mir hat man einmal am Geldautomaten die Brieftasche gestohlen. Ohne Bargeld in der Tasche fühle ich mich viel sicherer, und so sollte es überall sein. — Rolf, 71', 'Ist Rolf für Geschäfte ohne Bargeld?', 1, 'so sollte es überall sein', 'Nakitsiz daha güvende hissediyor; her yerde böyle olsun diyor.'),
    J('Praktisch ist es ja, das gebe ich zu. Aber wer immer mit der Karte zahlt, zeigt der Bank sein ganzes Leben: wann er in der Apotheke war, wo er isst, was er kauft. Das geht niemanden etwas an. Darauf lasse ich mich nicht ein. — Aylin, 33', 'Ist Aylin für Geschäfte ohne Bargeld?', 0, 'Darauf lasse ich mich nicht ein', '„sich auf etwas einlassen“ = bir şeye razı olmak. Pratik buluyor, ama kabul etmiyor.'),
    J('Ich bin Busfahrer. Früher musste ich ständig Geld wechseln, und wir hatten immer Verspätung. Seit man bei uns nur noch mit Karte zahlen kann, sind wir pünktlich. Am Anfang haben viele geschimpft, heute spricht keiner mehr darüber. Die Läden sollten es genauso machen. — Marek, 45', 'Ist Marek für Geschäfte ohne Bargeld?', 1, 'Die Läden sollten es genauso machen', 'Otobüste işe yaramış; dükkânlar da aynısını yapsın istiyor.'),
    J('Ich berate Menschen, die Schulden haben. Viele von ihnen geben mit der Karte mehr aus, als sie haben, ohne es zu merken. Mit Scheinen im Portemonnaie sehen sie sofort, wie viel noch da ist. Diese Möglichkeit darf man ihnen nicht wegnehmen. — Ines, 50', 'Ist Ines für Geschäfte ohne Bargeld?', 0, 'Diese Möglichkeit darf man ihnen nicht wegnehmen', '„wegnehmen“ = elinden almak: nakit imkânı kalmalı.')] },
  { ...L5, items: [{ intro: 'Sie möchten einen Kurs an der Volkshochschule besuchen und lesen die Regeln.', x: `Volkshochschule am Park: Regeln für Teilnehmer

Anmeldung
Sie können sich persönlich, per Post oder im Internet anmelden, aber nicht am Telefon. Wer schon etwas gelernt hat, macht vor einem Sprachkurs bitte einen kostenlosen Test. So finden wir die richtige Gruppe für Sie.
Bezahlung
Bezahlen Sie den Kurs bitte spätestens eine Woche vor dem Beginn. Schüler, Studierende und Arbeitslose zahlen die Hälfte. Schicken Sie uns dafür eine Kopie Ihres Ausweises. Bücher sind nicht im Preis enthalten.
Abmeldung
Bis zehn Tage vor Kursbeginn können Sie sich kostenlos abmelden. Danach müssen Sie den ganzen Preis bezahlen, auch wenn Sie krank sind. Sie dürfen aber eine andere Person an Ihrer Stelle schicken.
Wenn der Kurs ausfällt
Bei weniger als acht Anmeldungen findet der Kurs nicht statt, und Sie bekommen Ihr Geld zurück. Ist eine Lehrkraft krank, holen wir die Stunde am Ende des Kurses nach.
Im Kursraum
Getränke sind erlaubt, essen können Sie in der Cafeteria. Eine Bescheinigung über den Kurs bekommen Sie, wenn Sie mindestens 80 Prozent der Stunden besucht haben.`, qs: [
    Q('Für einen Kurs kann man sich … anmelden.', ['im Internet', 'am Telefon', 'nur persönlich'], 'persönlich, per Post oder im Internet anmelden', 'Üç yol var; telefon özellikle dışarıda bırakılmış.', 'aber nicht am Telefon'),
    Q('Wer keine Arbeit hat, …', ['zahlt nur den halben Preis.', 'bekommt die Bücher umsonst.', 'muss erst nach dem Kurs bezahlen.'], 'Schüler, Studierende und Arbeitslose zahlen die Hälfte', '„arbeitslos“ = işsiz; „die Hälfte“ = yarısı. Kitaplar fiyata dâhil değil.', 'Bücher sind nicht im Preis enthalten'),
    Q('Wenn man zwei Tage vor dem Kurs krank wird, …', ['darf jemand anderes den Platz nehmen.', 'bekommt man sein Geld zurück.', 'kann man sich noch kostenlos abmelden.'], 'Sie dürfen aber eine andere Person an Ihrer Stelle schicken', 'Ücretsiz iptal yalnız 10 gün öncesine kadar. Sonra ancak yerine başkası gelebilir.', 'auch wenn Sie krank sind'),
    Q('Wenn die Lehrkraft krank ist, …', ['findet der Unterricht später statt.', 'zahlt man für den Kurs weniger.', 'kommt immer eine andere Lehrkraft.'], 'holen wir die Stunde am Ende des Kurses nach', '„nachholen“ = telafi etmek.')] }] }] }];

window.GOETHE_H = [
{ ad: 'Set 1', teile: [
  { ...H1, items: [
    { intro: 'Sie hören eine Nachricht auf dem Anrufbeantworter.', x: 'Guten Tag, Herr Demir, hier ist das Autohaus Schubert, Wagner am Apparat. Ihr Wagen ist leider noch nicht fertig. Die Bremsen haben wir gewechselt, aber ein Teil für die Klimaanlage ist noch nicht gekommen. Wir erwarten es morgen früh. Sie können das Auto also morgen ab 16 Uhr abholen. Wir schließen um 18 Uhr. Wenn Sie bis dahin einen Wagen brauchen, leihen wir Ihnen gern einen, das kostet Sie nichts. Rufen Sie uns dann bitte heute noch zurück. Auf Wiederhören.', qs: [
      R('Herr Demir kann sein Auto heute abholen.', 0, 'morgen ab 16 Uhr abholen', '„noch nicht fertig“; araba yarın 16’dan sonra hazır.'),
      Q('Herr Demir soll anrufen, wenn er …', ['für die Zeit einen anderen Wagen braucht.', 'das Auto später abholen möchte.', 'neue Bremsen möchte.'], 'Wenn Sie bis dahin einen Wagen brauchen', '„leihen“ = ödünç vermek. „dann“ bu duruma bağlı: araba gerekiyorsa arayacak.')] },
    { intro: 'Sie hören den Wetterbericht im Radio.', x: 'Und nun das Wetter für Norddeutschland. Heute Vormittag bleibt es an der Küste noch trocken, im Landesinneren regnet es schon. Am Nachmittag gibt es dann überall starken Wind und Gewitter. Bleiben Sie, wenn möglich, zu Hause, und parken Sie Ihr Auto nicht unter Bäumen. Die Temperaturen liegen bei 14 Grad. Morgen beruhigt sich das Wetter, und ab Donnerstag kommt die Sonne zurück. Dann wird es mit 22 Grad deutlich wärmer.', qs: [
      R('Am Nachmittag wird das Wetter an der Küste schlechter.', 1, 'Am Nachmittag gibt es dann überall starken Wind und Gewitter', 'Sabah kıyı kuru; öğleden sonra „überall“ (her yerde) fırtına.'),
      Q('Ab Donnerstag ist es …', ['sonnig und wärmer.', 'trocken, aber windig.', 'kühl und regnerisch.'], 'ab Donnerstag kommt die Sonne zurück', 'Güneş geri geliyor ve 22 derece oluyor.')] },
    { intro: 'Sie hören eine Durchsage am Bahnhof.', x: 'Meine Damen und Herren auf Gleis 4. Der Intercity nach Hamburg, Abfahrt 13 Uhr 05, hat heute wegen einer technischen Störung etwa 50 Minuten Verspätung. Reisende nach Hannover können den Regionalexpress um 13 Uhr 20 von Gleis 9 nehmen. Ihre Fahrkarte gilt auch in diesem Zug. Reisende nach Hamburg warten bitte auf den Intercity. Im Reisezentrum bekommen Sie für die Wartezeit ein kostenloses Getränk. Wir bitten um Entschuldigung.', qs: [
      R('Der Intercity nach Hamburg fährt heute nicht.', 0, 'etwa 50 Minuten Verspätung', '„Verspätung“ = gecikme; tren iptal değil, geç geliyor.'),
      Q('Reisende nach Hannover …', ['können einen anderen Zug nehmen.', 'müssen eine neue Fahrkarte kaufen.', 'sollen auf Gleis 4 warten.'], 'können den Regionalexpress um 13 Uhr 20 von Gleis 9 nehmen', 'Bilet öbür trende de geçerli („gilt auch“). Bekleyecek olan Hamburg yolcuları.', 'Ihre Fahrkarte gilt auch in diesem Zug')] },
    { intro: 'Sie hören eine Durchsage im Museum.', x: 'Liebe Besucherinnen und Besucher, unser Museum schließt in dreißig Minuten, um 18 Uhr. Bitte gehen Sie langsam zum Ausgang. Das Café im Erdgeschoss hat bereits geschlossen, der Museumsladen ist aber noch bis 18 Uhr 15 für Sie geöffnet. Vergessen Sie nicht, Ihre Taschen aus den Schränken zu holen, denn diese werden jeden Abend geleert. Noch ein Hinweis: Am kommenden Sonntag ist der Eintritt für alle frei. Wir freuen uns auf Ihren Besuch.', qs: [
      R('Im Museumsladen kann man jetzt noch einkaufen.', 1, 'der Museumsladen ist aber noch bis 18 Uhr 15 für Sie geöffnet', 'Kapanan kafe („bereits geschlossen“); dükkân 18.15’e kadar açık.', 'Das Café im Erdgeschoss hat bereits geschlossen'),
      Q('Am Sonntag …', ['kostet der Besuch nichts.', 'ist das Museum geschlossen.', 'öffnet das Museum später.'], 'ist der Eintritt für alle frei', '„Eintritt frei“ = giriş ücretsiz.')] },
    { intro: 'Sie hören eine Nachricht auf der Mailbox.', x: 'Hallo Carla, hier ist Mehmet. Du, wegen Samstag: Das Picknick im Park können wir vergessen, es soll den ganzen Tag regnen. Ich habe mit den anderen gesprochen, und wir treffen uns jetzt bei Julia, so gegen sieben. Sie macht Pizza für alle. Getränke hat sie schon gekauft. Kannst du vielleicht einen Nachtisch mitbringen? Und Julia fragt, ob dein Bruder auch kommt, sie muss wissen, wie viele wir sind. Schreib ihr bitte bis morgen. Bis dann!', qs: [
      R('Die Freunde treffen sich wegen des Wetters nicht im Park.', 1, 'wir treffen uns jetzt bei Julia', 'Yağmur bekleniyor; piknik yerine Julia’da buluşuyorlar.', 'Das Picknick im Park können wir vergessen'),
      Q('Carla soll …', ['etwas Süßes mitbringen.', 'Getränke kaufen.', 'Pizza machen.'], 'Kannst du vielleicht einen Nachtisch mitbringen?', '„Nachtisch“ = tatlı. İçecekler alınmış, pizzayı Julia yapıyor.', 'Getränke hat sie schon gekauft')] }] },
  { ...H2, items: [{ intro: 'Sie nehmen an einer Führung durch eine Schokoladenfabrik teil.', x: 'Guten Tag und herzlich willkommen in der Schokoladenfabrik Lorenz. Mein Name ist Tanja Fuchs, und ich führe Sie heute durch unser Haus. Die Führung dauert ungefähr eine Stunde. Danach können Sie im Café noch selbst eine Tafel Schokolade machen. Das ist im Preis schon enthalten. Kurz zur Geschichte: Herr Lorenz hat hier vor etwa hundert Jahren eigentlich eine Bäckerei eröffnet. Zu Weihnachten machte seine Frau Pralinen für die Kunden, und die waren bald beliebter als das Brot. Fünf Jahre später gab es dann nur noch Schokolade. Heute arbeiten 120 Menschen bei uns, und die Firma gehört noch immer der Familie. Unseren Kakao kaufen wir direkt bei Bauern in Ghana, ohne Händler dazwischen. Das ist für uns etwas teurer, aber die Bauern verdienen mehr, und wir wissen genau, woher die Ware kommt. Gleich gehen wir in die Produktion. Dort gibt es ein paar wichtige Regeln. Bitte ziehen Sie die weißen Mäntel an und legen Sie Ringe und Uhren ab. Fotografieren dürfen Sie gern, nur bitte ohne Blitz. Probieren dürfen Sie in der Produktion leider nichts, aber am Ende bekommt jeder ein kleines Paket. Noch ein Tipp für alle, die gern einkaufen: In unserem Laden neben dem Eingang finden Sie Schokolade mit kleinen Fehlern zum halben Preis. Sie schmeckt genauso gut! Der Laden schließt heute allerdings schon um 17 Uhr. Haben Sie noch Fragen? Nein? Dann kommen Sie bitte mit.', qs: [
    Q('Nach der Führung können die Besucher …', ['selbst Schokolade herstellen.', 'einen Film über die Firma sehen.', 'mit dem Chef sprechen.'], 'können Sie im Café noch selbst eine Tafel Schokolade machen', '„herstellen“ = „machen“ = üretmek.'),
    Q('Am Anfang war die Firma …', ['eine Bäckerei.', 'ein Café.', 'ein Geschäft für Kakao.'], 'eigentlich eine Bäckerei eröffnet', 'Önce fırındı; beş yıl sonra yalnız çikolata üretmeye başladı.'),
    Q('Die Firma kauft direkt bei den Bauern. Deshalb …', ['bekommen die Bauern mehr Geld.', 'ist der Kakao billiger.', 'kommt der Kakao schneller an.'], 'die Bauern verdienen mehr', 'Aracı yok. Firma için daha pahalı, ama çiftçi daha çok kazanıyor.', 'Das ist für uns etwas teurer'),
    Q('In der Produktion darf man …', ['Fotos machen.', 'Schokolade probieren.', 'seine Uhr tragen.'], 'Fotografieren dürfen Sie gern', 'Fotoğraf serbest, yalnız flaşsız. Tatmak yasak, saat çıkarılmalı.', 'Probieren dürfen Sie in der Produktion leider nichts'),
    Q('Im Laden kann man heute …', ['Schokolade mit kleinen Fehlern billiger kaufen.', 'bis zum Abend einkaufen.', 'nur mit Karte bezahlen.'], 'Schokolade mit kleinen Fehlern zum halben Preis', '„zum halben Preis“ = yarı fiyatına. Dükkân bugün 17’de kapanıyor.', 'schließt heute allerdings schon um 17 Uhr')] }] },
  { ...H3, wer: { A: 'Nina', B: 'Jakob' }, items: [{ intro: 'Sie stehen an der Haltestelle und hören, wie sich Nina und Jakob über eine Reise unterhalten.', x: [
    ['A', 'Hallo Jakob! Wir haben uns ja ewig nicht gesehen. Du bist ganz braun, warst du im Urlaub?'],
    ['B', 'Hallo Nina! Ja, ich bin vorgestern zurückgekommen. Ich bin zehn Tage mit dem Fahrrad an der Donau entlanggefahren, von Passau bis nach Wien.'],
    ['A', 'Toll! Ganz allein?'],
    ['B', 'Geplant war es mit meinem Bruder. Aber der hat sich kurz vorher den Fuß verletzt. Erst wollte ich alles absagen, doch dann bin ich einfach allein losgefahren.'],
    ['A', 'Und, war das nicht langweilig?'],
    ['B', 'Überhaupt nicht. Ich habe jeden Tag Leute kennengelernt. Mit einem Paar aus Holland bin ich sogar drei Tage zusammen gefahren.'],
    ['A', 'Hast du auf Campingplätzen geschlafen?'],
    ['B', 'Das hatte ich vor, das Zelt war auch dabei. Aber in der ersten Nacht hat es so stark geregnet, dass alles nass war. Danach habe ich nur noch in kleinen Pensionen übernachtet. Das war teurer, aber viel bequemer.'],
    ['A', 'Ist der Weg schwer? Ich fahre ja nur in der Stadt Rad.'],
    ['B', 'Nein, das schaffst du auch. Es ist fast alles flach. Viele fahren sogar mit kleinen Kindern.'],
    ['A', 'Klingt gut. Mein Problem ist nur, dass mein Rad uralt ist.'],
    ['B', 'Dann leih dir eins! In Passau gibt es mehrere Geschäfte, und in Wien gibst du das Rad einfach wieder ab. Das habe ich auch so gemacht.'],
    ['A', 'Praktisch. Und was hat dir am besten gefallen?'],
    ['B', 'Alle reden immer von Wien, aber ehrlich gesagt war mir die Stadt zu voll. Am schönsten fand ich die kleinen Dörfer zwischen den Weinbergen.'],
    ['A', 'Ich glaube, ich frage mal meine Schwester, ob sie im September mit mir fährt. Kannst du mir ein paar Adressen geben?'],
    ['B', 'Klar, ich habe alles aufgeschrieben. Ich schicke dir heute Abend die Liste. Oh, da kommt mein Bus! Mach’s gut!']], qs: [
    R('Jakob wollte die Reise eigentlich mit seinem Bruder machen.', 1, 'Geplant war es mit meinem Bruder', 'Kardeşi ayağını incitince yalnız gitmiş.'),
    R('Jakob hat sich auf der Reise oft gelangweilt.', 0, 'Überhaupt nicht', '„Überhaupt nicht“ = hiç de değil. Her gün insanlarla tanışmış.'),
    R('Jakob hat meistens im Zelt geschlafen.', 0, 'Danach habe ich nur noch in kleinen Pensionen übernachtet', 'Çadırı yalnız ilk gece kullanmış.', 'das Zelt war auch dabei'),
    R('Die Strecke ist auch für Menschen geeignet, die selten lange Touren machen.', 1, 'Es ist fast alles flach', 'Yol neredeyse düz; küçük çocukla gidenler bile var.'),
    R('Jakob ist mit seinem eigenen Fahrrad gefahren.', 0, 'Das habe ich auch so gemacht', 'Bisikleti Passau’da kiralayıp Viyana’da bırakmış: „auch so“.'),
    R('Wien hat Jakob am besten gefallen.', 0, 'Am schönsten fand ich die kleinen Dörfer', 'Viyana ona fazla kalabalık gelmiş („zu voll“).', 'war mir die Stadt zu voll'),
    R('Nina möchte diese Tour vielleicht auch machen.', 1, 'ich frage mal meine Schwester, ob sie im September mit mir fährt', 'Kız kardeşine soracak ve adres istiyor.')] }] },
  { ...H4, wer: { M: 'Moderatorin', A: 'Frau Held', B: 'Herr Kurz' }, m: ['Moderatorin', 'Anja Held, Lehrerin', 'Stefan Kurz, Vater'], items: [{ intro: 'Die Moderatorin der Sendung „Treffpunkt“ spricht mit der Lehrerin Anja Held und dem Vater Stefan Kurz über das Thema „Brauchen Grundschulkinder Hausaufgaben?“. Wer sagt was?', x: [
    ['M', 'Guten Abend, liebe Hörerinnen und Hörer. Unser Thema heute: Hausaufgaben in der Grundschule. Bei mir im Studio sind die Lehrerin Anja Held und Stefan Kurz, Vater von drei Kindern. Herr Kurz, Sie möchten die Hausaufgaben abschaffen. Warum?'],
    ['B', 'Weil sie bei uns jeden Nachmittag kaputt machen. Die Kinder kommen um vier Uhr nach Hause, sind müde und sollen dann noch rechnen. Am Ende streiten wir fast immer.'],
    ['A', 'Das höre ich oft, Herr Kurz. Zehn oder fünfzehn Minuten sind aber genug. Wenn ein Kind länger braucht, darf es bei mir aufhören, und die Eltern schreiben mir das kurz.'],
    ['M', 'Frau Held, was lernen Kinder denn durch Hausaufgaben?'],
    ['A', 'Vor allem, selbstständig zu arbeiten. In der Klasse helfe ich sofort. Zu Hause müssen sie selbst überlegen, wie sie anfangen.'],
    ['B', 'Aber genau das passiert doch nicht! Bei vielen sitzen die Eltern daneben. Und wer Eltern hat, die nicht helfen können, hat Pech. Das finde ich ungerecht.'],
    ['M', 'Das ist ein wichtiger Punkt. Ich erinnere mich an meine eigene Schulzeit: Meine Mutter konnte mir nie helfen, weil sie abends gearbeitet hat. Frau Held, was tut Ihre Schule für solche Kinder?'],
    ['A', 'Wir bieten am Nachmittag eine Gruppe an, in der die Kinder ihre Aufgaben machen. Das kostet nichts.'],
    ['B', 'Das ist gut. Noch besser wäre es aber, wenn die Kinder alles im Unterricht üben würden. Nachmittags sollen sie draußen spielen und Freunde treffen. Dabei lernen sie auch etwas.'],
    ['A', 'Dafür bräuchten wir mehr Stunden, und die haben wir nicht. Außerdem sehen die Eltern durch die Hausaufgaben, was ihr Kind gerade lernt.'],
    ['B', 'Dafür reicht mir ein Gespräch mit der Lehrerin zweimal im Jahr.'],
    ['M', 'Es gibt ja Schulen, an denen Hausaufgaben nur noch freiwillig sind. Wäre das ein Weg, Frau Held?'],
    ['A', 'Das haben wir ein halbes Jahr probiert. Am Ende haben nur die Kinder gearbeitet, die sowieso gut waren.'],
    ['B', 'Vielleicht könnte man wenigstens in den Ferien ganz darauf verzichten. Das würde uns schon helfen.'],
    ['A', 'Damit bin ich einverstanden, Herr Kurz.'],
    ['M', 'Da sind Sie sich also einmal einig! Vielen Dank für das Gespräch.']], qs: [
    M('Hausaufgaben führen in unserer Familie zu Streit.', 2, 'Am Ende streiten wir fast immer', 'Üç çocuk babası Herr Kurz kendi evini anlatıyor.'),
    M('Wer zu lange für die Aufgaben braucht, muss nicht weitermachen.', 1, 'Wenn ein Kind länger braucht, darf es bei mir aufhören', '„bei mir“ = benim sınıfımda; öğretmen konuşuyor.'),
    M('Kinder lernen durch Hausaufgaben, ohne Hilfe zu arbeiten.', 1, 'Vor allem, selbstständig zu arbeiten', '„selbstständig“ = tek başına, bağımsız.'),
    M('Hausaufgaben sind unfair, weil nicht alle Eltern helfen können.', 2, 'Das finde ich ungerecht', '„ungerecht“ = „unfair“ = adaletsiz.'),
    M('Meine Mutter hatte keine Zeit, mir bei den Aufgaben zu helfen.', 0, 'Meine Mutter konnte mir nie helfen, weil sie abends gearbeitet hat', 'Sunucu kendi okul yıllarını hatırlıyor.'),
    M('Am Nachmittag brauchen Kinder Zeit zum Spielen.', 2, 'Nachmittags sollen sie draußen spielen und Freunde treffen', 'Baba, alıştırmaların derste yapılmasını istiyor.'),
    M('Hausaufgaben zeigen den Eltern, was in der Schule gelernt wird.', 1, 'sehen die Eltern durch die Hausaufgaben, was ihr Kind gerade lernt', 'Öğretmenin gerekçesi. Babaya yılda iki görüşme yetiyor.'),
    M('An manchen Schulen müssen die Kinder keine Hausaufgaben machen.', 0, 'an denen Hausaufgaben nur noch freiwillig sind', '„freiwillig“ = gönüllü, zorunlu değil. Bunu sunucu söylüyor.')] }] }] },
{ ad: 'Set 2', teile: [
  { ...H1, items: [
    { intro: 'Sie hören eine Nachricht auf dem Anrufbeantworter.', x: 'Guten Tag, Frau Petrova, hier spricht Klein von der Hausverwaltung. Es geht um die Heizung in Ihrer Wohnung. Der Techniker kommt am Mittwoch zwischen 8 und 12 Uhr. Eine genauere Uhrzeit kann ich Ihnen leider nicht sagen. Falls Sie arbeiten müssen, können Sie den Schlüssel auch bei einem Nachbarn abgeben. Sagen Sie mir dann bitte den Namen. Und stellen Sie vorher die Möbel weg, die vor der Heizung stehen. Vielen Dank.', qs: [
      R('Der Techniker kommt am Mittwochnachmittag.', 0, 'am Mittwoch zwischen 8 und 12 Uhr', '8–12 arası sabah saatleri, öğleden sonra değil.'),
      Q('Wenn Frau Petrova nicht zu Hause ist, …', ['kann sie den Schlüssel einem Nachbarn geben.', 'muss sie einen neuen Termin machen.', 'kommt der Techniker am Abend.'], 'können Sie den Schlüssel auch bei einem Nachbarn abgeben', '„abgeben“ = teslim etmek, bırakmak.')] },
    { intro: 'Sie hören eine Information im Radio.', x: 'Radio Regional mit dem Tipp fürs Wochenende: Am Sonntag findet auf dem Rathausplatz der große Flohmarkt statt. Von 9 bis 16 Uhr verkaufen über 200 Familien Kleidung, Bücher und Spielzeug. Wer selbst etwas verkaufen möchte, kommt leider zu spät, alle Plätze sind vergeben. Kommen Sie am besten mit der Straßenbahn, denn die Parkplätze am Rathaus sind an diesem Tag gesperrt. Bei Regen ziehen wir in die Sporthalle um. Für die Kinder gibt es ein kleines Theater.', qs: [
      R('Man kann sich noch als Verkäufer anmelden.', 0, 'alle Plätze sind vergeben', '„vergeben“ = verilmiş, dolu. „kommt zu spät“ = geç kaldı.'),
      Q('Bei schlechtem Wetter …', ['findet der Flohmarkt in einer Halle statt.', 'fällt der Flohmarkt aus.', 'gibt es nur das Theater für Kinder.'], 'Bei Regen ziehen wir in die Sporthalle um', '„umziehen“ burada: yer değiştirmek. İptal edilmiyor.')] },
    { intro: 'Sie hören eine Durchsage am Flughafen.', x: 'Eine Information für die Passagiere des Fluges 482 nach Istanbul. Ihr Flug startet heute nicht von Ausgang B 12, sondern von Ausgang C 7. Der Weg dorthin dauert etwa zehn Minuten. Das Einsteigen beginnt wie geplant um 15 Uhr 40. Da das Flugzeug voll ist, bitten wir Sie, größere Taschen am Ausgang kostenlos abzugeben. Familien mit kleinen Kindern dürfen zuerst einsteigen. Vielen Dank.', qs: [
      R('Die Passagiere müssen zu einem anderen Ausgang gehen.', 1, 'nicht von Ausgang B 12, sondern von Ausgang C 7', '„nicht …, sondern …“ = … değil, …: çıkış kapısı değişti.'),
      Q('Passagiere mit großen Taschen …', ['sollen sie am Ausgang abgeben.', 'müssen dafür bezahlen.', 'dürfen zuerst einsteigen.'], 'größere Taschen am Ausgang kostenlos abzugeben', 'Ücretsiz („kostenlos“). Önce binebilenler çocuklu aileler.', 'Familien mit kleinen Kindern dürfen zuerst einsteigen')] },
    { intro: 'Sie hören eine Durchsage im Schwimmbad.', x: 'Liebe Badegäste, das Becken im Freien müssen wir wegen des Gewitters sofort schließen. Bitte verlassen Sie das Wasser und kommen Sie ins Gebäude. Das Becken in der Halle bleibt geöffnet. Um 16 Uhr beginnt dort unser Gymnastikkurs im Wasser. Mitmachen kann jeder, eine Anmeldung ist nicht nötig. Die Sauna ist heute nur für Frauen geöffnet. Sobald das Wetter besser ist, öffnen wir das Becken im Freien wieder.', qs: [
      R('In der Halle kann man weiter schwimmen.', 1, 'Das Becken in der Halle bleibt geöffnet', 'Kapanan yalnız açık havuz („im Freien“).', 'das Becken im Freien müssen wir wegen des Gewitters sofort schließen'),
      Q('Beim Kurs um 16 Uhr …', ['kann man ohne Anmeldung mitmachen.', 'dürfen nur Frauen mitmachen.', 'trainiert man im Freien.'], 'eine Anmeldung ist nicht nötig', 'Kurs herkese açık ve salonda. Yalnız kadınlara açık olan sauna.', 'Die Sauna ist heute nur für Frauen geöffnet')] },
    { intro: 'Sie hören eine Nachricht auf der Mailbox.', x: 'Hallo Papa, ich bin’s, Miriam. Ich bin gut in Leipzig angekommen, aber mein Koffer ist noch im Zug! Ich habe ihn einfach vergessen. Zum Glück hat ihn jemand beim Personal abgegeben, und ich kann ihn morgen in Dresden abholen. Geld und Handy habe ich in der Jacke, also keine Sorge. Nur mein Ladegerät ist im Koffer, deshalb ist mein Handy bald aus. Ruf mich bitte bei Tante Rosa an, ich bin ab acht bei ihr. Bis später!', qs: [
      R('Miriam hat ihr Geld im Zug vergessen.', 0, 'Geld und Handy habe ich in der Jacke', 'Trende kalan bavulu; para ve telefon ceketinde.', 'mein Koffer ist noch im Zug'),
      Q('Der Vater soll …', ['bei der Tante anrufen.', 'den Koffer in Dresden abholen.', 'ein Ladegerät schicken.'], 'Ruf mich bitte bei Tante Rosa an', 'Telefonunun şarjı bitecek; bavulu Miriam kendisi alacak.', 'ich kann ihn morgen in Dresden abholen')] }] },
  { ...H2, items: [{ intro: 'Sie interessieren sich für einen Gemeinschaftsgarten und nehmen an einer Führung teil.', x: 'Hallo zusammen, schön, dass so viele gekommen sind! Ich bin Markus Thiel vom Verein „Grüne Stadt“ und zeige Ihnen heute unseren Gemeinschaftsgarten. Vor vier Jahren war hier noch ein alter Parkplatz. Die Stadt wollte eigentlich ein Bürohaus bauen, doch das war zu teuer. Da haben Nachbarn gefragt, ob sie den Platz benutzen dürfen. Inzwischen machen 80 Personen mit. Jedes Mitglied bekommt ein eigenes Beet, also ein kleines Stück Garten. Was Sie dort pflanzen, entscheiden Sie selbst. Nur Bäume sind nicht erlaubt, weil sie den anderen das Licht nehmen. Der Beitrag ist 30 Euro im Jahr. Darin sind Wasser und Werkzeug schon enthalten. Die Pflanzen kaufen Sie bitte selbst. Außerdem erwarten wir, dass jeder einmal im Monat zwei Stunden bei den gemeinsamen Arbeiten hilft. Viele fragen mich, was im Urlaub passiert. Dafür haben wir eine Liste am Gartenhaus. Dort tragen Sie ein, wann Sie weg sind, und dann gießt ein anderes Mitglied Ihre Pflanzen. Das klappt sehr gut. Im Moment sind leider alle Beete vergeben. Im Oktober hören aber einige Mitglieder auf, und dann werden Plätze frei. Wenn Sie Mitglied werden möchten, schreiben Sie mir bitte eine E-Mail, am Telefon bin ich schwer zu erreichen. Am nächsten Samstag feiern wir übrigens unser Sommerfest, da sind alle herzlich eingeladen. So, und jetzt schauen wir uns die Beete an.', qs: [
    Q('Früher war an diesem Ort …', ['ein Parkplatz.', 'ein Bürohaus.', 'ein öffentlicher Park.'], 'Vor vier Jahren war hier noch ein alter Parkplatz', 'Ofis binası yalnız plandı, pahalı olduğu için yapılmadı.', 'Die Stadt wollte eigentlich ein Bürohaus bauen'),
    Q('Auf dem eigenen Beet darf man keine …', ['Bäume pflanzen.', 'Blumen pflanzen.', 'Tomaten pflanzen.'], 'Nur Bäume sind nicht erlaubt', 'Ağaç, komşu bahçelerin ışığını kesiyor. Gerisine kişi karar veriyor.'),
    Q('Für die 30 Euro bekommt man auch …', ['Wasser und Werkzeug.', 'Blumen und andere Pflanzen.', 'das Essen beim Sommerfest.'], 'Darin sind Wasser und Werkzeug schon enthalten', '„enthalten“ = dâhil. Bitkileri herkes kendisi alıyor.', 'Die Pflanzen kaufen Sie bitte selbst'),
    Q('Wenn man im Urlaub ist, …', ['kümmert sich ein anderes Mitglied um die Pflanzen.', 'muss man jemanden für die Arbeit bezahlen.', 'gießt Herr Thiel die Pflanzen.'], 'dann gießt ein anderes Mitglied Ihre Pflanzen', '„gießen“ = sulamak. Bunun için listeye yazılıyor.'),
    Q('Wer Mitglied werden möchte, soll Herrn Thiel …', ['eine E-Mail schreiben.', 'anrufen.', 'im Oktober besuchen.'], 'schreiben Sie mir bitte eine E-Mail', 'Telefonda zor ulaşılıyor. Ekim, yerlerin boşalacağı zaman.', 'am Telefon bin ich schwer zu erreichen')] }] },
  { ...H3, wer: { A: 'Sandra', B: 'Emre' }, items: [{ intro: 'Sie sitzen in der Kantine und hören, wie sich Sandra und Emre über die Arbeit unterhalten.', x: [
    ['A', 'Hallo Emre, ist hier noch frei?'],
    ['B', 'Hallo Sandra! Ja, setz dich doch. Ich habe gehört, du hörst bei uns auf.'],
    ['A', 'Nicht ganz. Ich bleibe in der Firma, aber ab Mai arbeite ich in unserer Filiale in Bremen.'],
    ['B', 'In Bremen? Das ist ja weit weg. Hat dich der Chef gefragt?'],
    ['A', 'Nein, ich habe mich selbst beworben. Ich wollte schon lange mehr Verantwortung haben. Dort leite ich ein Team von sechs Leuten.'],
    ['B', 'Herzlichen Glückwunsch! Dann verdienst du sicher auch mehr.'],
    ['A', 'Ein bisschen, aber meine neue Wohnung kostet auch mehr. Wegen des Geldes mache ich das nicht.'],
    ['B', 'Du hast also schon etwas gefunden?'],
    ['A', 'Ja, zum Glück ganz schnell. Eine Freundin zieht gerade aus, und ich übernehme ihre Wohnung. Drei Zimmer, nicht weit vom Fluss.'],
    ['B', 'Und deine Familie? Kommt dein Mann gleich mit?'],
    ['A', 'Noch nicht. Thomas muss hier bis zum Sommer ein Projekt beenden. Bis dahin sehen wir uns nur am Wochenende.'],
    ['B', 'Das ist sicher nicht leicht. Gibst du denn hier noch eine Abschiedsparty?'],
    ['A', 'Keine große Party. Ich bringe am letzten Freitag im April Kuchen mit, so um drei. Du kommst doch?'],
    ['B', 'Oh, da habe ich Urlaub. Aber weißt du was? Wir gehen vorher einmal zusammen essen, ich lade dich ein.'],
    ['A', 'Das ist lieb von dir! Vielleicht nächsten Dienstag?'],
    ['B', 'Dienstag passt gut. Ich kenne ein neues Restaurant am Markt. So, jetzt muss ich leider zurück, um eins habe ich eine Besprechung.']], qs: [
    R('Sandra wechselt zu einer anderen Firma.', 0, 'Ich bleibe in der Firma', 'Aynı şirketin Bremen’deki şubesine („Filiale“) geçiyor.'),
    R('Der Chef hat Sandra die neue Stelle angeboten.', 0, 'ich habe mich selbst beworben', '„sich bewerben“ = başvurmak. Kendisi başvurmuş.'),
    R('Sandra wechselt vor allem, weil sie mehr Geld bekommt.', 0, 'Wegen des Geldes mache ich das nicht', 'Asıl neden: daha çok sorumluluk („mehr Verantwortung“).'),
    R('Sandra hat in Bremen schon eine Wohnung.', 1, 'ich übernehme ihre Wohnung', '„übernehmen“ = devralmak: arkadaşının evine geçiyor.'),
    R('Sandras Mann zieht im Mai mit ihr nach Bremen.', 0, 'Thomas muss hier bis zum Sommer ein Projekt beenden', 'Eşi yaza kadar burada kalıyor.'),
    R('Emre ist am letzten Freitag im April nicht im Büro.', 1, 'da habe ich Urlaub', 'O gün izinli („Urlaub“).'),
    R('Sandra und Emre wollen zusammen essen gehen.', 1, 'Wir gehen vorher einmal zusammen essen', 'Salı günü için sözleşiyorlar.')] }] },
  { ...H4, wer: { M: 'Moderator', A: 'Frau Scholz', B: 'Herr Lang' }, m: ['Moderator', 'Miriam Scholz, Programmiererin', 'Dieter Lang, Firmenchef'], items: [{ intro: 'Der Moderator der Sendung „Arbeit und Leben“ spricht mit der Programmiererin Miriam Scholz und dem Firmenchef Dieter Lang über das Thema „Arbeiten zu Hause“. Wer sagt was?', x: [
    ['M', 'Willkommen bei „Arbeit und Leben“. Heute sprechen wir über das Arbeiten zu Hause. Meine Gäste sind Miriam Scholz, sie ist Programmiererin, und Dieter Lang, Chef einer Firma mit 50 Mitarbeitern. Frau Scholz, Sie arbeiten seit drei Jahren nur noch zu Hause. Vermissen Sie das Büro nicht?'],
    ['A', 'Nein. Früher saß ich jeden Tag fast zwei Stunden im Zug. Diese Zeit habe ich jetzt für mich: Ich mache morgens Sport, bevor ich den Computer einschalte.'],
    ['B', 'Das verstehe ich gut, Frau Scholz. Aber eine Firma ist mehr als viele Computer. Die besten Ideen entstehen bei uns in der Kaffeepause, wenn die Leute miteinander reden.'],
    ['A', 'Reden kann man auch online. Und zu Hause arbeite ich viel konzentrierter, weil nicht ständig jemand in mein Zimmer kommt.'],
    ['M', 'Herr Lang, haben Sie vielleicht einfach Angst, dass Ihre Leute zu Hause weniger arbeiten?'],
    ['B', 'Nein, überhaupt nicht. Ich mache mir eher Sorgen, dass sie zu viel arbeiten. Manche schreiben noch um elf Uhr abends E-Mails. Das ist nicht gesund.'],
    ['A', 'Dafür braucht man eben feste Zeiten. Bei mir ist um 17 Uhr Schluss.'],
    ['M', 'Meine Schwester hat in ihrer Wohnung gar keinen Platz für einen Schreibtisch. Sie arbeitet am Küchentisch. Herr Lang, was tun Sie für solche Mitarbeiter?'],
    ['B', 'Wir bezahlen jedem einen guten Stuhl und einen Bildschirm. Aber eine größere Wohnung können wir natürlich niemandem geben. Auch deshalb bleibt bei uns für jeden ein Platz im Büro.'],
    ['A', 'Das ist fair. Jeder sollte frei entscheiden dürfen, wo er arbeitet.'],
    ['B', 'Ganz frei geht es bei uns nicht. Neue Kollegen müssen zuerst ins Büro kommen. Sie lernen die Arbeit viel schneller, wenn jemand neben ihnen sitzt.'],
    ['M', 'In vielen Firmen gibt es inzwischen feste Bürotage, zum Beispiel Dienstag und Donnerstag. Ist das die Lösung?'],
    ['B', 'Bei uns funktioniert das sehr gut: zwei Tage Büro, drei Tage zu Hause.'],
    ['A', 'Für mich wäre das nichts, denn ich wohne inzwischen 300 Kilometer von meiner Firma entfernt.'],
    ['M', 'Frau Scholz, Herr Lang, vielen Dank für das Gespräch.']], qs: [
    M('Ich habe jetzt morgens Zeit für Sport.', 1, 'Ich mache morgens Sport, bevor ich den Computer einschalte', 'Artık trende vakit kaybetmeyen Frau Scholz.'),
    M('Wenn Kollegen in der Pause sprechen, haben sie gute Ideen.', 2, 'Die besten Ideen entstehen bei uns in der Kaffeepause', '„bei uns“ = bizim şirkette; patron konuşuyor.'),
    M('Zu Hause kann ich mich besser konzentrieren.', 1, 'zu Hause arbeite ich viel konzentrierter', 'Odasına sürekli biri girmiyor.'),
    M('Manche Leute arbeiten zu Hause zu lange.', 2, 'Ich mache mir eher Sorgen, dass sie zu viel arbeiten', '„sich Sorgen machen“ = endişelenmek.'),
    M('Jemand aus meiner Familie hat zu Hause keinen richtigen Arbeitsplatz.', 0, 'Meine Schwester hat in ihrer Wohnung gar keinen Platz für einen Schreibtisch', 'Sunucu kız kardeşini örnek veriyor.'),
    M('Wer neu in der Firma ist, muss am Anfang im Büro arbeiten.', 2, 'Neue Kollegen müssen zuerst ins Büro kommen', 'Patronun kuralı: yanında biri oturunca daha hızlı öğreniyorlar.'),
    M('Viele Firmen haben bestimmte Tage für die Arbeit im Büro.', 0, 'In vielen Firmen gibt es inzwischen feste Bürotage', '„feste Bürotage“ = belirli ofis günleri. Genel durumu sunucu anlatıyor.'),
    M('Ich lebe weit weg von meiner Firma.', 1, 'ich wohne inzwischen 300 Kilometer von meiner Firma entfernt', '„entfernt“ = uzakta.')] }] }] },
{ ad: 'Set 3', teile: [
  { ...H1, items: [
    { intro: 'Sie hören eine Nachricht auf dem Anrufbeantworter.', x: 'Guten Tag, Herr Costa, hier ist die Musikschule Klang, mein Name ist Vogel. Es geht um den Klavierunterricht Ihrer Tochter. Frau Berg hat sich leider die Hand verletzt und kann bis Ende März nicht unterrichten. Die Stunden fallen aber nicht aus, denn ihr Kollege, Herr Simon, übernimmt sie. Er kann allerdings nur donnerstags und nicht wie bisher dienstags. Passt das für Sie? Bitte schreiben Sie uns bis Freitag eine kurze Nachricht. Die Noten soll Ihre Tochter wie immer mitbringen. Vielen Dank.', qs: [
      R('Bis Ende März hat die Tochter keinen Klavierunterricht.', 0, 'Die Stunden fallen aber nicht aus', '„ausfallen“ = iptal olmak. Dersleri başka bir öğretmen veriyor.', 'kann bis Ende März nicht unterrichten'),
      Q('Der Unterricht bei Herrn Simon ist immer am …', ['Donnerstag.', 'Dienstag.', 'Freitag.'], 'Er kann allerdings nur donnerstags', 'Salı eski gündü; cuma, cevap için son gün.', 'nicht wie bisher dienstags')] },
    { intro: 'Sie hören eine Information im Radio.', x: 'Und jetzt noch ein Hinweis für alle, die am Sonntag ins Zentrum möchten. Wegen des Stadtlaufs sind dort die Straßen von 8 bis 14 Uhr für Autos gesperrt. Busse und Straßenbahnen fahren, aber nicht so oft wie sonst. Mehr als 3000 Läuferinnen und Läufer haben sich angemeldet. Wer zuschauen möchte, geht am besten zur alten Brücke, denn dort spielt den ganzen Vormittag Musik. Am Rathaus, wo die Läufer ankommen, wird es wahrscheinlich sehr voll.', qs: [
      R('Am Sonntagvormittag kann man nicht mit dem Bus ins Zentrum fahren.', 0, 'Busse und Straßenbahnen fahren', 'Kapalı olan yalnız araba trafiği; otobüs daha seyrek ama çalışıyor.', 'für Autos gesperrt'),
      Q('Das Radio empfiehlt den Zuschauern, …', ['zur alten Brücke zu gehen.', 'am Rathaus zu warten.', 'erst am Nachmittag zu kommen.'], 'geht am besten zur alten Brücke', '„am besten“ = en iyisi. Belediye binası çok kalabalık olacak.', 'wird es wahrscheinlich sehr voll')] },
    { intro: 'Sie hören eine Durchsage auf einem Schiff.', x: 'Guten Morgen, liebe Fahrgäste, hier spricht Ihr Kapitän. Willkommen an Bord! Unsere Fahrt zur Insel dauert heute etwa zwei Stunden. Das ist eine halbe Stunde länger als sonst, denn der Wind ist stark. Bitte bleiben Sie deshalb im Schiff und gehen Sie nicht nach draußen. Unser Restaurant ist geöffnet, warmes Essen gibt es aber erst ab elf Uhr. Wenn Ihnen schlecht wird, hilft Ihnen unser Personal gern. Ich wünsche Ihnen trotz des Wetters eine gute Fahrt.', qs: [
      R('Die Fahrt dauert heute länger als normalerweise.', 1, 'eine halbe Stunde länger als sonst', '„als sonst“ = her zamankinden. Neden: güçlü rüzgâr.'),
      Q('Die Fahrgäste sollen …', ['drinnen bleiben.', 'im Restaurant warten.', 'warme Kleidung anziehen.'], 'gehen Sie nicht nach draußen', '„im Schiff bleiben“ = „drinnen bleiben“. „warm“ burada yemek için söyleniyor.', 'warmes Essen gibt es aber erst ab elf Uhr')] },
    { intro: 'Sie hören eine Durchsage im Zoo.', x: 'Liebe Besucherinnen und Besucher, um 15 Uhr bekommen unsere Pinguine ihr Futter. Kommen Sie ein paar Minuten früher, dann sehen Sie besser. Unsere Tierpflegerin beantwortet danach gern Ihre Fragen. Das Elefantenhaus wird zurzeit umgebaut und ist geschlossen, die Elefanten können Sie aber draußen sehen. Und noch eine Bitte: Geben Sie den Tieren kein Brot, denn davon werden sie krank. Das richtige Futter bekommen Sie am Eingang. Dort gibt es auch Karten für das Ponyreiten.', qs: [
      R('Heute kann man keine Elefanten sehen.', 0, 'die Elefanten können Sie aber draußen sehen', 'Kapalı olan yalnız fil evi; filler dışarıda.', 'Das Elefantenhaus wird zurzeit umgebaut und ist geschlossen'),
      Q('Am Eingang bekommt man …', ['Futter für die Tiere.', 'Brot für die Tiere.', 'Antworten auf seine Fragen.'], 'Das richtige Futter bekommen Sie am Eingang', 'Ekmek hayvanları hasta ediyor. Soruları penguenlerin yanındaki bakıcı yanıtlıyor.', 'Unsere Tierpflegerin beantwortet danach gern Ihre Fragen')] },
    { intro: 'Sie hören eine Nachricht auf der Mailbox.', x: 'Hallo Jonas, hier ist Selma. Es geht um das Geschenk für Herrn Paulsen. Die anderen Kollegen möchten ihm einen Koffer schenken, weil er als Rentner viel reisen will. Die Idee finde ich gut. Ich habe schon von allen Geld bekommen, nur deins fehlt noch, zehn Euro pro Person. Kannst du mir das bitte morgen mitbringen? Den Koffer kaufe ich dann am Samstag. Ach ja, und sag Herrn Paulsen nichts, es soll eine Überraschung sein! Tschüss!', qs: [
      R('Herr Paulsen hört bald auf zu arbeiten.', 1, 'weil er als Rentner viel reisen will', '„Rentner“ = emekli: emekli olunca gezmek istiyor.'),
      Q('Jonas soll morgen …', ['Geld mitbringen.', 'einen Koffer kaufen.', 'mit Herrn Paulsen sprechen.'], 'nur deins fehlt noch, zehn Euro pro Person', 'Bavulu Selma cumartesi alacak. Herr Paulsen’e ise hiçbir şey söylenmeyecek.', 'Den Koffer kaufe ich dann am Samstag')] }] },
  { ...H2, items: [{ intro: 'Sie nehmen an einer Führung durch ein Theater teil.', x: 'Guten Tag und herzlich willkommen im Stadttheater! Ich heiße Vera Blum und arbeite hier seit zwölf Jahren. Nein, nicht als Schauspielerin, das fragen mich alle. Ich leite die Werkstatt, in der wir die Kostüme nähen. Heute zeige ich Ihnen, was die Zuschauer normalerweise nicht sehen. Zuerst etwas Geschichte: Unser Haus ist ungefähr 150 Jahre alt. Im Krieg wurde ein Teil davon zerstört, und danach benutzte die Stadt das Gebäude viele Jahre als Lager. Erst 1962 wurde hier wieder Theater gespielt. Wir gehen gleich zu den Kostümen. Dort hängen mehr als 8000 Kleider, Mäntel und Hosen. Wir kaufen nur sehr wenig, das meiste nähen wir selbst. Und wenn ein Stück nicht mehr gespielt wird, ändern wir die Kostüme für das nächste. Einmal im Jahr, immer im Juni, verkaufen wir alte Sachen. Da stehen die Leute schon am frühen Morgen vor der Tür! Danach besuchen wir die Bühne. Bitte fassen Sie dort nichts an, denn heute Abend ist eine Vorstellung, und alles steht schon an seinem Platz. Fotografieren dürfen Sie gern, aber nur ohne Blitz. Zum Schluss treffen wir in der Kantine einen unserer Schauspieler, Herrn Arndt. Er erzählt Ihnen, wie er seine Texte lernt, und beantwortet Ihre Fragen. Und wer heute Abend noch bleiben möchte: Mit dem Ticket von dieser Führung bekommen Sie Ihre Theaterkarte zum halben Preis. So, dann kommen Sie bitte mit!', qs: [
    Q('Frau Blum arbeitet im Theater …', ['in der Kostümwerkstatt.', 'als Schauspielerin.', 'an der Kasse.'], 'Ich leite die Werkstatt, in der wir die Kostüme nähen', '„leiten“ = yönetmek. Oyuncu olmadığını kendisi söylüyor.', 'Nein, nicht als Schauspielerin'),
    Q('Nach dem Krieg war das Gebäude lange Zeit …', ['ein Lager.', 'eine Werkstatt.', 'ein Geschäft.'], 'benutzte die Stadt das Gebäude viele Jahre als Lager', '„Lager“ = depo. Tiyatro ancak 1962’de yeniden başlamış.', 'Erst 1962 wurde hier wieder Theater gespielt'),
    Q('Die meisten Kostüme …', ['macht das Theater selbst.', 'kauft das Theater neu.', 'leiht das Theater aus.'], 'das meiste nähen wir selbst', '„nähen“ = dikmek. Çok azı satın alınıyor.', 'Wir kaufen nur sehr wenig'),
    Q('Auf der Bühne darf man …', ['Fotos machen.', 'die Sachen anfassen.', 'mit Herrn Arndt sprechen.'], 'Fotografieren dürfen Sie gern', 'Fotoğraf serbest, yalnız flaşsız („ohne Blitz“). Oyuncuyla kantinde buluşuluyor.', 'Bitte fassen Sie dort nichts an'),
    Q('Wer an der Führung teilnimmt, …', ['zahlt heute weniger für die Vorstellung.', 'darf kostenlos in die Vorstellung.', 'kann heute alte Kostüme kaufen.'], 'bekommen Sie Ihre Theaterkarte zum halben Preis', '„zum halben Preis“ = yarı fiyatına. Kostüm satışı haziranda.', 'Einmal im Jahr, immer im Juni, verkaufen wir alte Sachen')] }] },
  { ...H3, wer: { A: 'Birte', B: 'Hannes' }, items: [{ intro: 'Sie sind im Park und hören, wie sich Birte und Hannes über einen Hund unterhalten.', x: [
    ['A', 'Hannes! Du mit einem Hund? Das glaube ich ja nicht!'],
    ['B', 'Hallo Birte! Ja, das ist Frieda. Sie ist seit drei Wochen bei mir.'],
    ['A', 'Ist die süß! Sie ist sicher noch ganz jung, oder?'],
    ['B', 'Nein, sie ist schon sieben. Das denken alle, weil sie so klein ist.'],
    ['A', 'Und wo hast du sie gekauft?'],
    ['B', 'Sie kommt aus dem Tierheim. Eigentlich wollte ich dort nur meinem Neffen die Tiere zeigen. Aber dann lag Frieda da in der Ecke und hat mich angeschaut.'],
    ['A', 'Und du hast sie gleich mitgenommen?'],
    ['B', 'So schnell geht das nicht. Ich musste erst dreimal mit ihr spazieren gehen, und dann hat sich eine Mitarbeiterin sogar meine Wohnung angesehen.'],
    ['A', 'Das finde ich richtig. Und was machst du mit ihr, wenn du arbeitest?'],
    ['B', 'Mein Chef ist sehr nett, ich darf sie ins Büro mitbringen. Da liegt sie unter meinem Schreibtisch und schläft.'],
    ['A', 'Und was sagen die Kollegen?'],
    ['B', 'Die freuen sich. Nur einer hat Angst vor Hunden, deshalb arbeite ich jetzt in einem anderen Zimmer.'],
    ['A', 'Kostet so ein Tier eigentlich viel?'],
    ['B', 'Das Futter ist nicht teuer, sie frisst ja wenig. Aber der Tierarzt! Frieda hatte Probleme mit den Zähnen, das waren gleich 300 Euro.'],
    ['A', 'Oh je. Tut es dir manchmal leid, dass du sie genommen hast?'],
    ['B', 'Höchstens morgens um sechs, wenn es regnet. Früher bin ich ja nur mit dem Auto gefahren. Jetzt gehe ich jeden Tag zwei Stunden zu Fuß und fühle mich viel besser.'],
    ['A', 'Und im August? Da wolltest du doch nach Portugal fliegen.'],
    ['B', 'Die Reise habe ich abgesagt. Wir fahren lieber an die Ostsee, da kann Frieda mitkommen.'],
    ['A', 'Verstehe. Aber wenn du mal jemanden brauchst: Ich passe gern auf sie auf.'],
    ['B', 'Wirklich? Das wäre toll! Nächsten Mittwoch muss ich nämlich abends zu einer Feier.'],
    ['A', 'Mittwoch passt mir gut. Bring sie einfach um sechs vorbei!']], qs: [
    R('Frieda ist noch ein junger Hund.', 0, 'sie ist schon sieben', 'Küçük olduğu için herkes genç sanıyor.', 'weil sie so klein ist'),
    R('Hannes ist ins Tierheim gegangen, weil er einen Hund haben wollte.', 0, 'Eigentlich wollte ich dort nur meinem Neffen die Tiere zeigen', '„eigentlich … nur“ = aslında sadece: yeğenine hayvanları gösterecekti.'),
    R('Das Tierheim wollte wissen, wie Hannes wohnt.', 1, 'hat sich eine Mitarbeiterin sogar meine Wohnung angesehen', 'Bir çalışan evine gelip bakmış.'),
    R('Frieda bleibt allein zu Hause, wenn Hannes arbeitet.', 0, 'ich darf sie ins Büro mitbringen', 'Şefi izin vermiş, köpek ofiste.'),
    R('Für das Futter muss Hannes viel Geld ausgeben.', 0, 'Das Futter ist nicht teuer', 'Pahalı olan veterinermiş, mama değil.', 'das waren gleich 300 Euro'),
    R('Hannes bewegt sich jetzt mehr als früher.', 1, 'Jetzt gehe ich jeden Tag zwei Stunden zu Fuß', '„sich bewegen“ = hareket etmek. Eskiden yalnız arabayla gidiyormuş.', 'Früher bin ich ja nur mit dem Auto gefahren'),
    R('Birte kümmert sich am Mittwochabend um Frieda.', 1, 'Mittwoch passt mir gut', '„auf jemanden aufpassen“ = „sich kümmern um“ = ilgilenmek.')] }] },
  { ...H4, wer: { M: 'Moderatorin', A: 'Frau Haas', B: 'Herr Yıldız' }, m: ['Moderatorin', 'Claudia Haas, Köchin', 'Deniz Yıldız, Student'], items: [{ intro: 'Die Moderatorin der Sendung „Alltag heute“ spricht mit der Köchin Claudia Haas und dem Studenten Deniz Yıldız über das Thema „Essen bestellen oder selbst kochen?“. Wer sagt was?', x: [
    ['M', 'Guten Tag und willkommen bei „Alltag heute“. Immer mehr Menschen lassen sich ihr Essen nach Hause bringen. Darüber spreche ich mit der Köchin Claudia Haas und dem Studenten Deniz Yıldız. Herr Yıldız, wie oft bestellen Sie?'],
    ['B', 'Drei- bis viermal in der Woche. Tagsüber bin ich an der Universität, und abends arbeite ich in einem Kino. Wenn ich um elf nach Hause komme, habe ich keine Lust mehr, in der Küche zu stehen.'],
    ['A', 'Das verstehe ich, Herr Yıldız. Aber Nudeln mit Gemüse sind in fünfzehn Minuten fertig. Auf eine Bestellung wartet man oft viel länger.'],
    ['B', 'Dafür muss ich hinterher nicht abwaschen! Außerdem kann ich jeden Tag etwas aus einem anderen Land probieren. Das könnte ich selbst gar nicht kochen.'],
    ['M', 'Und das Geld? Ich habe einmal einen Monat lang alles aufgeschrieben, was ich bestellt habe. Am Ende waren es fast 200 Euro.'],
    ['B', 'Stimmt, billig ist es nicht. Ich spare dafür bei anderen Dingen, zum Beispiel habe ich kein Auto.'],
    ['A', 'Mich stört noch etwas anderes: der viele Müll. Für ein einziges Abendessen bekommt man drei Plastikdosen und eine Tüte.'],
    ['M', 'Einige Restaurants liefern ihr Essen inzwischen in Dosen, die man wieder zurückgeben kann. Machen Sie das auch, Frau Haas?'],
    ['A', 'Wir liefern gar nicht. Mein Essen soll heiß auf den Tisch kommen, und nach zwanzig Minuten auf dem Fahrrad schmeckt es einfach nicht mehr.'],
    ['B', 'Da haben Sie leider recht. Pommes bestelle ich deshalb nie.'],
    ['A', 'Am schlimmsten finde ich aber, dass viele junge Leute gar nicht mehr kochen lernen. Ich gebe jeden Montag einen Kurs in einer Schule, und manche Kinder haben noch nie eine Kartoffel geschält.'],
    ['B', 'Bei mir war das anders. Mein Vater hat jeden Sonntag mit uns gekocht. Ich kann es also, ich habe nur keine Zeit.'],
    ['M', 'Könnten Sie sich denn vorstellen, wieder mehr zu kochen, Herr Yıldız?'],
    ['B', 'Wenn ich mit dem Studium fertig bin, sicher. Am liebsten mit Freunden, denn allein macht es mir keinen Spaß.'],
    ['A', 'Dann kommen Sie doch einmal in meinen Kurs! Hilfe kann ich immer gebrauchen.'],
    ['M', 'Das ist doch ein schönes Angebot. Vielen Dank Ihnen beiden für das Gespräch.']], qs: [
    M('Nach der Arbeit möchte ich nicht mehr kochen.', 2, 'habe ich keine Lust mehr, in der Küche zu stehen', 'Gece on birde eve dönen öğrenci.'),
    M('Selbst kochen geht oft schneller als bestellen.', 1, 'Auf eine Bestellung wartet man oft viel länger', 'Aşçı: makarna on beş dakikada hazır.'),
    M('Durch das Bestellen lerne ich Gerichte aus vielen Ländern kennen.', 2, 'jeden Tag etwas aus einem anderen Land probieren', '„Gericht“ = yemek. Sipariş vermeyi savunan öğrenci.'),
    M('Ich habe notiert, wie viel ich für bestelltes Essen bezahlt habe.', 0, 'Ich habe einmal einen Monat lang alles aufgeschrieben', '„notieren“ = „aufschreiben“ = not almak. Sunucu kendi deneyimini anlatıyor.'),
    M('Mir gefällt nicht, dass so viel Abfall entsteht.', 1, 'Mich stört noch etwas anderes: der viele Müll', '„Abfall“ = „Müll“ = çöp.'),
    M('Manche Restaurants nehmen ihre Verpackungen wieder zurück.', 0, 'in Dosen, die man wieder zurückgeben kann', 'Bilgiyi soru sormadan önce sunucu veriyor.'),
    M('Ich zeige Kindern regelmäßig, wie man kocht.', 1, 'Ich gebe jeden Montag einen Kurs in einer Schule', '„jeden Montag“ = „regelmäßig“ = düzenli olarak. Kursu aşçı veriyor.'),
    M('In meiner Familie haben wir regelmäßig zusammen gekocht.', 2, 'Mein Vater hat jeden Sonntag mit uns gekocht', 'Babasıyla her pazar yemek yapmış.')] }] }] }];
})();
