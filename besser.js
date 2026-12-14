// "Daha iyi söyle": basit kelimenin (A1/A2) daha iyi karşılığı (B1/B2).
// Konu: "#kimlik|emoji|ad"
// Satır: "basit|karşılık(lar)|Türkçesi|dikkat notu|cümle 1 basit|cümle 1 iyi|Türkçesi|cümle 2 basit|cümle 2 iyi|Türkçesi"
//   Karşılıklar "/" ile ayrılır; ilki gösterilir, yazarken hepsi kabul edilir.
//   *…* değişen yeri işaretler. İyi cümlede tek işaret olur; içinde de "/" ile seçenek yazılabilir.
window.BESSER_RAW = `
#zaman|⏰|Zaman
jeden Tag|täglich|her gün|Tek kelimeyle aynı anlam. Sayıyla da kullanılır: dreimal täglich (günde üç kez).|Ich lerne *jeden Tag* Deutsch.|Ich lerne *täglich* Deutsch.|Her gün Almanca çalışıyorum.|Das Geschäft ist *jeden Tag* geöffnet.|Das Geschäft ist *täglich* geöffnet.|Mağaza her gün açık.
immer|ständig/stets|her zaman, sürekli|ständig çoğu zaman şikâyet havası taşır. stets resmî ve olumludur, mektupta iyi durur.|Mein Nachbar hört *immer* laute Musik.|Mein Nachbar hört *ständig* laute Musik.|Komşum sürekli yüksek sesle müzik dinliyor.|Unser Team ist *immer* für Sie da.|Unser Team ist *stets* für Sie da.|Ekibimiz her zaman hizmetinizdedir.
jetzt|derzeit/momentan|şu anda, şu sıralar|“Şu sıralar” demektir. “Hemen şimdi” anlamındaki jetzt değişmez: Komm jetzt!|Ich arbeite *jetzt* in Berlin.|Ich arbeite *derzeit/momentan* in Berlin.|Şu sıralar Berlin'de çalışıyorum.|*Jetzt* habe ich wenig Zeit.|*Momentan/Derzeit* habe ich wenig Zeit.|Şu sıralar az zamanım var.
bald|demnächst/in Kürze|yakında|in Kürze daha resmîdir. Vedalaşırken bald kalır: Bis bald!|Wir ziehen *bald* um.|Wir ziehen *demnächst/in Kürze* um.|Yakında taşınıyoruz.|Sie bekommen *bald* eine Antwort.|Sie bekommen *in Kürze/demnächst* eine Antwort.|Yakında bir cevap alacaksınız.
oft|häufig|sık sık|Yazıda çok kullanılır. Sıfat da olur: ein häufiger Fehler (sık yapılan bir hata).|Ich gehe *oft* ins Kino.|Ich gehe *häufig* ins Kino.|Sık sık sinemaya giderim.|Dieser Fehler kommt *oft* vor.|Dieser Fehler kommt *häufig* vor.|Bu hata sık görülür.
sofort|umgehend/unverzüglich|hemen, derhal|Resmî yazışma dilidir. Günlük konuşmada sofort daha doğaldır.|Bitte antworten Sie mir *sofort*.|Bitte antworten Sie mir *umgehend/unverzüglich*.|Lütfen bana hemen cevap verin.|Bitte melden Sie den Schaden *sofort*.|Bitte melden Sie den Schaden *unverzüglich/umgehend*.|Lütfen hasarı derhal bildirin.
manchmal|gelegentlich/hin und wieder|bazen, ara sıra|gelegentlich yazıda, hin und wieder konuşmada güzel durur.|Ich esse *manchmal* Fleisch.|Ich esse *gelegentlich/hin und wieder* Fleisch.|Ara sıra et yerim.|Wir treffen uns *manchmal* nach der Arbeit.|Wir treffen uns *hin und wieder/gelegentlich* nach der Arbeit.|İşten sonra ara sıra buluşuruz.
zuerst|zunächst|önce, ilk olarak|Sunumda işe yarar: zunächst → anschließend → abschließend.|*Zuerst* möchte ich mich vorstellen.|*Zunächst* möchte ich mich vorstellen.|Önce kendimi tanıtmak istiyorum.|Wir müssen *zuerst* die Kosten prüfen.|Wir müssen *zunächst* die Kosten prüfen.|Önce masrafları incelememiz gerekiyor.
dann|anschließend|sonra, ardından|Yalnız sıralamada kullanılır. wenn …, dann … kalıbındaki dann değişmez.|Wir essen zusammen, *dann* gehen wir spazieren.|Wir essen zusammen, *anschließend* gehen wir spazieren.|Birlikte yemek yiyoruz, ardından yürüyüşe çıkıyoruz.|Ich mache den Kurs und *dann* die Prüfung.|Ich mache den Kurs und *anschließend* die Prüfung.|Kursu, ardından sınavı yapacağım.
vor Kurzem|kürzlich/neulich|geçenlerde|neulich daha çok konuşmada, kürzlich yazıda da kullanılır.|Ich war *vor Kurzem* beim Arzt.|Ich war *kürzlich/neulich* beim Arzt.|Geçenlerde doktordaydım.|Wir haben *vor Kurzem* eine neue Wohnung gefunden.|Wir haben *kürzlich/neulich* eine neue Wohnung gefunden.|Geçenlerde yeni bir daire bulduk.
#derece|📏|Derece ve miktar
ganz|völlig/vollkommen|tamamen|“Tamamen” anlamında kullanılır. ganz gut (fena değil) değişmez.|Das habe ich *ganz* vergessen.|Das habe ich *völlig/vollkommen* vergessen.|Onu tamamen unuttum.|Du hast *ganz* recht.|Du hast *vollkommen/völlig* recht.|Tamamen haklısın.
genau|exakt/präzise|tam, kesin|Onay için söylenen Genau! (aynen) değişmez. Sıfat olunca ek alır: die exakten Zahlen.|Der Koffer wiegt *genau* 20 Kilo.|Der Koffer wiegt *exakt* 20 Kilo.|Bavul tam 20 kilo.|Wir brauchen die *genauen* Zahlen.|Wir brauchen die *exakten/präzisen* Zahlen.|Kesin rakamlara ihtiyacımız var.
sehr|äußerst/besonders|çok, son derece|Sıfatın önünde kullanılır. Fiille sehr kalır: Ich freue mich sehr.|Das Thema ist *sehr* wichtig.|Das Thema ist *äußerst/besonders* wichtig.|Bu konu son derece önemli.|Der Film war *sehr* spannend.|Der Film war *besonders/äußerst* spannend.|Film çok sürükleyiciydi.
nur|lediglich|yalnızca|Yazıda ve resmî konuşmada iyi durur. Arkadaş arasında nur daha doğaldır.|Ich habe *nur* eine Frage.|Ich habe *lediglich* eine Frage.|Yalnızca bir sorum var.|Das kostet *nur* zehn Euro.|Das kostet *lediglich* zehn Euro.|Bu yalnızca on avro.
ungefähr|etwa/rund|yaklaşık|rund yuvarlak sayılarla kullanılır: rund 200.|Die Fahrt dauert *ungefähr* eine Stunde.|Die Fahrt dauert *etwa/rund* eine Stunde.|Yolculuk yaklaşık bir saat sürüyor.|In der Firma arbeiten *ungefähr* 200 Menschen.|In der Firma arbeiten *rund/etwa* 200 Menschen.|Şirkette yaklaşık 200 kişi çalışıyor.
vielleicht|möglicherweise/eventuell|belki, olabilir|möglicherweise yazıda çok kullanılır. Ricada vielleicht kalır: Können Sie mir vielleicht helfen?|*Vielleicht* komme ich später.|*Möglicherweise/Eventuell* komme ich später.|Belki daha geç gelirim.|Der Zug hat *vielleicht* Verspätung.|Der Zug hat *möglicherweise/eventuell* Verspätung.|Trenin gecikmesi olabilir.
fast|nahezu/beinahe|neredeyse|nahezu daha çok yazıda geçer. Ucuz atlatılan olayda beinahe uygundur: Ich wäre beinahe gefallen.|*Fast* alle Plätze sind besetzt.|*Nahezu/Beinahe* alle Plätze sind besetzt.|Neredeyse bütün yerler dolu.|Die Arbeit ist *fast* fertig.|Die Arbeit ist *nahezu/beinahe* fertig.|İş neredeyse bitti.
viele|zahlreiche|çok sayıda|Yalnız sayılabilen çoğul isimlerle kullanılır. viel Zeit, viel Geld değişmez.|*Viele* Menschen lernen online.|*Zahlreiche* Menschen lernen online.|Çok sayıda insan internetten öğreniyor.|Es gibt *viele* Möglichkeiten.|Es gibt *zahlreiche* Möglichkeiten.|Çok sayıda olanak var.
genug|ausreichend|yeterince, yeterli|Yeri değişir: groß genug → ausreichend groß (sıfatın önüne geçer).|Wir haben *genug* Zeit.|Wir haben *ausreichend* Zeit.|Yeterince zamanımız var.|Ist das Zimmer *groß genug*?|Ist das Zimmer *ausreichend groß*?|Oda yeterince büyük mü?
sehr gut|hervorragend/ausgezeichnet|çok iyi, mükemmel|İsmin önünde ek alır: eine hervorragende Idee (mükemmel bir fikir).|Das Essen war *sehr gut*.|Das Essen war *hervorragend/ausgezeichnet*.|Yemek mükemmeldi.|Sie spricht *sehr gut* Deutsch.|Sie spricht *ausgezeichnet/hervorragend* Deutsch.|Çok iyi Almanca konuşuyor.
#fiil|🔧|Fiiller
machen|erledigen|yapmak, halletmek|İş, görev ve alışveriş için kullanılır. Sport machen, Pause machen, Fehler machen değişmez.|Ich muss noch die Hausaufgaben *machen*.|Ich muss noch die Hausaufgaben *erledigen*.|Daha ödevleri yapmam gerekiyor.|Hast du den Einkauf schon *gemacht*?|Hast du den Einkauf schon *erledigt*?|Alışverişi hallettin mi?
bekommen|erhalten|almak (eline geçmek)|Yazı dilidir. Çekimi: du erhältst, er erhält, hat erhalten.|Ich habe Ihren Brief *bekommen*.|Ich habe Ihren Brief *erhalten*.|Mektubunuzu aldım.|Sie *bekommt* heute eine E-Mail.|Sie *erhält* heute eine E-Mail.|Bugün bir e-posta alacak.
brauchen|benötigen|ihtiyaç duymak|nicht brauchen zu kalıbı değişmez: Du brauchst nicht zu kommen (gelmene gerek yok).|Wir *brauchen* Ihre Unterschrift.|Wir *benötigen* Ihre Unterschrift.|İmzanıza ihtiyacımız var.|*Brauchen* Sie Hilfe?|*Benötigen* Sie Hilfe?|Yardıma ihtiyacınız var mı?
sagen|mitteilen|söylemek, bildirmek|Ayrılabilir fiildir: Ich teile Ihnen mit, dass … Kişi Dativ olur.|Können Sie mir den Termin *sagen*?|Können Sie mir den Termin *mitteilen*?|Bana randevu tarihini söyleyebilir misiniz?|Er hat uns seine neue Adresse *gesagt*.|Er hat uns seine neue Adresse *mitgeteilt*.|Bize yeni adresini bildirdi.
fragen|sich erkundigen|sormak, bilgi almak|sich unutulmaz: Ich erkundige mich. Konu nach + Dativ, kişi bei + Dativ olur.|Ich habe nach dem Preis *gefragt*.|Ich habe mich nach dem Preis *erkundigt*.|Fiyatı sordum.|Wir möchten nach den Öffnungszeiten *fragen*.|Wir möchten uns nach den Öffnungszeiten *erkundigen*.|Açılış saatlerini sormak istiyoruz.
helfen|unterstützen|yardım etmek, desteklemek|helfen Dativ ister (mir), unterstützen Akkusativ ister (mich).|Meine Kollegin *hilft mir*.|Meine Kollegin *unterstützt mich*.|İş arkadaşım bana yardım ediyor.|Der Verein *hilft jungen Familien*.|Der Verein *unterstützt junge Familien*.|Dernek genç ailelere yardım ediyor.
sprechen über|besprechen|görüşmek, ele almak|über düşer, konu doğrudan Akkusativ olur: den Vertrag besprechen.|Wir müssen *über* das Problem *sprechen*.|Wir müssen das Problem *besprechen*.|Sorunu konuşmamız gerekiyor.|Ich möchte mit Ihnen *über* den Vertrag *sprechen*.|Ich möchte mit Ihnen den Vertrag *besprechen*.|Sizinle sözleşmeyi görüşmek istiyorum.
besser machen|verbessern|iyileştirmek, geliştirmek|Kendini geliştirmek: sich verbessern. Ich habe mich verbessert.|Ich möchte mein Deutsch *besser machen*.|Ich möchte mein Deutsch *verbessern*.|Almancamı geliştirmek istiyorum.|Die App *macht* meine Aussprache *besser*.|Die App *verbessert* meine Aussprache.|Uygulama telaffuzumu geliştiriyor.
schaffen|bewältigen|başarmak, üstesinden gelmek|Zor iş ve sorunlar için kullanılır. Konuşmada Ich schaffe das! kalır. Sınavı geçmek: die Prüfung bestehen.|Wir können diese Aufgabe *schaffen*.|Wir können diese Aufgabe *bewältigen*.|Bu görevin üstesinden gelebiliriz.|Sie hat die viele Arbeit allein *geschafft*.|Sie hat die viele Arbeit allein *bewältigt*.|O kadar işin üstesinden tek başına geldi.
glauben|der Meinung sein/der Ansicht sein|düşünmek, görüşünde olmak|Fikir belirtirken kullanılır; ardından dass gelir, fiil sona gider.|Ich *glaube*, dass Sport wichtig ist.|Ich *bin der Meinung/bin der Ansicht*, dass Sport wichtig ist.|Sporun önemli olduğunu düşünüyorum.|Viele Eltern *glauben*, dass Kinder mehr lesen sollten.|Viele Eltern *sind der Ansicht/sind der Meinung*, dass Kinder mehr lesen sollten.|Birçok ebeveyn çocukların daha çok okuması gerektiğini düşünüyor.
#sifat|🎨|Sıfatlar
sehr groß|riesig/enorm|kocaman, muazzam|Zaten “çok büyük” demektir, önüne sehr gelmez. İsmin önünde ek alır: ein riesiger Garten.|Die Auswahl ist *sehr groß*.|Die Auswahl ist *riesig/enorm*.|Seçenek çok fazla.|Der Unterschied ist *sehr groß*.|Der Unterschied ist *enorm/riesig*.|Fark çok büyük.
sehr schön|wunderschön/traumhaft|çok güzel, rüya gibi|Önüne sehr gelmez. traumhaft daha çok manzara, hava ve tatil için söylenir.|Der Strand war *sehr schön*.|Der Strand war *traumhaft/wunderschön*.|Plaj rüya gibiydi.|Die Landschaft ist *sehr schön*.|Die Landschaft ist *wunderschön/traumhaft*.|Manzara çok güzel.
wichtig|entscheidend/wesentlich|belirleyici, çok önemli|entscheidend daha güçlüdür: sonucu belirleyen şeyi anlatır.|Dieser Punkt ist *wichtig*.|Dieser Punkt ist *entscheidend/wesentlich*.|Bu nokta belirleyici.|Für den Erfolg ist gute Planung *wichtig*.|Für den Erfolg ist gute Planung *entscheidend/wesentlich*.|Başarı için iyi planlama çok önemli.
schwer|anspruchsvoll|zorlu, emek isteyen|İş, görev ve sınav için kullanılır. “Ağır” anlamındaki schwer değişmez: ein schwerer Koffer.|Die Prüfung war *schwer*.|Die Prüfung war *anspruchsvoll*.|Sınav zorluydu.|Meine neue Aufgabe ist *schwer*.|Meine neue Aufgabe ist *anspruchsvoll*.|Yeni görevim emek istiyor.
einfach|unkompliziert|kolay, sorunsuz|Kişi için de söylenir: ein unkomplizierter Mensch (rahat, sorun çıkarmayan biri).|Die Anmeldung ist *einfach*.|Die Anmeldung ist *unkompliziert*.|Kayıt işlemi kolay.|Die Bezahlung war ganz *einfach*.|Die Bezahlung war ganz *unkompliziert*.|Ödeme gayet sorunsuzdu.
schnell|rasch/zügig|çabuk, hızlıca|Bir işin gecikmeden yapıldığını anlatır. Araba ya da koşu hızı için schnell kalır.|Wir müssen *schnell* eine Lösung finden.|Wir müssen *rasch/zügig* eine Lösung finden.|Çabucak bir çözüm bulmalıyız.|Mein Antrag wurde *schnell* bearbeitet.|Mein Antrag wurde *zügig/rasch* bearbeitet.|Başvurum hızlıca işleme alındı.
kaputt|defekt|bozuk, arızalı|Cihazlar için kullanılır, ev sahibine ya da servise yazarken iyi durur. Kırık bardak için kaputt kalır.|Die Heizung ist *kaputt*.|Die Heizung ist *defekt*.|Kalorifer arızalı.|Der Aufzug ist seit gestern *kaputt*.|Der Aufzug ist seit gestern *defekt*.|Asansör dünden beri bozuk.
teuer|kostspielig|pahalı, masraflı|Çok para isteyen iş ve planlar için uygundur. Marketteki ürün için teuer kalır.|Die Reparatur war *teuer*.|Die Reparatur war *kostspielig*.|Tamir masraflıydı.|Ein Umzug ist oft *teuer*.|Ein Umzug ist oft *kostspielig*.|Taşınmak çoğu zaman masraflıdır.
billig|preiswert/günstig|uygun fiyatlı|billig “kalitesiz” havası taşıyabilir. preiswert ve günstig olumludur.|Das Hotel war *billig*.|Das Hotel war *preiswert/günstig*.|Otel uygun fiyatlıydı.|Ich suche ein *billiges* Fahrrad.|Ich suche ein *preiswertes/günstiges* Fahrrad.|Uygun fiyatlı bir bisiklet arıyorum.
interessant|faszinierend/spannend|büyüleyici, çok ilginç|faszinierend çok güçlüdür, gerçekten etkilendiğinde kullan.|Der Vortrag war *interessant*.|Der Vortrag war *faszinierend/spannend*.|Sunum çok ilginçti.|Ich finde dieses Buch *interessant*.|Ich finde dieses Buch *spannend/faszinierend*.|Bu kitabı çok ilginç buluyorum.
#baglac|🔗|Bağlaçlar
aber|jedoch|ancak, fakat|Yazıda çok kullanılır. Cümlenin içine de girer: Ich hatte jedoch keine Zeit.|Die Wohnung ist schön, *aber* zu teuer.|Die Wohnung ist schön, *jedoch* zu teuer.|Daire güzel ancak çok pahalı.|Ich wollte anrufen, hatte *aber* keine Zeit.|Ich wollte anrufen, hatte *jedoch* keine Zeit.|Aramak istedim ancak zamanım yoktu.
deshalb|daher/aus diesem Grund|bu nedenle|Hemen ardından fiil gelir: Daher bin ich …|Ich war krank, *deshalb* bin ich zu Hause geblieben.|Ich war krank, *daher/aus diesem Grund* bin ich zu Hause geblieben.|Hastaydım, bu nedenle evde kaldım.|*Deshalb* bitte ich Sie um Hilfe.|*Aus diesem Grund/Daher* bitte ich Sie um Hilfe.|Bu nedenle sizden yardım rica ediyorum.
trotzdem|dennoch|yine de|Hemen ardından fiil gelir. obwohl ile karıştırma: orada fiil sona gider.|Es regnete, *trotzdem* gingen wir spazieren.|Es regnete, *dennoch* gingen wir spazieren.|Yağmur yağıyordu, yine de yürüyüşe çıktık.|Die Aufgabe war schwer. *Trotzdem* habe ich es versucht.|Die Aufgabe war schwer. *Dennoch* habe ich es versucht.|Görev zordu. Yine de denedim.
weil|da|-dığı için|Genellikle cümlenin başında durur, fiil sona gider. Warum? sorusuna weil ile cevap verilir.|*Weil* ich krank bin, kann ich heute nicht kommen.|*Da* ich krank bin, kann ich heute nicht kommen.|Hasta olduğum için bugün gelemiyorum.|*Weil* der Zug Verspätung hatte, kam ich zu spät.|*Da* der Zug Verspätung hatte, kam ich zu spät.|Tren geciktiği için geç kaldım.
auch|ebenfalls|de, da; aynı şekilde|Danke, ebenfalls! “Size de” demektir. auch wenn (… olsa bile) kalıbı değişmez.|Meine Frau arbeitet *auch* hier.|Meine Frau arbeitet *ebenfalls* hier.|Eşim de burada çalışıyor.|Ich komme *auch* aus der Türkei.|Ich komme *ebenfalls* aus der Türkei.|Ben de Türkiye'den geliyorum.
und auch|sowie|ve ayrıca, hem de|Yalnız kelimeleri sıralarken kullanılır. İki ana cümleyi und bağlar.|Schicken Sie uns den Lebenslauf *und auch* die Zeugnisse.|Schicken Sie uns den Lebenslauf *sowie* die Zeugnisse.|Bize özgeçmişi ve diplomaları gönderin.|Frühstück, Handtücher *und auch* Bettwäsche sind inklusive.|Frühstück, Handtücher *sowie* Bettwäsche sind inklusive.|Kahvaltı, havlu ve nevresim fiyata dahildir.
außerdem|darüber hinaus/zudem|ayrıca, üstelik|Hemen ardından fiil gelir. Başvuru mektubunda çok işe yarar.|*Außerdem* spreche ich Türkisch.|*Darüber hinaus/Zudem* spreche ich Türkisch.|Ayrıca Türkçe konuşuyorum.|Die Wohnung ist hell, *außerdem* liegt sie zentral.|Die Wohnung ist hell, *zudem/darüber hinaus* liegt sie zentral.|Daire aydınlık, üstelik merkezî bir yerde.
wegen|aufgrund|nedeniyle|İkisi de Genitiv ister: aufgrund des Wetters. Meinetwegen, deinetwegen gibi kelimeler değişmez.|*Wegen* des Wetters fällt das Spiel aus.|*Aufgrund* des Wetters fällt das Spiel aus.|Hava nedeniyle maç iptal.|*Wegen* einer Krankheit kann ich nicht kommen.|*Aufgrund* einer Krankheit kann ich nicht kommen.|Bir hastalık nedeniyle gelemiyorum.
zum Beispiel|beispielsweise|örneğin|Kısaltması bspw. Konuşmada zum Beispiel daha doğaldır.|Man kann *zum Beispiel* mit dem Bus fahren.|Man kann *beispielsweise* mit dem Bus fahren.|Örneğin otobüsle gidilebilir.|Einige Länder, *zum Beispiel* Spanien, leben vom Tourismus.|Einige Länder, *beispielsweise* Spanien, leben vom Tourismus.|Bazı ülkeler, örneğin İspanya, turizmle geçiniyor.
wenn|falls/sofern|eğer, -sa|Yalnız koşul anlamında kullanılır. “-dığı zaman” anlamındaki wenn değişmez. Fiil sona gider.|*Wenn* Sie Fragen haben, rufen Sie mich bitte an.|*Falls/Sofern* Sie Fragen haben, rufen Sie mich bitte an.|Sorunuz varsa lütfen beni arayın.|Ich komme mit, *wenn* ich Zeit habe.|Ich komme mit, *falls/sofern* ich Zeit habe.|Zamanım olursa ben de gelirim.
#gorus|💬|Görüş ve tartışma
ich denke|meiner Meinung nach/meines Erachtens|bence, bana göre|Hemen ardından fiil gelir, dass gelmez: Meiner Meinung nach ist …|*Ich denke*, die Miete *ist* zu hoch.|*Meiner Meinung nach/Meines Erachtens* ist die Miete zu hoch.|Bence kira çok yüksek.|*Ich denke*, Sport *ist* wichtig.|*Meiner Meinung nach/Meines Erachtens* ist Sport wichtig.|Bana göre spor önemli.
stimmen|zutreffen|doğru olmak|Ayrılabilir fiildir: Das trifft zu (bu doğru). Das trifft nicht zu (bu doğru değil).|Ich glaube, dass diese Aussage *stimmt*.|Ich glaube, dass diese Aussage *zutrifft*.|Bu ifadenin doğru olduğunu düşünüyorum.|Die Information hat leider nicht *gestimmt*.|Die Information hat leider nicht *zugetroffen*.|Bilgi maalesef doğru değildi.
das Gute|der Vorteil|avantaj, iyi yanı|Çoğulu die Vorteile. Sınavda sık sorulur: Vorteile und Nachteile.|*Das Gute* daran ist, dass man Zeit spart.|*Der Vorteil* daran ist, dass man Zeit spart.|Bunun avantajı zaman kazandırması.|*Das Gute* am Homeoffice ist die Ruhe.|*Der Vorteil* am Homeoffice ist die Ruhe.|Evden çalışmanın avantajı sessizlik.
das Schlechte|der Nachteil|dezavantaj, kötü yanı|Çoğulu die Nachteile. Kalıp: Ein Nachteil ist, dass …|*Das Schlechte* daran ist der Preis.|*Der Nachteil* daran ist der Preis.|Bunun dezavantajı fiyatı.|*Das Schlechte* ist, dass es lange dauert.|*Der Nachteil* ist, dass es lange dauert.|Dezavantajı uzun sürmesi.
für etwas sein|befürworten|desteklemek, yanında olmak|für düşer, konu doğrudan Akkusativ olur: den Plan befürworten.|Ich *bin für* diese Idee.|Ich *befürworte* diese Idee.|Bu fikri destekliyorum.|Viele Eltern *sind für* ein Handyverbot.|Viele Eltern *befürworten* ein Handyverbot.|Birçok ebeveyn telefon yasağını destekliyor.
gegen etwas sein|ablehnen|karşı olmak, reddetmek|gegen düşer, Akkusativ gelir. Ayrılabilir fiildir: Ich lehne den Plan ab.|Ich verstehe, warum viele *gegen* den Plan *sind*.|Ich verstehe, warum viele den Plan *ablehnen*.|Birçok kişinin plana neden karşı olduğunu anlıyorum.|Die Mehrheit *war gegen* das Projekt.|Die Mehrheit hat das Projekt *abgelehnt*.|Çoğunluk projeyi reddetti.
zeigen|verdeutlichen/veranschaulichen|açıkça göstermek|Grafik, örnek ve rakam için kullanılır. Birine yol ya da resim göstermek zeigen kalır.|Dieses Beispiel *zeigt* den Unterschied.|Dieses Beispiel *verdeutlicht/veranschaulicht* den Unterschied.|Bu örnek farkı açıkça gösteriyor.|Die Zahlen *zeigen* das Problem.|Die Zahlen *verdeutlichen/veranschaulichen* das Problem.|Rakamlar sorunu açıkça gösteriyor.
das Problem|die Herausforderung|zorluk, aşılması gereken güçlük|Olumlu bakar: zor ama aşılabilir. Bozulan bir şey için Problem kalır.|Für viele ist die Sprache *ein Problem*.|Für viele ist die Sprache *eine Herausforderung*.|Dil birçok kişi için bir zorluk.|Der Umzug war *ein großes Problem*.|Der Umzug war *eine große Herausforderung*.|Taşınmak büyük bir zorluktu.
auf der anderen Seite|andererseits|diğer yandan|Çift kullanılır: einerseits …, andererseits … (bir yandan … diğer yandan …).|Ein Auto ist praktisch, *auf der anderen Seite* ist es teuer.|Ein Auto ist praktisch, *andererseits* ist es teuer.|Araba kullanışlı, diğer yandan pahalı.|*Auf der anderen Seite* kostet das viel Zeit.|*Andererseits* kostet das viel Zeit.|Diğer yandan bu çok zaman alıyor.
am Ende|abschließend/zum Schluss|son olarak|Sunumu ya da mektubu bitirirken kullanılır. am Ende der Straße (sokağın sonunda) değişmez.|*Am Ende* möchte ich mich bedanken.|*Abschließend/Zum Schluss* möchte ich mich bedanken.|Son olarak teşekkür etmek istiyorum.|*Am Ende* fasse ich die wichtigsten Punkte zusammen.|*Abschließend/Zum Schluss* fasse ich die wichtigsten Punkte zusammen.|Son olarak en önemli noktaları özetliyorum.
#resmi|✉️|Mektup ve e-posta
schicken|senden|göndermek|Geçmişi: hat gesendet. Mektubun sonunda da olur: Ich sende Ihnen freundliche Grüße.|Ich *schicke* Ihnen die Rechnung per E-Mail.|Ich *sende* Ihnen die Rechnung per E-Mail.|Faturayı size e-postayla gönderiyorum.|Bitte *schicken* Sie mir das Formular.|Bitte *senden* Sie mir das Formular.|Lütfen bana formu gönderin.
anrufen oder schreiben|kontaktieren|iletişime geçmek|Kişi Akkusativ olur: Kontaktieren Sie mich. mit gelmez.|Sie können mich jederzeit *anrufen oder mir schreiben*.|Sie können mich jederzeit *kontaktieren*.|Benimle her zaman iletişime geçebilirsiniz.|Bitte *rufen* Sie uns *an oder schreiben Sie uns*.|Bitte *kontaktieren* Sie uns.|Lütfen bizimle iletişime geçin.
einen Termin machen|vereinbaren|(randevu) almak, kararlaştırmak|Kalıp olarak öğren: einen Termin vereinbaren. Geçmişi: hat vereinbart.|Ich möchte einen Termin *machen*.|Ich möchte einen Termin *vereinbaren*.|Randevu almak istiyorum.|Haben Sie schon einen Termin *gemacht*?|Haben Sie schon einen Termin *vereinbart*?|Randevu aldınız mı?
später machen|verschieben/verlegen|ertelemek|Yeni tarih auf + Akkusativ ile söylenir: auf Montag verschieben.|Können wir das Treffen *später machen*?|Können wir das Treffen *verschieben/verlegen*?|Buluşmayı erteleyebilir miyiz?|Ich muss den Termin leider *später machen*.|Ich muss den Termin leider *verschieben/verlegen*.|Maalesef randevuyu ertelemem gerekiyor.
danke sagen|sich bedanken|teşekkür etmek|Kişi bei + Dativ, konu für + Akkusativ: Ich bedanke mich bei Ihnen für …|Ich möchte *Ihnen* für alles *danke sagen*.|Ich möchte mich bei Ihnen für alles *bedanken*.|Size her şey için teşekkür etmek istiyorum.|*Danke* für Ihre Hilfe.|*Ich bedanke mich* für Ihre Hilfe.|Yardımınız için teşekkür ederim.
es tut mir leid|bedauern|üzgün olmak, üzüntü duymak|Resmî yazı dilidir. Arkadaşına Es tut mir leid de.|*Es tut uns leid*, dass Sie warten mussten.|*Wir bedauern*, dass Sie warten mussten.|Beklemek zorunda kaldığınız için üzgünüz.|*Es tut mir leid*, dass ich nicht kommen kann.|*Ich bedaure/Ich bedauere*, dass ich nicht kommen kann.|Gelemediğim için üzgünüm.
die Papiere|die Unterlagen|belgeler, evrak|Bu anlamda hep çoğul kullanılır. Kimlik ve pasaport için Papiere de söylenir.|Haben Sie alle *Papiere* dabei?|Haben Sie alle *Unterlagen* dabei?|Bütün belgeler yanınızda mı?|Die *Papiere* für den Antrag sind vollständig.|Die *Unterlagen* für den Antrag sind vollständig.|Başvuru belgeleri eksiksiz.
die Antwort|die Rückmeldung|geri dönüş, cevap|Mektup sonu için hazır cümle: Ich freue mich auf Ihre Rückmeldung. Soru cevabı Antwort kalır.|Ich freue mich auf Ihre *Antwort*.|Ich freue mich auf Ihre *Rückmeldung*.|Dönüşünüzü bekliyorum.|Vielen Dank für Ihre schnelle *Antwort*.|Vielen Dank für Ihre schnelle *Rückmeldung*.|Hızlı dönüşünüz için çok teşekkürler.
mit dieser E-Mail|anbei/im Anhang|ekte|Hemen ardından fiil gelir: Anbei sende ich … Anhang, e-postanın ekidir.|*Mit dieser E-Mail* sende ich Ihnen meinen Lebenslauf.|*Anbei/Im Anhang* sende ich Ihnen meinen Lebenslauf.|Ekte size özgeçmişimi gönderiyorum.|*Mit dieser E-Mail bekommen* Sie die Rechnung.|*Im Anhang/Anbei* finden Sie die Rechnung.|Faturayı ekte bulabilirsiniz.
wenn möglich|nach Möglichkeit|mümkünse|Kibar bir rica için kullanılır. Möglichst bald “mümkün olduğunca çabuk” demektir.|Bitte antworten Sie *wenn möglich* bis Freitag.|Bitte antworten Sie *nach Möglichkeit* bis Freitag.|Mümkünse cumaya kadar cevap verin.|Ich hätte *wenn möglich* gern einen Termin am Montag.|Ich hätte *nach Möglichkeit* gern einen Termin am Montag.|Mümkünse pazartesiye bir randevu istiyorum.
#fiil2|⚙️|Fiiller 2
anfangen|beginnen|başlamak|Ayrılmaz: Der Kurs beginnt. Geçmişi: hat begonnen. Konu mit + Dativ olur.|Der Kurs *fängt* um neun Uhr *an*.|Der Kurs *beginnt* um neun Uhr.|Kurs saat dokuzda başlıyor.|Wir können jetzt *anfangen*.|Wir können jetzt *beginnen*.|Şimdi başlayabiliriz.
fertig machen|abschließen/beenden|tamamlamak, bitirmek|Okul, meslek eğitimi ve proje için uygundur. abschließen “kilitlemek” de demektir.|Wir müssen das Projekt bis Freitag *fertig machen*.|Wir müssen das Projekt bis Freitag *abschließen/beenden*.|Projeyi cumaya kadar tamamlamalıyız.|Sie hat ihre Ausbildung *fertig gemacht*.|Sie hat ihre Ausbildung *abgeschlossen/beendet*.|Meslek eğitimini tamamladı.
anders werden|sich verändern|değişmek|sich unutulmaz: Die Stadt verändert sich. Bir şeyi değiştirmek: etwas verändern ya da ändern.|Die Stadt *ist* ganz *anders geworden*.|Die Stadt hat sich völlig *verändert*.|Şehir tamamen değişti.|Durch das Internet *ist* vieles *anders geworden*.|Durch das Internet hat sich vieles *verändert*.|İnternetle birlikte birçok şey değişti.
kaufen|erwerben|satın almak, edinmek|Resmîdir, ekmek almak için kaufen de. Bilgi edinmek de olur: Kenntnisse erwerben. Geçmişi: hat erworben.|Die Familie möchte ein Haus *kaufen*.|Die Familie möchte ein Haus *erwerben*.|Aile bir ev satın almak istiyor.|Tickets können Sie online *kaufen*.|Tickets können Sie online *erwerben*.|Biletleri internetten satın alabilirsiniz.
versuchen|sich bemühen|çaba göstermek, gayret etmek|sich unutulmaz: Ich bemühe mich. Ardından zu + fiil gelir. Yemek tatmak: probieren.|Ich *versuche*, pünktlich zu sein.|Ich *bemühe mich*, pünktlich zu sein.|Dakik olmaya gayret ediyorum.|Wir *versuchen*, schnell zu antworten.|Wir *bemühen uns*, schnell zu antworten.|Hızlı cevap vermeye çaba gösteriyoruz.
verstehen|nachvollziehen|anlamak, hak vermek|Birinin duygusunu ya da kararını anlamak için kullanılır. Dili ya da kelimeyi anlamak verstehen kalır.|Ich kann deine Entscheidung gut *verstehen*.|Ich kann deine Entscheidung gut *nachvollziehen*.|Kararını gayet iyi anlıyorum.|Ich kann Ihren Ärger *verstehen*.|Ich kann Ihren Ärger *nachvollziehen*.|Öfkenize hak veriyorum.
geben|zur Verfügung stellen|sağlamak, kullanımına sunmak|Kullanılacak eşya, yer ya da bilgi için söylenir. Kişi Dativ olur: Wir stellen Ihnen … zur Verfügung.|Können Sie mir einen Parkplatz *geben*?|Können Sie mir einen Parkplatz *zur Verfügung stellen*?|Bana bir park yeri sağlayabilir misiniz?|Die Firma hat uns Laptops *gegeben*.|Die Firma hat uns Laptops *zur Verfügung gestellt*.|Şirket bize dizüstü bilgisayar sağladı.
passieren|geschehen|olmak, meydana gelmek|Çekimi: es geschieht, es ist geschehen. Günlük konuşmada Was ist passiert? daha doğaldır.|Der Unfall ist gestern Abend *passiert*.|Der Unfall ist gestern Abend *geschehen*.|Kaza dün akşam meydana geldi.|So etwas *passiert* selten.|So etwas *geschieht* selten.|Böyle bir şey nadiren olur.
haben|verfügen über|sahip olmak|über + Akkusativ ister. Beceri, donanım ve imkân için kullanılır; aile, açlık, zaman için haben kalır.|Ich *habe* gute Deutschkenntnisse.|Ich *verfüge über* gute Deutschkenntnisse.|İyi derecede Almanca bilgim var.|Die Wohnung *hat* einen Balkon.|Die Wohnung *verfügt über* einen Balkon.|Dairenin balkonu var.
kontrollieren|überprüfen|kontrol etmek, gözden geçirmek|Ayrılmaz: Ich überprüfe das. Geçmişi ge- almaz: hat überprüft.|Bitte *kontrollieren* Sie Ihre Angaben.|Bitte *überprüfen* Sie Ihre Angaben.|Lütfen bilgilerinizi kontrol edin.|Der Techniker hat die Heizung *kontrolliert*.|Der Techniker hat die Heizung *überprüft*.|Teknisyen kaloriferi kontrol etti.
#duygu|😊|Duygular ve insanlar
sehr müde|erschöpft|bitkin, tükenmiş|Çok yorulunca söylenir, uykun gelince müde kalır. völlig erschöpft daha da güçlüdür.|Nach der Arbeit bin ich *sehr müde*.|Nach der Arbeit bin ich *erschöpft*.|İşten sonra bitkin oluyorum.|Die Helfer waren am Abend *sehr müde*.|Die Helfer waren am Abend *erschöpft*.|Yardım edenler akşam bitkindi.
sehr froh|überglücklich|çok mutlu|Tek başına çok güçlüdür, önüne sehr gelmez. Konu über + Akkusativ olur.|Wir sind *sehr froh* über die Geburt unserer Tochter.|Wir sind *überglücklich* über die Geburt unserer Tochter.|Kızımızın doğumundan dolayı çok mutluyuz.|Er war *sehr froh*, als er die Stelle bekam.|Er war *überglücklich*, als er die Stelle bekam.|İşi alınca çok mutlu oldu.
sehr traurig|niedergeschlagen/betrübt|üzgün, morali bozuk|Kişi için söylenir. Üzücü bir film ya da haber için traurig kalır.|Sie wirkt heute *sehr traurig*.|Sie wirkt heute *niedergeschlagen/betrübt*.|Bugün morali bozuk görünüyor.|Nach dem Anruf war er *sehr traurig*.|Nach dem Anruf war er *niedergeschlagen/betrübt*.|Telefondan sonra çok üzgündü.
sauer|verärgert|kızgın|sauer konuşma dilidir ve “ekşi” de demektir. Konu über + Akkusativ olur.|Der Kunde ist *sauer*.|Der Kunde ist *verärgert*.|Müşteri kızgın.|Meine Chefin war *sauer* über den Fehler.|Meine Chefin war *verärgert* über den Fehler.|Müdürüm hataya kızmıştı.
Angst haben, dass|befürchten|endişe etmek, korkmak|Ardından dass gelir. Bir şeyden korkmak: Angst haben vor + Dativ.|Ich *habe Angst*, dass wir zu spät kommen.|Ich *befürchte*, dass wir zu spät kommen.|Geç kalacağımızdan endişe ediyorum.|Viele Menschen *haben Angst*, dass die Preise steigen.|Viele Menschen *befürchten*, dass die Preise steigen.|Birçok insan fiyatların artmasından endişe ediyor.
nervös|angespannt|gergin|Ortam için de söylenir: eine angespannte Stimmung (gergin bir hava).|Vor der Prüfung bin ich immer *nervös*.|Vor der Prüfung bin ich immer *angespannt*.|Sınavdan önce hep gergin olurum.|Im Wartezimmer waren alle *nervös*.|Im Wartezimmer waren alle *angespannt*.|Bekleme odasında herkes gergindi.
nett|zuvorkommend/freundlich|nazik, yardımsever|zuvorkommend sen istemeden yardım eden kişidir, hizmet için çok uygundur.|Das Personal war sehr *nett*.|Das Personal war sehr *zuvorkommend/freundlich*.|Personel çok nazikti.|Die Beamtin war *nett* zu uns.|Die Beamtin war *freundlich/zuvorkommend* zu uns.|Memur bize nazik davrandı.
offen|aufgeschlossen|yeniliklere açık|İş başvurusunda iyi durur. Açık kapı ya da mağaza için offen kalır.|Meine neue Kollegin ist sehr *offen*.|Meine neue Kollegin ist sehr *aufgeschlossen*.|Yeni iş arkadaşım yeniliklere çok açık.|Ich bin ein *offener* Mensch.|Ich bin ein *aufgeschlossener* Mensch.|Yeniliklere açık bir insanım.
überrascht|erstaunt/verblüfft|şaşırmış, hayret içinde|verblüfft en güçlüsüdür: şaşkına dönmüş. Konu über + Akkusativ olur.|Ich war *überrascht*, wie gut er Deutsch spricht.|Ich war *erstaunt/verblüfft*, wie gut er Deutsch spricht.|Ne kadar iyi Almanca konuştuğuna şaşırdım.|Alle waren *überrascht* über das Ergebnis.|Alle waren *verblüfft/erstaunt* über das Ergebnis.|Herkes sonuca şaşırdı.
mögen|schätzen|değer vermek, takdir etmek|Saygı da anlatır. Aynı kelime “tahmin etmek” de demektir. Yemek için mögen kalır.|Ich *mag* die Ruhe hier.|Ich *schätze* die Ruhe hier.|Buradaki sessizliğe değer veriyorum.|Unsere Kunden *mögen* den guten Service.|Unsere Kunden *schätzen* den guten Service.|Müşterilerimiz iyi hizmeti takdir ediyor.
#isim|🏷️|İş hayatı ve isimler
die Arbeit|die Tätigkeit|iş, görev|Özgeçmiş ve iş başvurusunda kullanılır. “İşe gitmek” değişmez: zur Arbeit gehen.|Ich suche eine neue *Arbeit*.|Ich suche eine neue *Tätigkeit*.|Yeni bir iş arıyorum.|Meine *Arbeit* im Büro gefällt mir.|Meine *Tätigkeit* im Büro gefällt mir.|Bürodaki işimi seviyorum.
der Chef|der Vorgesetzte|amir, üst|Sıfat gibi çekilir: mein Vorgesetzter, mit meinem Vorgesetzten. Kadın için: meine Vorgesetzte.|Ich muss das mit meinem *Chef* besprechen.|Ich muss das mit meinem *Vorgesetzten* besprechen.|Bunu amirimle görüşmem gerekiyor.|Mein *Chef* ist im Urlaub.|Mein *Vorgesetzter* ist im Urlaub.|Amirim izinde.
das Geld|das Gehalt|maaş|Çalışana her ay ödenen paradır. Saat ücreti için der Lohn denir. Cebindeki para Geld kalır.|Ich bekomme mein *Geld* am Monatsende.|Ich bekomme mein *Gehalt* am Monatsende.|Maaşımı ay sonunda alıyorum.|Sie verdient gutes *Geld*.|Sie bekommt ein gutes *Gehalt*.|İyi bir maaş alıyor.
die Leute|die Menschen/die Personen|insanlar, kişiler|Sayı verirken Personen uygundur: ein Tisch für vier Personen.|Viele *Leute* leben allein.|Viele *Menschen/Personen* leben allein.|Birçok insan yalnız yaşıyor.|In den Raum passen 50 *Leute*.|In den Raum passen 50 *Personen/Menschen*.|Salona 50 kişi sığıyor.
die Sache|die Angelegenheit|konu, mesele|Resmî konular için kullanılır. Eşya anlamındaki Sachen değişmez: meine Sachen.|Ich schreibe Ihnen in einer wichtigen *Sache*.|Ich schreibe Ihnen in einer wichtigen *Angelegenheit*.|Size önemli bir konuda yazıyorum.|Wir müssen diese *Sache* schnell klären.|Wir müssen diese *Angelegenheit* schnell klären.|Bu meseleyi çabuk çözmeliyiz.
die Idee|der Vorschlag|öneri|Artikel değişir: meine Idee → mein Vorschlag. Kalıp: einen Vorschlag machen.|Ich habe *eine Idee* für das Wochenende.|Ich habe *einen Vorschlag* für das Wochenende.|Hafta sonu için bir önerim var.|*Ihre Idee* gefällt mir gut.|*Ihr Vorschlag* gefällt mir gut.|Öneriniz hoşuma gitti.
die Chance|die Gelegenheit|fırsat|Uygun an demektir: bei Gelegenheit (fırsat olunca). “Olasılık” anlamındaki Chance değişmez.|Das ist eine gute *Chance*.|Das ist eine gute *Gelegenheit*.|Bu iyi bir fırsat.|Endlich habe ich die *Chance*, Deutsch zu sprechen.|Endlich habe ich die *Gelegenheit*, Deutsch zu sprechen.|Nihayet Almanca konuşma fırsatım var.
der Grund|die Ursache|neden, sebep|Bir olaya yol açan şeydir. Kişisel gerekçe Grund kalır: Ich habe meine Gründe.|*Der Grund* für den Brand ist unklar.|*Die Ursache* für den Brand ist unklar.|Yangının nedeni belli değil.|Die Polizei sucht *den Grund* für den Unfall.|Die Polizei sucht *die Ursache* für den Unfall.|Polis kazanın nedenini araştırıyor.
der Anfang|der Beginn|başlangıç|am Anfang → zu Beginn. Tarih verirken doğaldır: Beginn: 1. März.|Der *Anfang* des Kurses ist am Montag.|Der *Beginn* des Kurses ist am Montag.|Kursun başlangıcı pazartesi.|*Am Anfang* war alles schwer.|*Zu Beginn* war alles schwer.|Başlangıçta her şey zordu.
das Treffen|die Besprechung|toplantı, görüşme|İş toplantısı için kullanılır. Arkadaşlarla buluşma Treffen kalır.|Um zehn Uhr habe ich *ein Treffen*.|Um zehn Uhr habe ich *eine Besprechung*.|Saat onda toplantım var.|*Das Treffen* mit dem Team dauert eine Stunde.|*Die Besprechung* mit dem Team dauert eine Stunde.|Ekiple toplantı bir saat sürüyor.
`;

