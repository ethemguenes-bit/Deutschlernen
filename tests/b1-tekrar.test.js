// B1 Tekrarı: konu ve soru bütünlüğü, cevap denetimi, A1 ve A2 kayıtlarından ayrılık, ekranlar. Çalıştırma: node tests/b1-tekrar.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; }, eq = (a, b, m) => { assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), b, m); n++; };
const html = rd('index.html'), cut = (s, a, b) => { const i = s.indexOf(a); assert.ok(i >= 0, a); return s.slice(i, s.indexOf(b, i) + b.length); };
const say = { act: 0, save: 0, toast: 0 };
const c = { S: { baska: { x: 1 } }, tab: 'b1t', document: { addEventListener() {} }, console, toast() { say.toast++; }, render() {}, save() { say.save++; }, goalAdd() { say.act++; }, ksCevap() {}, $: () => ({ scrollTop: 0 }), canSpeak: () => true,
  exHead: (a, b, t, s) => `<h2>${t}</h2><p>${s}</p>`, CHEV: '', ICON: { close: 'x', play: '>' }, hataBtn: () => '' };
c.window = c; vm.createContext(c); const sj = rd('sorular.js');
vm.runInContext([rd('gramerkatalog.js'), 'const GK_BY = Object.fromEntries(GRAMER_KATALOG.topics.map(t => [t.id, t]));', cut(html, 'const esc =', '\n'), cut(html, 'function shuffle(a)', '\n'),
  cut(sj, 'const soruNorm =', '\n'), cut(sj, 'const SORU_ESKI_YAZIM', '\n'), cut(sj, 'function soruYazKontrol', '\n}'), cut(sj, 'function soruCumleKontrol', '\n}'), rd('a1tekrarveri.js'), rd('a2tekrarveri.js'), rd('b1tekrarveri.js'), rd('a1tekrar.js'),
  'Object.assign(this, { A1T, A2T, B1T, B1T_BOLUM, GK_BY, a1tSoru, a1tSecenek, a1tKontrol, a1tDolu, a1tSes, a1tBas, a1tMetin, a1tKayit, a1tSay, a1tTop, a1tListe, a1tBasla, a1tCevap, a1tKendi, a1tHandle, viewA1t, viewA1tK, viewA1tS, soruNorm, T: () => a1tT });'].join('\n;\n'), c);
