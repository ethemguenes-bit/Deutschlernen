// Soru bankası testleri: node tests/soru-kontrol.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ctx = { window: {}, S: {}, document: { addEventListener() {} }, hash: s => { let h = 5381; for (const ch of s) h = ((h << 5) + h + ch.codePointAt(0)) | 0; return (h >>> 0).toString(36); } };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['sorudizin.js', 'sorubankasi.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../sorular.js'), 'utf8') + ';this.soruYazKontrol=soruYazKontrol;this.soruMap=soruMap;this.soruTasi=soruTasi;', ctx);
let fail = 0; const eq = (n, g, e) => { const ok = JSON.stringify(g) === JSON.stringify(e); if (!ok) fail++; console.log(`${ok ? '✓' : '✗'} ${n}${ok ? '' : ` → ${JSON.stringify(g)} (beklenen ${JSON.stringify(e)})`}`); };
const Q = (q, a, n = '') => ({ q, a: a.split('/'), n });
const k = (q, v) => ctx.soruYazKontrol(q, v);
const apfel = Q('ein Apfel – viele ___', 'Äpfel');
eq('Äpfel doğru', k(apfel, 'Äpfel').ok, true);
eq('äpfel yanlış (isim büyük harf)', k(apfel, 'äpfel').ok, false);
eq('Aepfel kabul + not', [k(apfel, 'Aepfel').ok, !!k(apfel, 'Aepfel').not], [true, true]);
const viel = Q('Ich möchte wissen, ___ das kostet.', 'was/wie viel');
eq('wie viel', k(viel, 'wie viel').ok, true);
eq('wieviel kabul + düzeltme', [k(viel, 'wieviel').ok, k(viel, 'wieviel').not.includes('wie viel')], [true, true]);
const sie = Q('Herr Doktor, haben ___ morgen Zeit?', 'Sie');
eq('sie (küçük) yanlış', k(sie, 'sie').ok, false);
const verb = Q('Ich ___ am Samstag meine Oma.', 'besuche');
eq('fiil büyük yazılsa da doğru', k(verb, 'Besuche').ok, true);
const bas = Q('___ Sie mir helfen?', 'Können');
eq('cümle başı küçük kabul', k(bas, 'können').ok, true);
// bütün yazılı soruların kendi cevabı kabul ediliyor mu
const m = ctx.soruMap(); let bad = 0, n = 0, ids = new Set();
for (const q of Object.values(m)) { n++; if (q.t === 'yaz') for (const a of q.a) if (!k(q, a).ok) { bad++; console.log('  kabul edilmeyen cevap:', q.q, a); } }
eq('bütün yazılı cevaplar kabul ediliyor', bad, 0);
// Otomatik puanlanan banka soruları (serbest çeviri hariç)
eq('otomatik test soru sayısı', n, Object.values(ctx.SORU_BANKASI).filter(e => e.tip !== 'tr_de').length);
eq('kimlik biçimi', Object.keys(m).every(id => /^SB-\d{5}$/.test(id)), true);
const salz = ctx.SORU_KONU.flatMap(k => k.ids).map(id => m[id]).find(q => q.q.startsWith('___ Sie mir bitte das Salz'));
eq('Salz sorusu eski kimlikten taşınır', ctx.SORU_DIZIN.eski.g12yl79e, salz.id);
const st = { soru: { g12yl79e: { k: 2, w: 1, s: 1 }, [salz.id]: { k: 1, w: 0, s: 0 }, xyz: { k: 1, w: 0, s: 1 } } };
ctx.soruTasi(st);
eq('ilerleme taşıma: birleştirilir, eski kimlik silinir, bilinmeyen kalır', st.soru, { [salz.id]: { k: 3, w: 1, s: 0 }, xyz: { k: 1, w: 0, s: 1 } });
eq('109 konunun hepsinde soru var', ctx.SORU_KONU.length === 109 && ctx.SORU_KONU.every(k => k.ids.length && k.ids.every(id => m[id])), true);
console.log(fail ? `\n${fail} test başarısız` : '\nBütün testler geçti'); process.exit(fail ? 1 : 0);
