// Öğretmen inceleme listesi: sabit tohumla rastgele örneklem → inceleme/index.html (tek dosya, çevrimdışı çalışır)
// Çalıştırma: node tools/inceleme_olustur.js
// Örneklem: her seviyeden (A1–C1) 3 tam gramer dersi + soru tipine göre dengeli 20 soru bankası sorusu.
// Aynı tohum aynı listeyi verir; yeni bir tur için TOHUM değiştirilir.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const TOHUM = 20261225, LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'], DERS_N = 3;
const SORU_PAY = { mc: 6, gap: 4, order: 3, fix: 3, don: 3, tr_de: 1 }; // seviye başına 20 (tr_de yoksa mc'ye eklenir)
const TIP_AD = { mc: 'Çoktan seçmeli', gap: 'Boşluk doldurma (yazarak)', order: 'Cümle kurma (Türkçeden)', tr_de: 'Türkçeden Almancaya çeviri', fix: 'Hata düzeltme', don: 'Dönüştürme' };

function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = rng(TOHUM), pick = (arr, n) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };

const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
const yukle = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^window\./gm, 'window.'), ctx);
yukle('gramerkatalog.js'); yukle('sorubankasi.js'); for (const l of LEVELS) yukle('gramerdersler_' + l.toLowerCase() + '.js');
const SB = ctx.window.SORU_BANKASI, K = ctx.window.GRAMER_KATALOG, D = ctx.window.GRAMER_DERSLER, KB = Object.fromEntries(K.topics.map(t => [t.id, t]));
const surum = ((fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8').match(/VERSION = '([^']+)'/) || [])[1] || '?').replace('satzheft-', '');

const items = [];
for (const lv of LEVELS) {
  for (const t of pick(K.topics.filter(t => t.lv === lv && D[t.id]), DERS_N).sort((a, b) => a.id.localeCompare(b.id))) {
    const L = D[t.id];
    items.push({ k: 'ders', id: t.id, lv, de: L.titleDe, tr: L.titleTr, obj: L.objectivesTr || [],
      rules: (L.rules || []).map(r => ({ t: r.titleTr, e: r.explanationTr, f: r.formula || '', n: r.noteTr || '' })),
      table: (L.tables || [])[0] || null,
      ex: (L.examples || []).slice(0, 5).map(e => ({ de: e.de, tr: e.tr, a: e.analysisTr || '' })),
      err: (L.commonErrors || []).map(e => ({ w: e.wrong, c: e.correct, e: e.explanationTr })),
      pr: (L.practice || []).slice(0, 5).map(q => ({ p: q.promptTr, s: q.stemDe || q.sourceDe || q.sourceTr || (q.tokens ? (q.prefixDe ? q.prefixDe + ' … ' : '') + 'Kelimeler: ' + q.tokens.join(' / ') : ''), o: (q.options || []).map(o => o.text || o.de || o.id), c: q.correctOptionIds ? (q.options || []).filter(o => q.correctOptionIds.includes(o.id)).map(o => o.text || o.de || o.id) : (q.acceptedAnswers || q.modelAnswers || []), x: q.explanationTr || '' })) });
  }
  // derlenmiş banka: hikâyeden alınan soruların metni ve cevabı burada çözülmüş durumda
  const B = Object.entries(SB).filter(([, e]) => e.lv === lv).map(([id, e]) => ({ id, ...e }));
  const pay = { ...SORU_PAY }; if (!B.some(e => e.tip === 'tr_de')) { pay.mc += pay.tr_de; pay.tr_de = 0; }
  const secilen = [];
  for (const [tip, n] of Object.entries(pay)) {
    // konu çeşitliliği: önce farklı konulardan seç
    const havuz = pick(B.filter(e => e.tip === tip), 10000), konu = new Set(), al = [];
    for (const e of havuz) if (al.length < n && !konu.has(e.gk)) { al.push(e); konu.add(e.gk); }
    for (const e of havuz) if (al.length < n && !al.includes(e)) al.push(e);
    secilen.push(...al);
  }
  for (const e of secilen.sort((a, b) => a.id.localeCompare(b.id)))
    items.push({ k: 'soru', id: e.id, lv, gk: e.gk, gkAd: KB[e.gk] ? KB[e.gk].de + ' · ' + KB[e.gk].tr : e.gk, tip: TIP_AD[e.tip] || e.tip, y: e.y || '', q: e.q, o: e.o || [], a: e.a, x: e.acik || '' });
}

const ders = items.filter(i => i.k === 'ders').length, soru = items.length - ders;
const tpl = fs.readFileSync(path.join(__dirname, 'inceleme_sablon.html'), 'utf8');
const html = tpl.replace('/*VERI*/null', JSON.stringify({ surum, tarih: new Date().toISOString().slice(0, 10), tohum: TOHUM, items }).replace(/</g, '\\u003c'))
  .replace(/{{DERS}}/g, ders).replace(/{{SORU}}/g, soru).replace(/{{SURUM}}/g, surum);
fs.mkdirSync(path.join(ROOT, 'inceleme'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'inceleme', 'index.html'), html);
console.log(`inceleme/index.html: ${ders} ders, ${soru} soru (${surum}, tohum ${TOHUM})`);
