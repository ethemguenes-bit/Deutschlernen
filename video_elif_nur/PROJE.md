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

---

## SEÇİLEN TARZ: E · Pastel Boya / Çizgi Film — görsel + Google Flow planı

**Ortak stil (her görsel promptunun sonuna):**
`Soft hand-drawn 2D animated film look, oil pastel and crayon texture on warm paper, gentle pastel palette (blush pink, lavender, mint, cream), rounded simple shapes, visible crayon strokes, storybook illustration, calm and tender mood, no text, no faces visible, empty space in the top third, vertical 9:16.`

**Flow ipuçları:** 9:16 seçin · her klip 8 sn · ilk görseli "stil referansı" olarak diğer üretimlere de ekleyin (tutarlılık) · kamera hareketleri yavaş · Flow'un ürettiği sesi kullanmayacağız (müzik + ElevenLabs) · ekranda yazı istemeyin (yazıları ben ekliyorum).

| # | Seslendirme | Görsel promptu (ChatGPT) | Hareket promptu (Flow) |
|---|---|---|---|
| 1 | "Bir an durun… kendinizi onun yerine koyun." | A small cozy child's room, a little bed with a pink blanket, a teddy bear sitting alone on the bed, a window with soft daylight, toys on the floor, nobody in the room. | Very slow push-in toward the teddy bear, curtains gently moving in a soft breeze, dust particles floating in the sunlight. |
| 2 | "Masum olduğunuz hâlde… cezaevine alındığınızı düşünün." | An empty family living room, a coat still hanging by the door, two adult pairs of shoes gone, small children's shoes left behind, the front door half open, evening light. | Slow pan across the room to the half-open door, light through the door slowly dims, the coat sways slightly. |
| 3 | "Küçük çocuklarınız var… emanet etmek zorunda kalıyorsunuz." | At the door of an unfamiliar house, a mother's hand slowly letting go of a small child's hand, only hands and sleeves visible, two other small children's hands nearby, soft sad light. | The two hands slowly separate, fingers sliding apart, gentle slow motion, camera stays still. |
| 4 | "Peki ya güvende olduğundan emin değilseniz? Ya onlara bir daha sarılamazsanız?" | An empty little girl's bedroom at dusk, a neatly made small bed, a hair clip with small green and white flowers on the nightstand, a turquoise dress hanging on a chair. | Slow push-in toward the flower hair clip, the room light slowly fades from warm to cool lavender. |
| 5 | "Elif Nur Tiftik henüz altı yaşındaydı…" | (Gerçek fotoğraf kullanılacak – ben pastel çerçeveye yerleştiriyorum. İsterseniz pastel illüstrasyonu da ekleyebiliriz.) | — (fotoğrafı hareketlendirmeyin) |
| 6 | "…iki kardeşiyle birlikte akrabalarına emanet edildi." | Three small children seen from behind, holding hands, walking up a path toward an unfamiliar grey house on a hill, small backpacks, cloudy pastel sky. | The children walk slowly forward along the path, clouds drift, camera slowly follows from behind. |
| 7 | "Ama Elif Nur korunamadı… hayatını kaybetti." | An empty wooden swing hanging from a tree in a quiet pastel garden at sunset, a few flower petals on the ground, no people. | The empty swing moves gently back and forth, a few petals drift away in the wind, very slow. |
| 8 | "Şimdi kendinize sorun… çocukları mı çekmeli?" | A small child's drawing of a family (mother, father, three children) pinned on a wall, the parents in the drawing partly faded, soft light. | Slow push-in on the drawing, the faded parents slowly fade a bit more. |
| 9 | "Çocukların suçu yok! Bir çocuğun üstün yararı her şeyden önce gelmeli." | A small child's hand reaching up toward an adult's hand in warm sunrise light, the hands almost touching, pastel sky, hopeful. | The hands slowly move closer and gently hold each other, sunrise light grows warmer. |

**Not:** 5. sahnede gerçek bir çocuğun yüzünü yapay zekâyla hareketlendirmeyi önermiyorum; tekinsiz görünebilir ve aileyi incitebilir. Gerçek fotoğraf sabit kalsın.

---

## Seslendirme v2 (Flow kliplerine göre, sahne sahne)
```
[soft, calm] Bir an durun… [pause] Bir an için… kendinizi onun yerine koyun.

[serious, slow] Masum olduğunuz hâlde… eşinizle birlikte cezaevine alındığınızı düşünün.

[concerned] Küçük çocuklarınız var. Onlara bakacak kimseniz yok. [sad] Çocuklarınızı emanet etmek zorunda kalıyorsunuz.

[anxious, quiet] Peki ya güvende olduklarından emin değilseniz? [pause] [trembling] Ya onlara… bir daha sarılamazsanız?

[long pause] [sad, restrained] Elif Nur Tiftik… henüz altı yaşındaydı. Anne ve babası cezaevine girdikten sonra, iki kardeşiyle birlikte akrabalarına emanet edildi.

[heavy] Ama Elif Nur… korunamadı. [pause] [whispers] Bakımsızlık nedeniyle hayatını kaybetti.

[long pause] [firm, questioning] Şimdi kendinize sorun: [pause] Bir anne ve babanın cezasını… çocukları mı çekmeli?

[strong, emotional] Çocukların suçu yok! [pause] [firm, warm] Bir çocuğun üstün yararı, her şeyden önce gelmeli.
```
Flow klipleri: 1 oyuncak ayı · 2 boş ev/kapı · 3 ayrılan eller · 4 çiçekli toka (alındı).

## Haber görüntülü versiyon — `nur_elif_haber_goruntulu.mp4` (48.8 sn)
Kaynak: kullanıcının yüklediği haber videosu (103 sn, İHA/DHA görüntüleri) + 2 ev fotoğrafı.
Kurgu: 0–3.4 fotoğraf kancası → 3.4–16.5 haber (çatı katı, aç bırakıldılar) → 16.5–34.1 (anne-baba cezaevinde; yatak ve kapı fotoğrafları) → 34.1–44.4 (Nur Elif kurtarılamadı; haber görüntüsü burada biter) → anma kartı, başlık "Babaanne, hala ve amca tutuklandı".
Ses: haber muhabirinin orijinal anlatımı + alt müzik. Gözaltı bölümünde muhabir sesi kapalı (o bölümde amcanın başka suçtan tutuklandığı ve babaannenin arandığı söyleniyor; kullanıcının bilgisiyle çelişiyor).
Not: "Cani" ifadesi videoya konmadı (tutuklama ≠ mahkûmiyet). Haberde isim "Nur Elif" geçiyor.
