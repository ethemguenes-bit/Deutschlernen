# ElevenLabs seslendirme listeleri

Uygulamadaki tüm kelimeler (A1–B1: `index.html` → `WORD_DATA`, B2–C1: `ileri.js` → `ILERI_KELIME`), seviyeye göre, artikelleriyle birlikte.
Her seviyenin içinde tekrar eden kelimeler tek bir kez yazıldı. Kelimeler 50'şerli bölümlere ayrıldı; her bölüm tek satırdır ve ElevenLabs'e tek seferde yapıştırılabilir (en uzunu yaklaşık 2.000 karakter).

| Seviye | Kelime | Bölüm |
|---|---|---|
| A1 | 650 | 13 |
| A2 | 650 | 13 |
| B1 | 1100 | 22 |
| B2 | 158 | 4 |
| C1 | 383 | 8 |

## Dosyalar

- `XX_break.txt`: kelimeler arasında `<break time="1.0s" />` var. **Eleven Multilingual v2 / Flash / Turbo** modellerinde kullanın; bu modeller 1 saniyelik sessizlik bırakır.
- `XX_pause.txt`: kelimeler arasında `[pause]` var. **Eleven v3** modelinde kullanın (v3, `<break>` etiketini desteklemez).
- `XX_liste.csv`: sıra numarası, kelime ve bölüm numarası. Ses dosyalarını sonradan kelimelerle eşleştirmek için kullanılır.

`===== ... =====` başlık satırlarını ElevenLabs'e yapıştırmayın, sadece altındaki satırı yapıştırın.
