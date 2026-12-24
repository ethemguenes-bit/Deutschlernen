/* Hikayeler: sınav, kelimeler ve gramer içerikleri.
   =Hikaye başlığı (index.html STORY_DATA ile aynı)
   !Hikayeden cümle, boşluk {doğru}|yanlış|yanlış        (boşluk doldurma)
   #kelime|tür|seviye|Türkçe|Perfekt (fiillerde)          (anahtar kelime)
   &Gramer başlığı
   &ex|Hikayeden örnek, *vurgulu* kısımlar
   &tx|Türkçe açıklama, *kalın* kısımlar
   &fm|cümle|dizilişi|*vurgulu|parçalar
   &q|___ boşluklu cümle|*doğru|yanlış|yanlış|Türkçe çeviri  (mini alıştırma, 4 soru) */
window.HIKAYE_RAW = `
=Ein Tag mit Tom
!Um sieben Uhr fährt er mit dem {Bus} zur Arbeit.|Zug|Fahrrad
!Mittags isst Tom mit seinen Kollegen in der {Kantine}.|Küche|Schule
!Jeden Morgen steht er um sechs Uhr {auf}.|an|ein
#das Büro|isim|A1|ofis
#aufstehen|fiil|A1|kalkmak|ist aufgestanden
#das Frühstück|isim|A1|kahvaltı
#der Kollege|isim|A1|iş arkadaşı
#die Kantine|isim|A2|yemekhane
#der Feierabend|isim|A2|mesai bitimi
#kochen|fiil|A1|yemek pişirmek|hat gekocht
#fernsehen|fiil|A1|televizyon izlemek|hat ferngesehen
#zufrieden|sıfat|A2|memnun
&Ayrılabilen fiiller
&ex|Jeden Morgen *steht* er um sechs Uhr *auf*.
&tx|*aufstehen*, *fernsehen* gibi fiillerde ön ek cümlede ayrılır: çekimli fiil *2. sıraya*, ön ek cümlenin *en sonuna* gider.
&fm|Jeden Morgen|*steht|er|um sechs Uhr|*auf
&q|Am Abend sieht er ___.|*fern|an|aus|Akşam televizyon izliyor.
&q|Ich ___ um sieben Uhr auf.|*stehe|steht|stehen|Saat yedide kalkıyorum.
&q|Der Zug fährt um acht Uhr ___.|*ab|an|zu|Tren saat sekizde kalkıyor.
&q|Wann ___ du morgens auf?|*stehst|steht|stehe|Sabahları ne zaman kalkıyorsun?

=Im Café
!Maria möchte einen Tee mit {Zitrone}.|Milch|Zucker
!Der {Kellner} kommt und fragt: „Was möchten Sie?“|Koch|Lehrer
!Nach einer Stunde fragt Ali: „Die {Rechnung}, bitte!“|Karte|Tasse
#der Freund|isim|A1|arkadaş
#gemütlich|sıfat|A2|rahat, keyifli
#der Kellner|isim|A1|garson
#die Zitrone|isim|A1|limon
#der Kuchen|isim|A1|pasta, kek
#lecker|sıfat|A1|lezzetli
#zuhören|fiil|A2|dinlemek|hat zugehört
#die Rechnung|isim|A1|hesap
#bezahlen|fiil|A1|ödemek|hat bezahlt
&möchten ile kibar istek
&ex|Maria *möchte* einen Tee mit Zitrone.
&tx|*möchten* (istemek) kibarca bir şey isterken kullanılır; kafede, restoranda, dükkânda çok sık geçer. Arkasından gelen nesne *Akkusativ* olur: einen Tee, ein Stück Kuchen.
&fm|Maria|*möchte|einen Tee|mit Zitrone
&q|Was ___ Sie trinken?|*möchten|möchte|möchtest|Ne içmek istersiniz?
&q|Ich ___ einen Kaffee, bitte.|*möchte|möchten|möchtet|Bir kahve istiyorum, lütfen.
&q|___ du auch ein Stück Kuchen?|*Möchtest|Möchte|Möchten|Sen de bir dilim pasta ister misin?
&q|Wir ___ bitte bezahlen.|*möchten|möchtest|möchte|Ödemek istiyoruz, lütfen.

=Meine neue Wohnung
!Das Wohnzimmer ist groß und {hell}.|dunkel|alt
!Leider gibt es keinen {Balkon}.|Garten|Keller
!Der Supermarkt und die {Haltestelle} sind ganz nah.|Schule|Apotheke
#die Wohnung|isim|A1|daire, ev
#die Stadtmitte|isim|A2|şehir merkezi
#das Zimmer|isim|A1|oda
#hell|sıfat|A1|aydınlık
#ruhig|sıfat|A1|sakin, sessiz
#der Balkon|isim|A1|balkon
#die Miete|isim|A1|kira
#die Haltestelle|isim|A1|durak
#der Nachbar|isim|A1|komşu
&es gibt ve kein
&ex|Leider *gibt es keinen* Balkon.
&tx|*es gibt* bir şeyin var olduğunu söyler (… var). Arkasından *Akkusativ* gelir. Olumsuzu *kein* ile yapılır: der Balkon → keinen Balkon, die Küche → keine Küche, das Bad → kein Bad.
&fm|Leider|*gibt|es|*keinen|Balkon
&q|In der Wohnung gibt es ___ Bad.|*ein|einen|eine|Dairede bir banyo var.
&q|Es gibt ___ Aufzug.|*keinen|kein|keine|Asansör yok.
&q|Gibt es hier ___ Supermarkt?|*einen|ein|eine|Burada bir süpermarket var mı?
&q|Leider gibt es ___ Küche.|*keine|keinen|kein|Maalesef mutfak yok.

=Einkaufen am Samstag
!Er braucht Äpfel, Tomaten, Kartoffeln und {Eier}.|Milch|Käse
!Die Tomaten sind heute sehr {teuer}.|billig|klein
!Dort kauft er ein Brot und sechs {Brötchen}.|Kekse|Brezeln
#der Markt|isim|A1|pazar
#die Liste|isim|A1|liste
#brauchen|fiil|A1|ihtiyacı olmak|hat gebraucht
#die Kartoffel|isim|A1|patates
#das Ei|isim|A1|yumurta
#voll|sıfat|A1|kalabalık, dolu
#teuer|sıfat|A1|pahalı
#die Bäckerei|isim|A1|fırın
#vergessen|fiil|A1|unutmak|hat vergessen
&Perfekt: haben + Partizip II
&ex|Oh nein, er *hat* die Eier *vergessen*!
&tx|Geçmişte olanı konuşurken çoğunlukla *Perfekt* kullanılır: *haben* (veya sein) çekimlenip 2. sıraya gelir, *Partizip II* cümlenin sonuna gider.
&fm|Er|*hat|die Eier|*vergessen
&q|Ich ___ ein Kilo Äpfel gekauft.|*habe|hat|bin|Bir kilo elma aldım.
&q|Er hat sechs Brötchen ___.|*gekauft|kaufen|kauft|Altı küçük ekmek aldı.
&q|___ du die Liste vergessen?|*Hast|Hat|Bist|Listeyi unuttun mu?
&q|Wir haben auf dem Markt Tomaten ___.|*gekauft|gekaufen|kaufte|Pazardan domates aldık.

=Der Hund von Frau Weber
!Bruno ist groß und {braun}.|schwarz|klein
!Frau Weber hat heute {Rückenschmerzen}.|Kopfschmerzen|Bauchschmerzen
!Wir trinken zusammen Tee und essen {Kekse}.|Kuchen|Brot
#die Nachbarin|isim|A1|(kadın) komşu
#der Hund|isim|A1|köpek
#die Rückenschmerzen|isim|A2|sırt ağrısı
#spazieren gehen|fiil|A1|yürüyüşe çıkmak|ist spazieren gegangen
#helfen|fiil|A1|yardım etmek|hat geholfen
#der Ball|isim|A1|top
#schnell|sıfat|A1|hızlı
#froh|sıfat|A2|mutlu, memnun
#der Keks|isim|A1|bisküvi
&Modal fiil können
&ex|Sie *kann* nicht spazieren *gehen*.
&tx|*können* (-ebilmek) gibi modal fiiller çekimlenip *2. sıraya* gelir; asıl fiil *mastar* hâlinde cümlenin sonuna gider. ich/er/sie kann · du kannst · wir/Sie können.
&fm|Sie|*kann|nicht|spazieren|*gehen
&q|Ich ___ heute nicht kommen.|*kann|kannst|können|Bugün gelemiyorum.
&q|___ du mir helfen?|*Kannst|Kann|Können|Bana yardım edebilir misin?
&q|Bruno kann sehr schnell ___.|*laufen|läuft|gelaufen|Bruno çok hızlı koşabiliyor.
&q|Wir ___ zusammen Tee trinken.|*können|kann|kannst|Birlikte çay içebiliriz.

=Der verpasste Zug
!Leider hatte die U-Bahn zehn Minuten {Verspätung}.|Fahrkarte|Feierabend
!Er ist zum {Schalter} gegangen und hat gefragt, wann der nächste Zug fährt.|Bahnsteig|Kiosk
!Jonas musste nicht einmal eine neue {Fahrkarte} kaufen.|Zeitung|Uhr
#besuchen|fiil|A1|ziyaret etmek|hat besucht
#abfahren|fiil|A2|(araç) kalkmak|ist abgefahren
#der Feierabend|isim|A2|mesai bitimi
#die Verspätung|isim|A2|gecikme, rötar
#verärgert|sıfat|B1|kızgın, sinirli
#sich freuen auf|deyiş|B1|dört gözle beklemek
#der Schalter|isim|A2|gişe
#die Fahrkarte|isim|A1|bilet
#ankommen|fiil|A2|varmak|ist angekommen
&„als“ ile geçmiş zaman yan cümlesi
&ex|*Als* Jonas am Bahnhof *ankam*, war es schon 17:35 Uhr.
&tx|Geçmişte *bir kez* olan bir anı anlatırken *als* (-dığında) kullanılır. Çekimli fiil yan cümlenin *sonuna* gider. Tekrar eden olaylar ve şimdiki zaman için *wenn* kullanılır.
&fm|*Als|Jonas|am Bahnhof|*ankam|,|*war|es schon 17:35 Uhr
&q|___ ich ein Kind war, wohnten wir in Izmir.|*Als|Wenn|Wann|Çocukken İzmir'de oturuyorduk.
&q|___ ich nach Hause komme, koche ich immer Tee.|*Wenn|Als|Wann|Eve geldiğimde hep çay demlerim.
&q|Als Jonas anrief, ___ seine Mutter sehr froh.|*war|ist|sein|Jonas aradığında annesi çok sevindi.
&q|Als der Zug ___, war Jonas glücklich.|*kam|kommt|gekommen|Tren geldiğinde Jonas mutluydu.

=Beim Arzt
!Sie hat einen {Termin} für zehn Uhr bekommen.|Brief|Platz
!Die Ärztin hat sie untersucht und gesagt, dass sie eine {Grippe} hat.|Allergie|Erkältung
!Auf dem Weg nach Hause ist sie zur {Apotheke} gegangen.|Bäckerei|Bank
#die Kopfschmerzen|isim|A1|baş ağrısı
#das Fieber|isim|A1|ateş
#die Praxis|isim|A2|muayenehane
#der Termin|isim|A1|randevu
#das Wartezimmer|isim|A2|bekleme odası
#untersuchen|fiil|A2|muayene etmek|hat untersucht
#verschreiben|fiil|B1|(ilaç) yazmak|hat verschrieben
#die Krankmeldung|isim|B1|hastalık raporu
#gesund|sıfat|A1|sağlıklı
&dass ile yan cümle
&ex|Die Ärztin hat gesagt, *dass* sie eine Grippe *hat*.
&tx|*dass* (-dığını, ki) ile kurulan yan cümlede çekimli fiil *en sona* gider. Çoğunlukla sagen, denken, glauben, wissen gibi fiillerden sonra gelir. dass'tan önce virgül konur.
&fm|Die Ärztin hat gesagt|,|*dass|sie|eine Grippe|*hat
&q|Ich glaube, dass sie krank ___.|*ist|sind|bist|Bence o hasta.
&q|Er sagt, ___ er Fieber hat.|*dass|das|was|Ateşi olduğunu söylüyor.
&q|Ich weiß, dass du morgen einen Termin ___.|*hast|hat|habt|Yarın randevun olduğunu biliyorum.
&q|Die Ärztin sagt, dass Selin im Bett ___ soll.|*bleiben|bleibt|geblieben|Doktor, Selin'in yatakta kalması gerektiğini söylüyor.

=Ein Wochenende in Hamburg
!Ihr Hotel war klein, aber sehr {zentral}.|teuer|laut
!Sie haben eine {Hafenrundfahrt} mit dem Schiff gemacht.|Stadtführung|Radtour
!Lisa hat für ihre Mutter ein kleines {Geschenk} gekauft.|Bild|Buch
#verbringen|fiil|A2|(zaman) geçirmek|hat verbracht
#billig|sıfat|A1|ucuz
#zentral|sıfat|A2|merkezi
#regnen|fiil|A1|yağmur yağmak|hat geregnet
#das Museum|isim|A1|müze
#die Hafenrundfahrt|isim|B1|liman turu
#frisch|sıfat|A1|taze
#das Geschenk|isim|A1|hediye
#beschließen|fiil|B1|karar vermek|hat beschlossen
&weil ve deshalb: sebep ve sonuç
&ex|Sie sind mit dem Bus gefahren, *weil* das billiger als der Zug *war*.
&tx|*weil* (çünkü) bir yan cümle başlatır: çekimli fiil *sona* gider. *deshalb* (bu yüzden) ise ilk sıraya gelir ve hemen ardından *çekimli fiil* gelir: Deshalb haben sie ein Museum besucht.
&fm|Sie sind mit dem Bus gefahren|,|*weil|das|billiger als der Zug|*war
&q|Wir bleiben zu Hause, weil es ___.|*regnet|regnen|geregnet|Yağmur yağdığı için evde kalıyoruz.
&q|Es regnet. ___ gehen wir ins Museum.|*Deshalb|Weil|Aber|Yağmur yağıyor. Bu yüzden müzeye gidiyoruz.
&q|Ich fahre mit dem Bus, weil das billiger ___.|*ist|sind|bin|Otobüsle gidiyorum, çünkü daha ucuz.
&q|Das Wetter war schön. Deshalb ___ wir eine Hafenrundfahrt gemacht.|*haben|hat|sind|Hava güzeldi. Bu yüzden liman turu yaptık.

=Die Geburtstagsparty
!Sie hat heimlich alle {Freunde} eingeladen.|Kollegen|Nachbarn
!Sie hängen {Luftballons} auf und stellen einen großen Kuchen auf den Tisch.|Bilder|Lampen
!Murat ist so überrascht, dass er die {Einkaufstasche} fallen lässt.|Jacke|Brille
#der Geburtstag|isim|A1|doğum günü
#die Überraschung|isim|A2|sürpriz
#heimlich|zarf|B1|gizlice
#einladen|fiil|A2|davet etmek|hat eingeladen
#unterwegs|zarf|A2|yolda, dışarıda
#der Gast|isim|A2|misafir
#der Luftballon|isim|A2|balon
#der Schlüssel|isim|A1|anahtar
#überrascht|sıfat|A2|şaşırmış
&damit: amaç bildiren yan cümle
&ex|Sie gibt ihm eine lange Liste, *damit* er lange unterwegs *ist*.
&tx|*damit* (-sın diye, -mesi için) bir amacı anlatır. Yan cümlede çekimli fiil *sona* gider. İki cümlenin öznesi aynıysa genelde *um … zu* kullanılır.
&fm|Sie gibt ihm eine lange Liste|,|*damit|er|lange unterwegs|*ist
&q|Ich spreche langsam, damit du mich ___.|*verstehst|versteht|verstehen|Beni anlayasın diye yavaş konuşuyorum.
&q|Sie ist ganz leise, ___ Murat nichts hört.|*damit|denn|deshalb|Murat bir şey duymasın diye çok sessiz.
&q|Ayşe ruft die Gäste an, damit sie pünktlich ___.|*kommen|kommt|kommst|Ayşe, misafirler zamanında gelsin diye onları arıyor.
&q|Wir kaufen einen Kuchen, damit alle etwas essen ___.|*können|kann|kannst|Herkes bir şey yiyebilsin diye pasta alıyoruz.

=Der erste Arbeitstag
!Am {Empfang} hat ihn seine neue Chefin, Frau Schmidt, begrüßt.|Bahnhof|Telefon
!In der Mittagspause sind sie zusammen in die {Kantine} gegangen.|Küche|Stadt
!Am Nachmittag hatte er seine erste {Besprechung}.|Pause|Prüfung
#nervös|sıfat|A2|gergin, heyecanlı
#der Empfang|isim|B1|resepsiyon, karşılama
#die Chefin|isim|A1|(kadın) şef
#vorstellen|fiil|A2|tanıştırmak|hat vorgestellt
#erklären|fiil|A2|açıklamak|hat erklärt
#die Mittagspause|isim|A2|öğle arası
#die Besprechung|isim|B1|toplantı
#die Notiz|isim|A2|not
#anstrengend|sıfat|B1|yorucu
&Perfekt: haben mi, sein mi?
&ex|In der Mittagspause *sind* sie zusammen in die Kantine *gegangen*.
&tx|Perfekt çoğu fiilde *haben* ile kurulur. Bir yerden bir yere *hareket* (gehen, fahren, kommen) veya *durum değişikliği* (einschlafen, aufstehen) bildiren fiiller *sein* ile kurulur.
&fm|In der Mittagspause|*sind|sie|in die Kantine|*gegangen
&q|Daniel ___ viele Notizen gemacht.|*hat|ist|haben|Daniel çok not aldı.
&q|Zu Hause ___ er sofort eingeschlafen.|*ist|hat|sind|Evde hemen uyuyakaldı.
&q|Wir ___ mit dem Bus zur Arbeit gefahren.|*sind|haben|ist|İşe otobüsle gittik.
&q|Herr Lang ___ ihm den Computer erklärt.|*hat|ist|sind|Bay Lang ona bilgisayarı anlattı.

=Die Bewerbung
!Allmählich verlor sie die {Hoffnung}.|Arbeit|Geduld
!Schon nach drei Tagen wurde sie zu einem {Vorstellungsgespräch} eingeladen.|Abendessen|Deutschkurs
!Am Ende fragte man sie nach ihren {Gehaltsvorstellungen}.|Hobbys|Eltern
#die Stelle|isim|B1|iş, pozisyon
#die Bewerbung|isim|B1|iş başvurusu
#die Anzeige|isim|B1|ilan
#das Anschreiben|isim|B1|ön yazı (başvuru mektubu)
#das Vorstellungsgespräch|isim|B1|iş görüşmesi
#sich vorbereiten|fiil|B1|hazırlanmak|hat sich vorbereitet
#das Gehalt|isim|B1|maaş
#befristet|sıfat|B1|süreli
#die Absage|isim|B1|ret cevabı
&Präteritum: yazıda geçmiş zaman
&ex|Eines Tages *entdeckte* sie im Internet eine Anzeige.
&tx|Hikaye, haber ve yazılarda geçmiş zaman için genelde *Präteritum* kullanılır. Düzenli fiillerde köke *-te* eklenir (suchen → suchte). Düzensiz fiillerde kök değişir (schreiben → schrieb, nehmen → nahm).
&fm|Eines Tages|*entdeckte|sie|im Internet|eine Anzeige
&q|Leyla ___ fast ein halbes Jahr lang eine Stelle. (suchen)|*suchte|suchtet|gesucht|Leyla neredeyse yarım yıl iş aradı.
&q|Sie ___ über zwanzig Bewerbungen. (schreiben)|*schrieb|schreibte|geschrieben|Yirmiden fazla başvuru yazdı.
&q|Eine Woche später ___ ihr Handy. (klingeln)|*klingelte|klang|geklingelt|Bir hafta sonra telefonu çaldı.
&q|Leyla ___ das Angebot sofort an. (nehmen)|*nahm|nehmte|genommen|Leyla teklifi hemen kabul etti.

=Ärger mit dem Vermieter
!Im Januar, mitten im kältesten Monat des Jahres, fiel in Peters Wohnung die {Heizung} aus.|Dusche|Lampe
!Er schrieb ihm eine E-Mail und bat ihn, so schnell wie möglich einen {Handwerker} zu schicken.|Brief|Arzt
!Für die kalten Tage bekam Peter eine kleine {Mietminderung}.|Rechnung|Strafe
#der Vermieter|isim|B1|ev sahibi
#die Heizung|isim|A2|kalorifer
#ausfallen|fiil|B1|bozulmak, çalışmamak|ist ausgefallen
#erreichen|fiil|B1|ulaşmak|hat erreicht
#der Handwerker|isim|B1|usta, tamirci
#verpflichtet sein|deyiş|B1|yükümlü olmak
#die Miete mindern|deyiş|B1|kirayı düşürmek
#die Frist|isim|B1|süre, mühlet
#das Recht|isim|B1|hak
&zu + mastar
&ex|Er bat ihn, so schnell wie möglich einen Handwerker *zu schicken*.
&tx|*bitten, versuchen, vergessen, das Recht haben* gibi ifadelerden sonra mastar *zu* ile gelir ve cümlenin sonuna gider. Ayrılabilen fiillerde zu araya girer: einladen → *einzuladen*.
&fm|Er bat ihn|,|einen Handwerker|*zu|*schicken
&q|Peter versuchte, den Vermieter ___.|*zu erreichen|erreichen|erreicht|Peter ev sahibine ulaşmaya çalıştı.
&q|Er hat vergessen, die Miete ___.|*zu bezahlen|bezahlen|bezahlt|Kirayı ödemeyi unuttu.
&q|Er hat sich vorgenommen, die Nachbarin ___.|*einzuladen|zu einladen|eingeladen|Komşusunu davet etmeye karar verdi.
&q|Ich habe heute keine Zeit, ___.|*zu kochen|kochen|gekocht|Bugün yemek yapmaya vaktim yok.

=Eine Woche ohne Handy
!Ohne {Navigation} verlief sie sich in einem Stadtteil, den sie nicht kannte.|Freunde|Geld
!Sie rief ihre Großmutter vom {Festnetz} an und unterhielt sich eine Stunde mit ihr.|Bahnhof|Büro
!Sie hatte über hundert ungelesene {Nachrichten}, aber kaum eine davon war wirklich wichtig.|Bücher|Briefe
#erschrecken|fiil|B1|korkmak, irkilmek|ist erschrocken
#beschließen|fiil|B1|karar vermek|hat beschlossen
#durchhalten|fiil|B1|dayanmak|hat durchgehalten
#sich verlaufen|fiil|B1|yolunu kaybetmek|hat sich verlaufen
#der Passant|isim|B1|yoldan geçen
#beobachten|fiil|B1|gözlemlemek|hat beobachtet
#der Nachteil|isim|B1|dezavantaj
#verpassen|fiil|B1|kaçırmak|hat verpasst
#bewusst|sıfat|B1|bilinçli
&obwohl: beklenmedik sonuç
&ex|Immer wieder griff sie in ihre Tasche, *obwohl* das Handy zu Hause in der Schublade *lag*.
&tx|*obwohl* (-e rağmen, -diği hâlde) beklenenin tersi bir durumu anlatır. Yan cümlede çekimli fiil *sona* gider. Aynı anlamı ana cümlede *trotzdem* (yine de) ile de verebilirsin.
&fm|Sie griff in ihre Tasche|,|*obwohl|das Handy|zu Hause|*lag
&q|Sarah war müde, ___ sie früh ins Bett gegangen war.|*obwohl|weil|damit|Sarah erken yatmasına rağmen yorgundu.
&q|Obwohl es schwierig ___, hielt sie durch.|*war|waren|gewesen|Zor olmasına rağmen dayandı.
&q|Es regnete. ___ ging sie zu Fuß.|*Trotzdem|Obwohl|Weil|Yağmur yağıyordu. Yine de yürüyerek gitti.
&q|Obwohl sie kein Handy hatte, ___ sie den Weg.|*fand|finden|gefunden|Telefonu olmadığı hâlde yolu buldu.

=Das gestohlene Fahrrad
!Nur das aufgeschnittene {Schloss} lag noch auf dem Boden.|Rad|Licht
!Er ging sofort zur Polizei, um den {Diebstahl} anzuzeigen.|Unfall|Schaden
!Seitdem benutzt er zwei {Schlösser} und hat sein Rad richtig versichern lassen.|Fahrräder|Helme
#das Schloss|isim|A2|kilit
#der Diebstahl|isim|B1|hırsızlık
#anzeigen|fiil|B1|ihbar etmek, şikâyet etmek|hat angezeigt
#der Kaufvertrag|isim|B1|satış sözleşmesi
#die Versicherung|isim|B1|sigorta
#der Wert|isim|B1|değer
#der Aufkleber|isim|B1|çıkartma
#festnehmen|fiil|B1|gözaltına almak|hat festgenommen
#abholen|fiil|A2|gidip almak|hat abgeholt
&Passiv: werden + Partizip II
&ex|Als der Mann erschien, *wurde* er *festgenommen*.
&tx|*Passiv*'de işi yapan değil, yapılan iş önemlidir. *werden* çekimlenir, *Partizip II* sona gider. Geçmişte: *wurde/wurden* + Partizip II.
&fm|Als der Mann erschien|,|*wurde|er|*festgenommen
&q|Das Fahrrad ___ gestern gestohlen.|*wurde|wurden|würde|Bisiklet dün çalındı.
&q|Seine Daten wurden ___.|*aufgenommen|aufnehmen|aufnahm|Bilgileri kaydedildi.
&q|Gestohlene Fahrräder ___ nur selten gefunden.|*werden|wird|werdet|Çalınan bisikletler nadiren bulunur.
&q|Der Dieb wurde von der Polizei ___.|*festgenommen|festnehmen|festnahm|Hırsız polis tarafından gözaltına alındı.

=Zwei Städte, ein Zuhause
!Die Menschen wirkten {distanziert}, das Wetter war grau, und das Essen schmeckte ihm nicht besonders.|freundlich|laut
!Er trat einem {Fußballverein} bei und fand dort schnell Freunde.|Chor|Kochkurs
!„Ich habe nicht eine Heimat verloren“, sagt er, „sondern eine zweite {gewonnen}.“|gefunden|gekauft
#umziehen|fiil|A2|taşınmak|ist umgezogen
#fremd|sıfat|B1|yabancı
#distanziert|sıfat|B1|mesafeli
#die Einstellung|isim|B1|tutum, bakış açısı
#beitreten|fiil|B1|üye olmak|ist beigetreten
#die Höflichkeit|isim|B1|nezaket
#schätzen|fiil|B1|takdir etmek|hat geschätzt
#vermissen|fiil|B1|özlemek|hat vermisst
#die Heimat|isim|B1|vatan, memleket
&nicht … sondern
&ex|„Ich habe *nicht* eine Heimat verloren, *sondern* eine zweite gewonnen.“
&tx|*sondern* (aksine, bilakis) olumsuz bir ifadeden sonra doğru bilgiyi verir: *nicht/kein …, sondern …* *aber* ise iki bilgiyi karşılaştırır (ama).
&fm|Ich habe|*nicht|eine Heimat verloren|,|*sondern|eine zweite gewonnen
&q|Emre kommt nicht aus Ankara, ___ aus Izmir.|*sondern|aber|oder|Emre Ankaralı değil, İzmirli.
&q|Das Wetter war grau, ___ die Wälder waren schön.|*aber|sondern|dass|Hava griydi ama ormanlar güzeldi.
&q|Er trinkt keinen Tee, ___ Kaffee.|*sondern|aber|und|Çay değil, kahve içiyor.
&q|Emre ist nicht traurig, ___ glücklich.|*sondern|aber|denn|Emre üzgün değil, aksine mutlu.
`;
