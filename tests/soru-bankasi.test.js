// Merkezî soru bankası: üretilen dosyalar güncel mi, kimlikler kalıcı mı, bütün modüller bankaya bağlı mı?
// Çalıştırma: node tests/soru-bankasi.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

// 1) Üretilen dosyalar kaynakla aynı (elle düzenlenmemiş)
const before = ['sorubankasi.js', 'sorudizin.js', 'hikayepilot.js'].map(rd);
cp.execFileSync('node', [path.join(ROOT, 'tools', 'soru_bankasi_build.js')]);
cp.execFileSync('node', [path.join(ROOT, 'tools', 'pilot_build.js')]);
['sorubankasi.js', 'sorudizin.js', 'hikayepilot.js'].forEach((f, i) => ok(rd(f) === before[i], f + ' güncel değil: node tools/soru_bankasi_build.js && node tools/pilot_build.js'));

const ctx = { window: {} }; ctx.window = ctx;
for (const f of ['gramerkatalog.js', 'sorudizin.js', 'sorubankasi.js', 'hikayepilot.js']) vm.runInNewContext(rd(f), ctx);
const B = ctx.SORU_BANKASI, D = ctx.SORU_DIZIN, K = ctx.GRAMER_KATALOG, P = ctx.PILOT_STORIES;
const GK = new Set(K.topics.map(t => t.id)), ids = Object.keys(B);

// 2) Banka bütünlüğü
ok(ids.length >= 1502 && D.toplam === ids.length, 'banka en az 1502 soru (' + ids.length + ')');
ok(ids.every(id => /^SB-\d{5}$/.test(id)), 'kimlik biçimi SB-00000');
for (const [id, e] of Object.entries(B)) {
  ok(GK.has(e.gk) && ['A1', 'A2', 'B1', 'B2', 'C1'].includes(e.lv) && [1, 2, 3].includes(e.zor), id + ' seviye, konu, zorluk');
  ok(e.q && e.a.length && e.acik, id + ' soru, cevap, Türkçe açıklama');
  if (e.tip === 'mc') ok(e.o.includes(e.a[0]) && new Set(e.o).size === e.o.length, id + ' doğru şık var, şıklar tekil');
}
// Kimlikler kalıcı: önceki sürümün bilinen birkaç sorusu aynı kimlikte
ok(B['SB-01249'].q === 'Du ___ (kommen) aus der Türkei.', 'SB-01249 kısa ders a1-praesens 1. soru');
ok(B['SB-01395'].q === 'Am Abend sieht er ___.', 'SB-01395 hikâye mini alıştırması');
ok(B['SB-01453'].tip === 'gap' && /wartet/.test(B['SB-01453'].a.join()), 'SB-01453 pilot boşluk sorusu (A1-01-q04)');

// 3) Konular ve müfredat dizini
ok(D.konular.length === 109 && D.konular.every(k => k.q.length && k.q.every(id => B[id]) && GK.has(k.gk)), '109 alt konu, her biri bankaya ve müfredata bağlı');
ok(Object.entries(D.gk).every(([g, v]) => GK.has(g) && v.sb.every(id => B[id] && B[id].gk === g && B[id].tip !== 'tr_de')), 'müfredat dizini tutarlı (çeviri otomatik teste girmez)');
const dersQ = fs.readdirSync(path.join(ROOT, 'gramer-katalog', 'dersler')).filter(f => f.endsWith('.json')).reduce((a, f) => a + JSON.parse(rd('gramer-katalog/dersler/' + f)).practice.length, 0);
ok(dersQ >= 1872 && Object.values(D.gk).reduce((a, v) => a + v.ders, 0) === dersQ, 'tam ders alıştırmaları dizinde sayılı (' + dersQ + ')');
ok(Object.values(D.eski).every(id => B[id]) && Object.keys(D.eski).length >= 1248, 'eski Soru bankası kimliklerinin hepsi taşınıyor');

// Aşama 4: tamamlanan seviyelerde her müfredat konusu en az 30 soru (banka + tam ders alıştırması)
const say = g => Object.values(B).filter(e => e.gk === g).length + ((D.gk[g] || {}).ders || 0);
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) for (const t of K.topics.filter(t => t.lv === lv)) ok(say(t.id) >= 30, t.id + ' en az 30 soru (' + say(t.id) + ')');
ok(Object.values(B).filter(e => e.gk.startsWith('A1-') && e.zor && e.acik).length >= 475, 'A1 partisi bankada');

