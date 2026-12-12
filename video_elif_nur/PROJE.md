# Elif Nur Tiftik — "Bir Kez de Siz Onun Yerinde Olun!"

> ⚠️ **Doğrulama:** Videodaki olaylar (6 yaş, anne ve babanın tutuklanması, akrabalara emanet edilmesi, bakımsızlık nedeniyle ölüm) sizin senaryonuza dayanıyor. Paylaşmadan önce kaynağını (haber, aile açıklaması) ve tarihini kontrol edin. Kaynak bağlantısını tweet'in ilk yanıtına koyun.
> ⚠️ **Tutarsızlık:** Senaryoda "İki küçük çocuğunuz var" deniyor, ama Elif Nur "iki kardeşiyle" emanet edilmiş, yani üç çocuk. Seslendirmede "Küçük çocuklarınız var" diye değiştirdim.

## Tasarım örnekleri (`tasarim_ornekleri/`)
| | Tarz | His |
|---|---|---|
| A | Sabah Işığı: krem zemin, pencereden süzülen ışık, oyuncak ayı | Yumuşak, şefkatli |
| B | Çocuk Defteri: çizgili defter, pastel boya çizimler, fosforlu kalem | Çocuğun gözünden, masum |
| C | Gece Lambası: lacivert gece, sıcak lamba ışığı, zarif italik yazı | Sinematik, hüzünlü |
| D | Dosya / Belgesel: kraft kâğıt, dosya, "KORUNAMADI" damgası, polaroid | Sert, belgesel |

Seçilen tarza göre ChatGPT görsel promptları hazırlanacak.

## ElevenLabs seslendirme (Eleven v3, duygu talimatlı)
**Ayar:** Stability: Natural · Speed: 0.9–0.95 · Ses: sıcak, olgun bir kadın sesi (anne sesi gibi), ağlamaklı değil.

```
[soft, calm] Bir an durun… [pause] Bir an için… kendinizi onun yerine koyun.

[serious, slow] Masum olduğunuz hâlde, eşinizle birlikte cezaevine alındığınızı düşünün.

[concerned] Küçük çocuklarınız var. [pause] Onlara bakacak kimseniz yok. [sad] Çocuklarınızı emanet etmek zorunda kalıyorsunuz.

[anxious, quiet] Peki ya çocuklarınızın güvende olduğundan emin değilseniz? [pause] [trembling] Ya onlara… bir daha sarılamazsanız?

[long pause] [sad, restrained] Elif Nur Tiftik henüz altı yaşındaydı. Anne ve babası cezaevine girdikten sonra, iki kardeşiyle birlikte akrabalarına emanet edildi.

[heavy] Ama Elif Nur… korunamadı. [pause] [whispers] Bakımsızlık nedeniyle hayatını kaybetti.

[long pause] [firm, questioning] Şimdi kendinize sorun: [pause] Bir anne ve babanın cezasını… çocukları mı çekmeli?

[strong, emotional] Çocukların suçu yok! [pause] [firm, warm] Bir çocuğun üstün yararı, her şeyden önce gelmeli.
```
Eleven v2 / Multilingual v2 için: köşeli parantezli etiketleri silin, `[pause]` yerine `<break time="0.8s" />`, `[long pause]` yerine `<break time="1.5s" />` yazın.
