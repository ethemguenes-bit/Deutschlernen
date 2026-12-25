# Satzheft — Grammatik Master Curriculum ve Claude Code uygulama talimatı

**Sürüm:** 1.0  
**Tarih:** 24.12.2026  
**Hedef:** Türkçe konuşan yetişkinlere Almanca (DaF/DaZ), A1–C2  
**Belgenin statüsü:** Satzheft için önerilen öğretim müfredatı ve teknik geliştirme şartnamesi. Resmî bir Almanya gramer müfredatı değildir.

## 1. Claude Code'a görev

Bu belgeyi baştan sona okuyup Satzheft'in mevcut gramer sistemini buradaki müfredata göre aşamalı biçimde geliştir. Yalnızca öneri raporu yazıp bırakma: yerel proje dosyaları erişilebiliyorsa bunları incele, uyumlu veri yapısını belirle, güvenli değişiklikleri uygula ve test et. Kullanıcıdan ayrıca onay almadan üretim sitesine deploy etme, GitHub'a push etme, APK yayınlama veya gerçek kullanıcı verilerini değiştirme.

### Değişiklikten önce

1. Depodaki README, AGENTS.md, mevcut veri şeması, kaynak dosyaları, servis çalışanı, testler ve ilerleme saklama mekanizmasını incele. Mevcut sürüm ve kapsamı raporla. Sürüm/dosya adlarını varsayma.
2. 23.12.2026 tarihli eski Satzheft denetiminde web uygulamasının Android TWA kabuğu üzerinden çalıştığı, web sürümünün satzheft-v79 olduğu ve gramer/soru bileşenlerinde `index.html`, `sorular.js`, `rehber/grammatik.js`, `rehber/engine.js`, `rehber/verben.js`, `rehber.html`, `sw.js` kullanıldığı kaydedilmişti. Bunlar tarihsel ipucudur; güncel kaynakta doğrula. Önceki denetim dosyası depoda mevcutsa onu da oku.
3. Mevcut gramer dersleri ve soru bankasını ID, başlık, seviye ve kapsam üzerinden bu müfredatla eşleştir. Her satır için `reuse`, `revise`, `split`, `merge`, `new` veya `needs_review` kararı üret; eski kayıt ID'leriyle yeni ID ilişkisini kaydet. Aynı içeriği ikinci kez ekleme.
4. Mevcut işlevselliği koru: kullanıcı ilerlemesi, favoriler, yanlış sorular, hikâyeler, kelime kartları, fiil motoru, DTZ/Goethe rehberi, PWA/TWA, çevrimdışı çalışma ve mobil görünüm. Değişiklikler geri alınabilir olsun. Çalışma ağacındaki kullanıcıya ait değişiklikleri silme veya üzerine yazma.
5. Kullanıcıya kısa bir teknik uygulama planı ver. Mevcut şema uygun ise onunla devam et; değilse geriye uyumlu adaptör ve geçiş oluştur. Aşağıdaki JSON yalnızca önerilen sözleşmedir.

### Teslim kapsamı

- Müfredat kataloğu: aşağıdaki tüm ID'ler, DE/TR başlıklar, ön koşullar, alt konular ve örnekler.
- Ders modeli: konu anlatımı, kurallar, örnekler, tablolar, hatalar, uygulamalar ve tekrar verisi.
- Gramer çalışma ekranı: seviye → ünite → konu; arama, filtre, ilerleme, ilişkili ders ve tekrar.
- Mevcut ders ve soruların eşleştirilmesi, otomatik doğrulama, pilot dersler ve ölçülebilir kalite raporu.
- A1–C2 katalog iskeletinin bulunması, bütün derslerin bitmiş olduğu anlamına gelmez. Eksik dersler görünür biçimde `draft` / `planned` olarak tutulur, son kullanıcıya bitmiş içerik gibi gösterilmez.

## 2. Kaynakların doğru kullanımı

GER/CEFR, Almancaya özgü sabit gramer listesi değil, dil kullanımına ilişkin yeterlilik çerçevesidir. BAMF'nin Rahmencurriculum belgesi entegrasyon dil kursunda (genellikle A1–B1 hedefi) iletişimsel öğrenme hedefleri verir; gramer konusunun sırasını dayatmaz ve ayrıntılı morfosentaktik envanter sunmaz. Goethe-Institut'un seviye açıklamaları sınav ve öğrenme hedeflerini anlamaya yarar. Profile deutsch, Almancaya özgü yapı ve işlevleri içeren açık, esnek bir başvuru aracıdır; tam ürün içeriğine erişim sağlanmış değildir. Schubert'in A/B/C gramer serisi ve IDS grammis gramer kapsamı ve doğruluk kontrolü için yardımcı kaynaklardır.

Bu nedenle her konu kaydında önerilen seviye ile doğrulanmış kaynak iddiaları ayrı tutulmalıdır. Bir yapının ilk tanıtımı, sistematik işlenmesi ve akıcı üretimi farklı seviyelerde olabilir. Örneğin Perfekt A1'de basit örneklerle tanıtılabilir ve A2'de sistematik ele alınabilir. C2, önceki yapıları kusursuza yakın ve bağlama uygun kullanmayı geliştirmeye yöneliktir; ayrı ve zorunlu yeni bir gramer envanteri olarak sunulmaz.

### Kaynak kayıtları

| ID | Kaynak ve bağlantı | Kullanım sınırı |
|---|---|---|
| GER | Council of Europe, CEFR Companion Volume (2020), grammatical accuracy: https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4 | Yeterlilik, doğruluk ve dil kullanımının seviye hedefleri; tek tek gramer yapılarına resmî seviye atamaz. |
| GER-3 | Council of Europe, qualitative aspects of spoken language use: https://www.coe.int/en/web/common-european-framework-reference-languages/table-3-cefr-3.3-common-reference-levels-qualitative-aspects-of-spoken-language-use | Konuşmada doğruluk, akıcılık ve bağdaşıklık. |
| BAMF | Rahmencurriculum für Integrationskurse – Deutsch als Zweitsprache, özellikle bölüm 1.3: https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Integrationskurse/Kurstraeger/KonzepteLeitfaeden/rahmencurriculum-integrationskurs.pdf?__blob=publicationFile | A1–B1 bağlamı, hedefler ve gündelik yaşam alanları; gramer ilerleyişi zorunlu değildir. |
| GOETHE | Niveaustufen A1–C2: https://www.goethe.de/de/spr/kur/stu.html | Genel seviye hedefleri. |
| PROFILE | Goethe-Institut, Profile deutsch: https://www.goethe.de/de/spr/sbp/prd.html | Almancaya özgü iletişim hedefleri ve gramer açıklamaları için başvuru ürünü; yalnız kamuya açık açıklaması doğrulandı. Tam ücretli içeriği kopyalama. |
| DTZ | g.a.s.t., DTZ Prüfungshandbuch'a başvuran Prüferqualifikation dokümanı: https://www.gast.de/fileadmin/gast.de/DTZ_Prueferqualifikation_230419.pdf | Handbuch, bölüm 8.4'te yapılar envanteri bulunduğunu belgeliyor. Tam el kitabındaki her yapı bu çalışma kapsamında doğrulanmış değildir. |
| DTZ-FAQ | g.a.s.t., DTZ FAQ: https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz/faq | İletişim alanları ve sınav hedefleri. |
| ABC | Schubert-Verlag, ABC-Grammatik: https://www.schubert-verlag.de/abc-grammatik.php | A1–A2, B1–B2, C1–C2 öğretim materyallerinin kapsamı; bu tablo yayınevinin içindekiler listesinin kopyası değildir. |
| IDS | Leibniz-Institut für Deutsche Sprache, grammis: https://grammis.ids-mannheim.de/systematische-grammatik | Gramer kurallarının kapsamı, istisnaları ve işlevi için bilimsel referans. |
| G-ÜB | Goethe-Institut, Deutsch für dich: https://www.goethe.de/prj/dfd/de/home.cfm | A1–C2 düzeyinde özgün alıştırma tasarımı için düzey ve etkinlik türü karşılaştırması; soruları kopyalama. |

Kaynak sayfaları 24.12.2026 tarihinde kontrol edildi. Bu kaynaklar tabloya temel oluşturan çerçeveyi destekler; aşağıdaki her bir seviye ataması ayrı ayrı doğrulanmış resmî gereklilik değildir. Üretilen derslerde spesifik bir gramer kuralının kaynağı olarak genel bir bağlantı eklemekle yetinme. Mümkün olduğunda ilgili bölüm, sayfa veya grammis alt sayfası ve erişim tarihi kaydedilsin. Erişilemeyen bir kaynak için doğrulanmış etiketi verme. Lisanslı içerik, açıklama, sınav sorusu veya örneklerin kopyalanması yerine özgün açıklama ve alıştırma üret.

## 3. Seviyeler ve öğrenme ilerleyişi

| Seviye | Öğretim hedefi (Satzheft için özet) | Tipik bağlamlar |
|---|---|---|
| A1 | Basit ana cümle, temel soru/cevap ve gündelik ihtiyaç | Tanışma, alışveriş, saat, adres, ulaşım |
| A2 | Kısa bağlı cümleler, geçmiş olaylar, rica ve planlar | Randevu, ev, sağlık, ücret, iş, komşuluk |
| B1 | Neden, sonuç, koşul ve görüş anlatımı; bağımsız gündelik iletişim | İş yeri, okul, resmi yazışma, şikâyet, deneyim |
| B2 | Karmaşık yapıları kullanarak ayrıntılı görüş ve karşılaştırma | İş toplantısı, rapor, haber, tartışma, kurs |
| C1 | Karmaşık yapılarda yüksek doğruluk; amaç ve üsluba uygun ifade | Akademik/profesyonel metin, sunum, görüş yazısı |
| C2 | İnce anlam farklarını ve yapı seçeneklerini esnek kullanma | Redaksiyon, analiz, resmî/edebî metin, doğal tartışma |

### Müfredat tablosunun okunuşu

