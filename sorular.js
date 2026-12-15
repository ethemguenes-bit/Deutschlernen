// "Soru bankası": A1–B1 gramer soruları. Sorular, açıklamalar ve konu düzeni bu uygulama için yazıldı; hiçbir kitaptan alınmadı.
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
#satz|A1|Wortstellung|Fiil hep 2. sırada|a1-satzbau
!Başa zaman ya da yer gelince özne fiilin arkasına geçer: Heute gehe ich … Sıra: zaman, sonra yer.
?Am Montag ___ zum Zahnarzt.|gehe ich|ich gehe|gehen ich|Başta zaman var: fiil 2., özne 3. sırada.
?Welcher Satz ist richtig?|Morgen fahre ich nach Köln.|Morgen ich fahre nach Köln.|Morgen nach Köln ich fahre.|Fiil 2. sırada olmalı.
?Welcher Satz ist richtig?|Ich arbeite heute zu Hause.|Ich heute arbeite zu Hause.|Ich arbeite zu Hause heute.|Önce zaman (heute), sonra yer (zu Hause).
>Bazen parkta oturuyoruz.|Manchmal sitzen wir im Park.|Manchmal 1., fiil 2. sırada.
>Yazın Türkiye'ye uçuyorum.|Im Sommer fliege ich in die Türkei.|Zaman başta, fiil 2. sırada.
>Saat onda ofiste bir toplantım var.|Um zehn Uhr habe ich im Büro eine Besprechung. / Um zehn Uhr habe ich eine Besprechung im Büro.|Saat başta: fiil hemen arkasından gelir.
=Heute Abend ___ wir Pizza. (essen)|essen|wir → essen, 2. sırada.
=Jeden Tag ___ er Zeitung. (lesen)|liest|er liest, 2. sırada.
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
@İsim, artikel ve hâller
#plural|A1|Plural|İsimlerin çoğulu|
!Çoğul artikeli hep die. Ekler: -e, -er, -(e)n, -s ya da eksiz; bazen ünlüye umlaut gelir. İsmi çoğuluyla ezberle.
?ein Kind – zwei ___|Kinder|Kinds|Kinden|das Kind → die Kinder.
?ein Auto – drei ___|Autos|Autoen|Auto|Ünlüyle biten yabancı kelime → -s.
?ein Stuhl – vier ___|Stühle|Stuhls|Stühlen|der Stuhl → die Stühle.
?eine Wohnung – zwei ___|Wohnungen|Wohnunge|Wohnungs|-ung → -ungen, hep.
=ein Apfel – viele ___|Äpfel|Yalnız umlaut: die Äpfel.
=eine Lehrerin – zwei ___|Lehrerinnen|-in → -innen.
=ein Buch – fünf ___|Bücher|das Buch → die Bücher.
=ein Lehrer – zwei ___|Lehrer|-er ile bitenler çoğulda genelde değişmez.
#artikel|A1|Artikel|der / ein / kein|a1-artikel
!İlk kez söz edilen → ein/eine, bilinen → der/die/das. Meslekte ve malzemede artikel yok: Ich bin Koch.
?Da steht ein Mann. ___ Mann wartet auf den Bus.|Der|Ein|Das|Artık biliniyor → belirli artikel.
?Das ist ___ Lampe.|eine|ein|einen|die Lampe → eine.
?Meine Tante ist ___ .|Ärztin|eine Ärztin|die Ärztin|Meslek söylerken artikel kullanılmaz.
?Ist das ein Hotel? – Nein, das ist ___ Hotel, das ist eine Schule.|kein|nicht|keine|das Hotel → kein.
?Ich trinke morgens ___ .|Kaffee|einen der Kaffee|das Kaffee|Genel olarak içecek: artikelsiz.
=Hier ist ein Brief. ___ Brief ist für dich.|Der/Dieser|der Brief, artık biliniyor.
=In der Küche steht ___ Kühlschrank.|ein/der/kein|der Kühlschrank → ein (Nominativ).
=Wir haben ___ Kinder. (yok)|keine|Çoğul → keine.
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
#pdat|A2|Präpositionen mit Dativ|aus, bei, mit, nach, seit, von, zu|a2-dativ
!Bu yedi edat hep Dativ ister: aus, bei, mit, nach, seit, von, zu. zu + der → zur, zu + dem → zum, bei + dem → beim, von + dem → vom.
?Sie kommt ___ der Schweiz.|aus|von|nach|Ülke, köken → aus.
?Ich wohne noch ___ meinen Eltern.|bei|mit|zu|Birinin yanında, evinde → bei.
?Er fährt ___ dem Auto zur Arbeit.|mit|bei|von|Araç → mit.
?Das Geschenk ist ___ meiner Tante.|von|aus|bei|Kimden → von.
=Ich gehe ___ Arzt. (zu + dem)|zum|zu + dem = zum.
=Seit ein___ Woche habe ich Husten. (ek)|er|seit + Dativ; eine → einer.
=Nach d___ Essen schlafe ich. (das; ek)|em|nach + Dativ; das → dem.
>Kız arkadaşımla sinemaya gidiyorum.|Ich gehe mit meiner Freundin ins Kino. / Ich gehe ins Kino mit meiner Freundin.|mit + Dativ: meiner Freundin.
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
#refldat|B1|Reflexiv im Dativ|Ich wasche mir die Hände|a2-reflexiv
!Cümlede ayrı bir Akkusativ nesne varsa dönüşlü zamir Dativ olur: Ich wasche mich, ama: Ich wasche mir die Hände.
?Ich putze ___ die Zähne.|mir|mich|sich|die Zähne Akkusativ → mir.
?Hast du ___ schon angezogen?|dich|dir|sich|Başka nesne yok → dich.
?Zieh ___ eine Jacke an!|dir|dich|sich|eine Jacke Akkusativ → dir.
?Das kann ich ___ nicht leisten.|mir|mich|sich|sich etwas leisten → Dativ.
=Ich habe ___ den Arm gebrochen.|mir|den Arm Akkusativ → mir.
=Kannst du ___ das vorstellen?|dir|sich etwas vorstellen → Dativ.
=Er kämmt ___ die Haare.|sich|3. kişide hep sich.
=Wünschst du ___ etwas zum Geburtstag?|dir|sich etwas wünschen → Dativ.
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
#kon2|B1|Konjunktiv II: Formen|wäre, hätte, würde, könnte|b1-konjunktiv2
!sein → wäre, haben → hätte, können → könnte, müssen → müsste; öteki fiiller würde + mastar.
?Ich ___ gern mehr Zeit.|hätte|hatte|wäre|Dilek → hätte, umlautlu.
?___ du mir bitte helfen?|Könntest|Konntest|Kannte|Kibar rica → könntest.
?Was ___ du an meiner Stelle machen?|würdest|wurdest|wirst|würde + mastar.
?Wenn du mitkommen könntest, ___ das toll!|wäre|ist|hätte|Varsayım → wäre.
=Ich ___ gern in Wien leben. (-ardım)|würde|würde + mastar.
=Wir ___ gern zwei Kaffee. (haben, kibar)|hätten|Kibar sipariş: hätten gern.
=Du ___ mehr schlafen. (sollen, tavsiye)|solltest|Tavsiye → solltest.
>Biraz daha yavaş konuşabilir misiniz?|Könnten Sie bitte etwas langsamer sprechen?|Kibar rica: könnten Sie … mastar sonda.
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
#ob|B1|Indirekte Fragen|Wissen Sie, ob …?|
!Soru sözcüğü varsa o kalır, yoksa ob gelir. Fiil sonda: Wissen Sie, wo die Post ist?
?Ich weiß nicht, ___ er heute kommt. (gelip gelmediği)|ob|dass|wenn|Evet/hayır sorusu → ob.
?Können Sie mir sagen, wo ___ ?|der Bahnhof ist|ist der Bahnhof|der Bahnhof|Dolaylı soruda fiil sonda.
?Sie fragt, ___ das Museum öffnet. – Um zehn.|wann|ob|dass|Cevap zaman → wann.
?Weißt du, ___ wir eingeladen sind? – Ja, das stimmt.|ob|was|wer|ja/nein cevabı → ob.
=Ich möchte wissen, ___ das kostet. – 20 Euro.|was/wie viel/wieviel|Fiyat → was, wie viel.
=Er fragt, ___ ich Kinder habe. (var mı, yok mu)|ob|Evet/hayır sorusu → ob.
>Doktorun ne zaman geldiğini biliyor musun?|Weißt du, wann der Arzt kommt?|wann … fiil sonda.
>Bana burada park edip edemeyeceğimi söyleyebilir misiniz?|Können Sie mir sagen, ob ich hier parken darf?|ob … mastar, en sonda modal fiil.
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
#umzu|B1|um … zu und damit|Amaç: -mek için|b1-zuinfinitiv
!İki tarafta özne aynıysa um … zu, farklıysa damit. Amaç soran: Wozu?
?Ich spare, ___ ein Auto zu kaufen.|um|damit|für|Özne aynı, sonda zu + mastar → um.
?Ich spreche langsam, ___ du mich verstehst.|damit|um|dass|Özneler farklı → damit.
?Er fährt früh los, um pünktlich ___ .|anzukommen|zu ankommen|ankommt|Ayrılabilen fiil: an-zu-kommen.
?Sie lernt Deutsch, um in Österreich ___ .|zu studieren|studieren|studiert|um … zu + mastar.
=Wir machen das Fenster auf, ___ frische Luft reinkommt.|damit|Özneler farklı → damit.
=Ich gehe in die Stadt, ___ Schuhe zu kaufen.|um|um … zu.
>Formda kalmak için yüzüyorum.|Ich schwimme, um fit zu bleiben.|um … zu bleiben.
>Çocuklar uyusun diye sessiz konuşuyoruz.|Wir sprechen leise, damit die Kinder schlafen.|Özne farklı → damit, fiil sonda.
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
/* Soru kimliği metinden üretilir: araya soru eklemek eski ilerlemeyi bozmaz */
function soruMap() {
  if (!SORU_MAP) { SORU_MAP = {}; for (const k of SORU_KONU) for (const q of k.q) { q.k = k; q.id = 'g' + hash(k.id + '|' + q.t + '|' + q.q + '|' + q.a[0]); SORU_MAP[q.id] = q; } }
  return SORU_MAP;
}
/* S.soru[id] = { k: doğru, w: yanlış, s: son cevap (1/0) } */
const soruSt = id => (S.soru || {})[id];
function soruStat(list) { let n = 0, ok = 0, seen = 0; soruMap(); for (const k of list) for (const q of k.q) { n++; const s = soruSt(q.id); if (s) { seen++; if (s.s) ok++; } } return { n, ok, seen }; }
const soruYanlis = () => { const m = soruMap(); return Object.keys(S.soru || {}).filter(id => m[id] && !S.soru[id].s); };
let soruLvl = '', soruT = null;
const soruKonular = () => SORU_KONU.filter(k => k.lvl === soruLvl);

