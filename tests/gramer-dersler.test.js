// Tam gramer dersleri (gramer-katalog/dersler/*.json): asgari içerik eşikleri, soru bütünlüğü ve cevap denetimi politikası.
// Çalıştırma: node tests/gramer-dersler.test.js
// Not: Bu test yapıyı ve anahtar tutarlılığını denetler; Almanca içeriğin dilbilgisel doğruluğunu tek başına kanıtlamaz.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), DIR = path.join(ROOT, 'gramer-katalog', 'dersler');
const kctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'gramerkatalog.js'), 'utf8'), kctx);
const K = kctx.window.GRAMER_KATALOG, BY = Object.fromEntries(K.topics.map(t => [t.id, t]));
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'gramer-katalog', 'eslestirme.json'), 'utf8'));
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

// index.html'deki cevap denetimi fonksiyonlarını al (uygulamayla aynı kod)
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const grab = name => { const i = html.indexOf('const ' + name + ' = '); assert.ok(i > 0, name + ' bulunamadı'); return html.slice(i, html.indexOf('\n', i)); };
const fstart = html.indexOf('function gkCheck(q, raw) {'), fend = html.indexOf('\n}\n', fstart) + 3;
const sstart = html.indexOf('function gkSie(a, b) {'), send = html.indexOf('\n}\n', sstart) + 3;
const api = new Function(`${grab('gkN1')}\n${grab('gkN2')}\n${grab('gkFull')}\n${grab('GK_SIE_W')}\n${grab('GK_SIE')}\n${grab('gkKom')}\n${grab('GK_KOMMA')}\n${grab('GK_AYNI')}\n${html.slice(sstart, send)}\n${html.slice(fstart, fend)}\nreturn { gkN1, gkN2, gkFull, gkCheck, GK_SIE, GK_KOMMA, GK_AYNI };`)();