- ID sabittir; başlık değişse bile ID değişmez. Örneğin A1-12, A1 seviyesinin 12. ünitesidir.
- Ön koşul sütununda virgülle ayrılan ID'ler önerilen asgari ön bilgidir. `-` kök konudur. Bir ünitenin tüm ön koşulları kendisinden önce yer almalıdır.
- Türkçe başlıklar açıklayıcıdır; DE başlıklar Almanca terminolojiye sadık olmalıdır.
- Örnek cümleler özgün, düzeye uygun başlangıç örnekleridir; her ders için ayrıntılı açıklama ve farklı bağlamlar ayrıca yazılacaktır.
- Her seviye için önce kısa tanılama, ardından konu çalışması, karma tekrar ve seviye sonu üretim değerlendirmesi yapılır. Gramer ustalığı tek başına GER sertifikası anlamına gelmez.

## 4. A1 — temel cümle yapıları

| ID | Almanca / Türkçe konu | Ön koşul | Alt konular ve hedef örnek (DE → TR) |
|---|---|---|---|
| A1-01 | Personalpronomen im Nominativ / Özne zamirleri | - | ich, du, er/sie/es, wir, ihr, sie/Sie; hitap ayrımı. Ich heiße Ali. → Adım Ali. |
| A1-02 | sein, haben / Olmak, sahip olmak | A1-01 | Präsens çekimi; temel kimlik ve sahiplik. Wir haben zwei Kinder. → İki çocuğumuz var. |
| A1-03 | Präsens: regelmäßige Verben / Düzenli fiiller | A1-01 | Kök + kişi eki; -d/-t gibi ek sesler. Er arbeitet heute. → O bugün çalışıyor. |
| A1-04 | Präsens: häufige unregelmäßige Verben / Sık düzensiz fiiller | A1-03 | fahren, lesen, sprechen, nehmen; bazı fiillerde du/er ünlü değişimi. Du liest ein Buch. → Bir kitap okuyorsun. |
| A1-05 | Aussagesatz und Verbzweitstellung / Bildirme cümlesi, V2 | A1-03 | Çekimli fiil ikinci öğede; özne ve diğer öğeler. Heute arbeite ich. → Bugün çalışıyorum. |
| A1-06 | W-Fragen / Soru sözcükleri | A1-05 | wer, was, wo, wohin, woher, wann, wie, warum, wie viel. Wo wohnst du? → Nerede oturuyorsun? |
| A1-07 | Ja-/Nein-Fragen / Evet-hayır soruları | A1-05 | Çekimli fiil başta; kısa cevap. Hast du Zeit? → Vaktin var mı? |
| A1-08 | Genus und bestimmter Artikel / Cinsiyet ve belirli artikel | - | der/die/das; isimleri artikel ile öğren; çoğul Nominativ die. Das ist der Schlüssel. → Bu anahtar. |
| A1-09 | Unbestimmter Artikel und Nullartikel / Belirsiz ve artikelsiz kullanım | A1-08 | ein/eine; çoğulda belirsiz artikel yok; meslek ve bazı madde adları. Sie ist Lehrerin. → O öğretmen. |
| A1-10 | Pluralbildung / Çoğul yapımı | A1-08 | -e, -er, -(e)n, -s, eksiz, Umlaut; sözlük biçimi. Zwei Kinder spielen. → İki çocuk oynuyor. |
| A1-11 | Nominativ / Yalın hâl | A1-05,A1-08 | Özne, sein/werden/bleiben ile yüklem adı tanıtımı. Der Bus kommt. → Otobüs geliyor. |
| A1-12 | Akkusativ / Belirtme hâli | A1-09,A1-11 | den/einen; doğrudan nesne; artikel tablosu. Ich kaufe einen Apfel. → Bir elma satın alıyorum. |
| A1-13 | Personalpronomen im Akkusativ / Akkusativ zamirleri | A1-01,A1-12 | mich, dich, ihn, sie, es, uns, euch, sie/Sie. Ich sehe ihn. → Onu görüyorum. |
| A1-14 | Possessivartikel im Nom./Akk. / İyelik artikelleri | A1-12 | mein/dein/sein/ihr/unser/euer/Ihr ve ekler. Ich suche meinen Schlüssel. → Anahtarımı arıyorum. |
| A1-15 | Negation mit kein / kein ile olumsuzluk | A1-09,A1-12 | kein ve ekleri; belirsiz isimlerin olumsuzluğu. Ich habe kein Auto. → Arabam yok. |
| A1-16 | Negation mit nicht / nicht ile olumsuzluk | A1-05,A1-15 | Cümle ve öğe olumsuzluğu; konuma giriş. Ich komme heute nicht. → Bugün gelmiyorum. |
| A1-17 | Zahlen, Uhrzeit und Mengen / Sayı, saat ve miktar | A1-10 | Temel sayı yapıları, wie viel/e, saat, ölçü. Es ist halb acht. → Saat yedi buçuk. |
| A1-18 | Adjektive prädikativ und adverbial / Yüklem ve zarf görevinde sıfat | A1-02 | sein + sıfat, fiili niteleme; ek almayan sıfat. Das Zimmer ist klein. → Oda küçük. |
| A1-19 | Modalverben: Einstieg / Modal fiillere giriş | A1-05,A1-03 | können, müssen, dürfen, wollen, sollen, mögen ile möchten isteği; mastar sonda. Ich muss arbeiten. → Çalışmak zorundayım. |
| A1-20 | Trennbare Verben / Ayrılabilen fiiller | A1-05,A1-03 | aufstehen, anrufen, einkaufen; cümle parantezi. Ich rufe dich an. → Seni arıyorum. |
| A1-21 | Satzklammer im Hauptsatz / Ana cümlede fiil parantezi | A1-19,A1-20 | Çekimli fiil + sağ parantezde mastar/ön ek. Ich kann morgen kommen. → Yarın gelebilirim. |
| A1-22 | Imperativ / Emir ve rica | A1-03,A1-20 | du/ihr/Sie; sık istisnalar; bitte. Warten Sie bitte hier. → Lütfen burada bekleyin. |
| A1-23 | Dativ: Einstieg / Dativ'e giriş | A1-12 | dem/einem, der/einer, çoğul den; temel Dativ fiilleri ve alıcı. Ich helfe dem Mann. → Adama yardım ediyorum. |
| A1-24 | Lokale Präpositionen: Einstieg / Yer edatları | A1-23,A1-06 | aus, bei, nach, zu, in, an; sık kalıplar, birleşmeler. Ich fahre zur Arbeit. → İşe gidiyorum. |
| A1-25 | Temporale Präpositionen: Einstieg / Zaman edatları | A1-17,A1-23 | am, um, im, von ... bis, ab. Der Kurs beginnt um acht. → Kurs saat sekizde başlıyor. |
| A1-26 | Konjunktionen im Hauptsatz / Temel bağlaçlar | A1-05,A1-16 | und, oder, aber, denn; V2 korunur. Ich bin müde, aber ich arbeite. → Yorgunum ama çalışıyorum. |
| A1-27 | es gibt und unpersönliches es / es gibt ve kişisiz es | A1-12,A1-02 | es gibt + Akk.; hava ve saat ifadeleri. Hier gibt es einen Supermarkt. → Burada bir süpermarket var. |
| A1-28 | Perfekt: Einstieg / Konuşma geçmiş zamanına giriş | A1-02,A1-21 | haben/sein + yaygın Partizip II; tamamlanan günlük olay; konuşma dilinde Perfekt kullanımı. Ich habe heute gearbeitet. → Bugün çalıştım. |

## 5. A2 — yaygın yapıların sistematik kullanımı

