# Ek gramer pratikleri: entegrasyon raporu

Paket: `satzheft_grammar_original_a1_b1_v1` (şema 1.0.0). 80 ders (A1 25 · A2 23 · B1 32), 160 örnek, 240 seçmeli soru, 80 cümle düzeltme, 80 konuşma görevi, 35 tablo.

## Yöntem
Paket **ayrı bir veri seti** olarak eklendi; mevcut dersler, soru bankası ve ilerleme değişmedi.
- **Mevcut veriye dokunulmadı:** 144 tam ders, 3.877 soruluk soru bankası, `S.gkd` ilerlemesi ve favoriler (`S.gkFav`) olduğu gibi kaldı.
- **Ayrı ilerleme:** Ek pratiğin ilerlemesi ayrı tutuluyor (`S.gek`). Paketin `shg_…` kimlikleri kalıcı kimlik olarak kullanılıyor.
- **Uygulamada nerede:** Öğren › Gramer › „➕ Ek gramer pratikleri". Ayrıca eşleşen konunun sayfasında „Ek pratik" bölümünde ve Gramer aramasında görünüyor.
- **Ders düzeni:** konu anlatımı, kısa kural, tablolar, örnekler (çeviri dokununca açılır), 3 seçmeli soru, 1 cümle düzeltme, sık hata ve konuşma görevi. Sık hata 4. alıştırmayla aynı olduğu için o alıştırma yapılınca açılıyor.
- **Seçmeli sorular:** Seçenekler karıştırılmıyor ve kimlikle değerlendiriliyor. Cevaptan önce doğru şık ya da açıklama gösterilmiyor. İlk cevap sayılıyor; tekrar tıklamak sonucu değiştirmiyor. „—" seçeneği „artikel yok" notuyla korunuyor.
- **Cümle düzeltme:** Yalnız boşluk ve sondaki noktalama farkı yok sayılıyor; büyük/küçük harf, Umlaut ve ß farkı yok sayılmıyor.
  - Cevap örnekle aynıysa ✓ veriliyor.
  - Hatalı cümle hiç değiştirilmeden gönderildiyse bu ayrıca belirtiliyor.
  - Başka bir cevapta örnek gösteriliyor ve kullanıcı kendi cevabını değerlendiriyor („Benimki de doğru / yanlıştı"). Hiçbir cevap yalnız metin eşleşmedi diye yanlış sayılmıyor.
- **Konuşma görevi:** Yalnız metin olarak gösteriliyor; kayıt ve otomatik puan yok.
- **Uyarı:** Her ders sayfasında „yapay zekâ üretimi · öğretmen incelemesi bekliyor · resmî sınav içeriği değil" notu var.

## Eşleştirme: eşleşen 66 · kısmen eşleşen 10 · yeni 4
Eşleştirmede yalnız başlığa bakılmadı; seviye, öğrenme hedefi ve içerik de karşılaştırıldı.
- Eşleşen ve kısmen eşleşen dersler ilgili konunun sayfasında ek pratik olarak görünüyor.
- „Yeni konu" etiketli dersler ilgili konulara bağlanıyor.
- Ders ve soru kimlikleri mevcut kimliklerle çakışmıyor: paket `shg_` önekini kullanıyor, mevcut içerik `A1-01` ve `SB-00000` biçimlerini.

Seviyesi uygulamadakinden farklı eşleşmeler (20 ders): `shg_a1_welcher_dieser` (A1) → A2-19 (A2); `shg_a1_praep_dativ` (A1) → A2-10 (A2); `shg_a1_wechsel_wo` (A1) → A2-11 (A2); `shg_a1_praeteritum_sein_haben` (A1) → A2-03 (A2); `shg_a2_dativverben` (A2) → A1-23 (A1); `shg_a2_lokale_praep` (A2) → A1-24 (A1); `shg_a2_konjunktionen_pos0` (A2) → A1-26 (A1); `shg_a2_modalpartikeln` (A2) → C1-11 (C1); `shg_a2_komposita` (A2) → B2-29 (B2); `shg_a2_wortbildung_suffixe` (A2) → B1-32 (B1); `shg_a2_zusammengesetzte_verben` (A2) → A1-20 (A1); `shg_a2_genus` (A2) → A1-08 (A1); `shg_b1_praefixe_trennbar` (B1) → A1-20 (A1); `shg_b1_lassen` (B1) → B2-08 (B2); `shg_b1_lage_position_verben` (B1) → A2-11 (A2); `shg_b1_nominalisierte_personen` (B1) → B2-12 (B2); `shg_b1_nominalisierte_adjektive` (B1) → B2-12 (B2); `shg_b1_indirekte_fragen` (B1) → A2-24 (A2); `shg_b1_je_desto` (B1) → B2-23 (B2); `shg_b1_zeitpraep_weiter` (B1) → A2-12 (A2).

| Paket dersi | Sv. | Başlık | Tür | Satzheft konusu |
|---|---|---|---|---|
| `shg_a1_personalpronomen` | A1 | Kişi zamirleri | eslesen | A1-01 Personalpronomen im Nominativ |
| `shg_a1_sein_haben` | A1 | Sein, haben ve özel çekimler | eslesen | A1-02 sein, haben |
| `shg_a1_praesens_regelmaessig` | A1 | Düzenli fiillerin şimdiki zamanı | eslesen | A1-03 Präsens: regelmäßige Verben |
| `shg_a1_vokalwechsel` | A1 | Kök ünlüsü değişen fiiller | eslesen | A1-04 Präsens: häufige unregelmäßige Verben |
| `shg_a1_aussagesatz_v2` | A1 | Ana cümlede öğe sırası | eslesen | A1-05 Aussagesatz und Verbzweitstellung |
| `shg_a1_w_fragen` | A1 | Soru kelimeleri | eslesen | A1-06 W-Fragen |
| `shg_a1_ja_nein_fragen` | A1 | Evet-hayır soruları | eslesen | A1-07 Ja-/Nein-Fragen |
| `shg_a1_imperativ` | A1 | Emir ve rica cümleleri | eslesen | A1-22 Imperativ |
| `shg_a1_artikel` | A1 | Belirli, belirsiz ve artikelsiz kullanım | eslesen | A1-08 Genus und bestimmter Artikel, A1-09 Unbestimmter Artikel und Nullartikel |
| `shg_a1_plural` | A1 | İsimlerin çoğulu | eslesen | A1-10 Pluralbildung |
| `shg_a1_akkusativ` | A1 | Akkusativ nesne | eslesen | A1-12 Akkusativ |
| `shg_a1_dativ` | A1 | Dativ hâli | eslesen | A1-23 Dativ: Einstieg, A2-07 Dativartikel und Dativ Plural |
| `shg_a1_possessivartikel` | A1 | İyelik belirleyicileri | eslesen | A1-14 Possessivartikel im Nom./Akk. |
| `shg_a1_welcher_dieser` | A1 | Welcher ve dieser | eslesen | A2-19 Demonstrativ- und Frageartikel |
| `shg_a1_personalpronomen_objekt` | A1 | Nesne zamirleri | eslesen | A1-13 Personalpronomen im Akkusativ, A2-06 Personalpronomen im Dativ |
| `shg_a1_negation` | A1 | Olumsuzluk: nicht, kein, nie | eslesen | A1-15 Negation mit kein, A1-16 Negation mit nicht |
| `shg_a1_modalverben_form` | A1 | Modal fiillerin çekimi ve yeri | eslesen | A1-19 Modalverben: Einstieg |
| `shg_a1_modalverben_bedeutung` | A1 | Modal fiillerin anlam farkları | eslesen | A1-19 Modalverben: Einstieg |
| `shg_a1_trennbare_verben` | A1 | Ayrılabilen fiiller | eslesen | A1-20 Trennbare Verben |
| `shg_a1_satzklammer` | A1 | Cümle parantezi | eslesen | A1-21 Satzklammer im Hauptsatz |
| `shg_a1_zeitpraep_basics` | A1 | Zaman edatları | eslesen | A1-25 Temporale Präpositionen: Einstieg |
| `shg_a1_praep_dativ` | A1 | Dativ edatları | eslesen | A2-10 Dativpräpositionen, A1-24 Lokale Präpositionen: Einstieg |
| `shg_a1_wechsel_wo` | A1 | Konum: Wechselpräpositionen + Dativ | eslesen | A2-11 Wechselpräpositionen |
| `shg_a1_praeteritum_sein_haben` | A1 | Sein ve haben geçmiş zaman | eslesen | A2-03 Präteritum von sein und haben |
| `shg_a1_perfekt_haben` | A1 | Haben ile Perfekt | eslesen | A1-28 Perfekt: Einstieg, A2-02 Perfekt mit haben und sein |
| `shg_a2_dativ_akkusativ` | A2 | İki nesneli fiiller | eslesen | A2-08 Verben mit Akkusativ und Dativ |
| `shg_a2_dativverben` | A2 | Dativ alan fiiller | kismi | A1-23 Dativ: Einstieg, A2-08 Verben mit Akkusativ und Dativ |
| `shg_a2_reflexiv_akk` | A2 | Dönüşlü fiiller | eslesen | A2-13 Reflexive Verben |
| `shg_a2_perfekt_sein` | A2 | Sein ile Perfekt | eslesen | A2-02 Perfekt mit haben und sein |
| `shg_a2_partizip_ii` | A2 | Partizip II yapısı | eslesen | A2-01 Partizip II |
| `shg_a2_modal_praeteritum` | A2 | Modal fiillerin geçmiş zamanı | eslesen | A2-04 Präteritum der Modalverben |
| `shg_a2_perfekt_praeteritum` | A2 | Geçmiş zaman seçimleri | kismi | A2-03 Präteritum von sein und haben, B1-01 Präteritum: weitere Verben |
| `shg_a2_praep_akk` | A2 | Akkusativ edatları | eslesen | A2-09 Akkusativpräpositionen |
| `shg_a2_wechsel_wohin` | A2 | Konum ve hedef ayrımı | eslesen | A2-11 Wechselpräpositionen |
| `shg_a2_lokale_praep` | A2 | Yer, yön ve çıkış edatları | eslesen | A1-24 Lokale Präpositionen: Einstieg |
| `shg_a2_ort_richtung_adverb` | A2 | Yer ve yön zarfları | yeni | A2-11 Wechselpräpositionen |
| `shg_a2_adjektiv_nom_akk` | A2 | Sıfat çekimi: Nominativ ve Akkusativ | eslesen | A2-15 Adjektivdeklination: bestimmter Artikel, A2-16 Adjektivdeklination: unbestimmter Artikel |
| `shg_a2_adjektiv_dativ` | A2 | Sıfat çekimi: Dativ ve sıra sayıları | eslesen | A2-15 Adjektivdeklination: bestimmter Artikel, A2-16 Adjektivdeklination: unbestimmter Artikel |
| `shg_a2_komparativ` | A2 | Karşılaştırma | eslesen | A2-17 Komparativ und Vergleiche |
| `shg_a2_superlativ` | A2 | En üstünlük derecesi | eslesen | A2-18 Superlativ |
| `shg_a2_konjunktionen_pos0` | A2 | Ana cümle bağlaçları | eslesen | A1-26 Konjunktionen im Hauptsatz |
| `shg_a2_konjunktionaladverbien` | A2 | Bağlayıcı zarflar | eslesen | A2-26 Satzverbindungen: deshalb, dann, sondern |
| `shg_a2_subjunktionen` | A2 | Weil, dass ve wenn ile yan cümle | eslesen | A2-21 Nebensatz mit weil, A2-22 Nebensatz mit dass, A2-23 Nebensatz mit wenn |
| `shg_a2_modalpartikeln` | A2 | Konuşma parçacıkları | kismi | C1-11 Modalpartikeln |
| `shg_a2_komposita` | A2 | Birleşik isimler | kismi | B2-29 Wortbildung: komplexe Zusammensetzungen, B1-32 Wortbildung: Präfixe und Suffixe |
| `shg_a2_wortbildung_suffixe` | A2 | Eklerle sözcük türetme | kismi | B1-32 Wortbildung: Präfixe und Suffixe |
| `shg_a2_zusammengesetzte_verben` | A2 | Birleşik fiiller | yeni | A1-20 Trennbare Verben |
| `shg_a2_genus` | A2 | İsimlerin artikel ipuçları | kismi | A1-08 Genus und bestimmter Artikel |
| `shg_b1_praeteritum` | B1 | Präteritum: düzenli ve düzensiz fiiller | eslesen | B1-01 Präteritum: weitere Verben |
| `shg_b1_plusquamperfekt` | B1 | Geçmişin öncesi | eslesen | B1-02 Plusquamperfekt |
| `shg_b1_konjunktiv2_form` | B1 | Konjunktiv II biçimleri | eslesen | B1-16 Konjunktiv II: würde und synthetische Formen, A2-25 Konjunktiv II: höfliche Bitten |
| `shg_b1_konjunktiv2_gebrauch` | B1 | Gerçek dışı koşul ve tavsiye | eslesen | B1-17 Irreale Konditionalsätze und Wünsche |
| `shg_b1_futur1` | B1 | Gelecek ve tahmin: Futur I | eslesen | B1-03 Futur I und Zukunft mit Präsens |
| `shg_b1_werden_funktionen` | B1 | Werden fiilinin görevleri | yeni | B1-03 Futur I und Zukunft mit Präsens, B1-18 Vorgangspassiv im Präsens |
| `shg_b1_reflexiv_dativ` | B1 | Dativ dönüşlü zamirler | eslesen | B1-29 Reflexive Verben: Akkusativ/Dativ |
| `shg_b1_praefixe_trennbar` | B1 | Ayrılan ve ayrılmayan ön ekler | eslesen | A1-20 Trennbare Verben, A2-05 Untrennbare Verben |
| `shg_b1_verben_praep` | B1 | Sabit edatlı fiiller | eslesen | B1-27 Verben mit festen Präpositionen, A2-14 Verben mit Präpositionen: Einstieg |
| `shg_b1_praep_adverb` | B1 | Pronominal zarflar: da- ve wo- | eslesen | B1-28 Pronominaladverbien |
| `shg_b1_lassen` | B1 | Lassen fiilinin kullanımları | yeni | B2-08 Passiversatzformen |
| `shg_b1_lage_position_verben` | B1 | Konum ve yerleştirme fiilleri | kismi | A2-11 Wechselpräpositionen |
| `shg_b1_infinitiv_ohne_zu` | B1 | Zu olmadan mastar | kismi | B1-12 Infinitiv mit zu: System |
| `shg_b1_infinitiv_zu` | B1 | Zu ile mastar grupları | eslesen | B1-12 Infinitiv mit zu: System, A2-28 Infinitiv mit zu: häufige Wendungen |
| `shg_b1_passiv_praesens` | B1 | Edilgen yapı: Präsens | eslesen | B1-18 Vorgangspassiv im Präsens |
| `shg_b1_passiv_vergangenheit` | B1 | Edilgen yapı: geçmiş ve modal fiil | eslesen | B1-19 Vorgangspassiv im Präteritum und Perfekt, B1-20 Passiv mit Modalverben |
| `shg_b1_genitiv` | B1 | Genitiv ve aitlik | eslesen | B1-04 Genitiv bei Nomen |
| `shg_b1_n_deklination` | B1 | N-Deklination | eslesen | B1-07 N-Deklination |
| `shg_b1_nominalisierte_personen` | B1 | Kişi bildiren isimleşmiş sıfatlar | kismi | B2-12 Nominalisierung |
| `shg_b1_nominalisierte_adjektive` | B1 | Soyut anlamlı isimleşmiş sıfatlar | kismi | B2-12 Nominalisierung |
| `shg_b1_adjektivdeklination_gesamt` | B1 | Sıfat çekimi: üç sistem | eslesen | B1-06 Adjektivdeklination vollständig |
| `shg_b1_partizip1_adjektiv` | B1 | Partizip I ile sıfat yapma | eslesen | B1-33 Partizipialadjektive: Einstieg |
| `shg_b1_indirekte_fragen` | B1 | Dolaylı sorular | eslesen | A2-24 Indirekte Fragen |
| `shg_b1_relativsatz1` | B1 | İlgi cümleleri: temel hâller | eslesen | B1-08 Relativsätze im Nominativ, B1-09 Relativsätze im Akkusativ |
| `shg_b1_relativsatz2` | B1 | İlgi cümleleri: Dativ ve edatlar | eslesen | B1-10 Relativsätze im Dativ, B1-11 Relativsätze mit Präposition |
| `shg_b1_wenn_als` | B1 | Geçmiş zaman: wenn ve als | eslesen | B1-21 Temporalsätze mit als und wenn |
| `shg_b1_temporal_nebensaetze` | B1 | Zamansal yan cümleler | eslesen | B1-22 Temporalsätze mit bevor und nachdem, B1-23 Temporalsätze mit während, seitdem, bis, sobald |
| `shg_b1_finalsaetze` | B1 | Amaç cümleleri | eslesen | B1-13 Finalsätze mit um ... zu, B1-14 Finalsätze mit damit |
| `shg_b1_zweiteilige_konnektoren` | B1 | İki parçalı bağlaçlar | eslesen | B1-26 Zweiteilige Konnektoren |
| `shg_b1_je_desto` | B1 | Orantılı karşılaştırma | eslesen | B2-23 Je ... desto/umso |
| `shg_b1_praep_genitiv` | B1 | Genitiv alan edatlar | eslesen | B1-05 Genitivpräpositionen |
| `shg_b1_zeitpraep_weiter` | B1 | Zaman edatları: süre ve sınır | eslesen | A2-12 Temporale Präpositionen und Adverbien |

## Kayıtlı düzeltmeler (7)
Kaynak JSON değiştirilmedi. Düzeltmeler `gramer-ek/duzeltmeler.json` dosyasında; derleyici her birinin eski değerinin kaynakla birebir aynı olduğunu denetliyor. Her düzeltme ilgili ders sayfasında „Düzeltmeler" altında da görünüyor.

- `shg_a1_personalpronomen_ex01` · tr: „Otobüs zamanında geliyor." → „Otobüs geliyor. Zamanında.". Almanca iki cümle (Der Bus kommt. Er ist pünktlich.); çeviri ikinci cümledeki er zamirini, yani dersin konusunu kaybediyordu.
- `shg_a1_possessivartikel_q03` · promptDe: „Frau Kaya, ist das ___ Schlüssel?" → „Frau Kaya, ist das ___ Schlüssel? (sizin, resmî)". İpucu olmadan küçük harfli ihr de doğru olabilir (Frau Kaya'ya başka bir kadının anahtarı soruluyorsa). Diğer sorulardaki gibi ipucu eklendi.
- `shg_a2_lokale_praep_q02` · promptDe: „Ich gehe ___ Haus. (eve)" → „Ich gehe ___ Hause. (eve)". Açıklama sabit ifade nach Hause diyor; istemde Haus yazıyordu (nach Haus konuşma dilinde var ama dersin öğrettiği biçim değil).
- `shg_a2_perfekt_sein_q03` · promptDe: „Ihr ___ gestern geblieben." → „Ihr ___ gestern lange geblieben.". Tümleçsiz 'Ihr seid gestern geblieben.' anlamca eksik kalıyordu.
- `shg_a2_modalpartikeln_ex01` · tr: „Bir pencereden baksana!" → „Pencereden bir baksana!". Türkçe söz dizimi: 'bir' pencereyi değil eylemi yumuşatır.
- `shg_a2_adjektiv_nom_akk` · explanationTr: „İsim önündeki sıfat artikel türüne ve hâle göre ek alır. Belirli artikelden sonra çoğu Nominativ tekilde -e, eril Akkusativ'de -en; belirsiz artikel artikelin eksik cinsiyet işaretini sıfat taşır." → „İsim önündeki sıfat artikel türüne ve hâle göre ek alır. Belirli artikelden sonra çoğu Nominativ tekilde -e, eril Akkusativ'de -en olur; belirsiz artikelden sonra artikelde eksik kalan cinsiyet işaretini sıfat taşır (ein netter Mann, ein kleines Haus).". Son cümle bozuktu; anlam korunarak düzeltildi ve örnek eklendi.
- `shg_b1_lassen_q03` · explanationTr: „Perfekt'te mastar yerine geçen lassen kullanılır." → „Başka bir mastarla kullanılan lassen, Perfekt'te Partizip II (gelassen) yerine mastar biçiminde kalır: hat reparieren lassen.". Açıklama ters kurulmuştu: mastarın yerine değil, Partizip II'nin yerine mastar (Ersatzinfinitiv) gelir.

## Öğretmen incelemesi için notlar
- İçeriği hiçbir Almanca öğretmeni incelemedi. `qualityStatus` alanı bir uzman onayı değildir.
- 80 dersin hepsinde `learningObjectiveTr` alanı aynı kalıpla yazılmış („… konusundaki hedef yapıyı tanımak …") ve bilgi vermiyor. Metin değiştirilmedi.
- `shg_a1_artikel_q04`: Örnek cevap „Ich brauche Wasser." Sipariş bağlamında „ein Wasser" da doğal. Cevap açık uçlu olduğu ve kullanıcı kendi cevabını değerlendirdiği için sorun çıkarmıyor.
- `shg_b1_konjunktiv2_gebrauch_q03`: Doğru cevap `ginge`. Açıklamada belirtildiği gibi „würde … gehen" de doğru, ama şıklarda yok.
- 80 dersin bütün örnekleri ve alıştırmaları okundu. Yukarıdaki düzeltmeler dışında cevap anahtarında hata bulunmadı.

## Dosyalar
- `gramer-ek/kaynak/`: paket JSON'u, paketin doğrulayıcısı ve talimatı (değiştirilmeden).
- `gramer-ek/eslesme.json`, `gramer-ek/duzeltmeler.json`.
- `tools/gramer_ek_build.js`: paketin bütünlük kurallarını, eşlemeyi ve düzeltmeleri denetler. İki dosya üretir:
  - `gramerekdizin.js` (17 KB): açılışta yüklenir, cevap içermez.
  - `gramerekveri.js` (178 KB): ilk ek ders açılınca yüklenir.
- `gramerek.js`: ekranlar ve değerlendirme.
- `tests/gramer-ek.test.js`: 51 kontrol.
- `index.html` (Gramer ekranı, konu sayfası, arama, yönlendirme, CSS) ve `sw.js` (çevrimdışı önbellek).

## Testler
- `node tests/*.test.js`: 13 dosyanın hepsi geçiyor; `tests/gramer-ek.test.js` 51 kontrol yapıyor.
- `python3 -I gramer-ek/kaynak/validate_satzheft_grammar.py`: PASS.
- Playwright ile telefon (390 px) ve geniş ekranda denendi; sayfa hatası çıkmadı:
  - `shg_a1_akkusativ`: bütün soru tipleri (doğru, yanlış, değiştirilmemiş cümle, farklı ama doğru cevap ve kendi değerlendirmesi), sık hatanın açılması ve örnek çevirisi;
  - A2 ve B1 dersleri ve tabloları;
  - „—" seçeneği; konu sayfası bağlantısı ve geri dönüş; arama;
  - yenileme sonrası ilerleme; sıfırlama;
  - eski ilerleme (`S.gkd`) ve favorilerin değişmediği.

## Yeniden içe aktarma ve geri alma
- **Yeniden içe aktarma:** Aynı paket yeniden derlenince aynı dosyalar çıkıyor; kimlikler değişmiyor ve ders ya da soru çoğalmıyor. Bu durum testle denetleniyor.
- **Geri alma:**
  1. `gramer-ek/`, `gramerek*.js`, `tools/gramer_ek_build.js` ve `tests/gramer-ek.test.js` dosyalarını silin.
  2. `index.html` içinde iki `<script>` satırını, „Ek gramer pratikleri" satırını, `gekTopicHtml` ve `gekSearchHtml` çağrılarını, `gekHandle` çağrısını, `gek`/`gekd` yönlendirmelerini ve `.gek-` CSS satırlarını kaldırın.
  3. `sw.js` içindeki üç dosya adını kaldırın.
  Kullanıcıların `S.gek` ilerlemesi zararsız biçimde kayıtta kalır.
