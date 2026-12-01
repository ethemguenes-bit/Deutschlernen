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
#leid|B1|💬 Özür ve açıklama|Es tut mir leid, dass ….|… için üzgünüm.|Es tut mir leid, dass ich komme zu spät.
ich zu spät komme|Geç kaldığım için üzgünüm.|⏰
ich nicht anrufen konnte|Arayamadığım için üzgünüm.|📞
ich das vergessen habe|Bunu unuttuğum için üzgünüm.|🤦
ich nicht kommen kann|Gelemediğim için üzgünüm.|🚫
du warten musstest|Beklemek zorunda kaldığın için üzgünüm.|⏳
es so lange gedauert hat|Bu kadar uzun sürdüğü için üzgünüm.|🐌
#vor|B1|📅 Zaman ve plan|Ich habe vor, ….|…mayı planlıyorum.|Ich habe vor, umziehen nächstes Jahr.
nächstes Jahr umzuziehen|Gelecek yıl taşınmayı planlıyorum.|📦
eine Ausbildung zu machen|Mesleki eğitim almayı planlıyorum.|🎓
mehr Sport zu treiben|Daha çok spor yapmayı planlıyorum.|🏃
im Sommer nach Italien zu fahren|Yazın İtalya'ya gitmeyi planlıyorum.|🇮🇹
den B1-Test zu machen|B1 sınavına girmeyi planlıyorum.|📝
meine Familie zu besuchen|Ailemi ziyaret etmeyi planlıyorum.|👨‍👩‍👧
#meinung|B1|🗣️ Görüş bildirme|Ich bin der Meinung, dass ….|Bence ….|Ich bin der Meinung, dass Sport ist wichtig.
Sport wichtig ist|Bence spor önemli.|⚽
Kinder mehr draußen spielen sollten|Bence çocuklar daha çok dışarıda oynamalı.|🧒
Bus und Bahn billiger sein sollten|Bence otobüs ve tren daha ucuz olmalı.|🚌
man jeden Tag lesen sollte|Bence insan her gün okumalı.|📖
Rauchen ungesund ist|Bence sigara içmek sağlıksız.|🚭
das Handy uns viel Zeit kostet|Bence telefon bize çok zaman kaybettiriyor.|📱
#sagen|B1|💬 Rica ve izin|Könnten Sie mir sagen, …?|Bana … söyleyebilir misiniz?|Könnten Sie mir sagen, wo ist der Bahnhof?
wo der Bahnhof ist|Bana tren istasyonunun nerede olduğunu söyleyebilir misiniz?|🚉
wann der Zug fährt|Bana trenin ne zaman kalktığını söyleyebilir misiniz?|🚆
wie viel das kostet|Bana bunun ne kadar olduğunu söyleyebilir misiniz?|💶
wie spät es ist|Bana saatin kaç olduğunu söyleyebilir misiniz?|🕒
wo ich mich anmelden muss|Bana nerede kayıt olmam gerektiğini söyleyebilir misiniz?|🗂️
wann die Praxis öffnet|Bana muayenehanenin ne zaman açıldığını söyleyebilir misiniz?|🏥
#interesse|B1|🙂 Kendini anlatma|Ich interessiere mich für ….|…ile ilgileniyorum.|Ich bin interessiert in Musik.
Musik|Müzikle ilgileniyorum.|🎵
Geschichte|Tarihle ilgileniyorum.|🏺
den Kurs|Kursla ilgileniyorum.|📚
die Wohnung|Daireyle ilgileniyorum.|🏠
Fußball|Futbolla ilgileniyorum.|⚽
Ihre Stelle|İş ilanınızla ilgileniyorum.|💼
#schoen|B1|🗣️ Görüş bildirme|Es wäre schön, wenn ….|… güzel olurdu.|Es wäre schön, wenn du kannst kommen.
du kommen könntest|Gelebilsen güzel olurdu.|🤗
wir uns bald sehen|Yakında görüşsek güzel olurdu.|👋
das Wetter besser wäre|Hava daha iyi olsa güzel olurdu.|🌦️
wir mehr Zeit hätten|Daha çok vaktimiz olsa güzel olurdu.|⏳
Sie mir helfen könnten|Bana yardım edebilseniz güzel olurdu.|🤝
es klappen würde|İşler yolunda gitse güzel olurdu.|👍
`;
