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

## ChatGPT görsel promptları
Boyut: **dikey 9:16**. Görsellerde yüz ve yazı olmasın. Sahne promptunun sonuna seçtiğiniz tarzın stil satırını ekleyin.

### Sahne promptları
1. **Boş ev (Sahne 2):** `An empty family living room, children's toys left on the floor (a small doll, colorful blocks, a toy car), two small pairs of shoes by the door, a coat still hanging, quiet and abandoned feeling, nobody in the room.`
2. **Boş çocuk odası (Sahne 3):** `An empty little girl's bedroom, a neatly made small bed, one stuffed teddy bear sitting alone on the pillow, a hair clip with small green and white flowers on the nightstand, soft light from a window.`
3. **Kardeşler (Sahne 4, isteğe bağlı):** `Three small children seen from behind, holding hands, walking toward an unfamiliar house, a small backpack on each, no faces visible.`
4. **Kapanış (Sahne 5):** `A single small child's hand reaching for an adult's hand through soft light, the hands almost touching, hopeful but sad.`

### Stil satırları
- **A · Sabah Işığı:** `Style: soft morning window light, warm cream and beige tones, gentle pastel palette, cinematic photograph, shallow depth of field, light film grain, lots of empty space in the top third.`
- **B · Çocuk Defteri:** `Style: a child's crayon and colored-pencil drawing on lined notebook paper, naive hand-drawn style, simple shapes, bright but soft colors, white paper background.`
- **C · Gece Lambası:** `Style: night scene, deep navy blue shadows, a single warm bedside lamp glow, cinematic, moody, soft film grain, lots of dark empty space at the top.`
- **D · Dosya / Belgesel:** `Style: documentary photograph, slightly desaturated, muted earthy tones, natural light, realistic, printed-photo look with subtle grain.`

### E · Pastel Boya / Çizgi Film (yeni öneri)
Stil satırı (her sahne promptunun sonuna):
`Style: soft hand-drawn 2D animated film look, oil pastel and crayon texture on warm paper, gentle pastel palette (blush pink, lavender, mint, cream), rounded simple shapes, visible crayon strokes, storybook illustration, calm and tender mood, no text, lots of empty space in the top third, vertical 9:16.`

Ek sahne (Sahne 1 – açılış):
`A small cozy child's room drawn in pastel crayon, a little bed with a pink blanket, a teddy bear sitting alone, a window with soft daylight, toys on the floor, nobody in the room.`

Elif Nur'un fotoğrafından illüstrasyon (isteğe bağlı, aileden izin alınarak):
Fotoğrafı ChatGPT'ye yükleyip: `Turn this photo of a little girl into a soft pastel crayon storybook illustration. Keep her long curly dark hair, the turquoise dress and the green-white flower details. Gentle, respectful, warm cream background, no text.`