| ID | Almanca / Türkçe konu | Ön koşul | Alt konular ve hedef örnek (DE → TR) |
|---|---|---|---|
| A2-01 | Partizip II / Geçmiş zaman ortacı | A1-28,A1-20 | Düzenli, güçlü, karma; ge-, ayrılabilir, ayrılamayan, -ieren. Ich habe eingekauft. → Alışveriş yaptım. |
| A2-02 | Perfekt mit haben und sein / Perfekt yardımcı fiilleri | A2-01,A1-02 | Yardımcı fiilin anlam ve kullanımına göre seçimi. Wir sind angekommen. → Vardık. |
| A2-03 | Präteritum von sein und haben / sein ve haben geçmişi | A1-02,A1-28 | war, hatte çekimi; günlük geçmiş anlatımı. Ich hatte gestern frei. → Dün izinliydim. |
| A2-04 | Präteritum der Modalverben / Modal fiillerin geçmişi | A1-19,A2-03 | musste, konnte, durfte, wollte, sollte, mochte. Ich musste länger arbeiten. → Daha uzun çalışmak zorunda kaldım. |
| A2-05 | Untrennbare Verben / Ayrılmayan ön ekli fiiller | A1-20,A2-01 | be-, emp-, ent-, er-, ge-, miss-, ver-, zer-; Partizip. Ich habe den Termin vergessen. → Randevuyu unuttum. |
| A2-06 | Personalpronomen im Dativ / Dativ zamirleri | A1-23,A1-01 | mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen. Können Sie mir helfen? → Bana yardım edebilir misiniz? |
| A2-07 | Dativartikel und Dativ Plural / Dativ çekimi ve çoğulu | A1-23,A1-10,A1-14 | Belirli/belirsiz/iyelik artikel; çoğulda genellikle -n. Ich spreche mit den Kindern. → Çocuklarla konuşuyorum. |
| A2-08 | Verben mit Akkusativ und Dativ / İki nesneli fiiller | A1-12,A2-06 | geben, zeigen, schicken, erklären; zamir/sözcük sırası. Ich gebe dir das Buch. → Sana kitabı veriyorum. |
| A2-09 | Akkusativpräpositionen / Akkusativ edatları | A1-12 | durch, für, gegen, ohne, um; bis bağlama göre. Das ist für meinen Bruder. → Bu erkek kardeşim için. |
| A2-10 | Dativpräpositionen / Dativ edatları | A2-07,A1-24 | aus, außer, bei, mit, nach, seit, von, zu, gegenüber. Ich fahre mit dem Bus. → Otobüsle gidiyorum. |
| A2-11 | Wechselpräpositionen / Dativ-Akkusativ değişken edatlar | A2-07,A1-12,A1-24 | an, auf, hinter, in, neben, über, unter, vor, zwischen; konum/hedef. Ich stelle die Tasche neben den Tisch. → Çantayı masanın yanına koyuyorum. |
| A2-12 | Temporale Präpositionen und Adverbien / Zaman edatları ve zarfları | A1-25,A2-10 | seit, vor, nach, ab, bis, während'e giriş; schon, noch, erst. Ich wohne seit zwei Jahren hier. → İki yıldır burada oturuyorum. |
| A2-13 | Reflexive Verben / Dönüşlü fiiller | A1-13,A2-06 | sich freuen, sich anmelden, sich waschen; Akk./Dat. ayrımına giriş. Ich freue mich auf morgen. → Yarını dört gözle bekliyorum. |
| A2-14 | Verben mit Präpositionen: Einstieg / Edatlı fiillere giriş | A2-09,A2-10,A2-13 | warten auf, sprechen mit/über, sich interessieren für; hâl fiil ve edata bağlı. Ich warte auf den Bus. → Otobüsü bekliyorum. |
| A2-15 | Adjektivdeklination: bestimmter Artikel / Belirli artikelle sıfat | A1-18,A1-12,A2-07 | Nom./Akk./Dat. yaygın ekler. Ich nehme den roten Mantel. → Kırmızı paltoyu alıyorum. |
| A2-16 | Adjektivdeklination: unbestimmter Artikel / Belirsiz artikelle sıfat | A2-15,A1-14 | ein/kein/mein vb.; Nom./Akk./Dat. Ich suche eine kleine Wohnung. → Küçük bir ev arıyorum. |
| A2-17 | Komparativ und Vergleiche / Karşılaştırma | A1-18 | -er, als, so ... wie; besser, mehr, lieber. Der Zug ist schneller als der Bus. → Tren otobüsten daha hızlı. |
| A2-18 | Superlativ / En üstün derece | A2-17,A2-15 | am ...-sten; attributiv ve düzensizler. Dieser Weg ist am kürzesten. → Bu yol en kısa. |
| A2-19 | Demonstrativ- und Frageartikel / İşaret ve soru artikelleri | A1-12,A2-07 | dieser, welcher, was für ein; hâle göre. Welchen Termin möchten Sie? → Hangi randevuyu istiyorsunuz? |
| A2-20 | Indefinitpronomen / Belirsiz zamirler | A1-15,A1-13 | man, jemand, niemand, etwas, nichts, alle, viele. Niemand ist zu Hause. → Evde kimse yok. |
| A2-21 | Nebensatz mit weil / Neden yan cümlesi | A1-21,A1-26 | weil, fiil sonda, yan cümle önce/sonra; weil ve denn farkı. Ich bleibe zu Hause, weil ich krank bin. → Hasta olduğum için evde kalıyorum. |
| A2-22 | Nebensatz mit dass / dass yan cümlesi | A2-21 | düşünce, konuşma ve bilgi aktarma; dass/das ayrımı. Ich hoffe, dass du kommst. → Umarım gelirsin. |
| A2-23 | Nebensatz mit wenn / wenn yan cümlesi | A2-21 | koşul ve tekrarlanan zaman; V-final ve ana cümle V2. Wenn ich Zeit habe, komme ich. → Vaktim olursa gelirim. |
| A2-24 | Indirekte Fragen / Dolaylı sorular | A2-22,A1-06,A1-07 | ob ve W-sözcükleri, fiil sonda. Wissen Sie, wann der Zug kommt? → Trenin ne zaman geleceğini biliyor musunuz? |
| A2-25 | Konjunktiv II: höfliche Bitten / Kibar rica | A1-19,A2-04 | könnte, hätte, wäre, würde kalıpları; möchten ile ayrım. Könnten Sie das bitte wiederholen? → Bunu lütfen tekrar eder misiniz? |
| A2-26 | Satzverbindungen: deshalb, dann, sondern / Cümle bağlantıları | A2-21,A1-26,A1-05 | deshalb/dann + V2; sondern olumsuz karşıtlık. Ich bin krank, deshalb bleibe ich zu Hause. → Hastayım, bu yüzden evde kalıyorum. |
| A2-27 | Wortstellung im Mittelfeld: Grundlagen / Orta alan: temel dizilim | A2-08,A1-21,A2-12 | Zamir/isim nesne sırası, zaman-yer ifadeleri; bağlama bağlılık. Ich bringe es dir morgen. → Onu sana yarın getiriyorum. |
| A2-28 | Infinitiv mit zu: häufige Wendungen / zu ile mastara giriş | A1-21,A2-05 | anfangen, versuchen, vorhaben; ayrılabilende zu arada; modal sonrası zu yok. Ich versuche, früher aufzustehen. → Daha erken kalkmaya çalışıyorum. |

## 6. B1 — bağlı anlatım ve bağımsız üretim

| ID | Almanca / Türkçe konu | Ön koşul | Alt konular ve hedef örnek (DE → TR) |
|---|---|---|---|
| B1-01 | Präteritum: weitere Verben / Präteritum genişletme | A2-03,A2-04,A2-02 | Düzenli/güçlü/karma fiiller, yazılı anlatı ve bölgesel kullanım farkı. Er ging nach Hause. → Eve gitti. |
| B1-02 | Plusquamperfekt / Geçmişin geçmişi | B1-01,A2-02 | hatte/war + Partizip II; geçmişte önce gerçekleşen olay. Er war schon gegangen. Dann kam ich an. → O çoktan gitmişti. Sonra ben vardım. |
| B1-03 | Futur I und Zukunft mit Präsens / Gelecek anlatımı | A2-02,A1-21 | werden + Infinitiv; Präsens + zaman ifadesi; tahmin işlevine giriş. Morgen werde ich anrufen. → Yarın arayacağım. |
| B1-04 | Genitiv bei Nomen / İsimlerde Genitiv | A2-07,A1-08 | des/eines + -(e)s, der, özel isim -s; von-alternatifi. Das Dach des Hauses ist neu. → Evin çatısı yeni. |
| B1-05 | Genitivpräpositionen / Genitiv edatları | B1-04,A2-10 | wegen, während, trotz, statt; standart ve gündelik varyantlar. Wegen des Regens bleiben wir drinnen. → Yağmur nedeniyle içeride kalıyoruz. |
| B1-06 | Adjektivdeklination vollständig / Sıfat çekimi: bütün sistem | A2-15,A2-16,B1-04 | Kuvvetli/zayıf/karma; artikelsiz çoğul; Genitiv. Frischer Kaffee schmeckt gut. → Taze kahve lezzetlidir. |
| B1-07 | N-Deklination / Zayıf eril isim çekimi | A2-07,B1-04 | der Kunde, Student, Mensch; Nominativ dışı -(e)n; istisnalar. Ich helfe einem Kunden. → Bir müşteriye yardım ediyorum. |
| B1-08 | Relativsätze im Nominativ / Nominativ ilgi cümlesi | A2-22,A1-11 | İlgi zamiri cins/sayı ve yan cümlede işlev. Das ist der Mann, der hier arbeitet. → Bu, burada çalışan adam. |
| B1-09 | Relativsätze im Akkusativ / Akkusativ ilgi cümlesi | B1-08,A1-12 | den/die/das; cümlenin içindeki nesne. Das ist der Film, den ich mag. → Bu, sevdiğim film. |
| B1-10 | Relativsätze im Dativ / Dativ ilgi cümlesi | B1-08,A2-07 | dem/der/denen; Dativ fiilleri. Das ist die Frau, der ich helfe. → Bu, yardım ettiğim kadın. |
| B1-11 | Relativsätze mit Präposition / Edatlı ilgi cümlesi | B1-09,B1-10,A2-14 | mit dem, auf den, in der vb. Das ist der Bus, auf den ich warte. → Bu, beklediğim otobüs. |
| B1-12 | Infinitiv mit zu: System / zu ile mastar sistematiği | A2-28,A2-22 | Örtük özne, boşluksuz yazım kuralları, modal/gehen/sehen vb. zu almayan yapılar. Ich habe vergessen, das Fenster zu schließen. → Pencereyi kapatmayı unuttum. |
| B1-13 | Finalsätze mit um ... zu / Amaç: um ... zu | B1-12 | Örtük öznenin kontrolü, amaç; noktalama. Ich lerne Deutsch, um eine Arbeit zu finden. → İş bulmak için Almanca öğreniyorum. |
| B1-14 | Finalsätze mit damit / Amaç: damit | B1-13,A2-22 | Farklı özne, aynı özne de mümkün; um ... zu karşılaştırması. Ich spreche langsam, damit du mich verstehst. → Beni anlayabilmen için yavaş konuşuyorum. |
| B1-15 | ohne ... zu und statt ... zu / -meden ve yerine | B1-12 | Mastarlı alternatif, ohne dass/statt dass ile karşılaştırma. Er ging, ohne etwas zu sagen. → Bir şey söylemeden gitti. |
| B1-16 | Konjunktiv II: würde und synthetische Formen / Varsayım | A2-25,A2-04 | würde + Inf.; wäre, hätte, könnte, wüsste, gäbe, käme. Ich würde mehr lesen. → Daha çok okurdum. |
| B1-17 | Irreale Konditionalsätze und Wünsche / Gerçek dışı koşul ve dilek | B1-16,A2-23 | wenn + Konj. II; wenn'siz koşula giriş; dilek. Wenn ich mehr Zeit hätte, würde ich reisen. → Daha çok vaktim olsaydı seyahat ederdim. |
| B1-18 | Vorgangspassiv im Präsens / Şimdiki zamanda süreç edilgeni | B1-03,A2-01,A1-12 | werden + Partizip II, nesneden özne, von/durch başlangıç. Das Paket wird geliefert. → Paket teslim ediliyor. |
| B1-19 | Vorgangspassiv im Präteritum und Perfekt / Geçmişte edilgen | B1-18,B1-01,A2-02 | wurde + Partizip II; ist ... worden. Das Paket wurde gestern geliefert. → Paket dün teslim edildi. |
| B1-20 | Passiv mit Modalverben / Modal fiille edilgen | B1-18,A1-19 | muss ... werden, fiil parantezi; özne/hâl. Das Formular muss unterschrieben werden. → Formun imzalanması gerekiyor. |
| B1-21 | Temporalsätze mit als und wenn / Zaman: als-wenn | B1-01,A2-23 | Geçmiş tek olay ve tekrarlanan olay; şimdi/gelecek. Als ich klein war, spielte ich viel draußen. → Küçükken dışarıda çok oynardım. |
| B1-22 | Temporalsätze mit bevor und nachdem / Öncelik-sonralık | B1-02,A2-21 | Zaman ilişkisi, gerektiğinde zaman uyumu. Nachdem ich gegessen hatte, ging ich los. → Yemek yedikten sonra yola çıktım. |
| B1-23 | Temporalsätze mit während, seitdem, bis, sobald / Zaman ilişkileri | B1-21,A2-12 | Eşzaman, başlangıç, sınır, hemen sonra. Seitdem ich hier wohne, fahre ich mit dem Rad. → Burada oturduğumdan beri bisikletle gidiyorum. |
| B1-24 | Kausal- und Konsekutivverbindungen / Neden-sonuç | A2-21,A2-26 | da, denn, weil, deswegen, daher, sodass'a giriş. Da es regnet, bleiben wir zu Hause. → Yağmur yağdığı için evde kalıyoruz. |
| B1-25 | Konzessivsätze mit obwohl und obgleich / Ödünleme | A2-21,A2-26 | obwohl + V-final; trotzdem + V2; obgleich tanıma. Obwohl ich müde bin, lerne ich. → Yorgun olmama rağmen ders çalışıyorum. |
| B1-26 | Zweiteilige Konnektoren / İkili bağlaçlar | A2-26,A1-05 | sowohl ... als auch, weder ... noch, entweder ... oder, nicht nur ... sondern auch. Wir brauchen sowohl Papier als auch Stifte. → Hem kâğıda hem kaleme ihtiyacımız var. |
| B1-27 | Verben mit festen Präpositionen / Sabit edatlı fiiller | A2-14,A2-13 | Edat + hâl + anlam; kişi/şey soru biçimleri. Ich denke an meine Familie. → Ailemi düşünüyorum. |
| B1-28 | Pronominaladverbien / da(r)- ve wo(r)- yapıları | B1-27,A2-24 | daran, darauf, woran; kişiler için edat + zamir. Worauf wartest du? → Neyi bekliyorsun? |
| B1-29 | Reflexive Verben: Akkusativ/Dativ / Dönüşlü fiillerde hâl | A2-13,A2-08 | Valans, dönüşlü zamir ve nesne; gerçek/karşılıklı kullanımlar. Ich wasche mir die Hände. → Ellerimi yıkıyorum. |
| B1-30 | Adverbien und Satzgliedstellung / Zarf ve cümle öğeleri | A2-27,A2-12 | TEKAMOLO'nun eğilim olması; nesne/zarf ve vurgu. Ich fahre morgen mit dem Bus zur Arbeit. → Yarın otobüsle işe gidiyorum. |
| B1-31 | Negationsstellung und Fokus / Olumsuzluğun kapsamı | A1-16,B1-30 | nicht ile öğe/cümle ayrımı; kein, noch nicht, nicht mehr. Ich arbeite nicht mehr dort. → Artık orada çalışmıyorum. |
| B1-32 | Wortbildung: Präfixe und Suffixe / Kelime türetme | A2-05,B1-06 | -ung, -heit, -keit, -bar, un-; isimleştirmeye giriş. Die Anmeldung ist kostenlos. → Kayıt ücretsiz. |
| B1-33 | Partizipialadjektive: Einstieg / Ortaçtan sıfat | A2-01,B1-06 | Partizip I aktif/süren, II sonuç/edilgen bağlam; sıfat eki; isimleşmiş sıfat/ortaçlara giriş (der/die Reisende). Die geschlossene Tür ist rot. → Kapalı kapı kırmızı. |
| B1-34 | Interpunktion in komplexen Sätzen / Karmaşık cümlede noktalama | B1-12,B1-11,B1-25 | Yan cümle, ilgi cümlesi, mastarlı gruplarda virgül kuralları. Ich weiß, dass er kommt. → Onun geleceğini biliyorum. |

