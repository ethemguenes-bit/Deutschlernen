// Cep kılavuzu: duruma göre hazır cümleler, Türkçe okunuşlu.
// "=kimlik|bölüm(A/B)|emoji|başlık"
// ">s" = söyleyeceklerin, ">h" = duyacakların
// "Türkçe|Almanca|okunuş|ipucu (isteğe bağlı)"
// Okunuş: ":" uzun ünlü, ı = Almanca zayıf "e/er" (Kinder → kindır), ş = sch, ts = z, h = ch.
window.KILAVUZ_RAW = `
=kisisel|A|👤|Kişisel bilgiler
>s
Adım Ahmet.|Ich heiße Ahmet.|ih hayse ahmet
Soyadım Yılmaz.|Mein Nachname ist Yılmaz.|mayn na:hna:me ist yılmaz
Türkiye'den geliyorum.|Ich komme aus der Türkei.|ih kome aus de:r türkay|Ülke adının önünde: aus der Türkei, aus dem Irak; ama aus Syrien, aus Deutschland.
34 yaşındayım.|Ich bin 34 Jahre alt.|ih bin fi:runtdraysih ya:re alt|Almancada birler önce söylenir: 34 = vierunddreißig (dört ve otuz).
Evliyim ve iki çocuğum var.|Ich bin verheiratet und habe zwei Kinder.|ih bin ferhayra:tet unt ha:be tsvay kindır
Bekârım.|Ich bin ledig.|ih bin le:dih
İstanbul'da doğdum.|Ich bin in Istanbul geboren.|ih bin in istanbul gebo:rın
Üç yıldır Almanya'da yaşıyorum.|Ich lebe seit drei Jahren in Deutschland.|ih le:be zayt dray ya:rın in doyçlant|seit + süre = "…dır / …den beri". Fiil şimdiki zamanda kalır.
Köln'de oturuyorum.|Ich wohne in Köln.|ih vo:ne in köln
Mesleğim aşçılık.|Ich bin Koch von Beruf.|ih bin koh fon beru:f
Şu an iş arıyorum.|Ich suche gerade Arbeit.|ih zu:he gera:de arbayt
Almanca kursuna gidiyorum.|Ich besuche einen Deutschkurs.|ih bezu:he aynın doyçkurs
Almanya'ya çalışmak için geldim.|Ich bin zum Arbeiten nach Deutschland gekommen.|ih bin tsum arbaytın na:h doyçlant gekomın
Adresim Hauptstraße 5.|Meine Adresse ist Hauptstraße 5.|mayne adrese ist hauptştra:se fünf
>h
Adınız nedir?|Wie heißen Sie?|vi: haysın zi:
Nerelisiniz?|Woher kommen Sie?|vo:he:r komın zi:
Ne iş yapıyorsunuz?|Was sind Sie von Beruf?|vas zint zi: fon beru:f
Ne zamandan beri Almanya'dasınız?|Seit wann sind Sie in Deutschland?|zayt van zint zi: in doyçlant
Adınızı harf harf söyler misiniz?|Können Sie Ihren Namen buchstabieren?|könın zi: i:rın na:mın bu:hştabi:rın

=dil|A|🗣️|Dil ve anlama
>s
Biraz Almanca konuşuyorum.|Ich spreche ein bisschen Deutsch.|ih şprehe ayn bishın doyç
Anlamadım.|Das habe ich nicht verstanden.|das ha:be ih niht ferştandın
Lütfen tekrar eder misiniz?|Können Sie das bitte wiederholen?|könın zi: das bite vi:dırho:lın
Lütfen daha yavaş konuşun.|Sprechen Sie bitte langsamer.|şprehın zi: bite langza:mır
Bu kelime ne demek?|Was bedeutet dieses Wort?|vas bedoytet di:zıs vort
Bu Almancada nasıl denir?|Wie sagt man das auf Deutsch?|vi: za:kt man das auf doyç
Bunu yazabilir misiniz?|Können Sie das bitte aufschreiben?|könın zi: das bite aufşraybın
Türkçe konuşuyor musunuz?|Sprechen Sie Türkisch?|şprehın zi: türkiş
Bir tercümana ihtiyacım var.|Ich brauche einen Dolmetscher.|ih brauhe aynın dolmeçır
Almanca öğreniyorum.|Ich lerne Deutsch.|ih lerne doyç
Bu nasıl telaffuz ediliyor?|Wie spricht man das aus?|vi: şpriht man das aus
Şimdi anladım, teşekkürler.|Jetzt habe ich es verstanden, danke.|yetst ha:be ih es ferştandın, danke
>h
Beni anlıyor musunuz?|Verstehen Sie mich?|ferşte:ın zi: mih
Hangi dilleri konuşuyorsunuz?|Welche Sprachen sprechen Sie?|velhe şpra:hın şprehın zi:
Almancanız çok iyi!|Ihr Deutsch ist sehr gut!|i:r doyç ist ze:r gu:t
Ne zamandır Almanca öğreniyorsunuz?|Wie lange lernen Sie schon Deutsch?|vi: lange lernın zi: şo:n doyç

=zaman|A|🕒|Zaman · tarih · hava
>s
Saat kaç?|Wie spät ist es?|vi: şpe:t ist es
Saat üç buçuk.|Es ist halb vier.|es ist halp fi:r|Dikkat: "halb vier" = dörde yarım var, yani 3:30.
Saat sekizi çeyrek geçiyor.|Es ist Viertel nach acht.|es ist firtıl na:h aht
Bugün günlerden ne?|Welcher Tag ist heute?|velhır ta:k ist hoyte
Bugün pazartesi.|Heute ist Montag.|hoyte ist mo:nta:k
Bugün ayın kaçı?|Der Wievielte ist heute?|de:r vi:fi:lte ist hoyte
Bugün üç Mart.|Heute ist der dritte März.|hoyte ist de:r drite merts
Doğum günüm 12 Mayıs'ta.|Mein Geburtstag ist am zwölften Mai.|mayn gebu:rtsta:k ist am tsvölftın may
Yarın vaktim yok.|Morgen habe ich keine Zeit.|morgın ha:be ih kayne tsayt
Bugün hava nasıl?|Wie ist das Wetter heute?|vi: ist das vetır hoyte
Güneşli ve sıcak.|Es ist sonnig und warm.|es ist zonih unt varm
Yağmur yağıyor.|Es regnet.|es re:gnet
Çok soğuk ve kar yağıyor.|Es ist sehr kalt und es schneit.|es ist ze:r kalt unt es şnayt
Hafta sonu hava güzel olacak.|Am Wochenende wird das Wetter schön.|am vohınende virt das vetır şö:n
>h
Lütfen saat dokuzda gelin.|Kommen Sie bitte um neun Uhr.|komın zi: bite um noyn u:r
Hangi gün size uyar?|Welcher Tag passt Ihnen?|velhır ta:k past i:nın
Doğum tarihiniz nedir?|Wann sind Sie geboren?|van zint zi: gebo:rın
Yarın yağmur yağacakmış.|Morgen soll es regnen.|morgın zol es re:gnın

=selam|A|👋|Selamlaşma ve vedalaşma
>s
Günaydın.|Guten Morgen.|gu:tın morgın
İyi günler. (Merhaba)|Guten Tag.|gu:tın ta:k
İyi akşamlar.|Guten Abend.|gu:tın a:bınt
Merhaba! (samimi)|Hallo!|halo
Nasılsınız?|Wie geht es Ihnen?|vi: ge:t es i:nın|"Sie / Ihnen" resmî hitaptır; arkadaşa "Wie geht's?" denir.
Nasılsın?|Wie geht's?|vi: ge:ts
İyiyim, teşekkürler. Ya siz?|Gut, danke. Und Ihnen?|gu:t, danke. unt i:nın
Tanıştığımıza memnun oldum.|Freut mich, Sie kennenzulernen.|froyt mih, zi: kenıntsulernın
Size eşimi tanıştırabilir miyim?|Darf ich Ihnen meine Frau vorstellen?|darf ih i:nın mayne frau fo:rştelın
Hoşça kalın.|Auf Wiedersehen.|auf vi:dırze:ın
Görüşürüz! (samimi)|Tschüss! Bis bald!|çüs! bis balt
Yarın görüşürüz.|Bis morgen.|bis morgın
İyi geceler.|Gute Nacht.|gu:te naht
İyi hafta sonları!|Schönes Wochenende!|şö:nıs vohınende
>h
Hoş geldiniz!|Herzlich willkommen!|hertslih vilkomın
Buyurun, oturun.|Bitte, nehmen Sie Platz.|bite, ne:mın zi: plats
Tanışıyor muyuz?|Kennen wir uns?|kenın vi:r uns
Ailenize selamlar!|Viele Grüße an Ihre Familie!|fi:le grü:se an i:re fami:liye

=tesekkur|A|🙏|Teşekkür ve özür
>s
Teşekkür ederim.|Danke schön.|danke şö:n
Çok teşekkür ederim.|Vielen Dank.|fi:lın dank
Yardımınız için teşekkürler.|Danke für Ihre Hilfe.|danke für i:re hilfe
Çok naziksiniz.|Das ist sehr nett von Ihnen.|das ist ze:r net fon i:nın
Rica ederim.|Gern geschehen.|gern geşe:ın
Önemli değil.|Kein Problem.|kayn proble:m
Affedersiniz! (dikkat çekmek için)|Entschuldigung!|entşuldigung
Özür dilerim.|Es tut mir leid.|es tu:t mi:r layt
Geç kaldığım için özür dilerim.|Entschuldigen Sie bitte die Verspätung.|entşuldigın zi: bite di: ferşpe:tung
Bunu bilerek yapmadım.|Das war keine Absicht.|das va:r kayne apziht
Kusura bakmayın, yanlış anladım.|Entschuldigung, ich habe das falsch verstanden.|entşuldigung, ih ha:be das falş ferştandın
Bir daha olmayacak.|Das passiert nicht wieder.|das pasi:rt niht vi:dır
>h
Bir şey değil.|Keine Ursache.|kayne u:rzahe
Sorun değil, olur böyle şeyler.|Kein Problem, das kann passieren.|kayn proble:m, das kan pasi:rın
Özrünüzü kabul ediyorum.|Ich nehme Ihre Entschuldigung an.|ih ne:me i:re entşuldigung an

=kabul|A|✅|Kabul ve ret
>s
Evet, memnuniyetle.|Ja, gern.|ya:, gern
Tamam, olur.|Okay, das geht.|okey, das ge:t
Bu harika bir fikir!|Das ist eine tolle Idee!|das ist ayne tole ide:
Kabul ediyorum.|Ich bin einverstanden.|ih bin aynferştandın
Elbette.|Natürlich.|natü:rlih
Hayır, teşekkürler.|Nein, danke.|nayn, danke
Maalesef olmuyor.|Leider geht das nicht.|laydır ge:t das niht
Maalesef vaktim yok.|Leider habe ich keine Zeit.|laydır ha:be ih kayne tsayt
Bu bana uymuyor.|Das passt mir nicht.|das past mi:r niht
Bunu düşünmem lazım.|Das muss ich mir überlegen.|das mus ih mi:r ü:bırle:gın
Belki başka zaman.|Vielleicht ein anderes Mal.|filayht ayn andırıs ma:l
Buna katılmıyorum.|Damit bin ich nicht einverstanden.|damit bin ih niht aynferştandın
>h
Bizimle gelmek ister misiniz?|Möchten Sie mitkommen?|möhtın zi: mitkomın
Bir kahve içelim mi?|Wollen wir einen Kaffee trinken?|volın vi:r aynın kafe: trinkın
Bu maalesef mümkün değil.|Das ist leider nicht möglich.|das ist laydır niht mö:klih
Anlaştık!|Abgemacht!|apgemaht

=taziye|A|🕊️|Üzüntü ve taziye
>s
Buna çok üzüldüm.|Das tut mir sehr leid.|das tu:t mi:r ze:r layt
Başınız sağ olsun.|Mein herzliches Beileid.|mayn hertslihıs baylayt
Babanızın vefatına çok üzüldüm.|Es tut mir sehr leid, dass Ihr Vater gestorben ist.|es tu:t mi:r ze:r layt, das i:r fa:tır geştorbın ist
Acınızı paylaşıyorum.|Ich fühle mit Ihnen.|ih fü:le mit i:nın
Size bir şekilde yardım edebilir miyim?|Kann ich Ihnen irgendwie helfen?|kan ih i:nın irgıntvi: helfın
Geçmiş olsun!|Gute Besserung!|gu:te besırung
Çok yazık!|Wie schade!|vi: şa:de
Merak etme, her şey düzelecek.|Keine Sorge, alles wird gut.|kayne zorge, alıs virt gu:t
Bugün çok üzgünüm.|Ich bin heute sehr traurig.|ih bin hoyte ze:r traurih
Bu benim için çok zor.|Das ist sehr schwer für mich.|das ist ze:r şve:r für mih
>h
Ne oldu?|Was ist passiert?|vas ist pasi:rt
Neyin var?|Was hast du?|vas hast du:
Taziyeleriniz için teşekkürler.|Danke für Ihre Anteilnahme.|danke für i:re antaylna:me

=kutlama|A|🎉|Kutlama ve dilekler
>s
Doğum günün kutlu olsun!|Alles Gute zum Geburtstag!|alıs gu:te tsum gebu:rtsta:k
Tebrikler!|Herzlichen Glückwunsch!|hertslihın glükvunş
Yeni yılınız kutlu olsun!|Frohes neues Jahr!|fro:ıs noyıs ya:r
Bayramınız kutlu olsun!|Ein schönes Fest!|ayn şö:nıs fest
Mutlu Noeller!|Frohe Weihnachten!|fro:e vaynahtın
İyi tatiller!|Schönen Urlaub!|şö:nın u:rlaup
İyi şanslar!|Viel Glück!|fi:l glük
Sınavında başarılar!|Viel Erfolg bei der Prüfung!|fi:l erfolk bay de:r prü:fung
Afiyet olsun!|Guten Appetit!|gu:tın apeti:t
Şerefe!|Prost!|pro:st
Evliliğinizi tebrik ederim!|Herzlichen Glückwunsch zur Hochzeit!|hertslihın glükvunş tsur hohtsayt
Bebeğiniz hayırlı olsun!|Herzlichen Glückwunsch zur Geburt!|hertslihın glükvunş tsur gebu:rt
İyi eğlenceler!|Viel Spaß!|fi:l şpa:s
>h
Teşekkürler, sana da!|Danke, gleichfalls!|danke, glayhfals
Sınavı geçtim!|Ich habe die Prüfung bestanden!|ih ha:be di: prü:fung beştandın
Seni partime davet ediyorum.|Ich lade dich zu meiner Party ein.|ih la:de dih tsu: maynır pa:rti ayn

=rica|A|💬|Rica ve istek
>s
Bana yardım edebilir misiniz?|Können Sie mir bitte helfen?|könın zi: mi:r bite helfın
Bir ricam var.|Ich habe eine Bitte.|ih ha:be ayne bite
Bir bardak su alabilir miyim?|Kann ich bitte ein Glas Wasser haben?|kan ih bite ayn gla:s vasır ha:bın
Pencereyi açabilir misiniz?|Könnten Sie bitte das Fenster öffnen?|köntın zi: bite das fenstır öfnın|"Könnten Sie …?" "Können Sie …?" sorusundan daha kibardır.
Lütfen biraz bekleyin.|Warten Sie bitte einen Moment.|vartın zi: bite aynın mo:ment
Bunu bana gösterebilir misiniz?|Können Sie mir das zeigen?|könın zi: mi:r das tsaygın
Kalemini ödünç alabilir miyim?|Darf ich mir deinen Stift leihen?|darf ih mi:r daynın ştift layın
Lütfen kapıyı kapatın.|Machen Sie bitte die Tür zu.|mahın zi: bite di: tü:r tsu:
Lütfen beni geri arayın.|Rufen Sie mich bitte zurück.|ru:fın zi: mih bite tsurük
Bana bir iyilik yapar mısın?|Kannst du mir einen Gefallen tun?|kanst du: mi:r aynın gefalın tu:n
Lütfen sessiz olun!|Seien Sie bitte leise!|zayın zi: bite layze
>h
Size nasıl yardımcı olabilirim?|Wie kann ich Ihnen helfen?|vi: kan ih i:nın helfın
Ne istersiniz?|Was möchten Sie?|vas möhtın zi:
Başka bir şey?|Sonst noch etwas?|zonst noh etvas
Bir dakika, lütfen.|Einen Moment, bitte.|aynın mo:ment, bite

=sikayet|A|😠|İzin alma ve şikâyet
>s
İçeri girebilir miyim?|Darf ich reinkommen?|darf ih raynkomın
Burada sigara içilebilir mi?|Darf man hier rauchen?|darf man hi:r rauhın
Yarın izin alabilir miyim?|Kann ich morgen frei nehmen?|kan ih morgın fray ne:mın
Şikâyette bulunmak istiyorum.|Ich möchte mich beschweren.|ih möhte mih beşve:rın
Bu olmaz.|Das ist nicht in Ordnung.|das ist niht in ordnung
Kalorifer çalışmıyor.|Die Heizung funktioniert nicht.|di: haytsung funktsyoni:rt niht
Komşular çok gürültü yapıyor.|Die Nachbarn sind sehr laut.|di: nahba:rn zint ze:r laut
Bir saattir bekliyorum.|Ich warte schon seit einer Stunde.|ih varte şo:n zayt aynır ştunde
Bu cihaz bozuk.|Dieses Gerät ist kaputt.|di:zıs gere:t ist kaput
Paramı geri istiyorum.|Ich möchte mein Geld zurück.|ih möhte mayn gelt tsurük
Lütfen bunu en kısa sürede tamir edin.|Bitte reparieren Sie das so schnell wie möglich.|bite repari:rın zi: das zo: şnel vi: mö:klih
Buna gerçekten çok kızdım.|Darüber ärgere ich mich wirklich.|da:rü:bır ergıre ih mih virklih
Yeter artık!|Jetzt reicht's!|yetst rayhts
>h
Bunun için özür dileriz.|Dafür entschuldigen wir uns.|da:fü:r entşuldigın vi:r uns
Fişiniz var mı?|Haben Sie den Kassenbon?|ha:bın zi: de:n kasınbon
Hemen ilgileniyoruz.|Wir kümmern uns sofort darum.|vi:r kümırn uns zofort da:rum
Burada sigara içmek yasak.|Rauchen ist hier verboten.|rauhın ist hi:r ferbo:tın

=tavsiye|A|💡|Tavsiye ve görüş
>s
Bence bu iyi bir fikir.|Ich finde, das ist eine gute Idee.|ih finde, das ist ayne gu:te ide:
Ne yapmalıyım?|Was soll ich machen?|vas zol ih mahın
Bana ne tavsiye edersiniz?|Was empfehlen Sie mir?|vas empfe:lın zi: mi:r
Doktora gitmelisin.|Du solltest zum Arzt gehen.|du: zoltıst tsum artst ge:ın|"solltest" tavsiye bildirir: "…malısın".
Senin yerinde olsam daha çok uyurdum.|An deiner Stelle würde ich mehr schlafen.|an daynır ştele vürde ih me:r şla:fın
Bu restoranı tavsiye ederim.|Ich kann dieses Restaurant empfehlen.|ih kan di:zıs restoran empfe:lın
Bence haklısın.|Ich glaube, du hast recht.|ih glaube, du: hast reht
Bu konuda farklı düşünüyorum.|Da bin ich anderer Meinung.|da: bin ih andırır maynung
Bence bu çok pahalı.|Meiner Meinung nach ist das zu teuer.|maynır maynung na:h ist das tsu: toyır
Benim için fark etmez.|Das ist mir egal.|das ist mi:r ega:l
Emin değilim.|Ich bin nicht sicher.|ih bin niht zihır
Kesinlikle!|Auf jeden Fall!|auf ye:dın fal
>h
Siz ne düşünüyorsunuz?|Was meinen Sie?|vas maynın zi:
Ne tavsiye edersin?|Was würdest du empfehlen?|vas vürdıst du: empfe:lın
Bunu mutlaka denemelisiniz.|Das müssen Sie unbedingt probieren.|das müsın zi: unbedingt probi:rın
`;

