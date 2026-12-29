// DTZ deneme sınavları (denemeveri.js, sinav3.js): resmî biçim ve eski kayıtlar. Çalıştırma: node tests/dtz-deneme.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const c = { S: { settings: {} }, tab: '', esc: x => String(x), save() {}, render() {}, toast() {}, markAct() {}, canSpeak: () => true, speech: {}, setInterval() {}, setTimeout: () => 0, clearTimeout() {}, scrollTo() {}, confirm: () => true, navigator: {}, CHEV: '', exHead: (a, b, t, s) => t + s, exRow: (a, b, d, e) => `${b}|${d}|${e}`, $: () => ({ focus() {} }), document: { addEventListener() {} } };
c.window = c; vm.createContext(c);
vm.runInContext([rd('sinav2veri.js'), rd('dtzveri.js'), rd('denemeveri.js'), rd('sinav2.js'), rd('sinav3.js'), 'Object.assign(this,{s2Handle,s3Handle,viewS3Run,viewS3Res,viewS3Start,dnBol,s3Wrong,s2:()=>S2,setS2:x=>{S2=x}});'].join('\n'), c);
const soru = t => t.items.flatMap(i => i.qs), setMetin = JSON.stringify([c.DTZ_L, c.DTZ_H]);
c.DTZ_DN.forEach((D, i) => { const T = D.l.teile, a = soru(T[1]).map(q => q.a);
  ok(T.map(t => soru(t).length).join() === '5,5,6,3,6' && D.h.teile.map(t => soru(t).length).join() === '4,5,8,3', 'soru sayıları');
  ok(T[1].typ === 'anz' && T[1].m.length === 9 && T[1].nix === 'X' && new Set(a).size === 5 && a.filter(x => x === 8).length === 1, 'Teil 2: 8 ilan + X');
  ok(T[3].items.length === 1 && soru(T[3]).every(q => q.rf && T[3].items[0].x.includes(q.h)) && new Set(soru(T[3]).map(q => q.a)).size === 2, 'Teil 4: bilgi metni, kanıt metinde');
  for (const t of [T[1], T[3]]) for (const q of soru(t)) { ok(q.tip && !/(^|[\s(„])[a-h]( |:|\)|,|\.|$)/.test(q.tip), 'açıklama harf söylemez'); ok(!setMetin.includes(JSON.stringify(q.q)), 'setlerde yok'); }
  ok(D.lEski.teile[1].typ === 'ads' && D.lEski.teile[3].typ === 'yn' && c.dnBol(i, 'l') === D.lEski && c.dnBol(i, 'l', 2) === D.l && c.dnBol(i, 'h') === D.h, 'eski bölümler yalnız eski kayıtlar için'); });
const act = a => c.s3Handle({ dataset: {} }, a) || c.s2Handle({ dataset: {} }, a);
// yanlis: her 5. soru yanlış
function coz(yanlis) { let g = 0; const k = c.s2().kind; while (c.s2() && c.s2().kind === k && g++ < 60) { const s = c.s2(), st = s.steps[s.i], it = c.dnBol(s.dn, k, s.v).teile[st.ti].items[st.ii]; assert.ok(!/undefined/.test(c.viewS3Run()));
  it.qs.forEach((q, qi) => c.s2Handle({ dataset: { s2a: `${st.ti}.${st.ii}.${qi}:${yanlis ? (q.a ? 0 : 1) : q.a}` } }, '')); act('s2next'); } }
function bitir() { act('s3go'); const r = c.S.s3.cur; r.s.task = 0; r.s.text = 'Hallo'; act('s3write'); act('s3sfin'); act('s3next'); act('s3go'); r.p.r = { 1: 2, 2: 2, 3: 2 }; let g = 0; while (c.S.s3.cur && g++ < 20) act('s3pnext'); }
for (const dn of [0, 1]) { c.S.s3 = { sel: dn, hist: [] }; act('s3start'); act('s3go'); coz(false); act('s3go'); ok(c.s2().v === 2, 'yeni biçim'); coz(false); bitir(); const h = c.S.s3.hist[0];
  ok(h.hl === 45 && h.v === 2 && h.per.l.map(x => x[1]).join() === '5,5,6,3,6', 'tam puan 45'); c.S.s3.showWrong = true; ok(!c.viewS3Res(h).includes('Yanlış ya da boş'), 'yanlış yok'); }
// v161 öncesi bitmiş deneme: kaydında v yok; o günkü sorularla gösterilir
{ const eski = c.DTZ_DN[0].lEski, cev = (D, w) => Object.fromEntries(D.teile.flatMap((t, ti) => t.items.flatMap((it, ii) => it.qs.map((q, qi) => [`${ti}.${ii}.${qi}`, w && ti === 3 && !ii ? 1 : q.a]))));
  const h = { d: 1, dn: 0, h: 20, l: 24, hl: 44, s: 15, p: 80, g: 2, per: { h: [[4, 4], [5, 5], [8, 8], [3, 3]], l: [[5, 5], [5, 5], [6, 6], [2, 3], [6, 6]] }, ans: { h: cev(c.DTZ_DN[0].h), l: cev(eski, true) } };
  c.S.s3 = { hist: [h], showWrong: true }; const v = c.viewS3Res(h); ok(v.includes('kalanlar · 1<') && v.includes('Ist Tobias') && v.includes('Meinungen'), 'eski sonuç kendi sorularıyla'); }
// v161 öncesi yarım kalmış Lesen: eski sorularla sürer ve biter; Hören'de kalan deneme yeni Lesen'i alır
{ c.setS2(null); c.S.s3 = { sel: 0, hist: [] }; act('s3start'); act('s3go'); coz(false); act('s3go'); const r = c.S.s3.cur, E = c.DTZ_DN[0].lEski, steps = [], ord = {};
  E.teile.forEach((t, ti) => t.items.forEach((it, ii) => { steps.push({ ti, ii }); it.qs.forEach((q, qi) => ord[`${ti}.${ii}.${qi}`] = [...Array(q.rf ? 2 : q.o.length).keys()]); }));
  r.run = JSON.parse(JSON.stringify({ ...c.s2(), steps, ord, i: 14, ans: { '0.0.0': 0 } })); delete r.run.v; c.setS2(null); c.tab = 'dtzdq'; ok(c.viewS3Run().includes('Gabriele'), 'yarım kalan eski Lesen açılır');
  coz(false); ok(c.S.s3.cur.ph === 's', 'bitti'); bitir(); const h = c.S.s3.hist[0]; ok(h.v === undefined && h.l === 1 + 2 + 6 && h.hl === 29, 'eski kayıt eski puanlanır'); c.S.s3.showWrong = true; ok(!/undefined/.test(c.viewS3Res(h)), 'sonuç açılır'); }
ok(c.viewS3Start().includes('uzman incelemesinden geçmedi'), 'dürüst açıklama');
console.log(`dtz-deneme: ${n} kontrol geçti`);
