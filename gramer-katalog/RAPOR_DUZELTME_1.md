# Gramer düzeltme turu 1 — kapanış raporu (25.12.2026)

Bu turda dışarıdan gelen bir yapay zekâ bulgu dosyası yoktu (`bulgular_*.json` bulunamadı). Aday düzeltmeler şu kaynaklardan çıkarıldı:

- `MUFREDAT_TR.md` §11 (ders kuralları) ve §12 (regresyon listesi)
- 144 tam ders üzerinde otomatik tarama
- A1'in 28 dersinin ve pilot derslerin (A2-11, A2-21, B1-13, B1-25, B2-11, B2-16, C1-04) satır satır elle okunması

İçerik yapay zekâ yardımıyla hazırlandı. Bu turdaki kontrol de bir yapay zekânın öz denetimidir. **İnsan uzman incelemesi yapılmadı.** Bu yüzden hiçbir kayıt `reviewed` ya da `published` yapılmadı.

## Değişen dosyalar

| Dosya | Değişiklik |
|---|---|
| `gramer-katalog/kaynak/a1_01_05.js`, `a1_06_11.js`, `a1_13_19.js`, `a1_20_24.js`, `a1_25_28.js` | 10 A1 dersinde içerik düzeltmesi; düzeltilen derslerde `cv: 2` |
| `gramer-katalog/dersler/B2-11.json`, `C1-04.json` | Pilot dersler, doğrudan düzenlendi; `contentVersion: 2` |
| `gramer-katalog/dersler/A1-01 … A1-28` (10 dosya) | `node tools/ders_yaz.js` ile yeniden üretildi |
| `gramerdersler_a1.js`, `gramerdersler_b2.js`, `gramerdersler_c1.js`, `gramerkatalog.js` | `node tools/gramer_katalog_build.js` |
| `tools/ders_yaz.js` | `contentVersion` artık kaynaktaki `cv` alanından okunuyor (varsayılan 1) |
| `index.html` | Ders alıştırmalarında Sie/sie, Ihr/ihr, Ihnen/ihnen ayrımı (aşağıda) |
| `tests/gramer-dersler.test.js` | 6 yeni Sie/sie kontrolü |
| `sw.js` ve sürüm numaraları | v117 → v118 (`node tools/surum_yukselt.js 118`); eski önbellekteki ders dosyaları yenileniyor |
| `gramer-katalog/DUZELTME_1_ESLEME.json` | Eşleme kaydı (yeni) |
| `gramer-katalog/RAPOR_DUZELTME_1.md` | Bu rapor (yeni) |

**Denetim paketi (`denetim/`) yeniden üretilmedi.** Bulgular eski kimliklerle gelebileceği için bu bilerek yapıldı. Onay verildiğinde şu komutlar çalıştırılacak:

```
node tools/gramer_denetim_olustur.js
node tests/gramer-denetim.test.js
```

Deponun bir kopyasında yeniden üretim denendi:
- 7.525 denetim kimliğinin hepsi aynı kaldı; eksik ya da yeni kimlik yok.
- Bütünlük testi geçti (4.343 kontrol).

Hiçbir öğe eklenmedi ya da silinmedi; yalnız metinler değişti.

### İçerik düzeltmeleri (17 kayıt, 12 ders)

