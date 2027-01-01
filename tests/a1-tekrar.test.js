// A1 Tekrarı: 51 konu × 20 soru, cevap denetimi, seçenekler, kayıt ve test akışı. Çalıştırma: node tests/a1-tekrar.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; }, eq = (a, b, m) => { assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), b, m); n++; };
const html = rd('index.html'), cut = (s, a, b) => { const i = s.indexOf(a); assert.ok(i >= 0, a); return s.slice(i, s.indexOf(b, i) + b.length); };
const say = { act: 0, save: 0, toast: 0 };
const c = { S: { baska: { x: 1 } }, tab: 'a1t', document: { addEventListener() {} }, console, toast() { say.toast++; }, render() {}, save() { say.save++; }, goalAdd() { say.act++; }, ksCevap() {}, $: () => ({ scrollTop: 0 }), canSpeak: () => true,
  exHead: (a, b, t, s) => `<h2>${t}</h2><p>${s}</p>`, CHEV: '', ICON: { close: 'x', play: '>' }, hataBtn: () => '' };
c.window = c; vm.createContext(c); const sj = rd('sorular.js');
vm.runInContext([rd('gramerkatalog.js'), 'const GK_BY = Object.fromEntries(GRAMER_KATALOG.topics.map(t => [t.id, t]));', cut(html, 'const esc =', '\n'), cut(html, 'function shuffle(a)', '\n'),
  cut(sj, 'const soruNorm =', '\n'), cut(sj, 'const SORU_ESKI_YAZIM', '\n'), cut(sj, 'function soruYazKontrol', '\n}'), cut(sj, 'function soruCumleKontrol', '\n}'), rd('a1tekrarveri.js'), rd('a2tekrarveri.js'), rd('b1tekrarveri.js'), rd('a1tekrar.js'),
  'Object.assign(this, { A1T, A1T_BOLUM, GK_BY, a1tSoru, a1tSecenek, a1tKontrol, a1tDolu, a1tSes, a1tBas, a1tMetin, a1tKayit, a1tSay, a1tTop, a1tListe, a1tBasla, a1tCevap, a1tKendi, a1tHandle, viewA1t, viewA1tK, viewA1tS, soruNorm, T: () => a1tT });'].join('\n;\n'), c);
