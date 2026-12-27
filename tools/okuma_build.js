// okuma/{A1,A2,B1}.json → okumaveri.js (uygulama), okuma/sources.json, okuma/licenses.json,
// okuma/validation-report.json, okuma/ATTRIBUTION.md. Çalıştırma: node tools/okuma_build.js
// İçerik kurallarından biri bozulursa (lisans, cevap, kanıt cümlesi, alan eksikliği) araç hata verip durur.
// Kelime sayısı seviye aralığının dışındaysa yalnız uyarı yazar (talimat: aralıklar esnek).
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), DIR = path.join(ROOT, 'okuma');
const LEVELS = ['A1', 'A2', 'B1'];
const WORDS = { A1: [50, 110], A2: [100, 200], B1: [180, 320] };
const OPEN = { 'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/deed.de', 'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/deed.de', 'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/deed.de' };
const ORIGINS = { 'acik-lisans-uyarlama': 'Açık lisanslı kaynaktan uyarlandı. Kaynak, yazarlar, lisans ve yapılan değişiklikler metnin altında.',
  'kamu-mali-uyarlama': 'Kamu malı (telif süresi dolmuş) bir eserden serbestçe uyarlandı. Kaynak metnin altında.',
  'ozgun-ai': 'Yapay zekâ ile yazılmış özgün metin; kişiler ve olaylar kurgusaldır. Açık lisanslı bir kaynaktan alınmadı.' };
const BANNED = /goethe|telc|deutsche welle|\bdw\b|hueber|klett/i;
const MN_NOTE = 'Çağrışım yalnızca hatırlamak içindir; gerçek telaffuz "okunuş" kısmındadır, kelimenin kökeniyle ilgisi yoktur.';
const errs = [], warns = [];
const err = (id, m) => errs.push(`${id}: ${m}`), warn = (id, m) => warns.push(`${id}: ${m}`);
const wc = t => t.sentences.reduce((n, s) => n + s.de.split(/\s+/).length, 0);

function checkEx(t, e, grp, n) {
  const where = `${t.id} ${e.id}`;
  if (!e.id || !e.prompt || !e.explanation) err(where, 'id/prompt/explanation eksik');
  if (e.type === 'multiple_choice') {
    if (!Array.isArray(e.options) || e.options.length < 3) err(where, 'en az 3 seçenek gerekli');
    else { if (!e.options.includes(e.answer)) err(where, 'cevap seçeneklerde yok'); if (new Set(e.options).size !== e.options.length) err(where, 'aynı seçenek iki kez'); }
  } else if (e.type === 'true_false') { if (typeof e.answer !== 'boolean') err(where, 'doğru/yanlış cevabı boolean olmalı'); }
  else if (e.type === 'gap_fill') {
    if ((e.prompt.match(/___/g) || []).length !== 1) err(where, 'boşluk (___) tam bir kez olmalı');
    if (!Array.isArray(e.accept) || !e.accept.includes(e.answer)) err(where, 'accept listesi cevabı içermeli');
  } else err(where, 'bilinmeyen tür ' + e.type);
  for (const i of e.evidence || []) if (!Number.isInteger(i) || i < 1 || i > n) err(where, 'kanıt cümlesi aralık dışında: ' + i);
  if (grp === 'oku' && !(e.evidence || []).length) err(where, 'okuma sorusunda kanıt cümlesi yok');
}

