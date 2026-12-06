// Cep kılavuzu: duruma göre hazır cümleler, Türkçe okunuşlu.
// "=kimlik|bölüm(A/B)|emoji|başlık|grup (B bölümünde)"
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

=doktor|B|🩺|Doktorda|Sağlık
>s
Bir randevu almak istiyorum.|Ich möchte einen Termin machen.|ih möhte aynın termi:n mahın
Acil, bugün gelebilir miyim?|Es ist dringend. Kann ich heute kommen?|es ist dringınt. kan ih hoyte komın
Sigorta kartım burada.|Hier ist meine Versichertenkarte.|hi:r ist mayne ferzihırtınkarte
Başım ağrıyor.|Ich habe Kopfschmerzen.|ih ha:be kopfşmertsın
Üç gündür ateşim var.|Ich habe seit drei Tagen Fieber.|ih ha:be zayt dray ta:gın fi:bır
Midem bulanıyor.|Mir ist übel.|mi:r ist ü:bıl
Burası ağrıyor.|Hier tut es weh.|hi:r tu:t es ve:
Penisiline alerjim var.|Ich bin allergisch gegen Penicillin.|ih bin alergiş ge:gın penitsili:n
Hastalık raporuna ihtiyacım var.|Ich brauche eine Krankschreibung.|ih brauhe ayne krankşraybung|Krankschreibung = işveren için hastalık raporu.
Bir uzmana sevk eder misiniz?|Können Sie mir eine Überweisung geben?|könın zi: mi:r ayne ü:bırvayzung ge:bın|Überweisung = uzman doktora sevk kâğıdı.
İlacı ne kadar sık almalıyım?|Wie oft muss ich das Medikament nehmen?|vi: oft mus ih das medikament ne:mın
Hamileyim.|Ich bin schwanger.|ih bin şvangır
>h
Şikâyetiniz nedir?|Was fehlt Ihnen?|vas fe:lt i:nın
Nereniz ağrıyor?|Wo tut es weh?|vo: tu:t es ve:
Lütfen üstünüzü çıkarın.|Machen Sie bitte den Oberkörper frei.|mahın zi: bite de:n o:bırkörpır fray
Derin nefes alın.|Atmen Sie tief ein.|a:tmın zi: ti:f ayn
Size bir reçete yazıyorum.|Ich schreibe Ihnen ein Rezept.|ih şraybe i:nın ayn retsept
Tabletleri günde üç kez alın.|Nehmen Sie die Tabletten dreimal täglich.|ne:mın zi: di: tabletın draymal te:glih

=disci|B|🦷|Dişçide|Sağlık
>s
Dişim çok ağrıyor.|Ich habe starke Zahnschmerzen.|ih ha:be ştarke tsa:nşmertsın
Bir dolgum düştü.|Mir ist eine Füllung herausgefallen.|mi:r ist ayne fülung herausgefalın
Diş etim kanıyor.|Mein Zahnfleisch blutet.|mayn tsa:nflayş blu:tet
Dişim soğuğa ve sıcağa karşı hassas.|Der Zahn ist empfindlich bei Kälte und Wärme.|de:r tsa:n ist empfintlih bay kelte unt verme
Sol alttaki dişim ağrıyor.|Unten links tut der Zahn weh.|untın links tu:t de:r tsa:n ve:
Diş temizliği yaptırmak istiyorum.|Ich möchte eine Zahnreinigung machen lassen.|ih möhte ayne tsa:nraynigung mahın lasın
Bu ne kadar tutar?|Wie viel kostet das?|vi: fi:l kostet das
Sigorta bunu ödüyor mu?|Zahlt die Krankenkasse das?|tsa:lt di: krankınkase das
İğne yapabilir misiniz? Çok korkuyorum.|Können Sie mir eine Spritze geben? Ich habe große Angst.|könın zi: mi:r ayne şpritse ge:bın? ih ha:be gro:se angst
>h
Lütfen ağzınızı açın.|Bitte machen Sie den Mund auf.|bite mahın zi: de:n munt auf
Bu diş çekilmeli.|Dieser Zahn muss gezogen werden.|di:zır tsa:n mus getso:gın ve:rdın
İki saat bir şey yemeyin.|Bitte zwei Stunden nichts essen.|bite tsvay ştundın nihts esın
Lütfen ağzınızı çalkalayın.|Bitte ausspülen.|bite ausşpü:lın

=eczane|B|💊|Eczanede|Sağlık
>s
Bu reçeteyi almak istiyorum.|Ich möchte dieses Rezept einlösen.|ih möhte di:zıs retsept aynlö:zın
Öksürük için bir şeyiniz var mı?|Haben Sie etwas gegen Husten?|ha:bın zi: etvas ge:gın hu:stın
Baş ağrısı için bir şey istiyorum.|Ich brauche etwas gegen Kopfschmerzen.|ih brauhe etvas ge:gın kopfşmertsın
Bunun için reçete gerekli mi?|Ist das rezeptpflichtig?|ist das retseptpflihtih
Bunu günde kaç kez almalıyım?|Wie oft am Tag soll ich das nehmen?|vi: oft am ta:k zol ih das ne:mın
Yemekten önce mi, sonra mı?|Vor oder nach dem Essen?|fo:r o:dır na:h de:m esın
Yan etkileri var mı?|Hat das Nebenwirkungen?|hat das ne:bınvirkungın
Çocuklar için de uygun mu?|Ist das auch für Kinder geeignet?|ist das auh für kindır geaygnet
Nöbetçi eczane nerede?|Wo ist die nächste Notdienst-Apotheke?|vo: ist di: ne:hste no:tdi:nst-apote:ke
>h
Reçeteniz var mı?|Haben Sie ein Rezept?|ha:bın zi: ayn retsept
Bunu sipariş etmemiz lazım, yarın gelir.|Das müssen wir bestellen, es kommt morgen.|das müsın vi:r beştelın, es komt morgın
Katkı payı beş avro.|Die Zuzahlung beträgt fünf Euro.|di: tsu:tsa:lung betre:kt fünf oyro|Zuzahlung = reçeteli ilaçta hastanın ödediği katkı payı.
Günde üç kez bir tablet alın.|Nehmen Sie dreimal täglich eine Tablette.|ne:mın zi: draymal te:glih ayne tablete

=acil|B|🆘|Acil durum|Sağlık
>s
İmdat!|Hilfe!|hilfe
Lütfen ambulans çağırın!|Rufen Sie bitte einen Krankenwagen!|ru:fın zi: bite aynın krankınva:gın|Ambulans ve itfaiye: 112 · Polis: 110
Bir kaza oldu.|Es ist ein Unfall passiert.|es ist ayn unfal pasi:rt
Biri yaralandı.|Jemand ist verletzt.|ye:mant ist ferletst
Kocam bayıldı.|Mein Mann ist ohnmächtig geworden.|mayn man ist o:nmehtih gevordın
Nefes alamıyor.|Er bekommt keine Luft.|e:r bekomt kayne luft
Yangın var!|Es brennt!|es brent
Adres: Bahnhofstraße 12.|Die Adresse ist Bahnhofstraße 12.|di: adrese ist ba:nho:fştra:se tsvölf
Çocuğum kayboldu.|Mein Kind ist verschwunden.|mayn kint ist ferşvundın
Burada doktor var mı?|Ist hier ein Arzt?|ist hi:r ayn artst
>h
Acil hat. Olay tam olarak nerede?|Notruf. Wo genau ist der Notfall?|no:tru:f. vo: genau ist de:r no:tfal
Kişinin bilinci açık mı?|Ist die Person bei Bewusstsein?|ist di: perzo:n bay bevustzayn
Ambulans yolda.|Der Krankenwagen ist unterwegs.|de:r krankınva:gın ist untırve:ks
Telefonu kapatmayın.|Bleiben Sie am Telefon.|blaybın zi: am telefo:n

=krankenhaus|B|🏥|Hastanede|Sağlık
>s
Acil servis nerede?|Wo ist die Notaufnahme?|vo: ist di: no:taufna:me
Annemi ziyaret etmek istiyorum. Hangi odada?|Ich möchte meine Mutter besuchen. In welchem Zimmer liegt sie?|ih möhte mayne mutır bezu:hın. in velhım tsimır li:kt zi:
Ziyaret saatleri ne zaman?|Wann ist die Besuchszeit?|van ist di: bezu:hstsayt
Ameliyat ne zaman?|Wann ist die Operation?|van ist di: operatsyo:n
Ağrım var, ağrı kesici alabilir miyim?|Ich habe Schmerzen. Kann ich ein Schmerzmittel bekommen?|ih ha:be şmertsın. kan ih ayn şmertsmitıl bekomın
Ne zaman taburcu olabilirim?|Wann kann ich nach Hause gehen?|van kan ih na:h hauze ge:ın
Tercümana ihtiyacım var.|Ich brauche einen Dolmetscher.|ih brauhe aynın dolmeçır|Büyük hastanelerde çoğu zaman tercüman ayarlanabilir; önceden sorun.
Doktorla konuşabilir miyim?|Kann ich mit dem Arzt sprechen?|kan ih mit de:m artst şprehın
Domuz eti yemiyorum.|Ich esse kein Schweinefleisch.|ih ese kayn şvaynıflayş
>h
Sigorta kartınız yanınızda mı?|Haben Sie Ihre Versichertenkarte dabei?|ha:bın zi: i:re ferzihırtınkarte dabay
Ameliyattan önce bir şey yememelisiniz.|Vor der Operation dürfen Sie nichts essen.|fo:r de:r operatsyo:n dürfın zi: nihts esın
Bu formu imzalamanız gerekiyor.|Sie müssen dieses Formular unterschreiben.|zi: müsın di:zes formula:r untırşraybın
Bir gece burada kalmanız gerekiyor.|Sie müssen eine Nacht hierbleiben.|zi: müsın ayne naht hi:rblaybın

