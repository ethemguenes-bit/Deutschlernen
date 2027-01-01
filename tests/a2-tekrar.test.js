// A2 Tekrarı: konu ve soru bütünlüğü, cevap denetimi, A1 kayıtlarından ayrılık, ekranlar. Çalıştırma: node tests/a2-tekrar.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; }, eq = (a, b, m) => { assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), b, m); n++; };
const html = rd('index.html'), cut = (s, a, b) => { const i = s.indexOf(a); assert.ok(i >= 0, a); return s.slice(i, s.indexOf(b, i) + b.length); };
const say = { act: 0, save: 0, toast: 0 };
const c = { S: { baska: { x: 1 } }, tab: 'a2t', document: { addEventListener() {} }, console, toast() { say.toast++; }, render() {}, save() { say.save++; }, goalAdd() { say.act++; }, ksCevap() {}, $: () => ({ scrollTop: 0 }), canSpeak: () => true,
  exHead: (a, b, t, s) => `<h2>${t}</h2><p>${s}</p>`, CHEV: '', ICON: { close: 'x', play: '>' }, hataBtn: () => '' };
c.window = c; vm.createContext(c); const sj = rd('sorular.js');
vm.runInContext([rd('gramerkatalog.js'), 'const GK_BY = Object.fromEntries(GRAMER_KATALOG.topics.map(t => [t.id, t]));', cut(html, 'const esc =', '\n'), cut(html, 'function shuffle(a)', '\n'),
  cut(sj, 'const soruNorm =', '\n'), cut(sj, 'const SORU_ESKI_YAZIM', '\n'), cut(sj, 'function soruYazKontrol', '\n}'), cut(sj, 'function soruCumleKontrol', '\n}'), rd('a1tekrarveri.js'), rd('a2tekrarveri.js'), rd('b1tekrarveri.js'), rd('a1tekrar.js'),
  'Object.assign(this, { A1T, A2T, A2T_BOLUM, GK_BY, a1tSoru, a1tSecenek, a1tKontrol, a1tDolu, a1tSes, a1tBas, a1tMetin, a1tKayit, a1tSay, a1tTop, a1tListe, a1tBasla, a1tCevap, a1tKendi, a1tHandle, viewA1t, viewA1tK, viewA1tS, soruNorm, T: () => a1tT });'].join('\n;\n'), c);
