# Claude gramer düzeltme raporu (v145 dış denetimi)

Tarih: 2026-12-26 · Temel: v145 (`main` 39980e7) · Girdi: `denetim/dis_denetim_v145/` (denetim raporu, bulgu JSON'u, Claude Code talimatı).

> Bu çalışma bir yapay zekâ (Claude Code) değerlendirmesidir. Hiçbir değişiklik bir insan öğretmen tarafından onaylanmamıştır. Uygulamadaki dersler hâlâ "taslak · insan incelemesi: yapılmadı" olarak işaretlidir. Testlerin geçmesi içeriğin hatasız olduğu anlamına gelmez.

Bu değişiklikler yalnız yerel daldadır: push, GitHub Pages yayını ya da APK yapılmadı.

## 1. Özet

| Öncelik | Bulgu | fixed | already_fixed | needs_review | not_applicable |
|---|---|---|---|---|---|
| P0 | 20 | 20 | 0 | 0 | 0 |
| P1 | 68 | 68 | 0 | 0 | 0 |
| P2 | 31 | 30 | 1 | 0 | 0 |
| **Toplam** | **119** | **118** | **1** | **0** | **0** |

- Kısmi durumlar ders bazında `lesson_records` alanında: G-007, G-017, G-032, G-040, G-046, G-047, G-056, G-062, G-067 ve G-073. Bu bulgulardaki bazı dersler zaten doğruydu (already_fixed).
- "fixed" olup açık sorusu kalan 7 kayıt `human_review` alanıyla işaretli (bkz. bölüm 6). Bunlarda asıl hata düzeltildi; kalan ayrıntı öğretmen kararı bekliyor.
- Yeniden taramada 2 yeni bulgu (N-001, N-002) çıktı ve düzeltildi.
- Toplam 310 düzenleme kaydı var. 144 dersin 120'sinde içerik değişti ve bu derslerin `contentVersion` değeri yükseltildi.

## 2. Değişen dosyalar ve alanlar

- `gramer-katalog/kaynak/*.js` (25 dosya): 136 dersin gerçek kaynağı. Kurallar, notlar, örnekler, karşılaştırmalar, sık hatalar, hafıza notları ve soru açıklamaları değişti. Bazı sorularda kabul edilen cevaplar da genişletildi.
- `gramer-katalog/dersler/*.json`: 136 ders `node tools/ders_yaz.js` ile yeniden üretildi. 8 pilot ders (A1-12, A2-11, A2-21, B1-13, B1-25, B2-11, B2-16, C1-04) yalnız JSON olarak tutulduğu için doğrudan düzenlendi.
- `gramer-katalog/kaynak_dogrulama.json`: A2-28 ve B1-34'e Amtliches Regelwerk §73 kaynağı eklendi (grammis rechtschreibung/6203, 2026-12-26'da açılıp okundu).
- `tools/ders_yaz.js` üç noktada değişti:
  - sık hata girdisine isteğe bağlı `kind` alanı (`style` / `context`) eklendi;
  - dış kaynaklara kendi kontrol tarihleri eklendi;
  - yeniden üretimde ZUM alıştırma alanı korunuyor.
- `index.html`: `kind` alanı olan sık hatalar kırmızı ✗ ve üstü çizili yazıyla gösterilmiyor. Yerine nötr bir etiket çıkıyor: "Gramer hatası değil, daha az doğal" ya da "… bu anlama uymuyor". Arayüz başka hiçbir yerde değişmedi.
- `tests/gramer-dersler.test.js`: `kind` değeri ve REGELWERK kaynak biçimi doğrulanıyor.
- Proje komutlarıyla yeniden üretilen dosyalar: `gramerdersler_*.js`, `sorudizin.js`, `soru-bankasi/ISTATISTIK.md` ve `denetim/Satzheft_Gramer_Denetim_*.json` ile `denetim/sayilar.json` (A1–C1 denetim çıktısı).
- Yeni dosyalar: `denetim/dis_denetim_v145/` (yüklenen 3 dosya), bu rapor ve `denetim/Claude_Gramer_Bulgu_Durumu.json`.