// 4) Modüller soru metni tutmuyor, bankaya bağlı
const html = rd('index.html');
const lq = [...html.matchAll(/quiz: \[([^\]]*)\]/g)].map(m => m[1]);
ok(lq.length === 24 && lq.every(x => /^('SB-\d{5}'(, )?)+$/.test(x)), 'kısa derslerin 24 mini testi banka kimliği tutuyor');
lq.flatMap(x => x.match(/SB-\d{5}/g)).forEach(id => ok(B[id] && B[id].tip === 'mc', id + ' kısa ders sorusu bankada'));
const hq = rd('hikaye.js').split('\n').filter(l => l.startsWith('&q|'));
ok(hq.length === 60 && hq.every(l => /^&q\|SB-\d{5}$/.test(l) && B[l.slice(3)]), 'hikâyelerin 60 mini alıştırması bankada');
ok(hq.every(l => { const e = B[l.slice(3)]; return e.tip === 'mc' && e.tr; }), 'hikâye soruları çoktan seçmeli ve Türkçe çevirili');
ok(new Set(hq.map(l => B[l.slice(3)].o.indexOf(B[l.slice(3)].a[0]))).size > 1, 'hikâye mini alıştırmasında doğru şık hep ilk sırada değil');
let rq = 0;
for (const f of ['grammatik', 'b2', 'b2extra', 'c1', 'c1extra']) for (const m of rd('rehber/' + f + '.js').matchAll(/\{ quiz: \[([^\]]*)\] \}/g)) { const l = m[1].match(/SB-\d{5}/g); rq += l.length; ok(l.every(id => B[id] && B[id].tip === 'mc'), f + ' mini testi bankada'); }
ok(rq === 54, 'Wegweiser mini testleri 54 soru (' + rq + ')');
const px = P.flatMap(s => s.x.filter(e => e.ty === 'gap_fill' || e.ty === 'translation'));
ok(px.length === 50 && px.every(e => e.sb && B[e.sb] && !e.q && !e.acc && !e.model), 'pilot hikâyelerin 50 boşluk/çeviri sorusu bankadan okunuyor');
ok(px.every(e => (e.ty === 'gap_fill') === (B[e.sb].tip === 'gap')), 'pilot soru tipleri uyuşuyor');
ok(!/SORU_RAW/.test(rd('sorular.js')), 'sorular.js soru metni tutmuyor');

// 5) Yükleme ve çevrimdışı
const sw = rd('sw.js');
ok(/'\.\/sorudizin\.js'/.test(sw) && /'\.\/sorubankasi\.js'/.test(sw), 'iki dosya da çevrimdışı önbellekte');
ok(/<script src="sorudizin\.js\?v=\d+"><\/script>\s*<script src="sorular\.js/.test(html), 'sorudizin.js sorular.js\'ten önce yükleniyor');
ok(!/<script src="sorubankasi\.js/.test(html) && !/<script src="sorubankasi\.js/.test(rd('rehber.html')), 'sorubankasi.js sayfa açılışında yüklenmiyor (ilk ihtiyaçta)');
ok(fs.statSync(path.join(ROOT, 'sorudizin.js')).size < 140e3, 'dizin küçük (<140 KB)');

// Zorluk dengesi (tools/soru_zorluk.js): her seviyede kolay ~%30, zor ~%25; 10+ sorulu her konuda üç düzey de var
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) {
  const L = Object.values(B).filter(e => e.lv === lv), n = L.length, c = z => L.filter(e => e.zor === z).length;
  ok(c(1) >= n * 0.2 && c(1) <= n * 0.4, lv + ' kolay payı %20–40 (' + c(1) + '/' + n + ')');
  ok(c(3) >= n * 0.2 && c(3) <= n * 0.35, lv + ' zor payı %20–35 (' + c(3) + '/' + n + ')');
  const g = {}; for (const e of L) (g[e.gk] = g[e.gk] || []).push(e.zor);
  for (const [k, z] of Object.entries(g)) if (z.length >= 10) ok([1, 2, 3].every(x => z.includes(x)), lv + ' ' + k + ' konusunda kolay, orta ve zor soru var');
}
ok(Object.values(B).filter(e => e.tip === 'tr_de').every(e => e.zor === 3), 'çeviri soruları zor');

// Hata düzeltme (fix) ve dönüştürme (don): tam cümle yazılan tipler (v113)
const FD = Object.entries(B).filter(([, e]) => e.tip === 'fix' || e.tip === 'don');
ok(FD.filter(([, e]) => e.tip === 'fix').length >= 270 && FD.filter(([, e]) => e.tip === 'don').length >= 280, 'hata düzeltme ve dönüştürme soruları var');
for (const [id, e] of FD) {
  ok(e.q && !/___/.test(e.q) && e.a.length >= 1 && e.acik, id + ' tam cümle sorusu, cevap ve açıklama');
  if (e.tip === 'fix') ok(!e.a.some(a => a.trim() === e.q.trim()), id + ' hatalı cümle doğru cevapla aynı değil');
  if (e.tip === 'don') ok(!!e.y, id + ' dönüştürme yönergesi var');
}
for (const t of K.topics) { const l = FD.filter(([, e]) => e.gk === t.id); ok(l.length >= 4 && l.some(([, e]) => e.tip === 'don'), t.id + ' konusunda en az 4 hata düzeltme/dönüştürme sorusu'); }
ok(!Object.keys(B).some(id => { const n = +id.slice(3); return n >= 3302 && n <= 3721; }), 'silinen C2 kimlikleri (SB-03302–03721) yeniden kullanılmamış');
ok(Object.values(D.gk).some(v => v.sb.some(id => B[id].tip === 'fix')), 'yeni tipler konu testlerine giriyor');

// Seviye uyumu (v115): her soru ve her alt konu bağlı olduğu müfredat konusunun seviyesinde
for (const [id, e] of Object.entries(B)) ok(e.lv === e.gk.slice(0, 2), id + ' seviyesi konusuyla aynı (' + e.lv + ' / ' + e.gk + ')');
for (const k of JSON.parse(fs.readFileSync(path.join(ROOT, 'soru-bankasi', 'konular.json'), 'utf8')).konular) ok(k.lv === k.gk.slice(0, 2), k.id + ' alt konusu seviyesi konusuyla aynı');
ok(/pills\('data-sorulvl', \['A1', 'A2', 'B1', 'B2', 'C1'\]/.test(fs.readFileSync(path.join(ROOT, 'sorular.js'), 'utf8')), 'Soru bankasında C1 seviyesi seçilebilir');
console.log(n + ' kontrol · Bütün testler geçti');
