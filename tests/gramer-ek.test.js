// Ek gramer pratikleri (özgün A1–B1 paketi): bütünlük, eşleme, kayıtlı düzeltmeler, yeniden içe aktarma ve cevap değerlendirme.
// Çalıştırma: node tests/gramer-ek.test.js (önce: node tools/gramer_ek_build.js)
const fs = require('fs'), path = require('path'), assert = require('assert'), cp = require('child_process'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

// Yeniden içe aktarma: derleme deterministik, dosyalar güncel, kimlikler değişmiyor
const before = [rd('gramerekdizin.js'), rd('gramerekveri.js')];
cp.execFileSync('node', [path.join(ROOT, 'tools', 'gramer_ek_build.js')]);
cp.execFileSync('node', [path.join(ROOT, 'tools', 'gramer_ek_build.js')]);
ok(rd('gramerekdizin.js') === before[0] && rd('gramerekveri.js') === before[1], 'gramerekdizin.js / gramerekveri.js güncel ve iki kez derlenince aynı: node tools/gramer_ek_build.js');
// Paketin kendi doğrulayıcısı (varsa python3)
try {
  const out = cp.execFileSync('python3', ['-I', path.join(ROOT, 'gramer-ek/kaynak/validate_satzheft_grammar.py'), path.join(ROOT, 'gramer-ek/kaynak/Satzheft_A1_B1_Gramer_80_Konu.json')], { encoding: 'utf8' });
  ok(/^PASS: 80 ders; 160 örnek; 320 soru; 80 konuşma görevi; 35 gramer tablosu\./.test(out), 'paket doğrulayıcısı geçiyor');
} catch (e) { if (e.code !== 'ENOENT') throw e; console.log('(python3 yok, paket doğrulayıcısı atlandı)'); }

const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['gramerkatalog.js', 'gramerekdizin.js', 'gramerekveri.js']) vm.runInContext(rd(f), ctx);
const D = ctx.window.GEK_DIZIN, V = ctx.window.GEK_VERI, GK = Object.fromEntries(ctx.window.GRAMER_KATALOG.topics.map(t => [t.id, t]));
const SRC = JSON.parse(rd('gramer-ek/kaynak/Satzheft_A1_B1_Gramer_80_Konu.json')), FIX = JSON.parse(rd('gramer-ek/duzeltmeler.json')).duzeltmeler;
const B = require(path.join(ROOT, 'gramerek.js'));

ok(D.id === SRC.datasetId && V.id === SRC.datasetId && D.sv === '1.0.0', 'datasetId ve şema sürümü korunuyor');
const ids = Object.keys(V.les);
ok(ids.length === 80 && JSON.stringify(ids) === JSON.stringify(SRC.lessons.map(l => l.id)), '80 ders, paket kimlikleri ve sırası');
ok(JSON.stringify(D.mods.flatMap(m => m.ids)) === JSON.stringify(ids), 'modüller bütün dersleri sırayla kapsıyor');
const lv = ids.reduce((a, id) => (a[V.les[id].lv]++, a), { A1: 0, A2: 0, B1: 0 });
ok(lv.A1 === 25 && lv.A2 === 23 && lv.B1 === 32, 'seviyeler A1 25 · A2 23 · B1 32');
const Q = ids.flatMap(id => V.les[id].q), allIds = ids.concat(Q.map(q => q.id), ids.flatMap(id => V.les[id].ex.map(e => e.id)), ids.map(id => V.les[id].sp.id));
ok(Q.length === 320 && Q.filter(q => q.t === 'sc').length === 240 && Q.filter(q => q.t === 'fix').length === 80, '240 seçmeli + 80 cümle düzeltme');
ok(new Set(allIds).size === allIds.length && allIds.every(x => x.startsWith('shg_')), 'ders, soru, örnek ve görev kimlikleri benzersiz ve shg_ önekli');
ok(Q.filter(q => q.t === 'sc').every(q => q.o.length === 3 && q.o.some(o => o[0] === q.a) && q.p.split('___').length === 2), 'seçmeli sorularda doğru seçenek kimliği var, tek boşluk');
ok(Q.some(q => q.o && q.o.some(o => o[1] === '—')), '— (artikelsiz) seçeneği korunuyor');
ok(ids.reduce((a, id) => a + V.les[id].tables.length, 0) === 35 && ids.every(id => V.les[id].tables.every(t => t.rows.every(r => r.length === t.cols.length))), '35 tablo, satırlar sütun sayısıyla uyumlu');
ok(ids.every(id => V.les[id].rs === 'ai_generated_pending_teacher_review'), 'hepsi ai_generated_pending_teacher_review');
ok(ids.every(id => { const L = V.les[id]; return L.cm.incorrectDe === L.q[3].p && L.cm.correctDe === L.q[3].ref; }), 'sık hata 4. alıştırmanın aynısı (ayrı soru sayılmıyor)');

