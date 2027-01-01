# Ders dosyası biçimi

Her dosya bir haftalık metindir. Yeni ders eklemek için: `<kimlik>.json` dosyasını bu klasöre koy, kimliği `index.json` listesine ekle, sonra `./gradlew :core:test` çalıştır (`LessonsTest` bütün dosyaları denetler). Kod değişmez.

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

Gerçek dosyalarda yorum satırı olmaz. Kurallar: her rol oyunu sırasında en çok bir soru; `stress` kelimeleri cümlede aynen geçer; her cümlede Türkçe anlam ve sahne yönergesi vardır.