/* ---------- veri ---------- */
const BES = (() => { const out = []; let g = null;
  for (const raw of window.BESSER_RAW.split('\n')) { const l = raw.trim(); if (!l) continue;
    if (l[0] === '#') { const [id, e, n] = l.slice(1).split('|'); out.push(g = { id, e, n, v: [] }); continue; }
    const [a, b, tr, note, a1, b1, t1, a2, b2, t2] = l.split('|');
    g.v.push({ id: g.id + ':' + a, a, b: b.split('/'), tr, note, ex: [{ a: a1, b: b1, tr: t1 }, { a: a2, b: b2, tr: t2 }] }); }
  return out; })();
const BES_ALL = BES.flatMap(g => g.v), BES_T = Object.fromEntries(BES_ALL.map(x => [x.id, x]));
const BES_ARROW = '<svg class="dis-ar" viewBox="0 0 40 20" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h32M27 3l8 7-8 7"/></svg>';
/* Kayıt (S.besser): { box, due } — kurallar tekrar.js'te */
const besS = () => (S.besser = S.besser || {});
const besKnown = x => ((besS()[x.id] || {}).box || 0) > 0;
const besDue = () => { const now = Date.now(); return BES_ALL.filter(x => { const r = besS()[x.id]; return r && (r.due || 0) <= now; }); };
function besGrade(id, ok) { const s = besS(); TEKRAR.next(s[id] || (s[id] = { box: 0, due: 0 }), ok); save(); markAct(); }
const besOpts = s => (/\*([^*]+)\*/.exec(s) || ['', ''])[1].split('/');
const besPlain = s => s.replace(/\*([^*]+)\*/g, (_, m) => m.split('/')[0]);
const besMark = (s, cls) => s.split(/(\*[^*]+\*)/).map(p => p[0] === '*' && p.length > 1 ? `<span class="${cls}">${esc(p.slice(1, -1).split('/')[0])}</span>` : esc(p)).join('');
const besNorm = s => s.trim().split(/\s+/).map(w => normTok(w, 'de')).filter(Boolean).join(' ').replace(/^sich /, '');
const besOk = (opts, typed) => { const t = besNorm(typed || ''); return !!t && opts.some(o => besNorm(o) === t); };
// Yaz adımı: tek isimde artikel yazılmasa da kabul (Tätigkeit = die Tätigkeit); yanlış artikel kabul edilmez. Uyan karşılığı döndürür.
const besHit = (opts, typed) => opts.find(o => besOk([o], typed) || (/^(der|die|das) \p{Lu}\S*$/u.test(o) && besOk([o.slice(4)], typed)));
const besPlay = de => canSpeak() ? `<button class="iconbtn" data-say="${esc(de)}" aria-label="Dinle">${ICON.play}</button>` : '';

