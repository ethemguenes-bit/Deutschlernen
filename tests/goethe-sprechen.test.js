// Goethe B1 Sprechen modül denemesi: içerik (goethesprechveri.js), akış ve puan (goethesprech.js). Çalıştırma: node tests/goethe-sprechen.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
let sesli = true, tik = null; const soz = [];
const c = { S: { settings: {} }, tab: 'goethesprmod', esc: x => String(x), save() {}, render() {}, toast() {}, markAct() {}, canSpeak: () => sesli, speech: {}, navigator: {}, URL: { revokeObjectURL() {} }, confirm: () => true, setInterval(f) { tik = f; }, setTimeout: () => 0, clearTimeout() {}, scrollTo() {}, CHEV: '', exHead: (a, b, t, s) => t + s, exRow: (a, b, g) => `[${g}]`, $: () => ({}), document: { addEventListener() {} } };
c.window = c; vm.createContext(c);
vm.runInContext([rd('erisim.js').match(/^const cumleBol = .*$/m)[0], rd('sinav2veri.js'), rd('denemeveri.js'), rd('sinav2.js'), rd('sinav3.js'), rd('goethesprechveri.js'), rd('goethesprech.js'), 'Object.assign(this,{gspHandle,viewGsp,viewGspQ,gspPuan,gspMax,gspAdim,S3REC});s2Speak=p=>{soz.push(p)};'].join('\n'), Object.assign(c, { soz }));
// İçerik
const L = c.GOETHE_SP, eski = new Set(c.G_PRAES.map(p => p.thema)), gor = new Set();
ok(L.length === 3, 'üç set');
for (const X of L) {
  ok(X.t1.p.length === 5 && X.t1.p[4] === '…' && X.t1.d.length === 6, X.ad + ': dört madde, altı karşılıklı söz');
  X.t1.d.forEach(([q, a], i) => ok(/\?/.test(q) && a.length > 40, `${X.ad}: partner ${i + 1} soruyla bitirir`));
  ok(X.th.length === 2, 'iki konu');
  for (const T of [...X.th, X.pr]) { ok(T.s.length === 5 && !eski.has(T.thema) && !gor.has(T.thema), T.thema + ': 5 slayt, yeni konu'); gor.add(T.thema);
    ok(T.s[0].includes(T.thema) || /Thema|Präsentation|spreche/.test(T.s[0]), T.thema + ': giriş'); ok(/Dank|danke/i.test(T.s[4]), T.thema + ': teşekkür'); }
  for (const T of X.th) { ok(T.s.join(' ').split(/\s+/).length >= 150, T.thema + ': örnek yeterli uzunlukta'); ok(T.f.map(f => f[0]).join() === '1,0' && T.f.every(f => f[1].trim().endsWith('?')), T.thema + ': partner ve görevli sorusu'); }
  ok(X.pr.q.endsWith('?') && X.pr.rm && X.pr.a, 'geri bildirim örneği');
}
// Resmî form: 28 + 40 + 16 + 16
ok([1, 2, 3, 0].map(c.gspMax).join() === '28,40,16,16' && c.GOETHE_SP_K.length === 10 && c.GOETHE_SP_K.every(x => x.e.length === 5), 'puan dağılımı');
const hep = v => c.GOETHE_SP_K.map(() => v);
ok([0, 1, 2, 3, 4].map(v => c.gspPuan(hep(v)).top).join() === '100,75,50,25,0', 'A–E puanları');
{ const r = hep(0); r[0] = 4; ok(c.gspPuan(r).top === 72, 'Teil 1 Erfüllung E: bölüm 0'); const q = hep(0); q[4] = 4; ok(c.gspPuan(q).top === 60, 'Teil 2 Erfüllung E: bölüm 0'); }
ok(!c.gspPuan([0]).tam, 'eksik ölçüt');
// Akış
const git = (d, a) => c.gspHandle({ dataset: d }, a);
for (const mod of ['e', 'p']) for (let set = 0; set < 3; set++) {
  git({ gspset: String(set) }); git({ gspmod: mod }); git({}, 'gspbas'); const s = c.S.gsp;
  ok(c.tab === 'goethesprmodq' && s.cur.ph === 'v' && c.viewGspQ().includes('Önce bir konu seç'), 'hazırlık');
  git({}, 'gsphazir'); ok(s.cur.ph === 'v', 'konu seçmeden geçilmez');
  git({ gspth: '1' }); ok((c.viewGspQ().match(/<textarea/g) || []).length === 6, 'altı not alanı');
  s.cur.n.s[2] = 'NOT3'; git({}, 'gsphazir'); git({}, 'gspgo'); const A = c.gspAdim(s.cur); let g = 0, tx = '';
  ok(A.length === 14, 'on dört adım');
  while (s.cur.ph === 'k' && g++ < 40) { const h = c.viewGspQ(), a = A[s.cur.i]; tx += h; assert.ok(!/undefined|NaN/.test(h), 'ekran temiz');
    if (mod === 'e') { ok(!h.includes('Örnek cevabı') && !h.includes(Array.isArray(a.q) ? a.q[1] : a.q), 'sınavda örnek ve metin gizli'); sesli = false; ok(c.viewGspQ().includes(Array.isArray(a.q) ? a.q[1] : a.q), 'ses yoksa metin görünür'); sesli = true; }
    else ok(h.includes(Array.isArray(a.q) ? a.q[1] : a.q) && (!a.or || h.includes('Örnek cevabı')), 'alıştırmada metin ve örnek var');
    git({}, a.sun && s.cur.sl < 4 ? 'gspsl' : 'gspnext'); }
  ok(tx.includes('NOT3') && s.cur.ph === 'd' && s.cur.sec[1] != null && s.cur.sec[2] != null, 'notlar göründü, süreler yazıldı');
  git({}, 'gspbit'); ok(s.cur, 'puansız bitmez');
  c.GOETHE_SP_K.forEach((_, i) => git({ gspr: `${i}:${mod === 'e' ? 1 : 2}` })); ok(!c.viewGspQ().includes('undefined'), 'form');
  git({}, 'gspbit'); const h = c.viewGspQ(); ok(!s.cur && s.hist.at(-1).p === (mod === 'e' ? 75 : 50) && h.includes(mod === 'e' ? 'üstünde' : '10 puan eksik') && h.includes('senin değerlendirmen') && !/undefined|NaN/.test(h), 'sonuç');
}
ok(soz.length >= 84 && soz.every(p => p.length && p.every(x => x.t)), 'her adım seslendirilir');
// Hazırlık süresi dolunca konuşmaya geçer; alıştırmada geçmez
for (const [mod, ph] of [['e', 'b'], ['p', 'v']]) { git({ gspmod: mod }); git({}, 'gspbas'); c.S.gsp.cur.t0 = Date.now() - 16 * 60000; tik(); ok(c.S.gsp.cur.ph === ph, mod + ': hazırlık süresi'); }
const V = c.viewGsp(); ok(V.includes('Yarım kalan') && V.includes('resmî sınav sorusu değildir') && V.includes('uzman incelemesinden geçmedi') && /anlamaz ve puanlamaz/.test(V) && !V.includes('undefined'), 'liste dürüst');
console.log(`goethe-sprechen: ${n} kontrol geçti`);
