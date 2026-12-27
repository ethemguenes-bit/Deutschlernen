// Hafıza kartları: Türkçe ses benzerliği ve komik hikâye. Anlam, çoğul, örnek cümle, resim ve ses kelime listesinden gelir; burada tekrarlanmaz.
// Satır: "Almanca kelime (listedeki yazımla)|yaklaşık okunuş|Türkçe çağrışım|emoji sahnesi|hikâye". *yıldız* içi çağrışım kelimesidir, _alt çizgi_ içi anlamdır.
// İsteğe bağlı son iki alan: kelime listesinde uygun örnek yoksa kullanılan örnek cümle ve çevirisi.
// Çağrışımlar bu uygulama için yapay zekâ ile yazıldı; kelimenin kökeni ya da okunuşu değildir. Okunuş işaretleri kilavuz.js ile aynıdır (":" uzun ünlü, ı = zayıf e).
window.HAFIZA_RAW = `
die Gabel|di: ga:bıl|kabile|🔥🍴💃|Bütün *kabile* ateşin başında dev bir _çatalın_ çevresinde dans ediyor.|Die Gabel liegt links neben dem Teller.|Çatal tabağın solunda duruyor.
das Messer|das mesır|mesir|🍬🔪👑|Padişah *mesir* macununu bir türlü kesemiyor, elindeki _bıçak_ şekerden!|Das Messer ist sehr scharf.|Bıçak çok keskin.
der Löffel|de:r löfıl|laf|🥄💬😩|Çorba soğudu, çünkü _kaşık_ durmadan *laf* ediyor.|Ich brauche einen Löffel für die Suppe.|Çorba için bir kaşığa ihtiyacım var.
der Teller|de:r telır|teller|🍽️🎸🎶|Lokantadaki _tabaklar_ *tellerle* tavana asılmış, dokununca gitar gibi ötüyor.|Der Teller ist leer.|Tabak boş.
das Kissen|das kisın|kısın|🛏️💡🤫|_Yastık_ gece yarısı bağırıyor: “Işığı *kısın*, uyuyorum!”|Dieses Kissen ist mir zu weich.|Bu yastık bana fazla yumuşak.
der Stuhl|de:r ştu:l|şu tül|🪑👰🕊️|Gelin düğüne gelmemiş; “*Şu tülü* ver,” deyip _sandalyeyi_ gelin yapmışlar.
das Bett|das bet|bet ses|🛏️🎤🙉|_Yatak_ her dönüşünde *bet* sesiyle opera söylüyor, bütün apartman ayakta.
der Hund|de:r hunt|Hun|🐕🏹🐎|*Hun* atlısı atını kaybetmiş, dev bir _köpeğin_ sırtında akına çıkıyor.
der Vogel|de:r fo:gıl|fok, gel|🐦🦭🎈|_Kuş_ gökten sesleniyor: “*Fok, gel!*” Fok da kollarını çırpıp uçmaya çalışıyor.|Der Vogel sitzt auf dem Dach.|Kuş çatıda oturuyor.
die Kuh|di: ku:|kuğu|🐄🦢🌊|_İnek_ kendini *kuğu* sanmış, gölde zarif zarif süzülüyor.|Die Kuh gibt Milch.|İnek süt verir.
der Zahn|de:r tsa:n|çan|🦷🔔😬|_Dişine_ *çan* taktırmış, her lokmada bütün lokanta çınlıyor.
die Nase|di: na:zı|nazı|👃💅🌹|_Burnunun_ *nazı* bitmiyor: “Ben yalnız gül koklarım!”|Meine Nase ist kalt.|Burnum soğuk.
der Bauch|de:r bauh|bavul|🧳😮🫃|Uçakta ek ücret ödememek için *bavulu* yutmuş, _karnı_ dört köşe olmuş.|Mir tut der Bauch weh.|Karnım ağrıyor.
der Kopf|de:r kopf|kopya|📄🙆📝|Sınavda *kopyaları* o kadar iyi saklamış ki _başı_ kâğıttan bir topa dönmüş.|Mein Kopf tut weh.|Başım ağrıyor.
der Schlüssel|de:r şlüsıl|süslü|🔑💎🎀|_Anahtar_ öyle *süslü* ki kapı onu görünce utanıp kendiliğinden açılıyor.
die Tasche|di: taşı|taşı|👜⛰️😅|_Çantaya_ bir dağ sığdırmış, sana uzatıyor: “Hadi, *taşı*!”
der Regen|de:r re:gın|rengin|🌧️🎨🌈|_Yağmur_ o kadar güçlü ki *rengin* akıp gidiyor, şemsiyen gökkuşağı oluyor.
der Schnee|de:r şne:|şu ne|🐪❄️❓|Çöl devesi hayatında ilk kez _kar_ görüyor: “*Şu ne?* Kim döktü bu pamuğu?”|Im Winter liegt hier viel Schnee.|Kışın burada çok kar olur.
die Sonne|di: zonı|sona|☀️🎟️😎|_Güneş_ dondurma kuyruğunda *sona* kalmış, öndekilerin dondurması eriyor.
der Wind|de:r vint|vın|💨🎩🏍️|_Rüzgâr_ motosiklete binmiş, *vın* diye geçip herkesin şapkasını topluyor.
die Butter|di: butır|but|🧈🍗⛷️|Tavuk *budu* dağ gibi _tereyağının_ üstünde kayak yapıyor.|Die Butter steht im Kühlschrank.|Tereyağı buzdolabında.
der Käse|de:r ke:zı|kese|🧀🛁🧽|Hamamda tellak _peynirle_ *kese* yapıyor, fareler sıraya girmiş.
der Saft|de:r zaft|saf|🧃🍊😇|*Saf* portakal, kendi _meyve suyunu_ içip “Çok tanıdık bir tat,” diyor.|Der Saft schmeckt süß.|Meyve suyu tatlı.
das Geld|das gelt|geldi|💶🚪💃|Kapı çalıyor: “Kim o?” “_Para_ *geldi*!” Banknotlar halay çekerek içeri giriyor.
der Zug|de:r tsu:k|cuk|🚆👖✨|Koca _tren_ istasyona sığmamış ama cebine *cuk* diye oturmuş.
der Garten|de:r gartın|kartın|🌳💳👨‍🌾|_Bahçeye_ banka *kartını* ekmişsin, dallarından cüzdan sarkıyor.
der Müll|de:r mül|mülk|🗑️🏰🤵|Emlakçı _çöp_ yığınını gösteriyor: “Deniz manzaralı, eşsiz bir *mülk*!”
die Wand|di: vant|Van|🐈🧱👀|Bir gözü mavi, bir gözü sarı *Van* kedisi _duvarda_ dümdüz yukarı yürüyor.
die Miete|di: mi:tı|mide|💶😋🏠|Ev sahibi _kirayı_ ekmek arasına koyup *midesine* indiriyor.
der Stau|de:r ştau|şu tavuk|🐔🚗🚕|*Şu tavuk* yolun ortasında kuluçkaya yatmış, _trafik_ yirmi kilometre kilit.
die Suppe|di: zupı|sopa|🍲🪵👵|Nine _çorbayı_ *sopayla* karıştırıyor, sopa “Tuzu az!” diye bağırıyor.
das Salz|das zalts|salsa|🧂💃🕺|_Tuzluk_ *salsa* yapıyor, her dönüşünde yemeğe biraz tuz düşüyor.
der Zucker|de:r tsukır|çukur|🍬🕳️🐜|Karınca _şeker_ dolu *çukura* düşmüş: “Sakın beni kurtarmayın!”
der Reis|de:r rays|reis|🍚⛵🧔|*Reis* gemisiyle _pirinç_ denizine açılmış, kürek yerine kaşık çekiyor.|Ich koche heute Reis mit Gemüse.|Bugün sebzeli pilav yapıyorum.
die Birne|di: birnı|birine|🍐🤕💕|_Armut_ ağaçtan *birine* düşmüş, ikisi de ilk görüşte âşık olmuş.|Diese Birne ist noch hart.|Bu armut hâlâ sert.
die Hose|di: ho:zı|hoca|👖🐴👳|Nasreddin *Hoca* _pantolonunu_ eşeğe giydirmiş, iki paça daha arıyor.
der Rock|de:r rok|rok|👗🎸🤘|_Etek_ gitarı kapmış, *rok* konserinde sahneyi sallıyor.|Der Rock ist mir zu kurz.|Etek bana fazla kısa.
der Mantel|de:r mantıl|mantı|🧥🥟🥶|_Paltonun_ cepleri sıcak *mantı* dolu; üşüyen elini sokup bir tane atıştırıyor.|Zieh den Mantel an, es ist kalt.|Paltonu giy, hava soğuk.
der Hut|de:r hu:t|hudut|🎩🛂🚧|Kocaman bir _şapka_ *hudutta* nöbet tutuyor: “Şapkasız geçmek yasak!”|Mein Großvater trägt immer einen Hut.|Dedem her zaman şapka takar.
der Mond|de:r mo:nt|mont|🌙🧥🥶|_Ay_ geceleri üşümüş, kendine kocaman bir *mont* almış; yalnız ucu görünüyor.|Heute Nacht scheint der Mond hell.|Bu gece ay parlak.
der Stern|de:r ştern|işten|⭐💼😴|_Yıldız_ sabaha karşı *işten* çıkıyor: “Bütün gece parladım, yoruldum.”|Siehst du den hellen Stern dort oben?|Yukarıdaki parlak yıldızı görüyor musun?
der Keller|de:r kelır|kiler|🏚️🧀🐭|Fareler _bodrumdaki_ *kilere* market açmış, kasada sıra var.
die Decke|di: dekı|teke|🐐🛏️😱|_Battaniyeyi_ kaldırıyorsun, altından sakallı bir *teke* çıkıyor: “Kapat, soğuk giriyor!”
der Kamm|de:r kam|kamyon|🚚💇🛣️|*Kamyonun* önüne dev bir _tarak_ takmışlar, yolu tarayarak gidiyor.|Der Kamm liegt im Badezimmer.|Tarak banyoda duruyor.
die Seife|di: zayfı|zayıf|🧼📏😢|_Sabun_ her banyoda biraz daha *zayıf*, sonunda aynada kendini göremiyor.|Wasch dir die Hände mit Seife.|Ellerini sabunla yıka.
der Fisch|de:r fiş|fiş|🐟🧾🛒|_Balık_ kasada kuyruk sallıyor: “*Fişimi* almadan şuradan şuraya yüzmem!”
kaufen|kaufın|kavun|🍈💰🛒|Pazardaki bütün *kavunları* _satın almış_, eve kavunların üstünde yuvarlanarak dönüyor.|Ich möchte ein neues Handy kaufen.|Yeni bir telefon satın almak istiyorum.
fragen|fra:gın|frak|🐧🤵❓|*Fraklı* penguen herkesi durdurup aynı şeyi _soruyor_: “Düğün nerede?”|Darf ich Sie etwas fragen?|Size bir şey sorabilir miyim?
teuer|toyır|toy|👶💸🏷️|*Toy* müşteri etikete bakmamış; tek bir düğme için evini verecek kadar _pahalı_ bir dükkân.
billig|bilih|bilek|⌚🤏😂|*Bileğindeki* saat o kadar _ucuz_ ki akrebi canlı, yelkovanı kürdan.
müde|mü:dı|müdür|👔😴📚|*Müdür* o kadar _yorgun_ ki toplantıda kendi konuşmasını dinlerken uyuyakalmış.
krank|krank|krank mili|🚗🤒🌡️|Araba _hasta_, *krank* mili ağzında termometreyle yatıyor.
die Ampel|di: ampıl|ampul|🚦💡🎉|_Trafik ışığının_ *ampulleri* kavga etmiş, üçü birden yanıyor; arabalar dans ediyor.
der Spiegel|de:r şpi:gıl|spiker|🪞🎙️📺|_Ayna_ *spiker* olmuş, her sabah saçının son durumunu haber veriyor.
der Himmel|de:r himıl|hamal|☁️💪🧳|*Hamal* _gökyüzünü_ sırtına almış: “Nereye bırakayım abi?”|Der Himmel ist heute blau.|Bugün gökyüzü mavi.
die Treppe|di: trepı|tepe|🪜⛰️🥵|_Merdiven_ *tepeye* çıkmaktan yorulmuş, yarı yolda oturup çay içiyor.|Die Treppe ist sehr steil.|Merdiven çok dik.
`;
