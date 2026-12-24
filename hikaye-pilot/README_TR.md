# Satzheft — 25 pilot hikâye (v1.0.0)

Almanca öğrenen Türkçe konuşurlar için özgün kısa öyküler ve bilgilendirici kurgular. Her seviyede beş hikâye vardır. Başka uygulamalardan hikâye alınmamıştır.

## Dosyalar

| Dosya | İçerik |
|---|---|
| stories_A1.json – stories_C1.json | Beş seviye dosyası, her birinde 5 hikâye |
| manifest.json | Sıralı hikâye kataloğu, istatistikler, SHA-256 dosya özetleri ve CEFR referansı |
| story_level.schema.json | Her seviye dosyası için JSON Schema Draft 2020-12 |
| validate.py | Şema, içerik bağlantıları ve manifest doğrulaması |
| requirements.txt | Doğrulayıcının Python bağımlılığı |
| validation_report.txt | Çalıştırılmış doğrulamanın çıktısı |
| CLAUDE_CODE_TR.md | Claude Code uygulama entegrasyon talimatı |

**Önemli:** Mevcut Satzheft kaynak kodu ve veri modeli bu çalışmada incelenmemiştir. Buradaki yapı bir entegrasyon önerisidir; doğrudan mevcut APK'nın içine eklenmiş veya cihaz üzerinde test edilmiş değildir. Claude Code mevcut modelle karşılaştırıp adaptör yazmalıdır.

## İçerik standardı

- 25 hikâye, 310 sıralı Almanca cümle, her cümlenin Türkçe karşılığı ve gramer/çeviri parçalama açıklaması.
- 245 hedef kelime/ifade kaydı; adlarda artikel ve yaygın çoğul, fiillerde başlıca çekimler ve gerekli edatlar mümkün olduğunca verilmiştir. Sayı benzersiz kelime sayısı değil, ders içindeki toplam kayıttır.
- 60 hafıza çağrışımı ve her biri için İngilizce görsel promptu, ayrıca 25 kapak görseli promptu. Hafıza çağrışımları ses benzerliği ve görsel anlam ilişkisi kullanır; bunlar telaffuz veya köken bilgisi olarak gösterilmemelidir. Görseller üretilmemiştir.
- 80 kısa gramer açıklaması, Almanca örneklerle.
- 125 alıştırma: 50 üç seçenekli soru, 25 doğru/yanlış, 25 boşluk doldurma, 25 çeviri. Her test için cevap anahtarı; okuduğunu anlama soruları için ilgili cümlelerin kimlikleri.
- 50 konuşma görevi ve örnek yanıt. Ses dosyaları teslim kapsamında değildir; cihazdaki Almanca TTS ile orijinal cümle sırasını okutmak mümkündür.
- 5 kaynak eşleştirme kaydı üç farklı hibrit hikâyede yer alır; diğer 22 hikâye kurgudur.

### Düzeyler ve ölçüler

Avrupa Konseyi'nin CEFR genel ölçeği ve okuma becerisine yönelik tanımları esas alınarak tahminî düzey atandı. CEFR belirli bir hikâye için zorunlu kelime sayısı veya tek gramer listesi tanımlamaz. Buradaki sayılar editoryal tercihlerdir.

| Düzey | Bu paketteki kelime aralığı | Eğitim odağı |
|---|---:|---|
| A1 | 61–65 | Günlük durum; Präsens, basit soru, modal fiiller, temel yer ifadeleri |
| A2 | 108–123 | Geçmiş olaylar, weil/dass/wenn, Dativ, ayrılan fiiller |
| B1 | 183–214 | Açık olay örgüsü, Relativsatz, Passiv, amaç ve geçmiş zaman |
| B2 | 298–333 | Gerekçelendirme, karşıt görüş, dolaylı anlatım, karmaşık yan cümleler |
| C1 | 434–494 | Örtük anlam, soyut tartışma, karmaşık niteleyiciler, varsayımlar |

Kelime sayımı Almanca hikâye cümlelerinden yapılır; başlık ve alıştırmalar dâhil değildir. Bu metinler resmî Goethe, DTZ veya telc sınav sorusu değildir. Seviyeler editoryal tahmindir ve yayın öncesi ana dili Almanca olan bir editör ile hedef kullanıcı grubunda pilot test önerilir.

## JSON veri sözleşmesi

Her seviye dosyası schema_version (1.0.0), level (A1 / A2 / B1 / B2 / C1) ve stories (5 hikâyelik dizi) alanlarından oluşur.