=kinderarzt|B|👶|Çocuk doktorunda|Sağlık
>s
Kızımın ateşi var.|Meine Tochter hat Fieber.|mayne tohtır hat fi:bır
Oğlum iki gündür kusuyor.|Mein Sohn erbricht sich seit zwei Tagen.|mayn zo:n erbriht zih zayt tsvay ta:gın
Çocuğum yemek yemiyor.|Mein Kind isst nicht.|mayn kint ist niht
Kızımın kulağı ağrıyor.|Meine Tochter hat Ohrenschmerzen.|mayne tohtır hat o:rınşmertsın
U muayenesi için randevu istiyorum.|Ich möchte einen Termin für die U-Untersuchung.|ih möhte aynın termi:n fü:r di: u:-untırzu:hung|U1–U9: çocuklar için zorunlu kontrol muayeneleri; sarı U-Heft'i yanınıza alın.
Aşı karnesi burada.|Hier ist der Impfpass.|hi:r ist de:r impfpas
Hangi aşılar gerekli?|Welche Impfungen sind nötig?|velhe impfungın zint nö:tih
Kreş için sağlık belgesi lazım.|Ich brauche ein Attest für die Kita.|ih brauhe ayn atest fü:r di: kita
>h
Ateşi kaç derece?|Wie hoch ist das Fieber?|vi: ho:h ist das fi:bır
Bol sıvı vermelisiniz.|Geben Sie ihm viel zu trinken.|ge:bın zi: i:m fi:l tsu trinkın
Üç gün evde kalması gerekiyor.|Es muss drei Tage zu Hause bleiben.|es mus dray ta:ge tsu hauze blaybın
Şurubu günde üç kez verin.|Geben Sie den Saft dreimal täglich.|ge:bın zi: de:n zaft draymal te:klih

=krankenkasse|B|💳|Sağlık sigortası|Sağlık
>s
Sigortalı olmak istiyorum.|Ich möchte mich versichern.|ih möhte mih ferzihırn
Yeni sigorta kartı lazım.|Ich brauche eine neue Versichertenkarte.|ih brauhe ayne noye ferzihırtınkarte
Kartımı kaybettim.|Ich habe meine Karte verloren.|ih ha:be mayne karte ferlo:rın
Eşim ve çocuklarım da sigortalı mı?|Sind meine Frau und meine Kinder mitversichert?|zint mayne frau unt mayne kindır mitferzihırt|Familienversicherung: geliri olmayan eş ve çocuklar ücretsiz aile sigortasına girebilir.
Bunu sigorta öder mi?|Bezahlt die Krankenkasse das?|betsa:lt di: krankınkase das
Hastalık raporumu gönderdim.|Ich habe meine Krankmeldung geschickt.|ih ha:be mayne krankmeldung geşikt
Adresim değişti.|Meine Adresse hat sich geändert.|mayne adrese hat zih ge:endırt
Diş tedavisi için ne kadar ödemem gerekiyor?|Wie viel muss ich für die Zahnbehandlung bezahlen?|vi: fi:l mus ih fü:r di: tsa:nbehandlung betsa:lın
>h
Sigorta numaranız nedir?|Wie ist Ihre Versichertennummer?|vi: ist i:re ferzihırtınnumır
Lütfen bir vesikalık fotoğraf gönderin.|Bitte schicken Sie uns ein Passfoto.|bite şikın zi: uns ayn pasfo:to
Bu masrafı biz karşılamıyoruz.|Diese Kosten übernehmen wir nicht.|di:ze kostın ü:bırne:mın vi:r niht
Faturayı bize gönderin.|Schicken Sie uns die Rechnung.|şikın zi: uns di: rehnung

=burgeramt|B|🏛️|Bürgeramt|Resmî işler
>s
Adres kaydı yaptırmak istiyorum.|Ich möchte mich anmelden.|ih möhte mih anmeldın|Anmeldung = yeni adrese kayıt. Taşındıktan sonra 2 hafta içinde yapılmalı.
Taşındım, adresimi değiştirmek istiyorum.|Ich bin umgezogen und möchte meine Adresse ändern.|ih bin umgetso:gın unt möhte mayne adrese endırn
Saat onda randevum var.|Ich habe einen Termin um zehn Uhr.|ih ha:be aynın termi:n um tse:n u:r
Hangi belgeleri getirmem gerekiyor?|Welche Unterlagen muss ich mitbringen?|velhe untırla:gın mus ih mitbringın
Ev sahibinin belgesi burada.|Hier ist die Wohnungsgeberbestätigung.|hi:r ist di: vo:nungsge:bırbeşte:tigung
Yeni bir kimlik kartına ihtiyacım var.|Ich brauche einen neuen Personalausweis.|ih brauhe aynın noyın perzona:lausvays
Formu doldurmama yardım eder misiniz?|Können Sie mir beim Ausfüllen helfen?|könın zi: mi:r baym ausfülın helfın
İkametgâh belgesi alabilir miyim?|Kann ich eine Meldebescheinigung bekommen?|kan ih ayne meldebeşaynigung bekomın
Hangi odaya gitmeliyim?|In welches Zimmer muss ich?|in velhıs tsimır mus ih
>h
Lütfen numara alın ve bekleyin.|Ziehen Sie bitte eine Nummer und warten Sie.|tsi:ın zi: bite ayne numır unt vartın zi:
Kimliğinizi görebilir miyim?|Darf ich Ihren Ausweis sehen?|darf ih i:rın ausvays ze:ın
Lütfen burayı imzalayın.|Unterschreiben Sie bitte hier.|untırşraybın zi: bite hi:r
Bir belge eksik.|Es fehlt noch ein Dokument.|es fe:lt noh ayn dokument

=auslaender|B|🛂|Ausländerbehörde|Resmî işler
>s
Oturma iznimi uzatmak istiyorum.|Ich möchte meine Aufenthaltserlaubnis verlängern.|ih möhte mayne aufenthaltserlaupnis ferlengırn
Oturma iznim gelecek ay bitiyor.|Meine Aufenthaltserlaubnis läuft nächsten Monat ab.|mayne aufenthaltserlaupnis loyft ne:hstın mo:nat ap
Randevu almak istiyorum.|Ich möchte einen Termin vereinbaren.|ih möhte aynın termi:n feraynba:rın
Pasaportum ve biyometrik fotoğrafım burada.|Hier sind mein Pass und ein biometrisches Foto.|hi:r zint mayn pas unt ayn biome:trişıs fo:to
İş sözleşmemi getirdim.|Ich habe meinen Arbeitsvertrag mitgebracht.|ih ha:be maynın arbaytsfertra:k mitgebraht
Başvurum ne durumda?|Wie ist der Stand meines Antrags?|vi: ist de:r ştant maynıs antra:ks
Kartım ne zaman hazır olur?|Wann ist meine Karte fertig?|van ist mayne karte fertih
Ailemi yanıma getirmek istiyorum.|Ich möchte meine Familie nachholen.|ih möhte mayne fami:liye na:hho:lın|Familiennachzug = aile birleşimi.
Vatandaşlığa başvurmak istiyorum.|Ich möchte die Einbürgerung beantragen.|ih möhte di: aynbürgırung beantra:gın
Geçici bir belgeye ihtiyacım var.|Ich brauche eine Fiktionsbescheinigung.|ih brauhe ayne fiktsyo:nsbeşaynigung|Fiktionsbescheinigung = yeni kart çıkana kadar geçerli geçici belge.
>h
Hangi oturma izniniz var?|Welchen Aufenthaltstitel haben Sie?|velhın aufenthaltsti:tıl ha:bın zi:
Lütfen gelir belgenizi getirin.|Bringen Sie bitte Ihren Einkommensnachweis mit.|bringın zi: bite i:rın aynkomınsna:hvays mit
Başvurunuz işleme alındı.|Ihr Antrag wird bearbeitet.|i:r antra:k virt bearbaytet
Parmak izlerinizi alacağız.|Wir nehmen Ihre Fingerabdrücke.|vi:r ne:mın i:re fingırapdrüke

=jobcenter|B|💼|Jobcenter|Resmî işler
>s
Vatandaşlık parası için başvurmak istiyorum.|Ich möchte Bürgergeld beantragen.|ih möhte bürgırgelt beantra:gın|Bürgergeld = Jobcenter'ın verdiği temel geçim yardımı.
Danışmanımla konuşmak istiyorum.|Ich möchte mit meinem Berater sprechen.|ih möhte mit maynım bera:tır şprehın
Danışmanım Bay Müller.|Mein Ansprechpartner ist Herr Müller.|mayn anşprehpartnır ist her mülır
Bir mektup aldım ama anlamadım.|Ich habe einen Brief bekommen und verstehe ihn nicht.|ih ha:be aynın bri:f bekomın unt ferşte:e i:n niht
Randevuya gelemiyorum, hastayım.|Ich kann zum Termin nicht kommen, ich bin krank.|ih kan tsum termi:n niht komın, ih bin krank
Almanca kursuna gitmek istiyorum.|Ich möchte einen Deutschkurs machen.|ih möhte aynın doyçkurs mahın
İş arıyorum.|Ich suche eine Arbeit.|ih zu:he ayne arbayt
Para hesabıma ne zaman yatar?|Wann kommt das Geld auf mein Konto?|van komt das gelt auf mayn konto
Belgeleri e-postayla gönderebilir miyim?|Kann ich die Unterlagen per E-Mail schicken?|kan ih di: untırla:gın per i:meyl şikın
>h
Lütfen kira sözleşmenizi getirin.|Bringen Sie bitte Ihren Mietvertrag mit.|bringın zi: bite i:rın mi:tfertra:k mit
Banka hesap dökümleriniz lazım.|Wir brauchen Ihre Kontoauszüge.|vi:r brauhın i:re kontoaustsü:ge
Bu bir iş teklifi.|Das ist ein Stellenangebot.|das ist ayn ştelınangebo:t
Bir sonraki randevunuz ayın beşinde.|Ihr nächster Termin ist am fünften.|i:r ne:hstır termi:n ist am fünftın

