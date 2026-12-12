# YUSUF, SEN NE İSTEMİŞTİN?

## Senaryo
```
[Başlangıç – Siyah ekran]
Yusuf, sen ne istemiştin?
Bir oyuncak mı? / Yeni bir kıyafet mi? / Güzel bir tatil mi?
Hayır…
Sen yalnızca hastane odanda annene yakın olmak istemiştin.
Henüz 6 yaşındaydın.
Bir çocuğun annesine ihtiyaç duyması ne zaman bu kadar zorlaştı?
Yusuf Kerim'i unutmadık.
Çocukların üstün yararı her koşulda korunmalı.
```

## Kayıtlardaki fotoğraf
`yusuf_kerim_foto.jpg`: Gergerlioğlu'nun TBMM konuşmasında elinde tuttuğu fotoğraf (videodan alınan kare, 350×540, düşük çözünürlük).
Yusuf hastane yatağında, haki tişörtlü. Videoda kendi gerçek fotoğrafı olarak bu kullanılmalı.

**Öneri:** Yapay zekâyla Yusuf'un *yüzünü* üretmeyin. Gerçek bir çocuğun sahte "gerçekçi" fotoğrafı, gerçek fotoğraf sanılabilir ve haberin güvenilirliğine zarar verebilir. Gerçek fotoğraf kimliği verir; AI görselleri sadece sembolik sahneler olsun (yüz yok, arkadan, eller, objeler).

## ChatGPT görsel promptları — gerçekçi (dikey 9:16)

**Ortak stil (her promptun sonuna ekleyin):**
`Photorealistic, shot on 35mm film, natural window light, muted desaturated colors, soft shadows, shallow depth of field, subtle film grain, quiet and sad mood, vertical 9:16, empty space in the top third for text, no visible faces, no text, no logos.`

| # | Senaryo satırı | Prompt |
|---|---|---|
| 1 | "Yusuf, sen ne istemiştin?" (siyah ekrandan açılış) | `A dark hospital room at night, a single thin beam of light from a half-open door falling across a small empty child's bed.` |
| 2 | "Bir oyuncak mı?" | `A small worn plush teddy bear sitting alone on a white hospital windowsill, rain drops on the glass behind it.` |
| 3 | "Yeni bir kıyafet mi?" | `A tiny folded child's sweater and a pair of small sneakers placed neatly on a hospital chair, untouched.` |
| 4 | "Güzel bir tatil mi?" | `A faded child's crayon drawing of the sea and a sun, taped to a pale hospital wall above a bed.` |
| 5 | "Hayır…" | `Close-up of an IV drip stand and a hospital bed rail in dim light, everything still and silent.` |
| 6 | "…annene yakın olmak istemiştin" | `A small boy seen from behind, sitting on a hospital bed wearing a knitted hat, looking toward the closed door of the room, waiting.` |
| 7 | "Henüz 6 yaşındaydın." | `Close-up of a small child's hand with a hospital wristband resting on a white blanket, reaching toward an empty space beside the bed.` |
| 8 | "…ne zaman bu kadar zorlaştı?" | `An empty chair next to a child's hospital bed, a woman's cardigan hanging on it, cold morning light.` |
| 9 | "Yusuf Kerim'i unutmadık." | `A mother's hand and a small child's hand holding each other on a hospital blanket, warm golden light, close-up, faces out of frame.` |

Google Flow ile hareketlendirme (isteğe bağlı): `Very slow camera push-in, subtle dust particles in the light, no other movement, 8 seconds.`

## Beste — "Yusuf'un Ninnisi" (kısa, enstrümantal)

Dinlemek için kaba taslak: `beste_taslak.mp3` (bilgisayarla sentezlenmiş, sadece melodiyi duymanız için).

- **Ton:** La minör · **Tempo:** 72 BPM · **Ölçü:** 4/4 · **Süre:** ~53 sn (16 ölçü)
- **Çalgılar:** müzik kutusu (melodi) → piyano + bas → yumuşak yaylılar. Davul yok.
- **Karakter:** ninni gibi, sade, hüzünlü; finalde sıcak ama umut kırıntısı olan bir çözüm.

| Ölçü | Süre | Senaryo | Akor | Melodi (her nota 1 vuruş, h = 2, w = 4) | Doku |
|---|---|---|---|---|---|
| 1–4 | 0–13 sn | "Yusuf, sen ne istemiştin?" | Am – F – Am – G | E5 D5 C5 D5 · C5h A4h · E5 D5 C5 E5 · D5(3) B4 | Sadece müzik kutusu |
| 5–7 | 13–23 sn | oyuncak / kıyafet / tatil | Am – F – C | A4 C5 E5 C5 · A4 C5 F5 C5 · G5 E5 C5 E5 | + alçak piyano bas |
| 8 | 23–27 sn | "Hayır…" | G | D5w (uzun, tek nota) | Her şey susar, tek nota |
| 9–12 | 27–40 sn | "annene yakın olmak… 6 yaşındaydın" | Am – F – Dm – E | E5h A5h · G5 F5 E5 C5 · D5h F5h · E5(3) G#4 | + yaylılar girer, E akoru gerilim |
| 13–14 | 40–47 sn | "ne zaman bu kadar zorlaştı?" | F – G | A4 C5 F5h · B4 D5 G5h | Yükselen, soru gibi |
| 15–16 | 47–53 sn | "unutmadık… üstün yararı" | C – Am | E5h D5 C5 · A4w | Müzik kutusu tek başına biter |

### Müzik yapay zekâsı için prompt (Suno / Udio / ElevenLabs Music)
```
Instrumental, 72 BPM, A minor, 4/4, ~50 seconds. A fragile music box lullaby melody opens alone,
then soft felt piano and low warm bass enter. At ~23 seconds everything stops except one long note.
Then gentle cinematic strings swell softly with rising tension, and resolve back to the lone music box
ending on a quiet A minor chord. Sad, tender, hopeful, intimate, hospital-at-night mood.
No drums, no vocals, no build-up drops. Chord progression: Am F Am G | Am F C G | Am F Dm E | F G C Am.
```

## ElevenLabs seslendirme metni

**Model:** Eleven v3 · **Stability:** Natural · **Speed:** 0.9 · **Ses:** sıcak, yumuşak, alçak tonlu (kadın ya da sakin erkek sesi). Hüzünlü ama ağlamaklı değil.

```
[soft, gentle, slow] Yusuf… [pause] sen ne istemiştin?

[curious, softly] Bir oyuncak mı? [short pause]
Yeni bir kıyafet mi? [short pause]
Güzel bir tatil mi?

[long pause] [quietly, sad] Hayır…

[tender, emotional, slow] Sen yalnızca… hastane odanda… annene yakın olmak istemiştin.

[pause] [whispering, sad] Henüz altı yaşındaydın.

[long pause] [serious, thoughtful] Bir çocuğun annesine ihtiyaç duyması… [pause] ne zaman bu kadar zorlaştı?

[long pause] [warm, firm] Yusuf Kerim'i unutmadık.

[serious, calm, clear] Çocukların üstün yararı… her koşulda korunmalı.
```
Beklenen süre: ~35–40 sn.