| Alan | Kullanım |
|---|---|
| id, level | Kalıcı kimlik ve dil seviyesi; örn. A1-01 |
| title_de, title_tr, category_tr | Liste ekranı |
| content_type | fiction veya fiction_with_verified_facts |
| content_notice_tr | Kurgu ve gerçek bilgi ayrımını okura göster |
| cover_prompt_en | Kapak üretimi için İngilizce prompt |
| sentences[] | id, de, tr, analysis_tr; dizi sırası metnin okuma sırasıdır |
| vocabulary[] | id, headword_de, forms_de, meaning_tr; forms_de boş ise ayrı çekim bilgisi verilmemiştir |
| mnemonics[] | term_de, association_tr, image_prompt_en, notice_tr |
| grammar[] | topic_tr, rule_tr, example_de; örnekler kimi zaman hikâyeden sadeleştirilmiştir |
| exercises[] | id, type, prompt_de veya prompt_tr; çoktan seçmeli için options[] |
| answer_key[] | exercise_id ile eşleşen cevap; test gösterilirken gizlenmeli |
| speaking[] | prompt_de, prompt_tr, sample_answer_de ve değerlendirme biçimi |
| fact_checks[] | Kaynağın URL'si, kurum, başlık, bölüm, doğrulama tarihi, ilgili sentence_ids ve açıklama |
| word_count_de | Almanca metindeki kelime sayısı |

Alt kimlikler, hikâye kimliği + tür + iki haneli sıra: örneğin A1-01-s01 (cümle), A1-01-q01 (soru). Mevcut kimlikleri değiştirerek kullanıcı ilerlemesini bozmayın; gerçek sürüm yükseltmelerinde versiyon ve göç planı ekleyin.

### Soru türleri ve puanlama

- multiple_choice: options[].id ile correct_option_id karşılaştırılır. Gösterim sırasına değil, kimliğe göre doğrula.
- true_false: correct_boolean ile gerçek boolean karşılaştırılır. answer_de gerekçedir.
- gap_fill: accepted_answers_de dizisini önce Unicode NFC ve boşluk normalizasyonundan geçir. Büyük/küçük harf ve umlaut gibi öğretim hedeflerini korunacak kurala göre değerlendirin; sessizce harf silmeyin.
- translation: model_answer_de tek zorunlu cevap değildir. Öğrencinin anlamı ve hedef dil yapısını koruyan diğer doğal cevapları öğretmen veya uygun bir dil değerlendirme yöntemiyle kontrol et; salt metin eşitliğiyle yanlış verme.
- speaking: örnek yanıta bakarak öğrenci öz değerlendirmesi veya öğretmen geri bildirimi. Kaydedilmiş ses analizi altyapısı yoksa otomatik telaffuz puanı iddia edilmemeli.
- Okuma sorularındaki evidence_sentence_ids: hikâyenin hangi cümlesinin cevaba dayanak olduğunu gösterir. Cevaptan sonra o cümleyi vurgulayabilirsiniz.

### Önerilen ekranlar

1. Hikâye listesi: düzey, kategori, başlık, kelime sayısı, tamamlanma durumu.
2. Okuma: metni cümle sırasıyla göster; dokunulduğunda Türkçe çeviri ve analiz aç.
3. Kelimeler: başlık ve çekim, Türkçe anlam, ilgili hafıza kartı ve görsel.
4. Dilbilgisi: kural + örnek.
5. Test: soru başına tek ekran; gönderimden sonra cevap ve ilgili pasaj.
6. Konuşma: örnek cevabı öğrencinin ilk denemesinden sonra göster.
7. Tekrar: yanlış cevaplanan soru ve kelime kimliklerine göre takip. Özgün hikâyeyi değiştirmeden ilerleme bilgisini ayrı sakla.

## Kaynaklar ve doğrulama sınırı

Kaynak kontrolü 24.12.2026 tarihinde yapıldı; ilgili cümle kimlikleri üç hibrit hikâyenin fact_checks alanında bulunur:

- A1-03 Die leere Wasserflasche: Umweltbundesamt, [Verpackungen und Verpackungsabfälle, bölüm 4.2](https://www.umweltbundesamt.de/themen/abfall-ressourcen/produktverantwortung-in-der-abfallwirtschaft/verpackungen/fragen-antworten-verpackungen-verpackungsabfaelle). Yeniden kullanılabilir ambalajların geri alınması, temizlenip doldurulması ve atık önleme.
- B1-02 Der Regen im Glas: USGS [Condensation](https://www.usgs.gov/water-science-school/science/condensation-and-water-cycle), [Hydrologic Cycle](https://www.usgs.gov/centers/new-york-water-science-center/science/hydrologic-cycle), [Precipitation](https://www.usgs.gov/water-science-school/science/precipitation-and-water-cycle). Yoğuşma, buharlaşma, güneş enerjisi ve bulut damlacıkları.
- B2-02 Das zweite Leben einer Flasche: Umweltbundesamt, aynı kaynak. Şişe yeniden kullanımı ve ambalaj atığı; çevresel etkilerin tümüne yönelik mutlak bir üstünlük iddia edilmez.
- Seviye referansı: [Council of Europe CEFR global scale](https://www.coe.int/en/web/common-European-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale) ve [CEFR Companion Volume (2020)](https://rm.coe.int/cefr-companion-volume-with-new-descriptors-2020/16809ea0d4), okuma/edebî metin tanımları.

Diğer hikâyelerdeki kurumlar, karakterler, olaylar ve diyaloglar kurgudur; kurumsal prosedür, hukuki/sağlık tavsiyesi veya bilimsel araştırma sonucu olarak gösterilmemelidir. Otomatik doğrulama, dilbilgisi açısından kusursuzluk veya CEFR uyumunun bağımsız onayını garanti etmez.

## Doğrulama

Paketin klasöründe:

    python -m pip install -r requirements.txt
    python validate.py

Skript şemayı, 5×5 hikâyeyi, kimliklerin tekilliğini, cevap eşlemesini, doğru seçeneğin gerçekten mevcut olduğunu, kaynak/cümle bağlantılarını, kelime sayımını, manifest listesini ve dosya SHA-256 özetlerini kontrol eder.

İçeriği değiştirdiğinizde manifestteki istatistik ve SHA-256 değerlerini planlı biçimde güncelleyin. Kimlikleri değiştirmeyin. Bu pilotun otomatik test çıktısı validation_report.txt içindedir.

## Satzheft'e uyarlama: editoryal düzeltmeler (24.12.2026)

Kimlikler değişmedi. Düzeltmeler `tools/pilot_fix.py` ile uygulandı; manifestteki kelime sayıları ve SHA-256 özetleri güncellendi, `validate.py` geçiyor.

| Hikâye | Önce | Sonra |
|---|---|---|
| B2-01 s10, g04, q05 | wäre … unnötig aufwendig **gewesen** | wäre … unnötig aufwendig (genel varsayım) |
| C1-01 s02, g01 | ließ darauf schließen, dass … wahrgenommen worden **sei** | … worden **war** (aktarılan söz yok); gramer örneği s07'deki *könne* ile değiştirildi |
| B2-03 q01 | Was macht das Geräusch letztlich? | Was verursacht das Geräusch letztlich? |
| A2-02 q02 | Das Spiel beenden. | Das Spiel zu Ende spielen. |
| C1-01/03/05 q04 | yalnız *desto* kabul | *desto* veya *umso* |
| C1-05 v07, s06, g03 | geschweige denn = kaldı ki | … şöyle dursun, hele … hiç |
| B2-02 s13 (TR) | kısaca söz edilmesinden önce hayal kırıklığına uğradı | … başta hayal kırıklığına uğradı |
| B2-03 s03, s04 | yalnız 8–9 arası (hafta sonu çelişkisi); defter tanıtılmıyor | an Werktagen …; in einem Notizbuch aufzuschreiben |
| B1-03 s05, s06 | Klara uzmana sor deyip kendisi tamir ediyor | Klara, einer gelernten Elektrikerin |
| A1-03 s07, s08 | kişisel şişe ile depozitolu Mehrweg şişe karışık | Auch Mehrwegflaschen aus dem Supermarkt …; Man reinigt sie und füllt sie wieder. |
| B1-04 başlık | Die Stadt aus Papier / Kâğıttan şehir | Die Bibliothek aus Papier / Kâğıttan kütüphane |
| B2-04, C1-01–04 s01 | anlatıda *fiktiv / frei erfunden* | çıkarıldı (kurgu bilgisi content_notice_tr alanında) |
| A2-01 s03, g01 | Als der Zug … angekommen ist, hat sie … | Als der Zug am Bahnhof ankam, nahm sie … |
| A2-02 s01 | hat … gerade Abendessen gemacht, als … ausgegangen ist | machte … gerade Abendessen, als … ausging |
| C1-05 s08 | … gewinnen möchte | … gewinnen wolle |
| B2-05 s07, s08, s12 | und ihm … schwerfiel; zu Hause; wo er morgen hingehen wolle | und es ihm …; sonst; wohin er am nächsten Tag gehen wolle |
| Çeviriler | A1-04 s08, A2-02 s04, B1-02 s01–s03 | gülmeden edemiyor; Anneleri; şimdiki zaman |
| A2-04 p01 | Ich habe keinen Hund. | Ja, ich habe einen kleinen Hund. Er heißt Bello … |