=banka|B|🏦|Bankada|Resmî işler
>s
Bir hesap açmak istiyorum.|Ich möchte ein Konto eröffnen.|ih möhte ayn konto eröfnın
Para yatırmak istiyorum.|Ich möchte Geld einzahlen.|ih möhte gelt ayntsa:lın
Para çekmek istiyorum.|Ich möchte Geld abheben.|ih möhte gelt aphe:bın
Havale yapmak istiyorum.|Ich möchte eine Überweisung machen.|ih möhte ayne ü:bırvayzung mahın
Kartım bankamatikte kaldı.|Der Automat hat meine Karte eingezogen.|de:r automa:t hat mayne karte ayngetso:gın
Kartımı kaybettim, lütfen kapatın.|Ich habe meine Karte verloren. Bitte sperren Sie sie.|ih ha:be mayne karte ferlo:rın. bite şperın zi: zi:|Kart kaybında 116 116 numaralı kart kapatma hattını da arayabilirsin.
Hesap ücreti ne kadar?|Wie hoch sind die Kontogebühren?|vi: ho:h zint di: kontogebü:rın
Türkiye'ye para göndermek istiyorum.|Ich möchte Geld in die Türkei schicken.|ih möhte gelt in di: türkay şikın
İnternet bankacılığı için yardıma ihtiyacım var.|Ich brauche Hilfe beim Online-Banking.|ih brauhe hilfe baym onlayn-benking
PIN'imi unuttum.|Ich habe meine PIN vergessen.|ih ha:be mayne pin fergesın
>h
Kimliğiniz yanınızda mı?|Haben Sie Ihren Ausweis dabei?|ha:bın zi: i:rın ausvays dabay
IBAN'ınız nedir?|Wie lautet Ihre IBAN?|vi: lautet i:re i:ban
Lütfen PIN'inizi girin.|Bitte geben Sie Ihre PIN ein.|bite ge:bın zi: i:re pin ayn
Kartınız postayla gelecek.|Ihre Karte kommt per Post.|i:re karte komt per post

=post|B|📮|Postanede|Resmî işler
>s
Bu paketi Türkiye'ye göndermek istiyorum.|Ich möchte dieses Paket in die Türkei schicken.|ih möhte di:zıs pake:t in di: türkay şikın
Bu mektup için pul istiyorum.|Ich brauche eine Briefmarke für diesen Brief.|ih brauhe ayne bri:fmarke für di:zın bri:f
Taahhütlü göndermek istiyorum.|Ich möchte das als Einschreiben schicken.|ih möhte das als aynşraybın şikın
Ne kadar sürer?|Wie lange dauert das?|vi: lange dauert das
Bir paket almaya geldim.|Ich möchte ein Paket abholen.|ih möhte ayn pake:t apho:lın
Bildirim kartım burada.|Hier ist meine Benachrichtigungskarte.|hi:r ist mayne benahrihtigungskarte
Paketim gelmedi.|Mein Paket ist nicht angekommen.|mayn pake:t ist niht angekomın
Takip numarası bu.|Das ist die Sendungsnummer.|das ist di: zendungsnumır
Kutu da satıyor musunuz?|Verkaufen Sie auch Kartons?|ferkaufın zi: auh kartons
>h
İçinde ne var?|Was ist drin?|vas ist drin
Paketi tartmamız lazım.|Wir müssen das Paket wiegen.|vi:r müsın das pake:t vi:gın
Lütfen gümrük beyannamesini doldurun.|Füllen Sie bitte die Zollerklärung aus.|fülın zi: bite di: tsolerkle:rung aus
Paket yarın Packstation'da olacak.|Das Paket liegt morgen in der Packstation.|das pake:t li:kt morgın in de:r pakştatsyo:n

=polis|B|👮|Poliste|Resmî işler
>s
Suç duyurusunda bulunmak istiyorum.|Ich möchte eine Anzeige erstatten.|ih möhte ayne antsayge erştatın
Cüzdanım çalındı.|Mein Portemonnaie wurde gestohlen.|mayn portmone: vurde geşto:lın
Telefonumu kaybettim.|Ich habe mein Handy verloren.|ih ha:be mayn hendi ferlo:rın
Biri arabama çarptı.|Jemand hat mein Auto angefahren.|ye:mant hat mayn auto angefa:rın
Evime hırsız girdi.|Bei mir wurde eingebrochen.|bay mi:r vurde ayngebrohın
Bir adam beni takip ediyor.|Ein Mann verfolgt mich.|ayn man ferfolkt mih
Tercüman istiyorum.|Ich möchte einen Dolmetscher.|ih möhte aynın dolmeçır
Bir avukatla konuşmak istiyorum.|Ich möchte mit einem Anwalt sprechen.|ih möhte mit aynım anvalt şprehın
Sigorta için bir belgeye ihtiyacım var.|Ich brauche eine Bestätigung für die Versicherung.|ih brauhe ayne beşte:tigung für di: ferziherung
>h
Ne zaman ve nerede oldu?|Wann und wo ist das passiert?|van unt vo: ist das pasi:rt
Faili tarif edebilir misiniz?|Können Sie den Täter beschreiben?|könın zi: de:n te:tır beşraybın
Kimliğiniz, lütfen.|Ihren Ausweis, bitte.|i:rın ausvays, bite
Ehliyetiniz ve ruhsatınız, lütfen.|Ihren Führerschein und die Fahrzeugpapiere, bitte.|i:rın fü:rırşayn unt di: fa:rtsoykpapi:re, bite

=finanzamt|B|🧾|Finanzamt (vergi)|Resmî işler
>s
Vergi beyannamesi vermek istiyorum.|Ich möchte eine Steuererklärung machen.|ih möhte ayne ştoyırerkle:rung mahın|Steuererklärung çoğu zaman ELSTER (internet) üzerinden verilir; para iadesi alabilirsiniz.
Vergi numaramı bilmiyorum.|Ich kenne meine Steuernummer nicht.|ih kene mayne ştoyırnumır niht
Vergi kimlik numarası nereden alınır?|Wo bekomme ich die Steuer-ID?|vo: bekome ih di: ştoyır-i:de:
Vergi sınıfımı değiştirmek istiyorum.|Ich möchte meine Steuerklasse wechseln.|ih möhte mayne ştoyırklase vekseln
Evlendim.|Ich habe geheiratet.|ih ha:be gehayra:tet
Bu mektubu anlamadım.|Ich verstehe diesen Brief nicht.|ih ferşte:e di:zın bri:f niht
Süre uzatımı istiyorum.|Ich bitte um Fristverlängerung.|ih bite um fristferlengırung
Ne zaman para iadesi alırım?|Wann bekomme ich die Erstattung?|van bekome ih di: erştatung
>h
Vergi kimlik numaranızı yazın.|Bitte geben Sie Ihre Steuer-ID an.|bite ge:bın zi: i:re ştoyır-i:de: an
Belgeleri 31 Temmuz'a kadar gönderin.|Reichen Sie die Unterlagen bis zum 31. Juli ein.|rayhın zi: di: untırla:gın bis tsum aynunddraysihstın yu:li ayn
Vergi borcunuz var.|Sie müssen Steuern nachzahlen.|zi: müsın ştoyırn na:htsa:lın
Vergi iadesi alacaksınız.|Sie bekommen eine Rückerstattung.|zi: bekomın ayne rükerştatung

=kindergeld|B|👨‍👩‍👧|Kindergeld · Familienkasse|Resmî işler
>s
Çocuk parası için başvurmak istiyorum.|Ich möchte Kindergeld beantragen.|ih möhte kindırgelt beantra:gın|Kindergeld: Familienkasse'ye başvurulur; çocuğun vergi kimlik numarası gerekir.
Kızım iki ay önce doğdu.|Meine Tochter ist vor zwei Monaten geboren.|mayne tohtır ist fo:r tsvay mo:natın gebo:rın
Doğum belgesi burada.|Hier ist die Geburtsurkunde.|hi:r ist di: gebu:rtsu:rkunde
Para henüz gelmedi.|Das Geld ist noch nicht gekommen.|das gelt ist noh niht gekomın
Banka hesabım değişti.|Meine Bankverbindung hat sich geändert.|mayne bankferbindung hat zih ge:endırt
Oğlum meslek eğitimine başladı.|Mein Sohn hat eine Ausbildung begonnen.|mayn zo:n hat ayne ausbildung begonın
Ebeveyn parası da alabilir miyim?|Kann ich auch Elterngeld bekommen?|kan ih auh eltırngelt bekomın
>h
Çocuğun vergi kimlik numarası lazım.|Wir brauchen die Steuer-ID des Kindes.|vi:r brauhın di: ştoyır-i:de: des kindes
Okul belgesini gönderin.|Schicken Sie uns die Schulbescheinigung.|şikın zi: uns di: şu:lbeşaynigung
Başvurunuz işleniyor.|Ihr Antrag wird bearbeitet.|i:r antra:k virt bearbaytet
Kindergeld numaranız nedir?|Wie ist Ihre Kindergeldnummer?|vi: ist i:re kindırgeltnumır

=standesamt|B|💍|Standesamt (nikâh, doğum)|Resmî işler
>s
Evlenmek istiyoruz.|Wir möchten heiraten.|vi:r möhtın hayra:tın
Nikâh için randevu almak istiyoruz.|Wir möchten einen Termin für die Trauung.|vi:r möhtın aynın termi:n fü:r di: trauung
Hangi belgeler gerekli?|Welche Unterlagen brauchen wir?|velhe untırla:gın brauhın vi:r
Bebeğimizin doğumunu bildirmek istiyoruz.|Wir möchten die Geburt unseres Babys anmelden.|vi:r möhtın di: gebu:rt unzırıs be:bis anmeldın
Doğum belgesi lazım.|Ich brauche eine Geburtsurkunde.|ih brauhe ayne gebu:rtsu:rkunde
Belgenin tercümesi gerekli mi?|Muss die Urkunde übersetzt werden?|mus di: u:rkunde ü:bırzetst ve:rdın|Yabancı belgeler genelde yeminli tercüman çevirisi ve bazen apostil ister.
Babam vefat etti, ölüm belgesi lazım.|Mein Vater ist gestorben. Ich brauche eine Sterbeurkunde.|mayn fa:tır ist geştorbın. ih brauhe ayne şterbıu:rkunde
>h
Doğum belgenizin aslını getirin.|Bringen Sie Ihre Geburtsurkunde im Original mit.|bringın zi: i:re gebu:rtsu:rkunde im origina:l mit
Bekârlık belgesi lazım.|Wir brauchen ein Ehefähigkeitszeugnis.|vi:r brauhın ayn e:efe:ihkaytstsoyknis
Şahitleriniz olacak mı?|Haben Sie Trauzeugen?|ha:bın zi: trautsoygın
Belgeler apostilli olmalı.|Die Dokumente brauchen eine Apostille.|di: dokumente brauhın ayne apostile

