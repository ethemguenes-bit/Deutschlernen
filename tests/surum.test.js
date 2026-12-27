// Sürüm tutarlılığı: sw.js VERSION, APP_VER, rehber "Sürüm" ve kök .js dosyalarının ?v= numarası aynı olmalı;
// sayfanın yüklediği her kök .js dosyası service worker önbellek listesinde (SHELL) bulunmalı.
// Çalıştırma: node tests/surum.test.js · Yükseltme: node tools/surum_yukselt.js <sayı>
const fs = require('fs'), path = require('path'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const sw = rd('sw.js'), idx = rd('index.html'), reh = rd('rehber.html');
const v = (sw.match(/const VERSION = 'satzheft-v(\d+)'/) || [])[1]; assert.ok(v, 'sw.js VERSION bulunamadı');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
ok(idx.includes(`const APP_VER = 'v${v}';`), 'APP_VER = v' + v);
ok(reh.includes(`Sürüm: v${v}`), 'rehber.html Sürüm: v' + v);
const shell = new Function(sw.slice(sw.indexOf('const SHELL'), sw.indexOf('];', sw.indexOf('const SHELL')) + 2) + 'return SHELL;')();
for (const [f, html] of [['index.html', idx], ['rehber.html', reh]]) {
  for (const m of html.matchAll(/<script src="([^"]+)"/g)) {
    const src = m[1]; if (src.includes('/') || /^https?:/.test(src)) continue; // rehber/ dosyaları ağ öncelikli
    ok(src.endsWith('.js?v=' + v), `${f}: ${src} → ?v=${v} olmalı (node tools/surum_yukselt.js ${v})`);
    ok(shell.includes('./' + src.split('?')[0]), `${f}: ${src} sw.js SHELL listesinde olmalı`);
  }
}
ok(idx.includes("s.src = 'gramerdersler_' + lv.toLowerCase() + '.js?v=' + APP_VER.slice(1);"), 'gramerdersler_<seviye>.js sürüm numarasıyla yükleniyor');
ok(!shell.includes('gramerdersler'), 'seviye ders dosyaları SHELL listesinde değil (yalnız açılınca iner)');
ok(!fs.existsSync(path.join(__dirname, '..', 'gramerdersler.js')), 'eski tek ders dosyası kaldırıldı');
ok(sw.includes('carryLessons(c)'), 'SW kurulumda eski önbellekteki seviyeleri yeni sürüme taşıyor');
ok(sw.includes('new Request(stampJs(u)'), 'SW önbelleğe aynı ?v= adresiyle alıyor');
{ const h = require('fs').readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8'), sw = require('fs').readFileSync(require('path').join(__dirname, '..', 'sw.js'), 'utf8'); ok(/gkLoaded\[lv\] = true; gkSakla\(\)/.test(h) && h.includes("caches.open('satzheft-' + APP_VER)") && /VERSION = 'satzheft-v\d+'/.test(sw), 'açılan ders dosyası çevrimdışı önbelleğe ekleniyor'); }
console.log(n + ' kontrol · Bütün testler geçti');