## 7. B2 — karmaşık yapı ve anlam seçenekleri

| ID | Almanca / Türkçe konu | Ön koşul | Alt konular ve hedef örnek (DE → TR) |
|---|---|---|---|
| B2-01 | Futur II / Gelecekte tamamlanmışlık ve çıkarım | B1-03,A2-02 | werden + Partizip II + haben/sein; tahmin. Bis morgen wird er den Bericht geschrieben haben. → Yarına kadar raporu yazmış olacak. |
| B2-02 | Konjunktiv I / Konjunktiv I | B1-01,B1-03 | sei, habe, komme vb.; dolaylı aktarıma giriş. Sie sagt, sie sei krank. → Hasta olduğunu söylüyor. |
| B2-03 | Indirekte Rede: Tempus und Ersatzformen / Dolaylı anlatım | B2-02,B1-16 | Zaman ilişkisi, zamir ve bağlam dönüşümü; K II/Indikativ seçimi. Er sagte, er habe das Geld überwiesen. → Parayı havale ettiğini söyledi. |
| B2-04 | Konjunktiv II der Vergangenheit / Geçmişte gerçekleşmemiş durum | B1-16,B1-02 | hätte/wäre + Partizip II; geçmiş pişmanlık ve varsayım. Hätte ich das gewusst, wäre ich früher gekommen. → Bunu bilseydim daha erken gelirdim. |
| B2-05 | Irreale Vergleiche mit als ob / Gerçek dışı benzetme | B2-04,B1-16 | als ob, als wenn, als + V1; gerçeklik iddiası değil. Er tut so, als ob er alles wüsste. → Her şeyi biliyormuş gibi davranıyor. |
| B2-06 | Vorgangspassiv: alle relevanten Zeiten / Edilgenin zamanları | B1-19,B2-01,B1-20 | Plusquamperfekt, Futur I/II tanıma; işlem zamanı. Der Brief war bereits verschickt worden. → Mektup zaten gönderilmişti. |
| B2-07 | Zustandspassiv / Durum edilgeni | B2-06,A1-02 | sein + Partizip II, sonuç durumu ve sıfat ayrımı. Die Tür ist geöffnet. → Kapı açık. |
| B2-08 | Passiversatzformen / Edilgen yerine kullanılan yapılar | B2-07,B1-32 | sich lassen, sein + zu, -bar, man; anlam/üslup farkı. Das Problem lässt sich lösen. → Sorun çözülebilir. |
| B2-09 | Modalverben: subjektive Bedeutung / Modal fiillerde çıkarım ve aktarılan iddia | B1-19,B2-03 | muss/kann/dürfte/soll/will + Inf.; olasılık ve başkasının iddiası. Er muss zu Hause sein. → Evde olmalı (çıkarım). |
| B2-10 | Modalverben im Perfekt und Ersatzinfinitiv / İkame mastar | A2-04,A2-02,B1-20 | Başka fiille modal + iki mastar; bağımsız kullanım farkı. Ich habe arbeiten müssen. → Çalışmak zorunda kaldım. |
| B2-11 | Nebensatz mit Ersatzinfinitiv / İkame mastarda yan cümle sırası | B2-10,A2-22 | haben'in mastar kümesinden önce gelmesi; temel V-final kuralının istisnası. Er sagt, dass er hat arbeiten müssen. → Çalışmak zorunda kaldığını söylüyor. |
| B2-12 | Nominalisierung / İsimleştirme ve hâl yönetimi | B1-32,B1-04 | Fiil/sıfat → isim; edat, artikel, Genitiv; neden/amaç/zaman. Nach der Ankunft rief er an. → Vardıktan sonra aradı. |
| B2-13 | Verbalisierung / Fiilleştirme | B2-12,B1-22 | İsim grubunu ana/yan cümleye açma; özne ve zaman. Nachdem er angekommen war, rief er an. → Vardıktan sonra aradı. |
| B2-14 | Partizip I als Attribut / Partizip I nitelemesi | B1-33,B1-06 | -end + sıfat eki; eşzaman/aktif kullanım. Die wartenden Gäste sind müde. → Bekleyen misafirler yorgun. |
| B2-15 | Partizip II als Attribut / Partizip II nitelemesi | B1-33,B2-07 | Sonuç, edilgen veya tamamlanmış hareket; sıfat eki. Die gestern gelieferten Pakete sind hier. → Dün teslim edilen paketler burada. |
| B2-16 | Erweiterte Partizipialattribute / Genişletilmiş ortaç nitelemeleri | B2-14,B2-15,B1-11 | Nesne, zarf ve edat gruplarıyla uzun niteleme; Relativsatz dönüşümü. Die in Berlin lebende Autorin kommt heute. → Berlin'de yaşayan yazar bugün geliyor. |
| B2-17 | Relativsatz im Genitiv / Genitiv ilgi cümlesi | B1-04,B1-11 | dessen/deren, sahiplik. Das ist die Frau, deren Sohn hier studiert. → Bu, oğlu burada üniversite okuyan kadın. |
| B2-18 | Relativsätze mit was und wo / was ve wo ilgi yapıları | B1-11,A2-20 | alles/etwas/das + was; yer/ifade ile wo ve standart edatlı alternatif. Alles, was du sagst, ist wichtig. → Söylediğin her şey önemli. |
| B2-19 | Modalsätze / Yöntem ve araç yan cümlesi | B1-14,B1-24 | indem, dadurch, dass; ohne dass/statt dass. Sie lernt, indem sie laut liest. → Yüksek sesle okuyarak öğreniyor. |
| B2-20 | Konsekutivsätze / Sonuç yan cümlesi | B1-24,A2-22 | sodass, so ... dass, zu ... als dass. Es regnete stark, sodass wir zu Hause blieben. → Çok yağmur yağdı, bu yüzden evde kaldık. |
| B2-21 | Konditionalsätze: falls, sofern, vorausgesetzt / Koşul seçenekleri | B1-17,A2-23 | falls, sofern, vorausgesetzt, dass; koşulun niteliği. Falls du Fragen hast, ruf mich an. → Soruların olursa beni ara. |
| B2-22 | Konzessivsätze: auch wenn, selbst wenn / Ödünleme seçenekleri | B1-25,B2-21 | auch wenn, selbst wenn, wenngleich tanıma. Auch wenn es schwierig ist, mache ich weiter. → Zor olsa da devam ediyorum. |
| B2-23 | Je ... desto/umso / Orantılı karşılaştırma | A2-17,B1-26 | je yan cümle; desto/umso + Komparativ ve V2. Je mehr ich übe, desto sicherer werde ich. → Ne kadar çok pratik yaparsam o kadar güven kazanırım. |
| B2-24 | Funktionsverbgefüge: Einstieg / İsim-fiil kalıpları | B2-12,B1-27 | zur Verfügung stehen, in Betracht ziehen, einen Antrag stellen; anlam ve valans. Das Angebot steht Ihnen zur Verfügung. → Tekliften yararlanabilirsiniz. |
| B2-25 | Präpositionen und Konnektoren: Umformungen / Edat-bağlaç dönüşümleri | B2-12,B1-05,B1-25 | aufgrund, infolge, trotz, zwecks, mithilfe; yan cümle karşılığı ve üslup. Trotz des Staus kam er pünktlich. → Trafik sıkışıklığına rağmen zamanında geldi. |
| B2-26 | Temporalsystem und Zeitbeziehungen / Karmaşık zaman ilişkileri | B1-23,B2-01,B1-02 | solange, sobald, ehe, seit; bağlam ve zaman referansı. Solange ich arbeite, bleibt das Handy aus. → Çalıştığım sürece telefon kapalı kalıyor. |
| B2-27 | Wortstellung: Mittelfeld und Nachfeld / Orta ve son alan | B1-30,B2-16 | Bilgi yapısı, ağır öğeler, sağ alana çıkarma; nötr ve işaretli sıra. Er hat gestern den Termin bestätigt, von dem ich erzählt habe. → Dün bahsettiğim randevuyu onayladı. |
| B2-28 | Textkonnektoren / Metinsel bağlayıcılar | B1-26,B2-20 | außerdem, hingegen, folglich, dennoch, vielmehr, demnach; anlam ve noktalama. Die Wohnung ist teuer; dennoch möchte ich sie mieten. → Ev pahalı; yine de onu kiralamak istiyorum. |
| B2-29 | Wortbildung: komplexe Zusammensetzungen / Birleşik ve türemiş kelimeler | B1-32,B2-12 | Komposita, ana öğe ve artikel, yaygın ön/son ekler. Die Arbeitszeitregelung wurde geändert. → Çalışma süresi düzenlemesi değiştirildi. |

