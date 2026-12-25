// Soru bankası zorluk dengesi: soru-bankasi/kaynak/<seviye>.json içindeki "zor" alanını yeniden hesaplar.
// Çalıştırma: node tools/soru_zorluk.js   (ardından node tools/soru_bankasi_build.js)
//
// Zorluk seviyeye GÖRE görelidir: "kolay" = o seviyenin kolay sorusu (C1 kolay ≠ A1 kolay).
// Her sorunun puanı kendi özelliklerinden hesaplanır (sezgisel, insan incelemesiyle düzeltilebilir):
//   mc    : cümle uzunluğu, şık sayısı, cevabın kaç kelime olduğu
//   gap   : cümle uzunluğu, boşluğa giren kelime sayısı, parantez ipucu yoksa +
//   order : dizilecek kelime sayısı
//   fix   : hatalı cümleyi tam yazarak düzeltme; cümle uzunluğu
//   don   : yönergeye göre tam cümle dönüştürme; cümle uzunluğu, cümlenin uzayıp uzamadığı
//   tr_de : Türkçeden Almancaya serbest çeviri, her zaman zor (3)
// Dağılım her seviye dosyasında konu başına (lv + gk) yapılır, böylece her konuda kolay, orta ve zor soru olur:
//   en yüksek puanlı %25 zor (çoktan seçmeli, konuda başka tip yetmezse zor olur), en düşük %30 kolay, kalan orta.
// "zorElle": 1|2|3 alanı olan soruda hesap yapılmaz, elle verilen değer korunur.
const fs = require('fs'), path = require('path');
const KD = path.join(__dirname, '..', 'soru-bankasi', 'kaynak');
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const PAY = { kolay: 0.30, zor: 0.25 };

const kel = s => String(s || '').replace(/___/g, ' X ').replace(/\([^)]*\)/g, ' ').replace(/[.,!?;:„“"«»]/g, ' ').trim().split(/\s+/).filter(Boolean).length;
function puan(e) {
  if (e.tip === 'tr_de') return 99;
  if (e.ithal) return e.tip === 'gap' ? 2.6 : 1.5; // metni pilot paketinde; orta varsayılır
  if (e.tip === 'mc') return 0.15 * kel(e.q) + 0.3 * Math.max(0, (e.o || []).length - 3) + 0.35 * Math.max(0, kel(e.a[0]) - 1);
  if (e.tip === 'gap') return 1 + 0.15 * kel(e.q) + 0.5 * Math.max(0, kel(e.a[0]) - 1) + (/\([^)]*\)/.test(e.q) ? 0 : 0.7);
  if (e.tip === 'order') return 0.6 + 0.25 * kel(e.a[0]);
  if (e.tip === 'fix') return 1.4 + 0.15 * kel(e.q);
  if (e.tip === 'don') return 1.6 + 0.15 * kel(e.q) + 0.1 * Math.max(0, kel(e.a[0]) - kel(e.q));
  return 1.5;
}
function dagit(L) {
  const oto = L.filter(e => !e.zorElle), n = L.length, sk = new Map(oto.map(e => [e, puan(e)]));
  const byId = (a, b) => a.id < b.id ? -1 : 1;
  const nZor = Math.round(n * PAY.zor) - L.filter(e => e.zorElle === 3).length, nKolay = Math.round(n * PAY.kolay) - L.filter(e => e.zorElle === 1).length;
  const zor = new Set(oto.filter(e => e.tip !== 'mc').sort((a, b) => sk.get(b) - sk.get(a) || byId(a, b)).slice(0, Math.max(0, nZor)));
  for (const e of oto) if (e.tip === 'tr_de') zor.add(e);
  // Konuda yeterli yazma/sıralama sorusu yoksa eksik, en uzun çoktan seçmeli sorulardan tamamlanır
  if (zor.size < nZor) for (const e of oto.filter(e => e.tip === 'mc').sort((a, b) => sk.get(b) - sk.get(a) || byId(a, b)).slice(0, nZor - zor.size)) zor.add(e);
  const kolay = new Set(oto.filter(e => !zor.has(e)).sort((a, b) => sk.get(a) - sk.get(b) || byId(a, b)).slice(0, Math.max(0, nKolay)));
  for (const e of L) e.zor = e.zorElle || (zor.has(e) ? 3 : kolay.has(e) ? 1 : 2);
}
function calistir(yaz = true) {
  const ozet = {};
  for (const lv of LEVELS) {
    const f = path.join(KD, lv + '.json'); if (!fs.existsSync(f)) continue;
    const txt = fs.readFileSync(f, 'utf8'), L = JSON.parse(txt);
    const grup = {}; for (const e of L) (grup[e.gk] = grup[e.gk] || []).push(e);
    for (const g of Object.values(grup)) dagit(g);
    // Biçimi koru: her soru bir satır, alan sırası aynı
    const out = '[\n' + L.map(e => JSON.stringify(e)).join(',\n') + '\n]\n';
    if (yaz && out !== txt) fs.writeFileSync(f, out);
    ozet[lv] = [1, 2, 3].map(z => L.filter(e => e.zor === z).length);
  }
  return ozet;
}
module.exports = { calistir, puan };
if (require.main === module) {
  const o = calistir();
  for (const [lv, [a, b, c]] of Object.entries(o)) console.log(`${lv}: kolay ${a} · orta ${b} · zor ${c}`);
}
