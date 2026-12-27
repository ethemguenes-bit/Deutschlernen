// Öğretmen inceleme listesi: sabit tohumla rastgele örneklem → inceleme/index.html (tek dosya, çevrimdışı çalışır)
// Çalıştırma: node tools/inceleme_olustur.js
// Örneklem: her seviyeden (A1–C1) 3 tam gramer dersi + soru tipine göre dengeli 20 soru bankası sorusu.
// Ayrıca: okuma metni (seviye başına 1 özgün hikâye + A1–B1'de 1 okuma metni), mesleki diyalog ve kalıplar (A1–B2), 10 hafıza kartı.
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

// Faz 7: yeni içerik türleri. Kendi rastgele dizisi vardır; yukarıdaki ders ve soru örneklemi (ve öğretmenin eski işaretleri) değişmez.
const R2 = rng(TOHUM + 7), pick2 = (arr, n) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R2() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
for (const f of ['hikayepilot.js', 'okumaveri.js', 'meslekveri.js', 'hafizaveri.js']) yukle(f);
const KOKEN = { 'acik-lisans-uyarlama': 'açık lisanslı metinden uyarlama', 'kamu-mali-uyarlama': 'kamu malı metinden uyarlama', 'ozgun-ai': 'yapay zekâ ile yazılmış özgün metin' };
const metin = (x, koken) => ({ k: 'metin', id: x.id, lv: x.lv, tip: 'Okuma metni', de: x.t, q: x.t, tr: x.tt, koken, s: x.s.map(s => [s[0], s[1]]),
  so: (x.x || []).filter(q => q.q && !q.sb && (!q.grp || q.grp === 'oku')).slice(0, 5).map(q => ({ q: q.q, c: q.b === true ? 'Doğru' : q.b === false ? 'Yanlış' : [].concat(q.a || []).join(' · ') })) });
for (const lv of LEVELS) {
  for (const x of pick2(ctx.window.PILOT_STORIES.filter(x => x.lv === lv), 1)) items.push({ ...metin(x, KOKEN['ozgun-ai']), id: 'H-' + x.id }); // gramer konusu kimlikleriyle (A1-03 …) çakışmasın
  for (const x of pick2(ctx.window.OKUMA_TEXTS.filter(x => x.lv === lv), 1)) items.push(metin(x, KOKEN[x.og] || x.og));
}
// Mesleki Almanca: seviye başına 1 diyalog ve 8 kalıp (biçim: meslekveri.js başındaki açıklama; kimlikler meslek.js ile aynı)
const DLG = [], KAL = []; { let m = null, sec = '', d = null, ns = 0, nd = 0;
  for (const raw of ctx.window.MESLEK_RAW.split('\n')) { const l = raw.trim(); if (!l) continue; const p = l.split('|');
    if (l[0] === '=') { m = { id: p[0].slice(1), ad: p[2] }; ns = nd = 0; sec = ''; }
    else if (l === '>k' || l === '>s') sec = l[1];
    else if (l.startsWith('>d ')) { sec = 'd'; d = { k: 'dialog', id: m.id + ':d' + nd++, lv: p[0].slice(3), tip: 'Mesleki diyalog · ' + m.ad, de: p[1], q: p[1], tr: p[2], koken: KOKEN['ozgun-ai'], s: [] }; DLG.push(d); }
    else if (sec === 'd') { const r = /^([AB]): (.+)\|(.+)$/.exec(l); if (r) d.s.push([r[1] + ': ' + r[2], r[3]]); }
    else if (sec === 's') KAL.push({ id: m.id + ':s' + ns++, lv: p[0], tr: p[1], de: p[2] }); } }
for (const lv of LEVELS.slice(0, 4)) {
  for (const d of pick2(DLG.filter(d => d.lv === lv), 1)) items.push(d);
  items.push({ k: 'kalip', id: 'kalip-' + lv, lv, tip: 'Mesleki kalıplar', de: 'Mesleki kalıplar · ' + lv, q: 'Mesleki kalıplar ' + lv, tr: 'İş yerinde kullanılan hazır cümleler', koken: KOKEN['ozgun-ai'], s: pick2(KAL.filter(x => x.lv === lv), 8).map(x => [x.de, x.tr]) });
}
for (const l of pick2(ctx.window.HAFIZA_RAW.trim().split('\n'), 10)) { const p = l.split('|'); items.push({ k: 'hafiza', id: 'haf-' + p[0].replace(/\s+/g, '-'), lv: 'Hafıza kartları', tip: 'Hafıza kartı', de: p[0], q: p[0], tr: p[2], ok: p[1], em: p[3], hik: p[4], ex: p[5] ? [p[5], p[6]] : null }); }

const ders = items.filter(i => i.k === 'ders').length, soru = items.filter(i => i.k === 'soru').length, ek = items.length - ders - soru;
const tpl = fs.readFileSync(path.join(__dirname, 'inceleme_sablon.html'), 'utf8');
const html = tpl.replace('/*VERI*/null', JSON.stringify({ surum, tarih: new Date().toISOString().slice(0, 10), tohum: TOHUM, items }).replace(/</g, '\\u003c'))
  .replace(/{{DERS}}/g, ders).replace(/{{SORU}}/g, soru).replace(/{{EK}}/g, ek).replace(/{{SURUM}}/g, surum);
fs.mkdirSync(path.join(ROOT, 'inceleme'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'inceleme', 'index.html'), html);
console.log(`inceleme/index.html: ${ders} ders, ${soru} soru, ${ek} metin/diyalog/kart (${surum}, tohum ${TOHUM})`);
