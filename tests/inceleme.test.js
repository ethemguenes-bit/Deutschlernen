// Öğretmen inceleme listesi: inceleme/index.html örneklemi geçerli mi? Çalıştırma: node tests/inceleme.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const h = rd('inceleme/index.html'), V = JSON.parse(h.slice(h.indexOf('const VERI = ') + 13, h.indexOf(';\nconst KEY')));
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['sorubankasi.js', 'gramer' + 'dersler_a1.js', 'gramerdersler_a2.js', 'gramerdersler_b1.js', 'gramerdersler_b2.js', 'gramerdersler_c1.js']) vm.runInContext(rd(f), ctx);
const B = ctx.window.SORU_BANKASI, D = ctx.window.GRAMER_DERSLER;
const ders = V.items.filter(i => i.k === 'ders'), soru = V.items.filter(i => i.k === 'soru');
ok(ders.length === 15 && soru.length === 100, 'örneklem: 15 ders, 100 soru');
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) { ok(ders.filter(i => i.lv === lv).length === 3, lv + ': 3 ders'); ok(soru.filter(i => i.lv === lv).length === 20, lv + ': 20 soru'); }
for (const f of ['hikayepilot.js', 'okumaveri.js', 'meslekveri.js', 'hafizaveri.js']) vm.runInContext(rd(f), ctx);
const W = ctx.window, T = [...W.PILOT_STORIES, ...W.OKUMA_TEXTS], tur = k => V.items.filter(i => i.k === k);
ok(tur('metin').length === 8 && tur('dialog').length === 4 && tur('kalip').length === 4 && tur('hafiza').length === 10, 'örneklem: 8 metin, 4 diyalog, 4 kalıp grubu, 10 hafıza kartı');
for (const i of tur('metin')) { const t = T.find(x => x.id === i.id.replace(/^H-/, '')); ok(t && i.s.length === t.s.length && i.s.every((s, j) => s[0] === t.s[j][0] && s[1] === t.s[j][1]), i.id + ' metni uygulamadakiyle aynı'); ok(/uyarlama|yapay zekâ/.test(i.koken) && i.so.every(q => q.q && q.c), i.id + ' kökeni ve cevapları yazıyor'); }
for (const i of [...tur('dialog'), ...tur('kalip')]) ok(i.s.length >= 5 && i.s.every(s => W.MESLEK_RAW.includes(s[0]) && W.MESLEK_RAW.includes(s[1])), i.id + ' mesleki içerikle aynı');
for (const i of tur('hafiza')) ok(W.HAFIZA_RAW.includes(i.de + '|') && W.HAFIZA_RAW.includes(i.hik), i.id + ' kartla aynı');
ok(new Set(V.items.map(i => i.id)).size === V.items.length, 'kimlikler tekil');
for (const i of ders) { ok(D[i.id] && D[i.id].level === i.lv && i.rules.length && i.ex.length && i.pr.length, i.id + ' ders içeriği'); for (const q of i.pr) ok(q.c.length, i.id + ' alıştırma cevabı var'); }
for (const i of soru) { ok(B[i.id] && B[i.id].lv === i.lv && B[i.id].q === i.q && i.a.length, i.id + ' bankadaki soruyla aynı'); if (i.o.length) ok(i.a.every(a => i.o.includes(a)), i.id + ' doğru şık seçeneklerde'); }
ok(new Set(soru.map(i => i.tip)).size >= 5, 'en az 5 soru tipi');
ok(/<meta name="robots" content="noindex">/.test(h) && /Hiçbir öğretmen ya da dil uzmanı tarafından incelenmedi/.test(h), 'arama motoruna kapalı; inceleme yapılmadığı açıkça yazıyor');
ok(!/\{\{[A-Z]+\}\}|\/\*VERI\*\/null/.test(h), 'şablon yer tutucuları dolduruldu');
console.log(n + ' kontrol · Bütün testler geçti');