Kimlikler korundu. 144 ders kimliği aynı kaldı; hiçbir soru kimliği ve türü değişmedi. Tek yeni soru A1-17-Q14, dersin sonuna eklendi. Tekrar kartları ve üretim görevlerinin kimlikleri de aynı; bu HEAD ile karşılaştırılarak doğrulandı. İlerleme, favori, SRS ve tamamlanan ders kayıtları bu kimliklere dayandığı için etkilenmez.

## 3. P0 bulguları (önce → sonra, ilk değişiklik)

### G-015 · A1-12 · fixed
- Önce (A1-12 memoryAids[1]): İsmin kendisine -n ekleme.
- Sonra: İsmin kendisi çoğunlukla değişmez (den Tisch, den Mann). Ama bir grup eril isim, zayıf eril isimler, -(e)n alır: der Junge → den Jungen, der Kunde → …
- Gerekçe: P0: Hafıza notu zayıf eril isimlerin -(e)n ekini yasaklıyordu (B1-07 ile çelişki). Not düzeltildi; A1-12 ve A1-13 alıştırma ve örneklerinde zayıf eril isim geçmediği kontrol edildi, çelişen soru yok.

### G-021 · A1-22 · fixed
- Önce (A1-22 memoryAids[0]): du-emri: özneyi ve kişi ekini at, değişmiş kökü koru: du nimmst → Nimm!, du liest → Lies!, du kommst → Komm!
- Sonra: du-emri: özneyi ve kişi ekini at. e → i / ie değişimi korunur: du nimmst → Nimm!, du liest → Lies! a → ä değişimi korunmaz: du fährst → Fahr!, du sch…
- Gerekçe: P0: Hafıza notu "değişmiş kökü koru" diyerek dersin a → ä kuralıyla çelişiyordu. e → i/ie korunur, a → ä korunmaz ayrımı yazıldı. Kural R0, C1 ve X1 zaten doğruydu.

