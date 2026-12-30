// Sınav kartı ve "Hemen soru çöz" (sinavev.js). Çalıştırma: node tests/sinavev.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
let now = new Date(2027, 0, 13, 12).getTime();
class FD extends Date { constructor(...a) { super(...(a.length ? a : [now])); } static now() { return now; } }
const html = rd('index.html'), kayit = [], gol = [];
const c = { Date: FD, S: { settings: {} }, tab: 'study', sess: null, quiz: null, esc: x => String(x), save() {}, render() {}, toast() {}, goalAdd: f => gol.push(f), markAct() {}, canSpeak: () => true, bgPlan: () => ({ lvl: 'A1' }), speech: {}, setInterval() {},
  soruSt: id => (c.S.soru || {})[id], exHead: () => '', pills: () => '', soruDolu: q => q.q, GK_BY: {}, $: s => s === '#main' ? {} : null, document: { addEventListener() {} },
  soruKaydet: (id, d) => { kayit.push([id, d]); c.S.soru = c.S.soru || {}; c.srAdim(c.S.soru[id] || (c.S.soru[id] = {}), d); } };
c.scrollTo = () => {}; c.window = c; vm.createContext(c);
const i0 = html.indexOf('function shuffle(a)');
vm.runInContext([html.slice(i0, html.indexOf('\n', i0)), rd('tekrar.js'), rd('sinav2veri.js'), rd('dtzveri.js'), rd('denemeveri.js'), rd('goetheveri.js'), rd('sinav2.js'), rd('sorubankasi.js'),
  'const sbHazir = () => !window.bankaYok, sbYukle = () => Promise.reject(), MM = Object.fromEntries(Object.entries(SORU_BANKASI).map(([id, e]) => [id, { id, t: e.tip === "mc" ? "sec" : "x", q: e.q, a: e.a, o: e.o, n: e.acik, gk: e.gk }])), soruMap = () => MM;',
  rd('sinavev.js'), 'Object.assign(this,{hqSetler,hqKur,hqSoru,hqBasla,hqCevap,hqSec,hqSira,seIlerleme,seKalan,seEx,viewHq,viewSe,seHandle,srAdim,gunNo,hq:()=>HQ});'].join('\n'), c);