const { A1T, a1tSoru: Q, a1tKontrol: K } = c;
// İçerik
ok(A1T.length === 51 && A1T.every((t, i) => t.n === i + 1), '51 konu, sıralı');
ok(A1T_ok(), 'beş bölüm'); function A1T_ok() { return c.A1T_BOLUM.length === 6 && A1T.every(t => c.A1T_BOLUM[t.s]) && A1T.every((t, i) => !i || t.s >= A1T[i - 1].s); }
const ALL = [];
for (const t of A1T) {
  ok(t.de && t.tr && t.k.length > 20 && t.b.length === 2 && t.b.every(b => b.y && b.q.length === 10), t.n + ': tam');
  ok(t.gk.every(id => c.GK_BY[id]), t.n + ': gramer dersi var');
  ok(t.k === t.k.normalize('NFC') && !/�/.test(JSON.stringify(t)), t.n + ': UTF-8 / NFC');
  for (let i = 0; i < 20; i++) ALL.push(Q(t.n, i));
}
ok(ALL.length === 1020, '1020 soru');
const TUR = { m: 0, s: 0, c: 0, y: 0, a: 0, n: 0, p: 0, k: 0 };
for (const q of ALL) {
  const id = `${q.n}-${q.i + 1}`; ok(TUR[q.tur] !== undefined, id + ' tür'); TUR[q.tur]++;
  ok(q.q && q.a.length && q.a.every(a => a && a === a.trim()), id + ' dolu'); ok(new Set(q.a).size === q.a.length, id + ': cevap tekrarı yok');
  ok(!/undefined|~|\|/.test(q.q + q.a.join('')), id + ' temiz'); ok((q.q.match(/___/g) || []).length === (q.tur === 'k' ? 2 : q.q.includes('___') ? 1 : 0), id + ' boşluk sayısı');
  ok(!c.a1tDolu(q).includes('___'), id + ' cevap yerine konuyor');
  if ('msc'.includes(q.tur)) for (let r = 0; r < 4; r++) {
    const o = c.a1tSecenek(q).map(x => x.toLowerCase()); ok(o.length >= 2 && o.length <= 5 && new Set(o).size === o.length, id + ' seçenekler tekil: ' + o);
    ok(o.filter(x => x === q.a[0].toLowerCase()).length === 1, id + ' tek doğru seçenek: ' + o);
  } else { for (const a of q.a) ok(K(q, a).ok, `${id}: kayıtlı cevap kabul ediliyor: ${a}`); ok(!K(q, 'xyz').ok && (q.a.includes(q.q) || !K(q, q.q).ok), id + ': yanlış cevap reddediliyor'); }
}
ok(TUR.m === 130 && TUR.a === 70, 'tür dağılımı ' + JSON.stringify(TUR));
// Cevap denetimi: örnekler
const y = (k, i, v, b, m) => ok(K(Q(k, i - 1), v).ok === b, `${k}-${i} „${v}” → ${b} ${m || ''}`);
y(2, 19, 'Sie', true); y(2, 19, 'sie', false, 'Sie/sie'); y(2, 18, 'Sie', false); y(2, 11, 'Ich', true);
y(8, 1, 'bist du müde', true); y(8, 5, 'Wohnen Sie hier?', false); y(8, 9, 'Arbeiten sie morgen?', false); y(8, 1, 'Du bist müde?', false);
y(12, 2, 'die aepfel', false); y(12, 2, 'die Aepfel', true); y(12, 2, 'die Apfel', false); y(12, 1, 'Bücher', false, 'artikel istenir');
y(14, 14, 'ihr Haus', true); y(14, 14, 'Ihr Haus', false); y(14, 18, 'ihr Schlüssel', false); y(14, 18, 'Ihr Schlüssel', true); ok(/anlamı/.test(K(Q(14, 17), 'ihr Schlüssel').not), 'Ihr/ihr açıklaması');
y(16, 20, '125', true); y(18, 11, '7:30', true); y(18, 11, '07.30 Uhr', true); y(18, 11, '8:30', false); y(17, 17, '12.6.2001', true); y(17, 19, '015712345678', true); y(17, 14, 'marktstraße', true);
y(22, 1, 'stehe auf', true); y(22, 1, 'stehe/auf', true); y(22, 1, 'auf stehe', false); y(22, 1, 'stehe', false);
y(34, 11, '3.6', true); y(34, 11, '3,60 Euro', true); y(34, 12, '1', true); y(34, 11, '36', false); y(34, 11, '3,06', false);
y(38, 8, 'können', true); y(38, 18, 'müsst', false); y(40, 7, 'gehe', true); y(40, 4, 'Lese!', false); y(40, 11, 'Kommen sie!', false); y(40, 11, 'kommen Sie', true);
y(45, 12, 'Es regnet aber wir gehen', true); y(46, 2, 'neu', true); y(46, 2, 'jung / neu', true); y(46, 19, 'heiss', true); y(50, 18, "Mir geht's gut", true); y(50, 8, 'Ich möchte ein Kaffee', false);
// Bilinen düzeltmeler
ok(!A1T[22].b[1].q.some(x => /brauche/.test(x)), '23 B: „Ich brauche ein Kind” gibi anlamsız cümle yok'); ok(/studieren → studiert/.test(A1T[42].k), '43: -ieren kuralı'); ok(/in den Bus/.test(Q(22, 4).q), '22-A5: in den Bus einsteigen'); ok(/von ___ Haus/.test(Q(27, 9).q), '27-10');
ok(c.a1tSecenek(Q(10, 10)).join() === 'Der,Die,Das' && c.a1tDolu(Q(10, 10)) === 'Die Schule ist hier.', 'cümle başında büyük harf');
eq(c.a1tSecenek(Q(29, 7)).sort(), ['den', 'die'], 'parantezdeki seçenekler'); ok(c.a1tMetin(Q(29, 7)) === 'Er dankt ___ Kollegen. (çoğul)', 'çoğul ipucu kalıyor');
for (let r = 0; r < 60; r++) { ok(!c.a1tSecenek(Q(1, 4)).includes('Hoşça kal!'), 'yakın anlamlı şık yok'); ok(!c.a1tSecenek(Q(47, 0)).includes('iş'), 'Beruf: „iş” şıkkı yok'); }
// Akış ve kayıt
ok(c.a1tTop().bos === 1020 && c.viewA1t().includes('Başla: 1.'), 'boş kayıtla açılıyor'); ok(c.viewA1tS().includes('51 konu'), 'test yoksa liste');
c.a1tBasla('dev:3'); ok(c.T().ids.length === 20 && c.tab === 'a1ts', 'konu testi 20 soru'); ok(c.viewA1tS().includes('id="a1tForm"'), 'yazma alanı');
c.a1tCevap('  '); ok(!c.T().done && say.toast === 1, 'boş cevap sayılmıyor'); c.a1tCevap('bin'); ok(c.T().dogru && c.a1tKayit(3) === '1' + '0'.repeat(19) && say.save === 1 && say.act === 1, 'doğru kaydedildi');
c.a1tCevap('bist'); ok(c.T().ok === 1 && c.a1tKayit(3)[0] === '1', 'ikinci gönderim yok sayılır');
c.a1tHandle({ dataset: { a1tnext: '1' } }); c.a1tCevap('ist'); ok(!c.T().dogru && c.a1tKayit(3).startsWith('12') && c.viewA1tS().includes('Doğrusu:'), 'yanlış kaydedildi');
c.a1tHandle({ dataset: { a1tnext: '1' } }); c.a1tCevap(null); ok(c.a1tKayit(3)[2] === '2' && c.T().wrong.length === 2, 'cevabı göster yanlış sayılır');
ok(c.a1tListe('dev:3').length === 17 && c.a1tListe('yan:3').length === 2 && c.a1tListe('yan').length === 2 && c.a1tListe('hep:3').length === 20 && c.a1tListe('kar').length === 20, 'listeler'); ok(new Set(c.a1tListe('kar').map(String)).size === 20, 'karışık testte tekrar yok');
c.a1tBasla('yan:3'); for (const v of ['bist', 'ist']) { c.a1tCevap(v); c.a1tHandle({ dataset: { a1tnext: '1' } }); } ok(c.viewA1tS().includes('Hepsi doğru') && c.a1tSay(3).ok === 3, 'yanlışlar düzeltildi');
c.a1tBasla('hep:50'); c.a1tCevap('Hallo, Ece hier'); ok(!c.T().dogru && c.viewA1tS().includes('Cevabım da doğru'), 'açık soruda öz değerlendirme'); c.a1tKendi(); ok(c.T().dogru && c.T().ok === 1 && !c.T().wrong.length && c.a1tKayit(50)[0] === '1', 'kendi değerlendirmesi işlendi');
c.a1tBasla('hep:3'); c.a1tCevap('x'); c.a1tKendi(); ok(!c.T().dogru, 'kapalı soruda öz değerlendirme yok');
c.a1tBasla('hep:1'); { const o = c.T().opts, j = o.indexOf('Günaydın!'); c.a1tHandle({ dataset: { a1topt: String(j) } }); ok(c.T().dogru && c.viewA1tS().includes('qopt good'), 'seçenekli soru'); }
c.S.a1t[7] = 'bozuk'; ok(c.a1tSay(7).bos === 20, 'bozuk kayıt sıfırdan sayılır'); eq(c.S.baska, { x: 1 }, 'diğer kayıtlara dokunulmuyor');
for (const t of A1T) { c.a1tHandle({ dataset: { a1tk: String(t.n) } }); const h = c.viewA1tK(); ok(h.includes('Cevap anahtarı') && (h.match(/<li/g) || []).length === 40, t.n + ' konu sayfası'); }
for (const t of A1T) { c.a1tBasla('hep:' + t.n); while (c.T().i < 20) { const h1 = c.viewA1tS(); c.T().opts ? c.a1tCevap(0) : c.a1tCevap(Q(...c.T().ids[c.T().i]).a[0]); const h2 = c.viewA1tS(); ok(!/undefined|NaN/.test(h1 + h2), `${t.n}-${c.T().i + 1} ekranı temiz`); c.a1tHandle({ dataset: { a1tnext: '1' } }); } }
// Uygulamaya bağlantı
ok(/<script src="a1tekrarveri\.js\?v=\d+"><\/script>\n<script src="a2tekrarveri\.js\?v=\d+"><\/script>\n<script src="b1tekrarveri\.js\?v=\d+"><\/script>\n<script src="a1tekrar\.js/.test(html) && html.includes('a1tHandle(t, a)') && html.includes('data-tab="a1t"'), 'index.html bağlantıları');
ok(/yüklenen.*Alıştırma Kitapçığı.*öğretmen incelemesi yapılmadı/.test(rd('a1tekrar.js')), 'kaynak ve inceleme durumu yazıyor');
console.log(`${n} kontrol · ${ALL.length} soru · Bütün testler geçti`);
