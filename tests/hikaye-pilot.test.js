// Pilot hikâye paketi: üretilen dosya güncel mi, veri bağlantıları tutarlı mı, editoryal düzeltmeler yerinde mi?
// Çalıştırma: node tests/hikaye-pilot.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), FILE = path.join(ROOT, 'hikayepilot.js');
const before = fs.readFileSync(FILE, 'utf8');
cp.execFileSync('node', [path.join(ROOT, 'tools', 'pilot_build.js')]);
assert.strictEqual(fs.readFileSync(FILE, 'utf8'), before, 'hikayepilot.js güncel değil: node tools/pilot_build.js çalıştır');
const ctx = { window: {} }; vm.runInNewContext(before, ctx); const P = ctx.window.PILOT_STORIES;
// Boşluk ve çeviri soruları merkezî soru bankasından okunur (sb kimliği)
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'sorubankasi.js'), 'utf8'), ctx); const B = ctx.window.SORU_BANKASI;
for (const s of P) for (const e of s.x) if (e.ty === 'gap_fill' || e.ty === 'translation') { const b = B[e.sb]; Object.assign(e, { q: b.q, acc: b.a, model: b.a[0], guide: b.not }); }
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
ok(P.length === 25, '25 hikâye');
ok(new Set(P.map(s => s.id)).size === 25, 'benzersiz kimlik');
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) ok(P.filter(s => s.lv === lv).length === 5, lv + ' beş hikâye');
for (const s of P) {
  ok(/^(A1|A2|B1|B2|C1)-0[1-5]$/.test(s.id), s.id + ' kimlik biçimi');
  ok(s.s.every(x => x[0] && x[1] && x[2]), s.id + ' cümle, çeviri ve analiz');
  const sc = s.x.filter(e => e.ty !== 'translation');
  ok(sc.length === 4 && s.x.length === 5, s.id + ' 4 puanlı + 1 çeviri sorusu');
  for (const e of s.x) {
    if (e.ty === 'multiple_choice') ok(e.o.length === 3 && e.o.includes(e.a), e.id + ' doğru seçenek mevcut');
    if (e.ty === 'true_false') ok(typeof e.b === 'boolean', e.id + ' boolean');
    if (e.ty === 'gap_fill') ok(e.q.split('___').length === 2 && e.acc.length, e.id + ' boşluk');
    if (e.ty === 'translation') ok(e.model, e.id + ' örnek çeviri');
    for (const i of e.ev || []) ok(s.s[i], e.id + ' kanıt cümlesi var');
  }
  for (const f of s.f) ok(f.url.startsWith('https://') && f.si.every(i => s.s[i]), s.id + ' kaynak bağlantısı');
  const all = s.s.map(x => x[0] + ' ' + x[1]).join(' ');
  ok(!/fiktiv|frei erfunden|Kurgusal|tamamen kurgusal/.test(all), s.id + ' anlatıda "kurgusal" sözcüğü yok');
}
const S = id => P.find(s => s.id === id), sent = (id, i) => S(id).s[i - 1][0];
// Editoryal düzeltmeler (geri alınmasın)
ok(/wäre das Verfahren unnötig aufwendig\./.test(sent('B2-01', 10)), 'B2-01 Konjunktiv II şimdiki');
ok(/wahrgenommen worden war/.test(sent('C1-01', 2)), 'C1-01 Indikativ');
ok(S('B2-03').x[0].q === 'Was verursacht das Geräusch letztlich?', 'B2-03 soru');
ok(S('A2-02').x[1].a === 'Das Spiel zu Ende spielen.', 'A2-02 seçenek');
for (const id of ['C1-01', 'C1-03', 'C1-05']) ok(S(id).x.find(e => e.ty === 'gap_fill').acc.includes('umso'), id + ' umso kabul');
ok(S('C1-05').v.find(v => v[0] === 'geschweige denn')[2].includes('şöyle dursun'), 'geschweige denn çevirisi');
ok(/an Werktagen/.test(sent('B2-03', 3)) && /Notizbuch/.test(sent('B2-03', 4)), 'B2-03 tutarlılık');
ok(/Elektrikerin/.test(sent('B1-03', 5)), 'B1-03 Klara');
ok(/Supermarkt/.test(sent('A1-03', 7)), 'A1-03 Mehrweg');
ok(S('B1-04').t === 'Die Bibliothek aus Papier', 'B1-04 başlık');
ok(/Als der Zug am Bahnhof ankam/.test(sent('A2-01', 3)), 'A2-01 Präteritum');
console.log(n + ' kontrol · Bütün testler geçti');
