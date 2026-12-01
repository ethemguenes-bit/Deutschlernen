// Kalıp blokları: sarı blok = kalıp (… = takılacak yer), kırmızı blok = parça.
// "#kimlik|seviye|grup|kalıp|Türkçe anlamı|kelime kelime kurma hatası (isteğe bağlı)"
// "parça|tam cümlenin Türkçesi|emoji"
window.BLOCKS_RAW = `
#gern|A1–A2|☕ Kafede ve fırında|Ich hätte gern ….|… isterim (kibar sipariş)|Ich will haben einen Kaffee.
einen Kaffee|Bir kahve isterim.|☕
eine Brezel|Bir pretzel isterim.|🥨
ein Glas Wasser|Bir bardak su isterim.|💧
die Rechnung|Hesabı rica ederim.|🧾
zwei Brötchen|İki küçük ekmek isterim.|🥖
ein Stück Kuchen|Bir dilim pasta isterim.|🍰
#haben|A1–A2|☕ Kafede ve fırında|Kann ich … haben?|… alabilir miyim?|Kann ich haben einen Tee?
einen Tee|Bir çay alabilir miyim?|🍵
die Speisekarte|Menüyü alabilir miyim?|📋
noch ein Glas|Bir bardak daha alabilir miyim?|🥛
eine Tüte|Bir poşet alabilir miyim?|🛍️
einen Löffel|Bir kaşık alabilir miyim?|🥄
die Quittung|Fişi alabilir miyim?|🧾
#kostet|A1–A2|☕ Kafede ve fırında|Was kostet …?|… ne kadar?|
das Brot|Ekmek ne kadar?|🍞
der Kuchen|Pasta ne kadar?|🍰
die Fahrkarte|Bilet ne kadar?|🎫
das T-Shirt|Tişört ne kadar?|👕
ein Kilo Äpfel|Bir kilo elma ne kadar?|🍎
die Jacke|Ceket ne kadar?|🧥
#nehme|A1–A2|☕ Kafede ve fırında|Ich nehme ….|… alıyorum (sipariş).|
die Suppe|Çorbayı alıyorum.|🍲
einen Salat|Bir salata alıyorum.|🥗
das Gleiche|Aynısından alıyorum.|🔁
den Fisch|Balığı alıyorum.|🐟
ein Wasser ohne Kohlensäure|Bir sade su alıyorum.|💧
das Tagesmenü|Günün menüsünü alıyorum.|📋
#woist|A1–A2|🧭 Yol ve yer|Wo ist …?|… nerede?|
der Bahnhof|Tren istasyonu nerede?|🚉
die Toilette|Tuvalet nerede?|🚻
die Apotheke|Eczane nerede?|💊
der Ausgang|Çıkış nerede?|🚪
die nächste Haltestelle|En yakın durak nerede?|🚏
das Rathaus|Belediye binası nerede?|🏛️
#suche|A1–A2|🧭 Yol ve yer|Ich suche ….|… arıyorum.|
eine Wohnung|Bir daire arıyorum.|🏠
einen Job|Bir iş arıyorum.|💼
meinen Schlüssel|Anahtarımı arıyorum.|🔑
die Post|Postaneyi arıyorum.|📮
einen Parkplatz|Bir park yeri arıyorum.|🅿️
mein Handy|Telefonumu arıyorum.|📱
#fahre|A1–A2|🧭 Yol ve yer|Ich fahre mit ….|… ile gidiyorum.|Ich fahre mit Bus.
dem Bus|Otobüsle gidiyorum.|🚌
der U-Bahn|Metroyla gidiyorum.|🚇
dem Fahrrad|Bisikletle gidiyorum.|🚲
dem Zug|Trenle gidiyorum.|🚆
dem Auto|Arabayla gidiyorum.|🚗
der Straßenbahn|Tramvayla gidiyorum.|🚋
#gibt|A1–A2|🧭 Yol ve yer|Gibt es hier …?|Burada … var mı?|Es gibt hier ein Supermarkt?
einen Supermarkt|Burada bir süpermarket var mı?|🛒
eine Apotheke|Burada bir eczane var mı?|💊
WLAN|Burada Wi-Fi var mı?|📶
einen Geldautomaten|Burada bir bankamatik var mı?|🏧
eine Toilette|Burada tuvalet var mı?|🚻
einen Spielplatz|Burada bir çocuk parkı var mı?|🧒
#komme|A1–A2|📅 Zaman ve plan|Ich komme ….|… geliyorum.|Ich morgen komme.
morgen|Yarın geliyorum.|📅
nächste Woche|Gelecek hafta geliyorum.|🗓️
am Wochenende|Hafta sonu geliyorum.|🌤️
heute Abend|Bu akşam geliyorum.|🌙
später|Daha sonra geliyorum.|⏳
um acht Uhr|Saat sekizde geliyorum.|🕗
#freue|A1–A2|📅 Zaman ve plan|Ich freue mich auf ….|… dört gözle bekliyorum.|Ich warte mit vier Augen auf das Wochenende.
das Wochenende|Hafta sonunu dört gözle bekliyorum.|🌤️
den Urlaub|Tatili dört gözle bekliyorum.|🏖️
die Party|Partiyi dört gözle bekliyorum.|🎉
deinen Besuch|Ziyaretini dört gözle bekliyorum.|🤗
den Sommer|Yazı dört gözle bekliyorum.|☀️
das Konzert|Konseri dört gözle bekliyorum.|🎵
#zeit|A1–A2|📅 Zaman ve plan|Hast du … Zeit?|… vaktin var mı?|
heute|Bugün vaktin var mı?|📅
morgen Abend|Yarın akşam vaktin var mı?|🌙
am Samstag|Cumartesi vaktin var mı?|🗓️
jetzt|Şimdi vaktin var mı?|⏰
nächste Woche|Gelecek hafta vaktin var mı?|🗓️
am Wochenende|Hafta sonu vaktin var mı?|🌤️
#gehe|A1–A2|📅 Zaman ve plan|Ich gehe heute ….|Bugün …ya gidiyorum.|Ich heute gehe zum Arzt.
zum Arzt|Bugün doktora gidiyorum.|🩺
ins Kino|Bugün sinemaya gidiyorum.|🎬
zur Arbeit|Bugün işe gidiyorum.|💼
in den Park|Bugün parka gidiyorum.|🌳
zum Friseur|Bugün kuaföre gidiyorum.|💇
einkaufen|Bugün alışverişe gidiyorum.|🛒
#wann|A1–A2|📅 Zaman ve plan|Wann …?|… ne zaman?|Wann der Zug fährt?
fährt der Zug|Tren ne zaman kalkıyor?|🚆
beginnt der Kurs|Kurs ne zaman başlıyor?|📚
öffnet die Bank|Banka ne zaman açılıyor?|🏦
kommst du nach Hause|Eve ne zaman geliyorsun?|🏠
hast du Geburtstag|Doğum günün ne zaman?|🎂
ist der Termin|Randevu ne zaman?|📆
#habe|A1–A2|🩺 Doktorda|Ich habe ….|…m var / …m ağrıyor.|Mein Kopf hat Schmerzen.
Kopfschmerzen|Başım ağrıyor.|🤕
Fieber|Ateşim var.|🌡️
Husten|Öksürüğüm var.|😷
Bauchschmerzen|Karnım ağrıyor.|🤢
Halsschmerzen|Boğazım ağrıyor.|🗣️
eine Erkältung|Soğuk algınlığım var.|🤧
#brauche|A1–A2|🩺 Doktorda|Ich brauche ….|…ya ihtiyacım var.|
einen Termin|Bir randevuya ihtiyacım var.|📆
ein Rezept|Bir reçeteye ihtiyacım var.|💊
eine Krankschreibung|Hastalık raporuna ihtiyacım var.|📄
Hilfe|Yardıma ihtiyacım var.|🆘
mehr Zeit|Daha fazla zamana ihtiyacım var.|⏳
einen Arzt|Bir doktora ihtiyacım var.|🩺
#koennen|A1–A2|💬 Rica ve izin|Können Sie bitte …?|Lütfen … misiniz?|Bitte Sie sprechen langsam?
langsamer sprechen|Lütfen daha yavaş konuşabilir misiniz?|🐢
das wiederholen|Lütfen bunu tekrarlayabilir misiniz?|🔁
mir helfen|Lütfen bana yardım edebilir misiniz?|🤝
das buchstabieren|Lütfen bunu harf harf söyleyebilir misiniz?|🔤
die Tür öffnen|Lütfen kapıyı açabilir misiniz?|🚪
kurz warten|Lütfen biraz bekleyebilir misiniz?|⏱️
#darf|A1–A2|💬 Rica ve izin|Darf ich …?|… yapabilir miyim? (izin isteme)|
hier sitzen|Buraya oturabilir miyim?|🪑
das Fenster öffnen|Pencereyi açabilir miyim?|🪟
kurz telefonieren|Kısaca telefon edebilir miyim?|📞
eine Frage stellen|Bir soru sorabilir miyim?|❓
hier parken|Buraya park edebilir miyim?|🅿️
reinkommen|İçeri girebilir miyim?|🚪
#hilfe|A1–A2|💬 Rica ve izin|Kannst du mir bei … helfen?|…da bana yardım edebilir misin?|Kannst du helfen mir bei dem Umzug?
dem Umzug|Taşınmada bana yardım edebilir misin?|📦
den Hausaufgaben|Ödevlerde bana yardım edebilir misin?|📝
dem Formular|Formda bana yardım edebilir misin?|📄
der Wohnungssuche|Ev aramada bana yardım edebilir misin?|🏠
dem Kochen|Yemek yaparken bana yardım edebilir misin?|🍳
meinem Computer|Bilgisayarımla ilgili bana yardım edebilir misin?|💻
#moechte|A1–A2|🙂 Kendini anlatma|Ich möchte gern ….|…mak istiyorum.|Ich möchte lernen Deutsch.
Deutsch lernen|Almanca öğrenmek istiyorum.|📚
ein Konto eröffnen|Bir hesap açmak istiyorum.|🏦
einen Termin machen|Randevu almak istiyorum.|📆
nach Hause gehen|Eve gitmek istiyorum.|🏠
ins Kino gehen|Sinemaya gitmek istiyorum.|🎬
eine Wohnung mieten|Bir daire kiralamak istiyorum.|🔑
#muss|A1–A2|🙂 Kendini anlatma|Ich muss ….|…malıyım / …mam lazım.|Ich muss gehen jetzt.
jetzt gehen|Şimdi gitmem lazım.|🚶
arbeiten|Çalışmam lazım.|💼
zum Arzt gehen|Doktora gitmem lazım.|🩺
einkaufen|Alışveriş yapmam lazım.|🛒
früh aufstehen|Erken kalkmam lazım.|⏰
meine Hausaufgaben machen|Ödevlerimi yapmam lazım.|📝
#mag|A1–A2|🙂 Kendini anlatma|Ich mag ….|… severim.|
Pizza|Pizzayı severim.|🍕
Hunde|Köpekleri severim.|🐕
den Sommer|Yazı severim.|☀️
klassische Musik|Klasik müziği severim.|🎻
meinen Job|İşimi severim.|💼
Tee mit Zitrone|Limonlu çayı severim.|🍋
#seit|A1–A2|🙂 Kendini anlatma|Ich lebe seit … in Deutschland.|… Almanya'da yaşıyorum.|Ich lebe seit drei Jahre in Deutschland.
drei Jahren|Üç yıldır Almanya'da yaşıyorum.|3️⃣
einem Jahr|Bir yıldır Almanya'da yaşıyorum.|1️⃣
sechs Monaten|Altı aydır Almanya'da yaşıyorum.|🗓️
letztem Sommer|Geçen yazdan beri Almanya'da yaşıyorum.|☀️
vielen Jahren|Uzun yıllardır Almanya'da yaşıyorum.|⏳
2019|2019'dan beri Almanya'da yaşıyorum.|📅
#wohne|A1–A2|🏠 Ev ve günlük hayat|Ich wohne ….|… oturuyorum / yaşıyorum.|
in Berlin|Berlin'de oturuyorum.|🏙️
bei meinen Eltern|Ailemin yanında oturuyorum.|👨‍👩‍👧
im dritten Stock|Üçüncü katta oturuyorum.|🏢
in einer kleinen Wohnung|Küçük bir dairede oturuyorum.|🏠
in der Nähe vom Bahnhof|Garın yakınında oturuyorum.|🚉
allein|Yalnız yaşıyorum.|🧍
#arbeite|A1–A2|💼 İş|Ich arbeite als ….|… olarak çalışıyorum.|Ich arbeite als ein Koch.
Koch|Aşçı olarak çalışıyorum.|👨‍🍳
Krankenschwester|Hemşire olarak çalışıyorum.|👩‍⚕️
Busfahrer|Otobüs şoförü olarak çalışıyorum.|🚌
Verkäuferin|Satış elemanı olarak çalışıyorum.|🛍️
Elektriker|Elektrikçi olarak çalışıyorum.|💡
Lagerarbeiter|Depo işçisi olarak çalışıyorum.|📦
#vor|B1|📅 Zaman ve plan|Ich habe vor, ….|…mayı planlıyorum.|Ich habe vor, umziehen nächstes Jahr.
nächstes Jahr umzuziehen|Gelecek yıl taşınmayı planlıyorum.|📦
eine Ausbildung zu machen|Mesleki eğitim almayı planlıyorum.|🎓
mehr Sport zu treiben|Daha çok spor yapmayı planlıyorum.|🏃
im Sommer nach Italien zu fahren|Yazın İtalya'ya gitmeyi planlıyorum.|🇮🇹
den B1-Test zu machen|B1 sınavına girmeyi planlıyorum.|📝
meine Familie zu besuchen|Ailemi ziyaret etmeyi planlıyorum.|👨‍👩‍👧
#wenn|B1|📅 Zaman ve plan|Wenn ich Zeit habe, ….|Vaktim olunca ….|Wenn ich Zeit habe, ich lese ein Buch.
lese ich ein Buch|Vaktim olunca kitap okurum.|📖
gehe ich schwimmen|Vaktim olunca yüzmeye giderim.|🏊
besuche ich meine Freunde|Vaktim olunca arkadaşlarımı ziyaret ederim.|🤗
koche ich gern|Vaktim olunca seve seve yemek yaparım.|🍳
spiele ich mit den Kindern|Vaktim olunca çocuklarla oynarım.|🧒
mache ich einen Spaziergang|Vaktim olunca yürüyüş yaparım.|🚶
#leid|B1|💬 Özür ve açıklama|Es tut mir leid, dass ….|… için üzgünüm.|Es tut mir leid, dass ich komme zu spät.
ich zu spät komme|Geç kaldığım için üzgünüm.|⏰
ich nicht anrufen konnte|Arayamadığım için üzgünüm.|📞
ich das vergessen habe|Bunu unuttuğum için üzgünüm.|🤦
ich nicht kommen kann|Gelemediğim için üzgünüm.|🚫
du warten musstest|Beklemek zorunda kaldığın için üzgünüm.|⏳
es so lange gedauert hat|Bu kadar uzun sürdüğü için üzgünüm.|🐌
#sagen|B1|💬 Rica ve izin|Könnten Sie mir sagen, …?|Bana … söyleyebilir misiniz?|Könnten Sie mir sagen, wo ist der Bahnhof?
wo der Bahnhof ist|Bana tren istasyonunun nerede olduğunu söyleyebilir misiniz?|🚉
wann der Zug fährt|Bana trenin ne zaman kalktığını söyleyebilir misiniz?|🚆
wie viel das kostet|Bana bunun ne kadar olduğunu söyleyebilir misiniz?|💶
wie spät es ist|Bana saatin kaç olduğunu söyleyebilir misiniz?|🕒
wo ich mich anmelden muss|Bana nerede kayıt olmam gerektiğini söyleyebilir misiniz?|🗂️
wann die Praxis öffnet|Bana muayenehanenin ne zaman açıldığını söyleyebilir misiniz?|🏥
#frage|B1|💬 Rica ve izin|Ich wollte fragen, ob ….|… diye sormak istedim.|Ich wollte fragen, ob kann ich morgen kommen.
ich morgen kommen kann|Yarın gelebilir miyim diye sormak istedim.|📅
im Kurs noch ein Platz frei ist|Kursta hâlâ yer var mı diye sormak istedim.|📚
Sie mir helfen können|Bana yardım edebilir misiniz diye sormak istedim.|🤝
die Wohnung noch frei ist|Daire hâlâ boş mu diye sormak istedim.|🏠
ich den Termin verschieben kann|Randevuyu erteleyebilir miyim diye sormak istedim.|📆
das Paket schon angekommen ist|Paket geldi mi diye sormak istedim.|📦
#moeglich|B1|💬 Rica ve izin|Wäre es möglich, …?|… mümkün olur mu?|Wäre es möglich, ich gehe früher?
den Termin zu verschieben|Randevuyu ertelemek mümkün olur mu?|📆
heute früher zu gehen|Bugün erken çıkmak mümkün olur mu?|🚪
am Montag zu kommen|Pazartesi gelmek mümkün olur mu?|🗓️
eine Kopie zu bekommen|Bir kopya almak mümkün olur mu?|📄
das Zimmer zu wechseln|Odayı değiştirmek mümkün olur mu?|🛏️
später zu bezahlen|Daha sonra ödemek mümkün olur mu?|💶
#schreibe|B1|✉️ Mektup ve resmî işler|Ich schreibe Ihnen, weil ….|Size yazıyorum, çünkü ….|Ich schreibe Ihnen, weil ich habe eine Frage.
ich eine Frage habe|Size yazıyorum, çünkü bir sorum var.|❓
die Heizung kaputt ist|Size yazıyorum, çünkü kalorifer bozuk.|🔥
ich mich für den Kurs anmelden möchte|Size yazıyorum, çünkü kursa kaydolmak istiyorum.|📝
ich Ihre Anzeige gelesen habe|Size yazıyorum, çünkü ilanınızı okudum.|📰
ich den Termin absagen muss|Size yazıyorum, çünkü randevuyu iptal etmem gerekiyor.|❌
ich mich beschweren möchte|Size yazıyorum, çünkü şikâyette bulunmak istiyorum.|😠
#interesse|B1|🙂 Kendini anlatma|Ich interessiere mich für ….|…ile ilgileniyorum.|Ich bin interessiert in Musik.
Musik|Müzikle ilgileniyorum.|🎵
Geschichte|Tarihle ilgileniyorum.|🏺
den Kurs|Kursla ilgileniyorum.|📚
die Wohnung|Daireyle ilgileniyorum.|🏠
Fußball|Futbolla ilgileniyorum.|⚽
Ihre Stelle|İş ilanınızla ilgileniyorum.|💼
#wuerde|B1|🙂 Kendini anlatma|Ich würde gern ….|…mak isterdim.|Ich würde gern gehen ins Ausland.
im Ausland arbeiten|Yurt dışında çalışmak isterdim.|✈️
ein eigenes Café eröffnen|Kendi kafemi açmak isterdim.|☕
besser Deutsch sprechen|Daha iyi Almanca konuşmak isterdim.|🗣️
mehr reisen|Daha çok seyahat etmek isterdim.|🧳
ein Haus kaufen|Bir ev satın almak isterdim.|🏡
Klavier spielen lernen|Piyano çalmayı öğrenmek isterdim.|🎹
#weil|B1|🙂 Kendini anlatma|Ich lerne Deutsch, weil ….|Almanca öğreniyorum, çünkü ….|Ich lerne Deutsch, weil ich will hier arbeiten.
ich hier arbeiten möchte|Almanca öğreniyorum, çünkü burada çalışmak istiyorum.|💼
ich in Deutschland lebe|Almanca öğreniyorum, çünkü Almanya'da yaşıyorum.|🇩🇪
ich den B1-Test bestehen will|Almanca öğreniyorum, çünkü B1 sınavını geçmek istiyorum.|📝
meine Kinder hier zur Schule gehen|Almanca öğreniyorum, çünkü çocuklarım burada okula gidiyor.|🎒
ich mit den Nachbarn sprechen will|Almanca öğreniyorum, çünkü komşularla konuşmak istiyorum.|🏘️
ich eine Ausbildung machen möchte|Almanca öğreniyorum, çünkü mesleki eğitim almak istiyorum.|🎓
#meinung|B1|🗣️ Görüş bildirme|Ich bin der Meinung, dass ….|Bence ….|Ich bin der Meinung, dass Sport ist wichtig.
Sport wichtig ist|Bence spor önemli.|⚽
Kinder mehr draußen spielen sollten|Bence çocuklar daha çok dışarıda oynamalı.|🧒
Bus und Bahn billiger sein sollten|Bence otobüs ve tren daha ucuz olmalı.|🚌
man jeden Tag lesen sollte|Bence insan her gün okumalı.|📖
Rauchen ungesund ist|Bence sigara içmek sağlıksız.|🚭
das Handy uns viel Zeit kostet|Bence telefon bize çok zaman kaybettiriyor.|📱
#schoen|B1|🗣️ Görüş bildirme|Es wäre schön, wenn ….|… güzel olurdu.|Es wäre schön, wenn du kannst kommen.
du kommen könntest|Gelebilsen güzel olurdu.|🤗
wir uns bald sehen|Yakında görüşsek güzel olurdu.|👋
das Wetter besser wäre|Hava daha iyi olsa güzel olurdu.|🌦️
wir mehr Zeit hätten|Daha çok vaktimiz olsa güzel olurdu.|⏳
Sie mir helfen könnten|Bana yardım edebilseniz güzel olurdu.|🤝
es klappen würde|İşler yolunda gitse güzel olurdu.|👍
#finde|B1|🗣️ Görüş bildirme|Ich finde es gut, dass ….|… iyi buluyorum.|Ich finde es gut, dass die Busse sind pünktlich.
es so viele Radwege gibt|Bu kadar çok bisiklet yolu olmasını iyi buluyorum.|🚲
die Busse pünktlich sind|Otobüslerin dakik olmasını iyi buluyorum.|🚌
man hier sicher leben kann|Burada güvenle yaşanabilmesini iyi buluyorum.|🛡️
man den Müll trennt|Çöplerin ayrıştırılmasını iyi buluyorum.|♻️
es Deutschkurse für alle gibt|Herkes için Almanca kursu olmasını iyi buluyorum.|📚
Kinder kostenlos zur Schule gehen|Çocukların ücretsiz okula gitmesini iyi buluyorum.|🎒
#kommt|B1|🗣️ Görüş bildirme|Es kommt darauf an, ob ….|… bağlı.|Es kommt darauf an, ob ich habe Zeit.
ich Zeit habe|Vaktimin olup olmamasına bağlı.|⏰
das Wetter schön ist|Havanın güzel olup olmamasına bağlı.|🌦️
es nicht zu teuer ist|Çok pahalı olup olmamasına bağlı.|💶
die Kinder mitkommen|Çocukların gelip gelmemesine bağlı.|🧒
ich frei bekomme|İzin alıp alamamama bağlı.|🏖️
der Zug pünktlich ist|Trenin zamanında olup olmamasına bağlı.|🚆
#vorteil|B1|🗣️ Görüş bildirme|Ein Vorteil ist, dass ….|Bir avantajı, ….|Ein Vorteil ist, dass man spart Geld.
man Geld spart|Bir avantajı, para biriktirilmesi.|💰
man flexibel ist|Bir avantajı, esnek olunması.|🤸
man neue Leute kennenlernt|Bir avantajı, yeni insanlarla tanışılması.|👋
man Zeit spart|Bir avantajı, zaman kazanılması.|⏱️
es gut für die Umwelt ist|Bir avantajı, çevre için iyi olması.|🌍
man von zu Hause arbeiten kann|Bir avantajı, evden çalışılabilmesi.|🏠
#nachteil|B1|🗣️ Görüş bildirme|Ein Nachteil ist, dass ….|Bir dezavantajı, ….|Ein Nachteil ist, dass es ist teuer.
es teuer ist|Bir dezavantajı, pahalı olması.|💸
es oft laut ist|Bir dezavantajı, sık sık gürültülü olması.|🔊
man oft im Stau steht|Bir dezavantajı, sık sık trafikte kalınması.|🚗
man allein arbeitet|Bir dezavantajı, yalnız çalışılması.|🧍
man die Familie selten sieht|Bir dezavantajı, ailenin nadiren görülmesi.|👨‍👩‍👧
man wenig Freizeit hat|Bir dezavantajı, az boş vakit olması.|⏳
`;
