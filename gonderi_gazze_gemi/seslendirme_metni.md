# Seslendirme metni – iki ses, duygu etiketli (ElevenLabs v3 ses etiketleri; her ses tek paragraf)

**Ses 1 – Haber sesi (kadın, ör. Nazlı – News Anchor)**
Genel ton: ciddi, net, kontrollü; veriler vurgulu, sonlara doğru gerilim artar.
```
[serious] Köprüde Gazze için yürüdüler. [matter-of-fact] Resmî söylem belli: [emphasized] İsrail ile ticaret durduruldu. [short pause] [serious] Turkey Unfolding araştırmasına göre altmış dört gemi incelendi. [building intensity] Elli dördünün aralıkta iki ülkede de liman kaydı var. [emphasized] Kasım ve aralıkta bu sayı en az elli dokuz! [calm] Yükler doğrulanmış değil… [firm] ama isimler ortada.
```
Ayarlar: Stability 40 (Creative/Natural), Similarity 75, Style 35, Speed 1.0–1.05.

**Ses 2 – Sorgulayan ses (erkek, ör. Muhammet Yolcu – Deep, Calm)**
Genel ton: başta alaycı ve sakin, alıntıda sitemli, finalde coşkulu ve yüksek; son soru yavaş ve ağır.
```
[ironic] Limanda ise… gemiler vardı. [curious] Peki kayıtlar ne diyor? [serious] Ömer Faruk Gergerlioğlu soruyor: [frustrated] Daha kaç gemi göstereyim? [short pause] [passionate] Köprüde slogan! Limanda gemi! [excited, louder] Protesto mu, ticaret mi? [long pause] [slow, grave] İkisi aynı anda olabilir mi?
```
Ayarlar: Stability 35 (Creative), Similarity 75, Style 45, Speed 1.0. Final cümlesinde Speed 0.9 iyi olur.

## Notlar
- Köşeli parantezli etiketler ElevenLabs **v3** (Eleven v3) modelinde okunmaz, tonu yönlendirir. v2/Multilingual kullanırsanız etiketleri silin; yerine Style'ı artırıp ünlem ve üç noktayla tonu verin (metin aynı kalır).
- Coşkulu yerler: Ses 1'de "en az elli dokuz!", Ses 2'de "Köprüde slogan! Limanda gemi! Protesto mu, ticaret mi?"
- Sakin/ağır yerler: "Yükler doğrulanmış değil…" ve son soru "İkisi aynı anda olabilir mi?"

## Videodaki sıra
1. Ses 1: Köprüde Gazze için yürüdüler.
2. Ses 2: Limanda ise gemiler vardı.
3. Ses 1: Resmî söylem belli: İsrail ile ticaret durduruldu.
4. Ses 2: Peki kayıtlar ne diyor?
5. Ses 1: veri bölümü (… isimler ortada).
6. Ses 2: Gergerlioğlu'nun sorusu ve kapanış.
