# NABIZ – mağduriyetlerin kalp atışı (9:16)

**Güncel sürüm: `nabiz_magduriyetler_51sn.mp4` (51 sn, −13,8 LUFS).** Bir izleyici yorumu üzerine sıkıştırıldı: baştaki kare gelişleri hızlandı (kolonlar daha hızlı akıyor, yükselişte her vuruşta 1–2 kare fırlıyor), konuşmalar arasındaki boşluklar 1,5–2 sn'ye indi. Zaman çizelgesi: hook 0–4,7 · yükseliş 4,8–26 · alarm 26–36 · sessizlik 36–37 · dinginlik 37–47,2 · final dalgası 47,2–51. Konuşma başlangıçları: 0 / 6,6 / 13,0 / 21,2 / 30,6 / 37,6.

İlk sürüm (75 sn) aşağıda anlatılıyor; ondan sonra kod 51 sn'ye göre güncellendi.

Arşivdeki videolardan kareler kolonlar hâlinde akar. Bazı kareler büyüyerek ortaya gelir, sonra yerine döner. Araya gerçek konuşmalar girer; seslendirme yok.
- Altta sürekli bir EKG çizgisi var; nabız 60 → 140'a çıkar, sonra 1 sn siyah sessizlik.
- Ardından dinginlik gelir; sonda çizgi canlanır ve tavan yapar.
- Ekonomi çizgisi simgeseldir, rakam içermez.
- Render: `nabiz.py` (PREVIEW=t1,t2 ile örnek kare).
- Çıktı: `nabiz_magduriyetler_75sn.mp4`, 1080x1920, 48 kHz, −14,4 LUFS.

| sn | Konuşmacı | Cümle |
|---|---|---|
| 0 | Milletvekili, TBMM (KHK konuşması) | KHK ile bir gecede işinden, aşından, eşinden, ailesinden, toprağından… |
| 8,6 | Eyüp Birinci | Tedaviyi reddetmiyoruz. Adam gibi tedavinin tamamlanmasını istiyoruz. En doğal hakkı: yaşam hakkı. |
| 26,6 | Milletvekili, TBMM | Onları sivil ölüme terk edip hayalete çevirip görünmez kılmak istiyorsunuz. |
| 38,6 | Adalet nöbetindeki anne | Ama benim sesim kısılmıyor, değil mi? Benim sesim herkese ulaştı. |
| 53,3 | Adalet nöbetindeki anne | Ben artık susmayacağım. Hiç susmadım. |
| 62,0 | Adalet nöbetindeki anne | Sesimi duyan herkesten yardım ve destek istiyorum. |

Akış:
- 0–22 sn: nabız 60.
- 22–48 sn: yükseliş; kırmızı simgesel çizgi tırmanır.
- 48–59,5 sn: alarm, nabız 140+, vuruşta sarsıntı ve kareler fırlar.
- 59,5–60,5 sn: siyah sessizlik.
- 60,5–71 sn: dinginlik, piyano; "Her karenin arkasında bir hayat var."
- 71–75 sn: EKG canlanır ve tavan yapar, beyaz parlama, siyah.

Mozaikten siyasetçi kareleri çıkarıldı. Ad yalnızca videodaki yazıdan alındı.
