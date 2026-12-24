// Soru bankası testleri: node tests/soru-kontrol.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ctx = { window: {}, S: {}, document: { addEventListener() {} }, hash: s => { let h = 5381; for (const ch of s) h = ((h << 5) + h + ch.codePointAt(0)) | 0; return (h >>> 0).toString(36); } };
ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../sorular.js'), 'utf8') + ';this.soruYazKontrol=soruYazKontrol;this.soruMap=soruMap;', ctx);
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
eq('soru sayısı ve benzersiz kimlik', [n, Object.keys(m).length], [1248, 1248]);
const salz = Object.values(m).find(q => q.q.startsWith('___ Sie mir bitte das Salz'));
eq('düzeltilen sorunun eski kimliği korunuyor (Salz)', salz.id, 'g12yl79e');
console.log(fail ? `\n${fail} test başarısız` : '\nBütün testler geçti'); process.exit(fail ? 1 : 0);
