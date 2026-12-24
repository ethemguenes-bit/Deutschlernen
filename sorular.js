// "Soru bankası": A1–B2 gramer soruları. Sorular, açıklamalar ve konu düzeni bu uygulama için yazıldı; hiçbir kitaptan alınmadı.
// "@grup", "#kimlik|seviye|ad|Türkçe alt başlık|ilgili ders (LESSONS id, isteğe bağlı)", "!kural".
// "?soru|doğru|yanlış|yanlış|neden" = seçmeli · "=soru|cevap/başka cevap|neden" = yazmalı · ">Türkçe|Almanca cümle / başka dizilim|neden" = kelimeleri sırala
window.SORU_RAW = `
@Fiiller · temel
#pron|A1|Personalpronomen|ich, du, er, sie, es …|
!der → er, die → sie, das → es, çoğul → sie. Resmî "siz" her zaman büyük harfle: Sie.
?Das ist Murat. ___ arbeitet im Lager.|Er|Sie|Es|Murat erkek: er.
?Die Tasche ist neu. ___ war teuer.|Sie|Er|Es|die Tasche → sie. Eşyada da artikele bakılır.
?Der Bus ist voll. ___ fährt um acht.|Er|Es|Sie|der Bus → er.
?Das Handy ist kaputt. ___ ist schon alt.|Es|Er|Sie|das Handy → es.
?Ayşe und ich lernen zusammen. ___ haben morgen Prüfung.|Wir|Ihr|Sie|Ayşe ve ben = biz: wir.
=Tom und Lena, wo seid ___ ?|ihr|İki arkadaşa seslenince ihr; fiil de seid.
=Herr Doktor, haben ___ morgen Zeit?|Sie|Resmî hitap: büyük S ile Sie.
=Die Schuhe gefallen mir, aber ___ sind zu klein.|sie|Çoğul → sie (küçük harf).
?Wo ist die Lehrerin? – ___ ist im Büro.|Sie|Er|Es|die Lehrerin → sie.
?Das Fenster ist offen. Mach ___ bitte zu!|es|ihn|sie|das Fenster → es (Akkusativ'de de es).
=Der Kaffee ist kalt. ___ schmeckt nicht. (büyük harfle)|Er|der Kaffee → er.
>Biz Türkiye'den geliyoruz.|Wir kommen aus der Türkei.|wir + kommen; die Türkei → aus der Türkei.
#praes|A1|Präsens|Fiil çekimi|a1-praesens
!Kök + ek: -e, -st, -t, -en, -t, -en. Kök -t/-d ile biterse araya e girer: du arbeitest.
?Meine Schwester ___ in Bremen.|wohnt|wohnst|wohnen|Schwester = sie (tekil) → -t.
?___ ihr heute Abend Karten?|Spielt|Spielen|Spielst|ihr → -t.
?Du ___ sehr schnell.|antwortest|antwortst|antwortet|Kök -t ile bitiyor: araya -e- girer.
?Meine Eltern ___ einen Garten.|brauchen|braucht|brauche|Eltern çoğul → -en.
=Ich ___ am Samstag meine Oma. (besuchen)|besuche|ich → -e.
=Der Kurs ___ zwei Monate. (dauern)|dauert|der Kurs = er → -t.
=Wie ___ du? (heißen)|heißt|Kök ß ile bitiyor: du heißt, fazladan s gelmez.
>Biz her gün Almanca öğreniyoruz.|Wir lernen jeden Tag Deutsch.|Fiil 2. sırada, wir → -en.
?Was ___ ihr am Wochenende?|macht|machen|machst|ihr → -t.
?Er ___ jeden Tag mit dem Rad.|fährt|fahrt|fahren|fahren → er fährt (a → ä).
=Wir ___ heute Abend zusammen. (kochen)|kochen|wir → -en.
>Sen nerede çalışıyorsun?|Wo arbeitest du?|Soru kelimesi başta, fiil ikinci; kök -t ile bitiyor → arbeitest.
#seinhaben|A1|sein und haben|olmak ve sahip olmak|a1-sein-haben
!sein: bin, bist, ist, sind, seid, sind · haben: habe, hast, hat, haben, habt, haben.
?Ich ___ seit gestern krank.|bin|habe|ist|Durum ve sıfat → sein.
?___ du Hunger?|Hast|Bist|Hat|Açlık Almancada "sahip olunan" bir şeydir: Hunger haben.
?Mein Sohn ___ acht Jahre alt.|ist|hat|bist|Yaş sein ile söylenir.
?Ihr ___ heute aber früh da!|seid|sind|habt|ihr → seid.
=Wir ___ leider kein Auto.|haben|wir → haben.
=Frau Kaya, ___ Sie verheiratet?|sind|Sie → sind.
=Es ___ spät. Wir gehen nach Hause.|ist|es → ist.
>Bugün vaktim yok.|Ich habe heute keine Zeit.|Zeit haben; die Zeit → keine Zeit.
?Wir ___ müde, aber glücklich.|sind|haben|seid|Sıfatla durum → sein; wir → sind.
?Hast du einen Bruder? – Ja, ich ___ zwei Brüder.|habe|bin|hat|Sahip olmak → haben; ich → habe.
=___ ihr Kinder? (haben)|Habt|ihr → habt.
>Kızım öğretmen.|Meine Tochter ist Lehrerin.|Meslek: sein + artikelsiz meslek adı.
#vokal|A1|Verben mit Vokalwechsel|du/er biçiminde ünlü değişimi|a1-praesens
!Yalnız du ve er/sie/es değişir: e → i/ie (sprechen → spricht), a → ä (fahren → fährt).
?Mein Bruder ___ jeden Morgen Brötchen.|isst|esst|esse|essen → er isst.
?___ du mir bitte den Stift?|Gibst|Gebst|Gibt|geben → du gibst.
?Das Baby ___ endlich.|schläft|schlaft|schlafen|schlafen → es schläft.
?Ihr ___ zu schnell!|fahrt|fährt|fährst|ihr biçiminde ünlü değişmez: ihr fahrt.
=Die Lehrerin ___ langsam und deutlich. (sprechen)|spricht|e → i.
=Was ___ du gerade? (lesen)|liest|e → ie: du liest.
=Er ___ heute den Zug. (nehmen)|nimmt|nehmen → nimmt, iki m ile.
=Selin ___ ihrer Nachbarin. (helfen)|hilft|e → i.
?Der Zug ___ um acht Uhr.|fährt|fahrt|fahrst|fahren → er fährt.
?Was ___ du heute Abend?|siehst|sehst|sieht|sehen → du siehst.
=Sie ___ sehr gut Englisch. (sprechen, tekil)|spricht|sprechen → sie spricht.
>Kahvaltıda ne yiyorsun?|Was isst du zum Frühstück?|essen → du isst (ss ile biter, ek s gelmez).
#moegen|A1|mögen, möchten, wissen, tun|düzensiz dört fiil|
!ich/er aynı biçim, ek yok: ich mag, er mag · ich weiß, er weiß. möchte = kibar istek.
?Ich ___ keinen Fisch.|mag|mögt|mögen|mögen → ich mag.
?Wir ___ zwei Tickets, bitte.|möchten|mögen|möchte|Sipariş ve kibar istek → möchten.
?___ du, wo mein Schlüssel ist?|Weißt|Wisst|Weiß|wissen → du weißt.
?Mein Rücken ___ weh.|tut|tun|tust|weh tun: der Rücken → tut.
=Er ___ die Antwort nicht. (wissen)|weiß|er weiß: -t eki almaz.
=Was ___ Sie trinken? (möchten)|möchten|Sie → möchten.
=Meine Kinder ___ Spinat. (mögen)|mögen|Çoğulda ünlü değişmez.
>Bunu bilmiyorum.|Das weiß ich nicht.|Das başta, fiil 2. sırada, özne hemen arkasında.
?Ich ___ gern einen Tee, bitte.|möchte|mag|mögen|Kibar istek: ich möchte.
?Weißt du, wie spät es ist? – Nein, das ___ ich nicht.|weiß|wisse|weißt|wissen → ich weiß.
=Was ___ du da? Das ist gefährlich! (tun)|tust|tun → du tust.
>Kardeşim (kız) kedileri sevmiyor.|Meine Schwester mag keine Katzen.|mögen → sie mag; çoğul isimde olumsuzluk keine.
#modal|A1|Modalverben: çekim ve yer|ich kann … schwimmen|a1-modal
!Modal fiil 2. sırada, asıl fiil mastar hâlinde sonda. ich ve er aynı: ich muss, er muss.
?Ich ___ heute lange arbeiten.|muss|musse|müsst|ich muss: ek yok.
?___ du Gitarre spielen?|Kannst|Könnst|Kann|können → du kannst.
?Ihr ___ hier nicht parken.|dürft|darft|dürfen|ihr → dürft.
?Mein Sohn will Arzt ___ .|werden|wird|geworden|Modal fiille asıl fiil mastar kalır.
=Er ___ nächstes Jahr heiraten. (wollen)|will|er will: ek yok.
=Wir ___ leise sein. (sollen)|sollen|wir → sollen.
>Yarın erken kalkmak zorundayım.|Ich muss morgen früh aufstehen. / Morgen muss ich früh aufstehen.|Ayrılabilen fiil mastarda bitişik yazılır.
>Burada fotoğraf çekebilir miyim?|Darf ich hier Fotos machen?|İzin → dürfen; sorularda fiil başta.
?Kinder ___ hier nicht rauchen.|dürfen|darf|dürft|Çoğul → dürfen.
?Ich ___ leider nicht kommen, ich bin krank.|kann|könne|kannst|ich → kann (modal fiilde ich ve er aynı).
=___ du mir bitte helfen? (können)|Kannst|du → kannst.
>Bu akşam sinemaya gitmek istiyoruz.|Wir wollen heute Abend ins Kino gehen.|Modal fiil 2. sırada, asıl fiil mastar hâlinde sonda.
#modal2|A1|Hangi modal fiil?|izin, zorunluluk, istek, yetenek|a1-modal
!können yapabilmek · dürfen izni olmak · müssen zorunda olmak · sollen başkası istiyor · wollen istemek. nicht müssen = gerekmez, nicht dürfen = yasak.
?Hier ist Rauchen verboten. Man ___ hier nicht rauchen.|darf|muss|will|Yasak → nicht dürfen.
?Morgen ist Feiertag. Du ___ nicht arbeiten.|musst|darfst|willst|"Gerek yok" → nicht müssen.
?Der Arzt sagt, ich ___ mehr Wasser trinken.|soll|darf|kann|Başkasının isteği ya da tavsiyesi → sollen.
?Lena ist erst ein Jahr alt. Sie ___ noch nicht lesen.|kann|darf|soll|Yetenek → können.
?Der Zug fährt gleich ab! Wir ___ uns beeilen.|müssen|dürfen|können|Zorunluluk → müssen.
?Mama, ___ ich noch ein Eis haben?|darf|muss|soll|İzin istemek → dürfen.
=Mein Traum: Ich ___ Pilot werden. (kesin istek)|will/möchte|Kendi isteğin → wollen ya da daha yumuşak möchten.
=Es ist dunkel. Ich ___ nichts sehen. (yapabilmek)|kann|Yapabilmek → können.
?Das Licht ist rot. Du ___ jetzt nicht über die Straße gehen.|darfst|musst|kannst|Yasak → nicht dürfen.
?Ich bin sehr müde. Ich ___ jetzt schlafen.|möchte|darf|soll|Kişisel istek → möchte.
=Der Chef sagt, wir ___ den Bericht heute schreiben. (görev, başkasının isteği)|sollen|Başkasının isteği → sollen.
>Kızım çok iyi yüzebiliyor.|Meine Tochter kann sehr gut schwimmen.|Yetenek → können.
#trenn|A1|Trennbare Verben|Ayrılabilen fiiller|a1-trennbar
!Ön ek cümlenin sonuna gider: Ich stehe um sechs auf. Modal fiille bitişik kalır: Ich will aufstehen.
?Der Film fängt um neun ___ .|an|ein|auf|anfangen = başlamak.
?Ich rufe dich heute Abend ___ .|an|ab|zu|anrufen = telefon etmek.
?Wir ___ am Wochenende ein.|kaufen|einkaufen|kauft|Fiil kökü 2. sırada, ön ek sonda.
?Kannst du bitte das Fenster ___ ?|zumachen|macht zu|zu machst|Modal fiille bitişik mastar.
=Steig bitte am Rathaus ___ ! (araçtan in)|aus|aussteigen = inmek.
=Wann ___ du morgens auf? (aufstehen)|stehst|du stehst … auf.
>Tren saat beşte varıyor.|Der Zug kommt um fünf Uhr an.|ankommen: an sonda.
>Annem beni istasyondan alıyor.|Meine Mutter holt mich vom Bahnhof ab.|abholen: ab sonda.
?Wann ___ der Zug in Köln an?|kommt|ankommt|kommen|ankommen: fiil 2. sırada, ön ek an sonda.
?Ich kaufe heute im Supermarkt ___ .|ein|an|mit|einkaufen → ich kaufe ein.
=Mach bitte den Fernseher ___ ! (kapat)|aus|ausmachen: ön ek sona.
>Bu akşam televizyon izliyoruz.|Wir sehen heute Abend fern.|fernsehen: sehen 2. sırada, fern sonda.
#imp|A1|Imperativ|Emir ve rica|a2-imperativ
!du: Komm! (-st düşer) · ihr: Kommt! · Sie: Kommen Sie! e → i değişimi kalır (Nimm!), a → ä değişimi kalmaz (Fahr!).
?___ bitte leise, das Kind schläft! (du)|Sei|Bist|Seid|sein → Sei!
?Frau Demir, ___ bitte Platz!|nehmen Sie|nimm|nehmt|Resmî: fiil + Sie.
?Kinder, ___ eure Hände!|wascht|wasch|wäscht|ihr biçimi: wascht.
?___ nicht so schnell! (du)|Fahr|Fährst|Fähr|Emir kipinde a → ä olmaz.
=___ mir bitte! (du, helfen)|Hilf|e → i kalır, -st düşer.
=___ Sie bitte hier! (warten)|Warten|Sie biçimi mastarla aynı.
=___ das Fenster auf! (du, machen)|Mach/Mache|du machst → Mach!
>Lütfen yarın beni ara! (sana)|Ruf mich bitte morgen an! / Ruf mich morgen bitte an!|Fiil başta, ön ek sonda.
?___ bitte langsamer! (ihr, sprechen)|Sprecht|Sprechen|Spricht|ihr-emir: fiil + -t, zamir yok.
?___ ruhig, Herr Bauer! (sein)|Seien Sie|Sind Sie|Sei|sein fiilinin Sie-emri: Seien Sie.
=___ den Müll raus! (du, bringen)|Bring/Bringe|du-emri: kök (bring), -e isteğe bağlı.
>Lütfen kapıyı kapatın! (Sie)|Schließen Sie bitte die Tür!|Sie-emri: fiil + Sie başta.
@Cümle ve soru
#wfrage|A1|W-Fragen|wer, was, wo, wohin, woher …|a1-satzbau
!wo nerede · wohin nereye · woher nereden · wer kim · wen kimi · wem kime. Soru sözcüğü 1., fiil 2. sırada.
?___ kommst du? – Aus Ankara.|Woher|Wo|Wohin|aus … → nereden: woher.
?___ fährt dieser Bus? – Zum Flughafen.|Wohin|Wo|Woher|Yön → wohin.
?___ kostet das Brot?|Wie viel|Wie viele|Wie|Miktar ve fiyat → wie viel.
?___ Kinder haben Sie?|Wie viele|Wie viel|Was|Sayılabilen çoğul → wie viele.
?___ lernst du Deutsch? – Weil ich hier arbeite.|Warum|Wann|Wie|weil ile cevap → warum.
=___ gehört das Fahrrad? – Meinem Bruder.|Wem|gehören + Dativ: kime → wem.
=___ besuchst du morgen? – Meine Tante.|Wen|besuchen + Akkusativ: kimi → wen.
>Doktor ne zaman geliyor?|Wann kommt der Arzt?|Soru sözcüğü, fiil, özne.
?___ ist das? – Das ist meine Tante.|Wer|Was|Wen|Kişi sorusu: wer.
?___ machst du am Wochenende?|Was|Wer|Wie|Eylem/şey sorusu: was.
=___ alt ist dein Sohn?|Wie|Yaş sorusu: Wie alt …?
>Nerede oturuyorsunuz? (resmî)|Wo wohnen Sie?|W-kelimesi + fiil + özne.
#janein|A1|Ja/Nein-Fragen|ja, nein, doch|a1-satzbau
!Evet/hayır sorusunda fiil başta. Olumsuz soruya "evet, tersine" demek için doch kullanılır.
?Hast du keinen Durst? – ___ , ich habe großen Durst!|Doch|Ja|Nein|Olumsuz soruya karşı çıkış → doch.
?Kommst du mit? – ___ , sehr gern.|Ja|Doch|Nein|Olumlu soruya olumlu cevap → ja.
?Bist du nicht müde? – ___ , ich bin ganz wach.|Nein|Doch|Ja|Olumsuzluk onaylanıyor → nein.
?___ Sie Türkisch?|Sprechen|Sie sprechen|Spricht|Fiil başta; Sie → sprechen.
=___ ihr in der Stadt? (wohnen)|Wohnt|ihr → -t, fiil başta.
=Magst du keine Schokolade? – ___ , ich liebe Schokolade!|Doch|Olumsuz soruya olumlu cevap: doch.
>Yarın çalışıyor musun?|Arbeitest du morgen?|Fiil, özne, zaman.
>Arabanız var mı? (resmî)|Haben Sie ein Auto?|das Auto → ein Auto.
?___ du heute Zeit?|Hast|Hat|Habt|Evet/hayır sorusu fiille başlar; du → hast.
?Ist das nicht dein Auto? – ___ , das ist mein Auto.|Doch|Ja|Nein|Olumsuz soruya olumlu cevap: doch.
=___ ihr Kaffee? (trinken)|Trinkt|Fiil başta; ihr → trinkt.
>Almanca konuşuyor musun?|Sprichst du Deutsch?|Fiil başta, sonra özne.
#satz|A1|Wortstellung|Fiil hep 2. sırada|a1-satzbau
!Başa zaman ya da yer gelince özne fiilin arkasına geçer: Heute gehe ich … Sıra: zaman, sonra yer.
?Am Montag ___ zum Zahnarzt.|gehe ich|ich gehe|gehen ich|Başta zaman var: fiil 2., özne 3. sırada.
?Welcher Satz ist richtig?|Morgen fahre ich nach Köln.|Morgen ich fahre nach Köln.|Morgen nach Köln ich fahre.|Fiil 2. sırada olmalı.
?Welcher Satz ist richtig?|Ich arbeite heute zu Hause.|Ich heute arbeite zu Hause.|Heute ich arbeite zu Hause.|Fiil 2. sırada; zaman (heute) genellikle yerden (zu Hause) önce gelir.
>Bazen parkta oturuyoruz.|Manchmal sitzen wir im Park.|Manchmal 1., fiil 2. sırada.
>Yazın Türkiye'ye uçuyorum.|Im Sommer fliege ich in die Türkei.|Zaman başta, fiil 2. sırada.
>Saat onda ofiste bir toplantım var.|Um zehn Uhr habe ich im Büro eine Besprechung. / Um zehn Uhr habe ich eine Besprechung im Büro.|Saat başta: fiil hemen arkasından gelir.
=Heute Abend ___ wir Pizza. (essen)|essen|wir → essen, 2. sırada.
=Jeden Tag ___ er Zeitung. (lesen)|liest|er liest, 2. sırada.
?Morgen ___ in die Stadt.|fahre ich|ich fahre|fahren ich|Zaman başta → fiil 2. sırada, özne sonra.
?Welcher Satz ist richtig?|Im Sommer fahren wir ans Meer.|Im Sommer wir fahren ans Meer.|Wir im Sommer fahren ans Meer.|Fiil her zaman 2. sırada.
=Nach dem Essen ___ ich einen Kaffee. (trinken)|trinke|Başta zaman ifadesi var; fiil 2. sırada.
>Annem her sabah kahve içer.|Meine Mutter trinkt jeden Morgen Kaffee.|Özne – fiil – zaman – nesne.
#neg|A1|Negation|nicht, kein, nie, nichts|a1-negation
!kein: ein'li ya da artikelsiz isim · nicht: fiil, sıfat, der/die/das'lı isim, yer · nie hiçbir zaman · nichts hiçbir şey · niemand hiç kimse.
?Ich habe ___ Zeit.|keine|nicht|kein|Artikelsiz isim → kein-; die Zeit → keine.
?Das Zimmer ist ___ groß.|nicht|kein|nichts|Sıfat → nicht.
?Wir trinken ___ Alkohol. Wirklich nie.|keinen|nicht|keine|der Alkohol, Akkusativ → keinen.
?Ich sehe ___ . Mach bitte das Licht an!|nichts|nicht|nie|Hiçbir şey → nichts.
?Er war noch ___ in Italien.|nie|kein|nichts|Hiç gitmedi → noch nie.
=Ich kenne hier ___ . (hiç kimse)|niemanden/niemand|Hiç kimseyi → niemanden.
=Das ist ___ Problem. (bir sorun değil)|kein|das Problem → kein.
>Bu benim çantam değil.|Das ist nicht meine Tasche.|mein-'li isim nicht ile olumsuz olur.
?Hast du einen Hund? – Nein, ich habe ___ Hund.|keinen|nicht|kein|der Hund, Akkusativ → keinen.
?Ich komme heute ___ .|nicht|kein|keine|Fiili olumsuzlamak: nicht.
=Er hat ___ Geschwister. (hiç yok)|keine|Çoğul → keine.
>Bugün çalışmıyorum.|Ich arbeite heute nicht.|nicht cümlenin sonuna yakın.
#esgibt|A1|es gibt und man|-var, -yok; genel özne man|
!es gibt + Akkusativ: "var". Olumsuzu: es gibt kein-. man = genel özne ("insan"), fiil er/sie/es gibi çekilir.
?In der Stadt ___ ein großes Museum.|gibt es|ist es|hat es|Bir yerde bir şeyin varlığı: es gibt; başta yer var, sıra: gibt es.
?Es gibt hier keinen ___ .|Supermarkt|Supermärkte|Supermarkts|es gibt + Akkusativ tekil: keinen Supermarkt.
?Gibt es hier ___ Toilette?|eine|ein|einen|die Toilette → eine.
?In Deutschland ___ man viel Brot.|isst|essen|esst|man → er gibi çekilir: isst.
?Wie sagt ___ das auf Deutsch?|man|mann|men|Genel özne man (tek n).
?Was gibt es heute ___ Mittagessen?|zum|für|beim|zum Mittagessen: öğle yemeğine.
=Es gibt hier ___ Parkplatz. (hiç yok, der)|keinen|der Parkplatz, Akkusativ → keinen.
=Hier darf ___ nicht rauchen. (genel özne)|man|man + modal fiil.
=Im Kühlschrank gibt es ___ Milch mehr. (hiç kalmadı)|keine|die Milch → keine.
>Burada bir eczane var mı?|Gibt es hier eine Apotheke?|Soru: Gibt es …?
>Bu şehirde çok park var.|In dieser Stadt gibt es viele Parks.|Yer başta → gibt es.
>Bunu nasıl yazarız? (genel)|Wie schreibt man das?|man + fiil (er biçimi).
#uhr|A1|Wie spät ist es?|Saat, gün ve tarih|
!Halbe Stunde: "halb drei" = 2:30. Viertel nach / Viertel vor. Saatte um, günde am, ayda im.
?Es ist 2:30. Es ist ___ .|halb drei|halb zwei|zwei halb|halb + bir sonraki saat: 2:30 = halb drei.
?Es ist 7:15. Es ist ___ .|Viertel nach sieben|Viertel vor sieben|Viertel vor acht|15 geçe: Viertel nach.
?Es ist 9:45. Es ist ___ .|Viertel vor zehn|Viertel nach neun|Viertel vor neun|15 kala: Viertel vor + sonraki saat.
?Es ist 5:50. Es ist ___ .|zehn vor sechs|zehn nach fünf|zehn vor fünf|10 kala: zehn vor sechs.
?___ ist es? – Es ist acht Uhr.|Wie spät|Wie lange|Wann|Saat sorusu: Wie spät ist es? (ya da Wie viel Uhr ist es?)
?___ beginnt der Kurs? – Um neun.|Wann|Wie spät|Wo|Ne zaman: wann.
?Der Film beginnt ___ 20 Uhr.|um|am|im|Saat: um.
=Es ist 4:05. Es ist fünf ___ vier.|nach|Geçe: nach.
=Es ist 11:30. Es ist halb ___ .|zwölf|halb + sonraki saat.
=Wir treffen uns ___ Freitag.|am|Gün: am.
>Saat kaç?|Wie spät ist es?|Sabit kalıp.
>Toplantı saat üçte.|Die Besprechung ist um drei Uhr.|Saat: um.
@İsim, artikel ve hâller
#plural|A1|Plural|İsimlerin çoğulu|
!Nominativ ve Akkusativ çoğulda artikel die (Dativ çoğul: den Kindern, Genitiv çoğul: der Kinder). Ekler: -e, -er, -(e)n, -s ya da eksiz; bazen ünlüye umlaut gelir. İsmi çoğuluyla ezberle.
?ein Kind – zwei ___|Kinder|Kinds|Kinden|das Kind → die Kinder.
?ein Auto – drei ___|Autos|Autoen|Auto|Ünlüyle biten yabancı kelime → -s.
?ein Stuhl – vier ___|Stühle|Stuhls|Stühlen|der Stuhl → die Stühle.
?eine Wohnung – zwei ___|Wohnungen|Wohnunge|Wohnungs|-ung → -ungen, hep.
=ein Apfel – viele ___|Äpfel|Yalnız umlaut: die Äpfel.
=eine Lehrerin – zwei ___|Lehrerinnen|-in → -innen.
=ein Buch – fünf ___|Bücher|das Buch → die Bücher.
=ein Lehrer – zwei ___|Lehrer|-er ile bitenler çoğulda genelde değişmez.
?ein Tag – drei ___|Tage|Täge|Tagen|der Tag → die Tage.
?eine Frau – zwei ___|Frauen|Fraus|Frauer|-e ile bitmeyen dişilerde çoğunlukla -en.
=ein Mann – zwei ___|Männer|der Mann → die Männer.
=ein Zimmer – drei ___|Zimmer|-er ile biten erkek/nötr isimler çoğulda değişmez.
#artikel|A1|Artikel|der / ein / kein|a1-artikel
!İlk kez söz edilen → ein/eine, bilinen → der/die/das. Meslek ve malzeme söylerken genellikle artikel yok: Ich bin Koch. Sıfat gelirse artikel gelir: Sie ist eine sehr gute Ärztin.
?Da steht ein Mann. ___ Mann wartet auf den Bus.|Der|Ein|Das|Artık biliniyor → belirli artikel.
?Das ist ___ Lampe.|eine|ein|einen|die Lampe → eine.
?Meine Tante ist ___ .|Ärztin|einen Ärztin|der Ärztin|Meslek söylerken genellikle artikel kullanılmaz: Sie ist Ärztin. Sıfatla: eine gute Ärztin.
?Ist das ein Hotel? – Nein, das ist ___ Hotel, das ist eine Schule.|kein|nicht|keine|das Hotel → kein.
?Ich trinke morgens ___ .|Kaffee|einen der Kaffee|das Kaffee|Genel olarak içecek: artikelsiz.
=Hier ist ein Brief. ___ Brief ist für dich.|Der/Dieser|der Brief, artık biliniyor.
=In der Küche steht ___ Kühlschrank.|ein/der/kein|der Kühlschrank → ein (Nominativ).
=Wir haben ___ Kinder. (yok)|keine|Çoğul → keine.
?Ich habe ___ Idee!|eine|ein|einen|die Idee → eine Idee.
?Wo ist ___ Bahnhof?|der|die|das|Bilinen şey → belirli artikel; der Bahnhof.
=Das ist ___ Tisch. Der Tisch ist neu. (belirsiz)|ein|der Tisch → ein Tisch.
>Bu bir sandalye. Sandalye eski.|Das ist ein Stuhl. Der Stuhl ist alt.|İlk söz: ein; ikinci kez: der.
#genus|A2|der, die oder das?|Cinsiyeti ele veren ekler|a1-artikel
!die: -ung, -heit, -keit, -schaft, -ion, -tät · das: -chen, -lein, -ment, -um · der: -ling, -ismus, günler, aylar, mevsimler.
?___ Freundschaft|die|der|das|-schaft → die.
?___ Mädchen|das|die|der|-chen → hep das, kız çocuğu olsa da.
?___ Frühling|der|die|das|-ling ve mevsimler → der.
?___ Universität|die|das|der|-tät → die.
?___ Dienstag|der|das|die|Günler → der.
=___ Zeitung liegt auf dem Tisch.|Die/Eine|-ung → die.
=___ Museum ist heute geschlossen.|Das|-um → das.
=___ Gesundheit ist wichtig.|Die|-heit → die (atasözlerinde ve genel söyleyişte artikelsiz de duyulur).
?___ Bäckerei ist neben dem Bahnhof.|Die|Der|Das|-ei ile bitenler dişil: die.
?___ Lehrer ist krank.|Der|Die|Das|Erkek kişi → der.
?___ Wetter ist heute schön.|Das|Der|Die|das Wetter.
=___ Meinung (der/die/das)|die|-ung ile bitenler dişil.
#akk|A1|Akkusativ|-i hâli: yalnız der değişir|a1-akkusativ
!der → den, ein → einen, kein → keinen. die, das ve çoğul aynı kalır. haben, brauchen, sehen, kaufen, es gibt → Akkusativ.
?Ich suche ___ Schlüssel.|den|der|dem|der Schlüssel, suchen + Akkusativ → den.
?Er kauft ___ Jacke.|eine|einen|einer|die Jacke: Akkusativ'de değişmez.
?Gibt es hier ___ Supermarkt?|einen|ein|einem|es gibt + Akkusativ.
?Ich nehme ___ Salat und ___ Wasser.|einen … ein|ein … einen|einen … einen|der Salat → einen, das Wasser → ein.
=Siehst du ___ Hund dort? (der)|den|der → den.
=Wir brauchen ___ Tisch.|einen/den/keinen|der Tisch → einen.
=Hast du ___ Computer? – Nein. (hiç yok mu?)|keinen|der Computer → keinen.
>Babam yeni bir araba alıyor.|Mein Vater kauft ein neues Auto.|das Auto: Akkusativ'de ein neues Auto.
?Ich habe ___ Bruder und eine Schwester.|einen|ein|einem|der Bruder, Akkusativ → einen.
?Kennst du ___ Frau dort?|die|der|den|Dişilde Akkusativ değişmez: die.
=Wir besuchen ___ Onkel. (unser)|unseren|der Onkel, Akkusativ → unseren.
>Bir kahve rica ediyorum.|Ich möchte einen Kaffee.|der Kaffee → einen Kaffee.
#dat|A1|Dativ|-e/-de hâli|a2-dativ
!der/das → dem, die → der, çoğul → den + isme -n. ein → einem, eine → einer.
?Ich fahre mit ___ Zug.|dem|den|der|mit + Dativ; der Zug → dem.
?Das Buch gehört ___ Lehrerin.|der|die|dem|gehören + Dativ; die → der.
?Wir spielen mit ___ .|den Kindern|die Kinder|den Kinder|Çoğul Dativ: den + -n.
?Sie wohnt bei ___ Freundin.|einer|eine|einem|bei + Dativ; eine → einer.
=Ich gebe ___ Kind einen Apfel. (das)|dem|Kime? → Dativ; das → dem.
=Er hilft ___ alten Mann. (ein)|einem|helfen + Dativ; der Mann → einem.
=Nach ___ Arbeit gehe ich schwimmen.|der/meiner|nach + Dativ; die Arbeit → der.
>İşe bisikletle gidiyorum.|Ich fahre mit dem Fahrrad zur Arbeit.|mit + Dativ: dem Fahrrad.
?Ich wohne mit ___ Bruder zusammen.|meinem|meinen|mein|mit + Dativ; der Bruder → meinem.
?Wir danken ___ Lehrerin.|der|die|den|danken + Dativ; die → der.
=Sie spricht mit ___ Kindern. (die, çoğul)|den|Çoğul Dativ: den … -n.
>Kitabı öğretmene veriyorum. (öğretmen: erkek)|Ich gebe dem Lehrer das Buch.|Kime: Dativ (dem Lehrer), ne: Akkusativ (das Buch).
#poss|A1|Possessivartikel|mein, dein, sein, ihr …|
!er/es → sein, sie → ihr, wir → unser, ihr → euer, Sie → Ihr. Ekleri ein/kein gibi alır.
?Das ist Paul und das ist ___ Frau.|seine|ihre|sein|Paul = er → sein-; die Frau → seine.
?Maria sucht ___ Handy.|ihr|sein|ihre|Maria = sie → ihr; das Handy → ihr.
?Wo habt ihr ___ Koffer? (tekil, der)|euren|euer|eure|ihr → euer; Akkusativ der → euren.
?Herr Yılmaz, ist das ___ Auto?|Ihr|ihr|sein|Resmî → Ihr, büyük harfle.
=Ich besuche ___ Bruder. (ich)|meinen|der Bruder, Akkusativ → meinen.
=Wir lieben ___ Stadt. (wir)|unsere|die Stadt → unsere.
=Hast du ___ Pass dabei? (du)|deinen|der Pass, Akkusativ → deinen.
>Kardeşim (erkek) arabasını satıyor.|Mein Bruder verkauft sein Auto.|Bruder = er → sein; das Auto.
?Wie heißt ___ Mutter, Ali?|deine|dein|deinen|die Mutter → deine.
?Lisa und Tom besuchen ___ Großeltern.|ihre|seine|eure|Onlar (çoğul) → ihr; çoğul isim → ihre.
=Kinder, wo sind ___ Jacken? (ihr)|eure|ihr → euer; çoğulda eure (e düşer).
>Arabamız garajda.|Unser Auto ist in der Garage.|das Auto → unser Auto.
#welch|A2|welcher? – dieser|Hangi? Bu!|
!welch- ve dies- belirli artikelin ekini alır: der → welcher/dieser, den → welchen/diesen, dem → welchem/diesem.
?___ Kleid gefällt dir?|Welches|Welcher|Welche|das Kleid → welches.
?Ich nehme ___ Pullover.|diesen|dieser|dieses|der Pullover, Akkusativ → diesen.
?Mit ___ Bus fährst du?|welchem|welchen|welcher|mit + Dativ; der Bus → welchem.
?___ Schuhe sind zu teuer.|Diese|Dieser|Dieses|Çoğul → diese.
=___ Film möchtest du sehen? (hangi)|Welchen|der Film, Akkusativ → welchen.
=In ___ Straße wohnst du? (hangi)|welcher|in + Dativ (wo?); die Straße → welcher.
=___ Frau dort ist meine Chefin. (bu)|Diese|die Frau → diese.
=Was für ___ Wohnung suchst du?|eine|Was für ein-: nasıl bir; die Wohnung → eine.
?___ Zimmer ist frei?|Welches|Welcher|Welche|das Zimmer → welches.
?Ich möchte ___ Tasche da.|diese|dieser|dieses|die Tasche, Akkusativ → diese.
=Von ___ Bahnsteig fährt der Zug? (hangi, der)|welchem|von + Dativ; der → welchem.
>Bu ayakkabıları alıyorum.|Ich nehme diese Schuhe.|Çoğul → diese.
#prondat|A2|mich oder mir?|Zamirlerde Akkusativ ve Dativ|
!Akk.: mich, dich, ihn, sie, es, uns, euch, sie/Sie · Dat.: mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen.
?Ich kenne ___ nicht. (er)|ihn|ihm|er|kennen + Akkusativ → ihn.
?Kannst du ___ helfen? (ich)|mir|mich|ich|helfen + Dativ → mir.
?Das Geschenk ist für ___ . (du)|dich|dir|du|für + Akkusativ → dich.
?Kommst du mit ___ ? (wir)|uns|wir|unser|mit + Dativ → uns.
=Wie geht es ___ , Herr Arslan?|Ihnen|Resmî Dativ → Ihnen, büyük I.
=Ich rufe ___ morgen an. (sie, tekil)|sie|anrufen + Akkusativ → sie.
=Wir danken ___ . (sie, tekil)|ihr|danken + Dativ → ihr.
=Die Pizza schmeckt ___ nicht. (er)|ihm|schmecken + Dativ → ihm.
?Ich sehe ___ jeden Tag. (sie, tekil)|sie|ihr|ihn|sehen + Akkusativ: sie.
?Gefällt ___ das Kleid? (du)|dir|dich|du|gefallen + Dativ: dir.
=Kannst du ___ morgen anrufen? (wir)|uns|anrufen + Akkusativ: uns.
>Onu tanımıyorum. (erkek)|Ich kenne ihn nicht.|kennen + Akkusativ: ihn.
#dativverb|A2|Verben mit Dativ|helfen, danken, gefallen …|a2-dativ
!Hep Dativ ister: helfen, danken, gefallen, gehören, schmecken, passen, antworten, gratulieren, fehlen, zuhören.
?Die Hose passt ___ nicht.|mir|mich|ich|passen + Dativ.
?Wir gratulieren ___ zum Geburtstag.|dir|dich|du|gratulieren + Dativ.
?Antworte bitte ___ Chef!|dem|den|der|antworten + Dativ; der Chef → dem.
?Ich treffe heute ___ Nachbarn. (der, tekil)|den|dem|der|treffen + Akkusativ: bu fiil Dativ istemez.
=Gefällt ___ die neue Wohnung? (ihr)|euch|gefallen + Dativ; ihr → euch.
=Der Film hat ___ Kindern gefallen. (die)|den|Çoğul Dativ → den.
=Das Heft gehört ___ Schülerin. (die)|der|gehören + Dativ → der.
>Komşum bana sık sık yardım ediyor.|Mein Nachbar hilft mir oft.|helfen + Dativ: mir.
?Das Essen schmeckt ___ sehr gut. (wir)|uns|wir|unser|schmecken + Dativ: uns.
?Kannst du ___ Mutter helfen?|deiner|deine|deinen|helfen + Dativ; die → deiner.
=Ich glaube ___ nicht. (du)|dir|glauben (birine inanmak) + Dativ: dir.
>Bu çanta bana ait değil.|Die Tasche gehört mir nicht.|gehören + Dativ: mir.
#datakk|A2|Dativ und Akkusativ zusammen|Kime ne veriyorsun?|a2-dativ
!Kişi Dativ, nesne Akkusativ. Sıra: isimde önce Dativ; Akkusativ zamirse o öne geçer: Ich gebe es dir.
?Ich schenke ___ einen Ring.|meiner Frau|meine Frau|mein Frau|Kime? → Dativ.
?Der Kellner bringt uns ___ .|den Kaffee|dem Kaffee|der Kaffee|Neyi? → Akkusativ.
?Hast du das Buch? – Ja, ich gebe ___ morgen.|es dir|dir es|dich es|Akkusativ zamir önce gelir.
?Zeigen Sie ___ bitte den Weg!|mir|mich|ich|zeigen: kime → Dativ.
=Er kauft ___ Sohn ein Fahrrad. (sein)|seinem|Kime? Dativ → seinem.
=Sie schickt ihrer Mutter ___ Brief. (ein)|einen|Neyi? Akkusativ → einen.
>Çocuklara bir hikâye okuyorum.|Ich lese den Kindern eine Geschichte vor.|Dativ (den Kindern), Akkusativ, sonda ön ek.
>Onu sana yarın göstereceğim. (das Foto → es)|Ich zeige es dir morgen.|İki zamirde önce Akkusativ.
?Ich erkläre ___ die Aufgabe.|dir|dich|du|Kime: Dativ (dir), ne: Akkusativ.
?Gibst du mir den Stift? – Ja, ich gebe ___ dir.|ihn|ihm|es|der Stift → ihn; zamirlerde Akkusativ önce gelir.
=Wir schenken ___ Kindern ein Spiel. (unser, çoğul)|unseren|Çoğul Dativ: unseren Kindern.
>Bana tuzu verir misin?|Gibst du mir das Salz?|Dativ zamiri (mir) Akkusativ isimden (das Salz) önce.
#genitiv|B1|Genitiv|Kimin? -in hâli|b1-genitiv
!der/das → des + isme -(e)s, die/çoğul → der. Özel isimde yalnız -s: Annas Auto.
?Das ist das Büro ___ .|des Chefs|der Chef|dem Chefs|der Chef → des Chefs.
?Am Ende ___ Straße ist eine Bäckerei.|der|die|des|die Straße → der.
?Wo ist ___ Fahrrad?|Peters|des Peter|Peter sein|Özel isim + s, kesme işareti yok.
?Die Eltern ___ Kinder warten draußen.|der|den|des|Çoğul Genitiv → der.
=Die Farbe ___ Autos gefällt mir. (das)|des|das → des … -s.
=Der Name mein___ Schule ist lang. (ek)|er|die Schule → meiner.
=Das ist die Telefonnummer mein___ Arztes. (ek)|es|der Arzt → meines Arztes.
>Komşumun köpeği çok havlıyor.|Der Hund meines Nachbarn bellt viel.|der Nachbar zayıf isimdir: meines Nachbarn.
?Das ist das Auto ___ Nachbarin.|meiner|meine|meinen|Genitiv dişil: meiner.
?Der Anfang ___ Films war spannend.|des|der|dem|der Film → des Films.
=Das Zimmer ___ Kinder ist groß. (die, çoğul)|der|Çoğul Genitiv: der.
>Babamın arabası yeni.|Das Auto meines Vaters ist neu.|Genitiv eril: meines Vaters (-s).
#ndekl|B1|n-Deklination|den Herrn, dem Kollegen|
!Bazı eril isimler Nominativ dışında -(e)n alır: Herr, Kollege, Junge, Nachbar, Kunde, Student, Polizist, Mensch, Name.
?Kennst du ___ dort?|den Jungen|den Junge|der Junge|Akkusativ → den Jungen.
?Ich habe mit einem ___ gesprochen.|Polizisten|Polizist|Polizistes|Dativ → Polizisten.
?Guten Tag, ich möchte zu ___ Weber.|Herrn|Herr|Herren|zu + Dativ → Herrn (tekil -n).
?Der ___ ist sehr nett. (Nominativ)|Kollege|Kollegen|Kolleges|Nominativ tekilde ek yok.
=Wir helfen dem ___ . (der Kunde)|Kunden|Dativ → Kunden.
=Siehst du den ___ da? (der Student)|Studenten|Akkusativ → Studenten.
=An welchen ___ schreibst du? (der Mensch)|Menschen|Akkusativ → Menschen.
=Ich frage meinen ___ . (der Kollege)|Kollegen|Akkusativ → Kollegen.
?Ich spreche mit dem ___ .|Nachbarn|Nachbar|Nachbars|der Nachbar → Dativ'de -n.
?Wir haben einen ___ gesehen.|Bären|Bär|Bärs|der Bär → Akkusativ'de -en.
=Das Auto des ___ ist rot. (der Kollege)|Kollegen|n-Deklination: Genitiv'de de -n.
>Müşteriye yardım ediyorum.|Ich helfe dem Kunden.|der Kunde → dem Kunden.
#nominal|B2|Nominalisierung|Fiilden isme: Nominalstil|
!Resmî dilde fiiller isimleşir: entscheiden → die Entscheidung, ankommen → die Ankunft, beginnen → der Beginn. Yan cümle → edat + isim: nachdem er angekommen war → nach seiner Ankunft.
?entscheiden → die ___|Entscheidung|Entscheid|Entschiedenheit|-ung ile isim.
?ankommen → die ___|Ankunft|Ankommung|Ankommen|Düzensiz: die Ankunft.
?Nachdem er angekommen war → ___ seiner Ankunft|Nach|Bei|Vor|nachdem → nach + Dativ.
?Während wir gegessen haben → ___ des Essens|Während|Bei dem|Nach|während + Genitiv.
?Weil es regnete → ___ des Regens|Wegen|Trotz|Während|weil → wegen + Genitiv.
=beginnen → der ___|Beginn|Düzensiz isim: der Beginn.
=Bevor du abfährst → vor deiner ___|Abfahrt|abfahren → die Abfahrt.
=lösen → die ___|Lösung|-ung ile isim.
>Toplantıdan sonra eve gittik. (nach)|Nach der Besprechung sind wir nach Hause gegangen.|nach + Dativ: Nominalstil.
>Kötü hava yüzünden uçuş iptal edildi.|Wegen des schlechten Wetters wurde der Flug gestrichen.|wegen + Genitiv.
#genattr|B2|Genitivattribut|des Projekts, eines Freundes|
!İsim + Genitiv: die Leitung des Projekts. Eril/nötr tekil: des/eines + -(e)s. Dişil ve çoğul: der. Özel isim: Peters Auto, ya da das Auto von Peter.
?Die Ergebnisse ___ Studie sind interessant.|der|des|die|die Studie → Genitiv: der.
?Die Leitung ___ Projekts hat Frau Kim.|des|der|dem|das Projekt → des Projekts.
?Das ist die Meinung ___ Experten. (çoğul)|der|des|den|Çoğul Genitiv: der.
?Am Ende ___ Jahres gibt es eine Feier.|des|der|dem|das Jahr → des Jahres.
?Das ist das Haus ___ Freundes.|eines|einer|einem|der Freund → eines Freundes.
=Die Zahl ___ Arbeitslosen ist gestiegen. (çoğul)|der|Çoğul Genitiv: der.
=Die Qualität des ___ ist gut. (das Produkt)|Produkts/Produktes|Eril/nötr Genitiv: -(e)s.
=Der Erfolg ___ Firma freut alle. (unsere)|unserer|Dişil Genitiv: unserer.
>Şirketin müdürü yeni.|Der Leiter der Firma ist neu.|die Firma → der Firma.
>Filmin sonu üzücüydü.|Das Ende des Films war traurig.|der Film → des Films.
#ndekl2|B2|n-Deklination ileri|der Name, der Gedanke, der Buchstabe|
!Bazı eril isimler Genitiv'de -ns alır: der Name → des Namens, der Gedanke → des Gedankens, der Glaube, der Wille. Herz (nötr): des Herzens, dem Herzen.
?Wie schreibt man den ___ ?|Namen|Name|Namens|Akkusativ: den Namen.
?Die Bedeutung des ___ ist unklar.|Namens|Namen|Name|Genitiv: des Namens.
?Ich danke dir von ganzem ___ .|Herzen|Herz|Herzens|Dativ: dem Herzen.
?Mir kam ein guter ___ .|Gedanke|Gedanken|Gedankens|Nominativ: der Gedanke.
?Er hat einen ___ falsch geschrieben.|Buchstaben|Buchstabe|Buchstabes|Akkusativ: den Buchstaben.
=Der Präsident sprach mit dem ___ . (der Journalist)|Journalisten|-ist ile biten erkek isimler: -en.
=Ich verstehe den Sinn des ___ nicht. (der Gedanke)|Gedankens|Genitiv: -ns.
=Das ist der Wunsch des ___ . (der Patient)|Patienten|der Patient → des Patienten.
>Adını unuttum.|Ich habe den Namen vergessen.|Akkusativ: den Namen.
>Doktor hastaya ilaç verdi.|Der Arzt gab dem Patienten ein Medikament.|der Patient → dem Patienten.
#artwort|B2|Artikelwörter|sämtliche, irgendein, manch, jeder|
!jeder/jede/jedes (tekil), alle (çoğul), manche (bazı), sämtliche (tüm), irgendein (herhangi bir), kein. Sıfat sonları der-artikel gibi: alle neuen Bücher.
?___ Kind bekommt ein Geschenk.|Jedes|Alle|Manche|Tekil nötr: jedes.
?Ich habe ___ Unterlagen dabei. (tüm)|sämtliche|jede|irgendeine|Çoğul, resmî: sämtliche.
?Gib mir ___ Stift, egal welchen.|irgendeinen|jeden|manchen|Herhangi biri: irgendeinen.
?___ Leute mögen keinen Winter.|Manche|Jede|Irgendein|Bazı insanlar: manche.
?Alle ___ Mitarbeiter sind eingeladen.|neuen|neue|neuer|alle + sıfat: -en.
=Hast du ___ Idee? (herhangi bir)|irgendeine|die Idee → irgendeine (bitişik yazılır).
=Ich gehe ___ Tag joggen. (her)|jeden|der Tag, Akkusativ: jeden.
=Ich mag jedes ___ Lied von ihr. (neu)|neue|jedes + sıfat: der-artikel gibi, -e.
>Her öğrenci bir kitap aldı.|Jeder Schüler hat ein Buch bekommen.|jeder + tekil.
>Bazı insanlar erken kalkar.|Manche Menschen stehen früh auf.|manche + çoğul.
@Geçmiş zaman
#war|A1|war und hatte|idim ve vardı|a2-perfekt
!sein: war, warst, war, waren, wart, waren · haben: hatte, hattest, hatte, hatten, hattet, hatten.
?Gestern ___ ich krank.|war|hatte|bin|Durum → sein; geçmiş → war.
?Wir ___ im Urlaub schönes Wetter.|hatten|waren|haben|Wetter haben → hatten.
?Wo ___ du am Sonntag?|warst|war|hattest|du → warst.
?Früher ___ meine Eltern ein Haus am Meer.|hatten|hatte|waren|Çoğul + sahip olmak → hatten.
=___ ihr schon mal in Wien?|Wart|ihr → wart.
=Ich ___ keine Zeit, tut mir leid. (geçmiş)|hatte|ich → hatte.
=Der Film ___ langweilig. (geçmiş)|war|er → war.
>Dün neredeydiniz? (resmî)|Wo waren Sie gestern?|Sie → waren.
?Wie ___ das Konzert gestern?|war|hatte|waren|das Konzert → war.
?Wir ___ gestern einen Termin beim Arzt.|hatten|waren|hattet|Randevu: haben → wir hatten.
=___ du gestern zu Hause? (sein)|Warst|du → warst.
>Geçen hafta hastaydım.|Letzte Woche war ich krank.|Zaman başta, fiil (war) 2. sırada.
#perfh|A2|Perfekt mit haben|Yaptım, aldım, okudum|a2-perfekt
!haben (2. sıra) … Partizip II (sonda). Düzenli fiil: ge- + kök + -t.
?Ich ___ gestern lange gearbeitet.|habe|bin|hat|arbeiten → haben.
?Was ___ du zum Frühstück gegessen?|hast|bist|habt|du hast; essen → haben.
?Wir haben einen Film ___ .|gesehen|geseht|sehen|sehen → gesehen.
?Welcher Satz ist richtig?|Er hat heute Brot gekauft.|Er hat gekauft heute Brot.|Er heute hat Brot gekauft.|haben 2., Partizip en sonda.
=Sie hat den ganzen Tag ___ . (lernen)|gelernt|Düzenli: ge-lern-t.
=___ ihr das Geschirr gespült?|Habt|ihr → habt.
>Dün futbol oynadık.|Gestern haben wir Fußball gespielt. / Wir haben gestern Fußball gespielt.|haben 2. sırada, Partizip sonda.
>Mektubu yazdın mı?|Hast du den Brief geschrieben?|Soruda haben başta.
?Wir ___ gestern lange telefoniert.|haben|sind|hat|telefonieren → haben.
?Er hat mir eine Karte ___ .|geschrieben|geschreibt|schrieb|schreiben → geschrieben.
=Was hast du am Wochenende ___ ? (machen)|gemacht|machen → gemacht.
>Ne zaman Almanca öğrendin?|Wann hast du Deutsch gelernt?|haben 2. sırada, Partizip sonda.
#perfs|A2|Perfekt mit sein|Gittim, geldim, kaldım|a2-perfekt
!Yer değişimi (gehen, fahren, kommen) ve durum değişimi (aufwachen, sterben) → sein. Ayrıca bleiben, sein, passieren.
?Ich ___ zu Fuß gegangen.|bin|habe|ist|Yer değişimi → sein.
?Was ___ passiert?|ist|hat|sind|passieren → sein.
?Das Kind ___ sofort eingeschlafen.|ist|hat|sind|Durum değişimi → sein.
?Ich ___ sehr gut geschlafen.|habe|bin|hat|schlafen bir süre anlatır, değişim değil → haben.
?Wir ___ zwei Wochen in Rom geblieben.|sind|haben|ist|bleiben hep sein ile.
=Der Zug ist pünktlich ___ . (abfahren)|abgefahren|ab-ge-fahren.
=___ du heute mit dem Bus gekommen?|Bist|kommen → sein; du → bist.
>Geçen yıl İspanya'ya uçtuk.|Letztes Jahr sind wir nach Spanien geflogen.|fliegen → sein, geflogen.
?Wann ___ ihr nach Hause gekommen?|seid|habt|sind|Hareket → sein; ihr → seid.
?Wir ___ heute sehr früh aufgestanden.|sind|haben|seid|aufstehen → sein; wir → sind.
=Mein Opa ist letztes Jahr achtzig Jahre alt ___ . (werden)|geworden|werden → ist geworden.
>Dün sinemaya gittik.|Gestern sind wir ins Kino gegangen.|gehen → sein + gegangen.
#part|A2|Partizip II|gemacht, gekommen, besucht|a2-perfekt
!Düzenli ge-…-t, düzensiz ge-…-en. Ayrılabilen: ein-ge-kauft. be-, ver-, er-, ent-, zer- ve -ieren'de ge- yok.
?besuchen → Ich habe ihn ___ .|besucht|gebesucht|begesucht|be- ayrılmaz: ge- yok.
?telefonieren → Sie hat lange ___ .|telefoniert|getelefoniert|telefonieren|-ieren → ge- yok.
?einkaufen → Wir haben ___ .|eingekauft|geeinkauft|einkauft|ge ortaya girer.
?trinken → Er hat Tee ___ .|getrunken|getrinkt|getranken|Düzensiz: trinken – trank – getrunken.
=aufstehen → Ich bin früh ___ .|aufgestanden|auf-ge-standen.
=bringen → Was hast du ___ ?|gebracht|Karışık fiil: gebracht.
=verstehen → Das habe ich nicht ___ .|verstanden|ver- ayrılmaz: ge- yok.
=nehmen → Er hat das Geld ___ .|genommen|nehmen – nahm – genommen.
?fahren → Wir sind nach Berlin ___ .|gefahren|gefahrt|gefährt|fahren → gefahren.
?reparieren → Er hat das Auto ___ .|repariert|gerepariert|reparierte|-ieren fiillerinde ge- yok: repariert.
=vergessen → Ich habe den Termin ___ .|vergessen|ver- ön eki ayrılmaz, ge- almaz: vergessen.
=denken → Ich habe an dich ___ .|gedacht|denken düzensiz: gedacht.
#modprt|A2|konnte, musste, wollte|Modal fiillerin geçmişi|
!Umlaut düşer, -te eki gelir: können → konnte, müssen → musste, dürfen → durfte, sollen → sollte, wollen → wollte.
?Als Kind ___ ich nicht schwimmen.|konnte|könnte|kannte|können geçmişi: konnte, umlautsuz.
?Gestern ___ wir bis acht arbeiten.|mussten|müssten|müssen|müssen geçmişi: mussten.
?Er ___ Arzt werden, aber er ist jetzt Koch.|wollte|will|wollten|er → wollte.
?Wir ___ früher keinen Kaugummi kauen. Das war verboten.|durften|mussten|dürften|Yasak, geçmiş → durften.
=Ich ___ gestern nicht kommen. (können)|konnte|können → konnte.
=Warum ___ du so früh aufstehen? (müssen)|musstest|du → musstest.
=Ihr ___ doch aufräumen! (sollen)|solltet|ihr → solltet.
>Dün çalışmak zorunda değildim.|Ich musste gestern nicht arbeiten. / Gestern musste ich nicht arbeiten.|nicht müssen = gerekmemek.
?Früher ___ ich keine Brille tragen.|musste|muss|müsste|Geçmiş zorunluluk → musste.
?___ du als Kind gut singen?|Konntest|Kannst|Konnte|du → konntest.
=Sie ___ eigentlich Ärztin werden. (wollen, geçmiş)|wollte|sie → wollte (umlaut yok).
>Dün gelemedim.|Gestern konnte ich nicht kommen.|können → konnte.
#praet|B1|Präteritum|ging, kam, machte: yazı dilinin geçmişi|b1-praeteritum
!Düzenli: kök + -te. Düzensiz: ünlü değişir, ich ve er ek almaz (ich ging, er ging). Haber, öykü ve özgeçmişte kullanılır.
?Er ___ die Tür und ging hinaus.|öffnete|öffnet|geöffnet|Düzenli: öffnen → öffnete.
?Sie ___ langsam nach Hause.|ging|gingte|gehte|gehen → ging.
?Die Gäste ___ erst um zehn.|kamen|kam|kamten|Çoğul → kamen.
?Ich ___ ihn sofort.|erkannte|erkennte|erkannt|kennen → kannte, erkennen → erkannte.
=Der Mann ___ einen Brief. (schreiben)|schrieb|schreiben – schrieb – geschrieben.
=Wir ___ lange auf den Bus. (warten)|warteten|Kök -t: wart-e-te-n.
=Es ___ einmal eine alte Frau. (geben: es …)|gab|es gibt → es gab.
=Sie ___ ihren Schlüssel nicht. (finden)|fand|finden – fand – gefunden.
?Der Hund ___ die ganze Nacht.|bellte|bellt|gebellt|Düzenli fiil Präteritum: -te.
?Sie ___ ein rotes Kleid.|trug|tragte|trägt|tragen → trug.
=Plötzlich ___ das Telefon. (klingeln)|klingelte|Düzenli: klingel-te.
>Çocuklar bahçede oynadılar.|Die Kinder spielten im Garten.|spielen → spielten.
#plusq|B1|Plusquamperfekt|Ondan da önce: -mişti|
!hatte/war + Partizip II. Geçmişteki iki olaydan önce olanı anlatır.
?Als ich ankam, ___ der Zug schon abgefahren.|war|ist|hatte|abfahren → sein; daha önce → war.
?Er war müde, weil er schlecht geschlafen ___ .|hatte|hat|war|schlafen → haben; daha önce → hatte.
?Nachdem wir gegessen ___ , gingen wir spazieren.|hatten|haben|waren|Önce yemek: hatten gegessen.
?Sie hatte das Buch schon ___ .|gelesen|las|lesen|hatte + Partizip II.
=Ich ___ meine Brille vergessen und konnte nichts lesen.|hatte|vergessen → haben; geçmiş → hatte.
=Vor dem Flug nach Peru ___ wir noch nie so weit gereist.|waren|reisen → sein; wir → waren.
=Das Essen war kalt, denn er ___ zu spät gekommen.|war|kommen → sein.
>Ben aradığımda o çoktan gitmişti. (o: er)|Als ich anrief, war er schon gegangen.|Önceki olay: war gegangen.
?Wir ___ den Film schon gesehen.|hatten|waren|haben|sehen → haben; Plusquamperfekt: hatten.
?Sie war traurig, weil ihr Hund gestorben ___ .|war|hatte|ist|sterben → sein; Plusquamperfekt: war.
=Nachdem er die Prüfung bestanden ___ , feierte er. (haben)|hatte|Önce olan eylem: hatte + Partizip.
>Geldiğimizde film başlamıştı.|Als wir kamen, hatte der Film schon begonnen.|Önceki eylem: hatte … begonnen.
@Edatlar
#temp|A2|Temporale Präpositionen|im, am, um, von … bis|
!um + saat · am + gün, tarih, gün bölümü · im + ay, mevsim · in der Nacht · vor = önce · nach = sonra · seit = -den beri.
?Der Kurs beginnt ___ neun Uhr.|um|am|im|Saat → um.
?Mein Geburtstag ist ___ Mai.|im|am|um|Ay → im.
?Wir treffen uns ___ Samstag.|am|im|um|Gün → am.
?___ der Nacht ist es hier sehr ruhig.|In|An|Am|İstisna: in der Nacht.
?Ich lerne ___ zwei Jahren Deutsch. (hâlâ)|seit|vor|für|Başladı ve sürüyor → seit.
=Das Geschäft hat ___ Montag bis Freitag geöffnet.|von|von … bis.
=___ einem Jahr war ich noch in Izmir. (önce)|Vor|Önce → vor + Dativ.
=___ Winter fahren wir Ski.|Im|Mevsim → im.
?Ich habe ___ Wochenende frei.|am|im|um|Wochenende → am.
?Die Party beginnt ___ acht.|um|am|im|Saat → um.
=___ Sommer ist es hier sehr heiß. (in + dem)|Im|Mevsim → im.
>Pazartesi günü doktora gidiyorum.|Am Montag gehe ich zum Arzt.|Gün → am.
#pdat|A2|Präpositionen mit Dativ|aus, bei, mit, nach, seit, von, zu|a2-dativ
!Bu yedi edat hep Dativ ister: aus, bei, mit, nach, seit, von, zu. zu + der → zur, zu + dem → zum, bei + dem → beim, von + dem → vom.
?Sie kommt ___ der Schweiz.|aus|von|nach|Ülke, köken → aus.
?Ich wohne noch ___ meinen Eltern. (anne babamın evinde)|bei|an|zu|Birinin yanında, evinde → bei.
?Er fährt ___ dem Auto zur Arbeit.|mit|bei|von|Araç → mit.
?Das Geschenk ist ___ meiner Tante.|von|aus|bei|Kimden → von.
=Ich gehe ___ Arzt. (zu + dem)|zum|zu + dem = zum.
=Seit ein___ Woche habe ich Husten. (ek)|er|seit + Dativ; eine → einer.
=Nach d___ Essen schlafe ich. (das; ek)|em|nach + Dativ; das → dem.
>Kız arkadaşımla sinemaya gidiyorum.|Ich gehe mit meiner Freundin ins Kino. / Ich gehe ins Kino mit meiner Freundin.|mit + Dativ: meiner Freundin.
?Das Fahrrad ist ___ meinem Opa.|von|aus|mit|Kimden: von.
?Ich wohne seit drei Jahren ___ Hamburg.|in|bei|zu|Şehirde oturmak: in.
=Ich gehe heute ___ meiner Freundin. (yanına, -e)|zu|Birinin yanına gitmek: zu.
>Arkadaşımın yanında oturuyorum (konaklıyorum).|Ich wohne bei meinem Freund.|Birinin evinde: bei.
#pakk|A2|Präpositionen mit Akkusativ|für, um, durch, ohne, gegen|a1-akkusativ
!Hep Akkusativ: durch (içinden), für (için), gegen (karşı), ohne (-sız), um (etrafında).
?Wir laufen ___ den Park.|durch|ohne|gegen|İçinden geçmek → durch.
?Ich trinke Tee immer ___ Zucker.|ohne|gegen|um|-sız → ohne.
?Haben Sie etwas ___ Kopfschmerzen?|gegen|für|um|Ağrıya karşı → gegen.
?Alle sitzen ___ den Tisch.|um|durch|ohne|Etrafında → um.
=Das ist für mein___ Vater. (ek)|en|für + Akkusativ; der → meinen.
=Ohne d___ Schlüssel kommen wir nicht rein. (der; ek)|en|ohne + Akkusativ → den.
=Das Auto fuhr gegen ein___ Baum. (ek)|en|gegen + Akkusativ; der Baum → einen.
>Bu çiçekler senin için.|Diese Blumen sind für dich.|für + Akkusativ: dich.
?Ich bin ___ den Plan. Er ist nicht gut.|gegen|für|um|Bir şeye karşı olmak: gegen + Akkusativ.
?Das Geschenk ist ___ dich.|für|ohne|gegen|Birine: für + Akkusativ.
=Wir gehen ___ den Wald. (içinden)|durch|durch + Akkusativ.
>Şekersiz kahve içiyorum.|Ich trinke Kaffee ohne Zucker.|ohne + Akkusativ.
#wechsel|A2|Wechselpräpositionen|Wo? Dativ – Wohin? Akkusativ|a2-wechsel
!an, auf, hinter, in, neben, über, unter, vor, zwischen. Yer (wo) → Dativ, hareket ve yön (wohin) → Akkusativ.
?Das Bild hängt ___ Wand.|an der|an die|an den|Wo? → Dativ; die Wand → der.
?Ich hänge das Bild ___ Wand.|an die|an der|an dem|Wohin? → Akkusativ.
?Die Katze schläft ___ Sofa.|auf dem|auf das|auf den|Wo? → Dativ; das → dem.
?Leg das Buch bitte ___ Tisch!|auf den|auf dem|auf der|Wohin? → Akkusativ; der → den.
=Wir gehen heute ___ Kino. (in + das)|ins|Wohin? in das = ins.
=Die Kinder spielen ___ Garten. (in + dem)|im|Wo? in dem = im.
=Das Auto steht vor d___ Haus. (ek)|em|Wo? → Dativ; das → dem.
>Lamba masanın üstünde asılı.|Die Lampe hängt über dem Tisch.|Değmeden üstünde → über; wo → Dativ.
?Ich setze mich ___ Stuhl.|auf den|auf dem|auf der|Nereye (hareket) → Akkusativ.
?Der Schlüssel liegt ___ Tasche.|in der|in die|im|Nerede (durum) → Dativ.
=Stell die Milch bitte ___ Kühlschrank! (in + den)|in den|Nereye → Akkusativ: in den.
>Kedi masanın altında uyuyor.|Die Katze schläft unter dem Tisch.|Nerede → Dativ.
#ort|A2|Lokale Präpositionen|beim Arzt, zum Arzt, nach Hause|
!Kişi: bei (yanında), zu (yanına), von (yanından). Şehir, ülke: in, nach, aus. zu Hause evde, nach Hause eve. Artikelli ülke: in die Türkei.
?Ich war gestern ___ Friseur.|beim|zum|im|Kişinin yanında (wo) → beim.
?Wir fliegen ___ Türkei.|in die|nach|zu der|Artikelli ülke → in die.
?Im Juli fahre ich ___ Österreich.|nach|in|zu|Artikelsiz ülkeye → nach.
?Um sechs gehe ich ___ Hause.|nach|zu|in|Eve → nach Hause.
?Heute bleibe ich ___ Hause.|zu|nach|in|Evde → zu Hause.
=Musst du ___ Zahnarzt? (zu + dem)|zum|Kişiye gitmek → zu.
=Wir machen Urlaub ___ Meer. (an + dem)|am|Deniz kenarında → am Meer.
=Er kommt gerade ___ Arzt. (von + dem)|vom|Kişinin yanından → vom.
?Ich gehe jetzt ___ Bäcker.|zum|ins|in den|Dükkân/kişi: zu → zum Bäcker.
?Wir fahren am Wochenende ___ Berge.|in die|zu den|nach|Dağlara: in die Berge.
=Mein Bruder wohnt ___ der Schweiz.|in|Artikelli ülke: in der Schweiz.
>Yarın Münih'e gidiyorum.|Morgen fahre ich nach München.|Şehir → nach.
#richt|A2|hin, her, oben, nach oben|Yer ve yön zarfları|
!Yer: hier, dort, oben, unten, drinnen, draußen. Yön: hierher, dorthin, nach oben, rein, raus. her = konuşana doğru, hin = ondan uzağa.
?Das Schlafzimmer ist ___ .|oben|nach oben|hinauf|Yer (wo) → oben.
?Bring die Kiste bitte ___ !|nach unten|unten|von unten|Yön (wohin) → nach unten.
?Komm bitte ___ !|hierher|hier|dorthin|Bana doğru → hierher.
?Die Kinder spielen ___ im Garten.|draußen|raus|nach draußen|Yer → draußen.
?Es regnet. Komm schnell ___ !|rein|drinnen|raus|İçeri gir → rein (herein).
=In Köln ist ein Konzert. Fährst du auch ___ ? (oraya)|hin/dorthin/dahin|Oraya → hin, dorthin.
=Wo gehst du ___ ? (nereye)|hin|wo … hin = wohin.
=Wo kommst du ___ ? (nereden)|her|wo … her = woher.
?Wohin gehst du? – Ich gehe nach ___ .|oben|oben hin|her|Yukarı çıkmak: nach oben.
?Komm doch zu uns ___ !|herüber|hinüber|drüben|Konuşana doğru: her-.
=Der Ball ist über den Zaun geflogen. Kannst du ___ gehen und ihn holen? (oraya, karşıya)|hinüber/rüber|Konuşandan uzağa: hin-.
>Aşağı gel lütfen!|Komm bitte runter!|Konuşana doğru aşağı: runter (herunter).
#posverb|B1|liegen oder legen?|Durum ve hareket fiilleri|a2-wechsel
!Hareket, düzenli + Akkusativ: legen, stellen, setzen, hängen (hängte). Durum, düzensiz + Dativ: liegen, stehen, sitzen, hängen (hing).
?Das Handy ___ auf dem Bett.|liegt|legt|stellt|Durum (wo) → liegen.
?Ich ___ die Vase auf den Tisch.|stelle|stehe|liege|Dik koymak → stellen.
?Er hat sich auf das Sofa ___ .|gesetzt|gesessen|gesitzt|Oturmak eylemi → sich setzen.
?Die Flaschen haben im Keller ___ .|gestanden|gestellt|gesteht|Durum → stehen, gestanden.
=Wohin hast du meine Brille ___ ? (legen)|gelegt|Düzenli: gelegt.
=Der Mantel ___ im Schrank. (hängen)|hängt|Durum, şimdiki zaman.
=Wir haben lange am Fenster ___ . (sitzen)|gesessen|sitzen – saß – gesessen.
>Kitabı rafa koy!|Stell das Buch ins Regal!|Dik koymak: stellen, wohin → ins.
?Das Bild ___ schief an der Wand.|hängt|hängt sich|hängen|Durum: hängen (hängt).
?Ich ___ mich ins Bett.|lege|liege|lag|Hareket: sich legen.
=Wo hast du dein Auto ___ ? (stellen)|gestellt|stellen → gestellt.
>Kitap masanın üstünde duruyor (yatıyor).|Das Buch liegt auf dem Tisch.|Durum, yatay: liegen.
#pgen|B1|Präpositionen mit Genitiv|wegen, trotz, während|b1-genitiv
!wegen yüzünden · trotz -e rağmen · während sırasında · innerhalb içinde · außerhalb dışında: hepsi Genitiv.
?___ des Regens gehen wir spazieren.|Trotz|Wegen|Während|Beklenenin tersi → trotz.
?___ des Schnees ist die Straße gesperrt.|Wegen|Trotz|Innerhalb|Neden → wegen.
?___ der Arbeitszeit darf man nicht privat telefonieren.|Während|Trotz|Wegen|Süresince → während.
?Wegen ___ Krankheit bleibt die Praxis zu.|einer|eine|eines|Genitiv; die Krankheit → einer.
=Während d___ Films habe ich geschlafen. (ek)|es|der Film → des Films.
=___ der Öffnungszeiten ist niemand da. (dışında)|Außerhalb|Dışında → außerhalb.
=Bitte zahlen Sie ___ einer Woche! (içinde)|innerhalb/binnen|Bir süre içinde → innerhalb.
>Kötü havaya rağmen dışarı çıktık.|Trotz des schlechten Wetters sind wir rausgegangen.|trotz + Genitiv; fiil 2. sırada.
?___ des Unfalls kam er zu spät.|Wegen|Trotz|Während|Neden: wegen.
?___ der Ferien ist die Schule geschlossen. (tatil boyunca)|Während|Seit|Trotz|Süre: während + Genitiv.
=___ der Kälte spielten die Kinder draußen. (rağmen)|Trotz|trotz + Genitiv.
>Tatil sırasında çok okudum.|Während der Ferien habe ich viel gelesen.|während + Genitiv.
#zeit2|B1|Zeitangaben: vor, in, seit, bei|zaman edatları, ileri|
!in + Dativ: gelecekte (in zwei Tagen) · vor: geçmişte önce · seit: hâlâ sürüyor · ab: -den itibaren · bei(m): yaparken · für: planlanan süre.
?Keine Sorge, ich bin ___ zehn Minuten da.|in|vor|nach|Şimdiden sonra → in.
?___ Kochen höre ich immer Radio.|Beim|Am|Im|Yaparken → beim + isimleşmiş fiil.
?___ nächster Woche arbeite ich wieder.|Ab|Seit|Vor|Gelecek başlangıç → ab.
?Wir haben uns ___ drei Jahren kennengelernt.|vor|seit|in|Geçmişte tek olay → vor.
?Er geht ___ ein Jahr ins Ausland.|für|seit|vor|Planlanan süre → für + Akkusativ.
=___ meiner Kindheit spiele ich Klavier. (o zamandan beri)|Seit|Hâlâ sürüyor → seit.
=Der Vertrag gilt ___ zum 31. Dezember.|bis|bis zum + tarih.
=___ dem Mittagessen ruhe ich mich aus. (sonra)|Nach|Sonra → nach + Dativ.
?___ einer Stunde warte ich hier.|Seit|Vor|In|Geçmişte başlayıp süren: seit.
?Der Zug kommt ___ fünf Minuten.|in|vor|seit|Gelecekte: in.
=___ einer Woche war ich in Paris. (önce)|Vor|Geçmişte, önce: vor.
>Üç aydır burada çalışıyorum.|Ich arbeite seit drei Monaten hier.|seit + Dativ (Monaten).
#pgen2|B2|Präpositionen mit Genitiv ileri|angesichts, aufgrund, hinsichtlich|
!Resmî dilde Genitiv edatları: aufgrund (… nedeniyle), angesichts (… karşısında), hinsichtlich/bezüglich (… ile ilgili), infolge (… sonucunda), mithilfe (… yardımıyla), anlässlich (… vesilesiyle), innerhalb/außerhalb.
?___ des schlechten Wetters fiel das Konzert aus.|Aufgrund|Trotz|Mithilfe|Neden: aufgrund.
?___ der hohen Preise kaufen viele weniger.|Angesichts|Anlässlich|Mithilfe|Bir durum karşısında: angesichts.
?Haben Sie Fragen ___ des Vertrags?|bezüglich|infolge|anlässlich|İlgili olarak: bezüglich.
?___ seines Geburtstags gab es eine Feier.|Anlässlich|Aufgrund|Infolge|Vesilesiyle: anlässlich.
?___ eines Unfalls ist die Autobahn gesperrt.|Infolge|Anlässlich|Bezüglich|Sonucunda: infolge.
=Er löste das Problem ___ eines Freundes. (yardımıyla)|mithilfe|mithilfe + Genitiv.
=___ der Stadt gibt es viele Felder. (dışında)|Außerhalb|außerhalb + Genitiv.
=Hinsichtlich ___ Termins melden wir uns noch. (der Termin)|des|Genitiv eril: des Termins.
>Yüksek talep nedeniyle bilet kalmadı.|Aufgrund der hohen Nachfrage gibt es keine Karten mehr.|aufgrund + Genitiv.
>Şirketin yıldönümü vesilesiyle bir parti var.|Anlässlich des Jubiläums der Firma gibt es eine Party.|anlässlich + Genitiv.
#pnominal|B2|Präpositionen im Nominalstil|bei Regen ↔ wenn es regnet|
!Yan cümle ↔ edat + isim: wenn → bei, weil → wegen/aufgrund, obwohl → trotz, nachdem → nach, bevor → vor, während → während, damit/um … zu → zu/für.
?Wenn es regnet, bleiben wir drinnen. → ___ Regen bleiben wir drinnen.|Bei|Wegen|Trotz|wenn → bei.
?Obwohl er krank war, ging er arbeiten. → ___ seiner Krankheit ging er arbeiten.|Trotz|Wegen|Bei|obwohl → trotz.
?Bevor wir abfliegen, kaufen wir ein. → ___ dem Abflug kaufen wir ein.|Vor|Nach|Bei|bevor → vor.
?Um Deutsch zu lernen, besucht sie einen Kurs. → ___ Lernen der Sprache besucht sie einen Kurs.|Zum|Beim|Vom|um … zu → zum + isim.
?Weil er sich verspätet hatte, verpasste er den Zug. → ___ seiner Verspätung …|Wegen|Trotz|Bei|weil → wegen.
=Nachdem sie angekommen war, rief sie an. → ___ ihrer Ankunft rief sie an.|Nach|nachdem → nach.
=Wenn du Fragen hast, ruf an. → ___ Fragen ruf an.|Bei|wenn → bei.
=Während er arbeitet, hört er Musik. → ___ der Arbeit hört er Musik.|Bei/Während|bei/während der Arbeit.
>Kar yağınca yollar kaygan olur. (bei)|Bei Schnee sind die Straßen glatt.|wenn es schneit → bei Schnee.
>Hastalığına rağmen geldi. (o: er)|Trotz seiner Krankheit ist er gekommen.|trotz + Genitiv.
#vpraep2|B2|Verb + Präposition B2|sich auseinandersetzen mit …|
!B2 fiil-edat kalıpları: sich auseinandersetzen mit, sich beschäftigen mit, verzichten auf, sich bewerben um, abhängen von, bestehen aus, sich beschweren über, beitragen zu, sich einsetzen für.
?Er hat sich ___ die Stelle beworben.|um|für|auf|sich bewerben um.
?Das hängt ___ dem Wetter ab.|von|an|auf|abhängen von.
?Wir müssen uns ___ dem Thema auseinandersetzen.|mit|über|an|sich auseinandersetzen mit.
?Sie verzichtet ___ Zucker.|auf|von|an|verzichten auf.
?Jeder kann ___ einer besseren Umwelt beitragen.|zu|für|an|beitragen zu.
=Er beschwert sich ___ den Lärm.|über|sich beschweren über.
=Das Team besteht ___ fünf Personen.|aus|bestehen aus.
=Sie setzt sich ___ die Rechte der Kinder ein.|für|sich einsetzen für.
>Bu konuyla uzun süredir uğraşıyorum.|Ich beschäftige mich schon lange mit diesem Thema.|sich beschäftigen mit.
>Her şey sana bağlı.|Alles hängt von dir ab.|abhängen von.
@Sıfat
#adjna|A2|Adjektive: Nominativ und Akkusativ|ein netter Mann, den netten Mann|a2-adjektiv
!der nette / ein netter Mann · die, eine nette Frau · das nette / ein nettes Kind · Akk. eril hep -en · belirli çoğul -en.
?Das ist ein ___ Hund.|kleiner|kleine|kleinen|ein + eril: eki sıfat gösterir → -er.
?Ich habe ein ___ Fahrrad.|neues|neue|neuen|ein + nötr → -es.
?Der ___ Mantel steht dir gut.|blaue|blauer|blauen|der zaten cinsiyeti gösteriyor → -e.
?Sie kauft einen ___ Rock.|roten|roter|rote|Eril Akkusativ → -en.
=Das ist eine gut___ Idee. (ek)|e|die/eine → -e.
=Die klein___ Kinder schlafen schon. (ek)|en|Belirli çoğul → -en.
=Ich suche einen billig___ Flug. (ek)|en|Eril Akkusativ → -en.
=Das alt___ Haus ist verkauft. (ek)|e|das + sıfat → -e.
?Ich habe einen ___ Bruder.|kleinen|kleiner|kleines|Akkusativ eril, ein ile: -en.
?Das ist ein ___ Buch.|interessantes|interessanter|interessante|Nötr, ein ile: -es.
=Die neu___ Lehrerin ist nett. (ek)|e|die + sıfat (Nominativ tekil): -e.
>Kırmızı bir elbise alıyorum.|Ich kaufe ein rotes Kleid.|das Kleid, ein ile: rotes.
#adjdat|A2|Adjektive: Dativ und Datum|mit dem neuen Auto, am ersten Mai|a2-adjektiv
!Artikelli Dativ'de sıfat hep -en alır. Tarih: der erste Mai, am ersten Mai. 1–19: -te, 20'den itibaren -ste.
?Er kommt mit seinem ___ Auto.|neuen|neuem|neues|Dativ, artikelli → -en.
?Sie wohnt in einer ___ Wohnung.|großen|großer|große|Dativ → -en.
?Heute ist der ___ Juni.|dritte|dreite|dritten|drei → der dritte.
?Ich habe am ___ August Geburtstag.|siebten|siebte|sieben|am + Dativ → siebten.
=Wir helfen dem alt___ Mann. (ek)|en|Dativ → -en.
=Der Kurs endet am zwanzig___ März. (ek)|sten|20'den itibaren -ste; am → -sten.
=Das Café ist neben der neu___ Schule. (ek)|en|Dativ → -en.
=Am ___ Januar ist Neujahr. (1.)|ersten|eins → erste; am → ersten.
?Wir wohnen in einem ___ Haus.|alten|altem|altes|Dativ: -en.
?Ich spreche mit der ___ Verkäuferin.|netten|nette|netter|Dativ, belirli artikel: -en.
=Heute ist der dritt___ Oktober. (ek)|e|der + sıfat: -e.
>Yeni arkadaşımla sinemaya gidiyorum.|Ich gehe mit meinem neuen Freund ins Kino.|Dativ: meinem neuen.
#komp|A2|Komparativ|schneller als, so schnell wie|a2-komparativ
!Sıfat + -er … als. Eşitlik: so … wie. Düzensiz: gut – besser, viel – mehr, gern – lieber, hoch – höher, nah – näher.
?Mein Bruder ist größer ___ ich.|als|wie|denn|Farklılık → als.
?Tee ist heute so teuer ___ Kaffee.|wie|als|dass|Eşitlik → so … wie.
?Ich trinke ___ Wasser als Cola.|lieber|gerner|besser|gern → lieber.
?Deutsch ist ___ als Englisch, finde ich.|schwerer|mehr schwer|schwer|Komparativ -er ile yapılır, mehr ile değil.
=Dieser Turm ist ___ als der andere. (hoch)|höher|hoch → höher: c düşer.
=Im Sommer sind die Tage ___ . (lang)|länger|a → ä.
=Er verdient jetzt ___ als früher. (viel)|mehr|viel → mehr.
>Tren otobüsten daha hızlı.|Der Zug ist schneller als der Bus.|Komparativ + als.
?Das Auto ist ___ als das Fahrrad.|schneller|schnell|am schnellsten|Karşılaştırma: -er + als.
?Ich trinke Tee ___ als Kaffee.|lieber|gerner|mehr gern|gern → lieber.
=Heute ist es ___ als gestern. (warm)|wärmer|warm → wärmer.
>Kardeşim benden daha yaşlı.|Mein Bruder ist älter als ich.|alt → älter.
#sup|A2|Superlativ|am schnellsten, der schnellste|a2-komparativ
!Fiille: am … -sten. İsimden önce: der/die/das … -ste. Düzensiz: am besten, am meisten, am liebsten, am höchsten, am nächsten.
?Von allen Tieren läuft der Gepard am ___ .|schnellsten|schnellste|schneller|am + -sten.
?Das ist der ___ Tag meines Lebens.|schönste|schönsten|am schönsten|İsimden önce: der schönste.
?Welches Fach magst du am ___ ?|liebsten|gernsten|lieber|gern → am liebsten.
?Berlin ist die ___ Stadt Deutschlands.|größte|größeste|größere|groß → größte.
=Im Januar ist es am ___ . (kalt)|kältesten|a → ä; -t'den sonra -esten.
=Wer kocht am ___ ? (gut)|besten|gut → am besten.
=Das ist der ___ Berg der Türkei. (hoch)|höchste|hoch → höchste.
=Der Februar ist der ___ Monat. (kurz)|kürzeste|u → ü; -z'den sonra -este.
?Das ist das ___ Haus in der Straße.|schönste|schönere|schön|Superlativ sıfat: -ste.
?Wer ist am ___ ?|größten|größte|größer|am … -sten.
=Im Sommer sind die Tage am ___ . (lang)|längsten|lang → am längsten.
>Ağustos en sıcak ay.|Der August ist der heißeste Monat.|heiß → der heißeste (ß'den sonra -este).
#adjohne|B1|Adjektive ohne Artikel|kalter Kaffee, mit frischem Brot|a2-adjektiv
!Artikel yoksa sıfat artikelin ekini taşır: der → -er, das → -es, die → -e, den → -en, dem → -em, der (Dat.) → -er.
?Ich trinke gern ___ Tee.|grünen|grüner|grünem|der Tee, Akkusativ → -en.
?___ Wasser ist gesund.|Kaltes|Kalte|Kalter|das Wasser → -es.
?Wir essen Suppe mit ___ Brot.|frischem|frischen|frisches|mit + Dativ; das Brot → -em.
?___ Leute lernen schnell.|Junge|Jungen|Junger|Çoğul, artikelsiz → -e.
=Er hat groß___ Hunger. (ek)|en|der Hunger, Akkusativ → -en.
=Das Zimmer ist bei schön___ Wetter sehr hell. (ek)|em|bei + Dativ; das → -em.
=Zwei klein___ Kinder spielen im Sand. (ek)|e|Sayıdan sonra çoğul → -e.
=Sie trinkt Kaffee nur mit warm___ Milch. (ek)|er|mit + Dativ; die Milch → -er.
?Ich mag ___ Kaffee.|starken|starker|starkes|der Kaffee, artikelsiz Akkusativ: -en.
?Wir trinken ___ Wein.|roten|rote|rotem|der Wein, Akkusativ: -en.
=Er isst gern frisch___ Obst. (ek)|es|das Obst, artikelsiz Akkusativ: -es.
>Taze ekmeği severim.|Ich mag frisches Brot.|das Brot, artikelsiz: frisches.
#adjnomen|B1|Adjektive als Nomen|der Bekannte, etwas Neues|
!Sıfat isimleşince büyük yazılır, sıfat ekini korur: der Deutsche, ein Deutscher. etwas/nichts/viel + -es, alles + -e.
?Ein ___ hat mich angerufen.|Bekannter|Bekannte|Bekannten|ein + eril → -er.
?Die ___ bekommen hier Rabatt.|Jugendlichen|Jugendliche|Jugendlicher|die + çoğul → -en.
?Ich habe etwas ___ gekauft.|Schönes|Schöne|schönes|etwas + -es, büyük harfle.
?Ich wünsche dir alles ___ !|Gute|Gutes|gute|alles + -e, büyük harfle.
=Der ___ wartet im Zimmer drei. (krank)|Kranke|der + -e, büyük harf.
=Es gibt leider nichts ___ . (neu)|Neues|nichts + -es, büyük harf.
=Meine Mutter ist ___ . (angestellt, o bir çalışan)|Angestellte|die/eine → -e, büyük harf.
=Das ist ein ___ aus München. (deutsch, erkek)|Deutscher|ein + eril → -er.
?Die ___ müssen hier warten. (krank, çoğul)|Kranken|Kranke|Krankes|die + çoğul: -en.
?Er ist ein ___ von mir. (bekannt)|Bekannter|Bekannte|Bekannten|ein + eril: -er.
=Das ist das ___ an der Sache. (gut, en iyisi)|Beste|Sıfat isim: das Beste.
>Yeni bir şey var mı?|Gibt es etwas Neues?|etwas + sıfat: büyük harf, -es.
#part1|B1|Partizip I als Adjektiv|das lachende Kind|
!Mastar + d + sıfat eki: lachen → lachend → das lachende Kind (gülen çocuk). Eylem sürüyor. Partizip II ise bitmiş ya da edilgen: das gekochte Ei.
?Weck das ___ Kind nicht!|schlafende|schlafene|geschlafene|Uyuyan (sürüyor) → schlafend + -e.
?Vorsicht, das ist ___ Wasser!|kochendes|gekochtes|kochende|Kaynayan → kochend; artikelsiz nötr → -es.
?Zum Frühstück esse ich ein ___ Ei.|gekochtes|kochendes|kochen|Haşlanmış, iş bitmiş → Partizip II.
?Der ___ Zug fährt nach Hamburg.|einfahrende|einfahrene|eingefahrend|Perona giren → einfahrend + -e.
=Ein ___ Hund kam auf mich zu. (bellen)|bellender|bellend + -er (ein + eril).
=Die ___ Temperaturen freuen alle. (steigen)|steigenden|steigend + -en (die + çoğul).
=Sie kam mit ___ Augen zurück. (strahlen)|strahlenden|strahlend + -en (Dativ çoğul).
=Das ___ Mädchen ist meine Nichte. (singen)|singende|singend + -e.
?Die ___ Kinder spielen im Park.|lachenden|lachende|gelachten|die + çoğul: -en.
?Er sprang in den ___ Zug.|fahrenden|gefahrenen|fahrende|Partizip I: hareket hâlindeki tren; den + eril Akkusativ: -en.
=Das ___ Wasser ist sehr heiß. (kochen)|kochende|das + Partizip I: -e.
>Ağlayan çocuğa yardım ettim.|Ich habe dem weinenden Kind geholfen.|Dativ: dem weinenden.
#partattr|B2|Partizipialattribute|der vor zwei Jahren gebaute Bahnhof|
!Uzun sıfat tamlaması = sıkıştırılmış ilgi cümlesi: der Bahnhof, der vor zwei Jahren gebaut wurde → der vor zwei Jahren gebaute Bahnhof. Partizip II = edilgen/bitmiş, Partizip I = süren.
?Das ___ Auto steht in der Garage. (repariert edilmiş)|reparierte|reparierende|reparieren|Bitmiş/edilgen: Partizip II.
?die Kinder, die im Garten spielen → die im Garten ___ Kinder|spielenden|gespielten|spielende|Süren eylem: Partizip I + -en.
?der Brief, der gestern geschrieben wurde → der gestern ___ Brief|geschriebene|schreibende|geschrieben|Partizip II + -e.
?Wir sprachen über die ___ Preise. (steigen)|steigenden|gestiegene|steigende|Süren: Partizip I; die + çoğul: -en.
?Der vor einer Stunde ___ Zug hatte Verspätung.|angekommene|ankommende|angekommen|Bitmiş eylem: Partizip II + -e.
=die Frau, die am Fenster sitzt → die am Fenster ___ Frau|sitzende|Partizip I + -e.
=das Buch, das letztes Jahr veröffentlicht wurde → das letztes Jahr ___ Buch|veröffentlichte|Partizip II + -e.
=Er hat die ___ Hausaufgaben vergessen. (geben, öğretmenin verdiği)|gegebenen|Partizip II, die + çoğul: -en.
>Çalınan araba bulundu.|Das gestohlene Auto wurde gefunden.|stehlen → gestohlen + -e.
>Gülümseyen kadın öğretmenim.|Die lächelnde Frau ist meine Lehrerin.|Partizip I + -e.
#gerundiv|B2|Partizip I + zu|die zu lösende Aufgabe|
!zu + Partizip I = yapılması gereken/yapılabilecek: die Aufgabe, die gelöst werden muss → die zu lösende Aufgabe.
?die Aufgabe, die gelöst werden muss → die ___ Aufgabe|zu lösende|lösende|gelöste|zu + Partizip I.
?die Rechnung, die bezahlt werden muss → die zu ___ Rechnung|bezahlende|bezahlte|bezahlen|zu + bezahlend + -e.
?Das ist ein nicht zu ___ Problem. (unterschätzen)|unterschätzendes|unterschätztes|unterschätzen|ein + nötr: -es.
?die Formulare, die ausgefüllt werden müssen → die ___ Formulare|auszufüllenden|zu ausfüllenden|ausgefüllten|Ayrılabilir fiil: aus-zu-füllend.
?Es gibt noch viele zu ___ Fragen.|klärende|geklärte|klären|zu + Partizip I + -e (artikelsiz çoğul).
=der Text, der übersetzt werden muss → der zu ___ Text|übersetzende|zu + Partizip I + -e.
=die Punkte, die beachtet werden müssen → die zu ___ Punkte|beachtenden|die + çoğul: -en.
=ein Termin, der nicht vergessen werden darf → ein nicht zu ___ Termin|vergessender|ein + eril: -er.
>Okunacak çok kitabım var.|Ich habe viele zu lesende Bücher.|zu + Partizip I.
>Yapılacak iş bitmedi.|Die zu erledigende Arbeit ist nicht fertig.|zu erledigend + -e.
#adjpraep|B2|Adjektive mit Präposition|stolz auf, abhängig von|
!Bazı sıfatlar sabit edat alır: stolz auf, abhängig von, zufrieden mit, verantwortlich für, interessiert an, bereit zu, neidisch auf, überzeugt von, gewöhnt an, begeistert von.
?Die Eltern sind stolz ___ ihren Sohn.|auf|über|an|stolz auf.
?Bist du zufrieden ___ deiner Arbeit?|mit|über|von|zufrieden mit.
?Er ist verantwortlich ___ das Projekt.|für|von|an|verantwortlich für.
?Ich bin an dem Kurs sehr ___ .|interessiert|interessant|interessierend|interessiert an.
?Sie ist ___ ihre Schwester neidisch.|auf|über|an|neidisch auf.
=Wir sind ___ dem Ergebnis überzeugt.|von|überzeugt von.
=Ich bin noch nicht ___ das kalte Wetter gewöhnt.|an|gewöhnt an.
=Die Kinder waren ___ dem Zirkus begeistert.|von|begeistert von.
>Yardım etmeye hazır mısın?|Bist du bereit zu helfen?|bereit + zu + mastar.
>Bu şirket petrole bağımlı.|Diese Firma ist abhängig von Öl.|abhängig von.
@Fiiller · ileri
#refl|A2|Reflexive Verben|sich freuen, sich treffen|a2-reflexiv
!mich, dich, sich, uns, euch, sich. Er/sie/es, sie ve Sie → hep sich.
?Ich freue ___ auf den Urlaub.|mich|mir|sich|ich → mich.
?Beeil ___ , der Bus kommt!|dich|dir|sich|du → dich.
?Wo treffen wir ___ ?|uns|sich|wir|wir → uns.
?Meine Eltern interessieren ___ für Musik.|sich|sie|ihnen|3. kişi → sich.
=Setzen Sie ___ bitte!|sich|Sie → sich (küçük harf).
=Habt ihr ___ gut erholt?|euch|ihr → euch.
=Er rasiert ___ jeden Morgen.|sich|er → sich.
>Ben bugün iyi hissetmiyorum.|Ich fühle mich heute nicht gut. / Heute fühle ich mich nicht gut.|sich fühlen: mich fiilin yakınında.
?Ich wasche ___ die Hände.|mir|mich|mein|Nesne varken (die Hände) zamir Dativ olur: mir.
?Wir haben ___ im Urlaub kennengelernt.|uns|euch|sich|wir → uns.
=Ärgere ___ nicht! (du)|dich|du → dich.
>Spora ilgi duyuyor musun?|Interessierst du dich für Sport?|sich interessieren für + Akkusativ.
#refldat|B1|Reflexiv im Dativ|Ich wasche mir die Hände|a2-reflexiv
!Fiil ayrıca bir Akkusativ nesne alıyorsa dönüşlü zamir çoğunlukla Dativ olur: Ich wasche mich, ama: Ich wasche mir die Hände. Her fiilde böyle değil (Ich frage mich das auch); fiilin kalıbını öğren.
?Ich putze ___ die Zähne.|mir|mich|sich|die Zähne Akkusativ → mir.
?Hast du ___ schon angezogen?|dich|dir|sich|Başka nesne yok → dich.
?Zieh ___ eine Jacke an!|dir|dich|sich|eine Jacke Akkusativ → dir.
?Das kann ich ___ nicht leisten.|mir|mich|sich|sich etwas leisten → Dativ.
=Ich habe ___ den Arm gebrochen.|mir|den Arm Akkusativ → mir.
=Kannst du ___ das vorstellen?|dir|sich etwas vorstellen → Dativ.
=Er kämmt ___ die Haare.|sich|3. kişide hep sich.
=Wünschst du ___ etwas zum Geburtstag?|dir|sich etwas wünschen → Dativ.
?Ich wünsche ___ ein neues Fahrrad.|mir|mich|ich|Nesne var (ein Fahrrad) → Dativ: mir.
?Wascht ___ bitte die Hände!|euch|sich|ihr|ihr → euch (Akkusativ ve Dativ aynı).
=Ich muss ___ das gut merken. (ich)|mir|sich etwas merken: Dativ.
>Ceketini giy!|Zieh dir die Jacke an!|Nesne (die Jacke) var → Dativ: dir.
#untrenn|B1|Trennbar oder untrennbar?|be-, ver-, er- ayrılmaz|a1-trennbar
!Ayrılmaz: be-, emp-, ent-, er-, ge-, miss-, ver-, zer- (vurgusuz). Ayrılır: ab-, an-, auf-, aus-, ein-, mit-, zu- (vurgulu).
?Welcher Satz ist richtig?|Ich bestelle eine Pizza.|Ich stelle eine Pizza be.|Ich bestelle eine Pizza an.|be- ayrılmaz.
?Er ___ mir alles.|erklärt|klärt … er|geerklärt|er- ayrılmaz.
?Der Laden ___ um acht ___ . (aufmachen)|macht … auf|aufmacht … –|macht … –|auf- ayrılır.
?Wir haben die Wohnung ___ .|verkauft|geverkauft|vergekauft|ver- ayrılmaz: ge- yok.
=Ich habe das Glas ___ . (zerbrechen)|zerbrochen|zer-: ge- yok.
=Wann hast du mich ___ ? (anrufen)|angerufen|an- ayrılır: an-ge-rufen.
=Sie hat mir einen Arzt ___ . (empfehlen)|empfohlen|emp-: ge- yok.
=Ich ___ dich nicht. (verstehen)|verstehe|ver- ayrılmaz.
?Ich habe das Wort nicht ___ .|verstanden|geverstanden|verstehen|ver- ayrılmaz: ge- yok.
?Der Bus ___ um 7 Uhr ab.|fährt|abfährt|fahren|abfahren ayrılabilir: fiil 2. sırada, ab sonda.
=Wir haben die Wohnung ___ . (bezahlen)|bezahlt|be- ayrılmaz: bezahlt.
>Seni yarın arayacağım.|Ich rufe dich morgen an.|anrufen ayrılabilir: an sonda.
#vpraep|B1|Verben mit Präpositionen|warten auf, denken an|b1-praepverben
!Fiili edatı ve hâliyle ezberle: warten auf + Akk., denken an + Akk., träumen von + Dat., sprechen mit + Dat. über + Akk.
?Wir warten ___ den Bus.|auf|für|an|warten auf + Akkusativ.
?Denkst du oft ___ deine Heimat?|an|über|von|Aklına gelmek → denken an.
?Ich träume ___ einem Haus am Meer.|von|an|über|träumen von + Dativ.
?Er kümmert sich ___ die Kinder.|um|für|auf|sich kümmern um + Akkusativ.
=Ich habe Angst ___ großen Hunden.|vor|Angst haben vor + Dativ.
=Sie nimmt ___ einem Sprachkurs teil.|an|teilnehmen an + Dativ.
=Vielen Dank ___ deine Hilfe!|für|danken / Dank für + Akkusativ.
>Öğretmenle sınav hakkında konuşuyorum. (öğretmen: kadın)|Ich spreche mit der Lehrerin über die Prüfung. / Ich spreche über die Prüfung mit der Lehrerin.|mit + Dativ (kiminle), über + Akkusativ (ne hakkında).
?Ich interessiere mich ___ Kunst.|für|an|auf|sich interessieren für.
?Er ärgert sich ___ den Lärm.|über|auf|an|sich ärgern über + Akkusativ.
=Wir freuen uns ___ das Wochenende. (gelecekteki şey)|auf|Gelecek → sich freuen auf.
>Annesini sık sık düşünüyor. (o: er)|Er denkt oft an seine Mutter.|denken an + Akkusativ.
#wofuer|B1|wofür? – dafür|Edatlı soru ve zamir|b1-praepverben
!Eşya ve olay: wo(r)- / da(r)- + edat (worauf, darauf). Kişi: edat + zamir (auf wen, auf ihn).
?___ wartest du? – Auf den Zug.|Worauf|Auf wen|Wofür|Eşya → wo + r + auf.
?___ wartest du? – Auf Lisa.|Auf wen|Worauf|Auf was|Kişi → edat + wen.
?Freust du dich auf die Ferien? – Ja, ich freue mich sehr ___ .|darauf|auf sie|dafür|Olay → da + r + auf.
?Denkst du an deinen Bruder? – Ja, ich denke oft ___ .|an ihn|daran|an ihm|Kişi → edat + zamir.
=___ interessierst du dich? – Für Geschichte.|Wofür|sich interessieren für → wofür.
=___ träumst du? – Von einer Weltreise.|Wovon|träumen von → wovon.
=Das Wetter ist schlecht. Er ärgert sich ___ . (über)|darüber|da + r + über.
=___ fährst du zur Arbeit? – Mit dem Rad.|Womit|Araç → womit.
?___ sprecht ihr? – Über den Urlaub.|Worüber|Über was|Wofür|Şey sorusu: wo(r) + edat → worüber.
?Mit wem gehst du ins Kino? – ___ Maria.|Mit|Damit|Womit|Kişide: edat + isim/zamir.
=___ hast du Angst? – Vor der Prüfung.|Wovor|Angst vor → wovor.
>(Soru: Denkst du daran?) Evet, onu düşünüyorum.|Ja, ich denke daran.|Şey için: da(r) + edat → daran.
#kon2|B1|Konjunktiv II: Formen|wäre, hätte, würde, könnte|b1-konjunktiv2
!sein → wäre, haben → hätte, können → könnte, müssen → müsste. Çoğu fiilde günlük dilde würde + mastar kullanılır; bazı yaygın fiillerin kendi biçimi de vardır: gäbe, käme, ginge, wüsste.
?Ich ___ gern mehr Zeit.|hätte|hatte|wäre|Dilek → hätte, umlautlu.
?___ du mir bitte helfen?|Könntest|Konntest|Kannte|Kibar rica → könntest.
?Was ___ du an meiner Stelle machen?|würdest|wurdest|wirst|würde + mastar.
?Wenn du mitkommen könntest, ___ das toll!|wäre|ist|hätte|Varsayım → wäre.
=Ich ___ gern in Wien leben. (-ardım)|würde|würde + mastar.
=Wir ___ gern zwei Kaffee. (haben, kibar)|hätten|Kibar sipariş: hätten gern.
=Du ___ mehr schlafen. (sollen, tavsiye)|solltest|Tavsiye → solltest.
>Biraz daha yavaş konuşabilir misiniz?|Könnten Sie bitte etwas langsamer sprechen?|Kibar rica: könnten Sie … mastar sonda.
?Ich ___ gern reich.|wäre|würde|hätte|sein → wäre.
?___ Sie mir bitte das Salz geben? (Konjunktiv II)|Könnten|Konnten|Kann|Çok kibar rica: Konjunktiv II könnten. (Können Sie …? de kullanılır ama daha az kibar.)
=An deiner Stelle ___ ich das nicht machen. (würde)|würde|Konjunktiv II: würde + mastar.
>Biraz su rica ediyorum. (kibar: hätte gern)|Ich hätte gern etwas Wasser.|Kibar istek: hätte gern.
#irreal|B1|Wenn ich … hätte|Gerçek dışı koşul ve dilek|b1-konjunktiv2
!Gerçek dışı koşul: iki tarafta da Konjunktiv II. Wenn'li cümlede fiil sonda, ana cümle fiille başlar.
?Wenn ich Flügel ___ , würde ich fliegen.|hätte|habe|wäre|Gerçek dışı + sahip olmak → hätte.
?Wenn ich du ___ , würde ich zum Arzt gehen.|wäre|bin|hätte|"Yerinde olsam" → wäre.
?Wenn er mehr Geld hätte, ___ ein Auto kaufen.|würde er|er würde|wird er|wenn'li cümle 1. sırada, sonra fiil.
?Wenn es morgen regnet, ___ ich zu Hause. (gerçek olasılık)|bleibe|bliebe gern|wäre|Gerçek koşul: normal Präsens.
=Ach, wenn doch schon Sommer ___ ! (sein)|wäre|Gerçekleşmesi istenen dilek → wäre.
=Wenn ich Zeit hätte, ___ ich dich besuchen.|würde/könnte|Ana cümlede würde + mastar.
=Wenn wir näher wohnten, ___ wir uns öfter sehen. (können)|könnten|Konjunktiv II → könnten.
>Zengin olsam bir ev alırdım.|Wenn ich reich wäre, würde ich ein Haus kaufen.|wäre sonda, virgülden sonra würde.
?Wenn ich Zeit ___ , käme ich mit.|hätte|habe|hatte|Gerçek dışı koşul: hätte.
?Wenn er hier ___ , wäre alles einfacher.|wäre|ist|war|Gerçek dışı koşul: sein → wäre.
=Wenn ich reich ___ , würde ich reisen. (sein)|wäre|sein → wäre.
>Vaktim olsaydı sana yardım ederdim.|Wenn ich Zeit hätte, würde ich dir helfen.|Koşul: hätte; sonuç: würde + mastar.
#pass1|B1|Passiv Präsens|wird gemacht: yapılıyor|b1-passiv
!werden + Partizip II. Yapan: von + Dativ. Önemli olan kişi değil, iştir.
?Das Haus ___ gerade renoviert.|wird|ist|hat|Süreç → werden.
?In der Schweiz ___ vier Sprachen gesprochen.|werden|wird|sind|Çoğul özne → werden.
?Der Brief wird ___ der Sekretärin geschrieben.|von|bei|mit|Yapan kişi → von + Dativ.
?Die Pakete werden morgens ___ .|geliefert|liefern|lieferten|Partizip II sonda.
=Hier ___ ein neues Krankenhaus gebaut.|wird|Tekil → wird.
=Die Fenster werden jede Woche ___ . (putzen)|geputzt|Partizip II.
=Die Rechnung muss heute bezahlt ___ .|werden|Modal + Partizip II + werden.
>Yemek şimdi pişiriliyor.|Das Essen wird jetzt gekocht. / Jetzt wird das Essen gekocht.|werden 2. sırada, Partizip sonda.
?Die Tür ___ jeden Morgen um acht geöffnet. (açılır: süreç)|wird|werden|wurden|Vorgangspassiv, Präsens, tekil özne: wird + Partizip II.
?Hier wird Deutsch ___ .|gesprochen|sprechen|spricht|werden + Partizip II.
=Die Kinder ___ vom Vater abgeholt. (werden)|werden|Çoğul: werden.
>Mektuplar her gün getiriliyor.|Die Briefe werden jeden Tag gebracht.|werden + gebracht.
#pass2|B1|Passiv: Vergangenheit|wurde gemacht, ist gemacht worden|b1-passiv
!Präteritum: wurde + Partizip II. Perfekt: ist + Partizip II + worden (geworden değil).
?Die Brücke ___ 1890 gebaut.|wurde|wird|war|Geçmişte süreç → wurde.
?Mein Fahrrad ist gestohlen ___ .|worden|geworden|wurden|Edilgende worden.
?Die Briefe ___ gestern verschickt.|wurden|wurde|worden|Çoğul → wurden.
?Das Auto ___ schon repariert worden.|ist|hat|wird|Perfekt Passiv → sein.
=Wann ___ das Telefon erfunden?|wurde|Tekil, geçmiş → wurde.
=Wir ___ nicht informiert. (geçmiş)|wurden|wir → wurden.
=Die Stadt wurde im Krieg ___ . (zerstören)|zerstört|zer-: ge- yok.
>Dün hırsız yakalandı.|Gestern wurde der Dieb gefasst. / Der Dieb wurde gestern gefasst.|wurde 2. sırada, Partizip sonda.
?Der Dieb ___ gestern von der Polizei gefasst.|wurde|wird|würde|gestern → geçmiş edilgen: wurde.
?Das Buch ist 1950 geschrieben ___ .|worden|geworden|werden|Perfekt Passiv: ist … worden.
=Die Fenster ___ gestern geputzt. (werden, geçmiş)|wurden|Çoğul geçmiş: wurden.
>Ev geçen yıl satıldı.|Das Haus wurde letztes Jahr verkauft.|wurde + Partizip II.
#futur|B1|Futur I|Gelecek, söz ve tahmin|
!werden + mastar: söz, plan ya da tahmin (wohl, wahrscheinlich). Kesin planlarda Präsens + zaman zarfı yeter.
?Ich ___ dich nie vergessen.|werde|wurde|werdet|Söz → werden + mastar.
?Es ___ morgen wohl schneien.|wird|werdet|würdest|es → wird.
?In zwanzig Jahren werden viele Menschen zu Hause ___ .|arbeiten|gearbeitet|arbeitet|Gelecek: mastar sonda.
?Er ist nicht da. Er ___ wohl im Stau stehen.|wird|wurde|worden|Şu ana dair tahmin: wird wohl.
=Ihr ___ das schaffen! (werden)|werdet|ihr → werdet.
=Du ___ sehen (werden), alles wird gut.|wirst|du → wirst.
=Wir ___ in den Ferien viel lesen. (gelecek)|werden|wir → werden.
>Seni yarın kesinlikle arayacağım.|Ich werde dich morgen bestimmt anrufen. / Ich werde dich bestimmt morgen anrufen.|werden 2., mastar sonda ve bitişik.
?Morgen ___ es regnen.|wird|würde|werden|Futur I: wird + mastar.
?Wir werden euch bald ___ .|besuchen|besucht|besuchten|werden + mastar.
=Ich ___ dir morgen alles erzählen. (werden)|werde|ich → werde.
>Gelecek yıl Almanya'ya taşınacağız.|Nächstes Jahr werden wir nach Deutschland ziehen.|werden 2. sırada, mastar sonda.
#werden|B1|Drei Mal werden|olmak, gelecek, edilgen|
!1) tek başına: olmak, dönüşmek (Es wird kalt) · 2) + mastar: gelecek, tahmin · 3) + Partizip II: edilgen.
?Meine Tochter will Pilotin ___ .|werden|sein werden|worden|Olmak (dönüşmek) → werden.
?Es ___ langsam dunkel.|wird|ist geworden|werde|Dönüşüm, şimdi → wird.
?Er ist sehr alt ___ .|geworden|worden|gewerden|Asıl fiil olarak Partizip: geworden.
?"Die Suppe wird gekocht." Was ist das?|Passiv|Futur|Vollverb|werden + Partizip II = edilgen.
?"Sie wird bald kommen." Was ist das?|Futur|Passiv|Vollverb|werden + mastar = gelecek.
=Ich bin gestern dreißig ___ .|geworden|Olmak, Perfekt → geworden.
=Im Herbst ___ die Blätter gelb. (şimdiki)|werden|Çoğul → werden.
=Wann ___ du endlich gesund? (şimdiki)|wirst|du → wirst.
?Das Wetter ___ besser.|wird|werdet|würde|Değişim (oluyor): wird.
?Er ___ nach dem Studium Lehrer. (oldu, Präteritum)|wurde|wurdet|würde|Geçmişte oldu: wurde. (würde = olurdu)
=Ich ___ schnell müde. (şimdiki)|werde|ich → werde.
>Hava soğuyor.|Es wird kalt.|werden = olmak, hâle gelmek.
#lassen|B1|lassen|bırakmak, izin vermek, yaptırmak|
!lassen + mastar (zu yok): izin vermek ya da yaptırmak. Çekim: ich lasse, du lässt, er lässt.
?Ich ___ mir morgen die Haare schneiden.|lasse|mache|gehe|Yaptırmak → sich etwas … lassen.
?Er ___ seine Kinder nicht allein fahren.|lässt|lasst|lassen|er → lässt.
?Wir lassen das Auto ___ .|reparieren|zu reparieren|repariert|lassen + yalın mastar.
?___ mich bitte in Ruhe!|Lass|Lässt|Lassen|Emir, du → Lass!
=Ich habe meinen Schirm im Bus ___ . (bırakmak)|gelassen|Asıl fiil olarak: gelassen.
=___ du mich mal sehen? (izin vermek)|Lässt|du → lässt.
=Sie hat die Küche streichen ___ . (yaptırmak)|lassen|Mastarla birlikte Perfekt: lassen (gelassen değil).
>Pasaportumu uzattırıyorum.|Ich lasse meinen Pass verlängern.|lassen 2., mastar sonda.
?Ich ___ mein Auto reparieren.|lasse|lässt|lassen|ich → lasse.
?Er ___ sich die Haare schneiden.|lässt|lasst|lassen|er → lässt (a → ä).
=___ uns gehen! (ihr değil, biz: hadi)|Lass/Lasst|Lass uns … = hadi … .
>Çocukların televizyon izlemesine izin veriyorum.|Ich lasse die Kinder fernsehen.|lassen + mastar: izin vermek.
#kon2verg|B2|Konjunktiv II: Vergangenheit|hätte gemacht, wäre gegangen|
!Geçmişte gerçekleşmemiş durum: hätte/wäre + Partizip II. Hareket ve durum değişimi fiilleri wäre alır (wäre gefahren, wäre geblieben).
?Wenn ich das gewusst ___ , wäre ich gekommen.|hätte|wäre|würde|wissen → haben: hätte gewusst.
?Wenn wir früher losgefahren ___ , hätten wir den Zug erreicht.|wären|hätten|würden|losfahren → sein: wären losgefahren.
?Ich hätte dir gern ___ , aber ich hatte keine Zeit.|geholfen|helfen|half|hätte + Partizip II.
?Fast ___ ich hingefallen!|wäre|hätte|würde|hinfallen → sein; "az kalsın": fast wäre ich …
?Wenn du mich gefragt hättest, ___ ich es dir gesagt.|hätte|wäre|habe|sagen → haben: hätte gesagt.
?An deiner Stelle ___ ich zu Hause geblieben.|wäre|hätte|würde|bleiben → sein: wäre geblieben.
=Wenn es nicht geregnet ___ , wären wir spazieren gegangen.|hätte|regnen → haben.
=Ohne deine Hilfe ___ ich das nie geschafft. (haben)|hätte|schaffen → hätte geschafft.
>Keşke daha çok çalışsaydım.|Ich hätte mehr lernen sollen.|Pişmanlık: hätte + mastar + sollen.
>Otobüsü kaçırmasaydık zamanında gelirdik.|Wenn wir den Bus nicht verpasst hätten, wären wir pünktlich gekommen.|İki kısım da geçmiş Konjunktiv II.
#kon2modal|B2|Konjunktiv II mit Modalverben|hätte machen müssen|
!Geçmiş + modal fiil: hätte + mastar + modal fiil (mastar biçiminde). Yan cümlede hätte öne gelir: …, dass er hätte kommen müssen.
?Du ___ früher anrufen sollen.|hättest|wärest|würdest|Modal + geçmiş Konjunktiv II: hätte … sollen.
?Ich hätte gestern arbeiten ___ .|müssen|gemusst|musste|İki mastar: arbeiten müssen (Partizip değil).
?Er hätte das Problem lösen ___ , aber er wollte nicht.|können|gekonnt|konnte|hätte + mastar + können.
?Sie sagt, dass sie früher ___ .|hätte kommen sollen|kommen sollen hätte|sollen hätte kommen|Yan cümlede hätte üç fiilin başına gelir.
?Das ___ nicht passieren dürfen!|hätte|wäre|würde|Modal fiillerde her zaman hätte.
=Wir ___ den Termin nicht vergessen dürfen.|hätten|wir → hätten.
=Du hättest mir das sagen ___ ! (sollen)|sollen|hätte + mastar + sollen.
=Ich hätte gern mitkommen ___ , aber ich war krank. (wollen)|wollen|hätte + mastar + wollen.
>Daha dikkatli olmalıydın.|Du hättest vorsichtiger sein müssen.|hätte … sein müssen.
>Onu bilmesi gerekirdi. (o: er)|Er hätte das wissen müssen.|hätte + wissen + müssen.
#kon1|B2|Konjunktiv I: indirekte Rede|Haberlerde aktarılan söz|
!Dolaylı anlatım (haberler, resmî metin): er sei, er habe, er komme. Konjunktiv I, Präsens ile aynıysa Konjunktiv II kullanılır: sie hätten (sie haben yerine).
?Der Minister sagte, er ___ nicht informiert.|sei|ist|wäre|sein → er sei.
?Sie erklärte, sie ___ keine Zeit.|habe|hat|hätte|haben → sie habe.
?Der Zeuge berichtet, er ___ nichts gesehen.|habe|hat|hätte|Geçmiş: habe + Partizip II.
?Die Firma teilte mit, die Mitarbeiter ___ mehr Geld.|bekämen|bekommen|bekommt|sie bekommen = Präsens ile aynı → Konjunktiv II: bekämen.
?Er sagt, er ___ morgen.|komme|kommt|käme|kommen → er komme.
?Der Arzt meint, ich ___ mich ausruhen.|solle|soll|sollte|sollen → ich solle.
=Sie behauptet, sie ___ krank gewesen. (sein)|sei|Geçmiş: sei gewesen.
=Der Sprecher sagte, man ___ die Lage im Griff. (haben)|habe|man → habe.
>Polis, adamın kaçtığını söyledi. (fliehen, Konj. I)|Die Polizei sagte, der Mann sei geflohen.|fliehen → sein: sei geflohen.
>Öğretmen sınavın zor olduğunu söylüyor.|Die Lehrerin sagt, die Prüfung sei schwer.|Dolaylı anlatım: sei.
#passmodal|B2|Passiv mit Modalverben|muss gemacht werden|
!Modal fiil + Partizip II + werden (sonda). Geçmiş: musste repariert werden. Yan cümlede: …, dass es gemacht werden muss.
?Die Rechnung ___ bis Freitag bezahlt werden.|muss|wird|ist|Modal + Passiv: muss … bezahlt werden.
?Hier darf nicht geraucht ___ .|werden|worden|wird|Modal Passiv sonu: Partizip + werden.
?Das Auto konnte nicht mehr repariert ___ .|werden|worden|wurde|Geçmiş modal: konnte … repariert werden.
?Ich weiß, dass das Formular unterschrieben werden ___ . (imzalanması gerekiyor)|muss|müssen|soll|Zorunluluk: muss. Yan cümlede çekimli modal en sonda.
?Die Aufgabe ___ von allen gelöst werden.|kann|können|kannst|Tekil özne → kann.
=Die Fenster ___ jeden Tag geöffnet werden. (sollen)|sollen|Çoğul özne → sollen.
=Der Antrag muss online gestellt ___ .|werden|Modal Passiv: … werden.
=Die Straße ___ wegen Schnee gesperrt werden. (müssen, geçmiş)|musste|Geçmiş: musste.
>Bu ilaç günde üç kez alınmalı.|Das Medikament muss dreimal am Tag genommen werden.|müssen + Partizip + werden.
>Burada fotoğraf çekilemez.|Hier dürfen keine Fotos gemacht werden.|dürfen + Partizip + werden; çoğul özne.
#zustpass|B2|Zustandspassiv|ist geöffnet – wird geöffnet|
!werden + Partizip = süreç (açılıyor). sein + Partizip = sonuç durumu (açık). Geçmiş: war geschlossen.
?Das Geschäft ___ heute geschlossen. (durum)|ist|wird|wurde|Sonuç durumu: sein + Partizip.
?Vorsicht, die Tür ist frisch ___ !|gestrichen|streichen|streicht|Sonuç durumu: ist + Partizip II.
?Der Tisch ___ gerade gedeckt. (süreç)|wird|ist|war|Devam eden süreç: werden.
?Als wir ankamen, ___ das Essen schon fertig gekocht.|war|wurde|ist|Geçmişte durum: war + Partizip.
?Die Tür ___ um acht geöffnet und ist bis 18 Uhr geöffnet.|wird|ist|war|İlki süreç (wird), ikincisi durum (ist).
=Keine Sorge, alles ___ schon vorbereitet. (şimdi durum)|ist|Sonuç durumu: ist.
=Der Brief ist schon ___ . (schreiben)|geschrieben|sein + Partizip II.
=Das Museum ___ montags geschlossen. (durum)|ist|Durum: ist geschlossen.
>Oda temizlenmiş. (durum)|Das Zimmer ist geputzt.|Sonuç durumu: ist geputzt.
>Banka bugün kapalı.|Die Bank ist heute geschlossen.|Durum: ist geschlossen.
#passersatz|B2|Passiversatz|sich lassen, -bar, sein + zu|
!Edilgen yerine: lässt sich lösen = gelöst werden kann; lösbar = gelöst werden kann; ist zu lösen = muss/kann gelöst werden.
?Das Problem lässt sich leicht ___ .|lösen|gelöst|zu lösen|sich lassen + mastar.
?Das Wasser ist nicht ___ . Man kann es nicht trinken.|trinkbar|trinklich|getrunken|-bar = yapılabilir.
?Die Formulare sind bis Montag ___ .|abzugeben|abgeben|abgegeben zu|sein + zu: ayrılabilen fiilde zu arada: abzugeben.
?Dieses Fenster lässt sich nicht ___ .|öffnen|geöffnet|zu öffnen|sich lassen + mastar.
?Die Aufgabe ist ___ . (yapılabilir)|machbar|machlich|gemacht|machen → machbar.
=Der Fehler ist leicht zu ___ . (finden)|finden|sein + zu + mastar.
=Die Tür lässt ___ nicht schließen.|sich|sich lassen.
=Das ist nicht zu ___ ! Unglaublich! (glauben)|glauben|nicht zu glauben = inanılmaz.
>Bu metin kolayca çevrilebilir.|Dieser Text lässt sich leicht übersetzen.|sich lassen + mastar.
>Bilet önceden alınmalı. (sein + zu)|Die Karte ist vorher zu kaufen.|sein + zu = zorunluluk.
#modsubj|B2|Modalverben subjektiv|muss / dürfte / soll / will|
!Tahmin ve aktarım: muss (kesin gibi) > dürfte (muhtemelen) > kann (olabilir). soll = söylendiğine göre. will = kendisi iddia ediyor.
?Das Licht ist an. Er ___ zu Hause sein.|muss|soll|will|Güçlü kanıt → muss (kesin olmalı).
?Der Schauspieler ___ sehr reich sein, sagt man.|soll|will|muss|Söylendiğine göre: soll.
?Er ___ den Unfall gesehen haben, aber keiner glaubt ihm.|will|soll|darf|Kendisi iddia ediyor: will.
?Es ist sechs Uhr. Sie ___ jetzt schon zu Hause sein. (muhtemelen)|dürfte|darf|will|Tahmin: dürfte.
?Der Zug ___ Verspätung haben, ich weiß es nicht.|kann|will|soll|Olasılık: kann.
=Sie ___ die Prüfung bestanden haben. Sie strahlt ja! (kesin gibi)|muss|Güçlü çıkarım: muss.
=In Berlin ___ es gestern geschneit haben. (söylentiye göre)|soll|Söylenti: soll.
=Er ___ die Arbeit allein gemacht haben. (iddia ediyor)|will|Kendi iddiası: will.
>Bu restoran çok iyiymiş. (söylendiğine göre)|Das Restaurant soll sehr gut sein.|Söylenti: soll.
>Yorgun olmalısın.|Du musst müde sein.|Güçlü tahmin: musst.
#futur2|B2|Futur II|wird gemacht haben|
!Gelecekte bitmiş olacak eylem: werden + Partizip II + haben/sein. Geçmişe dair tahmin de: Er wird es vergessen haben (unutmuştur herhalde).
?Bis morgen ___ ich den Bericht geschrieben haben.|werde|wurde|würde|Futur II: werde … geschrieben haben.
?Er ist nicht gekommen. Er wird den Termin vergessen ___ .|haben|sein|werden|Tahmin: wird vergessen haben.
?In einer Stunde werden wir in Berlin angekommen ___ .|sein|haben|werden|ankommen → sein.
?Bis zum Sommer ___ die beiden das Haus verkauft haben.|werden|wird|würden|die beiden çoğul → werden (Futur II).
?Sie ist so glücklich. Sie wird die Stelle ___ haben.|bekommen|bekam|zu bekommen|werden + Partizip II + haben.
=Bis Freitag ___ ihr alles erledigt haben. (werden)|werdet|ihr → werdet.
=Der Zug wird schon abgefahren ___ .|sein|abfahren → sein.
=Bis 2030 werde ich mein Studium abgeschlossen ___ .|haben|abschließen → haben.
>Saat 8'de işi bitirmiş olacağım.|Um acht werde ich die Arbeit beendet haben.|werde + Partizip + haben.
>Herhalde anahtarını kaybetmiştir. (o: sie)|Sie wird ihren Schlüssel verloren haben.|Geçmişe dair tahmin: Futur II.
@Cümleleri bağlamak
#und|A2|und, aber, oder, denn, sondern|Sıfırıncı sıradaki bağlaçlar|b1-konnektoren
!Bu beş bağlaçtan sonra düz cümle gelir: bağlaç, özne, fiil. sondern: önceki cümle olumsuzsa "aksine".
?Ich bin müde, ___ ich muss noch arbeiten.|aber|sondern|oder|Karşıtlık → aber.
?Er kommt nicht, ___ er ist krank.|denn|weil|aber|Neden + düz cümle → denn.
?Das ist kein Tee, ___ Kaffee.|sondern|aber|denn|Olumsuzluktan sonra düzeltme → sondern.
?Möchtest du fernsehen ___ spazieren gehen?|oder|aber|denn|Seçenek → oder.
=Ich koche ___ du deckst den Tisch. (ve)|und|Ekleme → und.
=Wir bleiben hier, ___ es regnet. (çünkü, fiil 2. sırada)|denn|Fiil 2. sırada kaldığına göre denn.
>Çok çalışıyor ama az kazanıyor. (o: er)|Er arbeitet viel, aber er verdient wenig.|aber sırayı bozmaz.
>Yaşlı değil, genç. (o: sie)|Sie ist nicht alt, sondern jung.|nicht …, sondern.
?Ich habe Hunger, ___ ich esse nichts.|aber|denn|und|Zıtlık: aber.
?Er bleibt zu Hause, ___ er ist müde.|denn|aber|oder|Sebep (fiil 2. sırada): denn.
=Nimmst du Tee ___ Kaffee? (veya)|oder|Seçenek: oder.
>Annem çay içiyor, babam kahve.|Meine Mutter trinkt Tee und mein Vater trinkt Kaffee.|und ile iki ana cümle.
#deshalb|A2|deshalb, trotzdem, dann, sonst|1. sıradaki bağlaçlar|b1-konnektoren
!Bu sözcükler 1. sırada durur, hemen arkasından fiil, sonra özne gelir: Deshalb bleibe ich hier.
?Ich habe Fieber. ___ gehe ich nicht zur Arbeit.|Deshalb|Trotzdem|Sonst|Sonuç → deshalb.
?Es ist kalt. ___ trägt er nur ein T-Shirt.|Trotzdem|Deshalb|Dann|Beklenenin tersi → trotzdem.
?Beeil dich, ___ verpassen wir den Zug!|sonst|deshalb|trotzdem|Yoksa → sonst.
?Er war krank, deshalb ___ zu Hause.|blieb er|er blieb|bleiben er|deshalb'dan hemen sonra fiil.
=Zuerst dusche ich, ___ frühstücke ich. (sonra)|dann/danach|Sıralama → dann, danach.
=Das Hotel war teuer. ___ waren wir zufrieden. (yine de)|Trotzdem/Dennoch|Yine de → trotzdem.
>Yağmur yağıyor, bu yüzden evde kalıyoruz.|Es regnet, deshalb bleiben wir zu Hause.|deshalb, fiil, özne.
>Şemsiyeni al, yoksa ıslanırsın!|Nimm deinen Schirm mit, sonst wirst du nass!|sonst, fiil, özne.
?Es regnet. ___ nehme ich den Schirm.|Deshalb|Trotzdem|Sonst|Sonuç: deshalb.
?Ich war müde. Trotzdem ___ ich ins Kino.|ging|ich ging|gehe ich|trotzdem başta → fiil hemen ardından.
=Zieh dich warm an, ___ wirst du krank. (yoksa)|sonst|Aksi hâlde: sonst.
>Çok çalıştı, buna rağmen sınavı geçemedi.|Er hat viel gelernt, trotzdem hat er die Prüfung nicht bestanden.|trotzdem + fiil 2. sırada.
#weil|A2|weil, dass, wenn, obwohl|Yan cümlede fiil sonda|a2-nebensatz
!Yan cümlede çekimli fiil en sona gider. Ayrılabilen fiil birleşir: …, weil ich früh aufstehe.
?Ich lerne Deutsch, weil ich hier ___ .|arbeite|arbeiten|gearbeitet|Çekimli fiil sonda: ich arbeite.
?Ich hoffe, ___ du bald gesund wirst.|dass|das|weil|-diğini, -mesini → dass, iki s ile.
?___ ich Zeit habe, komme ich gern.|Wenn|Dass|Obwohl|Koşul → wenn.
?Er geht joggen, ___ es stark regnet.|obwohl|weil|dass|-diği hâlde → obwohl.
?Welcher Satz ist richtig?|Ich bin müde, weil ich wenig geschlafen habe.|Ich bin müde, weil ich habe wenig geschlafen.|Ich bin müde, weil habe ich wenig geschlafen.|Perfekt'te en sonda haben.
=Ich weiß, ___ du recht hast.|dass|wissen + dass.
>Tren geciktiği için geç geliyorum.|Ich komme später, weil der Zug Verspätung hat.|weil … hat sonda.
>Hava güzelse parka gidiyoruz.|Wenn das Wetter schön ist, gehen wir in den Park.|Yan cümle 1. sırada, hemen fiil gelir.
?Ich bleibe zu Hause, weil ich krank ___ .|bin|ist|sein|weil → fiil sonda; ich → bin.
?Er geht arbeiten, ___ er krank ist.|obwohl|weil|dass|Beklenenin tersi: obwohl.
=Ich glaube, ___ das richtig ist.|dass|Düşünce/görüş: dass.
>Hava soğuk olduğu için evde kalıyoruz.|Wir bleiben zu Hause, weil es kalt ist.|weil-cümlesinde fiil sonda.
#ob|B1|Indirekte Fragen|Wissen Sie, ob …?|
!Soru sözcüğü varsa o kalır, yoksa ob gelir. Fiil sonda: Wissen Sie, wo die Post ist?
?Ich weiß nicht, ___ er heute kommt. (gelip gelmediği)|ob|dass|wenn|Evet/hayır sorusu → ob.
?Können Sie mir sagen, wo ___ ?|der Bahnhof ist|ist der Bahnhof|der Bahnhof|Dolaylı soruda fiil sonda.
?Sie fragt, ___ das Museum öffnet. – Um zehn.|wann|ob|dass|Cevap zaman → wann.
?Weißt du, ___ wir eingeladen sind? – Ja, das stimmt.|ob|was|wer|ja/nein cevabı → ob.
=Ich möchte wissen, ___ das kostet. – 20 Euro.|was/wie viel|Fiyat → was, wie viel (ayrı yazılır).
=Er fragt, ___ ich Kinder habe. (var mı, yok mu)|ob|Evet/hayır sorusu → ob.
>Doktorun ne zaman geldiğini biliyor musun?|Weißt du, wann der Arzt kommt?|wann … fiil sonda.
>Bana burada park edip edemeyeceğimi söyleyebilir misiniz?|Können Sie mir sagen, ob ich hier parken darf?|ob … mastar, en sonda modal fiil.
?Ich weiß nicht, ___ er Zeit hat.|ob|dass|wenn|Evet/hayır sorusu dolaylı: ob.
?Kannst du mir sagen, wann der Film ___ ?|beginnt|beginnt er|beginnen|Dolaylı soruda fiil sonda.
=Weißt du, ___ sie wohnt? (nerede)|wo|W-sorusu dolaylı: wo + fiil sonda.
>Bunun ne kadar olduğunu biliyor musun?|Weißt du, wie viel das kostet?|Dolaylı soru: fiil sonda.
#zuinf|B1|Infinitiv mit oder ohne zu|Ich habe Lust zu tanzen|b1-zuinfinitiv
!zu ile: versuchen, hoffen, anfangen, Lust/Zeit haben, es ist schön. zu'suz: modal fiiller, lassen, gehen, sehen, hören, bleiben. Ayrılabilen: an-zu-rufen.
?Ich habe keine Lust ___ .|zu kochen|kochen|zum gekocht|Lust haben + zu.
?Wir gehen heute ___ .|schwimmen|zu schwimmen|schwimmend|gehen + yalın mastar.
?Vergiss nicht, Oma ___ !|anzurufen|zu anrufen|anrufen zu|Ayrılabilen fiil: zu araya girer.
?Er will nicht ___ .|aufstehen|aufzustehen|zu aufstehen|Modal fiil → zu yok.
=Es ist wichtig, genug ___ schlafen.|zu|es ist + sıfat + zu.
=Ich höre die Nachbarn ___ . (singen)|singen|hören + yalın mastar.
=Sie hofft, bald eine Stelle ___ . (finden)|zu finden|hoffen + zu.
>Bugün alışveriş yapmaya vaktimiz yok.|Wir haben heute keine Zeit einzukaufen.|einkaufen → einzukaufen.
?Ich versuche, pünktlich ___ .|zu sein|sein|zu bin|versuchen + zu + mastar.
?Wir können morgen ___ .|kommen|zu kommen|kommt|Modal fiillerden sonra zu yok.
=Es macht Spaß, Deutsch ___ lernen.|zu|Es macht Spaß + zu + mastar.
>Spor yapmaya başladım.|Ich habe angefangen, Sport zu machen.|anfangen + zu-mastar.
#rel1|B1|Relativsätze 1|der Mann, der … / den …|b1-relativsatz
!İlgi zamirinin cinsiyeti isimden, hâli kendi cümlesinden gelir. Fiil sonda. Dativ çoğul: denen.
?Das ist der Arzt, ___ mir geholfen hat.|der|den|dem|Yardım eden (özne) → Nominativ der.
?Der Film, ___ wir gesehen haben, war gut.|den|der|dem|sehen + Akkusativ → den.
?Die Frau, ___ ich geholfen habe, heißt Eva.|der|die|deren|helfen + Dativ; die → der.
?Das Kind, ___ dort spielt, ist mein Sohn.|das|der|dass|das Kind → das, tek s ile.
=Wo sind die Schuhe, ___ ich gestern gekauft habe?|die|Çoğul Akkusativ → die.
=Die Leute, ___ das Haus gehört, sind verreist.|denen|gehören + Dativ, çoğul → denen.
=Der Kuchen, ___ du gebacken hast, schmeckt toll.|den|backen + Akkusativ → den.
>Yanımda oturan adam uyuyor.|Der Mann, der neben mir sitzt, schläft.|der = özne, fiil yan cümlenin sonunda.
?Das ist die Frau, ___ in Berlin wohnt.|die|der|das|die Frau, Nominativ → die.
?Der Mann, ___ du siehst, ist mein Onkel.|den|der|dem|sehen + Akkusativ: den.
=Das Haus, ___ wir gekauft haben, ist alt.|das|das Haus, Akkusativ → das.
>Bu, sana bahsettiğim kitap. (bahsetmek: erzählen von)|Das ist das Buch, von dem ich dir erzählt habe.|von + Dativ → von dem.
#rel2|B1|Relativsätze 2|mit dem, für die, wo, was|b1-relativsatz
!Edat ilgi zamirinden önce gelir: der Stuhl, auf dem ich sitze. alles, etwas, nichts → was. Yer → wo.
?Der Kollege, mit ___ ich arbeite, ist nett.|dem|den|der|mit + Dativ; der → dem.
?Die Firma, für ___ ich arbeite, ist klein.|die|der|das|für + Akkusativ; die → die.
?Das ist alles, ___ ich weiß.|was|das|dass|alles'ten sonra was.
?Die Stadt, ___ ich geboren bin, liegt am Meer.|in der|in die|in dem|Wo? → Dativ; die Stadt → der.
=Der Bus, auf ___ wir warten, hat Verspätung.|den|warten auf + Akkusativ → den.
=Das ist das Café, ___ wir uns kennengelernt haben. (yer, tek sözcük)|wo|Yer → wo (in dem de olur, ama iki sözcük).
=Die Freunde, mit ___ ich reise, kommen aus Polen.|denen|mit + Dativ çoğul → denen.
=Es gibt nichts, ___ er nicht kann.|was|nichts'ten sonra was.
?Das ist die Frau, ___ Sohn mein Freund ist.|deren|dessen|der|Dişil sahip: deren.
?Der Mann, ___ Auto kaputt ist, wartet hier.|dessen|deren|den|Eril sahip: dessen.
=Das ist das Hotel, in ___ wir gewohnt haben.|dem|in + Dativ (nötr): dem.
>Birlikte çalıştığım kadın çok nazik.|Die Frau, mit der ich arbeite, ist sehr nett.|mit + Dativ dişil: der.
#als|B1|als oder wenn?|-diğinde: bir kez mi, hep mi?|
!als: geçmişte bir kez ya da tek dönem. wenn: tekrar eden, şimdiki ve gelecek. (immer) wenn = her -dığında.
?___ ich sechs war, kam ich in die Schule.|Als|Wenn|Wann|Geçmişte tek dönem → als.
?Immer ___ es schneite, bauten wir einen Schneemann.|wenn|als|wann|Tekrar (immer) → wenn.
?___ du nach Hause kommst, ruf mich an!|Wenn|Als|Wann|Gelecek → wenn.
?Ich war nervös, ___ ich den Führerschein gemacht habe.|als|wenn|wann|Geçmişte bir kez → als.
=Weißt du, ___ der Laden schließt? (ne zaman)|wann|Soru anlamı → wann.
=___ wir gestern ankamen, regnete es.|Als|Geçmişte bir kez → als.
=Jedes Mal, ___ ich ihn sah, lachte er.|wenn|Tekrar → wenn.
>Küçükken köyde yaşıyordum.|Als ich klein war, lebte ich auf dem Dorf.|Tek dönem → als; sonra hemen fiil.
?___ ich jung war, wohnte ich in Ankara.|Als|Wenn|Wann|Geçmişte bir kez/dönem: als.
?___ ich Zeit habe, besuche ich dich.|Wenn|Als|Wann|Şimdi/gelecek: wenn.
=Ich weiß nicht, ___ der Bus kommt. (ne zaman)|wann|Soru: wann.
>Okula başladığımda altı yaşındaydım.|Als ich in die Schule kam, war ich sechs.|Geçmişte tek seferlik: als.
#temps|B1|bevor, nachdem, während, seit, bis|Zaman yan cümleleri|
!bevor -meden önce · nachdem -dikten sonra (bir basamak eski zaman) · während -ken · seit(dem) -den beri · bis -e kadar · sobald -er -mez.
?___ du gehst, mach bitte das Licht aus!|Bevor|Nachdem|Seit|Gitmeden önce → bevor.
?___ er gegessen hatte, wusch er ab.|Nachdem|Bevor|Während|Önce yedi (hatte gegessen) → nachdem.
?___ ich koche, deckt sie den Tisch.|Während|Bis|Nachdem|Aynı anda → während.
?Warte hier, ___ ich zurückkomme!|bis|seit|während|-ene kadar → bis.
?___ ich hier wohne, schlafe ich besser.|Seit|Bis|Bevor|-den beri → seit(dem).
=___ ich zu Hause bin, rufe ich dich an. (olur olmaz)|Sobald|-er -mez → sobald.
=Nachdem ich den Test gemacht ___ , gehe ich nach Hause.|habe|Ana cümle Präsens → nachdem Perfekt ile.
>Uyumadan önce kitap okuyorum.|Bevor ich schlafe, lese ich ein Buch.|bevor … fiil sonda, sonra fiil.
?___ ich schlafe, lese ich ein Buch.|Bevor|Nachdem|Seit|Önce: bevor.
?___ wir essen, sehen wir fern.|Während|Bevor|Bis|Aynı anda: während.
=Wir warten, ___ der Regen aufhört. (-e kadar)|bis|Süre sonu: bis.
>Kahvaltı ettikten sonra işe gidiyorum.|Nachdem ich gefrühstückt habe, gehe ich zur Arbeit.|nachdem + daha önceki zaman.
#umzu|B1|um … zu und damit|Amaç: -mek için|b1-zuinfinitiv
!Özne aynıysa genellikle um … zu (damit de olur: Ich lerne viel, damit ich die Prüfung bestehe). Özne farklıysa yalnız damit. Amaç soran: Wozu?
?Ich spare, ___ ein Auto zu kaufen.|um|damit|für|Özne aynı, sonda zu + mastar → um.
?Ich spreche langsam, ___ du mich verstehst.|damit|um|dass|Özneler farklı → damit.
?Er fährt früh los, um pünktlich ___ .|anzukommen|zu ankommen|ankommt|Ayrılabilen fiil: an-zu-kommen.
?Sie lernt Deutsch, um in Österreich ___ .|zu studieren|studieren|studiert|um … zu + mastar.
=Wir machen das Fenster auf, ___ frische Luft reinkommt.|damit|Özneler farklı → damit.
=Ich gehe in die Stadt, ___ Schuhe zu kaufen.|um|um … zu.
>Formda kalmak için yüzüyorum.|Ich schwimme, um fit zu bleiben.|um … zu bleiben.
>Çocuklar uyusun diye sessiz konuşuyoruz.|Wir sprechen leise, damit die Kinder schlafen.|Özne farklı → damit, fiil sonda.
?Ich lerne viel, ___ die Prüfung zu bestehen.|um|damit|dass|Aynı özne → um … zu.
?Sie erklärt es langsam, ___ alle es verstehen.|damit|um|weil|Farklı özne → damit.
=Er spart Geld, um eine Reise ___ machen.|zu|um … zu + mastar.
>Almanca öğrenmek için kursa gidiyorum.|Ich gehe in einen Kurs, um Deutsch zu lernen.|Amaç, aynı özne: um … zu.
#doppel|B1|Doppelkonnektoren|entweder … oder, weder … noch|b1-konnektoren
!entweder … oder ya … ya · weder … noch ne … ne · sowohl … als auch hem … hem · nicht nur … sondern auch yalnız değil … aynı zamanda · zwar … aber gerçi … ama.
?Ich esse ___ Fleisch noch Fisch.|weder|entweder|sowohl|noch ile → weder.
?Wir fahren entweder heute ___ morgen.|oder|noch|und|entweder … oder.
?Sie spricht sowohl Türkisch ___ Deutsch.|als auch|sondern auch|noch|sowohl … als auch.
?Das Zimmer ist ___ klein, aber gemütlich.|zwar|weder|sowohl|zwar … aber.
=Er ist nicht nur klug, ___ auch fleißig.|sondern|nicht nur … sondern auch.
=Ich habe weder Zeit ___ Geld.|noch|weder … noch.
=___ du kommst jetzt, oder ich gehe allein.|Entweder|entweder … oder.
>Araba pahalı ama çok güvenli.|Das Auto ist zwar teuer, aber sehr sicher.|zwar fiilden sonra, aber virgülden sonra.
?___ Tom ___ Lisa kommen heute.|Sowohl … als auch|Weder … oder|Entweder … noch|İkisi de: sowohl … als auch.
?Er trinkt weder Kaffee ___ Tee.|noch|oder|und|weder … noch.
=Entweder wir gehen ins Kino ___ wir bleiben zu Hause.|oder|entweder … oder.
>Hem İngilizce hem Almanca konuşuyorum.|Ich spreche sowohl Englisch als auch Deutsch.|sowohl … als auch.
#je|B1|je … desto|Ne kadar … o kadar|b1-konnektoren
!Je + Komparativ … fiil sonda, desto/umso + Komparativ + fiil + özne.
?Je mehr du übst, ___ besser wirst du.|desto|als|wie|je … desto.
?Je ___ ich bin, desto ruhiger werde ich.|älter|alt|am ältesten|Komparativ gerekir.
?Je später es wird, desto ___ .|müder bin ich|ich bin müder|müder ich bin|desto + Komparativ + fiil + özne.
?Je schneller man fährt, desto ___ ist es.|gefährlicher|gefährlich|am gefährlichsten|Komparativ gerekir.
=___ länger ich warte, desto nervöser werde ich.|Je|je … desto.
=Je ___ das Wetter ist, desto voller ist das Schwimmbad. (gut)|besser|gut → besser.
=Je mehr Gäste kommen, umso ___ wird es. (laut)|lauter|umso = desto; Komparativ.
>Ne kadar çok okursam o kadar çok anlıyorum.|Je mehr ich lese, desto mehr verstehe ich.|Fiil ilk yarıda sonda, ikincide Komparativ'den sonra.
?Je älter er wird, ___ ruhiger wird er.|desto|als|so|je … desto.
?Je mehr ich lerne, desto mehr ___ ich.|weiß|ich weiß|wissen|desto + sıfat + fiil.
=Je früher wir losfahren, ___ besser. (desto/umso)|desto/umso|je … desto/umso.
>Ne kadar erken kalkarsan o kadar çok vaktin olur.|Je früher du aufstehst, desto mehr Zeit hast du.|je-cümlesinde fiil sonda, desto'dan sonra fiil hemen gelir.
#indem|B2|indem / dadurch, dass|nasıl? – -erek|
!indem = -erek/-arak (yöntem). Aynı anlam: dadurch, dass. Fiil sonda.
?Man lernt eine Sprache, ___ man viel spricht.|indem|sodass|damit|Yöntem: indem.
?Er hat abgenommen, ___ er jeden Tag läuft.|indem|obwohl|falls|Nasıl? → indem.
?Wir sparen Energie ___ , dass wir das Licht ausmachen.|dadurch|damit|davon|dadurch, dass = indem.
?Sie verbessert ihr Deutsch, indem sie jeden Tag Zeitung ___ .|liest|lesen|las|indem → fiil sonda.
?Wie kann man Geld sparen? – ___ man weniger einkauft.|Indem|Damit|Weil|Yöntem cevabı: Indem …
=Er beruhigte das Kind, ___ er ihm ein Lied sang.|indem|Yöntem: indem.
=Man schützt die Umwelt ___ , dass man weniger Auto fährt.|dadurch|dadurch, dass.
=Indem du früher ___ , hast du mehr Zeit. (aufstehen)|aufstehst|Yan cümlede ayrılabilir fiil bitişik: aufstehst.
>Her gün pratik yaparak gelişiyor. (o: er)|Er wird besser, indem er jeden Tag übt.|indem + fiil sonda.
>Erken yatarak sağlıklı kalıyorum.|Ich bleibe gesund, indem ich früh schlafen gehe.|indem: yöntem.
#ohnedass|B2|ohne dass / ohne … zu|-meden, -madan|
!Aynı özne: ohne … zu + mastar. Farklı özne: ohne dass + fiil sonda.
?Er ging, ___ sich zu verabschieden.|ohne|statt|um|-meden: ohne … zu.
?Sie hat das Auto genommen, ___ ich es wusste.|ohne dass|ohne|statt dass|Farklı özne → ohne dass.
?Er hat den Test gemacht, ohne vorher ___ .|zu lernen|lernen|gelernt|ohne … zu + mastar.
?Die Kinder spielten draußen, ohne dass es ihnen kalt ___ .|war|sein|ist zu|ohne dass → fiil sonda.
?Sie unterschrieb den Vertrag, ohne ihn ___ .|zu lesen|lesen|gelesen|ohne … zu.
=Er kam ins Zimmer, ohne ___ klopfen.|zu|ohne … zu.
=Ich habe das Problem gelöst, ohne ___ mir jemand geholfen hat.|dass|Farklı özne: ohne dass.
=Sie ging weg, ohne etwas ___ sagen.|zu|ohne … zu.
>Kahvaltı etmeden evden çıktı. (o: er)|Er verließ das Haus, ohne zu frühstücken.|Aynı özne: ohne … zu.
>Kimse fark etmeden gitti. (o: sie)|Sie ging, ohne dass es jemand merkte.|Farklı özne: ohne dass.
#stattdass|B2|statt dass / anstatt … zu|-ecek yerde|
!(an)statt … zu: aynı özne. (an)statt dass: farklı özne. Anlam: -ecek yerde, -mek yerine.
?___ zu lernen, sieht er fern.|Statt|Ohne|Um|-ecek yerde: statt … zu.
?Anstatt den Bus zu nehmen, ___ sie zu Fuß.|geht|gehen|zu gehen|Ana cümlede fiil normal.
?Er hat selbst gekocht, statt ___ seine Frau kocht.|dass|zu|ob|Farklı özne: statt dass.
?Statt mich ___ , hat er mir eine Nachricht geschrieben.|anzurufen|zu anrufen|anrufen|Ayrılabilir fiilde zu arada: anzurufen.
?Sie bleibt im Bett, anstatt zum Arzt ___ .|zu gehen|gehen|geht|anstatt … zu + mastar.
=Statt zu schlafen, ___ er die ganze Nacht. (lesen, Präsens)|liest|Ana cümlede normal çekim.
=Anstatt ___ ich das mache, machst du es. (farklı özne)|dass|anstatt dass.
=Statt Geld ___ sparen, kauft er neue Schuhe.|zu|statt … zu.
>Çalışmak yerine oyun oynuyor. (o: er)|Statt zu arbeiten, spielt er.|statt … zu, ana cümlede fiil ilk sırada.
>Taksi almak yerine yürüdük.|Statt ein Taxi zu nehmen, sind wir gelaufen.|statt … zu + mastar.
#sodass|B2|sodass / so …, dass|Sonuç bildiren yan cümle|
!sodass = bu yüzden (sonuç). so + sıfat …, dass = o kadar … ki. Fiil sonda.
?Es regnete stark, ___ das Spiel ausfiel.|sodass|damit|obwohl|Sonuç: sodass.
?Er war ___ müde, dass er sofort einschlief.|so|sehr|zu|so + sıfat …, dass.
?Der Film war so langweilig, ___ ich gegangen bin.|dass|sodass|als|so …, dass.
?Ich hatte Fieber, sodass ich nicht arbeiten ___ .|konnte|kann|können|sodass → fiil sonda.
?Die Straße war gesperrt, ___ wir einen Umweg fahren mussten.|sodass|damit|weil|Sonuç: sodass.
=Es war ___ kalt, dass der See gefroren ist.|so|so …, dass.
=Der Zug hatte Verspätung, ___ ich zu spät kam.|sodass|Sonuç: sodass.
=Sie sprach so leise, dass niemand sie ___ . (verstehen, geçmiş)|verstand|dass → fiil sonda.
>Çok yorgundum, o kadar ki hemen uyudum.|Ich war so müde, dass ich sofort eingeschlafen bin.|so …, dass.
>Kar yağdı, bu yüzden okullar kapandı.|Es schneite, sodass die Schulen geschlossen wurden.|sodass + fiil sonda.
#falls|B2|falls / sofern|Olur da …, … şartıyla|
!falls = olur da, eğer (olasılık). sofern = … şartıyla, … olduğu sürece. Fiil sonda. Kısa biçim: Sollte es regnen, … (= falls es regnet).
?___ es regnet, nehmen wir den Bus.|Falls|Obwohl|Damit|Olasılık: falls.
?Ich komme mit, ___ ich rechtzeitig fertig bin.|sofern|obwohl|sodass|Şart: sofern.
?___ du Hilfe brauchst, ruf mich an!|Falls|Ob|Als|Olur da …: falls.
?___ Sie Fragen haben, wenden Sie sich an uns.|Sollten|Sollen|Wollten|Resmî kısa koşul: Sollten Sie … haben.
?Falls der Zug Verspätung ___ , warte ich auf dich.|hat|haben|hätte zu|falls → fiil sonda.
=___ nichts dazwischenkommt, sind wir um acht da. (… şartıyla)|Sofern|Şart: sofern.
=Nimm einen Schirm mit, ___ es regnet. (olur da)|falls|Olasılık: falls.
=___ es morgen schneien, bleiben wir zu Hause. (sollen, kısa koşul)|Sollte|Sollte es … = falls es …
>Olur da geç kalırsam beni bekleme.|Falls ich zu spät komme, warte nicht auf mich.|falls + fiil sonda.
>Hava güzel olursa dışarıda yeriz. (sofern)|Sofern das Wetter schön ist, essen wir draußen.|sofern: şart.
#zumal|B2|zumal / da|Hele ki, madem|
!da = çünkü (bilinen sebep, çoğu zaman başta). zumal = hele ki, üstelik (ek sebep). Fiil sonda.
?___ ich krank bin, bleibe ich heute zu Hause.|Da|Denn|Zumal|Başta sebep cümlesi: da.
?Ich gehe nicht mit, ___ ich auch kein Geld habe. (üstelik / hele ki)|zumal|obwohl|denn|Ek sebep: zumal (hele ki, üstelik). denn olsaydı fiil sona gitmezdi.
?Da es spät ___ , gingen wir nach Hause.|war|wäre|sein|da → fiil sonda.
?Er sollte zum Arzt gehen, ___ er seit Tagen Fieber hat.|zumal|obwohl|damit|Ek ve güçlü sebep: zumal.
?___ der Laden geschlossen war, kauften wir nichts.|Da|Denn|Zumal|Başta: da.
=___ du schon da bist, kannst du mir helfen. (madem)|Da|da = madem/çünkü.
=Wir bleiben zu Hause, ___ es auch noch regnet. (hele ki)|zumal|zumal.
=Da sie keine Zeit ___ , sagte sie ab. (haben, geçmiş)|hatte|da → fiil sonda.
>Hava kötü olduğu için gezi iptal edildi. (da)|Da das Wetter schlecht war, wurde der Ausflug abgesagt.|da-cümlesi başta.
>Bu kitabı okumalısın, hele ki kısa.|Du solltest das Buch lesen, zumal es kurz ist.|zumal + fiil sonda.
#konzess|B2|Konzessivsätze|wenn auch, selbst wenn, auch wenn|
!obwohl = -diği hâlde. auch wenn / selbst wenn = -se bile. wenn auch = gerçi … ama. Ana cümle başta yan cümle varsa fiil hemen gelir.
?___ er reich ist, ist er nicht glücklich.|Obwohl|Falls|Damit|-diği hâlde: obwohl.
?Ich gehe heute joggen, ___ es regnet.|auch wenn|falls|weil|-se bile: auch wenn.
?Selbst wenn du dich beeilst, ___ du den Zug nicht mehr.|erreichst|du erreichst|erreichen|Yan cümle başta → ana cümlede fiil önce.
?Das Essen war gut, ___ etwas teuer.|wenn auch|obwohl auch|selbst|Kısa: wenn auch = gerçi … ama.
?___ sehr müde war, arbeitete sie weiter.|Obwohl sie|Trotzdem sie|Deshalb sie|obwohl + özne + fiil sonda. trotzdem ve deshalb ana cümle zarfıdır.
=___ wenn ich viel Geld hätte, würde ich hier wohnen bleiben. (bile)|Selbst/Auch|Selbst wenn / auch wenn.
=Sie kam zur Arbeit, ___ sie krank war. (-diği hâlde)|obwohl|obwohl.
=Er bestand die Prüfung, wenn ___ knapp. (gerçi)|auch|wenn auch: gerçi.
>Yorgun olmama rağmen sinemaya gittim.|Obwohl ich müde war, bin ich ins Kino gegangen.|obwohl-cümlesi başta, sonra fiil.
>Bana yardım etmesen bile bitireceğim.|Auch wenn du mir nicht hilfst, werde ich es schaffen.|auch wenn: -se bile.
#relwer|B2|Relativsätze mit wer, was, wo(r)-|Kim ki, ne ki|
!wer …, (der) … = kim ki. was: alles, nichts, etwas, das Beste ve bütün cümleden sonra. Edat + was → wo(r)-: worüber, womit.
?___ zu spät kommt, muss draußen warten.|Wer|Der|Was|Genel kişi: wer.
?Das ist das Schönste, ___ ich je gesehen habe.|was|das|wo|das Beste/Schönste + was.
?Er hat die Prüfung bestanden, ___ mich sehr freut.|was|das|wo|Bütün cümleye dönük: was.
?Es gibt nichts, ___ ich mehr hasse.|was|das|wo|nichts + was.
?Das ist etwas, ___ ich mich sehr freue.|worüber|was|über das|sich freuen über + was → worüber.
=___ A sagt, muss auch B sagen. (atasözü)|Wer|Wer …, (der) …
=Alles, ___ du sagst, stimmt.|was|alles + was.
=Sie hat mir geholfen, ___ ich ihr sehr dankbar bin. (für)|wofür|für + was → wofür.
>Sevdiğin her şeyi yapabilirsin.|Du kannst alles machen, was du magst.|alles + was.
>Çok çalışan başarılı olur.|Wer viel lernt, ist erfolgreich.|wer = kim ki.
@Kelimeler ve konuşma
#partikel|A2|Partikeln: denn, mal, doch, ja|Cümlenin tonunu veren küçük kelimeler|
!denn: soruda merak · mal: ricayı yumuşatır · doch: ısrar, teşvik · ja: şaşkınlık ya da bilinen şey · eigentlich: aslında. Vurgusuzdurlar, fiilden sonra gelirler.
?Was machst du ___ hier? Ich dachte, du bist krank! (şaşkın soru)|denn|mal|ja|Soruda merak ve şaşkınlık → denn.
?Komm ___ her, ich zeige dir etwas. (yumuşak rica)|mal|denn|ja|Ricayı yumuşatır → mal.
?Das ist ___ eine Überraschung! Schön, dass du da bist.|ja|denn|mal|Şaşkınlık bildiren cümle → ja.
?"Mal" in "Schau mal!" – was macht das Wort?|Die Bitte klingt freundlicher.|Die Bitte ist negativ.|Es ist eine Zeitangabe.|mal ricayı yumuşatır.
?Wie heißt du ___ ? (dostça merak)|denn|doch|ja|W-sorusunda merak → denn.
=Setz dich ___ ! Du stehst schon so lange. (teşvik)|doch/doch mal/ruhig/doch hin|Teşvik → doch.
=Können Sie mir ___ helfen? (yumuşatma)|mal/bitte/bitte mal|Ricayı yumuşatır → mal.
>Bir bakar mısın! (sana, yumuşak)|Schau bitte mal! / Schau mal bitte!|mal emri yumuşatır.
?Das ist ___ toll!|ja|denn|mal|Şaşkınlık/hayranlık: ja.
?Wo warst du ___ ?|denn|ja|doch|Soru içinde merak: denn.
=Ruf mich ___ an! (yumuşatma)|mal|Rica yumuşatma: mal.
>Gelsene!|Komm doch!|doch: teşvik eder.
#komposita|A2|Komposita|Haus + Tür = Haustür|
!Artikeli ve asıl anlamı son kelime verir: die Haustür bir kapıdır (die Tür). Araya -s-, -n- girebilir: Arbeitszimmer.
?das Haus + der Schlüssel = ___ Hausschlüssel|der|das|die|Son kelime: der Schlüssel.
?Was ist ein Kartoffelsalat?|ein Salat|eine Kartoffel|ein Gemüseladen|Asıl anlam son kelimede.
?die Arbeit + der Platz =|der Arbeitsplatz|die Arbeitplatz|der Arbeitplatz|Araya -s- girer; artikel der.
?Wo schläft man?|im Schlafzimmer|im Zimmerschlaf|im Schlafenzimmer|schlafen kökü + Zimmer.
=das Gemüse + die Suppe = die ___|Gemüsesuppe|Tek kelime, baş harf büyük.
=___ Kinderarzt (das Kind + der Arzt)|der|Son kelime: der Arzt.
=der Sommer + die Ferien = die ___|Sommerferien|Tek kelime yazılır.
=___ Zahnbürste (der Zahn + die Bürste)|die|Son kelime: die Bürste.
?das Brot + die Zeit = ___ Brotzeit|die|der|das|Bileşik kelimede artikel son kelimeden gelir.
?die Küche + der Tisch = ___ Küchentisch|der|die|das|Artikel son kelimeden: der Tisch → der Küchentisch.
=die Hand + die Tasche = die ___|Handtasche|Birleşik yazılır.
=das Auto + die Bahn = die ___|Autobahn|Son kelime: die Bahn.
#ableit|A2|Wörter bauen|-ung, -er, -in, -chen, un-|
!-er/-in yapan kişi · -ung eylemin adı · -chen küçültme (das, umlaut) · un- olumsuz · -los -sız · -bar -ebilir.
?Eine Frau, die Taxi fährt, ist Taxi___ .|fahrerin|fahrer|fahrung|Kadın → -erin.
?wohnen → die ___|Wohnung|Wohner|Wohnheit|Fiilden isim → -ung.
?das Haus → klein: das ___|Häuschen|Hauschen|Häuserchen|-chen + umlaut.
?ohne Arbeit = ___|arbeitslos|unarbeit|arbeitsbar|-sız → -los.
?Das Wasser kann man trinken. Es ist ___ .|trinkbar|trinklos|untrinken|-ebilir → -bar.
=nicht freundlich = ___|unfreundlich|un- olumsuz yapar.
=Er verkauft Brot. Er ist Ver___ . (verkaufen)|käufer|verkaufen → der Verkäufer.
=einladen → die ___|Einladung|Fiilden isim → -ung.
?freundlich → die ___|Freundlichkeit|Freundlichung|Freundschaft|-lich sıfat → -keit isim.
?lesen → das ___|Lesen|Lesung|Leser|Mastar isim olur: das Lesen.
=gesund → die ___|Gesundheit|-heit ile isim.
=Ein Mann, der lehrt, ist ein ___ .|Lehrer|-er ile meslek/kişi.
#zeitaus|A2|Zeitausdrücke|Ne sıklıkla, ne zaman?|
!Sıklık: immer > meistens > oft > manchmal > selten > nie. Gün parçası -s ile: morgens, abends. Zaman ifadesi başta olursa fiil 2. sırada kalır.
?Ich trinke ___ Kaffee, jeden Tag.|immer|nie|selten|Her gün = immer.
?Er war ___ in Spanien. Er kennt das Land nicht.|noch nie|immer|oft|Hiç gitmedi: noch nie.
?___ gehe ich schwimmen, vielleicht einmal im Monat.|Manchmal|Immer|Nie|Ara sıra: manchmal.
?Ich arbeite ___ , von 8 bis 12.|vormittags|nachts|abends|Öğleden önce: vormittags.
?___ habe ich Geburtstag. (yarından sonra)|Übermorgen|Vorgestern|Morgen|Yarından sonra: übermorgen.
?Ich habe ihn ___ gesehen, vor zwei Tagen.|vorgestern|übermorgen|morgen|İki gün önce: vorgestern.
?Wie ___ fährst du nach Hause? – Zweimal im Jahr.|oft|viel|lange|Sıklık sorusu: wie oft.
=Wir sehen uns ___ früh. (yarın sabah)|morgen|morgen früh: yarın sabah.
=Ich lerne ___ , nach der Arbeit. (akşamları)|abends|Her akşam: abends (küçük harf, -s).
=Sie kommt ___ zu spät. (nadiren)|selten|Nadiren: selten.
>Hafta sonları genellikle uzun uyurum.|Am Wochenende schlafe ich meistens lange.|Zaman başta → fiil 2. sırada.
>Haftada iki kez spor yapıyorum.|Ich mache zweimal pro Woche Sport.|Sıklık: zweimal pro Woche.
#hoeflich|A2|Höflich fragen und antworten|Kibar rica, teşekkür, özür|
!Kibar rica: Könnten Sie …? Würden Sie …? Hätten Sie …? Cevap: Gern. / Kein Problem. Teşekküre: Bitte. / Gern geschehen. Özür: Entschuldigung. / Tut mir leid.
?___ Sie mir bitte helfen?|Könnten|Konnten|Kann|Kibar rica: Könnten Sie …?
?Vielen Dank! – ___ !|Gern geschehen|Entschuldigung|Gute Besserung|Teşekküre cevap: Gern geschehen.
?___ , wo ist der Bahnhof?|Entschuldigung|Danke|Bitte schön|Yabancıya soru: Entschuldigung, …
?Ich habe deinen Geburtstag vergessen. ___ !|Tut mir leid|Kein Problem|Gern|Özür: Tut mir leid.
?___ Sie vielleicht einen Stift für mich?|Hätten|Hatten|Haben Sie|Kibar: Hätten Sie …?
?Darf ich das Fenster öffnen? – ___ , kein Problem.|Ja, gern|Nein, danke|Gute Reise|İzin vermek: Ja, gern.
?Ich bin krank. – Oh, ___ !|gute Besserung|guten Appetit|viel Glück|Hastaya: Gute Besserung!
=___ Sie bitte langsamer sprechen? (würden)|Würden|Würden Sie …? = kibar rica.
=Ich ___ gern einen Termin. (hätte)|hätte|Kibar istek: ich hätte gern.
=Darf ich ___ vorstellen? Das ist Frau Klein. (Sie)|Ihnen|vorstellen + Dativ: Ihnen.
>Pencereyi açabilir misiniz?|Könnten Sie das Fenster öffnen?|Könnten Sie + mastar sonda.
>Rahatsız ettiğim için özür dilerim.|Entschuldigen Sie die Störung.|Sabit kalıp.
@Yazı ve konuşma dili
#nvv|B2|Nomen-Verb-Verbindungen|zur Verfügung stellen, eine Entscheidung treffen|
!Resmî dilde isim + fiil: eine Entscheidung treffen (karar vermek), zur Verfügung stellen (sunmak), in Frage kommen (söz konusu olmak), Kritik üben (eleştirmek), einen Antrag stellen (başvuru yapmak), in Kraft treten (yürürlüğe girmek).
?Wir müssen bald eine Entscheidung ___ .|treffen|machen|geben|eine Entscheidung treffen.
?Die Firma stellt uns einen Raum zur ___ .|Verfügung|Hilfe|Nutzung|zur Verfügung stellen.
?Das neue Gesetz tritt im Januar in ___ .|Kraft|Gang|Frage|in Kraft treten.
?Er hat einen Antrag auf Wohngeld ___ .|gestellt|gemacht|gegeben|einen Antrag stellen.
?Diese Lösung kommt nicht in ___ .|Frage|Kraft|Gang|nicht in Frage kommen = söz konusu değil.
=Die Opposition ___ scharfe Kritik an dem Plan. (üben, Präsens)|übt|Kritik üben.
=Darf ich Ihnen eine Frage ___ ?|stellen|eine Frage stellen.
=Wir müssen das Problem in Angriff ___ . (ele almak)|nehmen|in Angriff nehmen.
>Bu konuda karar vermeliyiz.|Wir müssen in dieser Sache eine Entscheidung treffen.|eine Entscheidung treffen.
>Size bir oda tahsis ediyoruz.|Wir stellen Ihnen ein Zimmer zur Verfügung.|zur Verfügung stellen.
#argument|B2|Meinung und Argumentation|einerseits … andererseits|
!Görüş: Meiner Meinung nach …, Ich bin der Ansicht, dass … Karşılaştırma: einerseits … andererseits. Karşı çıkma: Das sehe ich anders. Sonuç: Zusammenfassend lässt sich sagen …
?___ Meinung nach ist das falsch.|Meiner|Mein|Meine|Meiner Meinung nach (Dativ).
?___ ist das Auto praktisch, andererseits ist es teuer.|Einerseits|Erstens|Zwar|einerseits … andererseits.
?Ich bin der ___ , dass wir mehr tun müssen.|Ansicht|Meinung nach|Sicht|der Ansicht sein, dass …
?Das sehe ich ___ . Ich bin nicht einverstanden.|anders|andere|anderes|Karşı çıkma: Das sehe ich anders.
?___ lässt sich sagen, dass beide Seiten recht haben.|Zusammenfassend|Andererseits|Meiner Meinung|Sonuç cümlesi: Zusammenfassend lässt sich sagen …
=Zwar ist die Wohnung klein, ___ sie ist günstig.|aber|zwar … aber.
=Ich stimme dir ___ . (katılıyorum)|zu|jemandem zustimmen.
=Ein wichtiges Argument ___ ist der Preis. (lehte)|dafür|dafür = lehte, dagegen = aleyhte.
>Bence bu iyi bir fikir.|Meiner Meinung nach ist das eine gute Idee.|Meiner Meinung nach + fiil hemen ardından.
>Bir yandan ucuz, öte yandan kalitesi kötü.|Einerseits ist es billig, andererseits ist die Qualität schlecht.|einerseits … andererseits, fiil hemen ardından.
#brief|B2|Formelle Briefsprache|Sehr geehrte …, Mit freundlichen Grüßen|
!Resmî mektup: Sehr geehrte Frau …, / Sehr geehrter Herr …, / Sehr geehrte Damen und Herren, … Mit freundlichen Grüßen. Kalıplar: Ich wende mich an Sie, weil … · Ich bitte um … · Für Rückfragen stehe ich gern zur Verfügung.
?Sehr ___ Herr Schmidt,|geehrter|geehrte|geehrtes|Herr → geehrter.
?Sehr geehrte Damen ___ Herren,|und|oder|mit|Sabit kalıp: Damen und Herren.
?Mit freundlichen ___|Grüßen|Grüße|Gruß|Sabit kapanış: Mit freundlichen Grüßen.
?Ich ___ mich an Sie, weil ich eine Frage habe.|wende|richte|frage|sich an jemanden wenden.
?Für Rückfragen stehe ich Ihnen gern zur ___ .|Verfügung|Hilfe|Frage|zur Verfügung stehen.
=Sehr ___ Frau Yılmaz,|geehrte|Frau → geehrte.
=Ich bitte ___ eine schnelle Antwort.|um|bitten um.
=Ich freue mich ___ Ihre Antwort.|auf|sich freuen auf (gelecek).
>Size bir şikâyetle yazıyorum.|Ich schreibe Ihnen wegen einer Beschwerde.|wegen + Genitiv.
>Cevabınızı bekliyorum.|Ich freue mich auf Ihre Antwort.|Resmî kapanış öncesi kalıp.
#modpart2|B2|Modalpartikeln B2|eben, halt, wohl, schon, eigentlich|
!eben/halt = öyle işte (değiştirilemez). wohl = herhalde. schon = merak etme / zaten. eigentlich = aslında, bu arada (soruda). bloß/nur = (uyarı) sakın.
?Das ist ___ so, da kann man nichts machen.|eben|wohl|eigentlich|Kabullenme: eben/halt.
?Er ist nicht da. Er ist ___ krank.|wohl|eben|bloß|Tahmin: wohl (herhalde).
?Keine Sorge, das wird ___ klappen.|schon|eben|bloß|Teselli: schon.
?Wie spät ist es ___ ? (bu arada)|eigentlich|eben|schon|Soruda konu açma: eigentlich.
?Mach das ___ nicht noch einmal!|bloß|schon|wohl|Uyarı: bloß/nur.
=Dann nehmen wir ___ den nächsten Bus. (öyle işte)|halt/eben|Kabullenme (güney Almanca): halt.
=Was machst du ___ beruflich? (bu arada)|eigentlich|eigentlich: konuya ilgi.
=Das wird ___ stimmen. (herhalde)|wohl|Tahmin: wohl.
>Endişelenme, o gelir.|Keine Sorge, er kommt schon.|Teselli: schon.
>Bu arada nerelisin?|Woher kommst du eigentlich?|eigentlich: soruda yumuşak merak.
`;
window.SORU_GRUP = []; window.SORU_KONU = [];
(function () {
  let g = '', k = null;
  for (const l of SORU_RAW.trim().split('\n')) {
    const c = l[0], p = l.slice(1).split('|');
    if (c === '@') { g = p[0]; SORU_GRUP.push(g); }
    else if (c === '#') { k = { id: p[0], lvl: p[1], ad: p[2], tr: p[3], ders: p[4] || '', g, kural: '', q: [] }; SORU_KONU.push(k); }
    else if (c === '!') k.kural = l.slice(1);
    else if (c === '?') k.q.push({ t: 'sec', q: p[0], a: [p[1]], o: p.slice(1, -1), n: p[p.length - 1] });
    else if (c === '=') k.q.push({ t: 'yaz', q: p[0], a: p[1].split('/'), n: p[2] });
    else if (c === '>') k.q.push({ t: 'kur', q: p[0], a: p[1].split(' / '), n: p[2] });
  }
})();
let SORU_MAP = null;
/* Metni düzeltilen soruların eski kimliği: ilerleme kaybolmasın (yeni kimlik → eski kimlik). Denetim düzeltmeleri, Aralık 2026. */
const SORU_ESKI = {"g11xk2yj":"g1co5ptn","g10zlzxp":"g1s0tu5","g11d3kjp":"g7trydx","gbaa8xk":"g12yl79e","g1jtyxhy":"guvnk2w","gryf23x":"g1eb6cmt","g5ywlhc":"g1880b33","gz4w4sg":"g18sce9s","g19nw9tt":"g1yscvyh","gzkfv0":"gxhqbjm"};
/* Soru kimliği metinden üretilir: araya soru eklemek eski ilerlemeyi bozmaz */
function soruMap() {
  if (!SORU_MAP) { SORU_MAP = {}; for (const k of SORU_KONU) for (const q of k.q) { q.k = k; const id = 'g' + hash(k.id + '|' + q.t + '|' + q.q + '|' + q.a[0]); q.id = SORU_ESKI[id] || id; SORU_MAP[q.id] = q; } }
  return SORU_MAP;
}
/* S.soru[id] = { k: doğru, w: yanlış, s: son cevap (1/0) } */
const soruSt = id => (S.soru || {})[id];
function soruStat(list) { let n = 0, ok = 0, seen = 0; soruMap(); for (const k of list) for (const q of k.q) { n++; const s = soruSt(q.id); if (s) { seen++; if (s.s) ok++; } } return { n, ok, seen }; }
const soruYanlis = () => { const m = soruMap(); return Object.keys(S.soru || {}).filter(id => m[id] && !S.soru[id].s); };
let soruLvl = '', soruT = null;
const soruKonular = () => SORU_KONU.filter(k => k.lvl === soruLvl);