// Eşleme
ok(ids.every(id => D.les[id] && ['eslesen', 'kismi', 'yeni'].includes(D.les[id].tur) && D.les[id].k.every(k => GK[k])), 'her dersin eşleme türü var, konular gramerkatalog\'da');
const tur = ids.reduce((a, id) => (a[D.les[id].tur]++, a), { eslesen: 0, kismi: 0, yeni: 0 });
ok(tur.eslesen === 66 && tur.kismi === 10 && tur.yeni === 4, 'eşleşen 66 · kısmi 10 · yeni 4');
ok(Object.entries(D.byTopic).every(([k, a]) => GK[k] && a.every(id => D.les[id].k.includes(k))), 'konu → ek ders dizini eşlemeyle tutarlı');
ok(D.byTopic['A1-12'] && D.byTopic['A1-12'].includes('shg_a1_akkusativ'), 'A1-12 Akkusativ konusunda shg_a1_akkusativ bağlantısı');

// Kayıtlı düzeltmeler: kaynak değişmeden duruyor, uygulamada yeni değer, kayıt derste görünüyor
const srcFind = {}; SRC.lessons.forEach(l => { srcFind[l.id] = l; l.examples.forEach(e => (srcFind[e.id] = e)); l.exercises.forEach(x => (srcFind[x.id] = x)); });
const key = { tr: 'tr', promptDe: 'p', explanationTr: 'e' };
for (const f of FIX) {
  ok(srcFind[f.id][f.alan] === f.eski, f.id + ': kaynak JSON değiştirilmemiş');
  const lid = ids.find(id => f.id === id || f.id.startsWith(id + '_')), L = V.les[lid];
  const o = f.id === lid ? L : L.ex.find(e => e.id === f.id) || L.q.find(q => q.id === f.id);
  const val = f.id === lid ? L.exp : o[key[f.alan]];
  ok(val === f.yeni && L.fix.some(x => x.id === f.id && x.eski === f.eski && x.neden), f.id + ': düzeltme uygulanmış ve kayıtlı');
}
ok(FIX.length === 7, '7 kayıtlı düzeltme');

// Aday görünümü ayrımı: dizin dosyasında cevap yok; veri dosyası açılışta yüklenmiyor
const dz = rd('gramerekdizin.js');
ok(!/"a":"o\d"|"ref"|correctOptionId/.test(dz), 'dizin dosyasında cevap yok');
const idx = rd('index.html'), sw = rd('sw.js');
ok(idx.includes('<script src="gramerekdizin.js') && idx.includes('<script src="gramerek.js') && !idx.includes('<script src="gramerekveri.js'), 'veri dosyası ilk ek ders açılınca yükleniyor');
for (const f of ['gramerekdizin.js', 'gramerek.js', 'gramerekveri.js']) ok(sw.includes(`'./${f}'`), f + ' çevrimdışı önbellekte');
for (const t of ['gek', 'gekd']) ok(idx.includes(`tab === '${t}'`), t + ' ekranı render içinde');
ok(idx.includes('if (gekHandle(t, t.dataset.act)) return;') && idx.includes('${gekTopicHtml(t.id)}') && idx.includes('data-tab="gek"'), 'tıklama, konu sayfası ve Gramer ekranı bağlantısı');

// Cevap değerlendirme
const q = { p: 'Ich sehe der Zug.', ref: 'Ich sehe den Zug.' };
ok(B.gekFixEval(q, 'Ich sehe den Zug.') === 'ref' && B.gekFixEval(q, '  Ich  sehe den Zug ') === 'ref' && B.gekFixEval(q, 'Ich sehe den Zug!') === 'ref', 'boşluk ve sondaki noktalama farkı örnekle aynı sayılıyor');
ok(B.gekFixEval(q, 'Ich sehe der Zug.') === 'same', 'değiştirilmeyen hatalı cümle ayrı işaretleniyor');
ok(B.gekFixEval(q, 'ich sehe den Zug.') === 'self', 'büyük/küçük harf farkı yok sayılmıyor (kullanıcı karşılaştırır)');
ok(B.gekFixEval({ p: 'Sie schlaft heute lange.', ref: 'Sie schläft heute lange.' }, 'Sie schlaeft heute lange.') === 'self', 'Umlaut farkı yok sayılmıyor');
ok(B.gekFixEval(q, 'Den Zug sehe ich.') === 'self', 'farklı ama olası doğru cevap kesin yanlış sayılmıyor');
ok(B.gekFixEval(q, '   ') === null, 'boş cevap değerlendirilmiyor');
const L1 = V.les.shg_a1_akkusativ, st = { a: {}, f: {} };
ok(B.gekLesStat(st, L1).n === 0 && !B.gekLesStat(st, L1).done, 'boş ders: 0/4');
L1.q.slice(0, 3).forEach(x => (st.a[x.id] = x.a)); st.a[L1.q[0].id] = L1.q[0].a;
ok(B.gekLesStat(st, L1).ok === 3 && B.gekLesStat(st, L1).n === 3, 'aynı cevabı tekrar yazmak sayıyı artırmıyor');
st.f[L1.q[3].id] = { t: 'x', r: 'self' }; ok(!B.gekLesStat(st, L1).done, 'kendi değerlendirmesi yapılmamış cümle düzeltme tamam sayılmıyor');
st.f[L1.q[3].id].r = 'no'; ok(B.gekLesStat(st, L1).done && B.gekLesStat(st, L1).ok === 3, 'kendi değerlendirmesi "yanlış" → ders tamam, 3/4 doğru');
st.a[L1.q[1].id] = L1.q[1].o.find(o => o[0] !== L1.q[1].a)[0]; ok(B.gekLesStat(st, L1).ok === 2, 'yanlış seçenek doğru sayılmıyor');
console.log(n + ' kontrol · Bütün testler geçti');