function viewSoru() {
  if (!soruLvl) soruLvl = ['A1', 'A2', 'B1'].includes(S.settings.level) ? S.settings.level : 'A1';
  const all = soruStat(SORU_KONU), ks = soruKonular(), st = soruStat(ks), yan = soruYanlis().length;
  return secHead('Soru bankası', `Gramer · ${SORU_KONU.length} konu, ${all.n} soru · ${all.ok} doğru`)
    + pills('data-sorulvl', ['A1', 'A2', 'B1'].map(x => [x, x]), soruLvl)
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
  const T = soruT, q = soruMap()[T.ids[T.i]]; T.done = false; T.sel = null; T.built = []; T.txt = ''; T.opts = [];
  if (!q) return;
  if (q.t === 'sec') T.opts = shuffle(q.o.slice());
  if (q.t === 'kur') { const w = qWords(q.a[0]); let n = 0; do { T.opts = shuffle(w.slice()); } while (T.opts.join(' ') === q.a[0] && ++n < 8); T.built = [T.opts.indexOf(w[0])]; } // ilk kelime verilir: tek doğru dizilim kalsın
}
const soruNorm = x => x.normalize('NFC').replace(/[.,!?;:„“"…]/g, ' ').replace(/\s+/g, ' ').trim();
const soruDuz = x => x.toLocaleLowerCase('de').replace(/ae|ä/g, 'a').replace(/oe|ö/g, 'o').replace(/ue|ü/g, 'u').replace(/ß/g, 'ss');
/* Yazılan cevap: büyük/küçük harf yalnız Sie–sie gibi anlam değişince önemli; ae/oe/ue/ss yazımı kabul edilir */
function soruYazDogru(q, v) {
  const n = soruNorm(v), ac = x => x.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue').replace(/ß/g, 'ss');
  const sert = /^(Sie|sie|Ihr|ihr|Ihnen|ihnen)$/.test(q.a[0]) || /büyük harf/.test(q.n);
  return q.a.some(a => { const x = ac(a), y = ac(n); return sert && !/^\s*___/.test(q.q) ? x === y : x.toLowerCase() === y.toLowerCase(); });
}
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
  else if (q.t === 'yaz') { if (!v.trim()) return; T.txt = v; ok = soruYazDogru(q, v); }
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
      ${T.done ? '' : `<div class="row" style="gap:8px">${['ä', 'ö', 'ü', 'ß'].map(c => `<button type="button" class="btn" data-soruch="${c}" lang="de" style="flex:1">${c}</button>`).join('')}</div><button class="btn primary wide">Kontrol et</button>`}</form>`;
  } else {
    const used = new Set(T.built);
    body = `<div class="lang">Cümleyi kur</div><div class="prompt">${esc(q.q)}</div>
      <div class="qline${T.done ? (T.dogru ? ' good' : ' bad') : ''}" aria-label="Senin cümlen">${T.built.map((k, j) => `<button class="qchip in" data-sorurm="${j}" ${T.done || !j ? 'disabled' : ''} lang="de">${esc(T.opts[k])}</button>`).join('')}</div>
      <div class="qbank">${T.opts.map((w, k) => `<button class="qchip" data-soruadd="${k}" ${used.has(k) || T.done ? 'disabled' : ''} lang="de">${esc(w)}</button>`).join('')}</div>
      ${T.done ? '' : `<button class="btn primary wide" data-sorukur="1" ${T.built.length < T.opts.length ? 'disabled' : ''}>Kontrol et</button>`}`;
  }
  const umlaut = T.done && !T.dogru && q.t === 'yaz' && q.a.some(a => soruDuz(a) === soruDuz(soruNorm(T.txt)));
  const fb = T.done ? `<div class="qfb ${T.dogru ? 'good' : 'bad'}"><b>${T.dogru ? 'Doğru!' : 'Doğrusu:'}</b> <span lang="de">${esc(T.dogru && q.t === 'sec' ? '' : soruDolu(q))}</span></div>
      <p style="margin:0"><b>Neden?</b> ${esc(q.n)}${umlaut ? ' <b>Harfler doğru; büyük/küçük harfe ve ä, ö, ü, ß işaretlerine dikkat.</b>' : ''}</p>
      <div class="row" style="gap:8px">${canSpeak() ? `<button class="btn" data-say="${esc(soruSes(q))}">${ICON.play} Dinle</button>` : ''}<button class="btn primary" id="soruNext" data-sorunext="1" style="flex:1">${T.i + 1 < n ? 'Sonraki' : 'Sonuç'}</button></div>` : '';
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
  if (d.soruch) { const i = $('#soruIn'); if (i) { const p = i.selectionStart ?? i.value.length, e = i.selectionEnd ?? p; i.setRangeText(d.soruch, p, e, 'end'); i.focus(); } return true; }
  return false;
}
document.addEventListener('submit', e => { if (e.target.id !== 'soruForm') return; e.preventDefault(); const i = $('#soruIn'); if (i) soruCevap(i.value); });
