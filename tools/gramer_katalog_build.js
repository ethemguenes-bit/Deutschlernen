// gramer-katalog/MUFREDAT_TR.md (müfredat tabloları) + eslestirme.json → gramerkatalog.js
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
const stage = (lv, de) => lv === 'C2' ? 'mastery' : /Einstieg|häufige Wendungen|Grundlagen/.test(de) ? 'intro'
  : /Vertiefung|vollständig|alle relevanten|Differenzierung|System/.test(de) ? 'consolidation' : 'systematic';

const topics = [];
for (const line of md.split('\n')) {
  if (!/^\| [ABC][12]-\d\d /.test(line)) continue;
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
for (const t of topics) {
  // published: asgari standardı karşılayan tam ders (Aşama 1'de yok) · draft: kısa ders veya Wegweiser anlatımı var · planned: henüz yok
  t.status = t.ders.length || t.rehber.length ? 'draft' : 'planned';
  if (map.pilot.includes(t.id)) t.pilot = 1;
}
const out = { v: 1, src: 'Satzheft Grammatik Master Curriculum 1.0 (24.12.2026)', levelBasis: 'satzheft_proposed',
  rehber: Object.fromEntries(Object.entries(map.rehber).map(([k, v]) => [k, v.baslik])), topics };
const js = `// OTOMATİK ÜRETİLDİ: node tools/gramer_katalog_build.js — kaynak gramer-katalog/MUFREDAT_TR.md + eslestirme.json\nwindow.GRAMER_KATALOG = ${JSON.stringify(out)};\n`;
fs.writeFileSync(path.join(ROOT, 'gramerkatalog.js'), js);
const st = {}; for (const t of topics) { st[t.lv] = st[t.lv] || { draft: 0, planned: 0 }; st[t.lv][t.status]++; }
console.log('gramerkatalog.js', topics.length, 'konu', Math.round(js.length / 1024) + ' KB', JSON.stringify(st));