## 8. C1 — yüksek doğruluk, esneklik ve üslup

| ID | Almanca / Türkçe konu | Ön koşul | Alt konular ve hedef örnek (DE → TR) |
|---|---|---|---|
| C1-01 | Nominalstil und Verbalstil / İsim ve fiil ağırlıklı üslup | B2-12,B2-13 | İşlev, bilgi yoğunluğu, resmîlik; iki yönlü dönüşüm. Bei Ablehnung des Antrags informieren wir Sie schriftlich. → Başvurunuz reddedilirse sizi yazılı olarak bilgilendiririz. |
| C1-02 | Komplexe Nominalphrasen / Karmaşık isim grupları | B2-16,B1-04 | Genitiv zinciri, edatlı niteleme, artikel ve çekim uyumu. Die Folgen der Änderung des Vertrags sind unklar. → Sözleşmenin değiştirilmesinin sonuçları belirsiz. |
| C1-03 | Partizipialkonstruktionen: Vertiefung / Karmaşık ortaçlı yapılar | B2-16,C1-02 | Geniş niteleyiciler, serbest ortaç grupları, okunabilirlik. Von den Ergebnissen überrascht, änderte sie ihre Meinung. → Sonuçlara şaşırarak fikrini değiştirdi. |
| C1-04 | Gerundiv / zu + Partizip I nitelemesi | B2-14,B2-08 | Zorunluluk/olanak anlamı, edilgen ilişki; sıfat çekimi. Die noch zu klärenden Fragen sind wichtig. → Henüz açıklığa kavuşturulması gereken sorular önemli. |
| C1-05 | Modale Infinitivkonstruktionen / Kiplik ifade eden mastar | B2-08,B1-12 | haben/sein + zu, brauchen + zu, scheinen/versprechen/drohen + zu. Der Antrag ist bis Freitag einzureichen. → Başvurunun cumaya kadar teslim edilmesi gerekiyor. |
| C1-06 | Komplexe indirekte Rede / Karmaşık dolaylı anlatım | B2-03,B2-04 | Konj. I/II seçimi, aktarılan sözün zaman ve bakış açısı. Die Sprecherin erklärte, man werde die Entscheidung prüfen. → Sözcü, kararın inceleneceğini açıkladı. |
| C1-07 | Konjunktiv II: differenzierte Funktionen / İnce varsayım ve tutum | B2-04,B2-05 | Şart, olasılık, nezaket, mesafe; sentetik ve würde biçimleri. Es wäre denkbar, dass sich die Lage ändert. → Durumun değişmesi düşünülebilir. |
| C1-08 | Komplexe Verbalkomplexe / Karmaşık fiil kümeleri | B2-11,B2-06 | Birden fazla mastar ve ortaç, yardımcı fiil dizilimi ve Oberfeld. Sie behauptet, die Aufgabe hätte früher erledigt werden können. → Görevin daha erken tamamlanabileceğini iddia ediyor. |
| C1-09 | Unpersönliches Passiv / Kişisiz edilgen | B2-06,B2-07 | Es wird gearbeitet, Vorfeld-es, Dativ değişmezliği. Dem Verletzten wurde geholfen. → Yaralıya yardım edildi. |
| C1-10 | Subjektive Modalität: Differenzierung / Olasılık, çıkarım ve aktarım | B2-09,B2-01 | Vergangenheit çıkarımı, dürfte/könnte/muss/soll/will ve bağlam. Er dürfte bereits angekommen sein. → Muhtemelen çoktan varmış olmalı. |
| C1-11 | Modalpartikeln / Kiplik parçacıkları | B2-28,B1-31 | doch, ja, mal, denn, eben, halt, wohl, eigentlich; ton ve konuşma durumu. Komm doch mal vorbei. → Bir ara uğrasana. |
| C1-12 | Fokuspartikeln und Skopus / Odak parçacıkları ve kapsam | B1-31,C1-11 | nur, auch, sogar, ausgerechnet, lediglich; konum anlamı değiştirir. Nur sie hat den Bericht gelesen. → Raporu sadece o okudu. |
| C1-13 | Funktionsverbgefüge: Vertiefung / İleri isim-fiil kalıpları | B2-24,C1-01 | in Kraft treten, zur Sprache bringen, in Anspruch nehmen; edilgen/aktif anlamlar ve üslup. Das Problem wurde zur Sprache gebracht. → Sorun gündeme getirildi. |
| C1-14 | Komplexe Konnektoren / Karmaşık bağlayıcılar | B2-28,B2-25 | insofern, zumal, indessen, demgegenüber, mithin; bağlam ve nüans. Wir sollten gehen, zumal es schon spät ist. → Üstelik geç olduğu için gitmeliyiz. |
| C1-15 | Restriktion und Ausnahme / Sınırlama ve istisna | B2-21,C1-14 | soweit, sofern, es sei denn, außer wenn, insofern als. Ich komme morgen, es sei denn, ich werde krank. → Hasta olmadığım sürece yarın geleceğim. |
| C1-16 | Weiterführende Relativsätze / Tüm cümleye gönderme yapan ilgi cümlesi | B2-18,B2-28 | was, weshalb, wodurch; önermeye gönderim. Er kam zu spät, was mich ärgerte. → Geç geldi; bu beni kızdırdı. |
| C1-17 | Uneingeleitete Nebensätze / Bağlaçsız yan cümleler | B1-17,B2-03 | V1 koşul, V2 aktarılan içerik; yazılı kayıt. Sollte es regnen, bleiben wir hier. → Yağmur yağarsa burada kalacağız. |
| C1-18 | Attributsätze und Appositionen / Niteleyici cümle ve açıklayıcı öbek | B2-17,C1-02 | die Frage, ob; die Tatsache, dass; isim appositionu ve hâl. Die Frage, ob wir teilnehmen, ist noch offen. → Katılıp katılmayacağımız henüz belli değil. |
| C1-19 | Topologische Felder / Cümle alanları modeli | B2-27,C1-08 | Vorfeld, linke/rechte Klammer, Mittelfeld, Nachfeld; V1/V2/V-final. Den Bericht hat sie gestern fertiggestellt. → Raporu dün tamamladı. |
| C1-20 | Informationsstruktur und Thema-Rhema / Bilgi yapısı | C1-19,C1-12 | Bilinen/yeni bilgi ve vurgu; nötr/işaretli kelime dizimi. Diesen Antrag hat gestern niemand bearbeitet. → Bu başvuruyla dün kimse ilgilenmedi. |
| C1-21 | Links- und Rechtsversetzung / Sola-sağa ayırma | C1-19,C1-20 | Özellikle konuşmada gönderim; standart yazı ayrımı. Den Herrn, den kenne ich schon. → O beyi, onu zaten tanıyorum. |
| C1-22 | Ellipsen und Koordination / Eksiltili yapılar ve sıralama | B1-26,C1-19 | Ortak öğenin düşmesi, paralellik ve anlam bütünlüğü. Ich nehme Kaffee, sie Tee. → Ben kahve, o çay alıyor. |
| C1-23 | Textkohäsion und Referenz / Metinsel bağlaşıklık ve gönderim | B2-28,C1-16 | Anaphora, zamir, bağlama sözcüğü, tekrar ve açık referans. Die Leitung prüfte den Vorschlag. Dieser wurde später angenommen. → Yönetim öneriyi inceledi. Öneri daha sonra kabul edildi. |
| C1-24 | Registergerechte Grammatik / İletişim durumuna uygun gramer | C1-01,C1-11,C1-23 | Konuşma/yazı, samimi/resmî, akademik/iş dili; açık ve doğal alternatifler. Hiermit bestätige ich den Erhalt Ihrer Nachricht. → Mesajınızı aldığımı bildiririm. |
| C1-25 | Grammatische Mehrdeutigkeit / Gramer kaynaklı anlam belirsizliği | C1-12,C1-18,C1-20 | Zamir göndergesi, bağlanma ve olumsuzluk kapsamı; netleştirme. Ich sah den Mann mit dem Fernglas. → Adamı dürbünle gördüm / dürbünlü adamı gördüm. |

## 9. C2 — bütünleşik ustalık ve redaksiyon

> **Arşiv (v111):** C2 seviyesi uygulamadan tamamen kaldırıldı (konu listesi, dersler, soru bankası). Bu bölüm yalnız müfredat belgesi olarak duruyor; katalog derlemesi C2 satırlarını okumaz.

Bu bölüm yeni zorunlu gramer yapıları listesi değildir. C1 ve önceki seviyelerden gelen yapıları çok farklı metinlerde doğru, esnek ve amaçla uyumlu kullanmayı hedefleyen ileri uygulama üniteleridir. Stil tercihi, bölgesel varyant ve gerçek hata birbirinden ayrılmalıdır.

