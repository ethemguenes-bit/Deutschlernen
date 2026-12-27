// Günlük plan (gunplan.js): dakika dağılımı, gün içinde sabitlik, adımların bitmesi, haftalık gelişim. Çalıştırma: node tests/gunplan.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const T = [['A1-01', 'A1'], ['A1-02', 'A1'], ['B1-05', 'B1']].map(([id, lv]) => ({ id, lv, de: id + ' de', tr: id + ' tr' }));
const LS = {}, c = { LS, gun: '2027-01-10', G: {}, soru: [], ders: [], zayif: [], kart: [], ses: {}, plan: { lvl: 'A1', min: 15, on: '' }, GK: { topics: T }, GK_BY: Object.fromEntries(T.map(t => [t.id, t])), gkd: {},
  S: { days: {}, settings: {} }, localStorage: { setItem: (k, v) => { LS[k] = v; } }, esc: x => x };
Object.assign(c, { lsJSON: (k, d) => LS[k] ? JSON.parse(LS[k]) : d, bgPlan: () => ({ ...c.plan }), dayKey: t => t ? new Date(t).toISOString().slice(0, 10) : c.gun, goalRead: () => c.G, soruTekrar: () => c.soru, gkTekrarIds: () => c.ders, gkTekrarKonular: () => c.ders.map(x => x.slice(0, 5)),
  zayifKonular: () => c.zayif, soruGk: g => c.bank && c.bank[g] || [1, 2, 3, 4, 5, 6, 7, 8], bgDue: () => c.kart, bgLoad: t => c.ses[t] || null, gkYarim: () => T.find(t => c.gkd[t.id]) || null, gkSiradaki: lv => T.find(t => t.lv === lv && !c.bitti?.includes(t.id)) || null, gkCevap: id => c.gkd[id] || 0 });
vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'gunplan.js'), 'utf8') + ';Object.assign(this,{gpDagit,gpPlan,gpAdimlar,gpHafta,gpDevam});', c);
const top = m => Object.values(m).reduce((a, b) => a + b, 0), J = x => JSON.stringify(x);
// Dağılım
ok(J(c.gpDagit(15, { soru: 5 })) === J({ g: 5, h: 3, k: 4, s: 3 }), '15 dakika: 5 gramer, 3 hata, 4 kelime, 3 konuşma');
for (const min of [5, 10, 15, 20, 30]) for (const soru of [0, 5, 40]) for (const zayif of [false, true]) for (const kart of [0, 99]) for (const on of ['', 'g', 'k', 's']) {
  const m = c.gpDagit(min, { soru, zayif, kart, on }); ok(top(m) === min && Object.values(m).every(x => Number.isInteger(x) && x >= 1), `${min} dk toplamı: ${J(m)}`); ok(!!m.h === !!(soru || zayif), 'hata adımı yalnız tekrar ya da zayıf konu varsa'); }
ok(c.gpDagit(15, { soru: 40 }).h > 3, 'tekrar biriktiyse hata payı artar');
ok(c.gpDagit(20, { soru: 5, on: 's' }).s > c.gpDagit(20, { soru: 5 }).s, 'öncelik verilen adım uzar');
// Yeni kullanıcı
let p = c.gpPlan(); ok(p.t === 'A1-01' && !p.yarim && !p.m.h && c.gpAdimlar().length === 3, 'yeni kullanıcı: ilk ders, hata adımı yok');
ok(c.gpAdimlar().every(a => !a.ok), 'başta hiçbir adım tamam değil');
// Gün içinde sabit
c.bitti = ['A1-01']; c.soru = ['x']; ok(J(c.gpPlan()) === J(p), 'gün içinde plan değişmez');
c.plan.min = 20; ok(c.gpPlan().min === 20 && c.gpPlan().t === 'A1-02' && c.gpPlan().m.h, 'ayar değişince yeniden kurulur'); c.plan.min = 15;
// Ertesi gün: kalınan ders ve bekleyen sorular
c.gun = '2027-01-11'; c.gkd = { 'B1-05': 3 }; c.soru = ['a', 'b']; c.ders = ['A1-01-Q01'];
p = c.gpPlan(); ok(p.t === 'B1-05' && p.yarim && p.hn === 3 && !p.z, 'kalınan ders ve 3 bekleyen soru');
let L = c.gpAdimlar(); ok(J(L.map(a => a.k)) === J(['g', 'h', 'k', 's']) && L[1].at.includes('tekrar'), 'dört adım');
c.G = { g: 4 }; ok(!c.gpAdimlar()[0].ok && c.gpAdimlar()[0].n === 4, 'gramer 4/5'); c.G = { g: 5 }; ok(c.gpAdimlar()[0].ok, 'gramer 5/5 tamam');
c.soru = []; ok(c.gpAdimlar()[1].at.includes('gkpdue') && !c.gpAdimlar()[1].ok, 'banka bitince ders tekrarları'); c.ders = []; ok(c.gpAdimlar()[1].ok, 'bekleyen soru kalmayınca tamam');
c.ses.k = { i: 2, q: [1, 2, 3] }; ok(c.gpAdimlar()[2].n === 2 && !c.gpAdimlar()[2].ok, 'kart 2/3'); c.ses.k.i = 3; c.ses.s = { i: 0, q: [] }; L = c.gpAdimlar(); ok(L[2].ok && L[3].ok && c.gpDevam(L) === '', 'kart bitti, boş konuşma oturumu tamam sayılır');
// Zayıf konu
c.gun = '2027-01-12'; c.G = {}; c.ses = {}; c.zayif = [{ gk: 'A1-02', ok: 1, n: 5, p: 0.2 }]; p = c.gpPlan(); ok(p.z === 'A1-02' && p.hn === 6 && c.gpAdimlar()[1].at === 'data-sorugo="gk:A1-02"' && !c.gpAdimlar()[1].ok, 'bekleyen soru yoksa zayıf konu');
// Bütün dersler bitti
c.gun = '2027-01-13'; c.gkd = {}; c.bitti = T.map(t => t.id); ok(c.gpPlan().t === '' && c.gpAdimlar()[0].at.includes('gpmix'), 'seviye bitince karışık test');
// Hafta
const d = i => { const x = new Date(); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - i); return x.toISOString().slice(0, 10); };
LS['satzheft.act'] = J({ [d(0)]: 1, [d(6)]: 1, [d(7)]: 1, [d(14)]: 1 }); c.S.days = { [d(2)]: { n: 4 } };
const W = c.gpHafta(); ok(W.n === 3 && W.once === 1 && W.bu.length === 7 && W.bu[6].bugun, 'son 7 gün 3, önceki 7 gün 1; eski gün sayılmaz');
console.log(n + ' kontrol · Bütün testler geçti');