const { A1T, A2T, B1T, a1tSoru: Q, a1tKontrol: K } = c;
ok(B1T.length === 40 && B1T.every((t, i) => t.n === 301 + i), 'konular 301’den sıralı');
ok(B1T.every((t, i) => c.B1T_BOLUM[t.s] && (!i || t.s >= B1T[i - 1].s)) && c.B1T_BOLUM.every((b, i) => !i || B1T.some(t => t.s === i)), 'bölümler sıralı, boş bölüm yok');
const ALL = [], norm = x => c.soruNorm(x).toLowerCase(), gor = new Set(), a1 = new Set([...A1T, ...A2T].flatMap(t => t.b.flatMap(b => b.q.map(x => norm(x.split('~')[0])))));
for (const t of B1T) {
  ok(t.de && t.tr && t.k.length > 40 && t.b.length === 2 && t.b.every(b => b.y && b.q.length === 10), t.n + ': tam'); ok((t.gk.length || t.s >= 6 || t.n === 324) && t.gk.every(id => c.GK_BY[id]), t.n + ': gramer dersi var');
  ok(JSON.stringify(t) === JSON.stringify(t).normalize('NFC') && !/�/.test(JSON.stringify(t)), t.n + ': UTF-8 / NFC');
  for (let i = 0; i < 20; i++) ALL.push(Q(t.n, i));
}
for (const q of ALL) {
  const id = `${q.n}-${q.i + 1}`; ok('mscyak'.includes(q.tur), id + ' tür');
  ok(q.q && q.a.length && q.a.every(a => a && a === a.trim()) && new Set(q.a).size === q.a.length && !/undefined|~|\|/.test(q.q + q.a.join('')), id + ' temiz');
  ok((q.q.match(/___/g) || []).length === (q.tur === 'k' ? 2 : q.q.includes('___') ? 1 : 0) && !c.a1tDolu(q).includes('___'), id + ' boşluk');
  const k = norm(q.q); ok(!gor.has(k) , id + ': set içinde tekrar yok'); gor.add(k); ok(!a1.has(k) || !q.q.includes(' '), id + ': A1/A2 Tekrarı’nda aynı cümle yok');
  if ('msc'.includes(q.tur)) for (let r = 0; r < 4; r++) { const o = c.a1tSecenek(q).map(x => x.toLowerCase()); ok(o.length >= 2 && o.length <= 5 && new Set(o).size === o.length && o.filter(x => x === q.a[0].toLowerCase()).length === 1, id + ' seçenekler: ' + o); }
  else { for (const a of q.a) ok(K(q, a).ok, `${id}: kayıtlı cevap kabul ediliyor: ${a}`); ok(!K(q, 'xyz').ok && !K(q, q.q).ok, id + ': yanlış cevap reddediliyor'); }
}
const y = (n, i, v, b) => ok(K(Q(n, i - 1), v).ok === b, `${n}-${i} „${v}” → ${b}`);
y(301, 1, 'ging', true); y(301, 1, 'gehte', false); y(301, 6, 'wisste', false); y(302, 11, 'Nachdem ich den Brief gelesen hatte rief ich sie an', true); y(302, 11, 'Nachdem ich den Brief gelesen hatte, ich rief sie an.', false);
y(305, 12, 'Ich lerne jeden Abend, denn ich die Prüfung bestehen möchte.', false); y(306, 11, 'Obwohl es kalt ist, er trägt keine Jacke.', false); y(307, 12, 'Das ist die Ärztin, die ich kenne gut.', false); y(308, 12, 'Kennst du die Frau, der der Hund gehört?', true);
y(309, 11, 'Ich fahre zum Flughafen, um meine Tante zu abholen.', false); y(309, 12, 'Er lernt Deutsch, um in Österreich arbeiten zu können.', true); y(310, 13, 'Er hat das Haus verlassen, ohne zu abschließen.', false);
y(311, 11, 'hatte', false); y(312, 11, 'Wenn ich Geld hätte, ich würde das Fahrrad kaufen.', false); y(312, 12, 'Wenn es nicht regnete, würden wir spazieren gehen.', true); y(313, 11, 'Der Aufzug wird reparieren.', false); y(314, 14, 'Der Täter ist gefunden geworden.', false);
y(315, 13, 'des Hunds', true); y(315, 12, 'des Wand', false); y(317, 13, 'Herr', false); y(319, 11, 'Worauf', true); y(319, 11, 'worauf', true); y(319, 12, 'wovon', false); y(320, 12, 'Er wird dich zurückrufen', true); y(320, 12, 'Er wird dich rufen zurück', false);
y(321, 15, 'Der Mantel ist zwar schön, aber zu eng', true); y(321, 12, 'Ich habe weder keinen Bruder noch keine Schwester.', false); y(322, 11, 'Je mehr ich lese, desto mehr ich lerne.', false); y(323, 13, 'Er kommt immer zu spät, das mich ärgert.', false); y(324, 11, 'Ich lasse das Fahrrad zu reparieren.', false); y(324, 8, 'Lass', true);
y(325, 14, 'Er schenkt seiner Frau Blumen zum Geburtstag.', true); y(325, 15, 'Vielleicht ich komme später.', false); y(327, 11, 'mich', false); y(328, 3, 'verspätung', false); y(328, 3, 'Verspaetung', true);
y(338, 15, 'Mein Koffer ist gefunden geworden.', false); y(338, 20, 'Ich bin gestern im Theater gewesen', true); y(339, 1, 'nichts', true); y(339, 11, 'richtig', false); y(340, 19, 'Ich lasse mir von einem Friseur die Haare schneiden.', true); y(340, 11, 'Das Büro wird geputzt.', false);
// Kayıt: A1 ve A2 ile karışmaz
c.a1tBasla('dev:3'); c.a1tCevap('bin'); c.a1tBasla('dev:201'); c.a1tCevap(0); ok(c.a1tTop().ok === 1 && c.a1tTop('a2').bos === 799 && c.a1tTop('b1').bos === B1T.length * 20, 'A1 ve A2 cevabı B1 sayılmaz');
c.a1tBasla('dev:301'); ok(c.tab === 'b1ts' && c.T().ids.length === 20, 'B1 testi'); c.a1tCevap('ging'); ok(c.a1tTop().ok === 1 && c.a1tTop('a2').bos === 799 && c.a1tTop('b1').ok === 1, 'B1 cevabı A1 ve A2 sayılmaz');
c.a1tHandle({ dataset: {} }, 'hback'); ok(c.tab === 'b1tk', 'geri: B1 konusuna döner'); c.S.a1t[302] = '2'.repeat(20); c.S.a1t[202] = '2'.repeat(20); c.S.a1t[4] = '2'.repeat(20);
for (let r = 0; r < 10; r++) { for (const w of ['kar3', 'yan3']) ok(c.a1tListe(w).length && c.a1tListe(w).every(x => x[0] > 300), w + ' yalnız B1'); for (const w of ['kar2', 'yan2']) ok(c.a1tListe(w).every(x => x[0] > 200 && x[0] < 300), w + ' yalnız A2'); for (const w of ['kar', 'yan']) ok(c.a1tListe(w).every(x => x[0] < 200), w + ' yalnız A1'); }
c.a1tBasla('kar3'); while (c.T().i < 20) { c.T().opts ? c.a1tCevap(0) : c.a1tCevap('x'); c.a1tHandle({ dataset: { a1tnext: '1' } }); } { const h = c.viewA1tS(); ok(h.includes('data-a1tgo="kar3"') && h.includes('data-tab="b1t"') && h.includes('data-a1tgo="yan3"'), 'sonuç ekranı B1’de kalır'); }
{ const h = c.viewA1t('b1'); ok(h.includes('B1 Tekrarı') && h.includes('data-a1tk="301"') && !h.includes('>301<') && !h.includes('data-a1tk="1"') && /öğretmen incelemesi yapılmadı/.test(h), 'B1 listesi'); ok(!/data-a1tk="3\d\d"/.test(c.viewA1t() + c.viewA1t('a2')), 'A1 ve A2 listesinde B1 yok'); }
for (const t of B1T) {
  c.a1tHandle({ dataset: { a1tk: String(t.n) } }); const h = c.viewA1tK(); ok(c.tab === 'b1tk' && h.includes('B1 Tekrarı') && h.includes(`${t.n - 300} / ${B1T.length}`) && (h.match(/<li/g) || []).length === 40, t.n + ' konu sayfası');
  c.a1tBasla('hep:' + t.n); while (c.T().i < 20) { const h1 = c.viewA1tS(); c.T().opts ? c.a1tCevap(0) : c.a1tCevap(Q(...c.T().ids[c.T().i]).a[0]); ok(!/undefined|NaN/.test(h1 + c.viewA1tS()), t.n + ' ekranı temiz'); c.a1tHandle({ dataset: { a1tnext: '1' } }); }
}
c.a1tHandle({ dataset: { a1tk: '240' } }); ok(!c.viewA1tK().includes('data-a1tk="30'), 'A2 son konudan B1’e geçiş yok'); c.a1tHandle({ dataset: { a1tk: '301' } }); ok(!c.viewA1tK().includes('data-a1tk="2'), 'B1 ilk konudan A2’ye geçiş yok');
ok(/b1tekrarveri\.js/.test(rd('sw.js')) && html.includes("viewA1t('b1')") && html.includes('data-tab="b1t"'), 'uygulamaya bağlı');
console.log(`${n} kontrol · ${ALL.length} soru · Bütün testler geçti`);