| ID | Almanca / Türkçe konu | Ön koşul | Alt konular ve hedef örnek (DE → TR) |
|---|---|---|---|
| C2-01 | Präzise Tempus- und Aspektwahl / Zaman ve görünüşte hassas seçim | B2-01,B2-26,C1-10 | Anlatım zamanı, geriye bakış, tamamlanmışlık ve tahmin. Er wird davon erfahren haben. → Bundan haberdar olmuş olmalı. |
| C2-02 | Modus, Evidentialität und Distanzierung / Kip, bilgi kaynağı ve mesafe | C1-06,C1-10,C1-07 | Aktarımın kime ait olduğunun belirsizleşmemesi; çıkarım ve iddia ayrımı. Er will davon nichts gewusst haben. → Bundan hiçbir şey bilmediğini iddia ediyor. |
| C2-03 | Valenz und Alternationsmuster / Fiil valansı ve yapı dönüşümleri | B1-27,C1-09,C1-05 | Aktif/edilgen, nesne ve edat ilişkisi; aynı anlamı taşıyan alternatiflerin sınırları. Das Vorhaben scheitert an fehlenden Mitteln. → Girişim kaynak yetersizliği nedeniyle başarısız oluyor. |
| C2-04 | Semantische Rollen und Perspektivierung / Anlamsal roller ve bakış açısı | C2-03,B2-08 | Fail, etkilenen öğe, araç, alıcı ve arka planlama. Das Fenster wurde durch den Sturm beschädigt. → Pencere fırtına nedeniyle hasar gördü. |
| C2-05 | Attributdichte und Lesbarkeit / Niteleme yoğunluğu ve okunabilirlik | C1-02,C1-03,C1-04 | Uzun isim öbeklerini yeniden kurma; anlamı koruyarak sadeleştirme. Die zur Prüfung vorgelegten Unterlagen sind vollständig. → İncelemeye sunulan belgeler eksiksiz. |
| C2-06 | Komplexe hypotaktische und parataktische Strukturen / Yan ve ana cümle ağları | C1-14,C1-17,C1-19 | Cümle iç içeliği, işlem yükü ve bağlantı; alternatif düzen. Was zunächst als Vorteil erschien, erwies sich später als Nachteil. → Başta avantaj gibi görünen şey sonradan dezavantaj çıktı. |
| C2-07 | Feinabstimmung von Konnektoren / Bağlayıcıların ince anlam farkları | C1-14,C1-15,C1-23 | zumal, mithin, allerdings, gleichwohl, wohingegen; mantıksal ilişki. Der Einwand ist berechtigt; gleichwohl bleibt die Entscheidung bestehen. → İtiraz haklı; buna rağmen karar geçerliliğini koruyor. |
| C2-08 | Fokus, Implikatur und Wortstellung / Odak, örtük anlam ve dizilim | C1-20,C1-12,C1-25 | Odağa göre çıkarım; sözdizimi ve prozodi etkileşimi. Nicht einmal er hat widersprochen. → O bile itiraz etmedi. |
| C2-09 | Grammatische und stilistische Variation / Gramer ve üslup değişkenliği | C1-24,C1-21 | Almanya, Avusturya, İsviçre standart varyantları, gündelik/standart ayrımı; gerçek hata olmayan varyantlar. Ich bin dort gesessen. → Orada oturdum (güney Almanca bölgesindeki yardımcı fiil kullanımı; diğer yaygın standart biçim: Ich habe dort gesessen). |
| C2-10 | Textsortengerechte Umformulierungen / Metin türüne uygun yeniden yazım | C1-01,C1-24,C2-05 | Resmî yazı, görüş, rapor, haber, gündelik ifade; anlamı koruma. Wir bitten um Rückmeldung bis Freitag. → Cumaya kadar geri dönüş rica ediyoruz. |
| C2-11 | Diskurskohärenz und Referenzkontrolle / Metin tutarlılığı | C1-23,C2-06 | Uzun metinde gönderim, zaman ve argüman bağlantısı; belirsiz zamirleri giderme. Die Anfrage blieb unbeantwortet; daraufhin wandte sich die Kundin erneut an uns. → Talep yanıtsız kaldı; bunun üzerine müşteri yeniden bize başvurdu. |
| C2-12 | Fehlerdiagnose und Lektorat / Hata teşhisi ve redaksiyon | C1-25,C2-03,C2-10 | Hata türünü açıklama, tek bir stil tercihini mutlak kural yapmama, noktalama. Wegen des Wetters fiel die Veranstaltung aus. → Hava nedeniyle etkinlik iptal edildi (standart Genitiv örneği). |
| C2-13 | Integrierte Grammatikproduktion / Bütünleşik gramer üretimi | C2-02,C2-07,C2-11 | Aynı içeriği sözlü, yazılı ve resmî şekilde yeniden üretme; kişisel düzeltme. Hätte man früher reagiert, ließe sich der Schaden womöglich begrenzen. → Daha erken tepki verilseydi zararı sınırlandırmak belki mümkün olurdu. |
| C2-14 | Selbstkorrektur und begründete Sprachwahl / Öz düzeltme ve gerekçeli yapı seçimi | C2-12,C2-13 | Metin karşılaştırma, dilbilgisi gerekçesi, anlam ve üslup değerlendirmesi. Ob dies tatsächlich zutrifft, bleibt zu prüfen. → Bunun gerçekten doğru olup olmadığı henüz incelenmeli. |

## 10. Uygulama veri sözleşmesi

Satzheft'in gerçek şeması bu belge hazırlanırken görülmedi. Aşağıdaki önerilen kanonik veri modeli; mevcut depodaki isimler farklı ise uyum katmanı geliştir.

### Katalog

Her tablo satırı bir `CurriculumTopic` kaydıdır:
- `id`: benzersiz ve kalıcı (A1-01 ... C2-14)
- `level`: A1/A2/B1/B2/C1/C2; `order`: seviyedeki sıra
- `titleDe`, `titleTr`, `category`: verb, noun, case, pronoun, adjective, preposition, syntax, clause, tense, modality, cohesion, style
- `prerequisiteIds`: geçerli ID listesi; kendi ID'si ve döngü yasak
- `subtopics`, `objectivesTr`, `exampleDe`, `exampleTr`
- `levelBasis`: `satzheft_proposed`; CEFR/BAMF normuyla karıştırma.
- `learningStage`: intro / systematic / consolidation / mastery
- `relatedTopicIds`: sonraki ya da önceki ilişkili konular; ön koşul değildir.
- `sourceRefs`: her kayıt için gerçekten incelemeye dayalı kaynak ID'leri ve kapsamı (ör. `framework`, `rule`, `level_comparison`). Satırın seviye ataması için kaynak özel olarak kanıt sunmuyorsa `level_confirmed` yazma.
- `status`: planned / draft / reviewed / published; `reviewed` yalnız gerçekten içerik incelemesi tamamlandıysa, `published` yalnız bütün zorunlu alanlar ve kalite kontrolleri geçtiyse.
- `contentVersion`: içerikte anlamlı düzeltme için artan tam sayı.

### Ders içeriği

Her konu için ayrı modüler kayıt önerilir. Başlangıç, anlatım, karşılaştırma, pratik ve tekrar arasında mantıklı sıra kur. Zor bir konuyu 5–15 dakikalık alt derslere ayır. Aşağıdaki asgari içerik standardı ürün hedefidir; katalog satırları tam ders yerine geçmez.

| Alan | Yayına hazır ders standardı |
|---|---|
| learningGoals | 2–4 ölçülebilir öğrenme hedefi |
| rules | Türkçe açıklama, Almanca terim, doğru yapı/formül, sınırlar ve gerekli istisnalar |
| tables | Gerektiğinde çekim tablosu; yalnız konunun gerektirdiği hâl/kip/zaman; mobilde okunabilir |
| examples | En az 8 farklı özgün Almanca cümle; Türkçe doğal çeviri ve hedef yapı analizi; kolaydan zora |
| contrasts | Karıştırılan yapılara en az 2 karşılaştırma; ör. obwohl/trotzdem, Perfekt/Präteritum |
| commonErrors | En az 3 gerçek öğrenci hatası; yanlış/doğru/ Türkçe neden; doğal ama farklı varyantları hata sayma |
| memoryAids | Türkçe konuşana uygun kısa hatırlatıcı; komik hikâye veya zihinsel görsel; ses benzetmesi gerçek telaffuz diye sunulmaz |
| practice | En az 12 özgün etkileşimli soru; türler hedefe uygun seçilir |
| production | En az 2 konuşma/yazma görevinden oluşan açık uçlu pratik ve örnek cevap |
| review | En az 4 aralıklı tekrar kartı; tanıma, hatırlama, üretim ve karşılaştırma |
| sources | İncelenmiş gramer kuralı kaynakları, erişim tarihi, ilgili bölüm |
| assessment | Çözüm, açıklama, kabul edilen alternatifler; yanlış cevapların nedenleri |

A1/A2'de kısa cümle ve günlük durumlar ile Türkçe açıklama ağırlıklı ilerle. B1/B2'de karşılaştırma, kısa paragraf ve iş/günlük hayat görevleri ekle. C1/C2'de cümle/metin yeniden yazımına, üslup ve anlam farklılıklarına öncelik ver.

### Örnek JSON — tek bir pilot ders kaydı (tam dersten kısaltılmış şema örneği)

Aşağıdaki veri JSON olarak geçerlidir; bilerek kısaltılmıştır ve yayın için gereken sayısal içerik eşiğini karşılamaz. `status=draft` bırakılmıştır. Bu örneği dilbilgisi kaynağı doğrulanmış tam ders gibi gösterme; tam ders yazılırken IDS'deki ilgili alt sayfa ayrıca kontrol edilsin.

