# Sahne dosyası biçimi

Bu klasördeki 19 dosya 1.0'ın dersleridir ve olduğu gibi kalır; ilerleme bunların kimliğine ve cümle sırasına bağlıdır. 2.0'ın getirdiği diyalog ve dallar `sahneler/<kimlik>.ek.json` dosyalarından eklenir. Yeni sahneler `sahneler/` klasöründedir ve elle yazılmaz: `icerik/sahneler/*.txt` düzenlenir, `python3 araclar/icerik-uret.py` çalıştırılır. Yazım kuralları o betiğin başındadır.

**Şema sürümü:** `schema` yoksa 1, yeni sahnelerde 2. Uygulama tanımadığı alanı yok sayar.

2. sürümün eklediği alanlar:

| Alan | Anlamı |
|---|---|
| `category`, `packs` | Konu (10) ve meslek paketleri (6) |
| `goalTr` | Sahnenin amacı |
| `grammar` | Sahnede geçen gramer konuları |
| `dialogue` | Sırayla sözler: `who` P (partner) ya da S (kullanıcı), `de`, `tr`, `alternatives`; `sentence` varsa o söz ezber cümlesidir |
| `branches` | `at`: hangi sözde ayrıldığı; `choiceTr`, `de`, `tr`, `lines`: dalın devamı; `back`: ana diyaloğa dönülen yer, yoksa konuşma dalda biter |
| `sentences[].patternId` | `kaliplar/kaliplar.json` içindeki kalıp. Yalnız eşleşme kesinse yazılır |
| `imagePrompt` | Görsel için İngilizce betimleme |

## 1. sürümün alanları

```json
{
  "id": "a2-paket",                       // dosya adıyla aynı; yayından sonra değiştirme, ilerleme buna bağlı
  "topic": "Paket teslimatı",             // listedeki konu adı
  "level": "A2",                          // A1 · A2 · B1 · B2 · C1
  "titleDe": "Paketzustellung", "titleTr": "Paket teslimatı",
  "scenarioTr": "Kuryesin. Kapıyı çaldın…",
  "sentences": [{
    "de": "Guten Tag, ich habe ein Paket für Sie.",
    "tr": "İyi günler, sizin için bir paketim var.",
    "situation": "Kapıyı açan kişiyi selamla…",      // Almancası gizliyken görünen sahne yönergesi
    "words": [{ "de": "das Paket", "tr": "paket" }],
    "pattern": { "de": "Ich habe … für Sie.", "tr": "Sizin için bir … var." },
    "alternatives": ["Hallo, ein Paket für Sie."],   // bunlar da doğru sayılır
    "stress": ["Paket"],                             // prova gününde altı çizilir; cümlede geçtiği gibi
    "tip": "…",                                      // isteğe bağlı telaffuz ya da gramer notu
    "slots": ["Müller"],                             // isteğe bağlı: kişiye göre değişen bölüm, yerine ne denirse kabul
    "transforms": [{ "askTr": "Çoğul yap: iki paket.", "de": "Ich habe zwei Pakete für Sie.", "accept": [] }]
  }],
  "rolePlay": {
    "partnerRole": "Müşteri", "userRole": "kurye", "introTr": "…",
    "turns": [{ "de": "Von wem ist das Paket?", "tr": "Paket kimden?", "ideas": ["…"], "surprise": false }]
  },
  "freeTasks": ["…"]                      // "Serbest konuşma" görevleri
}
```

Gerçek dosyalarda yorum satırı olmaz. `./gradlew :core:test` bütün dosyaları denetler (`LessonsTest`). Kurallar: her rol oyunu sırasında en çok bir soru; `stress` kelimeleri cümlede aynen geçer; her cümlede Türkçe anlam ve sahne yönergesi vardır.