/* ---------- ekranlar ---------- */
let besCur = null, besTest = null, besSent = null; // besCur: { g, shown:Set, open, just }
const besG = () => BES.find(g => g.id === (besCur && besCur.g)) || BES[0];
function besGo(t) { tab = t; render(); $('#main').scrollTop = 0; }
function viewBesser() {
  const n = BES_ALL.filter(besKnown).length, due = besDue().length, nx = BES.find(g => g.v.some(x => !besKnown(x)));
  return secHead('Daha iyi söyle', 'Basit kelimeden B1/B2 kelimesine')
    + `<div class="sheet dis-hero"><div class="dis-demo" lang="de"><b>oft</b>${BES_ARROW}<span class="dis-ln"><i class="dis-pen">häufig</i></span></div>
      <p>Bildiğin basit kelimenin daha iyi karşılığını öğren. Mektupta ve sınav konuşmasında fark eder.</p>
      <div class="pbar2" role="progressbar" aria-valuemin="0" aria-valuemax="${BES_ALL.length}" aria-valuenow="${n}" aria-label="İlerleme"><i style="width:${100 * n / BES_ALL.length}%;background:var(--rose)"></i></div>
      <span class="muted small">${n} / ${BES_ALL.length} kelime öğrenildi</span></div>
    ${due ? `<button class="btn primary wide obtn dis-go" data-act="besdue">🔁 Tekrar · ${Math.min(due, 10)} kelime</button>` : ''}
    <div class="lrows">${BES.map(g => { const k = g.v.filter(besKnown).length;
      return `<button class="lrow" data-besg="${g.id}"><span><span aria-hidden="true">${g.e}</span> <b>${esc(g.n)}</b>${g === nx ? ' <em class="dis-nx">sıradaki</em>' : ''}<br><span class="muted small" lang="de">${g.v.slice(0, 4).map(x => esc(x.a)).join(' · ')} …</span></span><span class="muted small" style="white-space:nowrap">${k === g.v.length ? '✓ ' : ''}${k}/${g.v.length} ${CHEV}</span></button>`; }).join('')}</div>
    <div class="tip">💡 Bu kelimeler her cümlede birbirinin yerine geçmez. Her kelimenin altındaki <b>Dikkat</b> notunu oku.</div>`;
}
const besSteps = i => `<div class="dis-steps">${['1 · Gör', '2 · Yaz', '3 · Cümlede kullan'].map((l, k) => `<button data-besstep="${k}" aria-pressed="${k === i}">${l}</button>`).join('')}</div>`;
const besLeft = (x, i) => `<span class="dis-a"><em>${i + 1}.</em><span><b lang="de">${esc(x.a)}</b><small>${esc(x.tr)}</small></span></span>${BES_ARROW}`;
function viewBesserK() {
  const g = besG(), c = besCur || (besCur = { g: g.id, shown: new Set(), open: null }), all = c.shown.size >= g.v.length, just = c.just; c.just = null;
  return secHead(`${g.e} ${esc(g.n)}`, 'Önce tahmin et, sonra satıra dokun') + besSteps(0)
    + `<section class="sheet dis-sheet"><div class="dis-top" lang="de">A1/A2 <em>vs</em> B1/B2</div><ol class="dis-list">${g.v.map((x, i) => { const sh = c.shown.has(x.id), op = c.open === x.id;
      return `<li><button class="dis-row" data-besrow="${esc(x.id)}" aria-expanded="${op}">${besLeft(x, i)}<span class="dis-ln" lang="de">${sh ? `<i class="dis-pen${just === x.id ? ' anim' : ''}">${esc(x.b[0])}</i>` : ''}</span></button>
        ${op ? `<div class="dis-det">${x.b.length > 1 ? `<p>Bir seçenek daha: <b lang="de">${x.b.slice(1).map(esc).join(', ')}</b></p>` : ''}
          <p class="dis-note"><b>Dikkat:</b> ${esc(x.note)}</p>
          ${x.ex.map(e => `<div class="dis-ex">${besPlay(besPlain(e.b))}<div><s lang="de">${esc(besPlain(e.a))}</s><p lang="de">${besMark(e.b, 'dis-hl')}</p><small>${esc(e.tr)}</small></div></div>`).join('')}</div>` : ''}</li>`; }).join('')}</ol></section>
    ${all ? '' : `<button class="btn wide" data-act="besall">Hepsini göster</button>`}
    <button class="btn primary wide obtn dis-go" data-besstep="1">✍️ Şimdi sen yaz →</button>`;
}
/* 2 · Yaz */
function besFocus() { const i = $('.dis-in'); if (i && matchMedia('(hover:hover)').matches) i.focus(); } // telefonda klavye kendiliğinden açılmasın
function besStartTest(ids, due) {
  if (!ids.length) { toast('Şu an tekrar bekleyen kelime yok'); return; }
  besTest = { due, ids, val: {}, res: null, n: ids.length, ok: 0, round: 1 }; besGo('bessert'); besFocus();
}
function viewBesserT() {
  const T = besTest; if (!T) return viewBesser();
  const bad = T.res ? T.ids.filter(id => !T.res[id]).length : 0;
  const foot = !T.res ? `<button class="btn primary wide obtn dis-go" data-act="bescheck">Kontrol et</button>`
    : bad ? `<button class="btn primary wide obtn dis-go" data-act="besretry">↺ Yanlışları tekrar yaz · ${bad}</button>`
      : `<div class="ofb ok"><b>${T.round === 1 ? 'Harika, hepsi ilk denemede doğru!' : `Tamam! ${T.n} kelimeden ${T.ok} tanesini ilk denemede bildin.`}</b>Kelimeler unutmadan hemen önce “Bugün çalış”ta yeniden karşına çıkacak.</div>
        ${T.due ? `<button class="btn primary wide obtn dis-go" data-act="beshome">Tamam</button>` : `<button class="btn primary wide obtn dis-go" data-besstep="2">💬 Cümlede kullan →</button>`}`;
  return secHead(T.due ? '🔁 Tekrar' : `${besG().e} ${esc(besG().n)}`, T.round > 1 ? 'Yanlışları bir daha yaz' : 'Daha iyi karşılığını çizginin üstüne yaz') + (T.due ? '' : besSteps(1))
    + `<section class="sheet dis-sheet"><ol class="dis-list">${T.ids.map((id, i) => { const x = BES_T[id], v = T.val[id] || '';
      const right = !T.res ? `<input class="dis-in dis-pen" data-besin="${esc(id)}" value="${esc(v)}" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="${i + 1 < T.ids.length ? 'next' : 'done'}" aria-label="${esc(x.a)} için daha iyi karşılık">`
        : `<span class="dis-ln" lang="de">${T.res[id] ? `<i class="dis-pen">${esc(besHit(x.b, v))}</i><u class="ok" aria-label="doğru">✓</u>` : `${v.trim() ? `<s class="dis-pen">${esc(v)}</s>` : ''}<i class="dis-pen red">${esc(x.b[0])}</i>`}</span>`;
      return `<li><div class="dis-row">${besLeft(x, i)}${right}</div></li>`; }).join('')}</ol></section>${foot}`;
}
function besCheck() {
  const T = besTest; if (!T || T.res) return;
  if (!T.ids.some(id => (T.val[id] || '').trim())) { toast('Önce en az bir kelime yaz'); return; }
  T.res = {}; for (const id of T.ids) { const ok = T.res[id] = !!besHit(BES_T[id].b, T.val[id]); if (ok && T.round === 1) T.ok++; besGrade(id, ok); }
  render(); $('#main').scrollTop = 0;
}
/* 3 · Cümlede kullan */
function besStartSent() {
  const items = shuffle(besG().v.slice()).map(x => ({ id: x.id, k: Math.floor(Math.random() * x.ex.length) }));
  besSent = { items, n: items.length, i: 0, ok: 0, val: '', res: null, hint: false }; besGo('bessers'); besFocus();
}
function viewBesserS() {
  const Q = besSent; if (!Q) return viewBesser();
  const g = besG(), head = secHead(`${g.e} ${esc(g.n)}`, 'Cümleyi daha iyi kelimeyle söyle') + besSteps(2);
  if (Q.i >= Q.items.length) { const nx = BES[BES.indexOf(g) + 1];
    return head + `<div class="sheet ofin"><p class="big">🎉</p><b>${Q.n} cümleden ${Q.ok} tanesini ilk denemede bildin</b><p class="muted small">${Q.ok === Q.n ? 'Harika, hepsi doğru!' : 'Yanlışlar “Bugün çalış”ta yeniden gelecek.'}</p></div>
      ${nx ? `<button class="btn primary wide obtn dis-go" data-besg="${nx.id}">Sıradaki konu: ${esc(nx.n)} →</button>` : ''}<button class="btn wide" data-besstep="2">↺ Bir daha</button><button class="btn wide" data-act="beshome">Konulara dön</button>`; }
  const it = Q.items[Q.i], x = BES_T[it.id], e = x.ex[it.k], opts = besOpts(e.b), done = Q.res !== null, [pre, , post] = e.b.split('*');
  const gap = done ? `<span class="dis-pen${Q.res ? '' : ' red'}">${esc(Q.res ? Q.val.trim() : opts[0])}</span>`
    : `<input class="dis-in dis-gap dis-pen" data-besgap style="width:${Math.max(5, Math.max(...opts.map(o => o.length)) * 0.5).toFixed(1)}em" value="${esc(Q.val)}" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Boşluk">`;
  return head + `<div class="oscore"><span>Cümle ${Q.i + 1} / ${Q.items.length}</span><span>✓ ${Q.ok}</span></div>
    <section class="sheet dis-q"><p class="dis-from" lang="de">${besMark(e.a, 'dis-old')}</p><span class="dis-down" aria-hidden="true">↓</span><p class="dis-to" lang="de">${esc(pre)}${gap}${esc(post)}</p><small class="muted">${esc(e.tr)}</small>
      ${!done && Q.hint ? `<small class="dis-hint">İpucu: ${esc(x.a)} → <b lang="de">${esc(x.b.find(b => besNorm(b)[0] === besNorm(opts[0])[0]) || x.b[0])}</b></small>` : ''}</section>
    ${done ? `<div class="ofb ${Q.res ? 'ok' : 'no'}"><b>${Q.res ? 'Doğru!' : `Doğru cevap: <span lang="de">${esc(opts.join(' / '))}</span>`}</b>${Q.res ? '' : `Sen: <s lang="de">${esc(Q.val.trim())}</s>. `}${esc(x.note)}${Q.res ? '' : ' Bu cümle sonra tekrar gelecek.'}</div>
      <div class="oex-line">${besPlay(besPlain(e.b))}<span lang="de">${besMark(e.b, 'dis-hl')}</span></div>
      <button class="btn primary wide obtn dis-go" data-act="besnext">${Q.i + 1 < Q.items.length ? 'Sonraki cümle →' : 'Sonucu gör →'}</button>`
      : `<button class="btn primary wide obtn dis-go" data-act="bescheck2">Kontrol et</button>${Q.hint ? '' : `<button class="btn wide" data-act="beshint">İpucu</button>`}`}`;
}
function besCheckSent() {
  const Q = besSent, it = Q && Q.items[Q.i]; if (!it || Q.res !== null) return;
  if (!Q.val.trim()) { toast('Önce boşluğa yaz'); return; }
  const e = BES_T[it.id].ex[it.k]; Q.res = besOk(besOpts(e.b), Q.val);
  if (Q.res && !it.re) Q.ok++;
  if (!Q.res) Q.items.push({ ...it, re: 1 });
  besGrade(it.id, Q.res); render(); if (Q.res && speech.synth) speak(besPlain(e.b));
}
/* ---------- olaylar ---------- */
function besHandle(t, a) {
  const d = t.dataset;
  if (d.besg) { besCur = { g: d.besg, shown: new Set(), open: null }; besGo('besserk'); return true; }
  if (d.besstep) { if (d.besstep === '0') besGo('besserk'); else if (d.besstep === '1') besStartTest(besG().v.map(x => x.id), false); else besStartSent(); return true; }
  if (d.besrow && besCur) { const id = d.besrow;
    if (!besCur.shown.has(id)) { besCur.shown.add(id); besCur.open = besCur.just = id; markAct(); if (canSpeak()) speak(BES_T[id].b[0]); } else besCur.open = besCur.open === id ? null : id;
    render(); const r = [...document.querySelectorAll('[data-besrow]')].find(x => x.dataset.besrow === id); if (r) r.parentNode.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return true; }
  if (a === 'hback' && tab === 'bessert' && besTest && besTest.due) { besGo('besser'); return true; }
  if (!a || !/^bes/.test(a)) return false;
  if (a === 'besall') { for (const x of besG().v) besCur.shown.add(x.id); render(); }
  else if (a === 'besdue') besStartTest(besDue().slice(0, 10).map(x => x.id), true);
  else if (a === 'bescheck') besCheck();
  else if (a === 'besretry') { const T = besTest; T.ids = T.ids.filter(id => !T.res[id]); T.res = null; T.val = {}; T.round++; render(); $('#main').scrollTop = 0; besFocus(); }
  else if (a === 'bescheck2') besCheckSent();
  else if (a === 'beshint') { besSent.hint = true; render(); besFocus(); }
  else if (a === 'besnext') { Object.assign(besSent, { i: besSent.i + 1, val: '', res: null, hint: false }); render(); $('#main').scrollTop = 0; besFocus(); }
  else if (a === 'beshome') besGo('besser');
  return true;
}
document.addEventListener('input', e => { const d = e.target.dataset || {}; if (d.besin && besTest) besTest.val[d.besin] = e.target.value; else if (d.besgap !== undefined && besSent) besSent.val = e.target.value; });
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !e.target.classList || !e.target.classList.contains('dis-in')) return;
  e.preventDefault();
  if (e.target.dataset.besgap !== undefined) { besCheckSent(); return; }
  const all = [...document.querySelectorAll('.dis-in')], nx = all[all.indexOf(e.target) + 1];
  if (nx) nx.focus(); else { e.target.blur(); besCheck(); }
});
