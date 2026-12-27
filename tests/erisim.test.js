// Erişilebilirlik, eski tarayıcı ve gizlilik kuralları (kaynak düzeyinde). Çalıştırma: node tests/erisim.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const html = rd('index.html'), reh = rd('rehber.html'), sw = rd('sw.js');
const kok = fs.readdirSync(ROOT).filter(f => f.endsWith('.js')), rj = fs.readdirSync(path.join(ROOT, 'rehber')).filter(f => f.endsWith('.js')).map(f => 'rehber/' + f);
// 1) Eski Safari'de (16.4 öncesi) lookbehind içeren dosya hiç çalışmaz
for (const f of ['index.html', 'rehber.html', ...kok, ...rj]) ok(!/\(\?<[=!]/.test(rd(f)), f + ': lookbehind yok');
// 2) Yazı tipleri uygulamanın içinde; açılışta dış sunucuya istek yok
for (const [ad, h] of [['index', html], ['rehber', reh]]) {
  ok(!/fonts\.(googleapis|gstatic)\.com/.test(h), ad + ': Google Fonts isteği yok');
  const F = [...h.matchAll(/url\(["']?(?:\.\/)?(fonts\/[^"')]+)/g)].map(m => m[1]); ok(F.length > 0, ad + ': yerel yazı tipi var');
  for (const f of F) { ok(fs.existsSync(path.join(ROOT, f)), f + ' dosyası var'); ok(sw.includes("'./" + f + "'"), f + ' çevrimdışı kabukta'); }
}
for (const a of ['literata', 'schibsted-grotesk', 'bricolage-grotesque', 'newsreader']) ok(/SIL OPEN FONT LICENSE/i.test(rd(`fonts/OFL-${a}.txt`)), a + ' lisans metni duruyor');
// 3) Kontrast: açık temada durum renkleri kâğıt ve beyaz üstünde en az 4,5
const L = h => { const c = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const K = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const kokR = html.slice(html.indexOf(':root'), html.indexOf('}', html.indexOf(':root'))), R = ad => (kokR.match(new RegExp('--' + ad + ':(#[0-9a-f]{6})')) || [])[1];
for (const r of ['green', 'red', 'amber']) for (const z of ['paper', 'sheet']) { const zz = R(z) || '#ffffff'; ok(R(r) && K(R(r), zz) >= 4.5, `--${r} / --${z} kontrastı ${R(r) ? K(R(r), zz).toFixed(2) : '?'}`); }
// 4) Klavye ve ekran okuyucu
ok(/id="erAtla"/.test(html) && /id="main"/.test(html), 'içeriğe geç bağlantısı');
ok(/render\(\)\s*\{\s*erCiz\(ekranCiz\)/.test(html), 'çizim odağı koruyan sarmalayıcıdan geçer');
ok(/erPencere\(true\)/.test(html) && /erPencere\(false\)/.test(html), 'pencere odağı açılışta alır, kapanışta bırakır');
for (const id of ['setBgL', 'setBgM', 'setNew']) ok(new RegExp(`<select[^>]*id="${id}"[^>]*aria-label=|<select[^>]*aria-label=[^>]*id="${id}"`).test(html), id + ' etiketli');
ok(/'✓|"✓|\\2713/.test(html) && /'✗|"✗|\\2717/.test(html), 'doğru/yanlış yalnız renkle gösterilmez');
ok(/@supports not \(color:\s*color-mix/.test(html), 'color-mix bilmeyen tarayıcı için yedek renkler');
ok(/<html lang="tr"/.test(html) && /<html lang="tr"/.test(reh) && !/user-scalable=no|maximum-scale=1/.test(html + reh), 'sayfa dili belli, yakınlaştırma serbest');
// 5) Bağlamsız soru: "Aynı cümlede …" gibi, ekranda olmayan bir cümleye gönderme yapılmaz
const w = {}; w.window = w; require('vm').runInNewContext(rd('sorubankasi.js'), w);
for (const [id, e] of Object.entries(w.SORU_BANKASI)) if (/aynı cümlede|yukarıdaki cümle|önceki soru/i.test(e.q)) ok(/[„“"]/.test(e.q), id + ' gönderme yaptığı cümleyi içeriyor');
console.log(n + ' kontrol · Bütün testler geçti');
