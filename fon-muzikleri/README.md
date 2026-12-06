# Fon müzikleri (KHK Dayanışma Atölyesi videoları)

## fon_umut_piyano — "Umut / piyano + yaylı pad"
- Özgün (telifsiz) müzik, kod ile üretildi. İlk kullanım: Hukuk serisi Video 3 (İHEB Madde 23).
- Tarz: yumuşak "felt" piyano arpejleri, yaylı pad, uzun bas; davul yok.
- Tempo ~84 BPM, Do majör. Akor: Cadd9 – Am7 – Fmaj7 – Gsus4→G (her akor 1 ölçü ≈ 2,9 sn).
- `fon_umut_piyano_60sn.mp3`: hazır 60 saniyelik sürüm (başta 0,4 sn giriş, sonda 2 sn çıkış).
- İstenen süreye göre yeniden üretmek için: `python3 fon_umut_piyano.py cikti.wav <saniye>`
  (gereken: Python 3 + numpy)

## fon_nabiz — "Nabız" (adaletsizlik / gerilim)
- Özgün (telifsiz), kod ile üretildi. İlk kullanım: Hukuk serisi Video 3 (İHEB Madde 23).
- Do minör. Koyu drone + boğuk kalp atışı (60 → ~76 BPM hızlanır) + çözülmeyen, sürtüşen yaylı akorlar + titreyen tiz kemanlar.
- Metalik, yankılı vuruşlar istenen saniyelere konur. Son vuruştan hemen önce kalp atışı ve müzik kesilir (kısa sessizlik), son vuruş en sert olanıdır.
- `fon_nabiz_16sn_video3.mp3`: Video 3'teki sürüm (vuruşlar 8,05 / 9,65 / 13,0 sn).
- `fon_nabiz_60sn.mp3`: 60 saniyelik sürüm (vuruşlar 18 / 34 / 50 sn).
- Yeniden üretmek için: `python3 fon_nabiz.py cikti.wav <süre_saniye> <vuruş1> <vuruş2> ... <son_vuruş>`
  Örnek: `python3 fon_nabiz.py fon.wav 20 6.5 11.2 15.0`  (gereken: Python 3 + numpy)