```json
{
  "schemaVersion": 1,
  "id": "B1-25",
  "level": "B1",
  "order": 25,
  "titleDe": "Konzessivsätze mit obwohl und obgleich",
  "titleTr": "Ödünleme yan cümleleri: obwohl ve obgleich",
  "category": "clause",
  "levelBasis": "satzheft_proposed",
  "learningStage": "systematic",
  "status": "draft",
  "contentVersion": 1,
  "prerequisiteIds": ["A2-21", "A2-26"],
  "relatedTopicIds": ["B2-22", "B2-25"],
  "subtopics": ["obwohl", "obgleich", "trotzdem", "Verbendstellung", "Verbzweitstellung"],
  "objectivesTr": [
    "Beklenene rağmen gerçekleşen durumu obwohl ile ifade eder.",
    "obwohl yan cümlesi ile trotzdem kullanılan ana cümleyi ayırt eder."
  ],
  "rules": [
    {
      "explanationTr": "obwohl bir yan cümle başlatır. Basit yapıda çekimli fiil yan cümlenin sonunda bulunur.",
      "formula": "Obwohl + Subjekt + ... + finites Verb, finites Verb + Subjekt + ... .",
      "noteTr": "Yan cümle önce gelirse ana cümlenin çekimli fiili virgülden hemen sonra gelir."
    },
    {
      "explanationTr": "trotzdem ana cümlede kullanılan bir bağlayıcı zarftır. Cümlenin ilk öğesiyse çekimli fiil ikinci öğedir.",
      "formula": "Hauptsatz. Trotzdem + finites Verb + Subjekt + ... .",
      "noteTr": "obwohl ile trotzdem aynı kelime dizimine sahip değildir."
    }
  ],
  "examples": [
    {
      "de": "Obwohl ich müde bin, lerne ich Deutsch.",
      "tr": "Yorgun olmama rağmen Almanca öğreniyorum.",
      "analysisTr": "bin yan cümlenin sonunda; lerne ana cümlenin çekimli fiilidir."
    },
    {
      "de": "Ich bin müde. Trotzdem lerne ich Deutsch.",
      "tr": "Yorgunum. Buna rağmen Almanca öğreniyorum.",
      "analysisTr": "Trotzdem ilk öğe, lerne ikinci öğedir."
    },
    {
      "de": "Sie geht spazieren, obwohl es regnet.",
      "tr": "Yağmur yağmasına rağmen yürüyüşe çıkıyor.",
      "analysisTr": "Yan cümle ana cümleden sonra geliyor; regnet yan cümleyi kapatıyor."
    }
  ],
  "commonErrors": [
    {
      "wrong": "Obwohl ich bin müde, lerne ich.",
      "correct": "Obwohl ich müde bin, lerne ich.",
      "explanationTr": "obwohl ile başlayan basit yan cümlede çekimli fiil sonda olmalıdır."
    },
    {
      "wrong": "Obwohl ich müde bin, ich lerne.",
      "correct": "Obwohl ich müde bin, lerne ich.",
      "explanationTr": "Öne alınan yan cümle ana cümlenin ilk öğesidir; lerne hemen sonra gelir."
    },
    {
      "wrong": "Trotzdem ich lerne Deutsch.",
      "correct": "Trotzdem lerne ich Deutsch.",
      "explanationTr": "trotzdem ilk öğe olduğunda bu bağımsız ana cümlede çekimli fiil ikinci öğedir."
    }
  ],
  "memoryAids": [
    {
      "type": "contrast",
      "textTr": "obwohl, fiili yan cümlenin arkasına götürür; trotzdem, ana cümlenin ikinci yerine çağırır. Bu, tipik basit örnekler için bir hatırlatıcıdır."
    }
  ],
  "practice": [
    {
      "id": "B1-25-Q001",
      "type": "multiple_choice",
      "promptTr": "obwohl ile kurulan standart cümleyi seç.",
      "options": [
        {"id": "a", "text": "Obwohl es regnet, gehen wir raus."},
        {"id": "b", "text": "Obwohl regnet es, gehen wir raus."},
        {"id": "c", "text": "Obwohl es regnet, wir gehen raus."}
      ],
      "correctOptionIds": ["a"],
      "explanationTr": "regnet yan cümlede sonda, gehen ana cümlede çekimli fiil olarak hemen virgülden sonra gelir.",
      "optionFeedbackTr": {
        "b": "Yan cümlede regnet sona gitmelidir.",
        "c": "Ana cümlede gehen öznenin önünde olmalıdır."
      }
    },
    {
      "id": "B1-25-Q002",
      "type": "transform",
      "promptTr": "Ich bin müde. Trotzdem lerne ich Deutsch. cümlelerini obwohl ile tek cümle yap.",
      "acceptedAnswers": [
        "Obwohl ich müde bin, lerne ich Deutsch.",
        "Ich lerne Deutsch, obwohl ich müde bin."
      ],
      "explanationTr": "Her iki sıra da standart ve bu bağlamda aynı temel anlama sahiptir."
    }
  ],
  "production": [
    {
      "id": "B1-25-P001",
      "type": "speaking",
      "promptTr": "İşte yorgun olduğun hâlde bir görevi bitirdiğini obwohl ile anlat.",
      "sampleDe": "Obwohl ich müde war, habe ich meine Arbeit beendet.",
      "sampleTr": "Yorgun olmama rağmen işimi bitirdim.",
      "rubric": ["obwohl ile doğru yan cümle", "ana cümlede fiil konumu", "anlaşılır anlam"]
    }
  ],
  "review": [
    {"id": "B1-25-R001", "frontTr": "Yağmur yağmasına rağmen dışarı çıkıyoruz.", "backDe": "Obwohl es regnet, gehen wir raus."}
  ],
  "sourceRefs": [
    {"sourceId": "GER", "scope": "framework", "locator": "Grammatical accuracy", "checkedOn": "2026-12-24"},
    {"sourceId": "IDS", "scope": "rule_reference_to_check", "locator": "Systematische Grammatik — ilgili ayrıntılı madde henüz kontrol edilmeli", "checkedOn": "2026-12-24"}
  ],
  "reviewStatus": {"automated": "pending", "linguistic": "pending", "pedagogical": "pending"}
}
```

## 11. Ders ve alıştırma tasarım kuralları

- Türkçe çeviriyi doğal yaz, Almanca yapıdan önemli anlamı (zaman, ihtimal, nezaket, olumsuzluk vb.) kaybetme. Almanca cümleyi yalnız Türkçe kelime dizimine göre üretme. Artikel, çoğul, edat + hâl, fiil valansı, Almanca yazım ve noktalama kontrol edilsin.
- Kuralları önce temel kullanım, sonra sınır ve istisnalar olarak sırala. Başlangıç seviyesinde ileri istisnaları gereksiz yere ezberletme; ama temel kuralı mutlak ve yanlış ifade etme.
- Özgün örnekler, kullanıcının yaşayabileceği durumları kapsasın: alışveriş, ev, komşuluk, işe başlama, iş yeri, paket teslimatı, toplu taşıma, randevu, okul, resmi yazışma. C1/C2'de akademik ve profesyonel bağlam çeşitlenmeli. Gerçek kurum prosedürü, yasa, sağlık veya mali bilgi aktaran metni kaynaklandır; doğrulanmayan olguyu ders içeriğine sokma.
- Soru türleri: çoktan seçmeli, boşluk doldurma, cümle kurma, dönüşüm, hata düzeltme, kısa çeviri, serbest üretim. Aynı kuralı farklı türle sınayan ikinci soru yeni bir bağlamda olsun.
- Çoktan seçmeli soruda tek doğru hedefleniyorsa tüm diğer seçenekler bağlam içinde açıkça yanlış olmalı. Birden fazla doğru varsa soru bunu baştan ifade etmeli. Boşluk doldurmada zaman/kişi/bağlam ipucu ver. Öğrenen tam doğru alternatif söylediğinde ezbere anahtara eşit değil diye reddetme.
- Yazılı cevapta UTF-8/NFC, boşluk ve noktalama normalleştirme politikası açık olsun. Her şeyi otomatik olarak küçük harfe dönüştürme; Sie/sie ve isimlerin büyük harfi anlam/yazım açısından önemlidir. ae/oe/ue gibi klavye alternatifleri ayrı erişilebilirlik seçeneği olarak değerlendirilsin; standart yazım geribildirimi verilsin. Gramer hatasıyla yazım hatasını ayır. Açık uçlu üretim otomatik olarak tek anahtar üzerinden puanlanmasın.
- Konuşma görevi bir soru/bir yanıt şeklinde ilerleyebilir; kullanıcının iki temel hatası Türkçe açıklanabilir. Ses tanıma varsa metin hatası ile telaffuz hatasını ayır, belirsiz transkripsiyonu kesin hata sayma.
- Hafıza tekniği için Türkçe ses benzetmesi yapıldığında gerçek Almanca telaffuzu bozma. Görsel üretim promptu gerekiyorsa İngilizce, özgün, dersin hedefini gösteren, yazısız ve lisans ihlali içermeyen prompt kullan. Her görsel zorunlu değildir.
- Flashcard tekrar planı örneği: ilk oturumda hatırlama, 1, 3, 7, 14, 30 gün önerisi; doğru/yanlış ve güven derecesiyle uyarlanabilir. Bu takvim Satzheft ürün kararıdır ve herkese en iyi bilimsel aralık iddiası değildir. Mevcut tekrar motoru varsa onu koru/uyarla.
- Quiz başarı yüzdesi sadece uygulama içi konu ustalığıdır. Goethe, DTZ veya GER resmî puan/sertifika karşılığı olarak gösterilmemeli. Sınav modları kendi resmî biçimleri ve güncel kaynaklarıyla ayrı tutulur.

## 12. Önceki denetimde görülen hata tipleri için regresyon kontrol listesi

Bu örnekler eski v79 denetiminden uyarlanmıştır; güncel projede hatanın hâlâ olup olmadığını test et.