| Kimlik | Alan | Neden |
|---|---|---|
| A1-01-EX10 | tr | "Lamba yeni. Çok güzel." → "Lamba yeni. Güzel." Almanca cümlede "çok" yok. |
| A1-07-EX05 | tr | Tam cevabın çevirisi eksikti: "… – Evet, Köln'de oturuyor." |
| A1-09-Q04 | soru metni, b şıkkının geribildirimi | "Sie ist eine Lehrerin" artık "standart değil" diye nitelenmiyor; soru "en doğal söyleyiş hangisi?" diye soruyor (§12: meslek ve artikel). |
| A1-15-EX09 | de, tr | Anlamca tuhaf bir cümle ("keine Apotheke, das ist ein Arzt") değiştirildi: "Das ist keine Apotheke, das ist eine Bäckerei." |
| A1-16-Q01 | soru metni, c şıkkı | "(cümle olumsuzluğu)" notu yanlış şıkkın metnine yazılmıştı; soru metnine taşındı. |
| A1-17-EX10, A1-17-Q13 | tr, sourceTr | "Randevu ona çeyrek var." şu anki saati anlatır → "Randevu ona çeyrek kala." |
| A1-18-EX09, A1-18-Q13 | de, kabul edilen cevaplar | Cümle nötr sıraya alındı: "Es ist heute ziemlich kalt." Eski sıra kabul edilmeye devam ediyor. |
| A1-23-KR03 | noteTr | Not kendi içinde çelişiyordu ("ama … da"). Türkçedeki -e hâlinin Dativ'le her fiilde eşleşmediği eklendi (fragen + Akk.). |
| A1-27-EX08, A1-27-Q12 | de, kabul edilen cevaplar | Konuşma dilindeki "ich bin zu spät" yerine standart "ich komme zu spät" kondu. İki biçim de kabul ediliyor. |
| A1-28-KR03 | noteTr | Nesne alan fiilde haben eklendi: "Ich habe das Auto … gefahren" (§12). sitzen/stehen/liegen için bölge etiketi düzeltildi: kuzeyde haben, güneyde sein; ikisi de doğru. |
| B2-11-EX09, B2-11-R05 | tr, frontTr | Konjunktiv II geçmişin "yapmalıydık ama yapmadık" anlamı çeviride kayboluyordu. |
| C1-04-ERR04, C1-04-Q07 | açıklama | "schlafen edilgen yapılamaz" yanlıştı: "Hier wird geschlafen" kurulabilir. Doğru gerekçe: fiil geçişsizdir; Gerundiv için Akkusativ nesnesi gerekir. |

### Kod düzeltmesi: Sie/sie (§11, §12)

Eskiden ders alıştırmalarında "Wie heißen sie?" yazan öğrenci de doğru sayılıyor, yalnız bir yazım notu görüyordu. Oysa resmî "Sie" ile "sie" (o, onlar) arasında anlam farkı var.

Yeni kural:
- Cümle başı dışında yalnız harf büyüklüğüyle ayrılan sözcükler yanlış sayılır: Sie/sie, Ihr/ihr, Ihre/ihre, Ihnen/ihnen.
- Öğrenciye Türkçe açıklama gösterilir.
- Cümle başında, nokta ya da tire sonrasında bu fark belirsizdir; orada yalnız yazım notu verilir.

Soru bankası bu ayrımı zaten yapıyordu, şimdi iki denetim aynı kuralı uyguluyor. Normalleştirme politikasının geri kalanı değişmedi:
- NFC, fazla boşluk ve sondaki noktalama normalleştirilir.
- Büyük/küçük harf, ä/ae, ß/ss ve virgül farkı doğru sayılır, ama ayrıca yazım notu verilir.

## Eşleme sayıları

Ayrıntı: `gramer-katalog/DUZELTME_1_ESLEME.json`

| Grup | reuse | revise | split | merge | new | needs_review |
|---|---|---|---|---|---|---|
| Tam dersler (144) | 22 | 12 | 0 | 0 | 0 | 110 |
| Kısa dersler (24), Aşama 1 kararı, değişmedi | – | 6 | 18 | – | – | – |
| Wegweiser (16 kayıt), Aşama 1 kararı, değişmedi | 2 | – | – | 14 | – | – |
| Tekrar grupları (742 grup, 1.788 kayıt) | 742 | – | – | – | – | 0 |

Tam derslerin dağılımı:
- **reuse:** bu turda elle incelendi, değişiklik gerekmedi.
- **needs_review (110):**
  - 109 ders bu turda yalnız otomatik taramadan geçti.
  - A1-19: Tablo "möchten"i mastar sütunu gibi gösteriyor; §12 doğrulanmamış mastar üretmeyi yasaklıyor. Sözlükle kontrol edilmeli; içerik değiştirilmedi.

Tekrar gruplarının dağılımı:
- **582 grup** aynı ders içinde. Örnek cümle, alıştırma ve tekrar kartında bilinçli olarak tekrar ediliyor.
- **160 grup** farklı konularda geçiyor. Bunların 24'ünde aynı Almanca cümle farklı Türkçe çeviriyle veriliyor (ör. "acıktım" / "açım"). Hepsine elle bakıldı; hiçbiri hata değil, kabul edilebilir varyantlar.
- Bölmeyi ya da birleştirmeyi gerektiren bir tekrar bulunmadı.

## Seviyeye göre published / draft / planned

