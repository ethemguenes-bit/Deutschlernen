# Çalışma talimatları

## Tasarım talimatları formatı
Kullanıcı herhangi bir tasarım için "tasarım talimatları" istediğinde, `prompt_kutuphanesi/tasarim_talimatlari.md` dosyasındaki formatı kullan. Her tasarım için şu bölümler, bu sırayla:

1. Başlık: `## Tasarım N – [Ad] Tarzı` ve altında italik tek cümlelik ton
2. `### 1. Claude talimatı`: doldurulacak kalıp, kod bloğunda
3. `### 2. Video (kurgu) talimatı`: format, 0. kare hook, düzen, renk kodları, geçişler, isim bandı, kapanış, ses; gerekiyorsa Runway/Kling B-roll promptu. Kod bloğunda.
4. `### 3. Görsel talimatı`: kapak talimatı (videodan gerçek kare, yapay zekâ yüzü yok); gerekiyorsa ChatGPT/Gemini arka plan promptu ve sahne örnekleri. Kod bloğunda.
5. `### Negatif prompt`: yalnızca görsel/video üretimi varsa
6. `### 4. Paylaşım`: Instagram/TikTok/YouTube açıklaması, X metni, hashtag'ler (yalnızca açıklamada)
7. `### 5. Müzik / ses`
8. `### 6. Diğer`: kontrol listesi, kısa versiyon kuralı

Ardından aynı içeriği Tasarım Arşivi CSV formatında da ver (`prompt_kutuphanesi/tasarimlar.csv`, 18 sütun: ad,durum,platform,format,yon,sure,yayin_tarihi,baglanti,etiketler,gorsel_prompt,video_prompt,negatif_prompt,diger_prompt,arac,aciklama,hashtagler,muzik,notlar). Üretici script: `prompt_kutuphanesi/talimat.py`.

## Video kuralları
- Tarzlar: Bantlı (ciddi), Haber (sansasyonel), Dosya (belgesel), Çember (duygusal), Tuğla & Harita (ortak açıklama; video + karusel), Kapı (duygusal ortak açıklama), Nöbet (anma, seslendirmeli), Anma Kartı (kısa anma), Tutanak (resmî kayıt), Rakam (veri), Manifesto (kinetik tipografi), Mektup (el yazısı), Pano (soruşturma panosu), Karşılaştırma (bölünmüş ekran), Takvim (gün gün süreç), Monitör (hasta mahpus), Kronik (belgesel bölümler, konuşmacı sağ üstte yüz takipli daire), Çift Tanık (iki video birleşik, çifte standart karşıtlığı), Liste (sivil ölüm, damga + hayalet efekti), Sansasyonel Haber Serisi (siyah-kırmızı, bölüm bölüm, çarpan bantlar), Konuşma Zinciri (farklı videolardan gerçek cümlelerle tek mesaj, zincir göstergesi), Nabız (mozaik derleme, EKG ve nabızla gerilim, sessizlik, tavan yapan final), Sayaç Monitör (rakam sayacı + konuşmacı penceresi + damgalar + talepler kartı, ikiye bölünebilir), Kürsüden Karikatür (tam ekran karikatür, sağ üstte yüz takipli konuşmacı dairesi, sayfa çevirme), Belgesel Anlatım (anlatıcı sesi + bölüm kartları + arşiv konuşması), Yıl Dönümü (saat bandı, soğuk derleme, 3-2-1, sıcak dilekler), Çifte Söylem (bölünmüş ekran, resmî söylem kartı, kaynaklı veri, kapanış sorusu); kartlar `prompt_kutuphanesi/` içinde.
- İlk karede güçlü hook, hızlı akış; ses 48 kHz; videoda hashtag yok; isim bandı baştan sona; yazılar yüzü kapatmaz.
- Hesap açıkça muhalif değilse tarafsız dil; iddialar konuşmacıya atfedilir; netleşmeyen kelimeler kullanıcıya sorulur; eski kayıtta SON DAKİKA/CANLI yazılmaz.
- Konuşmacı yüzden tanımlanmaz; ad yalnızca kullanıcıdan, videodaki yazıdan veya oturum başkanının hitabından alınır.
- ElevenLabs seslendirme metni tek paragraf, boş satırsız.
- "Önce yorum yap, onayımı bekle" denirse işlemeye başlamadan görüş yaz ve bekle.
- Görsellere "Temsili görsel" yazısı konmaz; yalnızca kullanıcı açıkça isterse eklenir.
