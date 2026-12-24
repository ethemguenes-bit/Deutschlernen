# Aşama 4 raporu · Soru bankasının genişletilmesi

Hedef: her müfredat konusunda en az 30 soru. Sayıya banka soruları ve tam gramer derslerinin alıştırmaları birlikte giriyor. 158 konu × 30 = 4740.

İş seviye partileri hâlinde yapılıyor. Her parti ayrı PR olarak gelir ve bir sonraki parti onay bekler.

| Parti | Durum | Yeni soru | Kalan (başlangıç → şimdi) |
|---|---|---|---|
| A1 | **tamam (v99)** | 164 | 164 → 0 |
| A2 | bekliyor | — | 162 |
| B1 | bekliyor | — | 154 |
| B2 | bekliyor (iki partide) | — | 627 |
| C1 | bekliyor (iki partide) | — | 691 |
| C2 | bekliyor | — | 406 |

Toplamda hedefe kalan: 2204 → **2040**.

## A1 partisi (v99)

- **Konular:** 22 A1 konusu 30 soruya tamamlandı. Kalan 6 konu (A1-03, A1-04, A1-08, A1-19, A1-20, A1-23) zaten 30'un üstündeydi.
- **En çok soru eklenenler:**
  - A1-11 Nominativ: 17
  - A1-28 Perfekt girişi: 17
  - A1-09 belirsiz artikel ve artikelsiz kullanım: 16
  - A1-13 Akkusativ şahıs zamirleri: 16
  - A1-21 Satzklammer: 16
  - A1-18 yüklem ve zarf görevinde sıfat: 15
- **Tipler:**
  - 100 çoktan seçmeli
  - 41 boşluk doldurma (yazarak)
  - 23 cümle kurma
- **Her soruda:** seviye, müfredat konusu, (varsa) alt konu, zorluk ve Türkçe açıklama var. Kuralı açıklama satırı veriyor; yanlış şıkların neden yanlış olduğu sorunun tipine göre açıklamada geçiyor.
- **Tekrar kontrolü:** Bankada birebir var olan 7 soru derleyici tarafından yakalandı ve farklı sorularla değiştirildi.
- **Doğrulama:**
  - Her soru uygulamada doğru cevapla çözüldü ve hepsi doğru sayıldı.
  - Yazılı cevapların hepsi kabul ediliyor.
  - Çoktan seçmelilerde doğru şık seçenekler arasında ve şıklar tekil.
  - Cümle kurma soruları tek bir doğru dizilime sahip ya da alternatif dizilim kabul ediliyor.
- **Kaynak dosya:** `soru-bankasi/yeni/A1-parti1.txt` (okunur metin). `tools/soru_bankasi_ekle.js` bu dosyayı bankaya ekler; aynı dosya iki kez eklenemez.

## Uygulamadaki değişiklikler

- **Karışık testler alt konusu olmayan soruları da içeriyor.** Seviye testinde ve "bütün seviyeler" testinde artık o seviyenin bütün banka soruları var.
- **Soru bankası ekranında yeni "Diğer müfredat konuları" bölümü.** O seviyede hiçbir alt konunun kapsamadığı müfredat konuları burada listeleniyor (A1: Nominativ, yüklemde sıfat, bağlaçlar, Perfekt).

## Doğruluk notu

Sorular Satzheft'in kendi içeriği. Kurallar GER (Avrupa Ortak Başvuru Metni) A1 düzeyi ve yaygın A1 ders programlarındaki gramer kapsamına göre hazırlandı; resmî bir soru havuzu değil.

İnsan (öğretmen) incelemesi yapılmadı. Kullanıcılar her sorunun altındaki "Hata bildir" ile sorun bildirebilir.