function check(t, lv, seen) {
  const id = t.id || '?';
  if (!/^OK-(A1|A2|B1)-\d\d$/.test(id) || id.slice(3, 5) !== lv || t.level !== lv) err(id, 'kimlik/seviye uyumsuz');
  if (seen.has(id)) err(id, 'kimlik tekrar ediyor'); seen.add(id);
  for (const k of ['category', 'textType', 'origin', 'titleDe', 'titleTr', 'imagePrompt', 'license', 'verificationStatus']) if (!t[k]) err(id, k + ' eksik');
  if (!ORIGINS[t.origin]) err(id, 'bilinmeyen origin ' + t.origin);
  const n = (t.sentences || []).length;
  if (n < 5) err(id, 'en az 5 cümle');
  for (const [i, s] of (t.sentences || []).entries()) if (!s.de || !s.tr || !s.analysis) err(id, `cümle ${i + 1}: de/tr/analysis eksik`);
  if ((t.vocabulary || []).length < 8) err(id, 'en az 8 kelime');
  for (const v of t.vocabulary || []) { if (!v.de || !v.tr || v.forms === undefined || !v.example) err(id, 'kelime alanı eksik: ' + v.de); if (/^(der|die|das) /.test(v.de) && !v.forms) err(id, 'isim için çoğul/biçim yok: ' + v.de); }
  if ((t.mnemonics || []).length < 3) err(id, 'en az 3 hafıza çağrışımı');
  for (const m of t.mnemonics || []) if (!m.de || !m.pronunciation || !m.association || !m.story) err(id, 'çağrışım alanı eksik: ' + m.de);
  if ((t.grammarAnalysis || []).length < 2) err(id, 'en az 2 gramer kartı');
  const groups = [['readingQuestions', 'oku'], ['vocabularyExercises', 'kelime'], ['grammarExercises', 'gramer']];
  for (const [k, g] of groups) { const L = t[k] || []; if (L.length !== 5) err(id, `${k}: 5 soru olmalı (${L.length})`); L.forEach(e => checkEx(t, e, g, n)); }
  const allIds = groups.flatMap(([k]) => (t[k] || []).map(e => e.id)); if (new Set(allIds).size !== allIds.length) err(id, 'alıştırma kimliği tekrar ediyor');
  if ((t.speakingExercises || []).length !== 3) err(id, '3 konuşma sorusu olmalı');
  for (const p of t.speakingExercises || []) if (!p.prompt || !p.promptTr || !p.sample) err(id, 'konuşma alanı eksik');
  const S = t.source;
  if (t.origin === 'ozgun-ai') { if (S !== null) err(id, 'özgün metinde source null olmalı'); if ((t.modifications || []).length) err(id, 'özgün metinde değişiklik listesi boş olmalı'); }
  else {
    if (!S) err(id, 'kaynak eksik');
    else {
      for (const k of ['publisher', 'title', 'sourceUrl', 'author', 'license', 'licenseUrl', 'accessedAt']) if (!S[k]) err(id, 'source.' + k + ' eksik');
      if (BANNED.test(S.publisher || '') || BANNED.test(S.sourceUrl || '')) err(id, 'izin verilmeyen yayıncı');
      if (/\bNC\b|\bND\b|NonCommercial|NoDeriv/i.test(S.license || '')) err(id, 'NC/ND lisans kabul edilmez');
      if (t.origin === 'acik-lisans-uyarlama') {
        if (!OPEN[S.license]) err(id, 'izin verilen açık lisans değil: ' + S.license);
        if (S.license === 'CC BY-SA 4.0' && t.license !== 'CC BY-SA 4.0') err(id, 'CC BY-SA uyarlaması aynı lisansla kalmalı');
        if (!/^https:\/\/creativecommons\.org\//.test(S.licenseUrl || '')) err(id, 'lisans bağlantısı creativecommons.org olmalı');
      }
      if (t.origin === 'kamu-mali-uyarlama' && !/Gemeinfrei|Public Domain/.test(S.license)) err(id, 'kamu malı kaynak lisansı Gemeinfrei/Public Domain olmalı');
      if (!/^\d{4}-\d\d-\d\d$/.test(S.accessedAt || '')) err(id, 'erişim tarihi YYYY-AA-GG olmalı');
    }
    if (!(t.modifications || []).length) err(id, 'uyarlamada değişiklik listesi boş olamaz');
  }
  for (const f of t.factChecks || []) for (const i of f.sentences) if (i < 1 || i > n) err(id, 'factCheck cümlesi aralık dışında: ' + i);
  const w = wc(t), [lo, hi] = WORDS[lv];
  if (w < lo || w > hi) warn(id, `${w} kelime; ${lv} rehber aralığı ${lo}–${hi}`);
  return w;
}

const texts = [], seen = new Set(), report = { levels: {}, texts: [] };
for (const lv of LEVELS) {
  const d = JSON.parse(fs.readFileSync(path.join(DIR, lv + '.json'), 'utf8'));
  if (d.level !== lv) err(lv, 'dosya seviyesi uyumsuz');
  for (const t of d.texts) { const w = check(t, lv, seen); texts.push(t); report.texts.push({ id: t.id, level: lv, titleDe: t.titleDe, category: t.category, textType: t.textType, origin: t.origin, license: t.license, words: w, sentences: t.sentences.length, questions: 15, speaking: t.speakingExercises.length }); }
}
// Tekrar denetimi: aynı başlık, aynı kategori + tür ikilisi aynı seviyede, ya da birebir aynı cümle
const titles = new Map(), sents = new Map();
for (const t of texts) {
  if (titles.has(t.titleDe)) err(t.id, 'başlık tekrar ediyor: ' + titles.get(t.titleDe)); titles.set(t.titleDe, t.id);
  for (const s of t.sentences) { const k = s.de.trim(); if (k.split(/\s+/).length > 4 && sents.has(k) && sents.get(k) !== t.id) err(t.id, 'cümle başka metinde de var: ' + k); sents.set(k, t.id); }
}
for (const lv of LEVELS) { const L = texts.filter(t => t.level === lv), k = L.map(t => t.category + ' · ' + t.textType + ' · ' + t.titleDe); if (new Set(k).size !== k.length) warn(lv, 'aynı seviyede aynı kategori + tür + başlık'); }
if (errs.length) { console.error('HATA:\n' + errs.join('\n')); process.exit(1); }

const toX = (e, grp) => {
  const o = { id: e.id, ty: e.type, grp, q: e.prompt, why: e.explanation };
  if (e.type === 'multiple_choice') { o.o = e.options; o.a = e.answer; }
  if (e.type === 'true_false') o.b = e.answer;
  if (e.type === 'gap_fill') { o.a = e.answer; o.acc = e.accept; }
  if (e.evidence) o.ev = e.evidence.map(i => i - 1);
  return o;
};
const out = texts.map(t => ({
  id: t.id, lv: t.level, t: t.titleDe, tt: t.titleTr, cat: t.category, ct: 'okuma', ty: t.textType, og: t.origin, note: ORIGINS[t.origin],
  s: t.sentences.map(x => [x.de, x.tr, x.analysis]),
  v: t.vocabulary.map(x => [x.de, x.forms, x.tr, x.example]),
  m: t.mnemonics.map(x => [x.de, x.story, MN_NOTE, x.pronunciation, x.association]),
  g: t.grammarAnalysis.map(x => [x.topic, x.rule, x.example]),
  x: [...t.readingQuestions.map(e => toX(e, 'oku')), ...t.vocabularyExercises.map(e => toX(e, 'kelime')), ...t.grammarExercises.map(e => toX(e, 'gramer'))],
  p: t.speakingExercises.map(x => [x.prompt, x.promptTr, x.sample]),
  f: (t.factChecks || []).map(f => ({ pub: f.publisher, title: f.title, url: f.url, sec: 'Bilgi kontrolü', on: (t.source && t.source.accessedAt) || '2026-12-27', si: f.sentences.map(i => i - 1), scope: f.scope })),
  lic: t.source ? { pub: t.source.publisher, title: t.source.title, url: t.source.sourceUrl, page: t.source.pageUrl || '', based: t.source.basedOn || '', rev: t.source.revision || 0, author: t.source.author, license: t.source.license, licUrl: t.source.licenseUrl, on: t.source.accessedAt, mods: t.modifications, lic: t.license, ver: t.verificationStatus }
    : { license: t.license, mods: [], lic: t.license, ver: t.verificationStatus }
}));
const js = `// OTOMATİK ÜRETİLDİ: node tools/okuma_build.js — elle düzenleme; kaynak okuma/{A1,A2,B1}.json\nwindow.OKUMA_TEXTS = ${JSON.stringify(out)};\n`;
fs.writeFileSync(path.join(ROOT, 'okumaveri.js'), js);

// Kaynak ve lisans dökümleri
const sources = texts.filter(t => t.source).map(t => ({ id: t.id, titleDe: t.titleDe, origin: t.origin, ...t.source, modifications: t.modifications }));
fs.writeFileSync(path.join(DIR, 'sources.json'), JSON.stringify(sources, null, 2) + '\n');
const lic = {};
for (const t of texts) { const k = t.source ? t.source.license : t.license; (lic[k] = lic[k] || { count: 0, texts: [], url: OPEN[k] || (t.source ? t.source.licenseUrl : null) }).count++; lic[k].texts.push(t.id); }
fs.writeFileSync(path.join(DIR, 'licenses.json'), JSON.stringify({ accepted: Object.keys(OPEN).concat(['Gemeinfrei (Public Domain)']), rejected: ['CC BY-NC*', 'CC BY-ND*', 'Alle Rechte vorbehalten', 'belirsiz lisans'], used: lic }, null, 2) + '\n');
for (const lv of LEVELS) { const L = report.texts.filter(x => x.level === lv); report.levels[lv] = { texts: L.length, words: L.map(x => x.words), questions: L.length * 15, speaking: L.length * 3 }; }
report.totals = { texts: texts.length, questions: texts.length * 15, speaking: texts.length * 3,
  byOrigin: texts.reduce((a, t) => (a[t.origin] = (a[t.origin] || 0) + 1, a), {}) };
report.errors = errs; report.warnings = warns;
fs.writeFileSync(path.join(DIR, 'validation-report.json'), JSON.stringify(report, null, 2) + '\n');
const att = ['# ATTRIBUTION – Satzheft okuma kütüphanesi', '', 'Bu dosya `node tools/okuma_build.js` ile üretilir; elle düzenlemeyin.', '',
  ...texts.map(t => t.source
    ? `## ${t.id} · ${t.titleDe}\n\n- Kaynak: [${t.source.publisher} – ${t.source.title}](${t.source.sourceUrl})${t.source.revision ? ` (sürüm ${t.source.revision})` : ''}\n- Yazar(lar): ${t.source.author}\n- Lisans: [${t.source.license}](${t.source.licenseUrl})${t.source.basedOn ? `\n- Temel aldığı içerik: ${t.source.basedOn}` : ''}\n- Erişim: ${t.source.accessedAt}\n- Uyarlamanın lisansı: ${t.license}\n- Değişiklikler:\n${t.modifications.map(m => '  - ' + m).join('\n')}\n`
    : `## ${t.id} · ${t.titleDe}\n\n- Yapay zekâ ile yazılmış özgün Satzheft metni; açık lisanslı bir kaynağa dayanmaz.\n- Lisans: ${t.license}\n`)];
fs.writeFileSync(path.join(DIR, 'ATTRIBUTION.md'), att.join('\n'));
console.log('okumaveri.js', out.length, 'metin', Math.round(js.length / 1024) + ' KB');
if (warns.length) console.log('UYARI:\n' + warns.join('\n'));
require('./hikaye_dizin.js');