- [ ] Çoğul artikel: die (Nom./Akk.), den (Dat.), der (Gen.); Dativ çoğulda uygun -n ve istisnalar.
- [ ] Meslek adında sıklıkla artikelsiz kullanım, ama nitelemeli/başka bağlamda artikel mümkün: Ich bin Ärztin / Sie ist eine sehr gute Ärztin.
- [ ] Wechselpräpositionen: hareket var/yok şeklinde hatalı genelleme yapma. Ich laufe im Park vs. Ich laufe in den Park; konum ve hedef ayrımı.
- [ ] damit aynı veya farklı özneyle mümkün; um ... zu'da örtük öznenin kontrolünü açıkla.
- [ ] möchte için doğrulanmamış mastar ve Futur I üretme; mögen/wollen/möchten ilişkisini ayrı anlam ve yapı olarak açıkla.
- [ ] Perfekt yardımcı fiili anlam ve fiil kullanımına bağlı olabilir: Wir sind ausgezogen / Ich habe die Jacke ausgezogen.
- [ ] Dönüşlü fiillerin çekim özetinde zamiri unutma: freut sich, freute sich, hat sich gefreut.
- [ ] spazieren gehen gibi iki sözcüklü fiil birliklerini ayrılabilir ön ek sanma: ist spazieren gegangen, spazieren zu gehen.
- [ ] Güçlü, zayıf, karma ve modal/düzensiz fiilleri farklı sınıflandır; her güçlü fiilin Präsens'te kök ünlüsü değişmez.
- [ ] Futur II öğretiliyorsa fiil çekim aracındaki gösterim ve istisnalar tutarlı olsun: Er wird angekommen sein / Er wird sich gefreut haben.
- [ ] Modal fiillerin başka fiille Perfekt kullanımında Ersatzinfinitiv: Ich habe arbeiten müssen. Yan cümlede: weil ich habe arbeiten müssen.
- [ ] Yan cümlede basit V-final kuralı ileri seviyede Ersatzinfinitiv gibi istisnalarla genişletilsin.
- [ ] Präteritum ve Perfekt seçimi anlatım bağlamına göre değişir; her boşluğa geçmişte yalnız tek zaman sığacağı varsayımı yapma.
- [ ] Konjunktiv II yalnız würde + Inf. değildir: wäre, hätte, käme, gäbe, wüsste.
- [ ] die Stadt, in der ich wohne standart öğretim örneği; bölgesel veya konuşma dili biçimlerini uygun etiketle.
- [ ] Çoktan seçmeli soruda Können Sie ... ve Könnten Sie ... ikisi de mümkünse hedef kipi açıkça belirt. Der Brief wird/wurde ... seçeneği varsa zaman ipucu ver.
- [ ] Zarf diziliminde anlamsal olarak doğru ama daha az nötr sözcük sırasını otomatik olarak dilbilgisi hatası ilan etme.
- [ ] Serbest ve çeviri biçimindeki sorularda yaygın anlamca eşdeğer yanıtları kabul et; ayrı yazım geribildirimi sun.
- [ ] Sınav puanı, kullanılan bağlaç adedinden otomatik hesaplanmaz. Görev, anlaşılabilirlik, tutarlılık ve ilgili sınavın resmî ölçütleri ayrıdır.

## 13. Uygulama ekranları

Mevcut Satzheft arayüzü korunmalı; yeni ekranlar gerçek mevcut tasarım sistemine uyarlanmalı.

1. **Gramer ana sayfası:** A1/A2/B1/B2/C1/C2 seviyeleri, yayımlanmış konu sayısı, tamamlanan konu sayısı, devam et ve arama. Ders sayısını kaynak veriden hesapla; sabit sayı yazma.
2. **Konu listesi:** DE ve TR başlık, tamamlanma durumu, önerilen sıra, ön koşul, zorlandığım konular. İlerleme engeli yerine ön koşul önerisi; kullanıcı tekrar veya ileri konuya erişebilsin.
3. **Ders görünümü:** Kısa hedef → açıklama → örnekler → varsa tablo → karşılaştırma → sık hata → pratik → konuşma/yazma → tekrar. Her örneğin Almanca ve Türkçe çevirisi birbirine bağlı olsun. İsteğe göre Türkçe çeviri aç/kapat.
4. **Pratik görünümü:** Sorunun hedefi, sadece gerekli giriş/seçenekler, anında açıklamalı geribildirim; sonraki soruya geçme. Soruyu görmeden cevabı gösterme. Hataları konu ID'si ile eşleştir.
5. **Tekrar ekranı:** Bugün çalışılacak kartlar; yeni/tekrar; yanlış yapılan yapıların filtrelenmesi. Kullanıcı ilerlemesi cihazlar arası senkronize ediliyorsa mevcut mekanizmayı koru.
6. **Kaynak ve içerik hatası bildirimi:** Her yayımlanmış dersin kaynak ve güncelleme bilgisi ile erişilebilir hata bildirim yolu. Kullanıcıdan gereksiz kişisel veri isteme.
7. **Erişilebilirlik:** Mobil 360 px genişlikte yatay taşma olmaması (geniş tablo kendi alanında kaydırılabilir), yeterli kontrast, metin büyütme, klavye/ekran okuyucu desteği, odak yönetimi, düğmelerin anlamlı etiketleri. Çeviri/örnek birlikleri yalnız renkle ayırt edilmesin.

## 14. Teknik geçiş ve test protokolü

### Aşama 1 — denetim ve katalog
- Mevcut şemayı tespit et. Önerilen müfredat tablolarını geçerli JSON veya projenin mevcut veri biçiminde, kaynak ID ve sürümle temsil et. Aynı konu ID'si için tek kanonik kayıt olsun.
- Seviye ve konu ID değişiklikleri için eşleme üret. Eski kayıtları, ilerlemeyi ve kullanıcı notlarını silmeden yeni görünümde ilişkilendir.
- Katalog + testleri üret; katalogdaki bütün ID'ler bulunmalı. Henüz yazılmamış dersler planned olarak kalmalı, gerekiyorsa kullanıcı görünümünden gizlenmeli.

### Aşama 2 — pilot
Öncelikle farklı yapı tiplerini temsil eden şu dersleri tam içerikle hazırla veya mevcut içeriği bu standarda getir: A1-12, A2-11, A2-21, B1-13, B1-25, B2-11, B2-16, C1-04, C2-10. Bunları önce doğrula. Çalışan örnek şema/arayüz/test oluşturduktan sonra genişlet.

### Aşama 3 — kademeli yayın
- A1'den başlayıp A2, B1, B2, C1, C2 sırasıyla konu konu geliştirmeyi sürdür. Kullanıcı özellikle B1 istiyorsa ön koşulları karşılayarak o düzeye öncelik verilebilir.
- Her parti için test, dil incelemesi ve fark raporu çıkar. Büyük bir üretim sürecinde henüz kontrol edilmeyen kayıtları published yapma. Bir oturumda mümkün olan kapsamı tamamla, eksikleri ID listesiyle bildir.
- Eski ders içeriği kaliteli ise değiştirmek yerine geliştir; mevcut soru bankasının kapsamını ve hedef düzeyini yeniden değerlendir.

### Otomatik testler: zorunlu
- Katalogdaki her ID bir kez bulunuyor; order aralıkları boşluksuz; seviye enum geçerli; bilinmeyen ID yok; ön koşul grafiği döngüsüz; ön koşullar ilgili konudan önce.
- Bütün ders kayıtlarında gereken alanlar, boş olmayan DE/TR metin, tutarlı UTF-8 ve konu ID'si; tüm published dersler asgari içerik eşiklerini karşılıyor.
- Her soru ID benzersiz; seçenek kimliği benzersiz; doğru seçenekler mevcut; tek doğru türde tek anahtar; acceptedAnswers boş değil; gramer değerlendirme ve yazım değerlendirme politikaları testli.
- Örneklerin ve alıştırmaların konu ve seviye eşleşmesi kontrol raporunda yer alıyor; otomatik testin dilbilgisel doğruluğu tek başına kanıtlamadığı açıkça belirtiliyor.
- Çekim motoru, yardımcı fiil, dönüşlü zamir, ayrılabilir fiil ve Ersatzinfinitiv regresyon testleri; eski denetimin bilinen vaka listesi.
- Mevcut hikâyeler, sözlük, soru bankası, sınav rehberi, geçmiş verisi ve PWA açılışı için duman testleri.
- Çevrimdışı önbellekte eski/yeni içerik dosyalarının karışmasını önle. Mevcut SW sürüm stratejisini tespit et ve gerekli cache bump/migration uygula; çevrimdışı ve tekrar çevrimiçi açılışı test et.
- Mevcut ilerleme verisi örneğiyle migration öncesi/sonrası aynı tamamlanma, favori ve yanlış soru kayıtları korunuyor; yeniden açılışta devam edilebiliyor.
- Mobil ve masaüstü tarayıcıda en az bir A düzeyi, bir B düzeyi ve bir C düzeyi dersini aç, alıştırma çöz, tekrar ekle, ekranı yeniden yükle ve geri dön. C düzeyi pilot taslak ise geliştirme test görünümünde doğrula.
- Erişilebilen test komutlarını gerçekten çalıştır. Sonuçlarını PASS/FAIL/SKIPPED olarak, komut ve gerekçeyle raporla. Gerçek Android cihaz testi yapılmadıysa APK uyumluluğu doğrulanmış deme.

### Dilsel ve pedagojik inceleme: otomasyonla karıştırma
- Almanca kural, örnek, çeviri ve cevap anahtarlarını ayrı ayrı kontrol et.
- Aynı düzeydeki kelime ve yapı yükünü değerlendir; daha ileri yapı sadece gerekli örnekse açıklama ekle.
- Yayın öncesinde ikinci bağımsız dil incelemesi önerilir; insan uzman kontrolü yapılmadıysa bunu açıkça belirt.
- Kaynak bağlantısı ve ilgili bölümün iddiayı desteklediğini kontrol et; kontrollü lisans ve kaynak kullanımı. Oluşturulan içeriği kaynak metinlerle karıştırma.

### Kabul kriterleri ve Claude Code kapanış raporu

Aşağıdaki tabloyu gerçek sonuçlarla doldur ve projedeki değişen dosyaları listele:

| Ölçüt | Sonuç |
|---|---|
| Müfredat ID kapsama oranı | Gerçek mevcut/toplam |
| Mevcut ders eşleştirmesi: reuse/revise/split/merge/new | Sayılar |
| Seviyeye göre published/draft/planned | A1, A2, B1, B2, C1, C2 |
| Pilot derslerin içerik ve soru doğrulaması | Her ID için sonuç |
| Otomatik testler ve regresyon | PASS/FAIL/SKIPPED |
| Dil incelemesi / kaynak kontrolü / varsa insan incelemesi | Ayrı sonuçlar |
| İlerleme ve önceki içeriğin korunması | Kanıt/test |
| Mobil görünüm, PWA, çevrimdışı, APK | Ayrı sonuçlar |
| Kalan işler | Eksik konu ID'leri, gerekçe, öncelik |

Kullanıcıya tamamlandığı iddia edilen kapsam ile gerçekten tamamlanan kapsamı ayrı göster. Katalog oluşturmakla 158 tam ders hazırlamak aynı iş değildir. Kullanıcıya eksik kayıtların listesini ver; gerçek test edilmemiş APK'yı veya yayınlanmamış içeriği tamamlanmış sayma.

