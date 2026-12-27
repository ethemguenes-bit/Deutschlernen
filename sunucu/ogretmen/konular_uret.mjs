// Gramer konu listesini (kimlik ve Almanca ad) uygulamanın kataloğundan üretir: npm run konular
import fs from 'node:fs';
import vm from 'node:vm';
const kok = new URL('../../', import.meta.url), c = {}; c.window = c;
vm.runInNewContext(fs.readFileSync(new URL('gramerkatalog.js', kok), 'utf8'), c);
const s = c.GRAMER_KATALOG.topics.map(t => `${t.id} ${t.de}`).join('\n');
fs.writeFileSync(new URL('src/konular.js', import.meta.url), `// OTOMATİK ÜRETİLDİ: npm run konular. Elle düzenleme.\nexport const KONULAR = \`${s}\`;\n`);
console.log(s.split('\n').length, 'konu');