const files = fs.readdirSync(DIR).filter(f => f.endsWith('.json')).sort();
ok(map.pilot.every(id => files.includes(id + '.json')), '8 pilot dersin dosyası var');
// Aşama 3 partileri: tamamlanan seviyelerde her konunun tam dersi olmalı
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) ok(K.topics.filter(t => t.lv === lv).every(t => files.includes(t.id + '.json')), lv + ' seviyesinin bütün konularında tam ders var');
const NFC = s => typeof s === 'string' && s.trim() !== '' && s === s.normalize('NFC');
const TYPES = ['multiple_choice', 'gap_fill', 'word_order', 'transform', 'error_correction', 'translation', 'rewrite'];
const allQ = new Set();
for (const f of files) {
  const raw = fs.readFileSync(path.join(DIR, f), 'utf8'), L = JSON.parse(raw), id = L.id, t = BY[id];
  ok(raw === raw.normalize('NFC'), id + ' dosya NFC');
  ok(t && f === id + '.json' && L.level === t.lv && L.order === t.o && L.titleDe === t.de, id + ' katalogla uyumlu');
  ok(L.status === 'draft' && L.reviewStatus && L.reviewStatus.human === 'none', id + ' insan incelemesi yok → draft');
  ok(JSON.stringify(L.prerequisiteIds) === JSON.stringify(t.pre), id + ' ön koşullar katalogla aynı');
  ok(L.relatedTopicIds.every(r => BY[r] && r !== id), id + ' ilişkili konular geçerli');
  // asgari içerik standardı (§10)
  ok(L.objectivesTr.length >= 2 && L.objectivesTr.length <= 4 && L.objectivesTr.every(NFC), id + ' 2–4 hedef');
  ok(L.rules.length >= 1 && L.rules.every(r => NFC(r.explanationTr) && NFC(r.formula)), id + ' kurallar');
  ok(L.examples.length >= 8 && L.examples.every(x => NFC(x.de) && NFC(x.tr) && NFC(x.analysisTr)), id + ' en az 8 örnek (DE/TR/analiz)');
  ok(new Set(L.examples.map(x => x.de)).size === L.examples.length, id + ' örnekler tekrarsız');
  ok(L.contrasts.length >= 2 && L.contrasts.every(c => c.items.length >= 2 && c.items.every(x => NFC(x.de) && NFC(x.tr)) && NFC(c.explanationTr)), id + ' en az 2 karşılaştırma');
  ok(L.commonErrors.length >= 3 && L.commonErrors.every(e => NFC(e.wrong) && NFC(e.correct) && NFC(e.explanationTr) && e.wrong !== e.correct && (e.kind === undefined || ['style', 'context'].includes(e.kind))), id + ' en az 3 sık hata');
  ok(L.memoryAids.length >= 1 && L.memoryAids.every(m => NFC(m.textTr)), id + ' hafıza ipucu');
  ok((L.tables || []).every(tb => tb.head.length >= 2 && tb.rows.every(r => r.length === tb.head.length && r.every(NFC))), id + ' tablolar düzgün');
  ok(L.practice.length >= 12, id + ' en az 12 alıştırma');
  ok(new Set(L.practice.map(q => q.type)).size >= 5, id + ' en az 5 farklı soru türü');
  ok(L.production.length >= 2 && L.production.every(p => NFC(p.promptTr) && NFC(p.sampleDe) && NFC(p.sampleTr) && p.rubric.length >= 2 && ['speaking', 'writing'].includes(p.type)), id + ' en az 2 üretim görevi');
  ok(L.review.length >= 4 && L.review.every(r => NFC(r.frontTr) && NFC(r.backDe)), id + ' en az 4 tekrar kartı');
  ok(['recall', 'recognition', 'production', 'contrast'].every(k => L.review.some(r => r.kind === k)), id + ' tekrar: tanıma, hatırlama, üretim, karşılaştırma');
  { const deSet = new Set((JSON.stringify(L).match(/"de":"[^"]*"/g) || []).map(x => x.slice(6, -1).toLowerCase()));
    ok(L.review.every(r => !/[ışğŞĞİ]/.test(r.backDe.replace(/\b[A-ZÄÖÜÇŞ]\S*/g, '')) && !deSet.has(r.frontTr.toLowerCase())), id + ' tekrar kartı yönü: ön Türkçe, arka Almanca'); }
  ok(L.sourceRefs.length >= 1 && L.sourceRefs.every(s => s.sourceId && NFC(s.locator) && (s.checkedOn === null || /^\d{4}-\d{2}-\d{2}$/.test(s.checkedOn))), id + ' kaynak kaydı');
  ok(L.sourceRefs.every(s => s.checkedOn !== null || s.scope !== 'level_confirmed'), id + ' doğrulanmamış kaynak level_confirmed değil');
  ok(L.sourceRefs.every(s => !/^(rule|section|partial)_reference$/.test(s.scope) || (s.checkedOn && /^https:\/\/grammis\.ids-mannheim\.de\/systematische-grammatik\/\d+$/.test(s.url) && s.locator.includes(s.url))), id + ' kontrol edilmiş grammis atfı bağlantılı');
  ok(L.sourceRefs.every(s => s.scope !== 'external_reference' || ((['DUDEN', 'DWDS'].includes(s.sourceId) && /^https:\/\/www\.(duden|dwds)\.de\/\S+$/.test(s.url)) || (s.sourceId === 'REGELWERK' && /^https:\/\/grammis\.ids-mannheim\.de\/rechtschreibung\/\d+$/.test(s.url))) && s.checkedOn && s.locator.includes(s.url)), id + ' grammis dışı kaynak bağlantılı ve tarihli');
  for (const g of ['practice', 'production', 'review']) ok(new Set(L[g].map(x => x.id)).size === L[g].length && L[g].every(x => x.id.startsWith(id + '-')), id + ' ' + g + ' kimlikleri benzersiz ve konuya bağlı');
  for (const q of L.practice) {
    ok(!allQ.has(q.id), q.id + ' genel olarak benzersiz'); allQ.add(q.id);
    ok(TYPES.includes(q.type) && NFC(q.promptTr) && NFC(q.explanationTr), q.id + ' tür, soru ve açıklama');
    if (q.type === 'multiple_choice') {
      ok(q.options.length >= 2 && new Set(q.options.map(o => o.id)).size === q.options.length && new Set(q.options.map(o => o.text)).size === q.options.length, q.id + ' seçenek kimlikleri ve metinleri benzersiz');
      ok(q.correctOptionIds.length === 1 && q.options.some(o => o.id === q.correctOptionIds[0]), q.id + ' tek doğru seçenek mevcut');
      ok(Object.keys(q.optionFeedbackTr || {}).every(k => q.options.some(o => o.id === k) && !q.correctOptionIds.includes(k)), q.id + ' seçenek geribildirimleri yanlış seçeneklere');
      continue;
    }
    if (q.type === 'rewrite') { ok(q.sampleAnswers.length >= 1 && q.criteriaTr.length >= 2, q.id + ' açık uçlu: örnek ve ölçüt'); continue; }
    ok(Array.isArray(q.acceptedAnswers) && q.acceptedAnswers.length >= 1 && q.acceptedAnswers.every(NFC), q.id + ' acceptedAnswers boş değil');
    ok(new Set(q.acceptedAnswers.map(api.gkN1)).size === q.acceptedAnswers.length, q.id + ' kabul edilen cevaplar tekrarsız');
    if (q.type === 'gap_fill') ok((q.stemDe.match(/___/g) || []).length === 1, q.id + ' tek boşluk');
    if (['transform', 'error_correction'].includes(q.type)) ok(NFC(q.sourceDe), q.id + ' kaynak cümle');
    if (q.type === 'error_correction') ok(!q.acceptedAnswers.some(a => api.gkN1(a) === api.gkN1(q.sourceDe)), q.id + ' hatalı cümle doğru sayılmıyor');
    if (q.type === 'error_correction') ok(api.gkCheck(q, q.sourceDe).ok === 0, q.id + ' hatalı cümle değiştirilmeden yazılınca yanlış');
    if (q.type === 'translation') ok(NFC(q.sourceTr), q.id + ' Türkçe kaynak');
    if (q.type === 'word_order') {
      const bag = q.tokens.map(x => x.toLowerCase()).sort().join(' ');
      ok(q.acceptedAnswers.every(a => { let s = a; if (q.prefixDe) { if (!s.startsWith(q.prefixDe)) return false; s = s.slice(q.prefixDe.length); } return s.replace(/[.,!?]/g, ' ').trim().split(/\s+/).map(x => x.toLowerCase()).sort().join(' ') === bag; }), q.id + ' kelime kartlarıyla her doğru cevap kurulabiliyor');
    }
    // Uygulamadaki denetim: her kabul edilen cevap ve alternatif doğru sayılır; geribildirim anahtarları yanlış sayılır
    ok(q.acceptedAnswers.every(a => api.gkCheck(q, a).ok === 1 && !api.gkCheck(q, a).spell), q.id + ' anahtar cevaplar doğru');
    ok((q.acceptedAlternatives || []).every(x => { const r = api.gkCheck(q, x.answer); return r.ok === 1 && r.note === x.noteTr; }), q.id + ' alternatifler notla kabul');
    ok(Object.keys(q.wrongAnswerFeedbackTr || {}).every(k => { const r = api.gkCheck(q, k); return r.ok === 0 && r.fb === q.wrongAnswerFeedbackTr[k]; }), q.id + ' özel yanlış geribildirimi');
  }
}

// ZUM Deutsch Lernen'den uyarlanan ek alıştırmalar (L.zum): lisans/kaynak kaydı ve cevap anahtarı
let zumN = 0;
for (const f of files) {
  const L = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
  if (!L.zum) continue;
  ok(Array.isArray(L.zum) && L.zum.length >= 1, L.id + ' zum setleri dizi');
  const pIds = new Set(L.practice.map(q => q.id));
  for (const z of L.zum) {
    ok(z.source === 'ZUM Deutsch Lernen' && z.license === 'CC BY-SA 4.0' && NFC(z.titleDe) && z.authors.length >= 1 && z.authors.every(NFC), z.id + ' kaynak, eser adı, yazar, lisans');
    ok(/^https:\/\/apps\.zum\.de\/apps\/\d+$/.test(z.url) && /^https:\/\/deutsch-lernen\.zum\.de\/wiki\/\S+$/.test(z.pageUrl) && /^\d{4}-\d{2}-\d{2}$/.test(z.checkedOn), z.id + ' bağlantılar ve kontrol tarihi');
    ok(z.items.length >= 1, z.id + ' en az bir soru');
    for (const q of z.items) {
      zumN++;
      ok(q.id.startsWith(L.id + '-Z') && !pIds.has(q.id) && !allQ.has(q.id), q.id + ' kimlik benzersiz ve konuya bağlı'); allQ.add(q.id);
      ok(['gap_fill', 'multiple_choice'].includes(q.type) && NFC(q.promptTr) && NFC(q.explanationTr) && NFC(q.stemDe), q.id + ' tür, yönerge, cümle, açıklama');
      ok((q.stemDe.match(/___/g) || []).length === 1, q.id + ' tek boşluk');
      if (q.type === 'multiple_choice') {
        ok(q.options.length >= 2 && new Set(q.options.map(o => o.text)).size === q.options.length && q.correctOptionIds.length === 1 && q.options.some(o => o.id === q.correctOptionIds[0]), q.id + ' seçenekler ve tek doğru');
      } else {
        ok(q.acceptedAnswers.length >= 1 && q.acceptedAnswers.every(NFC) && q.acceptedAnswers.every(a => api.gkCheck(q, a).ok === 1 && !api.gkCheck(q, a).spell), q.id + ' anahtar cevaplar doğru');
      }
    }
  }
}
ok(zumN >= 1150, 'ZUM ek alıştırmaları (' + zumN + ')');

// Cevap denetimi politikası (§11): NFC, boşluk, sondaki nokta; harf/umlaut/virgül farkı yazım notu; gramer hatası yanlış
const Q = { type: 'translation', acceptedAnswers: ['Ich koche zu Hause, um Geld zu sparen.'], wrongAnswerFeedbackTr: {} };
const C = s => api.gkCheck(Q, s);
ok(C('Ich koche zu Hause, um Geld zu sparen').ok === 1 && !C('Ich koche zu Hause, um Geld zu sparen').spell, 'sondaki nokta gerekmez');
ok(C('  Ich  koche zu Hause ,  um Geld zu sparen. ').ok === 1 && !C('  Ich  koche zu Hause ,  um Geld zu sparen. ').spell, 'fazla boşluk normalleşir');
ok(C('Ich koche zu Hause um Geld zu sparen.').spell === true, 'eksik virgül: doğru + yazım notu');
ok(C('ich koche zu hause, um geld zu sparen').spell === true, 'küçük harf: doğru + yazım notu (otomatik küçültme sessizce yapılmaz)');
ok(C('Ich koche zu Hause, um Geld sparen.').ok === 0, 'gramer hatası (zu eksik) yanlış');
const U = { type: 'gap_fill', stemDe: 'Ich danke ___ Hilfe.', acceptedAnswers: ['für die'] };
ok(api.gkCheck(U, 'fuer die').ok === 1 && api.gkCheck(U, 'fuer die').spell === true, 'ue klavye alternatifi kabul + standart yazım notu');
ok(api.gkCheck(U, 'fu\u0308r die').ok === 1 && !api.gkCheck(U, 'fu\u0308r die').spell, 'ayrışık (NFD) ü, NFC ile aynı sayılır');
ok(api.gkCheck({ type: 'gap_fill', stemDe: 'Das ist ___ Straße.', acceptedAnswers: ['die'] }, 'die').ok === 1, 'ß içeren cümlede boşluk doldurma');
// Virgül sıkı sorular (commaStrict) ve değiştirilmeden yazılan hatalı cümle
const KS = { type: 'translation', commaStrict: true, acceptedAnswers: ['Ich glaube, dass er kommt.'] };
ok(api.gkCheck(KS, 'Ich glaube dass er kommt.').ok === 0 && api.gkCheck(KS, 'Ich glaube dass er kommt.').fb === api.GK_KOMMA, 'commaStrict: eksik virgül yanlış');
ok(api.gkCheck(KS, 'Ich glaube, dass, er kommt').ok === 0, 'commaStrict: fazla virgül yanlış');
ok(api.gkCheck(KS, 'ich glaube, dass er kommt').ok === 1 && api.gkCheck(KS, 'ich glaube, dass er kommt').spell === true, 'commaStrict: harf farkı yine yazım notu');
const EC = { type: 'error_correction', sourceDe: 'Ich glaube dass er kommt.', acceptedAnswers: ['Ich glaube, dass er kommt.'] };
ok(api.gkCheck(EC, 'Ich glaube dass er kommt').ok === 0 && api.gkCheck(EC, 'Ich glaube dass er kommt').fb === api.GK_AYNI, 'hatalı cümle aynen yazılınca yanlış');
ok(api.gkCheck(EC, 'Ich glaube, dass er kommt').ok === 1, 'düzeltilmiş cümle doğru');
// Sie/sie (siz ↔ o/onlar), Ihr/ihr, Ihnen/ihnen: cümle başı dışında yalnız harf büyüklüğü farkı anlamı değiştirir → yanlış
const SI = { type: 'translation', acceptedAnswers: ['Wie heißen Sie?'] };
ok(api.gkCheck(SI, 'Wie heißen sie?').ok === 0 && api.gkCheck(SI, 'Wie heißen sie?').fb === api.GK_SIE, 'resmî Sie yerine sie: yanlış + açıklama');
ok(api.gkCheck(SI, 'wie heißen Sie').ok === 1 && api.gkCheck(SI, 'wie heißen Sie').spell === true, 'cümle başı küçük harf: doğru + yazım notu');
ok(api.gkCheck({ type: 'gap_fill', stemDe: 'Maria und ___ Mann kommen.', acceptedAnswers: ['ihr'] }, 'Ihr').ok === 0, 'ihr (onun) yerine Ihr (sizin): yanlış');
ok(api.gkCheck({ type: 'translation', acceptedAnswers: ['Sie kommen aus Polen.'] }, 'sie kommen aus Polen.').ok === 1, 'cümle başındaki Sie/sie belirsiz: yazım notu');
ok(api.gkCheck({ type: 'translation', acceptedAnswers: ['Ich danke Ihnen.'] }, 'ich danke ihnen').ok === 0, 'Ihnen yerine ihnen: yanlış');
ok(api.gkCheck({ type: 'translation', acceptedAnswers: ['Hast du Zeit? – Ja. Sie auch?'] }, 'Hast du Zeit? – Ja. sie auch?').ok === 1, 'nokta/tire sonrası cümle başı: yazım notu');
// Giriş, cümle şeması ve "fiilin yeri" soruları (Faz 3; giris_sema.txt → gramerdersler_<seviye>.js)
{
  const c = { window: {} }; for (const lv of ['a1', 'a2', 'b1', 'b2', 'c1']) vm.runInNewContext(fs.readFileSync(path.join(ROOT, `gramerdersler_${lv}.js`), 'utf8'), c);
  const D = c.window.GRAMER_DERSLER, cut = (a, b) => { const i = html.indexOf(a); assert.ok(i >= 0, a); return html.slice(i, html.indexOf(b, i)); };
  const f = new Function('S', cut('const gkFiil = L =>', '\nconst gkZum') + cut('const gkHizli =', '\nconst gkModHtml') + cut('function gkHizliSec', '\nconst GK_ROL') + cut('const GK_ROL', '\n') + cut('const gkRolAd', ' // ') + ';return { gkFiil, gkHizliSec, GK_ROL, gkRolAd };')({ settings: {} });
  ok(Object.keys(D).length === 144, '144 ders'); const ids = new Set(), giris = new Set();
  for (const L of Object.values(D)) {
    ok(NFC(L.intro.sceneTr) && NFC(L.intro.de) && NFC(L.intro.tr) && !L.examples.some(x => x.de === L.intro.de), L.id + ' günlük hayat girişi örneklerden ayrı'); giris.add(L.intro.de);
    ok(L.schema.length >= 2 && new Set(L.schema.map(x => x.ex)).size === L.schema.length, L.id + ' en az 2 şema, farklı örnekler');
    for (const x of L.schema) { ok(x.parts.map(q => q[1]).join(' ').replace(/ ,/g, ',') === L.examples[x.ex].de && x.parts.every(([k, t, e]) => k === 'o' || (f.GK_ROL[k] && f.gkRolAd(k, e).includes(f.GK_ROL[k]))), L.id + ' şema örnekle aynı, renkli öğe etiketli: ' + x.titleTr); }
    for (const q of f.gkFiil(L)) {
      ok(/^[A-C][12]-\d\d-V\d\d$/.test(q.id) && !ids.has(q.id) && !allQ.has(q.id), q.id + ' kimlik benzersiz'); ids.add(q.id);
      const n = q.seg.length, dz = s => s.replace(/[.,;:!?]/g, '').replace(/\s+/g, ' ').trim(), kur = i => dz([...q.seg.slice(0, i), q.fiil, ...q.seg.slice(i)].join(' '));
      ok(n >= 2 && q.dogru >= 1 && q.dogru <= n && kur(q.dogru) === dz(q.acceptedAnswers[0]), q.id + ' doğru yer örnek cümleyi veriyor');
      ok(Array.from({ length: n + 1 }, (_, i) => i).filter(i => kur(i) === dz(q.acceptedAnswers[0])).length === 1, q.id + ' tek doğru yer');
    }
    // Hızlı mod: 5 farklı soru; hepsi çözülünce sıra yanlışlarda
    const a = f.gkHizliSec(L, { r: {} }); ok(a.length === 5 && new Set(a).size === 5, L.id + ' hızlı mod 5 soru');
    const r = Object.fromEntries(L.practice.map(q => [q.id, 1])); const y = L.practice.find(q => q.type !== 'rewrite').id; r[y] = 0; for (const q of f.gkFiil(L)) r[q.id] = 1;
    ok(f.gkHizliSec(L, { r }).slice(0, 2).includes(y), L.id + ' hızlı mod yanlışı öne alıyor');
    { const st = { r: {} }; let tur = 0; while (tur++ < 9 && L.practice.some(q => q.type !== 'rewrite' && !(q.id in st.r))) for (const id of f.gkHizliSec(L, st)) st.r[id] = 1; ok(tur <= 5, L.id + ' hızlı modla bütün alıştırmalar bitirilebiliyor'); }
  }
  ok(giris.size === 144, 'girişler tekrarsız'); ok(ids.size >= 140, 'fiil yeri soruları: ' + ids.size);
  ok(['weil', 'denn', 'deshalb'].every(b => D['B1-24'].schema.some(x => x.v != null && x.parts.some(q => q[0] === 'c' && q[1] === b))), 'weil, denn, deshalb: fiilin yeri şemada ve soruda');
}

console.log(n + ' kontrol · Bütün testler geçti');
