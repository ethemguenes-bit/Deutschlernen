// Ana menü yapısı: Ana sayfa · Öğren · Pratik · Sınav hazırlığı · Araçlar. Her menü öğesinin bir ekranı olmalı;
// eski bölümler (Ön ekli fiiller, Poliglot yolu, Kalıp blokları, eski "Gramer ve fiiller") kaybolmamalı.
// Çalıştırma: node tests/menu.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const idx = rd('index.html'), reh = rd('rehber.html');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const tab = 'x', learnSub = 'grammar';
const src = idx.slice(idx.indexOf('const SIDE_SEC = ['), idx.indexOf('];', idx.indexOf('const SIDE_SEC = [')) + 2);
const SIDE = new Function('tab', 'learnSub', src + 'return SIDE_SEC;')(tab, learnSub);
const groups = SIDE.filter(x => x.length === 1).map(x => x[0]);
ok(JSON.stringify(groups) === JSON.stringify(['Öğren', 'Pratik', 'Sınav hazırlığı', 'Araçlar']), 'menü grupları: ' + groups.join(', '));
const want = {
  'Öğren': ['Öğrenme yolu', 'Gramer', 'Kelimeler', 'Fiiller', 'Hikâyeler'],
  'Pratik': ['Konuşma pratiği', 'Cümleler ve kalıplar', 'Soru bankası', 'Akıllı tekrar'],
  'Sınav hazırlığı': ['DTZ A2–B1', 'Goethe', 'telc'],
  'Araçlar': ['Cep kılavuzu', 'İlerlemem', 'Ayarlar'],
};
let g = null; const got = {};
for (const x of SIDE) { if (x.length === 1) { g = x[0]; got[g] = []; } else if (g) got[g].push(x[2]); }
for (const k in want) ok(JSON.stringify(got[k]) === JSON.stringify(want[k]), `${k}: ${(got[k] || []).join(', ')}`);
ok(SIDE[0][2] === 'Ana sayfa', 'ilk öğe Ana sayfa');
// Her öğenin hedefi var
for (const x of SIDE.filter(y => y.length > 1 && y[3])) {
  if (x[3] === 'act') ok(idx.includes(`a === '${x[0]}'`), `${x[2]}: "${x[0]}" eylemi işleniyor`);
  else ok(idx.includes(`tab === '${x[0]}'`), `${x[2]}: "${x[0]}" ekranı render içinde`);
}
// Eski bölümler yerinde
for (const [t, w] of [['onek', 'Ön ekli fiiller'], ['pol', 'Poliglot yolu'], ['blok', 'Kalıp blokları'], ['tanit', 'Kendimi tanıtıyorum'], ['sinavb2', 'B2'], ['sinavc1', 'C1']])
  ok(idx.includes(`go:${t}'`) || idx.includes(`data-go="${t}"`), `${w} yeni menüden açılıyor`);
ok(idx.includes("else if (tab === 'gramer') { tab = 'read'; learnSub = 'grammar';"), 'eski "Gramer ve fiiller" adresi Gramer\'e yönleniyor');
ok(idx.includes('rehber.html#/s/wortschatz'), 'B1 Wortschatz bağlantısı Kelimeler\'de');
ok(idx.includes('Wegweiser gramer anlatımları'), 'Wegweiser gramer anlatımları Gramer\'de');
// Fiiller alt kategorileri
const fiil = idx.slice(idx.indexOf('function viewFiil()'), idx.indexOf('function viewKonus()'));
for (const h of ['Önemli fiiller', 'Düzenli fiiller', 'Düzensiz fiiller', 'Ayrılabilen fiiller', 'Ayrılmayan fiiller', 'Dönüşlü fiiller', 'Edatlı fiiller', 'Modal fiiller', 'Fiil çekim rehberi'])
  ok(fiil.includes(`H('${h}')`), 'Fiiller → ' + h);
for (const id of ['regel', 'reflex', 'trenn', 'untrenn']) {
  ok(reh.includes(`{ id: '${id}', lvl: 'a'`) && reh.includes(`  ${id}(s) {`), `rehber: ${id} bölümü`);
  ok(fiil.includes(`'${id}')`), `Fiiller → rehber ${id}`);
}
// Geri dönüş: yeni sayfalar Wegweiser'den dönüşte hatırlanıyor
for (const t of ['yol', 'fiil', 'konus', 'tekrarm', 'goetheh', 'telc']) ok(new RegExp(`RET_TABS = \\[[^\\]]*'${t}'`).test(idx), `RET_TABS: ${t}`);
console.log(n + ' kontrol · Bütün testler geçti');
