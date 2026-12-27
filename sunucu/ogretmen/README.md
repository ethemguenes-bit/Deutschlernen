# Konuşma öğretmeni sunucusu

Satzheft'in yapay zekâ konuşma öğretmeni için küçük bir Cloudflare Worker. **Henüz kurulmadı.** Kurulup adresi `ogretmen.js` içindeki `OGR_SUNUCU` satırına yazılana kadar bölüm uygulamada görünmez.

## Teknik plan

| Konu | Karar |
|---|---|
| Neden sunucu | Uygulama GitHub Pages'te durağan dosyalardır; istemciye konan anahtarı herkes okuyabilir. Anahtar yalnız sunucunun gizli değişkenindedir. |
| Akış | Uygulama → Worker (kod, sınır, bütçe, girdi denetimi) → Anthropic API → Worker (çıktı denetimi) → uygulama |
| Kimlik | Uygulamada hesap yok. Her kişiye ayrı erişim kodu verilir; sunucuda yalnız kodun özeti (sha256) durur. Kod silinince erişim kapanır. |
| Kaynak denetimi | Yalnız `IZINLI_KAYNAK` ve Android uygulamasının yerel adresi. Tek başına koruma sayılmaz; asıl koruma erişim kodudur. |
| Kişi sınırı | Günde `GUNLUK_MESAJ` mesaj (UTC günü), konuşma başına 12 mesaj, mesaj başına 500 harf |
| Bütçe | Ayda `AYLIK_BUTCE_USD`. Olabilecek en yüksek ücret çağrıdan **önce** ayrılır, sonra gerçek tutarla değiştirilir. Kalan bütçe ayrılacak tutara yetmezse çağrı yapılmaz. |
| Saklanan veri | Takma ad → günlük mesaj sayısı ve aylık toplam tutar. Konuşma metni, kod ve IP sunucuda saklanmaz, günlüğe yazılmaz. |
| Anthropic'e giden veri | Konuşma metni, seviye, senaryo, zayıf gramer konularının kimlikleri. Takma ad gitmez. Anthropic'in saklama süresi modele ve hesabın ayarına bağlıdır; bazı modeller 30 gün saklama ister. |
| Cihazda kalan | Erişim kodu (yedeğe girmez) ve düzeltilen konu kimlikleri (`S.ogr`). Konuşma ekrandan çıkınca silinir. |
| Kötüye kullanım | Öğrenci metni yönerge değil, diyalog sayılır. Yanıt şemaya uymazsa gösterilmez; konu kimliği katalogda yoksa atılır; metin HTML olarak işlenmez. |
| Hata | Yanıt gelmezse uygulama bunu söyler ve yazılanı kutuda tutar. Hazır ya da uydurma yanıt göstermez. |

### Maliyet tahmini

Gerçek modelle ölçülmedi. İstek yaklaşık 8–13 KB metin, yanıt birkaç yüz token'dır. Milyon token'ı 4 $ girdi / 20 $ çıktı olan bir modelde mesaj başına kabaca 0,01–0,03 $ beklenir. Aynı fiyatta çağrı başına geçici olarak ayrılan tutar yaklaşık 0,13–0,46 $'dır; ay sonuna yakın bütçenin son bölümü bu yüzden kullanılamayabilir.

## Kurulum

Gerekenler: Cloudflare hesabı, ödeme yöntemi tanımlı Anthropic Console hesabı, Node.js 22 ya da üstü.

1. Anthropic Console'da bu iş için ayrı bir çalışma alanı aç, aylık harcama sınırı koy ve o alana özel bir API anahtarı oluştur. Bu sınır, sunucudaki bütçenin ikinci güvencesidir.
2. Bu klasörde `npm ci`, sonra `npx wrangler login`.
3. Gizli değerleri gir. Hiçbirini dosyaya, sohbete ya da GitHub'a yazma:
   ```sh
   npx wrangler secret put ANTHROPIC_API_KEY
   npx wrangler secret put MODEL          # Anthropic'in model listesindeki tam kimlik
   npx wrangler secret put FIYAT_GIRDI    # milyon girdi token'ı, dolar (Anthropic fiyat sayfasından)
   npx wrangler secret put FIYAT_CIKTI    # milyon çıktı token'ı, dolar
   npm run kod -- takma-ad                # kişi başına bir kez; gerçek ad yazma
   npx wrangler secret put KODLAR         # {"takma-ad":"özet", ...}
   ```
4. `wrangler.jsonc` içindeki günlük sınırı ve aylık bütçeyi ayarla, sonra `npm run deploy`.
5. Çıkan `https://…workers.dev` adresini `ogretmen.js` içindeki `OGR_SUNUCU` satırına yaz, sürümü yükselt ve testleri çalıştır.
6. Açmadan önce gerçek modelle her seviyeden örnek konuşmaları bir Almanca öğretmenine incelet.

- **Yedek model:** `YEDEK_MODEL` `"default"` iken model güvenlik nedeniyle yanıt vermezse Anthropic isteği başka bir modelle yeniden dener. Seçilen model bunu desteklemiyorsa değeri `""` yap.
- **Model değişince** fiyatları da güncelle; bütçe hesabı onlara dayanır.
- **Yaş:** Erişim kodunu yalnız yetişkinlere ver. Çocuklar için veli onayı ve ayrı hukuki inceleme gerekir.
- **Kapatma:** `OGR_SUNUCU` satırını boşalt ya da `npx wrangler secret put KODLAR` ile `{}` gir.

## Geliştirme

- `src/istem.js` yönerge, senaryolar ve yanıt biçimi · `src/cekirdek.js` denetim ve akış · `src/sayac.js` sınırlar · `src/index.js` Worker girişi.
- Gramer kataloğu değişince `npm run konular`.
- Test (ağ ve anahtar gerekmez): depo kökünde `node tests/ogretmen.test.js`.