const { A1T, A2T, a1tSoru: Q, a1tKontrol: K } = c;
ok(A2T.length === 40 && A2T.every((t, i) => t.n === 201 + i), 'konular 201’den sıralı');
ok(A2T.every((t, i) => c.A2T_BOLUM[t.s] && (!i || t.s >= A2T[i - 1].s)) && c.A2T_BOLUM.every((b, i) => !i || A2T.some(t => t.s === i)), 'bölümler sıralı, boş bölüm yok');
const ALL = [], norm = x => c.soruNorm(x).toLowerCase(), gor = new Set(), a1 = new Set(A1T.flatMap(t => t.b.flatMap(b => b.q.map(x => norm(x.split('~')[0])))));
for (const t of A2T) {
  ok(t.de && t.tr && t.k.length > 40 && t.b.length === 2 && t.b.every(b => b.y && b.q.length === 10), t.n + ': tam'); ok((t.gk.length || t.s >= 6) && t.gk.every(id => c.GK_BY[id]), t.n + ': gramer dersi var');
  ok(JSON.stringify(t) === JSON.stringify(t).normalize('NFC') && !/�/.test(JSON.stringify(t)), t.n + ': UTF-8 / NFC');
  for (let i = 0; i < 20; i++) ALL.push(Q(t.n, i));
}
for (const q of ALL) {
  const id = `${q.n}-${q.i + 1}`; ok('mscyak'.includes(q.tur), id + ' tür');
  ok(q.q && q.a.length && q.a.every(a => a && a === a.trim()) && new Set(q.a).size === q.a.length && !/undefined|~|\|/.test(q.q + q.a.join('')), id + ' temiz');
  ok((q.q.match(/___/g) || []).length === (q.tur === 'k' ? 2 : q.q.includes('___') ? 1 : 0) && !c.a1tDolu(q).includes('___'), id + ' boşluk');
  const k = norm(q.q); ok(!gor.has(k) , id + ': set içinde tekrar yok'); gor.add(k); ok(!a1.has(k) || !q.q.includes(' '), id + ': A1 Tekrarı’nda aynı cümle yok');
  if ('msc'.includes(q.tur)) for (let r = 0; r < 4; r++) { const o = c.a1tSecenek(q).map(x => x.toLowerCase()); ok(o.length >= 2 && o.length <= 5 && new Set(o).size === o.length && o.filter(x => x === q.a[0].toLowerCase()).length === 1, id + ' seçenekler: ' + o); }
  else { for (const a of q.a) ok(K(q, a).ok, `${id}: kayıtlı cevap kabul ediliyor: ${a}`); ok(!K(q, 'xyz').ok && !K(q, q.q).ok, id + ': yanlış cevap reddediliyor'); }
}
const y = (n, i, v, b) => ok(K(Q(n, i - 1), v).ok === b, `${n}-${i} „${v}” → ${b}`);
y(201, 15, 'Haben', true); y(202, 1, 'gearbeitet', true); y(202, 1, 'gearbeiten', false); y(203, 7, 'aufgeraeumt', true); y(204, 1, 'ich habe heute gekocht', true); y(204, 1, 'Ich habe gekocht heute.', false); y(204, 16, 'Hat jemand dir geholfen?', true);
y(207, 7, 'Ihnen', true); y(207, 7, 'ihnen', false); y(207, 8, 'Ihnen', false); y(208, 12, 'Ich gebe ihn dem Mann', true); y(208, 12, 'Ich gebe dem Mann ihn.', false); y(209, 11, 'in das', true); y(209, 11, 'im', false); y(210, 20, 'setze', true);
y(211, 11, 'lange', true); y(211, 11, 'langer', false); y(212, 12, 'heissen', true); y(213, 8, 'gesunder', true); y(213, 3, 'guter', false); y(214, 2, 'am besten', true); y(214, 2, 'beste', false); y(214, 20, 'jüngste', false);
y(216, 1, 'ich nehme einen schirm mit, weil es regnet', false); y(216, 1, 'Ich nehme einen Schirm mit weil es regnet', true); y(216, 1, 'Ich nehme einen Schirm mit, weil regnet es.', false); y(216, 15, 'weil sie keine Zeit hat', true); y(217, 1, 'Ich hoffe, das du schnell gesund wirst.', false);
y(218, 1, 'Wenn ich müde bin, ich trinke einen Kaffee.', false); y(219, 5, 'Ich weiß nicht, ob Ben kommt zur Party.', false); y(220, 11, 'Ich habe Hunger. Deshalb koche ich Nudeln.', true); y(220, 11, 'Ich habe Hunger, deshalb ich koche Nudeln.', false);
y(223, 11, 'zu dem', true); y(223, 12, 'zum', false); y(225, 3, 'auszumachen', true); y(225, 3, 'zu ausmachen', false);
y(226, 11, 'Könnten Sie mir ein Taxi rufen?', true); y(226, 11, 'Könnten Sie mir rufen ein Taxi?', false); y(227, 13, 'dieser', false); y(222, 11, 'Ohne', true);
y(237, 11, 'Als ich ein Kind war, ich hatte lange Haare.', false); y(238, 11, 'Ich bleibe im Bett, weil ich bin krank.', false); y(238, 14, 'Wir haben gestern Pizza gegessen', true); y(239, 1, 'um 20.30 Uhr', true); y(239, 1, 'um 20.00 Uhr', false); y(239, 11, 'falsch', true); y(239, 11, 'richtig', false); y(240, 19, 'Wir hoffen, dass wir euch bald besuchen.', true);
// Kayıt: A1 ile karışmaz
c.a1tBasla('dev:3'); c.a1tCevap('bin'); ok(c.tab === 'a1ts' && c.a1tTop().ok === 1 && c.a1tTop('a2').ok === 0, 'A1 cevabı A2 sayılmaz');
c.a1tBasla('dev:201'); ok(c.tab === 'a2ts' && c.T().ids.length === 20, 'A2 testi'); c.a1tCevap(0); ok(c.a1tTop().ok === 1 && c.a1tTop('a2').bos === A2T.length * 20 - 1 && c.a1tKayit(3)[0] === '1', 'A2 cevabı A1 sayılmaz');
c.a1tHandle({ dataset: {} }, 'hback'); ok(c.tab === 'a2tk', 'geri: A2 konusuna döner'); c.S.a1t[202] = '2'.repeat(20); c.S.a1t[4] = '2'.repeat(20);
for (let r = 0; r < 10; r++) { for (const w of ['kar2', 'yan2']) ok(c.a1tListe(w).every(x => x[0] > 200 && x[0] < 300), w + ' yalnız A2'); for (const w of ['kar', 'yan']) ok(c.a1tListe(w).every(x => x[0] < 200), w + ' yalnız A1'); }
c.a1tBasla('kar2'); while (c.T().i < 20) { c.T().opts ? c.a1tCevap(0) : c.a1tCevap('x'); c.a1tHandle({ dataset: { a1tnext: '1' } }); } { const h = c.viewA1tS(); ok(h.includes('data-a1tgo="kar2"') && h.includes('data-tab="a2t"') && h.includes('data-a1tgo="yan2"'), 'sonuç ekranı A2’de kalır'); }
{ const h = c.viewA1t('a2'); ok(h.includes('A2 Tekrarı') && h.includes('data-a1tk="201"') && !h.includes('>201<') && !h.includes('data-a1tk="1"') && /öğretmen incelemesi yapılmadı/.test(h), 'A2 listesi'); ok(!c.viewA1t().includes('data-a1tk="201"'), 'A1 listesinde A2 yok'); }
for (const t of A2T) {
  c.a1tHandle({ dataset: { a1tk: String(t.n) } }); const h = c.viewA1tK(); ok(c.tab === 'a2tk' && h.includes('A2 Tekrarı') && h.includes(`${t.n - 200} / ${A2T.length}`) && (h.match(/<li/g) || []).length === 40, t.n + ' konu sayfası');
  c.a1tBasla('hep:' + t.n); while (c.T().i < 20) { const h1 = c.viewA1tS(); c.T().opts ? c.a1tCevap(0) : c.a1tCevap(Q(...c.T().ids[c.T().i]).a[0]); ok(!/undefined|NaN/.test(h1 + c.viewA1tS()), t.n + ' ekranı temiz'); c.a1tHandle({ dataset: { a1tnext: '1' } }); }
}
c.a1tHandle({ dataset: { a1tk: '51' } }); ok(!c.viewA1tK().includes('data-a1tk="201"'), 'A1 son konudan A2’ye geçiş yok'); c.a1tHandle({ dataset: { a1tk: '201' } }); ok(!c.viewA1tK().includes('data-a1tk="51"'), 'A2 ilk konudan A1’e geçiş yok');
ok(/a2tekrarveri\.js/.test(rd('sw.js')) && html.includes("viewA1t('a2')") && html.includes('data-tab="a2t"'), 'uygulamaya bağlı');
console.log(`${n} kontrol · ${ALL.length} soru · Bütün testler geçti`);
