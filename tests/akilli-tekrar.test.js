// Akıllı tekrar: aralıklı tekrar takvimi, ortak kayıt, zayıf konular. Çalıştırma: node tests/akilli-tekrar.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..');
let now = new Date(2027, 0, 10, 12).getTime();
class FakeDate extends Date { constructor(...a) { super(...(a.length ? a : [now])); } static now() { return now; } }
const LS = {}; const ctx = { S: {}, Date: FakeDate, localStorage: { getItem: k => k in LS ? LS[k] : null, setItem: (k, v) => { LS[k] = String(v); }, removeItem: k => { delete LS[k]; } }, document: { addEventListener() {} }, hash: s => s };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['sorudizin.js', 'sorubankasi.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'tekrar.js'), 'utf8') + ';\n' + fs.readFileSync(path.join(ROOT, 'sorular.js'), 'utf8') + ';Object.assign(this,{sbKuyrugaYaz,sbKuyrukIsle,srAdim,soruGk,soruKaydet,soruTekrar,soruTakvim,konuDurum,zayifKonular,soruYanlis,gunNo,SB_GK});', ctx);
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const gun = d => { now += d * 864e5; };
const id = ctx.soruGk('A1-12')[0], S = () => ctx.S.soru[id], due = () => ctx.soruTekrar().includes(id), kalan = () => S().d - ctx.gunNo();

// Takvim
ctx.soruKaydet(id, true); ok(!S().d && !due(), 'ilk seferde doğru: takvime girmez');
ctx.soruKaydet(id, false); ok(S().b === 0 && kalan() === 1 && !due(), 'yanlış: ertesi gün tekrar');
gun(1); ok(due(), 'ertesi gün zamanı geldi');
ctx.soruKaydet(id, true); ok(S().b === 1 && kalan() === 3 && !due(), 'zamanında doğru: 3 gün');
ctx.soruKaydet(id, true); ok(S().b === 1 && kalan() === 3, 'zamanı gelmeden doğru: takvim değişmez');
for (const [g, b, k] of [[3, 2, 7], [7, 3, 14], [14, 4, 30]]) { gun(g); ok(due(), g + ' gün sonra zamanı geldi'); ctx.soruKaydet(id, true); ok(S().b === b && kalan() === k, `aralık ${k} gün`); }
gun(30); ctx.soruKaydet(id, true); ok(S().d === 0 && !due(), '30 gün sonra doğru: öğrenildi, takvimden çıktı');
ctx.soruKaydet(id, false); ok(S().b === 0 && kalan() === 1, 'yeniden yanlış: baştan başlar');
ok(S().k === 7 && S().w === 2 && S().s === 0, 'doğru/yanlış sayıları ve son cevap');
ok(ctx.soruTakvim() === 1, 'takvimdeki soru sayısı');
// Gecikenler önce
const id2 = ctx.soruGk('A1-12')[1]; ctx.soruKaydet(id2, false); gun(5);
ok(ctx.soruTekrar()[0] === id && ctx.soruTekrar().length === 2, 'en çok geciken önce');
// Bilinmeyen kimlik tekrar listesine girmez
ctx.S.soru.yok = { k: 0, w: 1, s: 0, d: 1 }; ok(!ctx.soruTekrar().includes('yok') && !ctx.soruYanlis().includes('yok'), 'bankada olmayan kimlik sayılmaz');

// Zayıf konular: banka + tam ders alıştırmaları
ctx.S.soru = {}; ctx.S.gkd = {};
ctx.soruGk('A1-12').slice(0, 5).forEach((x, i) => ctx.soruKaydet(x, i === 0)); // 1/5
ctx.soruGk('A1-03').slice(0, 5).forEach(x => ctx.soruKaydet(x, true)); // 5/5
ctx.soruGk('A2-01').slice(0, 3).forEach(x => ctx.soruKaydet(x, false)); // 3 cevap: az
ctx.S.gkd['A1-05'] = { r: { a: 0, b: 0, c: 1, d: 0 } }; // ders: 1/4
const z = ctx.zayifKonular().map(o => o.gk);
ok(JSON.stringify(z) === JSON.stringify(['A1-12', 'A1-05']), 'zayıf konular sıralı, az cevaplı ve iyi konu yok: ' + z);
const d = ctx.konuDurum().find(o => o.gk === 'A1-05'); ok(d.n === 4 && d.dw === 3, 'ders alıştırmaları sayılır');
ok(Object.keys(ctx.SB_GK).length > 1400, 'soru → konu eşlemesi banka yüklenmeden hazır');

// Kısa ders, hikâye ve pilot soruları da kayda yazılıyor (index.html kancaları)
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
ok(/LQ\.forEach\(\(q, i\) => soruKaydet\(q\.id/.test(html), 'kısa ders testi kaydediliyor');
ok(/soruKaydet\(hkOf\(st\)\.g\.q\[g\.i\]/.test(html), 'hikâye mini alıştırması kaydediliyor');
ok(/if \(it\.sb && !it\.re\) \{ soruKaydet\(it\.sb/.test(html), 'pilot boşluk sorusu kaydediliyor');

// Ders alıştırmaları (S.gkt): aynı kurallar srAdim ile; banka listelerine karışmaz (v114)
{ const x = {}; ctx.srAdim(x, false); const g0 = ctx.gunNo(); ok(x.b === 0 && x.d === g0 + 1, 'ders alıştırması yanlış: ertesi gün');
  gun(1); ctx.srAdim(x, true); ok(x.b === 1 && x.d === ctx.gunNo() + 3, 'ders alıştırması zamanında doğru: 3 gün');
  ctx.S.gkt = { 'A1-12-Q01': { b: 0, d: 1 } }; ok(!ctx.soruTekrar().includes('A1-12-Q01'), 'ders alıştırması banka tekrar listesine girmez');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  ok(/function gkRecord[\s\S]{0,400}srAdim\(S\.gkt/.test(html), 'gkRecord cevabı ders takvimine yazar');
  ok(/data-act="gkpdue"/.test(html) && /function gkTekrarBasla/.test(html), 'Akıllı tekrar ve ders sayfasında ders tekrarı başlatılabilir'); }

// Wegweiser mini testleri (v116): rehber.html cevabı kuyruğa yazar, index.html cevap gününe göre ortak kayda işler
{ ctx.S.soru = {}; const w = ctx.soruGk('A1-12')[2], w2 = ctx.soruGk('A1-12')[3], g0 = ctx.gunNo();
  ctx.sbKuyrugaYaz(w, false); ctx.sbKuyrugaYaz(w2, true); ctx.sbKuyrugaYaz('SB-99999', false);
  ok(JSON.parse(LS['satzheft.sbq']).length === 3 && !ctx.S.soru[w], 'cevaplar kuyrukta, kayda henüz işlenmedi');
  gun(2); ok(ctx.sbKuyrukIsle() === 2 && !('satzheft.sbq' in LS), 'kuyruk işlendi ve temizlendi; bankada olmayan kimlik atlandı');
  ok(ctx.S.soru[w].d === g0 + 1 && ctx.soruTekrar().includes(w), 'iki gün önceki yanlış: cevap gününe göre planlandı, zamanı geçti');
  ok(ctx.S.soru[w2].s === 1 && !ctx.S.soru[w2].d, 'doğru cevap kayıtta, takvime girmez');
  ok(ctx.sbKuyrukIsle() === 0, 'boş kuyruk');
  const rh = fs.readFileSync(path.join(ROOT, 'rehber.html'), 'utf8');
  ok(/sb: id/.test(rh) && /sbKuyrugaYaz\(q\.dataset\.sb/.test(rh) && /<script src="tekrar\.js/.test(rh), 'rehber.html banka sorularını kuyruğa yazar');
  ok(/if \(sbKuyrukIsle\(\)\) save\(\)/.test(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')), 'index.html açılışta kuyruğu işler'); }
console.log(n + ' kontrol · Bütün testler geçti');