const B = c.SORU_BANKASI, metin = x => `${x.kind}${x.set}.${x.ti}.${x.ii}`;
// Havuz: bütün DTZ set soruları, deneme sınavları hariç
ok(c.hqSetler('dtz', true).length === 200 && c.hqSetler('dtz', false).length === 100, 'DTZ havuzu 100 Lesen + 100 Hören');
const G = c.hqSetler('goethe', true), GT = (x, D) => D[x.set].teile[x.ti].n; ok(['gl', 'gh', 'l', 'h'].every(k => G.some(x => x.kind === k)) && G.every(x => ({ gl: [2, 4, 5], gh: [1], l: [3, 4], h: [1, 2, 3] })[x.kind].includes(GT(x, { gl: c.GOETHE_L, gh: c.GOETHE_H, l: c.DTZ_L, h: c.DTZ_H }[x.kind]))), 'Goethe: kısa metinli bölümler'); ok(!c.hqSetler('goethe', false).some(x => x.kind.endsWith('h')), 'ses yoksa Goethe dinleme yok');
// Her set sorusunun cevabı seçeneklerde ve nedeni var
for (const x of [...c.hqSetler('dtz', true), ...G]) { const z = c.hqSoru(x); ok(z.o[z.a] && z.neden && z.soru, x.key); }
for (const [id, e] of Object.entries(B)) if (e.tip === 'mc') { const z = c.hqSoru({ id }); if (!(z.a >= 0 && z.o[z.a] === e.a[0] && z.neden)) assert.fail(id + ' cevabı seçeneklerde yok'); } n++;
// Karışan şıklarda açıklama harf söylemez; ilanlarda sıra sabit (açıklama a/b der)
for (const x of [...c.hqSetler('dtz', true), ...G]) { const z = c.hqSoru(x); if (z.q.rf || z.t.m || ['yn', 'ads', 'board'].includes(z.t.typ)) continue; assert.ok(!/(^|[\s(„])[a-c]( |:|\)|,|\.|$)/.test(z.neden), x.key + ' açıklaması harf söylüyor'); } n++;
ok(/t\.typ === 'ads' \? id/.test(rd('sinav2.js')) && /z\.t\.typ === 'ads'\)/.test(rd('sinavev.js')), 'ilan şıkları karışmaz');
// Dağılım
for (let k = 0; k < 40; k++) {
  const d = c.hqKur('dtz', true); assert.strictEqual(d.length, 10); assert.strictEqual(d.filter(x => x.kind === 'l').length, 3); assert.strictEqual(d.filter(x => x.kind === 'h').length, 2);
  assert.ok(d.filter(x => x.id).every(x => ['A2', 'B1'].includes(B[x.id].lv))); const m = d.filter(x => x.kind).map(metin); assert.strictEqual(new Set(m).size, m.length, 'aynı metinden iki soru yok');
  assert.ok(c.hqKur('dtz', false).every(x => x.kind !== 'h'), 'ses yoksa dinleme yok');
  assert.ok(c.hqKur('goethe', true).filter(x => x.id).every(x => B[x.id].lv === 'B1'));
  const y = c.hqKur('yok', true); assert.ok(y.length === 10 && y.every(x => x.id && B[x.id].lv === 'A1'), 'sınav yoksa hedef seviyenin grameri');
} n++;
c.bankaYok = 1; ok(c.hqKur('dtz', true).length === 10 && c.hqKur('dtz', false).length === 10 && !c.hqKur('yok', true).length, 'banka yüklenemezse DTZ setleriyle çalışır'); c.bankaYok = 0;
// Sıra: zamanı gelen, yeni, diğer
{ const g = c.gunNo(), R = { a: { d: g }, b: null, c: { d: g + 1 }, d: { s: 1 } }; ok(c.hqSec(['d', 'c', 'b', 'a'], x => R[x], 2).join() === 'a,b', 'önce tekrar, sonra yeni'); }
// Akış: hepsi yanlış, sonra kayıtlar
c.S.settings.sinav = 'dtz'; c.hqBasla(); { const H = c.hq(); ok(H.q.length === 10 && c.viewHq().includes('1 / 10'), 'başladı');
  for (let i = 0; i < 10; i++) { const z = c.hqSoru(H.q[i]); const y = z.o.findIndex((_, k) => k !== z.a); ok(!c.viewHq().includes('hqNext'), 'cevaptan önce ilerleme yok'); c.hqCevap(i ? y : z.a); c.hqCevap(z.a); assert.ok(c.viewHq().includes('hqNext')); c.seHandle({ dataset: {} }, 'hqnext'); }
  ok(H.ok === 1 && H.wrong.length === 9, 'ikinci dokunuş sayılmaz'); ok(kayit.length === 5 && gol.length === 5 && Object.keys(c.S.hs).length === 5, 'gramer ortak kayda, set soruları S.hs');
  ok(c.S.hsg.n === 10 && c.S.hsg.t === 10, 'günlük sayaç'); ok(c.viewHq().includes('1 / 10') && c.viewHq().includes('10 soru daha'), 'sonuç'); }
{ const w = Object.keys(c.S.hs).filter(k => c.S.hs[k].d); now += 864e5; const l = [...Array(6)].flatMap(() => c.hqKur('dtz', true)).map(x => x.key); ok(w.some(k => l.includes(k)), 'yanlışlar ertesi gün geri gelir'); }
c.S.s2 = { best: { 'l0-1': 5, 'l0-3': 3 } }; c.S.hs = { 'l0-3.0.0': { s: 1 } }; ok(c.seIlerleme('l').join() === '0,125', 'eski soruların sonucu yeni sorulara sayılmaz'); ok(c.S.s2.best['l0-1'] === 5, 'eski kayıt durur');
c.S.s2 = { best: { 'l0-2': 5 } }; c.S.hs = { 'l0-2.0.0': { s: 1 }, 'l0-3r.0.0': { s: 1 }, 'h0-0.0.0': { s: 0 } }; ok(c.seIlerleme('l').join() === '6,125' && c.seIlerleme('h').join() === '0,100', 'ilerleme iki kez sayılmaz');
// Tarih
c.S.settings.sinavT = '2027-01-24'; ok(c.seKalan() === 10, 'kalan gün'); ok(c.seKalan('2027-01-14') === 0 && c.seKalan('2027-01-10') === -4 && c.seKalan('') === null && c.seKalan('x') === null, 'bugün, geçmiş, boş, bozuk');
c.S.settings.sinav = 'goethe'; ok(c.viewSe().includes('goethelesen') && c.viewSe().includes('goethehoren') && !c.viewSe().includes('henüz yok'), 'Goethe kartı');
c.S.settings.sinav = 'dtz'; ok(c.viewSe().includes('dtzlesen') && c.viewSe().includes('dtzdeneme') && !/resmî|garanti/.test(c.viewSe()), 'DTZ kartı');
c.S.settings.sinav = 'xx'; ok(c.seEx() === '', 'bozuk ayar');
ok(rd('gunplan.js').includes('${viewSe()}') && rd('menu.js').includes('bas = viewSe()') && rd('sw.js').includes('./sinavev.js'), 'Bugün, Sınav ve önbellek');
console.log(`sinavev: ${n} kontrol geçti`);
