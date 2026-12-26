// Kısa yazım biçiminden tam ders JSON'u üretir: gramer-katalog/kaynak/*.js → gramer-katalog/dersler/<ID>.json
// Çalıştırma: node tools/ders_yaz.js   (sonra: node tools/gramer_katalog_build.js && node tests/gramer-dersler.test.js)
// Seviye, sıra, başlıklar ve ön koşullar katalogdan alınır; soru kimlikleri sırayla verilir (A1-03-Q01 …).
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'gramer-katalog', 'kaynak'), OUT = path.join(ROOT, 'gramer-katalog', 'dersler');
const kctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'gramerkatalog.js'), 'utf8'), kctx);
const BY = Object.fromEntries(kctx.window.GRAMER_KATALOG.topics.map(t => [t.id, t]));
const ab = i => 'abcdef'[i];
// Kaynak atıfları: gramer-katalog/kaynak_dogrulama.json (grammis eşlemesi). CEFR bölümü açılıp kontrol edilemedi (checkedOn: null).
const KD = JSON.parse(fs.readFileSync(path.join(ROOT, 'gramer-katalog', 'kaynak_dogrulama.json'), 'utf8'));
const GER_REF = { sourceId: 'GER', scope: 'framework', locator: 'CEFR Companion Volume (2020): Grammatical accuracy ölçeği (genel çerçeve) — bölüm henüz açılıp kontrol edilmedi', checkedOn: null };
function kaynakRefs(id, src) {
  const k = KD.konular[id];
  const G = n => `https://grammis.ids-mannheim.de/systematische-grammatik/${n}`;
  const dis = ((k && k.dis) || []).map(x => ({ sourceId: x.sourceId, scope: 'external_reference', locator: `${x.baslik} (${x.url}) — ${x.not}`, url: x.url, checkedOn: x.tarih || KD.tarih }));
  if (!k || k.tur === 'yok') return [{ sourceId: 'IDS', scope: 'rule_reference_to_check', locator: `grammis, Systematische Grammatik: ${src} — bu konuya ayrılmış sayfa bulunamadı (${KD.tarih} taraması); ${dis.length ? 'aşağıdaki grammis dışı kaynaklarla karşılaştırıldı' : 'başka kaynakla doğrulanmalı'}`, checkedOn: null }, GER_REF, ...dis];
  const url = G(k.sayfa);
  const scope = { konu: 'rule_reference', bolum: 'section_reference', kismi: 'partial_reference' }[k.tur];
  const ac = { konu: 'konuya ayrılmış sayfa', bolum: 'konuyu içeren üst bölüm; ayrı sayfa yok', kismi: 'dersin yalnız bir bölümünü kapsar' }[k.tur] + (k.not ? `: ${k.not}` : '');
  const ek = (k.ek || []).map(e => ({ sourceId: 'IDS', scope: 'partial_reference', locator: `grammis, Systematische Grammatik: ${e.baslik} (${G(e.sayfa)}) — dersin yalnız bir bölümünü kapsar: ${e.not}`, url: G(e.sayfa), checkedOn: KD.tarih }));
  return [{ sourceId: 'IDS', scope, locator: `grammis, Systematische Grammatik: ${k.baslik} (${url}) — ${ac}`, url, checkedOn: KD.tarih }, GER_REF, ...ek, ...dis];
}
// Soru yardımcıları
const mc = (promptTr, opts, right, explanationTr, fb = {}) => ({ type: 'multiple_choice', promptTr, options: opts.map((text, i) => ({ id: ab(i), text })), correctOptionIds: [ab(right)], explanationTr, optionFeedbackTr: Object.fromEntries(Object.entries(fb).map(([k, v]) => [ab(+k), v])) });
const gap = (stemDe, hintTr, acc, explanationTr, wrong) => ({ type: 'gap_fill', promptTr: 'Boşluğu doldur.', stemDe, hintTr, acceptedAnswers: acc, explanationTr, ...(wrong ? { wrongAnswerFeedbackTr: wrong } : {}) });
const ord = (promptTr, tokens, acc, explanationTr, prefixDe) => ({ type: 'word_order', promptTr, ...(prefixDe ? { prefixDe } : {}), tokens, acceptedAnswers: acc, explanationTr });
const tr = (promptTr, sourceDe, acc, explanationTr, wrong, alts) => ({ type: 'transform', promptTr, sourceDe, acceptedAnswers: acc, explanationTr, ...(wrong ? { wrongAnswerFeedbackTr: wrong } : {}), ...(alts ? { acceptedAlternatives: alts.map(([answer, noteTr]) => ({ answer, noteTr })) } : {}) });
const fix = (sourceDe, acc, explanationTr, promptTr = 'Hatayı düzelt.') => ({ type: 'error_correction', promptTr, sourceDe, acceptedAnswers: acc, explanationTr });
const tl = (sourceTr, acc, explanationTr, wrong, promptTr = 'Almancaya çevir.') => ({ type: 'translation', promptTr, sourceTr, acceptedAnswers: acc, explanationTr, ...(wrong ? { wrongAnswerFeedbackTr: wrong } : {}) });
// Virgül sıkı: virgül farkı yazım notu değil, yanlış sayılır (noktalama dersleri için)
const vk = q => ({ ...q, commaStrict: true });
const out = [];
function L(d) {
  const t = BY[d.id]; if (!t) throw new Error('Bilinmeyen konu ' + d.id);
  const pad = n => String(n).padStart(2, '0');
  const lesson = {
    schemaVersion: 1, id: t.id, level: t.lv, order: t.o, titleDe: t.de, titleTr: d.titleTr || t.tr, category: t.cat,
    levelBasis: 'satzheft_proposed', learningStage: t.stage, status: 'draft', contentVersion: d.cv || 1,
    prerequisiteIds: t.pre, relatedTopicIds: d.related || [], subtopics: d.sub,
    objectivesTr: d.goals,
    rules: d.rules.map(([titleTr, explanationTr, formula, noteTr]) => ({ titleTr, explanationTr, formula, ...(noteTr ? { noteTr } : {}) })),
    tables: (d.tables || []).map(([titleTr, head, rows, noteTr]) => ({ titleTr, head, rows, ...(noteTr ? { noteTr } : {}) })),
    examples: d.ex.map(([de, tr, analysisTr]) => ({ de, tr, analysisTr })),
    contrasts: d.cmp.map(([titleTr, items, explanationTr]) => ({ titleTr, items: items.map(([de, tr]) => ({ de, tr })), explanationTr })),
    commonErrors: d.err.map(([wrong, correct, explanationTr, kind]) => (kind ? { wrong, correct, explanationTr, kind } : { wrong, correct, explanationTr })),
    memoryAids: d.mem.map(([type, textTr]) => ({ type, textTr })),
    practice: d.q.map((q, i) => ({ id: `${t.id}-Q${pad(i + 1)}`, ...q })),
    production: d.prod.map(([type, promptTr, sampleDe, sampleTr, rubric], i) => ({ id: `${t.id}-P${pad(i + 1)}`, type, promptTr, sampleDe, sampleTr, rubric })),
    review: d.rev.map(([kind, frontTr, backDe], i) => ({ id: `${t.id}-R${pad(i + 1)}`, kind, frontTr, backDe })),
    sourceRefs: kaynakRefs(t.id, d.src),
    reviewStatus: { automated: 'pass', linguistic: 'self_review', pedagogical: 'self_review', human: 'none' }
  };
  for (const q of lesson.practice) if (q.optionFeedbackTr && !Object.keys(q.optionFeedbackTr).length) delete q.optionFeedbackTr;
  out.push(lesson);
}
const files = fs.existsSync(SRC) ? fs.readdirSync(SRC).filter(f => f.endsWith('.js')).sort() : [];
for (const f of files) vm.runInNewContext(fs.readFileSync(path.join(SRC, f), 'utf8'), { L, mc, gap, ord, tr, fix, tl, vk }, { filename: f });
// ZUM ek alıştırmaları (zum alanı) kaynak dosyalarda değil, üretilmiş ders dosyasında tutulur: yeniden yazarken korunur.
for (const l of out) {
  const f = path.join(OUT, l.id + '.json');
  const eski = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
  if (eski && eski.zum) l.zum = eski.zum;
  fs.writeFileSync(f, JSON.stringify(l, null, 2) + '\n');
}
console.log(out.length + ' ders yazıldı: ' + out.map(l => l.id).join(', '));
