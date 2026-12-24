// Sürüm yükseltme: node tools/surum_yukselt.js 91
// sw.js VERSION, index.html APP_VER, rehber.html "Sürüm" ve kök dizindeki .js dosyalarının ?v= numarasını birlikte günceller.
// ?v= numarası, yeni sayfanın telefondaki eski önbellekten eski veri dosyasını almasını önler (karışık sürüm).
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), n = String(process.argv[2] || '').replace(/^v/, '');
if (!/^\d+$/.test(n)) { console.error('Kullanım: node tools/surum_yukselt.js <sayı>'); process.exit(1); }
const edit = (f, fn) => { const p = path.join(ROOT, f), s = fs.readFileSync(p, 'utf8'), t = fn(s); if (t === s) console.log('değişmedi:', f); fs.writeFileSync(p, t); };
const stamp = s => s.replace(/(<script src=")([^"/]+\.js)(?:\?v=\d+)?(")/g, `$1$2?v=${n}$3`);
edit('sw.js', s => s.replace(/const VERSION = 'satzheft-v\d+';/, `const VERSION = 'satzheft-v${n}';`));
edit('index.html', s => stamp(s).replace(/const APP_VER = 'v\d+';/, `const APP_VER = 'v${n}';`));
edit('rehber.html', s => stamp(s).replace(/Sürüm: v\d+/, `Sürüm: v${n}`));
console.log('Sürüm v' + n);
