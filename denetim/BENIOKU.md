# Satzheft · Gramer dersleri denetim dosyası

Bu klasör, Satzheft'teki **bütün gramer anlatımlarını** bağımsız yapay zekâ sistemlerine (ChatGPT, Gemini, Claude vb.) kontrol ettirmek için hazırlandı. İçerik uygulamanın kaynak dosyalarından **değiştirilmeden** çıkarıldı. Uygulamanın kendisinde hiçbir şey değişmedi.

> İçerik yapay zekâ yardımıyla hazırlandı ve henüz hiçbir insan uzman tarafından incelenmedi. Yapay zekâ denetimi de bir öğretmen incelemesinin yerini tutmaz; bulguların bir uzman tarafından onaylanması önerilir.

## Dosyalar

| Dosya | İçerik | Boyut |
|---|---|---|
| `Satzheft_Gramer_Denetim_Dosyasi.json` | Hepsi tek dosyada (A1–C1 + Wegweiser + tekrarlar) | ~3,0 MB |
| `Satzheft_Gramer_Denetim_A1.json` | A1: 28 tam ders + kısa dersler | ~0,55 MB |
| `Satzheft_Gramer_Denetim_A2.json` | A2: 28 tam ders + kısa dersler | ~0,57 MB |
| `Satzheft_Gramer_Denetim_B1.json` | B1: 34 tam ders + kısa dersler | ~0,70 MB |
| `Satzheft_Gramer_Denetim_B2.json` | B2: 29 tam ders + kısa dersler | ~0,54 MB |
| `Satzheft_Gramer_Denetim_C1.json` | C1: 25 tam ders + kısa dersler | ~0,47 MB |
| `Satzheft_Gramer_Denetim_Wegweiser.json` | 14 Wegweiser anlatımı | ~0,1 MB |
| `sayilar.json` | Sayım raporu | |

Ana dosya tek seferde okunamayacak kadar büyük (yaklaşık 900.000 token). Yapay zekâya **seviye dosyalarını tek tek** verin. Her seviye dosyası denetim talimatını da içerir ve tek başına kullanılabilir. Seviye dosyası da sığmazsa haber verin; daha küçük parçalara bölünebilir.

**C2:** C2 seviyesi v111 sürümünde uygulamadan kaldırıldı. Bu yüzden C2 gramer konusu yok.

## Sayılar

| | A1 | A2 | B1 | B2 | C1 | Toplam |
|---|---|---|---|---|---|---|
| Tam ders (konu) | 28 | 28 | 34 | 29 | 25 | **144** |
| Kural | 85 | 85 | 104 | 89 | 78 | 441 |
| Tablo | 31 | 30 | 35 | 29 | 25 | 150 |
| Örnek cümle | 285 | 298 | 349 | 291 | 250 | **1.473** |
| Karşıtlık cümlesi | 126 | 120 | 145 | 123 | 104 | 618 |
| Sık hata | 113 | 114 | 137 | 117 | 101 | 582 |
| Alıştırma | 364 | 364 | 442 | 377 | 325 | 1.872 |
| Üretim örneği | 56 | 56 | 68 | 58 | 50 | 288 |
| Tekrar kartı | 113 | 114 | 138 | 118 | 101 | 584 |
| Kaynak atfı | 56 | 56 | 68 | 58 | 50 | 288 |

Bunlara ek olarak:
- 24 kısa ders (184 örnek cümle)
- 14 Wegweiser anlatımı (68 örnek cümle)
- Tekrar işareti: aynı Almanca cümle 742 grupta, toplam 1.788 kayıtta birden fazla yerde geçiyor. Bu kayıtlar `_tekrar` alanıyla ve dosya sonundaki `tekrarlar` listesiyle gösteriliyor.

## Nasıl kullanılır?

1. Bir seviye dosyasını (örneğin `Satzheft_Gramer_Denetim_A1.json`) yapay zekâya yükleyin.
2. Şu komutu yapıştırın:

   > Ekteki JSON dosyası bir Almanca öğrenme uygulamasının gramer derslerini içeriyor. Dosyadaki `denetim_talimati` bölümündeki rolü, bağlamı, 10 kriteri ve kuralları uygula. Bütün konuları incele ve yanıtı yalnız `cikti_bicimi` bölümünde tarif edilen JSON dizisi olarak ver. Her bulguyu dosyadaki mevcut `_denetim_kimligi` ile bağla, kimlik uydurma. Yanıt uzun olursa "devam" dediğimde kaldığın yerden sürdür.

3. Yapay zekânın verdiği JSON yanıtını bir dosyaya kaydedin (örneğin `bulgular_A1_chatgpt.json`) ve bana iletin.
4. Bulgular kimliklerle geldiği için hataları mevcut konu ve cümle kimlikleri üzerinden düzeltirim. İki farklı yapay zekânın aynı noktayı işaretlemesi, bulgunun güvenilirliğini artırır.

## Yapı ve kimlikler

- **Tam dersler:** Kaynak `gramer-katalog/dersler/<ID>.json`. Kaydın tamamı aynen aktarılır:
  - başlıklar (`titleDe`, `titleTr`), hedefler, kurallar ve formüller (`rules`), tablolar
  - örnekler (Almanca, Türkçe, gramer analizi), karşıtlıklar, sık hatalar, hafıza ipuçları
  - alıştırmalar ve cevapları, üretim görevleri, tekrar kartları, kaynaklar (`sourceRefs`), inceleme durumu
- **İstisnalar** için ayrı bir alan yok. İstisnalar `rules[].noteTr`, `contrasts` ve `commonErrors` içinde anlatılıyor.
- **Kısa dersler:** Kaynak `index.html` içindeki `LESSONS` dizisi; kayıt satır numarası `_kaynak_satiri` alanında. Örnek cümleler `_ornekler`, mini test soruları `_quiz_sorulari` içinde.
- **Wegweiser:** Kaynak `rehber/*.js`. Bloklar `bloklar` içinde; örnekler `_ornekler`, mini testler `_quiz_sorulari` içinde.
- **Eklenen alanlar** `_` ile başlar: `_denetim_kimligi`, `_kaynak_dosya`, `_kaynak_yolu` (kayıt içindeki konum), `_tekrar`, `_katalog`, `_bagli_konular`. Bu alanlar silindiğinde her kayıt kaynak dosyadakiyle birebir aynıdır. `tests/gramer-denetim.test.js` bunu denetler.

| Öğe | Kimlik örneği |
|---|---|
| Konu | `A1-04` (mevcut) |
| Kural | `A1-04-KR01` |
| Tablo | `A1-04-TB01` |
| Örnek | `A1-04-EX01` |
| Karşıtlık | `A1-04-CT01`; cümlesi `A1-04-CT01-1` |
| Sık hata | `A1-04-ERR01` |
| Hafıza ipucu | `A1-04-MA01` |
| Kaynak atfı | `A1-04-SRC01` |
| Alıştırma, üretim, tekrar kartı | mevcut id: `A1-04-Q01`, `A1-04-P01`, `A1-04-R01` |
| Kısa ders | `KD:a1-praesens`, örneği `KD:a1-praesens-EX01` |
| Wegweiser | `WW:relativ`, bloğu `WW:relativ-B03`, örneği `WW:relativ-B03-1` |

## Yeniden üretme

```
node tools/gramer_denetim_olustur.js
node tests/gramer-denetim.test.js
```

İçerik değişirse dosyalar bu komutla yeniden üretilir. Kimlikler kaynak sırasına bağlıdır. Bir denetim turu sürerken dosyaları yeniden üretmeyin; böylece bulgulardaki kimlikler o turun dosyasıyla eşleşir.
