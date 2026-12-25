/* Hikayeler: sınav, kelimeler ve gramer içerikleri.
   =Hikaye başlığı (index.html STORY_DATA ile aynı)
   !Hikayeden cümle, boşluk {doğru}|yanlış|yanlış        (boşluk doldurma)
   #kelime|tür|seviye|Türkçe|Perfekt (fiillerde)          (anahtar kelime)
   &Gramer başlığı
   &ex|Hikayeden örnek, *vurgulu* kısımlar
   &tx|Türkçe açıklama, *kalın* kısımlar
   &fm|cümle|dizilişi|*vurgulu|parçalar
   &q|SB-00000  (mini alıştırma, 4 soru: merkezî soru bankasının kimliği; metin soru-bankasi/kaynak/*.json) */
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
&q|SB-01395
&q|SB-01396
&q|SB-01397
&q|SB-01398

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
&q|SB-01399
&q|SB-01400
&q|SB-01401
&q|SB-01402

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
&q|SB-01403
&q|SB-01404
&q|SB-00219
&q|SB-01405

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
&q|SB-01406
&q|SB-01407
&q|SB-01408
&q|SB-01409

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
#der Keks|isim|A1|kurabiye, bisküvi
&Modal fiil können
&ex|Sie *kann* nicht spazieren *gehen*.
&tx|*können* (-ebilmek) gibi modal fiiller çekimlenip *2. sıraya* gelir; asıl fiil *mastar* hâlinde cümlenin sonuna gider. ich/er/sie kann · du kannst · wir/Sie können.
&fm|Sie|*kann|nicht|spazieren|*gehen
&q|SB-01410
&q|SB-01271
&q|SB-01411
&q|SB-01412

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
&q|SB-01413
&q|SB-01414
&q|SB-01415
&q|SB-01416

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
&q|SB-01417
&q|SB-01418
&q|SB-01419
&q|SB-01420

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
&q|SB-01421
&q|SB-01422
&q|SB-01423
&q|SB-01424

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
&q|SB-01425
&q|SB-01426
&q|SB-01427
&q|SB-01428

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
&q|SB-01429
&q|SB-01430
&q|SB-01431
&q|SB-01432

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
&q|SB-01433
&q|SB-01434
&q|SB-01435
&q|SB-01436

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
&q|SB-01437
&q|SB-01438
&q|SB-01439
&q|SB-01440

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
&q|SB-01441
&q|SB-01442
&q|SB-01443
&q|SB-01444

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
&q|SB-01445
&q|SB-01446
&q|SB-01447
&q|SB-01448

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
&q|SB-01449
&q|SB-01450
&q|SB-01451
&q|SB-01452
`;