| Seviye | published | draft | planned |
|---|---|---|---|
| A1 | 0 | 28 | 0 |
| A2 | 0 | 28 | 0 |
| B1 | 0 | 34 | 0 |
| B2 | 0 | 29 | 0 |
| C1 | 0 | 25 | 0 |
| C2 | – | – | – |

- **C2:** v111'de kaldırıldı; kapsam dışı. C2-10 pilotu yok ve tamamlanmış sayılmadı.
- Bütün dersler sayısal eşikleri karşılıyor (kural, örnek ≥ 8, karşıtlık ≥ 2, sık hata ≥ 3, alıştırma ≥ 12, üretim ≥ 2, tekrar kartı ≥ 4, kaynak).
- Yine de `published` yapılmadı, çünkü:
  - insan incelemesi yok,
  - 288 kaynak atfının hiçbiri açılıp doğrulanmadı (`checkedOn: null`).
- Ön koşullar (`prerequisiteIds`) döngüsüz ve sıralı.
- `levelBasis` her derste `satzheft_proposed`; hiçbir kayıtta `level_confirmed` yok.

## Test sonuçları

| Test | Sonuç |
|---|---|
| `tests/akilli-tekrar.test.js` (35) | PASS |
| `tests/fiil-motoru.test.js` | PASS |
| `tests/gramer-dersler.test.js` (17.548; 6'sı yeni Sie/sie kontrolü) | PASS |
| `tests/gramer-katalog.test.js` (1.233) | PASS |
| `tests/hikaye-pilot.test.js` (327) | PASS |
| `tests/inceleme.test.js` (235) | PASS |
| `tests/menu.test.js` (53) | PASS |
| `tests/soru-bankasi.test.js` (15.502) | PASS |
| `tests/soru-kontrol.test.js` | PASS |
| `tests/surum.test.js` (51) | PASS |
| `tests/gramer-denetim.test.js` | **FAIL (beklenen)**: denetim paketi bilerek yeniden üretilmedi, eski içeriği tutuyor. Kopyada yeniden üretimden sonra PASS (4.343). |
| Tarayıcı (Chromium, Pixel 7): 144 dersin 1.872 alıştırması anahtar cevapla çözüldü | PASS; sorunlu ders yok, konsol hatası yok |
| 360 px genişlik: düzeltilen 12 ders | PASS; yatay taşma yok |
| İlerleme koruma: `S.gkd` kaydı yeniden yüklemeden sonra | PASS. Soru kimlikleri değişmediği için eski ilerleme geçerli. |
| Gerçek Android cihazda APK | SKIPPED; cihaz yok |

Korunan veriler:
- Soru, konu ve tekrar kartı kimlikleri değişmedi. İlerleme, favoriler, yanlış sorular, hikâyeler, kelime kartları, fiil motoru ve DTZ/Goethe rehberi etkilenmedi.
- v118 sürüm yükseltmesi eski önbellekteki ders dosyalarının yenilenmesini sağlar.

## Kalan eksikler (gerekçe ve öncelik)

| Kimlik / kapsam | Gerekçe | Öncelik |
|---|---|---|
| Bütün dersler | İnsan uzman (Almanca öğretmeni) incelemesi yok. `inceleme/` sayfası hazır. | 1 |
| 288 kaynak atfı (`*-SRC*`) | Kaynak sayfaları açılıp doğrulanmadı (`checkedOn: null`). | 1 |
| `denetim/` paketi | 12 derste eski metin; onay sonrası yeniden üretilmeli. | 1 |
| A1-19 (TB01, KR01) | "möchten" mastar gibi gösteriliyor; sözlük kaynağıyla kontrol gerekli. | 1 |
| A2–C1'in 109 dersi | Bu turda yalnız otomatik regresyon taraması yapıldı; elle dil incelemesi sonraki turlara kaldı (önerilen sıra: A2, B1, B2, C1). | 2 |
| B2-01 | §12 Futur II maddesi: dönüşlü örnek yok ("Er wird sich gefreut haben"). Yeni örnek eklenmesi önerilir. | 3 |
| `index.html` Redemittel listesi (satır 1224) | "Entschuldigung, ich bin zu spät." konuşma dili; gramer dersi değil, bu turun kapsamı dışında. | 3 |
| C2-10 | C2 v111'de kaldırıldı; kapsam dışı. | – |
