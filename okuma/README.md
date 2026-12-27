# Satzheft okuma kütüphanesi

Açık lisanslı Almanca okuma metinleri. Uygulamada **Öğren › Hikâyeler** listesinde görünür.

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `A1.json`, `A2.json`, `B1.json` | Kaynak veri: her seviyede metinler. Elle düzenlenen tek yer burası. |
| `kaynak/<ID>.txt` | Yeni metinlerin kısa yazım biçimi (biçim açıklaması: `tools/okuma_yaz.js` başı). `node tools/okuma_yaz.js` bunları seviye dosyalarına aktarır. |
| `kaynak/_meta.json` | Klexikon / MiniKlexikon maddelerinin sürüm numarası ve yazar listesi; sitelerin API yanıtından üretildi. |
| `schema.json` | JSON Schema 2020-12. Denetim: `python3 okuma/validate.py` |
| `ARASTIRMA.md` | Kaynak ve lisans araştırması: hangi site kabul edildi, hangisi neden dışarıda kaldı |
| `zum-adaylar.json` | ZUM Deutsch Lernen'de lisansı doğrulanan aday metinler |
| `sources.json`, `licenses.json`, `validation-report.json`, `ATTRIBUTION.md` | `node tools/okuma_build.js` ile üretilir, elle düzenlenmez |

Uygulamanın yüklediği `okumaveri.js` de aynı komutla üretilir. Test: `node tests/okuma.test.js`.

## Köken etiketleri (`origin`)

- `acik-lisans-uyarlama`: CC BY-SA 4.0 / CC BY 4.0 / CC0 kaynaktan uyarlama. `source` alanı (yayıncı, sayfa, yazarlar, lisans bağlantısı, erişim tarihi) ve `modifications` listesi zorunlu. CC BY-SA kaynaktan yapılan uyarlama da CC BY-SA 4.0 lisanslıdır.
- `kamu-mali-uyarlama`: telif süresi dolmuş eserden uyarlama. Kaynak künyesi zorunlu.
- `ozgun-ai`: yapay zekâ ile yazılmış özgün metin. `source` her zaman `null`; uydurma kaynak yazılmaz. Bu metinler de kütüphanenin geri kalanı gibi CC BY-SA 4.0 lisanslıdır (proje sahibinin kararı, 2026-12-27).

Kelime sayısı rehber aralığın biraz altında kalan birkaç metin (A2-07, B1-02, B1-09, B1-10) proje sahibinin onayıyla bu hâliyle tutuluyor; derleme aracı bunlar için yalnızca uyarı verir.

NC, ND ve lisansı belirsiz içerik kabul edilmez. Goethe, telc, DW, Hueber ve Klett içeriği kullanılmaz. Derleme aracı bu kuralları denetler; biri bozulursa durur.

## Yeni metin eklerken

1. Lisansı kaynağın kendi sayfasında doğrula (ZUM: H5P metadata; Klexikon/MiniKlexikon: sayfa altı lisans + sürüm numarası).
2. Metni `okuma/kaynak/OK-<seviye>-<sıra>.txt` olarak yaz (ya da doğrudan seviye dosyasına ekle).
3. `node tools/okuma_yaz.js` → `node tools/okuma_build.js` → `python3 okuma/validate.py` → `node tests/okuma.test.js`.
