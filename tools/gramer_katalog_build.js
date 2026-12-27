// gramer-katalog/MUFREDAT_TR.md (müfredat tabloları) + eslestirme.json → gramerkatalog.js
// gramer-katalog/dersler/*.json (tam dersler) → gramerdersler_<seviye>.js
// Çalıştırma: node tools/gramer_katalog_build.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), DIR = path.join(ROOT, 'gramer-katalog');
const md = fs.readFileSync(path.join(DIR, 'MUFREDAT_TR.md'), 'utf8');
const map = JSON.parse(fs.readFileSync(path.join(DIR, 'eslestirme.json'), 'utf8'));

// Kategori: başlıktaki Almanca terimden kaba sınıflandırma (insan incelemesiyle düzeltilebilir)
const CAT = [
  ['style', /Stil|Register|Textsorte|Lektorat|Selbstkorrektur|Variation|Umformulierung|Grammatikproduktion|Lesbarkeit|Mehrdeutigkeit|Fehlerdiagnose/],
  ['cohesion', /Konnektor|Konjunktion|Satzverbindung|Kohäsion|Kohärenz|Referenz/],
  ['clause', /(?<!Er)s[aä]tz|Fragen|Rede\b|hypotaktisch|Ellipse/],
  ['pronoun', /pronomen|Pronomen/],
  ['preposition', /Präposition|Pronominaladverb/],
  ['tense', /Präsens|Präteritum|Perfekt|Plusquamperfekt|Futur|Tempus|Temporalsystem/],
  ['modality', /Modal|Konjunktiv|Imperativ|Modus|Evidentialität|Gerundiv/],
  ['case', /Nominativ|Akkusativ|Dativ|Genitiv|N-Deklination/],
  ['adjective', /Adjektiv|Komparativ|Superlativ|Partizip/],
  ['noun', /Genus|Artikel|Plural|Nomen|Nominal|Wortbildung|Zahlen/],
  ['syntax', /stellung|Satzklammer|Wortstellung|Felder|Informationsstruktur|Versetzung|Negation|Fokus|Interpunktion|Adverb|Valenz|Rollen|Implikatur|Partikel/],
  ['verb', /Verb|sein, haben|es gibt|Passiv|Infinitiv|eflexiv|Funktionsverb/]
];
// Kural tablosunun yanlış sınıflandırdığı konular elle düzeltildi
const CAT_FIX = { 'A1-14': 'noun', 'A2-01': 'verb', 'A2-08': 'verb', 'A2-09': 'preposition', 'A2-10': 'preposition', 'A2-11': 'preposition', 'A2-19': 'noun',
  'B1-18': 'verb', 'B1-19': 'verb', 'B1-20': 'verb', 'B1-24': 'cohesion', 'B1-29': 'verb', 'B2-05': 'clause', 'B2-08': 'verb', 'B2-10': 'verb',
  'B2-23': 'cohesion', 'B2-28': 'cohesion', 'C1-15': 'cohesion', 'C1-21': 'syntax' };
const cat = (de, id) => CAT_FIX[id] || (CAT.find(([, re]) => re.test(de)) || ['verb'])[0];
const stage = (lv, de) => /Einstieg|häufige Wendungen|Grundlagen/.test(de) ? 'intro'
  : /Vertiefung|vollständig|alle relevanten|Differenzierung|System/.test(de) ? 'consolidation' : 'systematic';

