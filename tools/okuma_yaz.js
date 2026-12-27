// Kısa yazım biçimi → okuma/{A1,A2,B1}.json. Çalıştırma: node tools/okuma_yaz.js  (ardından node tools/okuma_build.js)
// Her metin okuma/kaynak/<ID>.txt dosyasındadır. Aynı kimlikli metin seviye dosyasında varsa yenisiyle değiştirilir.
// Klexikon / MiniKlexikon kaynaklarının künyesi (sürüm, yazarlar) okuma/kaynak/_meta.json'dan gelir; o dosya
// sitelerin API yanıtından (prop=contributors|revisions) üretildi, elle yazılmadı.
//
// Biçim:
//   id: OK-A1-06            kat: <kategori>      tur: <metin türü>     koken: acik-lisans-uyarlama | kamu-mali-uyarlama | ozgun-ai
//   de: <Almanca başlık>    tr: <Türkçe başlık>  gorsel: <İngilizce görsel istemi>
//   kaynak: mini:<Madde> | kl:<Madde>   (ya da elle: yayinci/baslik/url/sayfa/temel/yazar/lisans)
//   degisiklik: <satır>  (birden çok; "Türkçe çeviri … Satzheft tarafından eklendi" satırı otomatik eklenir)
//   bilgi: <cümleler 1,2,5-8> | <kapsam>            → kaynağın kendisiyle bilgi kontrolü
//   bilgi+: mini:<Madde> | <cümleler> | <kapsam>    → başka bir maddeyle bilgi kontrolü
//   ## metin        de | tr | analiz
//   ## kelime       de | çoğul/biçimler | tr | örnek cümle
//   ## cagrisim     de | okunuş | Türkçe ses benzerliği | hikâye
//   ## gramer       konu | kural | örnek
//   ## oku / ## kelimeal / ## grameral (5 er soru; kimlikler R1–R5, V1–V5, G1–G5 otomatik)
//       mc | soru | *doğru ~ yanlış ~ yanlış | açıklama | kanıt (1,2)
//       tf | ifade | + ya da - | açıklama | kanıt
//       gap | ___ içeren cümle | cevap ~ diğer kabul | açıklama | kanıt
//   ## konusma      soru | Türkçesi | örnek cevap
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), DIR = path.join(ROOT, 'okuma'), KDIR = path.join(DIR, 'kaynak');
const META = JSON.parse(fs.readFileSync(path.join(KDIR, '_meta.json'), 'utf8'));
const BYSA = 'https://creativecommons.org/licenses/by-sa/4.0/deed.de', ON = '2026-12-27';
const ADDED = 'Türkçe çeviri, gramer açıklamaları, kelime listesi, alıştırmalar ve hafıza çağrışımları Satzheft tarafından eklendi.';
const AI_LIC = 'CC BY-SA 4.0'; // özgün metinler kütüphanenin geri kalanıyla aynı lisansla yayımlanır (proje sahibinin kararı, 2026-12-27)
const SEC = { metin: 'sentences', kelime: 'vocabulary', cagrisim: 'mnemonics', gramer: 'grammarAnalysis', oku: 'readingQuestions', kelimeal: 'vocabularyExercises', grameral: 'grammarExercises', konusma: 'speakingExercises' };
const range = s => s.split(',').flatMap(p => { const [a, b] = p.trim().split('-').map(Number); return b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a]; });
const metaSrc = key => {
  const m = META[key]; if (!m) throw new Error('_meta.json içinde yok: ' + key);
  return { publisher: m.publisher, title: m.title, sourceUrl: m.url, revision: m.revision, author: m.author, license: 'CC BY-SA 4.0', licenseUrl: BYSA, accessedAt: ON };
};