=anwalt|B|⚖️|Avukatta|Resmî işler
>s
Bir avukata ihtiyacım var.|Ich brauche einen Anwalt.|ih brauhe aynın anvalt
Danışmanlık ne kadar tutar?|Was kostet eine Beratung?|vas kostet ayne bera:tung
Ev sahibim beni çıkarmak istiyor.|Mein Vermieter will mir kündigen.|mayn fermi:tır vil mi:r kündigın
İşverenim beni işten çıkardı.|Mein Arbeitgeber hat mir gekündigt.|mayn arbaytge:bır hat mi:r gekündikt|İşten çıkarılmaya itiraz süresi genelde 3 haftadır; hemen danışın.
Bu mektuba itiraz etmek istiyorum.|Ich möchte gegen diesen Bescheid Widerspruch einlegen.|ih möhte ge:gın di:zın beşayt vi:dırşpruh aynle:gın
Hukuki yardım alabilir miyim?|Kann ich Beratungshilfe bekommen?|kan ih bera:tungshilfe bekomın|Beratungshilfe: geliri düşük olanlar için mahkemeden alınan düşük ücretli hukuki danışmanlık belgesi.
Hukuk sigortam var.|Ich habe eine Rechtsschutzversicherung.|ih ha:be ayne rehtsşutsferzihırung
>h
Tüm belgeleri getirin.|Bringen Sie alle Unterlagen mit.|bringın zi: ale untırla:gın mit
Süre iki hafta içinde doluyor.|Die Frist läuft in zwei Wochen ab.|di: frist loyft in tsvay vohın ap
Size bir vekâletname lazım.|Wir brauchen eine Vollmacht von Ihnen.|vi:r brauhın ayne folmaht fon i:nın
Mektubu ne zaman aldınız?|Wann haben Sie den Brief bekommen?|van ha:bın zi: de:n bri:f bekomın

=market|B|🛒|Markette|Alışveriş
>s
Sütü nerede bulabilirim?|Wo finde ich die Milch?|vo: finde ih di: milh
Taze ekmeğiniz var mı?|Haben Sie frisches Brot?|ha:bın zi: frişıs bro:t
Bir poşet alabilir miyim?|Kann ich eine Tüte haben?|kan ih ayne tü:te ha:bın
Bu indirimde mi?|Ist das im Angebot?|ist das im angebo:t
Kartla ödeyebilir miyim?|Kann ich mit Karte zahlen?|kan ih mit karte tsa:lın
Fişi alabilir miyim?|Ich hätte gern den Kassenbon.|ih hete gern de:n kasınbon
Bunun son kullanma tarihi geçmiş.|Das ist abgelaufen.|das ist apgelaufın
Helal et var mı?|Haben Sie Halal-Fleisch?|ha:bın zi: hala:l-flayş
Şişeleri nereye iade edebilirim?|Wo kann ich die Pfandflaschen zurückgeben?|vo: kan ih di: pfantflaşın tsurükge:bın|Pfand = depozito. Şişeler iade makinesine (Pfandautomat) verilir.
Bir kilo domates, lütfen.|Ein Kilo Tomaten, bitte.|ayn ki:lo toma:tın, bite
>h
Nakit mi, kartla mı?|Bar oder mit Karte?|ba:r o:dır mit karte
Puan kartınız var mı?|Haben Sie eine Payback-Karte?|ha:bın zi: ayne peybek-karte
Fiş ister misiniz?|Brauchen Sie den Bon?|brauhın zi: de:n bon
3 numaralı kasa açılıyor.|Kasse drei macht auf.|kase dray maht auf

=kasap|B|🥩|Kasapta|Alışveriş
>s
Yarım kilo kıyma istiyorum.|Ich hätte gern ein halbes Kilo Hackfleisch.|ih hete gern ayn halbıs ki:lo hakflayş
Bu dana mı, kuzu mu?|Ist das Rind oder Lamm?|ist das rint o:dır lam
Bu helal mi?|Ist das halal?|ist das hala:l
Domuz eti olmasın, lütfen.|Bitte kein Schweinefleisch.|bite kayn şvayneflayş
Dört tavuk göğsü, lütfen.|Vier Hähnchenbrustfilets, bitte.|fi:r he:nhınbrustfile:s, bite
Bunu küçük parçalar halinde kesebilir misiniz?|Können Sie das in kleine Stücke schneiden?|könın zi: das in klayne ştüke şnaydın
Kemiksiz olsun, lütfen.|Bitte ohne Knochen.|bite o:ne knohın
Kilosu ne kadar?|Was kostet das Kilo?|vas kostet das ki:lo
Biraz daha az, lütfen.|Etwas weniger, bitte.|etvas ve:nigır, bite
>h
Ne kadar olsun?|Wie viel darf es sein?|vi: fi:l darf es zayn
Biraz fazla olabilir mi?|Darf es etwas mehr sein?|darf es etvas me:r zayn
Başka bir şey ister misiniz?|Darf es noch etwas sein?|darf es noh etvas zayn

=giyim|B|👕|Giyim mağazasında|Alışveriş
>s
Bir mont arıyorum.|Ich suche eine Jacke.|ih zu:he ayne yake
Bunu deneyebilir miyim?|Kann ich das anprobieren?|kan ih das anprobi:rın
Deneme kabinleri nerede?|Wo sind die Umkleidekabinen?|vo: zint di: umklaydekabi:nın
Bu bana çok küçük.|Das ist mir zu klein.|das ist mi:r tsu: klayn
Bir beden büyüğü var mı?|Haben Sie das eine Nummer größer?|ha:bın zi: das ayne numır grö:sır
Bedenim M.|Ich trage Größe M.|ih tra:ge grö:se em
Başka renkte var mı?|Gibt es das in einer anderen Farbe?|gipt es das in aynır andırın farbe
Bunu alıyorum.|Ich nehme das.|ih ne:me das
Bunu değiştirmek istiyorum.|Ich möchte das umtauschen.|ih möhte das umtauşın|umtauschen = başka ürünle değiştirmek; zurückgeben = iade edip parayı geri almak.
>h
Yardımcı olabilir miyim?|Kann ich Ihnen helfen?|kan ih i:nın helfın
Hangi bedeni giyiyorsunuz?|Welche Größe haben Sie?|velhe grö:se ha:bın zi:
Fişle 14 gün içinde değiştirebilirsiniz.|Mit Kassenbon können Sie es 14 Tage lang umtauschen.|mit kasınbon könın zi: es firtse:n ta:ge lang umtauşın
Bu indirimde, yüzde otuz.|Das ist reduziert, dreißig Prozent.|das ist redutsi:rt, draysih protsent

=ayakkabi|B|👟|Ayakkabıcıda|Alışveriş
>s
Spor ayakkabı arıyorum.|Ich suche Sportschuhe.|ih zu:he şportşu:e
Ayakkabı numaram 42.|Ich habe Schuhgröße 42.|ih ha:be şu:grö:se tsvayuntfirtsih
Bunlar sıkıyor.|Die drücken.|di: drükın
Bir numara büyüğü var mı?|Haben Sie die eine Nummer größer?|ha:bın zi: di: ayne numır grö:sır
Kışlık botunuz var mı?|Haben Sie Winterstiefel?|ha:bın zi: vintırşti:fıl
Çocuk ayakkabıları nerede?|Wo sind die Kinderschuhe?|vo: zint di: kindırşu:e
Bunlar su geçirmez mi?|Sind die wasserdicht?|zint di: vasırdiht
Bunları tamir edebilir misiniz?|Können Sie die reparieren?|könın zi: di: repari:rın
>h
Kaç numara giyiyorsunuz?|Welche Größe tragen Sie?|velhe grö:se tra:gın zi:
Birkaç adım yürüyün.|Laufen Sie mal ein paar Schritte.|laufın zi: ma:l ayn pa:r şrite
Bu modelin sadece bu rengi kaldı.|Dieses Modell gibt es nur noch in dieser Farbe.|di:zıs model gipt es nu:r noh in di:zır farbe

=elektronik|B|📱|Elektronik mağazasında|Alışveriş
>s
Yeni bir telefon arıyorum.|Ich suche ein neues Handy.|ih zu:he ayn noyıs hendi
Bu çamaşır makinesi ne kadar elektrik harcıyor?|Wie viel Strom verbraucht diese Waschmaschine?|vi: fi:l ştro:m ferbrauht di:ze vaşmaşi:ne
Garantisi ne kadar?|Wie lange ist die Garantie?|vi: lange ist di: garanti:
Eve teslimat yapıyor musunuz?|Liefern Sie auch nach Hause?|li:fırn zi: auh na:h hauze
Kurulumu da yapıyor musunuz?|Bauen Sie das Gerät auch an?|bauın zi: das gere:t auh an
Bu bozuldu, hâlâ garantisi var.|Das ist kaputt, es hat noch Garantie.|das ist kaput, es hat noh garanti:
Bir şarj kablosu istiyorum.|Ich brauche ein Ladekabel.|ih brauhe ayn la:deka:bıl
Taksitle ödeyebilir miyim?|Kann ich in Raten zahlen?|kan ih in ra:tın tsa:lın
Daha ucuz bir model var mı?|Gibt es ein günstigeres Modell?|gipt es ayn günstigırıs model
>h
Faturanız yanınızda mı?|Haben Sie die Rechnung dabei?|ha:bın zi: di: rehnung dabay
Cihazı tamire göndermemiz gerekiyor.|Wir müssen das Gerät einschicken.|vi:r müsın das gere:t aynşikın
Tamir yaklaşık iki hafta sürer.|Die Reparatur dauert etwa zwei Wochen.|di: reparatu:r dauert etva tsvay vohın

