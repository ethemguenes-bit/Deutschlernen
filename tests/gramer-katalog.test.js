// Gramer müfredat kataloğu: kimlikler, sıra, ön koşul grafiği, eşleştirme ve kısa ders düzeltmeleri.
// Çalıştırma: node tests/gramer-katalog.test.js
// Not: Bu test yapıyı denetler; Almanca içeriğin dilbilgisel doğruluğunu tek başına kanıtlamaz.
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), FILE = path.join(ROOT, 'gramerkatalog.js');
const LFILES = () => fs.readdirSync(ROOT).filter(f => /^gramerdersler.*\.js$/.test(f)).sort();
const lsnap = () => LFILES().map(f => f + '\n' + fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
const before = fs.readFileSync(FILE, 'utf8'), lbefore = lsnap();
cp.execFileSync('node', [path.join(ROOT, 'tools', 'gramer_katalog_build.js')]);
assert.strictEqual(fs.readFileSync(FILE, 'utf8'), before, 'gramerkatalog.js güncel değil: node tools/gramer_katalog_build.js çalıştır');
assert.strictEqual(lsnap(), lbefore, 'gramerdersler_<seviye>.js güncel değil: node tools/gramer_katalog_build.js çalıştır');
const ctx = { window: {} }; vm.runInNewContext(before, ctx); const K = ctx.window.GRAMER_KATALOG, T = K.topics;
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'], WANT = { A1: 28, A2: 28, B1: 34, B2: 29, C1: 25 }; // C2 kaldırıldı (v111)

ok(T.length === 144, '144 konu (A1–C1)');
ok(!T.some(t => t.lv === 'C2'), 'C2 konusu yok');
ok(new Set(T.map(t => t.id)).size === 144, 'kimlikler benzersiz');
for (const lv of LV) {
  const L = T.filter(t => t.lv === lv);
  ok(L.length === WANT[lv], lv + ' konu sayısı ' + WANT[lv]);
  ok(L.every((t, i) => t.o === i + 1 && t.id === `${lv}-${String(i + 1).padStart(2, '0')}`), lv + ' sırası boşluksuz');
}
const by = Object.fromEntries(T.map(t => [t.id, t])), rank = t => LV.indexOf(t.lv) * 100 + t.o;
const CATS = ['verb', 'noun', 'case', 'pronoun', 'adjective', 'preposition', 'syntax', 'clause', 'tense', 'modality', 'cohesion', 'style'];
for (const t of T) {
  ok(LV.includes(t.lv) && CATS.includes(t.cat) && ['intro', 'systematic', 'consolidation', 'mastery'].includes(t.stage), t.id + ' enum alanları');
  for (const k of ['de', 'tr', 'sub', 'exDe', 'exTr']) ok(t[k] && t[k].trim() && t[k] === t[k].normalize('NFC'), t.id + ' ' + k + ' dolu ve NFC');
  ok(t.pre.every(p => by[p] && p !== t.id && rank(by[p]) < rank(t)), t.id + ' ön koşullar geçerli ve önce');
  ok(['draft', 'planned'].includes(t.status) && (t.status === 'draft') === (!!t.tam || t.ders.length + t.rehber.length > 0), t.id + ' durum bağlantılarla tutarlı');
}
// döngü yok (ön koşullar hep önce olduğu için zaten garanti; ayrıca DFS ile)
const seen = {}, visit = (id, st = new Set()) => { assert.ok(!st.has(id), 'ön koşul döngüsü: ' + id); if (seen[id]) return; st.add(id); by[id].pre.forEach(p => visit(p, st)); st.delete(id); seen[id] = 1; };
T.forEach(t => visit(t.id)); ok(true, 'ön koşul grafiği döngüsüz');

// Eşleştirme: index.html'deki bütün kısa dersler eşleşmiş, eşleşmeler gerçek
let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const lessonBlock = html.slice(html.indexOf('const LESSONS = ['), html.indexOf("LESSONS.forEach(l => { l.deck"));
const lessonIds = [...lessonBlock.matchAll(/^\s*\{\s*id: '([a-z0-9-]+)'/gm)].map(m => m[1]);
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'gramer-katalog', 'eslestirme.json'), 'utf8'));
ok(lessonIds.length === 24, '24 kısa ders bulundu (' + lessonIds.length + ')');
ok(lessonIds.every(id => map.ders[id]), 'her kısa ders eşleştirilmiş');
ok(Object.keys(map.ders).every(id => lessonIds.includes(id)), 'eşleştirmede olmayan ders yok');
for (const [id, v] of Object.entries({ ...map.ders, ...map.rehber })) ok(['reuse', 'revise', 'split', 'merge'].includes(v.karar) && v.konular.every(t => by[t]), id + ' karar ve konular geçerli');
const menu = html.slice(html.indexOf('const REHBER_MENU = {'), html.indexOf('const REHBER_MENU = {') + 6000);
for (const r of Object.keys(map.rehber)) ok(new RegExp(`\\['${r}',`).test(menu), 'Wegweiser bölümü var: ' + r);
ok(map.pilot.length === 8 && map.pilot.every(id => by[id] && by[id].pilot), '8 pilot konu işaretli');

// §12 kontrol listesinden kısa ders düzeltmeleri (geri alınmasın)
// Kısa ders mini testleri artık merkezî soru bankasında: index.html + banka kaynağı birlikte aranır
const SBK = ['A1', 'A2', 'B1', 'B2', 'C1'].map(l => fs.readFileSync(path.join(__dirname, '..', 'soru-bankasi', 'kaynak', l + '.json'), 'utf8')).join('\n');
html += SBK;
ok(html.includes("Çoğul isimlerin Nominativ’deki belirli artikeli"), 'çoğul artikel sorusu hâli belirtiyor');
ok(html.includes("Wir sind ausgezogen") && html.includes("Ich habe die Jacke ausgezogen"), 'Perfekt yardımcı fiil anlam farkı');
ok(html.includes("es gäbe, ich wüsste, er käme"), 'Konjunktiv II tek kelimelik biçimler');
ok(html.includes("(Konjunktiv II ile kibar rica)"), 'Können/Könnten hedef kip belirtilmiş');
ok(!/repariert\. \(Präsens\)', o: \['wird', 'wurde', 'ist'\]/.test(html), 'Zustandspassiv ile çift doğru seçenek yok');
ok(!/repariert\. \(Präsens[^"]*","o":\["wird","wurde","ist"\]/.test(html), 'Zustandspassiv ile çift doğru seçenek yok (banka)');
ok(html.includes("möchtete diye bir biçim yoktur"), 'möchte için uydurma geçmiş biçim yok');
console.log(n + ' kontrol · Bütün testler geçti');