function parse(file) {
  const txt = fs.readFileSync(file, 'utf8').replace(/\r/g, ''), h = {}, mods = [], facts = [], body = {};
  let sec = null;
  for (const raw of txt.split('\n')) {
    const line = raw.trim(); if (!line || line.startsWith('//')) continue;
    if (line.startsWith('## ')) { sec = line.slice(3).trim(); if (!SEC[sec]) throw new Error(file + ': bilinmeyen bölüm ' + sec); body[sec] = []; continue; }
    if (!sec) {
      const k = line.slice(0, line.indexOf(':')), v = line.slice(line.indexOf(':') + 1).trim();
      if (k === 'degisiklik') mods.push(v); else if (k === 'bilgi' || k === 'bilgi+') facts.push([k, v]); else h[k] = v;
      continue;
    }
    body[sec].push(line.split(' | ').map(x => x.trim()));
  }
  const need = (k, rows, n) => { if (!rows || rows.some(r => r.length !== n)) throw new Error(`${file}: ${k} satırlarında ${n} alan olmalı`); return rows; };
  const t = { id: h.id, level: h.id.slice(3, 5), category: h.kat, textType: h.tur, origin: h.koken, titleDe: h.de, titleTr: h.tr };
  t.sentences = need('metin', body.metin, 3).map(([de, tr, analysis]) => ({ de, tr, analysis }));
  t.vocabulary = need('kelime', body.kelime, 4).map(([de, forms, tr, example]) => ({ de, forms: forms === '-' ? '' : forms, tr, example }));
  t.mnemonics = need('cagrisim', body.cagrisim, 4).map(([de, pronunciation, association, story]) => ({ de, pronunciation, association, story }));
  t.grammarAnalysis = need('gramer', body.gramer, 3).map(([topic, rule, example]) => ({ topic, rule, example }));
  for (const [k, P] of [['oku', 'R'], ['kelimeal', 'V'], ['grameral', 'G']]) {
    t[SEC[k]] = (body[k] || []).map((r, i) => {
      const [ty, prompt, ans, explanation, ev] = r, e = { id: P + (i + 1) };
      if (r.length < 4 || r.length > 5) throw new Error(`${file} ${k} ${i + 1}: 4–5 alan olmalı`);
      if (ty === 'mc') { const o = ans.split(' ~ ').map(x => x.trim()); const c = o.filter(x => x.startsWith('*')); if (c.length !== 1) throw new Error(`${file} ${k} ${i + 1}: tek * işaretli doğru seçenek`); Object.assign(e, { type: 'multiple_choice', prompt, options: o.map(x => x.replace(/^\*/, '')), answer: c[0].slice(1) }); }
      else if (ty === 'tf') { if (!/^[+-]$/.test(ans)) throw new Error(`${file} ${k} ${i + 1}: + ya da -`); Object.assign(e, { type: 'true_false', prompt, answer: ans === '+' }); }
      else if (ty === 'gap') { const a = ans.split(' ~ ').map(x => x.trim()); Object.assign(e, { type: 'gap_fill', prompt, answer: a[0], accept: a }); }
      else throw new Error(`${file} ${k} ${i + 1}: tür mc/tf/gap`);
      e.explanation = explanation; if (ev) e.evidence = range(ev);
      return e;
    });
  }
  t.speakingExercises = need('konusma', body.konusma, 3).map(([prompt, promptTr, sample]) => ({ prompt, promptTr, sample }));
  t.imagePrompt = h.gorsel;
  if (t.origin === 'ozgun-ai') {
    Object.assign(t, { source: null, modifications: [], license: AI_LIC, factChecks: [], verificationStatus: h.dogrulama || 'Yapay zekâ ile yazılmış özgün metin; kişiler ve olaylar kurgusal. Dil kontrolü: uzman incelemesi bekliyor.' });
  } else {
    let s;
    if (h.kaynak) s = metaSrc(h.kaynak);
    else { s = { publisher: h.yayinci, title: h.baslik, sourceUrl: h.url }; if (h.sayfa) s.pageUrl = h.sayfa; s.author = h.yazar; if (h.temel) s.basedOn = h.temel; Object.assign(s, { license: h.lisans || 'CC BY-SA 4.0', licenseUrl: h.lisansurl || BYSA, accessedAt: ON }); }
    t.source = s;
    t.modifications = [...mods, ADDED];
    t.license = h.uyarlamalisans || (s.license === 'CC BY-SA 4.0' ? 'CC BY-SA 4.0' : s.license);
    t.factChecks = facts.map(([k, v]) => {
      const p = v.split(' | ');
      if (k === 'bilgi') return { publisher: s.publisher.replace(/ \(ZUM e\.V\.\)$/, ''), title: s.title, url: s.sourceUrl, sentences: range(p[0]), scope: p[1] };
      const m = metaSrc(p[0]); return { publisher: m.publisher.replace(/ \(ZUM e\.V\.\)$/, ''), title: m.title, url: m.sourceUrl, sentences: range(p[1]), scope: p[2] + ` (sürüm ${m.revision}).` };
    });
    t.verificationStatus = h.dogrulama || 'Lisans ve kaynak doğrulandı; dil ve didaktik kontrol: uzman incelemesi bekliyor.';
  }
  return t;
}

// Seviye dosyalarının elle yazılmış düzeni korunur: dizideki nesneler tek satırda, metin ve kaynak nesneleri açık.
const inl = v => Array.isArray(v) ? '[' + v.map(inl).join(', ') + ']' : v && typeof v === 'object' ? '{ ' + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ': ' + inl(x)).join(', ') + ' }' : JSON.stringify(v);
const val = (v, ind) => {
  const i2 = ind + '  ';
  if (Array.isArray(v)) return v.length ? '[\n' + v.map(x => i2 + inl(x)).join(',\n') + '\n' + ind + ']' : '[]';
  if (v && typeof v === 'object') return '{\n' + Object.entries(v).map(([k, x]) => i2 + JSON.stringify(k) + ': ' + JSON.stringify(x)).join(',\n') + '\n' + ind + '}';
  return JSON.stringify(v);
};
const fmt = d => '{\n  "level": ' + JSON.stringify(d.level) + ',\n  "texts": [\n' + d.texts.map(t => '    {\n' + Object.entries(t).map(([k, v]) => '      ' + JSON.stringify(k) + ': ' + val(v, '      ')).join(',\n') + '\n    }').join(',\n') + '\n  ]\n}\n';
const files = fs.existsSync(KDIR) ? fs.readdirSync(KDIR).filter(f => /^OK-(A1|A2|B1)-\d\d\.txt$/.test(f)).sort() : [];
const byLv = {};
for (const f of files) { const t = parse(path.join(KDIR, f)); if (f !== t.id + '.txt') throw new Error(f + ': dosya adı kimlikle aynı olmalı'); (byLv[t.level] = byLv[t.level] || []).push(t); }
for (const lv of ['A1', 'A2', 'B1']) {
  const p = path.join(DIR, lv + '.json'), d = JSON.parse(fs.readFileSync(p, 'utf8'));
  const m = new Map(d.texts.map(t => [t.id, t])); for (const t of byLv[lv] || []) m.set(t.id, t);
  d.texts = [...m.values()].sort((a, b) => a.id.localeCompare(b.id));
  fs.writeFileSync(p, fmt(d));
}
console.log('okuma_yaz:', files.length, 'kısa biçimli metin işlendi');