=gozluk|B|👓|Gözlükçüde|Alışveriş
>s
Yeni bir gözlüğe ihtiyacım var.|Ich brauche eine neue Brille.|ih brauhe ayne noye brile
Göz testi yapabilir misiniz?|Können Sie einen Sehtest machen?|könın zi: aynın ze:test mahın
Uzağı iyi göremiyorum.|Ich sehe in der Ferne nicht gut.|ih ze:e in de:r ferne niht gu:t
Okurken zorlanıyorum.|Beim Lesen habe ich Probleme.|baym le:zın ha:be ih proble:me
Gözlüğüm kırıldı.|Meine Brille ist kaputt.|mayne brile ist kaput
Kontakt lens kullanıyorum.|Ich trage Kontaktlinsen.|ih tra:ge kontaktlinzın
Göz doktorumun reçetesi burada.|Hier ist mein Rezept vom Augenarzt.|hi:r ist mayn retsept fom augınartst
Ne zaman hazır olur?|Wann ist sie fertig?|van ist zi: fertih
>h
Bu çerçeveyi deneyin.|Probieren Sie diese Fassung.|probi:rın zi: di:ze fasung
Lütfen harfleri okuyun.|Lesen Sie bitte die Buchstaben vor.|le:zın zi: bite di: bu:hşta:bın fo:r
Gözlüğünüz bir hafta içinde hazır olur.|Ihre Brille ist in einer Woche fertig.|i:re brile ist in aynır vohe fertih

=online|B|📦|Online sipariş ve iade|Alışveriş
>s
Paketim gelmedi.|Mein Paket ist nicht angekommen.|mayn pake:t ist niht angekomın
Ürün bozuk geldi.|Der Artikel ist kaputt angekommen.|de:r artikıl ist kaput angekomın
Bunu iade etmek istiyorum.|Ich möchte das zurückschicken.|ih möhte das tsurükşikın|Online alışverişte genelde 14 gün içinde sebepsiz iade hakkınız vardır (Widerrufsrecht).
Paramı ne zaman geri alırım?|Wann bekomme ich mein Geld zurück?|van bekome ih mayn gelt tsurük
Yanlış beden geldi.|Ich habe die falsche Größe bekommen.|ih ha:be di: falşe grö:se bekomın
Paketim komşuda.|Mein Paket ist beim Nachbarn.|mayn pake:t ist baym nahbarn
Paketi nereden alabilirim?|Wo kann ich das Paket abholen?|vo: kan ih das pake:t apho:lın
Siparişimi iptal etmek istiyorum.|Ich möchte meine Bestellung stornieren.|ih möhte mayne beştelung ştorni:rın
>h
Sipariş numaranız nedir?|Wie ist Ihre Bestellnummer?|vi: ist i:re beştelnumır
İade etiketini yazdırın.|Drucken Sie das Rücksendeetikett aus.|drukın zi: das rükzendeetiket aus
Paket yarın teslim edilecek.|Das Paket wird morgen zugestellt.|das pake:t virt morgın tsu:geştelt
Para beş gün içinde iade edilecek.|Das Geld wird in fünf Tagen erstattet.|das gelt virt in fünf ta:gın erştatet

=mobilya|B|🛋️|Mobilya mağazasında|Alışveriş
>s
Bir kanepe arıyorum.|Ich suche ein Sofa.|ih zu:he ayn zo:fa
Bu dolabın başka rengi var mı?|Gibt es diesen Schrank auch in einer anderen Farbe?|gipt es di:zın şrank auh in aynır andırın farbe
Teslimat ne kadar tutar?|Was kostet die Lieferung?|vas kostet di: li:fırung
Kurulum da yapıyor musunuz?|Bauen Sie die Möbel auch auf?|bauın zi: di: mö:bıl auh auf
Ne zaman teslim edebilirsiniz?|Wann können Sie liefern?|van könın zi: li:fırn
Taksitle ödeyebilir miyim?|Kann ich in Raten zahlen?|kan ih in ra:tın tsa:lın
Bu yatağın ölçüsü ne?|Wie groß ist dieses Bett?|vi: gro:s ist di:zes bet
Eski mobilyalarımı alır mısınız?|Nehmen Sie meine alten Möbel mit?|ne:mın zi: mayne altın mö:bıl mit
>h
Bu ürün stokta yok.|Dieser Artikel ist nicht auf Lager.|di:zır artikıl ist niht auf la:gır
Teslimat süresi altı hafta.|Die Lieferzeit beträgt sechs Wochen.|di: li:fırtsayt betre:kt zeks vohın
Hangi kattasınız? Asansör var mı?|In welchem Stock wohnen Sie? Gibt es einen Aufzug?|in velhım ştok vo:nın zi:? gipt es aynın auftsu:k
Ürünü depodan kendiniz alabilirsiniz.|Sie können den Artikel im Lager selbst abholen.|zi: könın de:n artikıl im la:gır zelpst apho:lın

=tren|B|🚆|Trende ve otobüste|Yol ve seyahat
>s
Münih'e bir bilet, lütfen.|Eine Fahrkarte nach München, bitte.|ayne fa:rkarte na:h münhın, bite
Gidiş-dönüş, lütfen.|Hin und zurück, bitte.|hin unt tsurük, bite
Tren hangi perondan kalkıyor?|Von welchem Gleis fährt der Zug?|fon velhım glays fe:rt de:r tsu:k
Aktarma yapmam gerekiyor mu?|Muss ich umsteigen?|mus ih umştaygın
Tren gecikmeli mi?|Hat der Zug Verspätung?|hat de:r tsu:k ferşpe:tung
Bu yer boş mu?|Ist dieser Platz frei?|ist di:zır plats fray
Bu otobüs merkeze gidiyor mu?|Fährt dieser Bus ins Zentrum?|fe:rt di:zır bus ins tsentrum
Nerede inmem gerekiyor?|Wo muss ich aussteigen?|vo: mus ih ausştaygın
Deutschlandticket'ım var.|Ich habe ein Deutschlandticket.|ih ha:be ayn doyçlantikıt
Bir sonraki durak hangisi?|Was ist die nächste Haltestelle?|vas ist di: ne:hste haltıştele
>h
Biletler, lütfen!|Die Fahrkarten, bitte!|di: fa:rkartın, bite
Tren on dakika gecikmeli.|Der Zug hat zehn Minuten Verspätung.|de:r tsu:k hat tse:n minu:tın ferşpe:tung
Peron değişikliği: Tren bugün 5. perondan kalkıyor.|Gleisänderung: Der Zug fährt heute von Gleis fünf.|glaysendırung: de:r tsu:k fe:rt hoyte fon glays fünf
Bu trenin son durağı Köln.|Dieser Zug endet in Köln.|di:zır tsu:k endet in köln

=ucak|B|✈️|Havalimanında ve uçakta|Yol ve seyahat
>s
Check-in nerede?|Wo ist der Check-in?|vo: ist de:r çekin
Bir valiz vermek istiyorum.|Ich möchte einen Koffer aufgeben.|ih möhte aynın kofır aufge:bın
Cam kenarı, lütfen.|Einen Fensterplatz, bitte.|aynın fenstırplats, bite
Uçak kaçta kalkıyor?|Wann geht der Flug?|van ge:t de:r flu:k
Hangi kapı?|Welches Gate?|velhıs geyt
Valizim gelmedi.|Mein Koffer ist nicht angekommen.|mayn kofır ist niht angekomın
Aktarma uçağımı kaçırdım.|Ich habe meinen Anschlussflug verpasst.|ih ha:be maynın anşlusflu:k ferpast
Bir battaniye alabilir miyim?|Kann ich eine Decke haben?|kan ih ayne deke ha:bın
Kendimi iyi hissetmiyorum.|Mir geht es nicht gut.|mi:r ge:t es niht gu:t
>h
Pasaportunuz ve biniş kartınız, lütfen.|Ihren Pass und die Bordkarte, bitte.|i:rın pas unt di: bortkarte, bite
Lütfen sıvıları çıkarın.|Bitte nehmen Sie die Flüssigkeiten heraus.|bite ne:mın zi: di: flüsihkaytın heraus
Lütfen kemerlerinizi bağlayın.|Bitte schnallen Sie sich an.|bite şnalın zi: zih an
Valiziniz çok ağır.|Ihr Koffer ist zu schwer.|i:r kofır ist tsu: şve:r

=otel|B|🏨|Otelde|Yol ve seyahat
>s
Yılmaz adına bir rezervasyonum var.|Ich habe eine Reservierung auf den Namen Yılmaz.|ih ha:be ayne rezervi:rung auf de:n na:mın yılmaz
Boş odanız var mı?|Haben Sie ein Zimmer frei?|ha:bın zi: ayn tsimır fray
İki kişilik oda, iki gece.|Ein Doppelzimmer für zwei Nächte.|ayn dopıltsimır für tsvay nehte
Kahvaltı dahil mi?|Ist das Frühstück inklusive?|ist das frü:ştük inklu:zi:ve
Kahvaltı kaçta?|Wann gibt es Frühstück?|van gipt es frü:ştük
Wi-Fi şifresi ne?|Wie ist das WLAN-Passwort?|vi: ist das ve:la:n-pasvort
Klima çalışmıyor.|Die Klimaanlage funktioniert nicht.|di: kli:maanla:ge funktsyoni:rt niht
Oda çok gürültülü.|Das Zimmer ist zu laut.|das tsimır ist tsu: laut
Saat kaça kadar çıkış yapmalıyım?|Bis wann muss ich auschecken?|bis van mus ih ausçekın
Valizimi burada bırakabilir miyim?|Kann ich meinen Koffer hier lassen?|kan ih maynın kofır hi:r lasın
>h
Lütfen bu formu doldurun.|Füllen Sie bitte dieses Formular aus.|fülın zi: bite di:zıs formula:r aus
Odanız 204, ikinci katta.|Ihr Zimmer ist die 204 im zweiten Stock.|i:r tsimır ist di: tsvayhundırtfi:r im tsvaytın ştok
Kahvaltı yedi ile on arası.|Frühstück gibt es von sieben bis zehn Uhr.|frü:ştük gipt es fon zi:bın bis tse:n u:r

