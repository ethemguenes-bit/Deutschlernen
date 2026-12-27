// Mesleki Almanca (A1–B2): sekiz modül. İçerik bu uygulama için yapay zekâ ile yazıldı; öğretmen ya da meslek uzmanı incelemesinden geçmedi.
// "=kimlik|emoji|ad|açıklama" · "#gram" ilgili gramer konuları · "#kil" cep kılavuzundaki ilgili durumlar (cümleler orada durur, burada tekrarlanmaz)
// ">k" kelimeler: "seviye|Almanca" (kelime listesinde varsa anlam ve çoğul oradan gelir) ya da "seviye|Almanca|çoğul|Türkçe" ("-": genelde tekil, "*": çoğul kelime)
// ">s" kalıplar: "seviye|Türkçe|Almanca"
// ">d seviye|Almanca başlık|Türkçe başlık|A rolü|B rolü|senin rolün|sesler (isteğe bağlı: CK = A erkek, B kadın; KC tersi)" ve altında "A: Almanca|Türkçe"
// Kimlikler sıradan gelir (kargo:s0, kargo:d1 …): yeni satırı bölümün sonuna ekle.
window.MESLEK_RAW = `
=kargo|📦|Kargo ve posta|Paket dağıtımı, teslimat ve adres sorunları
#gram A1-19,A1-20,A2-11,A2-10,A2-25,B1-18,B1-20,B2-21
#kil post,online
>k
A1|das Paket
A1|der Brief
A1|die Adresse
A1|die Klingel
A1|der Nachbar
A2|der Empfänger
A2|der Absender
A2|die Unterschrift
A2|der Briefkasten
A2|der Lieferwagen|Lieferwagen|kargo aracı, teslimat minibüsü
B1|die Zustellung
B1|die Sendungsnummer|Sendungsnummern|gönderi takip numarası
B1|die Benachrichtigungskarte|Benachrichtigungskarten|bildirim kartı
B1|der Ablageort|Ablageorte|paketin bırakılacağı kararlaştırılmış yer
B1|die Tour|Touren|dağıtım turu
B2|der Zustellversuch|Zustellversuche|teslimat denemesi
B2|die Annahme verweigern|teslim almayı reddetmek
B2|die Ersatzzustellung|Ersatzzustellungen|alıcı yerine başkasına teslim
B2|unzustellbar|teslim edilemez
B2|unter Vorbehalt|itiraz hakkını saklı tutarak
>s
A1|Sizin için bir paketim var.|Ich habe ein Paket für Sie.
A1|Burası Bahnhofstraße 12 mi?|Ist das hier die Bahnhofstraße 12?
A1|Siz Bayan Weber misiniz?|Sind Sie Frau Weber?
A1|Hangi kat?|Welcher Stock?
A2|Lütfen burayı parmağınızla imzalayın.|Unterschreiben Sie bitte hier mit dem Finger.
A2|Komşunuz için bir paket alabilir misiniz?|Könnten Sie ein Paket für Ihren Nachbarn annehmen?
A2|Paketi kapının önüne bırakıyorum.|Ich stelle das Paket vor die Tür.
A2|Zilin üstünde isim yok.|Auf der Klingel steht kein Name.
B1|Kimse evde olmadığı için bir kart bıraktım.|Ich habe eine Karte eingeworfen, weil niemand zu Hause war.
B1|Paketiniz yarın öğleden önce teslim edilecek.|Ihr Paket wird morgen Vormittag zugestellt.
B1|Paketi şubeden yedi gün içinde alabilirsiniz.|Sie können das Paket innerhalb von sieben Tagen in der Filiale abholen.
B1|Adres eksik; bina numarası yok.|Die Adresse ist unvollständig, die Hausnummer fehlt.
B2|Alıcı teslim almayı reddederse gönderi geri gider.|Falls der Empfänger die Annahme verweigert, geht die Sendung zurück.
B2|Hasar teslimatta hemen kayda geçirilmelidir.|Der Schaden muss sofort bei der Zustellung festgehalten werden.
B2|İki başarısız denemeden sonra gönderi şubede saklanır.|Nach zwei erfolglosen Zustellversuchen wird die Sendung in der Filiale gelagert.
B2|Bıraktığım yeri fotoğrafla belgeledim.|Den Ablageort habe ich mit einem Foto dokumentiert.
>d A1|Ein Paket für Sie|Size bir paket|Kurye|Müşteri|A
A: Guten Morgen! Ich habe ein Paket für Frau Weber.|Günaydın! Bayan Weber için bir paketim var.
B: Guten Morgen! Das bin ich.|Günaydın! Benim.
A: Wunderbar. Unterschreiben Sie bitte hier.|Harika. Lütfen burayı imzalayın.
B: Gern. Ist das Paket schwer?|Tabii. Paket ağır mı?
A: Nein, es ist ganz leicht.|Hayır, çok hafif.
B: Vielen Dank! Schönen Tag noch!|Çok teşekkürler! İyi günler!
>d A2|Der Nachbar ist nicht da|Komşu evde yok|Kurye|Komşu|A
A: Guten Tag! Herr Kaya macht nicht auf. Könnten Sie sein Paket annehmen?|İyi günler! Bay Kaya kapıyı açmıyor. Paketini alabilir misiniz?
B: Ja, kein Problem. Wann kommt er zurück?|Evet, sorun değil. Ne zaman döner?
A: Das weiß ich leider nicht. Ich werfe ihm eine Karte in den Briefkasten.|Maalesef bilmiyorum. Posta kutusuna bir kart atıyorum.
B: Gut, dann weiß er Bescheid.|İyi, o zaman haberi olur.
A: Wie ist Ihr Name, bitte?|Adınız nedir, lütfen?
B: Schneider, zweiter Stock links.|Schneider, ikinci kat solda.
A: Danke für Ihre Hilfe, Frau Schneider!|Yardımınız için teşekkürler Bayan Schneider!
>d B1|Wo ist meine Sendung?|Gönderim nerede?|Müşteri|Müşteri hizmetleri|B
A: Guten Tag, ich warte seit drei Tagen auf mein Paket.|İyi günler, üç gündür paketimi bekliyorum.
B: Das tut mir leid. Können Sie mir bitte die Sendungsnummer nennen?|Üzgünüm. Bana takip numarasını söyler misiniz?
A: Einen Moment, sie steht in der E-Mail. Sie endet mit 4711.|Bir dakika, e-postada yazıyor. 4711 ile bitiyor.
B: Danke. Ihr Paket ist beschädigt worden und wird gerade neu verpackt.|Teşekkürler. Paketiniz hasar görmüş ve şu an yeniden paketleniyor.
A: Und wann bekomme ich es endlich?|Peki sonunda ne zaman elime geçecek?
B: Es wird voraussichtlich morgen zugestellt. Sie bekommen vorher eine Nachricht.|Muhtemelen yarın teslim edilecek. Öncesinde bir mesaj alacaksınız.
A: Gut. Falls ich nicht da bin, legen Sie es bitte in die Garage.|İyi. Evde olmazsam lütfen garaja bırakın.
B: Das notiere ich als Ablageort.|Bunu bırakılacak yer olarak not ediyorum.
>d B2|Beschädigte Ware|Hasarlı mal|Kurye|Alıcı|A
A: Guten Tag, ich habe eine Lieferung für Ihre Firma. Der Karton ist leider an einer Ecke eingedrückt.|İyi günler, firmanıza bir teslimatım var. Koli maalesef bir köşesinden ezilmiş.
B: Dann nehme ich die Sendung nur unter Vorbehalt an.|O halde gönderiyi yalnız itiraz hakkımı saklı tutarak alıyorum.
A: Das ist in Ordnung. Ich vermerke den Schaden im Gerät und mache ein Foto.|Sorun değil. Hasarı cihaza işliyorum ve bir fotoğraf çekiyorum.
B: Was passiert, wenn der Inhalt ebenfalls beschädigt ist?|İçindeki de hasarlıysa ne olur?
A: In diesem Fall sollten Sie den Schaden sofort schriftlich melden und die Verpackung aufbewahren.|Bu durumda hasarı hemen yazılı bildirmeli ve ambalajı saklamalısınız.
B: Könnte ich die Annahme auch ganz verweigern?|Teslim almayı tamamen reddedebilir miyim?
A: Selbstverständlich. Dann geht die Sendung an den Absender zurück.|Elbette. O zaman gönderi göndericiye geri gider.
B: Ich nehme sie an, aber bitte notieren Sie den Zustand genau.|Alıyorum ama lütfen durumunu ayrıntılı not edin.

=lojistik|🚛|Lojistik|Depo, sipariş toplama, yükleme ve iş güvenliği
#gram A1-22,A1-24,A2-11,A2-08,A2-26,B1-18,B1-23,B2-07,B2-20
#kil isyeri
>k
A1|der Karton|Kartons|koli, karton kutu
A1|schwer
A1|die Halle|Hallen|hal, büyük kapalı alan
A1|die Schicht
A2|das Lager|Lager|depo
A2|das Regal
A2|die Palette|Paletten|palet
A2|der Gabelstapler|Gabelstapler|forklift
A2|die Lieferung
B1|der Lieferschein|Lieferscheine|irsaliye
B1|verladen|(araca) yüklemek
B1|kommissionieren|siparişe göre ürün toplamak
B1|der Wareneingang|-|mal kabul
A1|die Sicherheitsschuhe|*|iş güvenliği ayakkabısı
B1|die Rampe|Rampen|yükleme rampası
B2|der Bestand|Bestände|stok, mevcut miktar
B2|die Ladungssicherung|-|yük güvenliği, yükü sabitleme
B2|der Engpass|Engpässe|darboğaz, sıkıntı
B2|die Inventur|Inventuren|sayım, envanter
B2|die Abweichung|Abweichungen|sapma, fark
>s
A1|Koliler nereye gidiyor?|Wohin kommen die Kartons?
A1|Dikkat, bu çok ağır!|Vorsicht, das ist sehr schwer!
A1|Kaç koli var?|Wie viele Kartons sind es?
A1|Lütfen bana yardım et.|Hilf mir bitte.
A2|Paleti rafın yanına koy.|Stell die Palette neben das Regal.
A2|Forklift kullanma belgem var.|Ich habe einen Staplerschein.
A2|Kamyon saat yedide geliyor.|Der Lkw kommt um sieben Uhr.
A2|Barkodu okutman gerekiyor.|Du musst den Barcode scannen.
B1|İki koli eksik, irsaliyeyle uyuşmuyor.|Zwei Kartons fehlen, das stimmt nicht mit dem Lieferschein überein.
B1|Mal şu anda yükleniyor.|Die Ware wird gerade verladen.
B1|Vardiya bitmeden siparişi hazırlamalıyız.|Wir müssen den Auftrag fertig machen, bevor die Schicht endet.
B1|Acil çıkışlar boş kalmalıdır.|Die Notausgänge müssen frei bleiben.
B2|Yük yeterince sabitlenmemiş.|Die Ladung ist nicht ausreichend gesichert.
B2|Sayımda bir fark tespit ettik.|Bei der Inventur haben wir eine Abweichung festgestellt.
B2|Darboğaz yüzünden sevkiyat iki gün gecikiyor.|Aufgrund eines Engpasses verzögert sich die Lieferung um zwei Tage.
B2|Hasarlı palet ayrıldı, böylece kimse yanlışlıkla yüklemeyecek.|Die beschädigte Palette ist gesperrt, sodass sie niemand versehentlich verlädt.
>d A1|Der erste Tag|İlk gün|Yeni çalışan|Ekip lideri|A
A: Guten Morgen, ich bin Emre. Ich bin neu hier.|Günaydın, ben Emre. Burada yeniyim.
B: Hallo Emre! Ich bin Sabine. Hast du Sicherheitsschuhe?|Merhaba Emre! Ben Sabine. İş ayakkabın var mı?
A: Ja, sie sind in meiner Tasche.|Evet, çantamda.
B: Gut. Zieh sie bitte an.|İyi. Lütfen giy.
A: Wo ist mein Arbeitsplatz?|Çalışma yerim nerede?
B: Dort, in Halle zwei.|Orada, iki numaralı halde.
>d A2|Die Palette|Palet|Depo çalışanı|Meslektaş|A
A: Wohin soll ich diese Palette stellen?|Bu paleti nereye koyayım?
B: Stell sie bitte neben die Rampe drei.|Lütfen üç numaralı rampanın yanına koy.
A: Sie ist sehr schwer. Kannst du mir helfen?|Çok ağır. Bana yardım edebilir misin?
B: Nimm lieber den Hubwagen. Er steht hinter dem Regal.|Transpaleti al daha iyi. Rafın arkasında duruyor.
A: Ach ja, ich sehe ihn. Wann kommt der Lkw?|Ha evet, görüyorum. Kamyon ne zaman geliyor?
B: Um halb zehn. Wir haben noch zwanzig Minuten.|Dokuz buçukta. Daha yirmi dakikamız var.
>d B1|Es fehlt etwas|Bir şey eksik|Mal kabul görevlisi|Kamyon şoförü|A
A: Laut Lieferschein sind es zwölf Kartons, aber ich zähle nur zehn.|İrsaliyeye göre on iki koli var ama ben yalnız on tane sayıyorum.
B: Komisch. Beim Beladen waren alle da.|Tuhaf. Yüklerken hepsi vardı.
A: Können wir noch einmal zusammen im Lkw nachsehen?|Kamyona birlikte bir daha bakabilir miyiz?
B: Klar. Ah, hier hinten stehen noch zwei, die gehören aber einem anderen Kunden.|Tabii. Ah, arkada iki tane daha var ama onlar başka bir müşterinin.
A: Dann muss ich die Fehlmenge auf dem Lieferschein eintragen.|O zaman eksik miktarı irsaliyeye yazmam gerekiyor.
B: In Ordnung. Ich unterschreibe das und rufe meinen Disponenten an.|Tamam. Bunu imzalıyorum ve sevkiyat sorumlumu arıyorum.
A: Danke. Ich brauche auch eine Kopie für unsere Unterlagen.|Teşekkürler. Belgelerimiz için bir de kopya lazım.
>d B2|Die Ladung ist nicht sicher|Yük güvenli değil|Vardiya sorumlusu|Şoför|A
A: So können Sie leider nicht losfahren. Die Ladung ist nicht ausreichend gesichert.|Maalesef böyle yola çıkamazsınız. Yük yeterince sabitlenmemiş.
B: Ich bin ohnehin schon spät dran. Es sind doch nur vierzig Kilometer.|Zaten geç kaldım. Topu topu kırk kilometre.
A: Das spielt keine Rolle. Bei einer Vollbremsung könnten die Paletten verrutschen.|Bunun önemi yok. Ani frende paletler kayabilir.
B: Na gut. Haben Sie noch zwei Spanngurte für mich?|Peki. Bana iki gergi kayışı daha var mı?
A: Ja, außerdem bekommen Sie Antirutschmatten. Damit dauert es höchstens zehn Minuten.|Evet, ayrıca kaymaz mat veriyorum. Bunlarla en çok on dakika sürer.
B: Und wer erklärt dem Kunden die Verspätung?|Peki müşteriye gecikmeyi kim açıklayacak?
A: Darum kümmere ich mich. Ich informiere ihn sofort telefonisch.|Onunla ben ilgilenirim. Hemen telefonla haber veriyorum.

=restoran|🍽️|Restoran|Servis, mutfak ve misafirle konuşma
#gram A1-12,A1-19,A1-22,A2-08,A2-25,A2-16,B1-16,B1-08,B2-22
#kil restoran
>k
A1|der Gast
A1|die Speisekarte
A1|bestellen
A1|die Küche
A1|der Kellner
A2|das Tablett|Tabletts|tepsi
A2|das Besteck|-|çatal bıçak takımı
A2|das Trinkgeld
A2|die Beilage|Beilagen|garnitür
A2|abräumen|masayı toplamak
B1|die Reservierung|Reservierungen|rezervasyon
B1|die Allergie
B1|die Zutat
B1|empfehlen
B1|die Beschwerde
B2|die Hygienevorschrift|Hygienevorschriften|hijyen kuralı
B2|die Stoßzeit|Stoßzeiten|en yoğun saat
B2|kulant|anlayışlı (müşteriye karşı)
B2|haltbar|dayanıklı, bozulmayan
B2|einarbeiten|işe alıştırmak, işi öğretmek
>s
A1|Hoş geldiniz! Kaç kişisiniz?|Willkommen! Wie viele Personen sind Sie?
A1|Menü burada, buyurun.|Hier ist die Speisekarte, bitte.
A1|Ne içersiniz?|Was trinken Sie?
A1|Hemen geliyorum.|Ich komme sofort.
A2|Size bir tatlı da getirebilir miyim?|Darf ich Ihnen noch einen Nachtisch bringen?
A2|Bu masa maalesef rezerve.|Dieser Tisch ist leider reserviert.
A2|Yanında patates mi pilav mı istersiniz?|Möchten Sie dazu Kartoffeln oder Reis?
A2|Dört numaralı masa ödemek istiyor.|Tisch vier möchte bezahlen.
B1|Bu yemekte fındık var, alerjiniz var mı?|In diesem Gericht sind Nüsse. Haben Sie eine Allergie?
B1|Size taze hazırlanan balığı tavsiye ederim.|Ich empfehle Ihnen den Fisch, der frisch zubereitet wird.
B1|Çorba soğuksa hemen yenisini getiririm.|Wenn die Suppe kalt ist, bringe ich Ihnen sofort eine neue.
B1|Beklettiğimiz için özür dileriz.|Entschuldigen Sie bitte die lange Wartezeit.
B2|Telafi olarak size birer kahve ikram etmek isteriz.|Als Entschädigung möchten wir Sie gern auf einen Kaffee einladen.
B2|Mutfak dolu olsa bile özel isteklere dikkat ederiz.|Auch wenn die Küche voll ausgelastet ist, achten wir auf Sonderwünsche.
B2|Açılan ürünlerin üzerine tarih yazılmalıdır.|Geöffnete Lebensmittel müssen mit einem Datum versehen werden.
B2|Yoğun saatlerde siparişler daha uzun sürebilir.|Zu Stoßzeiten kann es bei Bestellungen zu Verzögerungen kommen.
>d A1|Was möchten Sie bestellen?|Ne sipariş edersiniz?|Garson|Misafir|A
A: Guten Abend! Was möchten Sie trinken?|İyi akşamlar! Ne içmek istersiniz?
B: Ich nehme ein Wasser, bitte.|Bir su alayım, lütfen.
A: Mit oder ohne Kohlensäure?|Gazlı mı gazsız mı?
B: Ohne, bitte. Und ich möchte die Tomatensuppe.|Gazsız lütfen. Bir de domates çorbası istiyorum.
A: Sehr gern. Möchten Sie auch Brot?|Memnuniyetle. Ekmek de ister misiniz?
B: Ja, bitte.|Evet, lütfen.
>d A2|Die Rechnung, bitte|Hesap lütfen|Garson|Misafir|A
A: Hat es Ihnen geschmeckt?|Beğendiniz mi?
B: Ja, das Essen war sehr lecker. Wir möchten gern bezahlen.|Evet, yemek çok lezzetliydi. Ödemek istiyoruz.
A: Zahlen Sie zusammen oder getrennt?|Birlikte mi ayrı mı ödüyorsunuz?
B: Zusammen. Kann ich mit Karte zahlen?|Birlikte. Kartla ödeyebilir miyim?
A: Natürlich. Das macht 38 Euro 50.|Tabii. 38 euro 50 sent ediyor.
B: Machen Sie bitte 42.|42 yapın lütfen.
A: Vielen Dank und einen schönen Abend!|Çok teşekkürler, iyi akşamlar!
>d B1|Eine Allergie|Alerji|Garson|Misafir|A
B: Entschuldigung, ich habe eine Nussallergie. Was kann ich essen?|Affedersiniz, fındık alerjim var. Ne yiyebilirim?
A: Gut, dass Sie das sagen. Ich hole die Karte, auf der alle Allergene stehen.|Söylemeniz iyi oldu. Bütün alerjenlerin yazdığı kartı getiriyorum.
B: Danke. Ist in der Soße vom Hähnchen etwas mit Nüssen?|Teşekkürler. Tavuğun sosunda fındıklı bir şey var mı?
A: Ich bin nicht sicher, deshalb frage ich lieber in der Küche nach.|Emin değilim, o yüzden mutfağa sorsam daha iyi.
B: Das ist nett von Ihnen.|Çok naziksiniz.
A: Der Koch sagt, dass die Soße Mandeln enthält. Er kann das Gericht aber ohne Soße zubereiten.|Aşçı, sosun badem içerdiğini söylüyor. Ama yemeği sossuz hazırlayabilir.
B: Dann nehme ich es so. Vielen Dank!|O zaman öyle alıyorum. Çok teşekkürler!
>d B2|Eine Beschwerde|Bir şikâyet|Servis şefi|Misafir|A
B: Entschuldigen Sie, wir warten seit einer Stunde, und jetzt ist das Fleisch auch noch roh.|Affedersiniz, bir saattir bekliyoruz, üstüne et de çiğ geldi.
A: Das ist mir sehr unangenehm. Ich nehme den Teller sofort zurück.|Bu beni çok üzdü. Tabağı hemen geri alıyorum.
B: So etwas darf bei diesen Preisen einfach nicht passieren.|Bu fiyatlara böyle bir şey olmamalı.
A: Da haben Sie vollkommen recht. Heute ist ein Kollege ausgefallen, aber das ist keine Ausrede.|Tamamen haklısınız. Bugün bir arkadaşımız gelemedi ama bu mazeret değil.
B: Und wie lange dauert es noch einmal?|Peki tekrar ne kadar sürer?
A: Ihr Gericht wird vorgezogen und ist in zehn Minuten fertig. Selbstverständlich berechnen wir es Ihnen nicht.|Yemeğiniz öne alınacak ve on dakikada hazır olacak. Elbette ücretini almayacağız.
B: Das ist ein faires Angebot. Danke für Ihr Verständnis.|Bu adil bir teklif. Anlayışınız için teşekkürler.

=market|🛒|Market|Kasa, raf düzeni ve müşteriye yardım
#gram A1-06,A1-17,A1-24,A2-11,A2-19,A2-25,B1-05,B1-18,B2-08
#kil market
>k
A1|die Kasse
A1|der Preis
A1|der Verkäufer
A1|kosten
A1|der Einkaufswagen|Einkaufswagen|alışveriş arabası
A2|das Angebot
A2|der Kassenbon|Kassenbons|kasa fişi
A2|das Regal
A2|das Pfand|-|depozito
A2|auffüllen|doldurmak (rafı)
B1|das Mindesthaltbarkeitsdatum|Mindesthaltbarkeitsdaten|tavsiye edilen tüketim tarihi
B1|die Kühltheke|Kühltheken|soğutuculu reyon
B1|die Reklamation
B1|der Vorrat|Vorräte|stok, yedek mal
B1|das Wechselgeld|-|para üstü, bozuk para
B2|der Ladendiebstahl|Ladendiebstähle|mağaza hırsızlığı
B2|die Erstattung|Erstattungen|para iadesi
B2|der Umsatz
B2|die Kühlkette|Kühlketten|soğuk zincir
B2|nachbestellen|yeniden sipariş etmek
>s
A1|Toplam 14 euro 20 sent.|Das macht 14 Euro 20.
A1|Süt orada, solda.|Die Milch ist dort links.
A1|Poşete ihtiyacınız var mı?|Brauchen Sie eine Tüte?
A1|Başka bir şey ister misiniz?|Möchten Sie noch etwas?
A2|Yumurtalar unun yanında, arka tarafta.|Die Eier stehen hinten neben dem Mehl.
A2|Şu peynir bu hafta indirimde.|Dieser Käse ist diese Woche im Angebot.
A2|Lütfen kartınızı takın ve şifreyi girin.|Stecken Sie bitte die Karte ein und geben Sie die PIN ein.
A2|İkinci kasayı açabilir misin?|Könntest du die zweite Kasse aufmachen?
B1|Fiş olmadan maalesef değiştiremeyiz.|Ohne Kassenbon können wir das leider nicht umtauschen.
B1|Raflar her akşam dolduruluyor.|Die Regale werden jeden Abend aufgefüllt.
B1|Ürün bitti, ama yarın yenisi geliyor.|Der Artikel ist ausverkauft, aber morgen kommt Nachschub.
B1|Tarihi yakın olanları öne diz.|Räum die Produkte mit kurzem Datum nach vorne.
B2|Para, ödeme yaptığınız karta iade edilir.|Der Betrag wird auf die Karte erstattet, mit der Sie bezahlt haben.
B2|Soğuk zincir hiçbir şekilde kırılmamalıdır.|Die Kühlkette darf auf keinen Fall unterbrochen werden.
B2|Fiyat etiketi yanlışmış, hemen düzeltiyorum.|Das Preisschild war falsch, ich lasse es sofort korrigieren.
B2|Bu ürün geri çağrıldığı için satılamaz.|Dieses Produkt darf wegen eines Rückrufs nicht verkauft werden.
>d A1|An der Kasse|Kasada|Kasiyer|Müşteri|A
A: Hallo! Das macht 23 Euro 40.|Merhaba! 23 euro 40 sent ediyor.
B: Ich zahle bar. Hier sind 25 Euro.|Nakit ödüyorum. Buyurun 25 euro.
A: Danke. Und 1 Euro 60 zurück.|Teşekkürler. 1 euro 60 da para üstü.
B: Danke schön.|Teşekkür ederim.
A: Brauchen Sie den Kassenbon?|Fişe ihtiyacınız var mı?
B: Ja, bitte. Auf Wiedersehen!|Evet, lütfen. Hoşça kalın!
>d A2|Wo finde ich …?|… nerede bulurum?|Market çalışanı|Müşteri|A
B: Entschuldigung, wo finde ich den Reis?|Affedersiniz, pirinci nerede bulurum?
A: Der Reis steht im dritten Gang neben den Nudeln.|Pirinç üçüncü koridorda, makarnaların yanında.
B: Dort war ich schon. Da ist keiner mehr.|Orada baktım. Hiç kalmamış.
A: Warten Sie bitte kurz. Ich sehe im Lager nach.|Lütfen biraz bekleyin. Depoya bakıyorum.
B: Das ist sehr nett, danke.|Çok naziksiniz, teşekkürler.
A: Hier, bitte. Wir haben noch zwei Packungen gefunden.|Buyurun. İki paket daha bulduk.
>d B1|Die Milch ist sauer|Süt ekşi|Market çalışanı|Müşteri|A
B: Guten Tag, ich habe diese Milch gestern gekauft, aber sie ist sauer.|İyi günler, bu sütü dün aldım ama ekşi.
A: Oh, das tut mir leid. Haben Sie den Kassenbon dabei?|Ah, üzgünüm. Kasa fişi yanınızda mı?
B: Ja, hier. Das Datum ist noch gar nicht abgelaufen.|Evet, burada. Tarihi daha geçmemiş bile.
A: Stimmt. Möchten Sie eine neue Packung oder lieber Ihr Geld zurück?|Doğru. Yeni bir kutu mu istersiniz, yoksa paranızı mı geri istersiniz?
B: Ich hätte lieber das Geld zurück.|Paramı geri almayı tercih ederim.
A: Kein Problem. Ich brauche nur eine Unterschrift von Ihnen.|Sorun değil. Yalnız bir imzanız gerekiyor.
B: Gut. Vielleicht sollten Sie auch die anderen Packungen prüfen.|Peki. Belki diğer kutuları da kontrol etmelisiniz.
A: Das machen wir sofort. Danke für den Hinweis!|Hemen yapıyoruz. Uyardığınız için teşekkürler!
>d B2|Der Kühlschrank ist ausgefallen|Soğutucu bozuldu|Reyon görevlisi|Mağaza müdürü|A
A: Die Kühltheke zeigt elf Grad an. Offenbar ist sie über Nacht ausgefallen.|Soğutuculu reyon on bir derece gösteriyor. Görünüşe göre gece bozulmuş.
B: Das ist ärgerlich. Seit wann genau ist die Kühlkette unterbrochen?|Can sıkıcı. Soğuk zincir tam ne zamandan beri kırık?
A: Laut Protokoll seit etwa zwei Uhr morgens.|Kayda göre sabaha karşı ikiden beri.
B: Dann darf die Ware nicht mehr verkauft werden. Sperren Sie bitte den ganzen Bereich ab.|O zaman mallar artık satılamaz. Lütfen bütün bölümü kapatın.
A: Mache ich. Soll ich alles dokumentieren, bevor wir es entsorgen?|Yapıyorum. Atmadan önce her şeyi kayda geçireyim mi?
B: Unbedingt, sonst zahlt die Versicherung nicht. Ich rufe inzwischen den Techniker an.|Mutlaka, yoksa sigorta ödemez. Bu arada ben teknisyeni arıyorum.
A: Gut. Außerdem müssten wir Milchprodukte nachbestellen.|Tamam. Ayrıca süt ürünlerini yeniden sipariş etmemiz gerekir.

=insaat|🏗️|İnşaat|Şantiye, aletler ve iş güvenliği
#gram A1-22,A1-12,A2-11,A2-23,A2-26,B1-13,B1-20,B1-22,B2-07
#kil isyeri
>k
A1|der Hammer|Hämmer|çekiç
A1|der Nagel|Nägel|çivi
A1|das Werkzeug
A1|die Leiter|Leitern|merdiven (portatif)
A1|die Wand
A2|die Baustelle
A2|der Helm|Helme|baret, kask
A2|bohren|delmek
A2|der Handwerker
A2|messen
B1|das Gerüst|Gerüste|iskele
B1|die Schraube|Schrauben|vida
B1|der Zement|-|çimento
B1|mauern|duvar örmek
B1|die Schutzkleidung|-|koruyucu giysi
B2|der Bauleiter|Bauleiter|şantiye şefi
B2|die Abnahme|Abnahmen|teslim alma kontrolü (iş bitiminde)
B2|der Mangel
B2|die Dämmung|Dämmungen|yalıtım
B2|der Kostenvoranschlag|Kostenvoranschläge|maliyet teklifi, keşif bedeli
>s
A1|Bana çekici ver, lütfen.|Gib mir bitte den Hammer.
A1|Dikkat, zemin ıslak!|Achtung, der Boden ist nass!
A1|Baretin nerede?|Wo ist dein Helm?
A1|Ne zaman mola veriyoruz?|Wann machen wir Pause?
A2|Merdiveni duvara daya.|Stell die Leiter an die Wand.
A2|Çalışmaya başlamadan elektriği kapat.|Mach zuerst den Strom aus.
A2|Yağmur yağarsa içeride çalışırız.|Wenn es regnet, arbeiten wir drinnen.
A2|Duvar iki metre kırk santim yüksekliğinde.|Die Wand ist zwei Meter vierzig hoch.
B1|İskeleye ancak kontrol edildikten sonra çıkılabilir.|Das Gerüst darf erst betreten werden, nachdem es geprüft worden ist.
B1|Vidayı sıkmak için bana bir tornavida lazım.|Ich brauche einen Schraubendreher, um die Schraube festzuziehen.
B1|Beton kurumadan üstüne basma.|Tritt nicht auf den Beton, bevor er trocken ist.
B1|Malzeme yarına yetmeyecek.|Das Material reicht nicht bis morgen.
B2|Kusurlar teslim kontrolünden önce giderilmelidir.|Die Mängel müssen vor der Abnahme beseitigt werden.
B2|Cephe tamamen yalıtılmış durumda.|Die Fassade ist vollständig gedämmt.
B2|Hava koşulları nedeniyle takvimi bir hafta kaydırıyoruz.|Witterungsbedingt verschieben wir den Zeitplan um eine Woche.
B2|Ek işler ayrıca faturalandırılır.|Zusätzliche Arbeiten werden gesondert berechnet.
>d A1|Das Werkzeug|Alet|İşçi|Usta|A
B: Can, wo ist die Leiter?|Can, merdiven nerede?
A: Sie ist im Auto.|Arabada.
B: Hol sie bitte. Und bring auch den Hammer mit.|Lütfen getir. Çekici de getir.
A: Okay. Brauchen wir auch Nägel?|Tamam. Çivi de lazım mı?
B: Nein, die Nägel sind hier.|Hayır, çiviler burada.
A: Gut, ich komme gleich wieder.|Tamam, hemen geliyorum.
>d A2|Ohne Helm geht es nicht|Baretsiz olmaz|Yeni işçi|Ustabaşı|A
B: Halt! Ohne Helm darfst du nicht auf die Baustelle.|Dur! Baretsiz şantiyeye giremezsin.
A: Entschuldigung, ich habe ihn im Container vergessen.|Özür dilerim, konteynerde unutmuşum.
B: Dann hol ihn bitte sofort. Hast du auch Handschuhe?|O zaman lütfen hemen al. Eldivenin de var mı?
A: Ja, aber sie sind kaputt.|Evet ama yırtık.
B: Neue liegen im Regal neben der Tür.|Yenileri kapının yanındaki rafta.
A: Danke. Was soll ich danach machen?|Teşekkürler. Sonra ne yapayım?
B: Danach hilfst du Marek beim Mauern.|Sonra Marek'e duvar örerken yardım edersin.
>d B1|Ein Problem mit der Leitung|Boruda bir sorun|Usta|Ev sahibi|A
A: Frau Lehmann, wir müssen kurz reden. Beim Bohren haben wir eine alte Wasserleitung entdeckt.|Bayan Lehmann, kısaca konuşmamız gerekiyor. Delerken eski bir su borusu bulduk.
B: Oje! Ist sie beschädigt?|Eyvah! Hasar görmüş mü?
A: Zum Glück nicht. Aber sie muss verlegt werden, bevor wir weiterarbeiten können.|Neyse ki hayır. Ama devam edebilmemiz için önce yerinin değişmesi gerekiyor.
B: Wie lange dauert das, und was kostet es?|Ne kadar sürer ve kaça mal olur?
A: Ungefähr einen Tag. Ich schreibe Ihnen bis heute Abend auf, was es kostet.|Yaklaşık bir gün. Maliyetini bu akşama kadar size yazarım.
B: Gut. Muss das Wasser im ganzen Haus abgestellt werden?|İyi. Bütün evin suyu kesilmek zorunda mı?
A: Ja, aber nur für zwei Stunden. Ich sage Ihnen vorher Bescheid.|Evet ama yalnız iki saatliğine. Önceden haber veririm.
>d B2|Die Abnahme|Teslim kontrolü|Şantiye şefi|Müşteri|A
B: Insgesamt bin ich zufrieden, allerdings sind mir im Bad zwei Mängel aufgefallen.|Genel olarak memnunum ama banyoda iki kusur dikkatimi çekti.
A: Zeigen Sie mir bitte, was Sie meinen, damit ich es ins Protokoll aufnehmen kann.|Lütfen neyi kastettiğinizi gösterin ki tutanağa ekleyebileyim.
B: Hier sind die Fugen ungleichmäßig, und diese Fliese hat einen Riss.|Burada derzler düzensiz, bu fayansta da çatlak var.
A: Sie haben recht. Beides wird innerhalb von zwei Wochen kostenlos ausgebessert.|Haklısınız. İkisi de iki hafta içinde ücretsiz düzeltilecek.
B: Dann würde ich einen Teil der Rechnung bis dahin einbehalten.|O halde o zamana kadar faturanın bir kısmını ödemeden tutmak isterim.
A: Das ist nachvollziehbar. Über die Höhe sollten wir uns kurz einigen.|Bu anlaşılır. Tutarı konusunda kısaca anlaşalım.
B: Einverstanden. Halten wir das bitte schriftlich fest.|Kabul. Lütfen bunu yazılı olarak kaydedelim.

=saglik|🩺|Sağlık|Muayenehane, hastane ve bakım işinde konuşma
#gram A1-13,A1-23,A2-06,A2-13,A2-25,A2-23,B1-29,B1-20,B2-08
#kil doktor,krankenhaus,eczane
>k
A1|der Arzt
A1|die Tablette
A1|der Schmerz
A1|helfen
A1|das Krankenhaus
A2|die Praxis
A2|das Pflaster
A2|der Verband|Verbände|sargı, bandaj
A2|messen
A2|die Krankenschwester
B1|der Patient
B1|die Pflege
B1|die Spritze
B1|der Blutdruck|-|tansiyon
B1|die Blutabnahme|Blutabnahmen|kan alma
B2|die Aufnahme|Aufnahmen|hastaneye kabul
B2|die Übergabe|Übergaben|nöbet devri
B2|die Schweigepflicht|-|sır saklama yükümlülüğü
B2|der Befund|Befunde|muayene ya da tahlil sonucu
B2|verabreichen|(ilaç) vermek
>s
A1|Nereniz ağrıyor?|Wo haben Sie Schmerzen?
A1|Size yardım ediyorum.|Ich helfe Ihnen.
A1|Lütfen oturun.|Setzen Sie sich bitte.
A1|Doktor hemen geliyor.|Der Arzt kommt gleich.
A2|Tansiyonunuzu ölçebilir miyim?|Darf ich Ihren Blutdruck messen?
A2|İyi uyudunuz mu?|Haben Sie gut geschlafen?
A2|Ağrınız olursa zile basın.|Wenn Sie Schmerzen haben, klingeln Sie bitte.
A2|Lütfen kolunuzu uzatın.|Strecken Sie bitte den Arm aus.
B1|Kan alınmadan önce aç olmanız gerekiyor.|Vor der Blutabnahme müssen Sie nüchtern sein.
B1|Sargının her gün değiştirilmesi gerekiyor.|Der Verband muss täglich gewechselt werden.
B1|Kendinizi bugün nasıl hissediyorsunuz?|Wie fühlen Sie sich heute?
B1|Düzenli kullandığınız ilaç var mı?|Nehmen Sie regelmäßig Medikamente?
B2|Sonuçlar hakkında yalnız doktor bilgi verebilir.|Über die Befunde darf nur der Arzt Auskunft geben.
B2|Sır saklama yükümlülüğüm nedeniyle bunu söyleyemem.|Wegen der Schweigepflicht darf ich Ihnen dazu nichts sagen.
B2|Hasta geceyi sakin geçirdi, ateşi düştü.|Der Patient hatte eine ruhige Nacht, das Fieber ist gesunken.
B2|İlaç yemekten sonra verilmelidir.|Das Medikament ist nach dem Essen zu verabreichen.
>d A1|Am Empfang|Danışmada|Karşılama görevlisi|Hasta|A
A: Guten Morgen! Haben Sie einen Termin?|Günaydın! Randevunuz var mı?
B: Ja, um neun Uhr. Mein Name ist Aydın.|Evet, saat dokuzda. Adım Aydın.
A: Ihre Versichertenkarte, bitte.|Sigorta kartınız, lütfen.
B: Hier, bitte.|Buyurun.
A: Danke. Nehmen Sie bitte im Wartezimmer Platz.|Teşekkürler. Lütfen bekleme odasında oturun.
B: Danke schön.|Teşekkür ederim.
>d A2|Blutdruck messen|Tansiyon ölçme|Hemşire|Hasta|A|KC
A: Guten Morgen, Herr Vogel! Haben Sie gut geschlafen?|Günaydın Bay Vogel! İyi uyudunuz mu?
B: Leider nicht. Mir tut das Knie weh.|Maalesef hayır. Dizim ağrıyor.
A: Das sage ich der Ärztin. Jetzt möchte ich Ihren Blutdruck messen.|Bunu doktora söylerim. Şimdi tansiyonunuzu ölçmek istiyorum.
B: Gut. Welchen Arm brauchen Sie?|Peki. Hangi kolum lazım?
A: Den linken, bitte. Bleiben Sie ganz ruhig sitzen.|Sol, lütfen. Hiç kıpırdamadan oturun.
B: Und? Ist alles in Ordnung?|Nasıl? Her şey yolunda mı?
A: Ja, 130 zu 80. Ich schreibe es auf.|Evet, 13'e 8. Not ediyorum.
>d B1|Hilfe beim Aufstehen|Kalkarken yardım|Bakıcı|Hasta|A
A: Frau Brandt, heute wollen wir zum ersten Mal zusammen aufstehen.|Bayan Brandt, bugün ilk kez birlikte ayağa kalkmak istiyoruz.
B: Ich habe ein bisschen Angst, dass ich falle.|Düşmekten biraz korkuyorum.
A: Das verstehe ich. Ich halte Sie fest, und wir lassen uns Zeit.|Anlıyorum. Sizi sıkıca tutuyorum, acele etmiyoruz.
B: Was soll ich zuerst machen?|Önce ne yapayım?
A: Setzen Sie sich erst einmal auf die Bettkante. Ist Ihnen schwindlig?|Önce yatağın kenarına oturun. Başınız dönüyor mu?
B: Ein wenig, aber es geht schon.|Biraz ama idare ederim.
A: Dann warten wir noch einen Moment, bevor Sie aufstehen.|O zaman kalkmadan önce biraz daha bekleyelim.
>d B2|Die Übergabe|Nöbet devri|Gece nöbetindeki hemşire|Gündüz nöbetindeki hemşire|A
A: In Zimmer sieben liegt Herr Sommer, 68 Jahre, zweiter Tag nach der Hüftoperation.|Yedi numaralı odada Bay Sommer yatıyor, 68 yaşında, kalça ameliyatından sonraki ikinci gün.
B: Wie war die Nacht?|Gece nasıldı?
A: Gegen drei Uhr klagte er über starke Schmerzen. Nach Rücksprache mit dem Arzt habe ich ihm das verordnete Mittel gegeben.|Saat üçe doğru şiddetli ağrıdan yakındı. Doktora danıştıktan sonra yazılan ilacı verdim.
B: Ist die Gabe dokumentiert?|İlaç kaydedildi mi?
A: Ja, mit Uhrzeit und Dosis. Außerdem ist die Wunde leicht gerötet, das sollte beobachtet werden.|Evet, saat ve dozuyla. Ayrıca yara hafif kızarık, bunun izlenmesi gerekir.
B: Gut, ich zeige sie der Ärztin bei der Visite.|Tamam, vizitte doktora gösteririm.
A: Seine Tochter hat angerufen. Ich habe sie an die Ärztin verwiesen.|Kızı aradı. Onu doktora yönlendirdim.

=gorusme|🤝|İş görüşmesi|Kendini tanıtma, deneyim ve koşullar
#gram A1-02,A1-28,A2-02,A2-04,A2-21,A2-22,B1-12,B1-16,B1-27,B2-04
#kil isarama
>k
A1|der Beruf
A1|die Arbeit
A1|die Firma
A1|der Chef
A1|die Sprache
A2|der Lebenslauf
A2|das Zeugnis
A2|die Ausbildung
A2|die Erfahrung
A2|der Lohn
B1|die Stärke|Stärken|güçlü yön
B1|die Schwäche|Schwächen|zayıf yön
B1|zuverlässig
B1|teamfähig|ekip çalışmasına yatkın
B1|die Bewerbung
B2|das Vorstellungsgespräch
B2|die Gehaltsvorstellung|Gehaltsvorstellungen|maaş beklentisi
B2|die Probezeit
B2|belastbar
B2|sich einarbeiten|işe alışmak, işi öğrenmek
>s
A1|Ben elektrikçiyim.|Ich bin Elektriker von Beruf.
A1|Türkçe, Almanca ve biraz İngilizce konuşuyorum.|Ich spreche Türkisch, Deutsch und ein bisschen Englisch.
A1|Davetiniz için teşekkürler.|Danke für die Einladung.
A1|Türkiye'de bir fabrikada çalıştım.|Ich habe in der Türkei in einer Fabrik gearbeitet.
A2|Üç yıl depoda çalıştım.|Ich habe drei Jahre in einem Lager gearbeitet.
A2|Bu iş ilgimi çekiyor, çünkü insanlarla çalışmayı seviyorum.|Die Stelle interessiert mich, weil ich gern mit Menschen arbeite.
A2|Hafta sonu da çalışabilirim.|Ich kann auch am Wochenende arbeiten.
A2|Çalışma saatleri nasıl?|Wie sind die Arbeitszeiten?
B1|Güçlü yönüm, güvenilir ve dakik olmam.|Meine Stärke ist, dass ich zuverlässig und pünktlich bin.
B1|Yeni şeyler öğrenmeye hazırım.|Ich bin bereit, Neues zu lernen.
B1|Almancamı daha da geliştirmek istiyorum.|Ich möchte mein Deutsch weiter verbessern.
B1|Bir deneme günü mümkün olur mu?|Wäre ein Probearbeitstag möglich?
B2|Maaş beklentim yılda brüt 36.000 euro civarında.|Meine Gehaltsvorstellung liegt bei etwa 36.000 Euro brutto im Jahr.
B2|Önceki işimde beş kişilik bir ekipten sorumluydum.|In meiner letzten Stelle war ich für ein fünfköpfiges Team verantwortlich.
B2|Stresli durumlarda işleri önem sırasına koyarım.|In stressigen Situationen setze ich klare Prioritäten.
B2|İşe alışma süreci nasıl düzenleniyor?|Wie ist die Einarbeitung organisiert?
>d A1|Guten Tag, ich bin …|İyi günler, ben …|Aday|İşveren|A|KC
B: Guten Tag! Wie heißen Sie?|İyi günler! Adınız ne?
A: Guten Tag! Ich heiße Elif Demir.|İyi günler! Adım Elif Demir.
B: Woher kommen Sie, Frau Demir?|Nerelisiniz Bayan Demir?
A: Ich komme aus der Türkei und wohne jetzt in Bonn.|Türkiye'den geliyorum, şimdi Bonn'da oturuyorum.
B: Was sind Sie von Beruf?|Mesleğiniz ne?
A: Ich bin Köchin. Ich arbeite gern in der Küche.|Aşçıyım. Mutfakta çalışmayı seviyorum.
>d A2|Ihre Erfahrung|Deneyiminiz|Aday|İşveren|A
B: Haben Sie schon als Verkäufer gearbeitet?|Daha önce satış görevlisi olarak çalıştınız mı?
A: Ja, ich habe zwei Jahre in einem Modegeschäft gearbeitet.|Evet, iki yıl bir giyim mağazasında çalıştım.
B: Warum möchten Sie die Stelle wechseln?|Neden iş değiştirmek istiyorsunuz?
A: Weil das Geschäft leider geschlossen hat.|Çünkü mağaza maalesef kapandı.
B: Verstehe. Können Sie auch samstags arbeiten?|Anlıyorum. Cumartesileri de çalışabilir misiniz?
A: Ja, das ist kein Problem. Wann beginnt die Schicht?|Evet, sorun değil. Vardiya ne zaman başlıyor?
B: Um neun Uhr.|Saat dokuzda.
>d B1|Stärken und Schwächen|Güçlü ve zayıf yönler|Aday|İşveren|A
B: Welche Stärken bringen Sie mit?|Hangi güçlü yönleriniz var?
A: Ich bin zuverlässig und arbeite gern im Team. Meine Kollegen konnten sich immer auf mich verlassen.|Güvenilirim ve ekiple çalışmayı severim. İş arkadaşlarım bana her zaman güvenebildi.
B: Und woran müssen Sie noch arbeiten?|Peki hangi konuda kendinizi geliştirmeniz gerekiyor?
A: Am Telefon bin ich auf Deutsch noch etwas unsicher. Deshalb besuche ich gerade einen Abendkurs.|Telefonda Almanca konuşurken henüz biraz kararsızım. O yüzden şu an bir akşam kursuna gidiyorum.
B: Das finde ich gut. Haben Sie noch Fragen an uns?|Bunu beğendim. Bize sorunuz var mı?
A: Ja, mich würde interessieren, wie ein normaler Arbeitstag aussieht.|Evet, normal bir iş gününün nasıl geçtiğini merak ediyorum.
B: Am besten zeige ich Ihnen gleich die Werkstatt.|En iyisi size hemen atölyeyi göstereyim.
>d B2|Über das Gehalt sprechen|Maaşı konuşmak|Aday|İnsan kaynakları|A
B: Ihre Unterlagen haben uns überzeugt. Wie sieht Ihre Gehaltsvorstellung aus?|Belgeleriniz bizi ikna etti. Maaş beklentiniz nedir?
A: Angesichts meiner Berufserfahrung stelle ich mir 3.200 Euro brutto im Monat vor.|Mesleki deneyimim göz önüne alındığında ayda brüt 3.200 euro düşünüyorum.
B: Das liegt etwas über unserem Rahmen. Während der Probezeit könnten wir 2.950 Euro anbieten.|Bu bizim aralığımızın biraz üstünde. Deneme süresinde 2.950 euro önerebiliriz.
A: Wäre es denkbar, das Gehalt nach der Probezeit anzupassen?|Deneme süresinden sonra maaşın ayarlanması düşünülebilir mi?
B: Darüber lässt sich reden. Hätten Sie auch Interesse an Weiterbildungen?|Bunu konuşabiliriz. Mesleki eğitimler de ilginizi çeker mi?
A: Auf jeden Fall. Eine schriftliche Zusage zu beiden Punkten wäre mir wichtig.|Kesinlikle. İki konuda da yazılı bir taahhüt benim için önemli olur.
B: Dann nehmen wir das in den Vertragsentwurf auf.|O halde bunu sözleşme taslağına ekleriz.

=resmi|🏛️|Resmî kurumlar|Randevu, başvuru, belge ve itiraz
#gram A1-19,A2-24,A2-25,A2-22,B1-04,B1-05,B1-13,B1-18,B2-12,B2-25
#kil burgeramt,auslaender,jobcenter
>k
A1|der Termin
A1|der Pass
A1|die Nummer|Nummern|numara
A1|der Name
A1|die Unterschrift
A2|das Formular
A2|der Antrag
A2|die Behörde
A2|ausfüllen
A2|die Anmeldung
B1|die Bescheinigung
B1|die Frist
B1|die Unterlagen
B1|der Sachbearbeiter|Sachbearbeiter|dosya sorumlusu, memur
B1|die Gebühr|Gebühren|harç, ücret
B2|der Bescheid|Bescheide|resmî karar yazısı
B2|der Widerspruch|Widersprüche|itiraz
B2|die Zuständigkeit
B2|nachreichen|(belgeyi) sonradan teslim etmek
B2|die Vollmacht|Vollmachten|vekâletname
>s
A1|Randevum saat on birde.|Mein Termin ist um elf Uhr.
A1|Pasaportum burada.|Hier ist mein Pass.
A1|Numaram 57.|Ich habe die Nummer 57.
A1|Lütfen yavaş konuşur musunuz?|Können Sie bitte langsam sprechen?
A2|Hangi formu doldurmam gerektiğini söyler misiniz?|Können Sie mir sagen, welches Formular ich ausfüllen muss?
A2|Randevumu ertelemek istiyorum.|Ich möchte meinen Termin verschieben.
A2|Belgenin bir kopyasını alabilir miyim?|Könnte ich eine Kopie von dem Dokument bekommen?
A2|Hâlâ bir belgeye ihtiyacınız olduğunu yazdınız.|Sie haben geschrieben, dass Sie noch ein Dokument brauchen.
B1|Son başvuru tarihi ne zaman?|Wann läuft die Frist ab?
B1|Uzatma için hangi belgeler gerekiyor?|Welche Unterlagen werden für die Verlängerung benötigt?
B1|Başvurumun durumunu öğrenmek için arıyorum.|Ich rufe an, um nach dem Stand meines Antrags zu fragen.
B1|Bu mektubu tam anlamadım, bana açıklar mısınız?|Ich habe diesen Brief nicht ganz verstanden. Könnten Sie ihn mir erklären?
B2|Eksik belgeleri süresi içinde sonradan teslim edeceğim.|Die fehlenden Unterlagen reiche ich fristgerecht nach.
B2|14 Mart tarihli karara itiraz ediyorum.|Gegen den Bescheid vom 14. März lege ich Widerspruch ein.
B2|Lütfen bana bunu yazılı olarak onaylayın.|Bitte bestätigen Sie mir das schriftlich.
B2|Konu sizin yetkinizde değilse, kime başvurmalıyım?|An wen kann ich mich wenden, falls Sie nicht zuständig sind?
>d A1|Ich habe einen Termin|Randevum var|Vatandaş|Görevli|A|KC
A: Guten Tag! Ich habe einen Termin um elf Uhr.|İyi günler! Saat on birde randevum var.
B: Guten Tag! Wie ist Ihr Name?|İyi günler! Adınız ne?
A: Mein Name ist Aylin Koç.|Adım Aylin Koç.
B: Ihren Pass, bitte.|Pasaportunuz, lütfen.
A: Hier, bitte. Wo ist Zimmer zwölf?|Buyurun. On iki numaralı oda nerede?
B: Im ersten Stock rechts.|Birinci katta, sağda.
>d A2|Den Termin verschieben|Randevuyu erteleme|Vatandaş|Görevli|A
A: Guten Morgen, ich möchte meinen Termin am Montag verschieben.|Günaydın, pazartesi günkü randevumu ertelemek istiyorum.
B: Wie ist Ihr Aktenzeichen?|Dosya numaranız nedir?
A: Entschuldigung, was bedeutet „Aktenzeichen“?|Affedersiniz, "Aktenzeichen" ne demek?
B: Das ist die Nummer oben rechts auf unserem Brief.|Mektubumuzun sağ üstündeki numara.
A: Ah, ich sehe sie. Sie ist 34-218.|Ah, görüyorum. 34-218.
B: Danke. Passt Ihnen Donnerstag um zehn Uhr?|Teşekkürler. Perşembe saat on size uyar mı?
A: Ja, das passt mir gut. Vielen Dank!|Evet, bana uyar. Çok teşekkürler!
>d B1|Ein Dokument fehlt|Bir belge eksik|Vatandaş|Memur|A
B: Ihr Antrag ist fast vollständig. Es fehlt nur noch die Meldebescheinigung.|Başvurunuz neredeyse tamam. Yalnız ikametgâh belgesi eksik.
A: Bis wann muss ich sie abgeben?|Ne zamana kadar teslim etmem gerekiyor?
B: Die Frist läuft am 30. April ab.|Süre 30 Nisan'da doluyor.
A: Reicht eine Kopie, oder brauchen Sie das Original?|Kopya yeterli mi, yoksa aslı mı lazım?
B: Eine Kopie genügt. Sie können sie uns auch per E-Mail schicken.|Kopya yeter. Bize e-postayla da gönderebilirsiniz.
A: Gut. Und wie lange wird der Antrag danach bearbeitet?|İyi. Peki sonrasında başvuru ne kadar sürede sonuçlanır?
B: In der Regel vier bis sechs Wochen.|Genellikle dört ila altı hafta.
A: Könnten Sie mir bitte bestätigen, dass ich den Antrag heute abgegeben habe?|Başvuruyu bugün teslim ettiğimi onaylar mısınız?
>d B2|Der Bescheid ist falsch|Karar yanlış|Vatandaş|Memur|A
A: In Ihrem Bescheid ist mein Einkommen meiner Ansicht nach zu hoch angesetzt.|Bence karar yazınızda gelirim fazla yüksek hesaplanmış.
B: Einen Augenblick. Wir sind von den Angaben in Ihrem Antrag ausgegangen.|Bir saniye. Başvurunuzdaki bilgileri esas aldık.
A: Seitdem hat sich meine Arbeitszeit geändert. Den neuen Vertrag hatte ich bereits im Mai eingereicht.|O zamandan beri çalışma saatlerim değişti. Yeni sözleşmeyi daha mayısta vermiştim.
B: Der liegt mir leider nicht vor. Könnten Sie ihn noch einmal nachreichen?|Maalesef bende görünmüyor. Yeniden teslim edebilir misiniz?
A: Ja, noch heute. Muss ich trotzdem Widerspruch einlegen?|Evet, hemen bugün. Yine de itiraz etmem gerekir mi?
B: Achten Sie auf die Frist. Sie steht am Ende des Bescheids in der Rechtsbehelfsbelehrung.|Süreye dikkat edin. Karar yazısının sonundaki itiraz yolu açıklamasında yazar.
A: Dann reiche ich den Widerspruch vorsorglich schriftlich ein.|O zaman tedbir olarak itirazı yazılı veriyorum.
`;
