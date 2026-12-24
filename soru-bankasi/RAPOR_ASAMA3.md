# Aşama 3 raporu · Akıllı tekrar ve kişisel plan

Tarih: Aralık 2026 · Sürüm v98

## Yapılanlar

- **Ortak ilerleme:** Bir soruya hangi bölümden cevap verilirse verilsin, sonuç aynı banka kimliğiyle tek kayda (`S.soru`) yazılıyor.
  - Bu bölümler: Soru bankası, kısa ders testleri, hikâye mini alıştırmaları, pilot hikâyelerin boşluk soruları.
  - Tam gramer derslerinin alıştırmaları kendi kayıtlarında (`S.gkd`) kalıyor; zayıf konu hesabına onlar da katılıyor.
- **Aralıklı tekrar:**
  - Yanlış cevaplanan soru ertesi gün tekrara gelir.
  - Zamanı gelmiş tekrarda doğru cevaplandıkça aralık 3, 7, 14 ve 30 güne uzar; ardından soru öğrenildi sayılıp takvimden çıkar.
  - Yeniden yanlış yapılırsa takvim baştan başlar. Zamanı gelmeden verilen doğru cevap takvimi değiştirmez.
  - İlk seferde doğru cevaplanan soru takvime girmez.
- **Yanlışlar:**
  - "Yanlışlarım": son cevabı yanlış olan bütün sorular.
  - "Tekrar zamanı gelenler": bugün tekrarı gelenler, en çok gecikenler önce. Bir oturum en çok 20 soru.
  - Test sonunda kaç sorunun takvime girdiği yazılıyor.
- **Zayıf konular:**
  - Konu başına en az 4 cevap ve son cevaplara göre başarı %70'in altında.
  - Banka ve tam ders alıştırmaları birlikte sayılıyor.
  - En zayıf 5 konu Akıllı tekrar ekranında; her satır o konunun sayfasını açıyor.
- **Zorluk:** Soru bankasında karışık test için Hepsi / Kolay / Orta / Zor seçimi var.
  - Zorluk otomatik atanıyor: seçmeli 1, yazma ve cümle kurma 2, çeviri 3; B2'de bir basamak yukarı.
  - Bu yüzden B2'de "Kolay" seçiminde çok az soru çıkıyor.
- **Testler:**
  - seviye karışık testi (vardı)
  - yeni "Bütün seviyelerden karışık"
  - konu testi (Aşama 2)
  - alt konu testleri (vardı)
- **Kişisel günlük plan** (Akıllı tekrar ekranında, Bugün çalış ayarındaki seviye ve dakikaya göre):
  1. tekrar zamanı gelen sorular
  2. en zayıf konu
  3. seviyedeki sıradaki yeni gramer konusu
  4. Bugün çalış kart tekrarı
  5. 15 dakika ve üstü seçilmişse sıradaki hikâye
  - Tamamlanan adım ✅ ile işaretleniyor.

## Testler

- **`tests/akilli-tekrar.test.js` (23 kontrol):**
  - takvim sahte saatle gün gün ilerletilerek sınanıyor
  - geciken soruların sırası
  - bilinmeyen kimliklerin dışarıda kalması
  - zayıf konu hesabı (banka ve ders birlikte)
  - kısa ders, hikâye ve pilot kayıt kancaları
- **Bütün test dosyaları geçti (9).**
- **Tarayıcıda:**
  - plan ve zayıf konu ekranı
  - tekrar oturumu
  - zorluk filtresi
  - bütün seviyelerden karışık test
  - kısa ders ve hikâye cevaplarının ortak kayda yazılması
  - sonuç ekranındaki takvim notu
  - Aşama 2 akışları (24 kısa ders, 15 hikâye, 25 pilot, Wegweiser)
  - menü (360 px)
  - Hiç hata yok.

## Bilinen eksikler

- **Wegweiser (rehber.html) mini testleri ortak kayda yazılmıyor.** Wegweiser ayrı bir sayfa ve kendi kaydını tutuyor; bağlamak sonraki iş.
- **Tam ders alıştırmaları tekrar takvimine girmiyor.** Bu alıştırmaların tipleri (hata düzeltme, dönüştürme…) ders ekranında çözülüyor. Zayıf konu satırı konuyu açıyor; orada "Yalnız yanlışlarımı çöz" düğmesi var.
- **Kelime kartları, Poliglot ve Daha iyi söyle kendi takvimlerini kullanmaya devam ediyor;** tek bir ortak takvimde birleştirilmedi.
- **Plan tavsiye niteliğinde.** Süre tahmini yapmıyor; dakika ayarı yalnızca hikâye adımını açıp kapatıyor.
- **Aşama 4+ (konu başına 30 soru) yapılmadı.**