=araba|B|🚗|Araba kiralamada|Yol ve seyahat
>s
Bir araba kiralamak istiyorum.|Ich möchte ein Auto mieten.|ih möhte ayn auto mi:tın
Üç günlüğüne.|Für drei Tage.|für dray ta:ge
Küçük bir araba yeterli.|Ein kleines Auto reicht.|ayn klaynıs auto rayht
Günlüğü ne kadar?|Was kostet das pro Tag?|vas kostet das pro: ta:k
Sigorta dahil mi?|Ist die Versicherung inklusive?|ist di: ferziherung inklu:zi:ve
Otomatik vitesli araba var mı?|Haben Sie ein Auto mit Automatik?|ha:bın zi: ayn auto mit automa:tik
Arabayı başka bir şehirde bırakabilir miyim?|Kann ich das Auto in einer anderen Stadt abgeben?|kan ih das auto in aynır andırın ştat apge:bın
Depo dolu mu teslim edilmeli?|Muss ich vollgetankt zurückgeben?|mus ih folgetankt tsurükge:bın
Burada zaten bir çizik var.|Hier ist schon ein Kratzer.|hi:r ist şo:n ayn kratsır
>h
Ehliyetinizi görebilir miyim?|Darf ich Ihren Führerschein sehen?|darf ih i:rın fü:rırşayn ze:ın
Kredi kartıyla depozito gerekiyor.|Wir brauchen eine Kaution per Kreditkarte.|vi:r brauhın ayne kautsyo:n per kredi:tkarte
Arabayı depo dolu getirin.|Bringen Sie das Auto vollgetankt zurück.|bringın zi: das auto folgetankt tsurük

=tamir|B|🔧|Oto tamircisinde|Yol ve seyahat
>s
Arabam çalışmıyor.|Mein Auto springt nicht an.|mayn auto şprinkt niht an
Frenler ses yapıyor.|Die Bremsen quietschen.|di: bremzın kvi:çın
Lastiğim patladı.|Ich habe einen Platten.|ih ha:be aynın platın
Yağ değiştirtmek istiyorum.|Ich möchte einen Ölwechsel machen lassen.|ih möhte aynın ö:lveksıl mahın lasın
Arabanın muayeneye girmesi gerekiyor.|Das Auto muss zum TÜV.|das auto mus tsum tüf|TÜV = araç muayenesi, iki yılda bir yapılır.
Kış lastiklerini takar mısınız?|Können Sie die Winterreifen montieren?|könın zi: di: vintırrayfın monti:rın
Tamir ne kadar tutar?|Was kostet die Reparatur?|vas kostet di: reparatu:r
Araba ne zaman hazır olur?|Wann ist das Auto fertig?|van ist das auto fertih
Önce fiyat teklifi alabilir miyim?|Kann ich vorher einen Kostenvoranschlag bekommen?|kan ih fo:rhe:r aynın kostınfo:ranşla:k bekomın
>h
Sorun ne?|Was ist das Problem?|vas ist das proble:m
Yedek parçayı sipariş etmemiz lazım.|Wir müssen das Ersatzteil bestellen.|vi:r müsın das erzatstayl beştelın
Arabanızı yarın öğlen alabilirsiniz.|Sie können Ihr Auto morgen Mittag abholen.|zi: könın i:r auto morgın mita:k apho:lın

=kaza|B|💥|Kazada|Yol ve seyahat
>s
Kaza yaptım.|Ich hatte einen Unfall.|ih hate aynın unfal
Yaralanan var mı?|Ist jemand verletzt?|ist ye:mant ferletst
Polisi çağırmalıyız.|Wir sollten die Polizei rufen.|vi:r zoltın di: politsay ru:fın
Sigorta bilgilerinizi alabilir miyim?|Kann ich Ihre Versicherungsdaten haben?|kan ih i:re ferziherungsda:tın ha:bın
İşte benim sigorta bilgilerim.|Hier sind meine Versicherungsdaten.|hi:r zint mayne ferziherungsda:tın
Kırmızı ışıkta geçti.|Er ist bei Rot gefahren.|e:r ist bay ro:t gefa:rın
Bana arkadan çarptı.|Er ist mir hinten aufgefahren.|e:r ist mi:r hintın aufgefa:rın
Fotoğraf çekiyorum.|Ich mache Fotos.|ih mahe fo:tos
Kaza tutanağını birlikte dolduralım.|Lassen Sie uns den Unfallbericht ausfüllen.|lasın zi: uns de:n unfalberiht ausfülın
>h
Ne olduğunu anlatın.|Erzählen Sie, was passiert ist.|ertse:lın zi:, vas pasi:rt ist
Yaralandınız mı?|Sind Sie verletzt?|zint zi: ferletst
Tanık var mı?|Gibt es Zeugen?|gipt es tsoygın

=ehliyet|B|🪪|Sürücü kursu ve ehliyet|Yol ve seyahat
>s
Ehliyet almak istiyorum.|Ich möchte den Führerschein machen.|ih möhte de:n fü:rırşayn mahın
Bir ders ne kadar?|Was kostet eine Fahrstunde?|vas kostet ayne fa:rştunde
Teorik dersler ne zaman?|Wann ist der Theorieunterricht?|van ist de:r te:ori:untırriht
Teori sınavını Türkçe verebilir miyim?|Kann ich die Theorieprüfung auf Türkisch machen?|kan ih di: te:ori:prü:fung auf türkiş mahın|Teori sınavı Türkçe dahil birçok dilde yapılabilir.
Türk ehliyetimi çevirtmek istiyorum.|Ich möchte meinen türkischen Führerschein umschreiben lassen.|ih möhte maynın türkişın fü:rırşayn umşraybın lasın|Yabancı ehliyet Almanya'ya yerleştikten sonra genelde 6 ay geçerlidir; sonra çevrilmesi gerekir.
İlk yardım kursuna nereden kaydolurum?|Wo mache ich den Erste-Hilfe-Kurs?|vo: mahe ih de:n e:rste-hilfe-kurs
Göz testi lazım mı?|Brauche ich einen Sehtest?|brauhe ih aynın ze:test
>h
Biyometrik fotoğraf getirin.|Bringen Sie ein biometrisches Foto mit.|bringın zi: ayn biome:trişes fo:to mit
Aynaya bak, sonra sinyal ver.|Erst in den Spiegel schauen, dann blinken.|e:rst in de:n şpi:gıl şauın, dan blinkın
Sağa dönün.|Biegen Sie rechts ab.|bi:gın zi: rehts ap
Sınavı geçtiniz, tebrikler!|Sie haben bestanden, herzlichen Glückwunsch!|zi: ha:bın beştandın, hertslihın glükvunş

=taksi|B|🚕|Taksi|Yol ve seyahat
>s
Bir taksi çağırabilir misiniz?|Können Sie mir ein Taxi rufen?|könın zi: mi:r ayn taksi ru:fın
Tren istasyonuna lütfen.|Zum Bahnhof, bitte.|tsum ba:nho:f, bite
Bu adrese gitmek istiyorum.|Ich möchte zu dieser Adresse.|ih möhte tsu: di:zır adrese
Havalimanına kadar ne kadar tutar?|Was kostet es bis zum Flughafen?|vas kostet es bis tsum flu:kha:fın
Kartla ödeyebilir miyim?|Kann ich mit Karte zahlen?|kan ih mit karte tsa:lın
Burada durun, lütfen.|Halten Sie bitte hier.|haltın zi: bite hi:r
Biraz acelem var.|Ich habe es etwas eilig.|ih ha:be es etvas aylih
Fiş alabilir miyim?|Kann ich eine Quittung bekommen?|kan ih ayne kvitung bekomın
>h
Nereye gidiyoruz?|Wohin soll es gehen?|vohin zol es ge:ın
Trafik var, biraz sürebilir.|Es ist Stau, es kann etwas dauern.|es ist ştau, es kan etvas dauırn
Toplam yirmi beş euro.|Das macht fünfundzwanzig Euro.|das maht fünfunttsvantsih oyro
Bagajınızı arkaya koyayım.|Ich lege Ihr Gepäck in den Kofferraum.|ih le:ge i:r gepek in de:n kofırraum

=ev|B|🏠|Ev ve kira|Günlük yaşam
>s
Bir daire arıyorum.|Ich suche eine Wohnung.|ih zu:he ayne vo:nung
Daire hâlâ boş mu?|Ist die Wohnung noch frei?|ist di: vo:nung noh fray
Daireyi görebilir miyim?|Kann ich die Wohnung besichtigen?|kan ih di: vo:nung bezihtigın
Kira ne kadar?|Wie hoch ist die Miete?|vi: ho:h ist di: mi:te
Yan giderler dahil mi?|Sind die Nebenkosten inklusive?|zint di: ne:bınkostın inklu:zi:ve|Kaltmiete = çıplak kira; Warmmiete = yan giderler ve ısınma dahil kira.
Depozito ne kadar?|Wie hoch ist die Kaution?|vi: ho:h ist di: kautsyo:n
Kalorifer bozuk.|Die Heizung ist kaputt.|di: haytsung ist kaput
Banyoda küf var.|Im Bad ist Schimmel.|im ba:t ist şimıl
Musluk damlıyor.|Der Wasserhahn tropft.|de:r vasırha:n tropft
Kira sözleşmesini feshetmek istiyorum.|Ich möchte den Mietvertrag kündigen.|ih möhte de:n mi:tfertra:k kündigın
Komşu her gece çok gürültü yapıyor.|Der Nachbar ist jede Nacht sehr laut.|de:r nahba:r ist ye:de naht ze:r laut
>h
Kaç kişi taşınacak?|Wie viele Personen ziehen ein?|vi: fi:le perzo:nın tsi:ın ayn
Maaş belgeleriniz lazım.|Wir brauchen Ihre Gehaltsnachweise.|vi:r brauhın i:re gehaltsna:hvayze
Saat 22'den sonra sessizlik saati.|Ab 22 Uhr ist Nachtruhe.|ap tsvayunttsvantsih u:r ist nahtru:e
Tamirci yarın geliyor.|Der Handwerker kommt morgen.|de:r hantverkır komt morgın

