// Hedef seviye, kalınan ders, ilerleme sayaçları ve ders içi hızlı geçiş (v150, Faz 1). Çalıştırma: node tests/hedef-gramer.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const idx = rd('index.html'), bg = rd('bugun.js');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const w = {}; new Function('window', rd('gramerkatalog.js'))(w); const GK = w.GRAMER_KATALOG;
const cut = (s, a, b) => { const i = s.indexOf(a); assert.ok(i >= 0, a); return s.slice(i, s.indexOf(b, i)); };
const src = cut(bg, 'const BG_LVL =', '\n') + '\n' + cut(bg, 'function bgPlan() {', '\nconst bgWid') + '\n' + cut(idx, 'let gkLvSec = null;', '\nconst gkBadge');
const mk = S => new Function('S', 'GK', 'GK_LV', 'lessonStat', `let yolLv = 'B1', soruLvl = 'B1', gekLv = 'B1';
  ${src}; return { gkLvl, bgPlan, gkYarim, gkSiradaki, gkCevap, gkDone, hedefDegisti, sec: l => { gkLvSec = l; }, diger: () => [yolLv, soruLvl, gekLv] };`)(S, GK, ['A1', 'A2', 'B1', 'B2', 'C1'], id => (S.lessons || {})[id] || null);

// Gramer hedef seviyeyle açılır
for (const [ad, st, lv] of [['boş kayıt', {}, 'A1'], ['Cümleler C1, hedef A1', { plan: { lvl: 'A1' }, level: 'C1' }, 'A1'], ['eski kalıcı gramer seviyesi C1, hedef A1', { plan: { lvl: 'A1' }, gk: 'C1' }, 'A1'], ['hedef B2', { plan: { lvl: 'B2' }, gk: 'A1' }, 'B2'], ['plan yok, seviye A2', { level: 'A2' }, 'A2'], ['plan yok, seviye Tümü', { level: 'all' }, 'A1']])
  ok(mk({ settings: st }).gkLvl() === lv, ad + ' → ' + lv);
{ const S = { settings: { plan: { lvl: 'A1', min: 15 }, gk: 'C1' } }, once = JSON.stringify(S), m = mk(S);
  m.sec('B1'); ok(m.gkLvl() === 'B1', 'elle seçilen seviye oturumda geçerli');
  m.hedefDegisti(); ok(m.gkLvl() === 'A1' && m.diger().every(x => !x), 'hedef değişince seçimler sıfırlanır');
  ok(JSON.stringify(S) === once, 'kullanıcı kaydı değişmez'); }
ok(!/settings\.gk\b(?!')/.test(idx.replace(/\/\*[\s\S]*?\*\//g, '')), 'settings.gk artık okunmuyor ve yazılmıyor');

// Kalınan ders ve sıradaki konu
{ const gkd = { 'A1-01': { r: { 'A1-01-Q01': 1 }, done: true, at: 9 }, 'A1-04': { r: { 'A1-04-Q01': 1, 'A1-04-Z01': 0 }, at: 5 }, 'B1-02': { r: { 'B1-02-Q01': 0 }, at: 7 }, 'A1-05': { r: {} }, 'A1-06': { r: { 'A1-06-Z01': 1 }, at: 8 } };
  const m = mk({ settings: { plan: { lvl: 'A1' } }, gkd });
  ok(m.gkYarim().id === 'B1-02', 'en son çalışılan bitmemiş ders; biten, boş ve yalnız ek alıştırması çözülen dersler sayılmaz');
  ok(m.gkCevap('A1-04') === 1, 'ZUM ek alıştırmaları ders ilerlemesine sayılmaz');
  ok(m.gkSiradaki('A1').id === 'A1-02', 'sıradaki konu');
  ok(mk({ settings: {} }).gkYarim() === null, 'yeni kullanıcıda kalınan ders yok'); }
ok(/gkYarim\(\) \|\| gkSiradaki\(P\.lvl\)/.test(rd('gunplan.js')) && rd('gunplan.js').includes('gkTekrarIds().length'), 'günlük planda gramer ve gramer tekrarları');

// Sayaçlar gerçek veriden
ok(GK.topics.length === 144 && new Set(GK.topics.map(t => t.id)).size === 144, '144 konu, kimlikler tekil');
const st = cut(idx, 'function viewIlerleme()', '/* stats */');
ok(st.includes('${GK.topics.filter(gkDone).length} / ${GK.topics.length}') && !/LESSONS\.length\} gramer dersi/.test(st), 'ilerleme ekranı bütün müfredatı sayar');
ok(cut(idx, 'function sectionProgressHtml()', '\n}\n').includes("'Gramer'"), 'Bölümler listesinde gramer');
ok(idx.includes('${POL.length} aşama') && !idx.includes('10 aşama, 200'), 'Poliglot sayısı veriden');

// Ders içi hızlı geçiş: her düğmenin hedefi var
const J = new Function(cut(idx, 'const GK_JUMP =', '\n') + 'return GK_JUMP;')();
ok(J.length === 4, 'dört bölüm');
for (const [k, l] of J) ok(idx.split(`id="gks-${k}"`).length === (k === 'ornek' || k === 'alis' ? 3 : 2), l + ' bölümü işaretli (hızlı ve ayrıntılı görünüm ayrı çizilir)');
ok(idx.includes("a === 'gkjump'"), 'hızlı geçiş eylemi');
console.log(n + ' kontrol · Bütün testler geçti');