function viewSoru() {
  if (!soruLvl) soruLvl = ['A1', 'A2', 'B1', 'B2'].includes(S.settings.level) ? S.settings.level : 'A1';
  const all = soruStat(SORU_KONU), ks = soruKonular(), st = soruStat(ks), yan = soruYanlis().length;
  return secHead('Soru bankası', `Gramer · ${SORU_KONU.length} konu, ${all.n} soru · ${all.ok} doğru`)
    + pills('data-sorulvl', ['A1', 'A2', 'B1', 'B2'].map(x => [x, x]), soruLvl)
    + `<section class="sheet stack" style="gap:10px"><div class="row" style="justify-content:space-between"><b>${soruLvl}</b><span class="muted small">${st.ok} / ${st.n} doğru</span></div><div class="meter" aria-hidden="true"><i style="width:${Math.round(100 * st.ok / (st.n || 1))}%"></i></div>
      <button class="btn primary wide" data-sorugo="mix">🎲 ${soruLvl} karışık test · 20 soru</button>
      ${yan ? `<button class="btn wide" data-sorugo="wrong">↺ Yanlışlarım · ${yan} soru</button>` : ''}</section>`
    + SORU_GRUP.map(g => { const l = ks.filter(k => k.g === g); return l.length ? `<div class="ssec">${esc(g)}</div><div class="lrows">${l.map(k => { const s = soruStat([k]); return `<button class="lrow" data-sorugo="${k.id}"><span><b lang="de">${esc(k.ad)}</b><br><span class="muted small">${esc(k.tr)}</span></span><span class="muted small" style="white-space:nowrap">${s.ok === s.n ? '✅' : `${s.ok} / ${s.n}`} ${CHEV}</span></button>`; }).join('')}</div>` : ''; }).join('');
}
function soruBasla(w) {
  const m = soruMap(); let ids, ad, kural = '', ders = '';
  if (w === 'mix') {
    // Az görülen ve yanlış yapılan sorular önce
    const p = q => { const s = soruSt(q.id); return !s ? 1 : s.s ? 2 : 0; };
    const l = soruKonular().flatMap(k => k.q); ids = shuffle(l).sort((a, b) => p(a) - p(b)).slice(0, 20).map(q => q.id); shuffle(ids); ad = soruLvl + ' karışık test';
  } else if (w === 'wrong') { ids = shuffle(soruYanlis()).slice(0, 20); ad = 'Yanlışlarım'; }
  else { const k = SORU_KONU.find(x => x.id === w); if (!k) return; ids = shuffle(k.q.map(q => q.id)); ad = k.ad; kural = k.kural; ders = k.ders; }
  if (!ids.length) { toast('Yanlış sorun kalmadı, tebrikler!'); tab = 'soru'; render(); return; }
  sess = null; quiz = null;
  soruT = { w, ad, kural, ders, ids, i: 0, ok: 0, wrong: [] };
  soruHazir(); tab = 'sorut'; render(); $('#main').scrollTop = 0;
}
function soruHazir() {
  const T = soruT, q = soruMap()[T.ids[T.i]]; T.done = false; T.not = ''; T.sel = null; T.built = []; T.txt = ''; T.opts = [];
  if (!q) return;
  if (q.t === 'sec') T.opts = shuffle(q.o.slice());
  if (q.t === 'kur') { const w = qWords(q.a[0]); let n = 0; do { T.opts = shuffle(w.slice()); } while (T.opts.join(' ') === q.a[0] && ++n < 8); T.built = [T.opts.indexOf(w[0])]; } // ilk kelime verilir: tek doğru dizilim kalsın
}
const soruNorm = x => x.normalize('NFC').replace(/[.,!?;:„“"…]/g, ' ').replace(/\s+/g, ' ').trim();
const soruDuz = x => x.toLocaleLowerCase('de').replace(/ae|ä/g, 'a').replace(/oe|ö/g, 'o').replace(/ue|ü/g, 'u').replace(/ß/g, 'ss');
/* Yazılan cevap. Gramer ile yazım ayrı değerlendirilir:
   - İsimler büyük harfle yazılır (viele Äpfel): küçük yazılırsa yanlış sayılır ve "yazım" notu verilir.
   - Sie/sie gibi anlamı değiştiren büyük-küçük harf farkı yanlış sayılır.
   - Almanca klavyesi olmayanlar için ae/oe/ue/ss kabul edilir ama doğru yazım gösterilir; eski yazım (wieviel) de kabul edilip düzeltilir. */
const SORU_ESKI_YAZIM = { wieviel: 'wie viel' };
function soruYazKontrol(q, v) {
  const n = soruNorm(v), ac = x => x.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue').replace(/ß/g, 'ss');
  const bas = /^\s*___/.test(q.q), sert = (/^(Sie|sie|Ihr|ihr|Ihnen|ihnen)$/.test(q.a[0]) || /büyük harf/.test(q.n)) && !bas;
  const eski = SORU_ESKI_YAZIM[n.toLowerCase()], y0 = eski || n;
  for (const a of q.a) {
    if (soruNorm(a) === y0) return { ok: true, not: eski ? `Eski yazım: güncel biçim „${eski}“.` : '' };
    const x = ac(soruNorm(a)), y = ac(y0);
    if (x === y) return { ok: true, not: `ae/oe/ue/ss kabul edildi; doğru yazım: „${a}“.` };
    if (x.toLowerCase() !== y.toLowerCase()) continue;
    if (sert) return { ok: false, not: 'Büyük/küçük harf burada anlamı değiştirir (Sie = siz, sie = o/onlar).' };
    // İsim büyük harf kuralı: cevaptaki büyük harfli sözcük (cümle başı değilse) küçük yazılmışsa
    const aw = soruNorm(a).split(' '), yw = y0.split(' ');
    const isim = aw.some((w, i) => /^[A-ZÄÖÜ]/.test(w) && !(bas && i === 0) && yw[i] && /^[a-zäöü]/.test(yw[i]));
    if (isim) return { ok: false, not: 'Gramer doğru, ama yazım yanlış: Almancada isimler büyük harfle başlar.' };
    return { ok: true, not: '' };
  }
  return { ok: false, not: '' };
}
const soruYazDogru = (q, v) => soruYazKontrol(q, v).ok;
function soruDolu(q) {
  if (q.t === 'kur' || !q.q.includes('___')) return q.a[0];
  const par = q.a[0].split(' … '); let i = 0;
  if ((q.q.match(/___/g) || []).length !== par.length) return q.q.replace('___', q.a[0]).replace(/ ([.,!?])/g, '$1');
  return q.q.replace(/___/g, () => par[i++]).replace(/ ([.,!?])/g, '$1');
}
/* Seslendirme için: dolu cümle, parantez içi Türkçe ipuçları olmadan */
const soruSes = q => /→|=/.test(q.q) ? q.a[0] : soruDolu(q).replace(/\s*\([^)]*\)/g, '').replace(/\s*–\s*/g, ' ').replace(/ ([.,!?])/g, '$1').trim();
function soruCevap(v) {
  const T = soruT; if (!T || T.done) return;
  const q = soruMap()[T.ids[T.i]]; let ok;
  if (q.t === 'sec') { T.sel = v; ok = T.opts[v] === q.a[0]; }
  else if (q.t === 'yaz') { if (!v.trim()) return; T.txt = v; const r = soruYazKontrol(q, v); ok = r.ok; T.not = r.not; }
  else { if (T.built.length < T.opts.length) return; const u = soruNorm(T.built.map(i => T.opts[i]).join(' ')).toLowerCase(); ok = q.a.some(a => soruNorm(a).toLowerCase() === u); }
  T.done = true; T.dogru = ok; if (ok) T.ok++; else T.wrong.push(q.id);
  if (!S.soru) S.soru = {}; const s = S.soru[q.id] || (S.soru[q.id] = { k: 0, w: 0, s: 0 }); s[ok ? 'k' : 'w']++; s.s = ok ? 1 : 0;
  markAct(); save(); render();
  const b = $('#soruNext'); if (b) { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); }
}
function soruIleri() { const T = soruT; if (!T || !T.done) return; T.i++; if (T.i < T.ids.length) soruHazir(); render(); $('#main').scrollTop = 0; const i = $('#soruIn'); if (i) i.focus({ preventScroll: true }); }
function viewSoruT() {
  const T = soruT; if (!T) { tab = 'soru'; return viewSoru(); }
  const n = T.ids.length, m = soruMap();
  const top = `<div class="sbar"><button class="iconbtn" data-tab="soru" aria-label="Testi bitir">${ICON.close}</button><div class="meter" aria-hidden="true"><i style="width:${Math.round(100 * Math.min(T.i, n) / n)}%"></i></div><span class="cnt">${Math.min(T.i + 1, n)} / ${n}</span></div>`;
  const dersBtn = T.ders ? `<button class="btn wide" data-soruders="${T.ders}">Konu anlatımını aç</button>` : '';
  if (T.i >= n) {
    const nx = SORU_KONU[SORU_KONU.findIndex(k => k.id === T.w) + 1];
    return top + `<section class="sheet stack"><h3>${esc(T.ad)} · bitti</h3>
      <div class="today"><div class="${T.ok === n ? 'n-rev' : ''}"><strong>${T.ok} / ${n}</strong><span>doğru</span></div><div class="n-rev"><strong>%${Math.round(100 * T.ok / n)}</strong><span>başarı</span></div><div class="${T.wrong.length ? 'n-learn' : ''}"><strong>${T.wrong.length}</strong><span>yanlış</span></div></div>
      ${T.wrong.length ? `<div class="qwrong"><div class="lang">Tekrar bak</div>${T.wrong.map(id => `<div class="qwr"><b lang="de">${esc(soruDolu(m[id]))}</b><span>${esc(m[id].n)}</span></div>`).join('')}</div>` : '<p class="muted" style="margin:0">Hepsi doğru, tebrikler!</p>'}
      ${T.wrong.length ? '<button class="btn primary wide" data-sorugo="wrong">Yanlışlarımı çöz</button>' : T.w !== 'mix' && T.w !== 'wrong' && nx ? `<button class="btn primary wide" data-sorugo="${nx.id}">Sıradaki: ${esc(nx.ad)}</button>` : ''}
      <button class="btn wide" data-sorugo="${T.w}">Yeniden çöz</button>${dersBtn}<button class="btn wide" data-tab="soru">Konulara dön</button></section>`;
  }
  const q = m[T.ids[T.i]], tek = T.w === q.k.id;
  let body;
  if (q.t === 'sec') {
    body = `<div class="lang">Doğru olanı seç</div><div class="prompt" lang="de">${esc(q.q)}</div><div class="qopts">${T.opts.map((o, i) => `<button class="qopt${T.done ? (o === q.a[0] ? ' good' : i === T.sel ? ' bad' : '') : ''}" data-soruopt="${i}" ${T.done ? 'disabled' : ''} lang="de">${esc(o)}</button>`).join('')}</div>`;
  } else if (q.t === 'yaz') {
    body = `<div class="lang">Boşluğu doldur</div><div class="prompt" lang="de">${esc(q.q)}</div>
      <form id="soruForm" class="stack" style="gap:10px"><input id="soruIn" type="text" lang="de" aria-label="Cevabın" placeholder="Cevabın" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(T.txt)}" ${T.done ? 'disabled' : ''} class="soruin${T.done ? (T.dogru ? ' good' : ' bad') : ''}">
      ${T.done ? '' : `<button class="btn primary wide">Kontrol et</button>`}</form>`;
  } else {
    const used = new Set(T.built);
    body = `<div class="lang">Cümleyi kur · ilk sözcük verildi</div><div class="prompt">${esc(q.q)}</div>
      <div class="qline${T.done ? (T.dogru ? ' good' : ' bad') : ''}" aria-label="Senin cümlen">${T.built.map((k, j) => `<button class="qchip in" data-sorurm="${j}" ${T.done || !j ? 'disabled' : ''} lang="de">${esc(T.opts[k])}</button>`).join('')}</div>
      <div class="qbank">${T.opts.map((w, k) => `<button class="qchip" data-soruadd="${k}" ${used.has(k) || T.done ? 'disabled' : ''} lang="de">${esc(w)}</button>`).join('')}</div>
      ${T.done ? '' : `<button class="btn primary wide" data-sorukur="1" ${T.built.length < T.opts.length ? 'disabled' : ''}>Kontrol et</button>`}`;
  }
  const umlaut = T.done && !T.dogru && !T.not && q.t === 'yaz' && q.a.some(a => soruDuz(a) === soruDuz(soruNorm(T.txt)));
  const fb = T.done ? `<div class="qfb ${T.dogru ? 'good' : 'bad'}"><b>${T.dogru ? 'Doğru!' : 'Doğrusu:'}</b> <span lang="de">${esc(T.dogru && q.t === 'sec' ? '' : soruDolu(q))}</span></div>
      <p style="margin:0"><b>Neden?</b> ${esc(q.n)}${umlaut ? ' <b>Harfler doğru; büyük/küçük harfe ve ä, ö, ü, ß işaretlerine dikkat.</b>' : ''}${T.not ? ` <b>${esc(T.not)}</b>` : ''}</p>
      <div class="row" style="gap:8px">${canSpeak() ? `<button class="btn" data-say="${esc(soruSes(q))}">${ICON.play} Dinle</button>` : ''}<button class="btn primary" id="soruNext" data-sorunext="1" style="flex:1">${T.i + 1 < n ? 'Sonraki' : 'Sonuç'}</button></div>${typeof hataBtn === 'function' ? hataBtn('soru', q.id, q.k.id + ' · ' + q.q + ' → ' + q.a[0]) : ''}` : '';
  return top + `<section class="sheet stack"><span class="chip" style="align-self:flex-start" lang="de">${esc(q.k.lvl)} · ${esc(q.k.ad)}</span>${body}${fb}</section>
    <details class="how"${tek && !T.i && !T.done ? ' open' : ''}><summary>Kural</summary><p style="margin:8px 0 0">${esc(q.k.kural)}</p></details>`;
}
/* index.html'deki tıklama yöneticisi çağırır; işlediyse true döner */
function soruClick(t) {
  const d = t.dataset, T = soruT;
  if (d.sorulvl) { soruLvl = d.sorulvl; render(); return true; }
  if (d.sorugo) { soruBasla(d.sorugo); return true; }
  if (d.soruopt !== undefined) { soruCevap(+d.soruopt); return true; }
  if (d.soruadd !== undefined) { if (T && !T.done && !T.built.includes(+d.soruadd)) { T.built.push(+d.soruadd); render(); } return true; }
  if (d.sorurm !== undefined) { if (T && !T.done) { if (+d.sorurm) T.built.splice(+d.sorurm, 1); render(); } return true; }
  if (d.soruders) { lesson = { id: d.soruders, ans: {}, checked: false }; learnSub = 'grammar'; reader = null; tab = 'read'; render(); $('#main').scrollTop = 0; return true; }
  if (d.sorukur) { soruCevap(); return true; }
  if (d.sorunext) { soruIleri(); return true; }
  return false;
}
document.addEventListener('submit', e => { if (e.target.id !== 'soruForm') return; e.preventDefault(); const i = $('#soruIn'); if (i) soruCevap(i.value); });