=okul|B|🏫|Okul ve anaokulu|Günlük yaşam
>s
Oğlumu okula kaydettirmek istiyorum.|Ich möchte meinen Sohn in der Schule anmelden.|ih möhte maynın zo:n in de:r şu:le anmeldın
Kızım için kreşte yer var mı?|Gibt es einen Kita-Platz für meine Tochter?|gipt es aynın kita-plats für mayne tohtır
Kızım bugün hasta, gelemeyecek.|Meine Tochter ist heute krank und kann nicht kommen.|mayne tohtır ist hoyte krank unt kan niht komın
Öğretmenle konuşmak istiyorum.|Ich möchte mit der Lehrerin sprechen.|ih möhte mit de:r le:rırin şprehın
Oğlum derslerde nasıl?|Wie ist mein Sohn im Unterricht?|vi: ist mayn zo:n im untırriht
Veli toplantısı ne zaman?|Wann ist der Elternabend?|van ist de:r eltırna:bınt
Çocuğumu bugün erken almam gerekiyor.|Ich muss mein Kind heute früher abholen.|ih mus mayn kint hoyte frü:ır apho:lın
Gezi ne kadar tutar?|Was kostet der Ausflug?|vas kostet de:r ausflu:k
Ödevlerinde ona yardım edemiyorum.|Ich kann ihm bei den Hausaufgaben nicht helfen.|ih kan i:m bay de:n hausaufga:bın niht helfın
>h
Çocuğunuz çok iyi ilerliyor.|Ihr Kind macht gute Fortschritte.|i:r kint maht gu:te fortşrite
Lütfen bu kâğıdı imzalayıp geri getirin.|Bitte unterschreiben Sie den Zettel und geben Sie ihn zurück.|bite untırşraybın zi: de:n tsetıl unt ge:bın zi: i:n tsurük
Yarın geziye gidiyoruz.|Morgen machen wir einen Ausflug.|morgın mahın vi:r aynın ausflu:k
Çocuğunuz bugün okula gelmedi.|Ihr Kind war heute nicht in der Schule.|i:r kint va:r hoyte niht in de:r şu:le

=isarama|B|📄|İş arama|Günlük yaşam
>s
İlanınızı okudum.|Ich habe Ihre Anzeige gelesen.|ih ha:be i:re antsayge gele:zın
Bu iş hâlâ boş mu?|Ist die Stelle noch frei?|ist di: ştele noh fray
Başvurmak istiyorum.|Ich möchte mich bewerben.|ih möhte mih beverbın
Size özgeçmişimi göndereyim mi?|Soll ich Ihnen meinen Lebenslauf schicken?|zol ih i:nın maynın le:bınslauf şikın
Beş yıl aşçı olarak çalıştım.|Ich habe fünf Jahre als Koch gearbeitet.|ih ha:be fünf ya:re als koh gearbaytet
Hemen başlayabilirim.|Ich kann sofort anfangen.|ih kan zofort anfangın
Tam zamanlı mı, yarı zamanlı mı?|Ist das Vollzeit oder Teilzeit?|ist das foltsayt o:dır tayltsayt
Saatlik ücret ne kadar?|Wie hoch ist der Stundenlohn?|vi: ho:h ist de:r ştundınlo:n
Ehliyetim var.|Ich habe einen Führerschein.|ih ha:be aynın fü:rırşayn
Ekip içinde çalışmayı severim.|Ich arbeite gern im Team.|ih arbayte gern im ti:m
>h
Biraz kendinizden bahsedin.|Erzählen Sie etwas über sich.|ertse:lın zi: etvas ü:bır zih
Neden bu işi istiyorsunuz?|Warum möchten Sie diese Stelle?|varum möhtın zi: di:ze ştele
Ne zaman başlayabilirsiniz?|Wann können Sie anfangen?|van könın zi: anfangın
Size haber vereceğiz.|Wir melden uns bei Ihnen.|vi:r meldın uns bay i:nın

=isyeri|B|🏭|İş yerinde|Günlük yaşam
>s
Bugün hastayım, işe gelemiyorum.|Ich bin heute krank und kann nicht zur Arbeit kommen.|ih bin hoyte krank unt kan niht tsur arbayt komın
Trafikteyim, biraz geç geleceğim.|Ich stehe im Stau und komme etwas später.|ih şte:e im ştau unt kome etvas şpe:tır
İzin almak istiyorum.|Ich möchte Urlaub nehmen.|ih möhte u:rlaup ne:mın
Bunun nasıl yapıldığını gösterir misiniz?|Können Sie mir zeigen, wie das geht?|könın zi: mi:r tsaygın, vi: das ge:t
Bitirdim. Şimdi ne yapayım?|Ich bin fertig. Was soll ich jetzt machen?|ih bin fertih. vas zol ih yetst mahın
Vardiyamı değiştirebilir miyim?|Kann ich meine Schicht tauschen?|kan ih mayne şiht tauşın
Maaş bordromu anlamıyorum.|Ich verstehe meine Lohnabrechnung nicht.|ih ferşte:e mayne lo:napre:hnung niht
Fazla mesai yaptım.|Ich habe Überstunden gemacht.|ih ha:be ü:bırştundın gemaht
Mola ne zaman?|Wann ist Pause?|van ist pauze
Makine bozuldu.|Die Maschine ist kaputt.|di: maşi:ne ist kaput
>h
Yarın sabah vardiyasındasın.|Morgen hast du Frühschicht.|morgın hast du: frü:şiht
Lütfen hastalık raporunu getir.|Bring bitte die Krankmeldung mit.|bring bite di: krankmeldung mit
Bunun bugün bitmesi lazım.|Das muss heute noch fertig werden.|das mus hoyte noh fertih ve:rdın
Lütfen koruyucu gözlüğünü tak.|Setz bitte die Schutzbrille auf.|zets bite di: şutsbrile auf

=restoran|B|🍽️|Restoranda|Günlük yaşam
>s
İki kişilik bir masa, lütfen.|Einen Tisch für zwei Personen, bitte.|aynın tiş für tsvay perzo:nın, bite
Saat sekize masa ayırtmak istiyorum.|Ich möchte für acht Uhr einen Tisch reservieren.|ih möhte für aht u:r aynın tiş rezervi:rın
Menüyü alabilir miyim?|Kann ich die Speisekarte haben?|kan ih di: şpayzekarte ha:bın
Ne tavsiye edersiniz?|Was können Sie empfehlen?|vas könın zi: empfe:lın
İçinde domuz eti var mı?|Ist da Schweinefleisch drin?|ist da: şvayneflayş drin
Vejetaryen yemekleriniz var mı?|Haben Sie vegetarische Gerichte?|ha:bın zi: vegeta:rişe gerihte
Ben şnitzel alıyorum.|Ich nehme das Schnitzel.|ih ne:me das şnitsıl
Hesap, lütfen.|Die Rechnung, bitte.|di: rehnung, bite
Ayrı ayrı ödüyoruz.|Wir zahlen getrennt.|vi:r tsa:lın getrent|Almanya'da hesabı ayrı ayrı ödemek (getrennt) çok yaygındır.
Üstü kalsın.|Stimmt so.|ştimt zo:|Bahşiş genelde hesabın yaklaşık yüzde onudur.
>h
Ne içmek istersiniz?|Was möchten Sie trinken?|vas möhtın zi: trinkın
Seçtiniz mi?|Haben Sie schon gewählt?|ha:bın zi: şo:n geve:lt
Beğendiniz mi?|Hat es Ihnen geschmeckt?|hat es i:nın geşmekt
Birlikte mi, ayrı mı?|Zusammen oder getrennt?|tsuzamın o:dır getrent

=kuafor|B|💇|Kuaförde|Günlük yaşam
>s
Saçımı kestirmek istiyorum.|Ich möchte mir die Haare schneiden lassen.|ih möhte mi:r di: ha:re şnaydın lasın
Randevusuz gelebilir miyim?|Kann ich ohne Termin kommen?|kan ih o:ne termi:n komın
Sadece uçlarından, lütfen.|Nur die Spitzen, bitte.|nu:r di: şpitsın, bite
Kısa olsun, lütfen.|Bitte kurz.|bite kurts
Yanlar kısa, üstü daha uzun.|Die Seiten kurz und oben länger.|di: zaytın kurts unt o:bın lengır
Sakalımı da keser misiniz?|Können Sie auch den Bart schneiden?|könın zi: auh de:n ba:rt şnaydın
Saçımı boyatmak istiyorum.|Ich möchte meine Haare färben lassen.|ih möhte mayne ha:re ferbın lasın
Çok güzel oldu, teşekkürler.|Das ist sehr schön geworden, danke.|das ist ze:r şö:n gevordın, danke
>h
Nasıl olsun?|Wie hätten Sie es gern?|vi: hetın zi: es gern
Saçınızı yıkayayım mı?|Soll ich die Haare waschen?|zol ih di: ha:re vaşın
Böyle iyi mi?|Ist das so in Ordnung?|ist das zo: in ordnung