const topics = [];
for (const line of md.split('\n')) {
  if (!/^\| (A1|A2|B1|B2|C1)-\d\d /.test(line)) continue; // C2 uygulamadan kaldırıldı (v111); MUFREDAT_TR.md §9 yalnız arşiv
  const c = line.split('|').map(s => s.trim());
  const [id, title, pre, body] = [c[1], c[2], c[3], c[4]];
  const [de, tr] = title.split(' / ').map(s => s.trim());
  const k = body.lastIndexOf(' → '), left = body.slice(0, k), exTr = body.slice(k + 3).trim();
  const m = left.match(/^(.*[.;:)])\s+([A-ZÄÖÜ].*)$/s);
  if (!m) throw new Error('Örnek ayrıştırılamadı: ' + id);
  topics.push({ id, lv: id.slice(0, 2), o: +id.slice(3), de, tr: tr || de, pre: pre === '-' ? [] : pre.split(',').map(s => s.trim()),
    sub: m[1].trim(), exDe: m[2].trim(), exTr, cat: cat(de, id), stage: stage(id.slice(0, 2), de), ders: [], rehber: [] });
}
const byId = Object.fromEntries(topics.map(t => [t.id, t]));
for (const [lid, v] of Object.entries(map.ders)) for (const t of v.konular) { if (!byId[t]) throw new Error('Bilinmeyen konu ' + t + ' (' + lid + ')'); byId[t].ders.push(lid); }
for (const [rid, v] of Object.entries(map.rehber)) for (const t of v.konular) { if (!byId[t]) throw new Error('Bilinmeyen konu ' + t + ' (' + rid + ')'); byId[t].rehber.push(rid); }
// Tam dersler: dosya adı = konu kimliği. Ayrıntılı eşik denetimi tests/gramer-dersler.test.js içinde.
const LDIR = path.join(DIR, 'dersler'), lessons = {};
for (const f of fs.readdirSync(LDIR).filter(f => f.endsWith('.json')).sort()) {
  const L = JSON.parse(fs.readFileSync(path.join(LDIR, f), 'utf8')), id = f.replace(/\.json$/, '');
  if (L.id !== id || !byId[id]) throw new Error('Ders kimliği uyuşmuyor: ' + f);
  if (L.status === 'published' || L.status === 'reviewed') throw new Error(id + ': insan incelemesi olmadan ' + L.status + ' olamaz');
  lessons[id] = L; byId[id].tam = 1;
}
// Günlük hayattan giriş (intro) ve renkli cümle şeması (schema): giris_sema.txt. Şema, dersin kendi örneklerini numarasıyla kullanır; metin birebir aynı olmalıdır.
{
  let L = null;
  for (const [i, line] of fs.readFileSync(path.join(DIR, 'giris_sema.txt'), 'utf8').normalize('NFC').split('\n').entries()) {
    const hata = m => { throw new Error('giris_sema.txt:' + (i + 1) + ' ' + m + ': ' + line); };
    if (!line.trim() || (line[0] === '#' && line[1] !== '#')) continue;
    if (line.startsWith('## ')) { L = lessons[line.slice(3).trim()]; if (!L || L.schema) hata('bilinmeyen ya da yinelenen konu'); L.schema = []; continue; }
    if (line[0] === '>') { const x = line.slice(1).split(' | ').map(a => a.trim()); if (x.length !== 3 || L.intro) hata('giriş biçimi'); L.intro = { sceneTr: x[0], de: x[1], tr: x[2] }; continue; }
    const m = line.match(/^(\d+) (.+) = (.+)$/); if (!m) hata('satır biçimi');
    const parts = []; let v = -1;
    for (const [, k, hedef, et, icinde, duz] of m[3].matchAll(/\[([svwncrpqgo])(!?)(?::([^\]]*?))?(?: ([^\]]+))\]|([^\[\]]+)/g)) {
      if (k) { let [e, t] = [et, icinde]; if (et !== undefined) { const ex = L.examples[+m[1]].de, tam = et + ' ' + icinde; const w = tam.split(' '); let c = 1; while (c < w.length && !ex.includes(w.slice(c).join(' '))) c++; e = w.slice(0, c).join(' '); t = w.slice(c).join(' '); }
        if (hedef) { if (v >= 0) hata('iki hedef fiil'); v = parts.length; } parts.push(e ? [k, t, e] : [k, t]); }
      else for (const d of duz.split('|')) { const nok = d.match(/^([.,;:!?…]+)(.*)$/s); let kalan = d; if (nok && parts.length) { parts[parts.length - 1][1] += nok[1]; kalan = nok[2]; } if (kalan.trim()) parts.push(['o', kalan.trim()]); }
    }
    const ex = L.examples[+m[1]]; if (!ex) hata('örnek yok');
    const metin = parts.map(x => x[1]).join(' ').replace(/ ,/g, ','); if (metin !== ex.de) hata('örnekle aynı değil → ' + metin + ' ≠ ' + ex.de);
    L.schema.push({ ex: +m[1], titleTr: m[2], parts, ...(v >= 0 ? { v } : {}) });
  }
  for (const [id, x] of Object.entries(lessons)) if (!x.intro || !x.schema || !x.schema.length) throw new Error(id + ': giriş ya da şema yok (giris_sema.txt)');
}
for (const t of topics) {
  // published: incelenmiş tam ders (henüz yok) · draft: tam ders taslağı, kısa ders veya Wegweiser anlatımı var · planned: henüz yok
  t.status = t.tam || t.ders.length || t.rehber.length ? 'draft' : 'planned';
  if (map.pilot.includes(t.id)) t.pilot = 1;
}
const out = { v: 1, src: 'Satzheft Grammatik Master Curriculum 1.0 (24.12.2026)', levelBasis: 'satzheft_proposed',
  rehber: Object.fromEntries(Object.entries(map.rehber).map(([k, v]) => [k, v.baslik])), topics };
const js = `// OTOMATİK ÜRETİLDİ: node tools/gramer_katalog_build.js — kaynak gramer-katalog/MUFREDAT_TR.md + eslestirme.json\nwindow.GRAMER_KATALOG = ${JSON.stringify(out)};\n`;
fs.writeFileSync(path.join(ROOT, 'gramerkatalog.js'), js);
// Tam dersler seviye başına ayrı dosyada: gramerdersler_a1.js … gramerdersler_c1.js. Uygulama yalnız açılan seviyenin dosyasını yükler.
const LVS = ['A1', 'A2', 'B1', 'B2', 'C1'];
for (const f of fs.readdirSync(ROOT).filter(f => /^gramerdersler(_[a-c][12])?\.js$/.test(f))) fs.unlinkSync(path.join(ROOT, f));
for (const lv of LVS) {
  const part = Object.fromEntries(Object.entries(lessons).filter(([id]) => id.startsWith(lv + '-')));
  if (!Object.keys(part).length) continue;
  const f = 'gramerdersler_' + lv.toLowerCase() + '.js';
  const ljs = `// OTOMATİK ÜRETİLDİ: node tools/gramer_katalog_build.js — kaynak gramer-katalog/dersler/${lv}-*.json\nwindow.GRAMER_DERSLER = Object.assign(window.GRAMER_DERSLER || {}, ${JSON.stringify(part)});\n`;
  fs.writeFileSync(path.join(ROOT, f), ljs);
  console.log(f, Object.keys(part).length, 'ders', Math.round(ljs.length / 1024) + ' KB');
}
const st = {}; for (const t of topics) { st[t.lv] = st[t.lv] || { draft: 0, planned: 0 }; st[t.lv][t.status]++; }
console.log('gramerkatalog.js', topics.length, 'konu', Math.round(js.length / 1024) + ' KB', JSON.stringify(st));