// Kendimi tanıtıyorum: seçenekler. [Türkçe, Almanca, okunuş, Türkçe ek bilgisi]
window.TANIT = {
  ulke: [
    ['Türkiye', 'aus der Türkei', 'aus de:r türkay', "Türkiye'den"], ['Suriye', 'aus Syrien', 'aus zü:riın', "Suriye'den"],
    ['Irak', 'aus dem Irak', 'aus de:m ira:k', "Irak'tan"], ['İran', 'aus dem Iran', 'aus de:m ira:n', "İran'dan"],
    ['Afganistan', 'aus Afghanistan', 'aus afga:nista:n', "Afganistan'dan"], ['Azerbaycan', 'aus Aserbaidschan', 'aus azerbaycan', "Azerbaycan'dan"],
    ['Bulgaristan', 'aus Bulgarien', 'aus bulga:riın', "Bulgaristan'dan"], ['Romanya', 'aus Rumänien', 'aus rume:niın', "Romanya'dan"],
    ['Yunanistan', 'aus Griechenland', 'aus gri:hınlant', "Yunanistan'dan"], ['Bosna', 'aus Bosnien', 'aus bosniın', "Bosna'dan"],
    ['Kosova', 'aus dem Kosovo', 'aus de:m kosovo', "Kosova'dan"], ['Almanya', 'aus Deutschland', 'aus doyçlant', "Almanya'dan"]],
  dil: [
    ['Türkçe', 'Türkisch', 'türkiş'], ['Kürtçe', 'Kurdisch', 'kurdiş'], ['Arapça', 'Arabisch', 'ara:biş'], ['Farsça', 'Persisch', 'perziş'],
    ['Darice', 'Dari', 'da:ri'], ['Azerice', 'Aserbaidschanisch', 'azerbayca:niş'], ['Bulgarca', 'Bulgarisch', 'bulga:riş'],
    ['Romence', 'Rumänisch', 'rume:niş'], ['Arnavutça', 'Albanisch', 'alba:niş'], ['Boşnakça', 'Bosnisch', 'bosniş'], ['Rusça', 'Russisch', 'rusiş']],
  // [Türkçe, erkek, kadın, okunuş erkek, okunuş kadın, kalıp: b = "… von Beruf", n = "Ich bin …", Türkçe (isteğe bağlı) "erkek|kadın"]
  meslek: [
    ['Aşçı', 'Koch', 'Köchin', 'koh', 'köhin', 'b'], ['Elektrikçi', 'Elektriker', 'Elektrikerin', 'ele:ktrikır', 'ele:ktrikırin', 'b'],
    ['Hemşire / Hasta bakıcı', 'Krankenpfleger', 'Krankenschwester', 'krankınpfle:gır', 'krankınşvestır', 'b', 'Hasta bakıcı|Hemşire'],
    ['Yaşlı bakıcısı', 'Altenpfleger', 'Altenpflegerin', 'altınpfle:gır', 'altınpfle:gırin', 'b'],
    ['Satış elemanı', 'Verkäufer', 'Verkäuferin', 'ferkoyfır', 'ferkoyfırin', 'b'], ['Şoför', 'Fahrer', 'Fahrerin', 'fa:rır', 'fa:rırin', 'b'],
    ['Kuaför / Berber', 'Friseur', 'Friseurin', 'frizö:r', 'frizö:rin', 'b', 'Kuaför|Kuaför'], ['Temizlik görevlisi', 'Reinigungskraft', 'Reinigungskraft', 'raynigungskraft', 'raynigungskraft', 'b'],
    ['İnşaat işçisi', 'Bauarbeiter', 'Bauarbeiterin', 'bauarbaytır', 'bauarbaytırin', 'b'], ['Depo işçisi', 'Lagerarbeiter', 'Lagerarbeiterin', 'la:gırarbaytır', 'la:gırarbaytırin', 'b'],
    ['Fırıncı', 'Bäcker', 'Bäckerin', 'bekır', 'bekırin', 'b'], ['Garson', 'Kellner', 'Kellnerin', 'kelnır', 'kelnırin', 'b'],
    ['Oto tamircisi', 'Automechaniker', 'Automechanikerin', 'automeha:nikır', 'automeha:nikırin', 'b'], ['Terzi', 'Schneider', 'Schneiderin', 'şnaydır', 'şnaydırin', 'b'],
    ['Öğretmen', 'Lehrer', 'Lehrerin', 'le:rır', 'le:rırin', 'b'], ['Doktor', 'Arzt', 'Ärztin', 'artst', 'ertstin', 'b'],
    ['Mühendis', 'Ingenieur', 'Ingenieurin', 'incenyö:r', 'incenyö:rin', 'b'], ['Muhasebeci', 'Buchhalter', 'Buchhalterin', 'bu:hhaltır', 'bu:hhaltırin', 'b'],
    ['Öğrenci', 'Student', 'Studentin', 'ştudent', 'ştudentin', 'n', 'Öğrenciyim.|Öğrenciyim.'], ['Ev hanımı / Ev erkeği', 'Hausmann', 'Hausfrau', 'hausman', 'hausfrau', 'n', 'Evle ve çocuklarla ilgileniyorum.|Ev hanımıyım.'],
    ['Emekli', 'Rentner', 'Rentnerin', 'rentnır', 'rentnırin', 'n', 'Emekliyim.|Emekliyim.'], ['Şu an işsiz', 'zurzeit arbeitslos', 'zurzeit arbeitslos', 'tsurtsayt arbaytslo:s', 'tsurtsayt arbaytslo:s', 'n', 'Şu an işsizim.|Şu an işsizim.']],
  // [Türkçe, Almanca (In meiner Freizeit …), okunuş, Türkçe cümle parçası]
  hobi: [
    ['Futbol', 'spiele ich gern Fußball', 'şpi:le ih gern fu:sbal', 'futbol oynamayı'], ['Yemek', 'koche ich gern', 'kohe ih gern', 'yemek yapmayı'],
    ['Okumak', 'lese ich gern', 'le:ze ih gern', 'kitap okumayı'], ['Yürüyüş', 'gehe ich gern spazieren', 'ge:e ih gern şpatsi:rın', 'yürüyüş yapmayı'],
    ['Yüzme', 'gehe ich gern schwimmen', 'ge:e ih gern şvimın', 'yüzmeye gitmeyi'], ['Müzik', 'höre ich gern Musik', 'hö:re ih gern muzi:k', 'müzik dinlemeyi'],
    ['Seyahat', 'reise ich gern', 'rayze ih gern', 'seyahat etmeyi'], ['Bisiklet', 'fahre ich gern Fahrrad', 'fa:re ih gern fa:rra:t', 'bisiklete binmeyi'],
    ['Arkadaşlar', 'treffe ich gern Freunde', 'trefe ih gern froynde', 'arkadaşlarımla buluşmayı'], ['Bahçe', 'arbeite ich gern im Garten', 'arbayte ih gern im gartın', 'bahçede çalışmayı'],
    ['Film', 'sehe ich gern Filme', 'ze:e ih gern filme', 'film izlemeyi'], ['Spor', 'mache ich gern Sport', 'mahe ih gern şport', 'spor yapmayı']],
  // [kimlik, Türkçe, Almanca, okunuş, Türkçe cümle]
  neden: [
    ['is', 'Çalışmak', 'Ich bin zum Arbeiten nach Deutschland gekommen.', 'ih bin tsum arbaytın na:h doyçlant gekomın', "Almanya'ya çalışmak için geldim."],
    ['evlilik', 'Evlilik', 'Ich bin wegen der Heirat nach Deutschland gekommen.', 'ih bin ve:gın de:r hayra:t na:h doyçlant gekomın', "Almanya'ya evlilik yoluyla geldim."],
    ['aile', 'Aile', 'Ich bin zu meiner Familie nach Deutschland gekommen.', 'ih bin tsu: maynır fami:liye na:h doyçlant gekomın', "Almanya'ya ailemin yanına geldim."],
    ['okul', 'Öğrenim', 'Ich bin zum Studium nach Deutschland gekommen.', 'ih bin tsum ştu:dium na:h doyçlant gekomın', "Almanya'ya öğrenim için geldim."],
    ['iltica', 'İltica', 'Ich bin als Flüchtling nach Deutschland gekommen.', 'ih bin als flühtling na:h doyçlant gekomın', "Almanya'ya mülteci olarak geldim."],
    ['dogma', 'Burada doğdum', 'Ich bin in Deutschland geboren.', 'ih bin in doyçlant gebo:rın', "Almanya'da doğdum."]],
  sehir: { 'München': 'münhın', 'Köln': 'köln', 'Stuttgart': 'ştutgart', 'Nürnberg': 'nürnberk', 'Düsseldorf': 'düsıldorf', 'Hamburg': 'hamburk', 'Berlin': 'berli:n', 'Frankfurt': 'frankfurt', 'Duisburg': 'dü:sburk', 'Dortmund': 'dortmunt', 'Essen': 'esın', 'Hannover': 'hano:fır', 'Bremen': 'bre:mın', 'Mannheim': 'manhaym', 'Augsburg': 'augsburk', 'Bielefeld': 'bi:lefelt', 'Wuppertal': 'vupırta:l', 'Gelsenkirchen': 'gelzınkirhın', 'Bochum': 'bo:hum', 'Leipzig': 'laypsih', 'Dresden': 'dre:sdın', 'Heilbronn': 'haylbron', 'Wien': 'vi:n' }
};
