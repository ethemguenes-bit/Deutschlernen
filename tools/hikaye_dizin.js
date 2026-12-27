// hikayepilot.js + okumaveri.js → hikayedizin.js: hikâye listesinin ve sayaçların açılışta istediği alanlar.
// Metinlerin kendisi bir hikâye ilk açıldığında yüklenir (index.html hkYukle). pilot_build.js ve okuma_build.js sonunda kendiliğinden çalışır.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), w = {}; w.window = w;
for (const f of ['hikayepilot.js', 'okumaveri.js']) vm.runInNewContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), w);
// [kimlik, seviye, başlık, Türkçe başlık, kategori, tür, kelime sayısı, anahtar kelime sayısı, dosya (0 pilot, 1 okuma)]
const D = [w.PILOT_STORIES, w.OKUMA_TEXTS].flatMap((L, i) => L.map(p => [p.id, p.lv, p.t, p.tt, p.cat || '', p.ty || '', p.s.reduce((n, x) => n + x[0].split(/\s+/).length, 0), p.v.length, i]));
fs.writeFileSync(path.join(ROOT, 'hikayedizin.js'), '// OTOMATİK ÜRETİLDİ: node tools/hikaye_dizin.js — elle düzenleme\nwindow.HIKAYE_DIZIN = ' + JSON.stringify(D) + ';\n');