### G-034 · A2-10, A2-12, B1-23, B2-26 · fixed
- Önce (A2-10 rules[2].explanationTr): seit geçmişte başlayıp hâlâ süren durumu anlatır; fiil Präsens'te kalır.
- Sonra: seit bir başlangıç noktası ve o noktadan bu yana geçen süreyi bildirir. Bugün de süren durum için Almancada çoğu zaman Präsens kullanılır (Türkçe '-d…
- Gerekçe: P0: "seit + Präsens; fiil Präsens'te kalır" mutlak kuralı dört derste "bugün de süren durumda çoğu zaman Präsens" olarak sınırlandı; Perfekt (Seit gestern habe ich nichts gegessen / Seit ich angekommen bin …) ve geçmiş bakış (Damals wohnte ich seit …) eklendi. Süren durumu soran alıştırmaların anahtarları (Präsens) bağlamları "hâlâ" dediği için doğru kaldı; Perfekt seçenekleri yalnız "hâlâ oturuyorum" bağlamında yan…

### G-035 · A2-11 · fixed
- Önce (A2-11 memoryAids[1]): Koyma fiilleri (stellen, legen, hängen, setzen) zayıf fiildir ve Akkusativ ister; durum fiilleri (stehen, liegen, hängen, sitzen) güçlü fiildir ve Da…
- Sonra: Koyma fiilleri (stellen, legen, hängen, setzen) bir hedef bildirir, bu yüzden edat Akkusativ alır: Ich lege das Buch auf den Tisch. Durum fiilleri (s…
- Gerekçe: P0: Hafıza kutusu hâli fiil türüne bağlıyor ve R1'deki parkta koşma örneğiyle çelişiyordu. Wo?/Wohin? ölçütü, nesnenin kendi Akkusativ'i ve im Park / in den Park karşıtlığı yazıldı; R0 notu da sınırlandı.

### G-038 · A2-13, B1-29 · fixed
- Önce (A2-13 rules[2].explanationTr): Cümlede başka bir Akkusativ nesne varsa dönüşlü zamir Dativ olur: ich → mir, du → dir; diğerleri aynı.
- Sonra: Sık kalıp: cümlede başka bir Akkusativ nesne varsa dönüşlü zamir çoğunlukla Dativ olur: ich → mir, du → dir; diğerleri aynı. Ama asıl belirleyici fii…
- Gerekçe: P0: "tek nesne → Akkusativ / ikinci nesne → Dativ" mutlak kuralı her iki derste "sık kalıp" olarak sınırlandı; Dativ fiilleri (Ich vertraue mir) ve sich vorstellen anlam çifti eklendi. Soru anahtarları (waschen, putzen gibi kalıp fiiller) bu kalıpla zaten uyumlu.

### G-046 · A2-28, B1-12, B1-34 · fixed
- Önce (A2-28 rules[0].noteTr): "Virgül çoğu zaman isteğe bağlıdır ama okumayı kolaylaştırır. Mastar öbeği es gibi bir gönderme sözcüğüyle duyurulmuşsa ya da öbek bir isme bağlıysa …
- Sonra: "Virgül: zu-mastar başka sözcüklerle genişletilmişse (bir yan cümle gibi) virgülle ayrılır: Ich versuche, früher aufzustehen. Es ist wichtig, pünktli…
- Gerekçe: P0: A2-28 notu ve B1-34 kuralı, karşıtlığı, hedefi ve alt başlığı 2024 resmî kuralına (§ 73 E1, E2, E4) göre yeniden yazıldı: genişletilmiş zu-mastarda virgül zorunlu, tek sözcüklü mastarda isteğe bağlı, çok parçalı yüklemde yok. Eski kurala göre "diğerlerinde isteğe bağlı" diyen B1-34-Q04 yeni kurala göre üç doğru cevaplı hale geliyordu; aynı kimlik ve türde "Hangisinde virgül KONMAZ?" sorusuna çevrildi. Regresyon …

### G-051 · B1-04 · fixed
- Önce (B1-04 rules[0].explanationTr): Eril ve nötr: des / eines + isim-(e)s. Dişil ve çoğul: der / einer + isim (eksiz).
- Sonra: Eril ve nötr: des / eines + isim-(e)s (des Vaters, des Kindes); zayıf eril isimler -(e)n alır: des Studenten (B1-07); birkaç karma isim -ns: des Name…
- Gerekçe: P0: Çoğul belirsiz "einer" hatası kaldırıldı; zayıf eril (-en) ve karma (-ns) Genitiv biçimleri B1-07 ile uyumlu eklendi.

### G-054 · B1-06 · fixed
- Önce (B1-06 memoryAids[1]): Genitiv'de sıfat hep '-en' paltosunu giyer: des alten, der alten, eines alten.
- Sonra: Artikelden sonra Genitiv'de sıfat hep '-en' paltosunu giyer: des alten, der alten, eines alten. Artikelsizse eril/nötr -en (wegen schlechten Wetters)…
- Gerekçe: P0: Hafıza notu R2'deki artikelsiz dişil/çoğul -er kuralıyla çelişiyordu; artikel sonrası ile sınırlandı ve artikelsiz biçimler eklendi.

### G-057 · B1-12 · fixed
- Önce (B1-12 rules[1].noteTr): Özneler farklıysa dass gerekir: Ich hoffe, dass du kommst.
- Sonra: zu-mastarın yazılmayan öznesi ana cümlenin öznesi ya da nesnesi olabilir: Ich hoffe, bald zu kommen (ich). Ich bitte dich, pünktlich zu kommen (du). …
- Gerekçe: P0: "Özneler farklıysa dass / Aynı özne → zu" notu, alt başlık, karşıtlık ve sık hata açıklaması dersin kendi kuralıyla (R1: nesne de olabilir) ve örnekleriyle (Ich bitte Sie, … auszufüllen; Sie hat mir erlaubt, … zu benutzen) uyumlu hale getirildi. Alıştırma anahtarları kontrol edildi: farklı özne bağlamı yalnız hoffen + du sorusunda (dass bekleniyor, doğru).

### G-059 · B1-14 · fixed
- Önce (B1-14 rules[1].noteTr): damit cümlesinde müssen/wollen kullanılmaz; amaç zaten var. können sık görülür.
- Sonra: damit cümlesinde modal fiil anlam gerekiyorsa kullanılabilir: Ich helfe dir, damit du nicht allein arbeiten musst. können çok sık görülür (damit ich …
- Gerekçe: P0: "damit cümlesinde müssen/wollen kullanılmaz" kuralı kaldırıldı; anlam gerekiyorsa modal kullanılabildiği yazıldı ve regresyon cümlesi (Ich helfe dir, damit du nicht allein arbeiten musst.) kural notuna eklendi. Sık hata açıklaması asıl hataya (fiil sırası) çevrildi. Alıştırmalarda damit + müssen'i yanlış sayan soru yok (kontrol edildi).

### G-074 · B2-05 · fixed
- Önce (B2-05 memoryAids[0]): als ob → fiil sonda · als → fiil hemen arkada · fiil hep Konj. II.
- Sonra: als ob → fiil sonda · als → fiil hemen arkada · fiil çoğunlukla Konj. II (güvenli seçim); resmî dilde Konj. I de olur: als ob er krank sei.
- Gerekçe: P0: Hafıza notundaki "fiil hep Konj. II" dersin kendi R2 notuyla (Konj. I de olabilir) çelişiyordu; düzeltildi. Konj. I biçimleri B2-05-Q12 ve Q13'ün kabul edilen cevaplarına eklendi (geçerli cevaplar yanlış sayılmasın). als ob + Indikativ sık hatası zaten "yazı dilinde" etiketli ve konuşmada duyulduğunu söylüyor.

### G-078 · B2-09, C1-10 · fixed
- Önce (B2-09 rules[0].explanationTr): muss (~%90) > dürfte (~%75) > kann/könnte (~%50) ; kann nicht = imkânsız.
- Sonra: muss: güçlü çıkarım (neredeyse eminim); dürfte: ihtiyatlı, muhtemel çıkarım; kann / könnte: olasılık; kann nicht: olanaksızlık çıkarımı. Bu bir sabit…
- Gerekçe: P0: B2-09'daki %90 / %75 / %50 değerleri kaldırıldı (regresyon maddesi); çıkarım dereceleri yüzdesiz yazıldı. C1-10 kuralı ve "kesinlik merdiveni" hafıza notu kesin sıra olmadığı belirtilerek yumuşatıldı. B2-09-Q06 seçenekleri (Muhtemelen evdedir) yüzde içermiyor, değişmedi.

### G-083 · B2-18 · fixed
- Önce (B2-18 rules[0].explanationTr): alles, etwas, nichts, vieles, weniges, das, das Einzige, das Beste (üstünlük) + was. Bütün cümleye gönderme de was.
- Sonra: alles, nichts, vieles, weniges, das, das Einzige, das Beste (üstünlük) + was. etwas'tan sonra was ve das ikisi de olur. Üstünlükten sonra was çok dah…
- Gerekçe: P0: "das Beste, das" kategorik yanlıştan çıkarıldı: kural metni was'ın yaygın/önerilen, das'ın da belgelenmiş olduğunu ve etwas'tan sonra iki biçimin geçerli olduğunu söylüyor; sık hata girdisi "üslup" (style) etiketiyle gösteriliyor; B2-18-Q02 artık das'ı da kabul ediyor. B2-18-Q06 (Nichts, das du sagst …) yanlış işaretli kaldı: nichts/alles sonrası was standart kural; insan denetimi listesine not edildi.
- İnsan denetimi: B2-18-Q06 (Nichts, das du sagst …) yanlış sayılıyor; standart kural nichts + was, ama das belgelenmiş mi öğretmen kararı.

### G-089 · B2-25 · fixed
- Önce (B2-25 commonErrors[2]): "zwecks artikelsiz, tek başına."
- Sonra: "Gramer hatası değil: zwecks Genitiv alır, artikelli kullanım da mümkündür (zwecks der Anmeldung zum Kurs) ama ağır durur. Kısa idari dil: Zwecks Anm…
- Gerekçe: P0: "Zwecks der Anmeldung" gramer hatası olarak gösteriliyordu; sık hata girdisi "üslup" (style) etiketine çevrildi, açıklama ve kural notu artikelli Genitiv'in mümkün olduğunu söylüyor. Alıştırmalarda artikelli zwecks'i yanlış sayan soru yok.

### G-092 · B2-29 · fixed
- Önce (B2-29 rules[2].explanationTr): -nis (das/die), -tum (das), -er (der).
- Sonra: -nis (das Ergebnis / die Erlaubnis), -tum (çoğunlukla das: das Eigentum, das Wachstum; bazıları der: der Reichtum, der Irrtum), -er (kişi ya da araç …
- Gerekçe: P0: "-tum (das)" kuralı aynı satırdaki der Reichtum örneğiyle çelişiyordu; -tum çoğunlukla nötr, bazıları eril (der Reichtum, der Irrtum) olarak düzeltildi. Tablo satırı (das Eigentum) doğru.

### G-095 · C1-02 · fixed
- Önce (C1-02 rules[2].noteTr): Edatın istediği hâl değişmez.
- Sonra: Edat değişirse hâl de değişebilir: sich interessieren für + Akk. → das Interesse an + Dat. / für + Akk.; teilnehmen an + Dat. → die Teilnahme an + Da…
- Gerekçe: P0: C1-02'de "fiilin edatı isimde de kalır / hâl değişmez" kuralı ve "das Interesse für" sık hatası G-080 kapsamında düzeltildi (R2 kural, hafıza notu, X1 açıklaması, Q05 kabul edilen cevaplar an/für); R2 notu edat ve hâl değişimini örnekleyecek biçimde yeniden yazıldı.

### G-105 · C1-10 · fixed
- Önce (C1-10 rules[1].noteTr): Er musste angekommen sein değil: çıkarım şimdi yapılıyor.
- Sonra: Şimdi yapılan çıkarımda Präsens modal: Er muss schon angekommen sein. Geçmiş bir anlatıda o anki çıkarım için Präteritum da doğrudur: Ich sah auf die…
- Gerekçe: P0: "Er musste angekommen sein değil" ifadesi genel hata gibi duruyordu; anlatı geçmişinde epistemik musste'nin doğru olduğu örnekle yazıldı (regresyon maddesi). C1-10 alıştırmalarında musste … sein biçimini yanlış sayan soru yok (kontrol edildi).

### G-112 · C1-19 · fixed
- Önce (C1-19 rules[0].noteTr): Vorfeld'de yalnız bir öğe (bir öbek) bulunur.
- Sonra: Nötr V2 cümlesinde Vorfeld'de bir öğe (bir öbek) bulunur. Birden çok öğe gibi görünen işaretli kullanımlar literatürde vardır (ileri konu).
- Gerekçe: P0: Nominativ öğeyi "nesne" diye adlandıran ifade düzeltildi (özne ve Akkusativ nesne); Vorfeld tek öğe kuralı ve Nachfeld kısıtı "nötr cümle" ile sınırlandı, işaretli kullanımlar ve Rechtsversetzung (C1-21) bağlantısı eklendi. Regresyon "Morgen früh fahre ich …" (tek öbek Vorfeld) bu kuralla geçerli.

### G-115 · C1-22 · fixed
- Önce (C1-22 rules[0].titleTr): "Geriye eksiltme", "İkinci cümlede
- Sonra: "İleriye eksiltme (Vorwärtsellipse)", "İkinci cümlede
- Gerekçe: P0: İleriye/geriye eksiltme adları Almanca terimlere göre ters verilmişti. Kural başlığı, alt başlık, tablo notu, iki örnek analizi, C1-22-Q10 yönergesi ve Q13 açıklaması düzeltildi; Almanca terimler (Vorwärtsellipse / Rückwärtsellipse) parantezle eklendi. Soru kimlikleri ve cevaplar değişmedi.

### G-119 · C1-25 · fixed
- Önce (C1-25 rules[2].formula): Nicht alle sind gekommen. (bazıları geldi)
- Sonra: Nicht alle sind gekommen. (en az biri gelmedi)
- Gerekçe: P0: "Nicht alle … = bazıları geçti" kesin anlam gibi veriliyordu; kural formülü, örnek çevirisi ve analizi, karşıtlık, sık hata girdisi (context etiketi ve belirsizlik açıklaması), dört alıştırmanın Türkçe bağlam notu ve bir tekrar kartı "en az biri geçemedi / hepsi değil" olarak düzeltildi. Cevap anahtarları (Nicht alle …) değişmedi. Regresyon cümlesi: Nicht alle Studenten haben bestanden.

Bütün bulguların tam önce/sonra metinleri `denetim/Claude_Gramer_Bulgu_Durumu.json` dosyasının `changes` alanında.

## 4. Regresyon tablosu (talimattaki maddeler)

| Madde | Durum |
|---|---|
| A2-28 / B1-34 virgül (§73) | Genişletilmiş zu-mastarda virgül zorunlu; tek mastarda isteğe bağlı (Ich versuche(,) abzunehmen); çok parçalı yüklemde virgül yok (Du brauchst nicht zu kommen. Er scheint zu schlafen.). B1-34-Q04 bu kurala göre yeniden kuruldu. |
| Wechselpräpositionen (Wo?/Wohin?) | A2-11: ölçüt fiil değil, anlam (Ich laufe im Park / in den Park). Tarayıcıda kontrol edildi. |
| Vorfeld tek öğe · Ersatzinfinitiv | A1-05 ve B1-30: "Bildirme cümlesinde fiil ikinci". B2-11: Perfekt'te ikame mastarı (weil ich habe arbeiten müssen) ve A2-21'den bağlantı. |
| B1-14 damit + müssen | Ich helfe dir, damit du nicht allein arbeiten musst. → kural notunda doğru örnek. Hiçbir soru bunu yanlış saymıyor. |
| nachdem / sobald | B1-22: nachdem için zaman kaydırma kuralı. Hafıza notu sobald/als/während için kaydırma olmadığını söylüyor. |
| B2-09 yüzde değerleri | Dersin metninde "%" kalmadı (tarayıcıda sayıldı: 0). |
| B2-18 was/das | das, kategorik yanlış değil; "üslup" etiketiyle gösteriliyor. Q02 iki cevabı da kabul ediyor. Q06 öğretmen kararına bırakıldı. |
| B2-12 / C1-02 sich interessieren für / Interesse an | C1-02 formülü: sich interessieren für → das Interesse an. C1-02-Q05 an ve für'ü kabul ediyor. |
| C1-10 Er musste angekommen sein. | Anlatı geçmişinde doğru olduğu kural notunda; sık hata girdisi "bağlam" etiketli. |
| C1-22 Gestern kam sie nach Hause und kochte. | Kural metninde geçerli örnek olarak var. |
| C1-25 Nicht alle Studenten haben bestanden. | "en az biri geçemedi" anlamı verildi; "bazıları geçti" kesinliği kaldırıldı. |

Kontrol yöntemi: dersler JSON'unda arama ve Playwright ile tarayıcıda açılan dersler: A1-09, A1-22, A2-11, A2-28, B1-14, B1-34, B2-09, B2-18, C1-02, C1-10, C1-22 ve C1-25. Sayfa hatası olmadı. B1-34'te "Gramer hatası değil" etiketi aranmıştı ama bu derste etiketli girdi yok; bu beklenen bir durum, hata değil.

## 5. Yeni bulgular (yeniden tarama)

- **N-001** (A1-13, A1-21, A1-25, A1-27, A2-03, A2-10, A2-18, A2-27, B1-27): Yeni bulgu (yeniden tarama): Cümle kurma (word_order) sorularının 148'i tek cevap kabul ediyor; uygulama yalnız kayıtlı cevapları doğru sayıyor. Zaman/sıklık öğesinin Vorfeld'e ya da Mittelfeld'e gittiği, eşit derecede doğal ve aynı anlamlı ikinci sıra 11 soruda kabul edilen cevaplara eklendi (A1-13-Q08, A1-21-Q02, A1-25-Q08, A1-27-Q08, A2-03-Q08, A2-10-Q08, A2-18-Q08, A2-27-Q01/Q02/Q03, B1-27-Q09). Soru yönergesinde başlangıç öğesi belirtilen sorulara (A1-05-Q02, Q03) ve konusu işaretli dizilim olan sorulara (C1-20-Q08) dokunulmadı. Kalan tek cevaplı sorular insan denetimi listesinde.
- **N-002** (A2-18): Yeni bulgu (yeniden tarama): Hafıza notu yüklemdeki der/die/das …-ste biçimini (Dieser Weg ist der kürzeste) dışarıda bırakıyordu; eklendi. Alıştırmalarda bu biçimi yanlış sayan soru yok (Q01 boşluğu "am" ile veriyor).

Tarama kapsamı: önceki denetimde bulgusu olmayan 20 derste mutlak ifadeler ("her zaman", "hep", "yalnız", "hiçbir zaman") ve bütün cümle kurma sorularında kabul edilen cevaplar. Bu tarama tam bir yeniden denetim değildir.

## 6. İnsan öğretmen için kontrol listesi

- [ ] G-012: 30 "kind" etiketli hata girdisinin (gramer hatası / üslup / bağlam) sınıflandırması tek tek gözden geçirilmeli.
- [ ] G-052: İşletme adlarında kesme işareti istisnası ve Regelwerk paragraf numarası (§ 96/97) resmî metinden kontrol edilmeli.
- [ ] G-079: B2-11: lassen içeren alternatif sözcük sıraları doğru/yanlış ilan edilmedi.
- [ ] G-083: B2-18-Q06 (Nichts, das du sagst …) yanlış sayılıyor; standart kural nichts + was, ama das belgelenmiş mi öğretmen kararı.
- [ ] G-097: Partizip grubu virgülü için Regelwerk paragraf numarası (§ 78?) doğrulanmalı.
- [ ] G-116: C1-22-Q03 ve Q11: helfen/unterstützen eksiltmesi "ortak nesne" okumasıyla yanlış sayılıyor; diğer okuma (helfen nesnesiz) mümkün.
- [ ] N-001: Kalan 137 tek cevaplı cümle kurma sorusunda başka doğal sıra olup olmadığı.
- [ ] B1-22 X1 ("Nachdem sie angekommen ist, rief sie an." hata olarak gösteriliyor): yazı dili normu doğru, ama konuşmadaki kullanım için "üslup" etiketi gerekip gerekmediği.
- [ ] B1-34-Q04: aynı kimlikle yeni içerikli soru ("Hangisinde virgül KONMAZ?"); seçeneklerin düzeyi.
- [ ] Değişen kuralların Türkçe anlatımı, öğrenci düzeyine uygunluk (özellikle A1 notlarına eklenen istisnalar).
- [ ] Bütün içerik hâlâ "taslak". Öğretmen onayı sonrasında durum alanı ayrı bir kararla değiştirilmeli.

## 7. Ses

Ses üretilmedi. Ders sayfasında yalnız örnek cümlelerin (examples) dinleme düğmesi var. Bu cümlelerden 4 tanesi yeni ya da değişti; kayıtlı Conrad sesi olmadığı için tarayıcının Almanca sesine düşer:

- A1-17: Mein Opa ist siebzig.
- A1-17: Das Fahrrad kostet zweihundertneunzig Euro.
- A1-25: Zu Weihnachten besuchen wir unsere Familie.
- B1-14: Sie bringt das Kind zur Oma, damit sie selbst in Ruhe arbeiten kann.

Alıştırma ve açıklama metinlerindeki değişen Almanca cümlelerin ders sayfasında kayıtlı sesi zaten yoktu.

## 8. /denetim/ 404 iddiası

- Canlı sitede `https://ethemguenes-bit.github.io/Deutschlernen/denetim/` adresi 404 veriyor. Bunun nedeni GitHub Pages'in klasör listesi göstermemesi; klasörde `index.html` yok.
- Klasördeki dosyalar canlıda 200 veriyor: `denetim/BENIOKU.md`, `denetim/Satzheft_Gramer_Denetim_A1.json`, `denetim/sayilar.json` (2026-12-26'da curl ile denendi).
- Yerelde `python3 -m http.server` klasörü listeliyor, yani orada 404 görülmez.
- İstenirse `denetim/index.html` (dosya listesi) eklenebilir. Bu bir arayüz eklemesi olduğu için bu turda yapılmadı.

## 9. Kaynak ve lisans durumu

- Var olan kaynak ve lisans bilgileri korundu: grammis, Duden, DWDS ve ZUM (CC BY-SA 4.0) atıfları silinmedi. ZUM alanı `ders_yaz.js` yeniden üretiminde korunuyor.
- Yeni dış kaynak: Amtliches Regelwerk 2024, §73 (grammis rechtschreibung/6203).
- Bulgu JSON'undaki `source_urls` alanı, dış denetimin kaynak kimliklerinden ve eklenen §73 bağlantısından geliyor. Bunların çoğu bu oturumda tek tek açılmadı. Doğrulama notları `validation` alanında; bunlar genel başvuru niteliğindedir.
- `www.rechtschreibrat.com` bu ortamın ağ izin listesinde değil; resmî metin oradan açılamadı. grammis'teki Regelwerk sayfası kullanıldı.

## 10. Komutlar ve test çıktıları

```
# 2026-12-26T18:36:55Z
$ node tools/ders_yaz.js
136 ders yazıldı: A1-01, A1-02, A1-03, A1-04, A1-05, A1-06, A1-07, A1-08, A1-09, A1-10, A1-11, A1-13, A1-14, A1-15, A1-16, A1-17, A1-18, A1-19, A1-20, A1-21, A1-22, A1-23, A1-24, A1-25, A1-26, A1-27
$ node tools/gramer_katalog_build.js
gramerdersler_c1.js 25 ders 257 KB
gramerkatalog.js 144 konu 50 KB {"A1":{"draft":28,"planned":0},"A2":{"draft":28,"planned":0},"B1":{"draft":34,"planned":0},"B2":{"draft":29,"planned":0},"C1":{"draft":25,"planned":0}}
$ node tools/soru_bankasi_build.js
soru bankası: 3877 soru · sorubankasi.js 784 KB · sorudizin.js 123 KB · 0 uyarı · hedefe kalan 0
$ node tools/pilot_build.js
hikayepilot.js 25 hikaye 157 KB
$ node tools/gramer_denetim_olustur.js
 }
}
$ node tests/akilli-tekrar.test.js
35 kontrol · Bütün testler geçti
(exit 0)
$ node tests/fiil-motoru.test.js
Bütün testler geçti
(exit 0)
$ node tests/gramer-denetim.test.js
4399 kontrol · Bütün testler geçti
(exit 0)
$ node tests/gramer-dersler.test.js
23260 kontrol · Bütün testler geçti
(exit 0)
$ node tests/gramer-katalog.test.js
1233 kontrol · Bütün testler geçti
(exit 0)
$ node tests/hikaye-pilot.test.js
327 kontrol · Bütün testler geçti
(exit 0)
$ node tests/inceleme.test.js
235 kontrol · Bütün testler geçti
(exit 0)
$ node tests/menu.test.js
159 kontrol · Bütün testler geçti
(exit 0)
$ node tests/soru-bankasi.test.js
15502 kontrol · Bütün testler geçti
(exit 0)
$ node tests/soru-kontrol.test.js
Bütün testler geçti
(exit 0)
$ node tests/surum.test.js
57 kontrol · Bütün testler geçti
(exit 0)
```

Not: `tests/soru-bankasi.test.js`, `sorudizin.js` ve `ISTATISTIK.md` güncel değilken başarısız oluyor. A1-17'ye eklenen bir boşluk doldurma sorusu ders alıştırma sayısını 1872'den 1873'e çıkardı. `node tools/soru_bankasi_build.js` çalıştırıldıktan sonra test geçiyor.