=sinema|B|🎬|Sinema ve eğlence|Günlük yaşam
>s
Bu akşam ne oynuyor?|Was läuft heute Abend?|vas loyft hoyte a:bınt
Saat sekiz seansına iki bilet, lütfen.|Zwei Karten für die Vorstellung um acht, bitte.|tsvay kartın für di: fo:rştelung um aht, bite
Film ne kadar sürüyor?|Wie lange dauert der Film?|vi: lange dauert de:r film
Film Almanca mı, orijinal dilinde mi?|Ist der Film auf Deutsch oder im Original?|ist de:r film auf doyç o:dır im origina:l
Öğrenci indirimi var mı?|Gibt es eine Ermäßigung für Studenten?|gipt es ayne erme:sigung für ştudentın
Ortada oturmak istiyoruz.|Wir möchten in der Mitte sitzen.|vi:r möhtın in de:r mite zitsın
Konser için hâlâ bilet var mı?|Gibt es noch Karten für das Konzert?|gipt es noh kartın für das kontsert
Müze kaçta açılıyor?|Wann öffnet das Museum?|van öfnet das muze:um
>h
Film başlıyor, lütfen telefonlarınızı kapatın.|Der Film beginnt, bitte schalten Sie Ihre Handys aus.|de:r film begint, bite şaltın zi: i:re hendis aus
Maalesef biletler tükendi.|Leider ist die Vorstellung ausverkauft.|laydır ist di: fo:rştelung ausferkauft
Patlamış mısır ister misiniz?|Möchten Sie Popcorn?|möhtın zi: popkorn

=spor|B|⚽|Spor kulübünde|Günlük yaşam
>s
Kulübe üye olmak istiyorum.|Ich möchte Mitglied im Verein werden.|ih möhte mitgli:t im ferayn ve:rdın
Aylık üyelik ücreti ne kadar?|Was kostet der Mitgliedsbeitrag im Monat?|vas kostet de:r mitgli:tsbaytra:k im mo:nat
Deneme antrenmanına gelebilir miyim?|Kann ich zu einem Probetraining kommen?|kan ih tsu: aynım pro:betreyning komın
Antrenman ne zaman?|Wann ist das Training?|van ist das treyning
Oğlum futbol oynamak istiyor.|Mein Sohn möchte Fußball spielen.|mayn zo:n möhte fu:sbal şpi:lın
Sadece kadınlara özel yüzme saatleri var mı?|Gibt es Schwimmzeiten nur für Frauen?|gipt es şvimtsaytın nu:r für frauın
Soyunma odası nerede?|Wo ist die Umkleide?|vo: ist di: umklayde
Dizim ağrıyor, bugün koşamam.|Mein Knie tut weh, ich kann heute nicht laufen.|mayn kni: tu:t ve:, ih kan hoyte niht laufın
>h
Spor ayakkabılarını unutma.|Vergiss deine Sportschuhe nicht.|fergis dayne şportşu:e niht
Antrenman salı ve perşembe günleri.|Das Training ist dienstags und donnerstags.|das treyning ist di:nsta:ks unt donırsta:ks
Isınmayla başlıyoruz.|Wir fangen mit dem Aufwärmen an.|vi:r fangın mit de:m aufvermın an

=umzug|B|🚚|Taşınma|Günlük yaşam
>s
Gelecek ay taşınıyoruz.|Wir ziehen nächsten Monat um.|vi:r tsi:ın ne:hstın mo:nat um
Bir nakliye firması arıyorum.|Ich suche eine Umzugsfirma.|ih zu:he ayne umtsu:ksfirma
Bir kamyonet kiralamak istiyorum.|Ich möchte einen Transporter mieten.|ih möhte aynın transportır mi:tın
Taşınmada bana yardım edebilir misin?|Kannst du mir beim Umzug helfen?|kanst du: mi:r baym umtsu:k helfın
Yeni adresimi kaydettirmem lazım.|Ich muss meine neue Adresse anmelden.|ih mus mayne noye adrese anmeldın|Taşındıktan sonra 2 hafta içinde Bürgeramt'ta adres kaydı yapılmalı.
Ev sahibinden taşınma belgesi lazım.|Ich brauche eine Wohnungsgeberbestätigung.|ih brauhe ayne vo:nungsge:bırbeşte:tigung
Postalarımı yeni adrese yönlendirmek istiyorum.|Ich möchte einen Nachsendeauftrag.|ih möhte aynın na:hzendeauftra:k
Kutular nerede?|Wo sind die Kartons?|vo: zint di: kartons
>h
Kaçıncı kattasınız?|In welchem Stock wohnen Sie?|in velhım ştok vo:nın zi:
Daire teslimi cuma günü.|Die Wohnungsübergabe ist am Freitag.|di: vo:nungsü:bırga:be ist am fraytak
Duvarları boyamanız gerekiyor.|Sie müssen die Wände streichen.|zi: müsın di: vende ştrayhın
Anahtarları geri verin, lütfen.|Geben Sie bitte die Schlüssel zurück.|ge:bın zi: bite di: şlüsıl tsurük

=telefon|B|📶|Telefon ve internet sözleşmesi|Günlük yaşam
>s
Bir cep telefonu sözleşmesi istiyorum.|Ich möchte einen Handyvertrag.|ih möhte aynın hendifertra:k
Ön ödemeli kart istiyorum.|Ich möchte eine Prepaid-Karte.|ih möhte ayne pri:peyt-karte
Evim için internet lazım.|Ich brauche Internet für meine Wohnung.|ih brauhe intırnet fü:r mayne vo:nung
Aylık ne kadar?|Was kostet das im Monat?|vas kostet das im mo:nat
Sözleşme süresi ne kadar?|Wie lange ist die Vertragslaufzeit?|vi: lange ist di: fertra:kslauftsayt|Sözleşme genelde 24 aylık olur; feshi zamanında yazılı bildirin.
İnternetim çalışmıyor.|Mein Internet funktioniert nicht.|mayn intırnet funktsyoni:rt niht
Sözleşmemi feshetmek istiyorum.|Ich möchte meinen Vertrag kündigen.|ih möhte maynın fertra:k kündigın
Türkiye'yi aramak ne kadar?|Was kostet ein Anruf in die Türkei?|vas kostet ayn anru:f in di: türkay
>h
Kimliğinizi görebilir miyim?|Kann ich Ihren Ausweis sehen?|kan ih i:rın ausvays ze:ın
Teknisyen salı günü gelecek.|Der Techniker kommt am Dienstag.|de:r tehnikır komt am di:nsta:k
Router'ı yeniden başlatın.|Starten Sie den Router neu.|ştartın zi: de:n ru:tır noy
Sözleşme otomatik olarak uzar.|Der Vertrag verlängert sich automatisch.|de:r fertra:k ferlengırt zih automa:tiş

=komsu|B|🏘️|Komşularla|Günlük yaşam
>s
Merhaba, yeni komşunuzum.|Hallo, ich bin Ihr neuer Nachbar.|halo, ih bin i:r noyır nahba:r
Paketimi alabilir misiniz?|Können Sie mein Paket annehmen?|könın zi: mayn pake:t anne:mın
Cumartesi doğum günü partisi veriyoruz, biraz gürültü olabilir.|Wir feiern am Samstag einen Geburtstag, es kann etwas laut werden.|vi:r fayırn am zamsta:k aynın gebu:rtsta:k, es kan etvas laut ve:rdın
Müziği biraz kısabilir misiniz?|Können Sie die Musik etwas leiser machen?|könın zi: di: muzi:k etvas layzır mahın
Tatildeyken çiçeklerimi sular mısınız?|Können Sie im Urlaub meine Blumen gießen?|könın zi: im u:rlaup mayne blu:mın gi:sın
Biraz tuz ödünç alabilir miyim?|Kann ich etwas Salz ausleihen?|kan ih etvas zalts auslayın
Arabanız benim yerime park etmiş.|Ihr Auto steht auf meinem Parkplatz.|i:r auto şte:t auf maynım parkplats
Merdiven temizliği bu hafta kimde?|Wer hat diese Woche Treppendienst?|ve:r hat di:ze vohe trepındi:nst|Kehrwoche / Treppendienst: bazı binalarda merdiven temizliği sırayla yapılır.
>h
Sizin için bir paket aldım.|Ich habe ein Paket für Sie angenommen.|ih ha:be ayn pake:t fü:r zi: angenomın
Saat 22'den sonra lütfen sessiz olun.|Bitte seien Sie nach 22 Uhr leise.|bite zayın zi: na:h tsvayunttsvantsih u:r layze
Bizi kahveye bekleriz.|Kommen Sie doch mal auf einen Kaffee vorbei.|komın zi: doh ma:l auf aynın kafe: forbay
Bisikletler bodruma.|Die Fahrräder gehören in den Keller.|di: fa:rre:dır gehö:rın in de:n kelır

=cop|B|♻️|Çöp ayırma|Günlük yaşam
>s
Bunu hangi çöpe atıyorum?|In welche Tonne kommt das?|in velhe tone komt das
Sarı çöp kutusu ne için?|Wofür ist die gelbe Tonne?|vofü:r ist di: gelbe tone|Sarı: plastik ve ambalaj · Mavi: kâğıt · Kahverengi: organik · Siyah/gri: diğer çöp.
Şişeleri nereye götürebilirim?|Wo kann ich die Flaschen abgeben?|vo: kan ih di: flaşın apge:bın
Depozitolu şişeleri geri vermek istiyorum.|Ich möchte das Pfand zurückgeben.|ih möhte das pfant tsurükge:bın|Pfand: üzerinde Pfand işareti olan şişe ve kutuları marketteki makineye verip para alırsınız.
Eski bir buzdolabım var.|Ich habe einen alten Kühlschrank.|ih ha:be aynın altın kü:lşrank
Büyük eşya toplama için randevu istiyorum.|Ich möchte einen Termin für den Sperrmüll.|ih möhte aynın termi:n fü:r de:n şpermül
Çöp ne zaman toplanıyor?|Wann wird der Müll abgeholt?|van virt de:r mül apgeholt
Pilleri nereye atarım?|Wo kann ich Batterien entsorgen?|vo: kan ih bateri:ın entzorgın
>h
Cam kumbara konteynerine atılır.|Glas kommt in den Glascontainer.|gla:s komt in de:n gla:skonte:nır
Pazar günleri şişe atmak yasak.|Sonntags dürfen Sie kein Glas einwerfen.|zonta:ks dürfın zi: kayn gla:s aynverfın
Çöp kutusu salı günü boşaltılıyor.|Die Tonne wird dienstags geleert.|di: tone virt di:nsta:ks gele:rt
Bunu geri dönüşüm merkezine götürün.|Bringen Sie das zum Wertstoffhof.|bringın zi: das tsum ve:rtştofho:f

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
