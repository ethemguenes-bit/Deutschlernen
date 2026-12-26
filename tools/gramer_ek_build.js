#!/usr/bin/env node
// Ek gramer pratikleri (özgün A1–B1 paketi) — doğrulama ve derleme.
// Kaynak: gramer-ek/kaynak/Satzheft_A1_B1_Gramer_80_Konu.json (değiştirilmeden saklanır)
//         gramer-ek/eslesme.json (paket dersi → gramerkatalog konusu), gramer-ek/duzeltmeler.json (kayıtlı düzeltmeler)
// Çıktı:  gramerekdizin.js (hemen yüklenir: başlıklar, modüller, konu eşlemesi) ve
//         gramerekveri.js (ilk ek ders açılınca yüklenir: anlatım, tablolar, örnekler, alıştırmalar).
// Kimlikler paketin shg_… kimlikleridir; derleme deterministiktir, aynı paket yeniden derlenince aynı dosyalar çıkar.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const SRC = 'gramer-ek/kaynak/Satzheft_A1_B1_Gramer_80_Konu.json';
const d = JSON.parse(rd(SRC)), map = JSON.parse(rd('gramer-ek/eslesme.json')).dersler, fixes = JSON.parse(rd('gramer-ek/duzeltmeler.json')).duzeltmeler;
const errs = []; const need = (c, m) => { if (!c) errs.push(m); };

// --- paketin kendi bütünlük kuralları (validate_satzheft_grammar.py ile aynı) ---
need(d.schemaVersion === '1.0.0', 'schemaVersion 1.0.0 değil');
need(d.datasetId === 'satzheft_grammar_original_a1_b1_v1', 'beklenmeyen datasetId: ' + d.datasetId);
const LV = ['A1', 'A2', 'B1'], seen = new Set(), tks = new Set(), cnt = { A1: 0, A2: 0, B1: 0, sc: 0, fix: 0, tab: 0 }, byId = {};
const uniq = (id, w) => { need(id && !seen.has(id), 'yinelenen/boş kimlik: ' + id + ' (' + w + ')'); seen.add(id); };
const str = s => typeof s === 'string' && s.trim().length > 0;
for (const l of d.lessons) {
  uniq(l.id, 'ders'); byId[l.id] = l; need(!tks.has(l.topicKey), 'yinelenen topicKey ' + l.topicKey); tks.add(l.topicKey);
  need(LV.includes(l.level), l.id + ' seviye'); cnt[l.level]++;
  for (const k of ['titleTr', 'titleDe', 'learningObjectiveTr', 'explanationTr', 'ruleSummaryTr', 'moduleId', 'reviewStatus']) need(str(l[k]), l.id + ' boş ' + k);
  need(l.reviewStatus === 'ai_generated_pending_teacher_review', l.id + ' reviewStatus');
  need(l.examples.length === 2, l.id + ' 2 örnek değil');
  l.examples.forEach(e => { uniq(e.id, 'örnek'); need(str(e.de) && str(e.tr), e.id + ' boş örnek'); });
  need(l.exercises.length === 4 && l.exercises.slice(0, 3).every(x => x.type === 'single_choice') && l.exercises[3].type === 'sentence_correction', l.id + ' alıştırma düzeni (3 single_choice + 1 sentence_correction)');
  for (const x of l.exercises) {
    uniq(x.id, 'alıştırma'); need(str(x.promptDe) && str(x.instructionTr) && str(x.explanationTr), x.id + ' boş alan');
    if (x.type === 'single_choice') {
      cnt.sc++; need(x.promptDe.split('___').length === 2, x.id + ' tek ___ yok');
      const ids = x.options.map(o => o.id).sort().join(), tx = new Set(x.options.map(o => o.text));
      need(ids === 'o1,o2,o3' && tx.size === 3, x.id + ' seçenekler');
      const ok = x.options.filter(o => o.id === x.correctOptionId); need(ok.length === 1 && ok[0].text === x.correctAnswer, x.id + ' doğru seçenek/metin uyuşmuyor');
    } else {
      cnt.fix++; need(str(x.referenceAnswerDe) && x.referenceAnswerDe !== x.promptDe && x.allowEquivalentAnswers === true, x.id + ' cümle düzeltme alanları');
    }
  }
  const cm = l.commonMistake, q4 = l.exercises[3];
  need(cm && cm.incorrectDe === q4.promptDe && cm.correctDe === q4.referenceAnswerDe && str(cm.reasonTr), l.id + ' commonMistake 4. alıştırmayla aynı değil');
  uniq(l.speakingTask.id, 'konuşma'); need(str(l.speakingTask.instructionTr) && l.speakingTask.targetTopicKey === l.topicKey, l.id + ' konuşma görevi');
  for (const t of l.tables) { cnt.tab++; need(str(t.titleTr) && t.columns.length >= 2 && t.rows.length && t.rows.every(r => r.length === t.columns.length && r.every(str)), l.id + ' tablo: ' + t.titleTr); }
}
need(d.lessons.length === 80 && cnt.sc === 240 && cnt.fix === 80 && cnt.tab === 35, 'sayılar: ' + JSON.stringify(cnt));
const assigned = [];
for (const m of d.modules) {
  need(LV.includes(m.level) && str(m.titleTr), m.id + ' modül');
  m.lessonIds.forEach((id, i) => { const l = byId[id]; need(l && l.moduleId === m.id && l.level === m.level && l.orderInModule === i + 1, m.id + ' → ' + id + ' modül/sıra'); assigned.push(id); });
}
need(JSON.stringify(assigned) === JSON.stringify(d.lessons.map(l => l.id)), 'modül sırası ders sırasıyla aynı değil');
const st = d.statistics; need(st.lessonCount === 80 && st.totalExercises === 320 && st.examples === 160 && st.speakingTasks === 80 && st.grammarTables === 35, 'statistics');

// --- eşleme: her ders bir kez, konular gramerkatalog'da var ---
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(rd('gramerkatalog.js'), ctx);
const GK = Object.fromEntries(ctx.window.GRAMER_KATALOG.topics.map(t => [t.id, t]));
need(JSON.stringify(Object.keys(map)) === JSON.stringify(d.lessons.map(l => l.id)), 'eslesme.json bütün dersleri kaynak sırasıyla içermeli');
for (const [id, e] of Object.entries(map)) {
  need(['eslesen', 'kismi', 'yeni'].includes(e.tur), id + ' eşleme türü');
  need(Array.isArray(e.konular) && (e.tur === 'yeni' || e.konular.length > 0) && e.konular.every(k => GK[k]), id + ' eşleme konuları: ' + e.konular);
  need(new Set(e.konular).size === e.konular.length, id + ' yinelenen konu');
}

// --- kayıtlı düzeltmeler (eski değer birebir tutmalı) ---
const L = JSON.parse(JSON.stringify(d.lessons)), find = {};
L.forEach(l => { find[l.id] = l; l.examples.forEach(e => (find[e.id] = e)); l.exercises.forEach(x => (find[x.id] = x)); });
const fixLog = {};
for (const f of fixes) {
  const o = find[f.id];
  need(o && o[f.alan] === f.eski, 'düzeltme eşleşmiyor: ' + f.id + '.' + f.alan);
  need(str(f.yeni) && f.yeni !== f.eski && str(f.neden), 'düzeltme eksik: ' + f.id);
  if (o) o[f.alan] = f.yeni;
  const lid = L.find(l => l.id === f.id || f.id.startsWith(l.id + '_')).id;
  (fixLog[lid] = fixLog[lid] || []).push({ id: f.id, alan: f.alan, eski: f.eski, yeni: f.yeni, neden: f.neden });
}
// commonMistake 4. alıştırmanın aynısıdır: alıştırma düzeltilirse onu da izler
L.forEach(l => { l.commonMistake.incorrectDe = l.exercises[3].promptDe; l.commonMistake.correctDe = l.exercises[3].referenceAnswerDe; });

if (errs.length) { console.error('GRAMER EK PAKETİ HATALI:\n  ' + errs.join('\n  ')); process.exit(1); }

// --- çıktı ---
const head = '// OTOMATİK ÜRETİLDİ: node tools/gramer_ek_build.js — kaynak ' + SRC + ' + gramer-ek/eslesme.json + gramer-ek/duzeltmeler.json\n';
const byTopic = {};
for (const [id, e] of Object.entries(map)) e.konular.forEach(k => (byTopic[k] = byTopic[k] || []).push(id));
const dizin = {
  id: d.datasetId, sv: d.schemaVersion, title: d.titleTr, n: L.length,
  mods: d.modules.map(m => ({ id: m.id, lv: m.level, tr: m.titleTr, ids: m.lessonIds })),
  les: Object.fromEntries(L.map(l => [l.id, { lv: l.level, tr: l.titleTr, de: l.titleDe, tur: map[l.id].tur, k: map[l.id].konular }])),
  byTopic
};
const veri = {
  id: d.datasetId, sv: d.schemaVersion, prov: d.provenance,
  les: Object.fromEntries(L.map(l => [l.id, {
    lv: l.level, tk: l.topicKey, tr: l.titleTr, de: l.titleDe, obj: l.learningObjectiveTr, exp: l.explanationTr, rule: l.ruleSummaryTr,
    tables: l.tables.map(t => ({ tr: t.titleTr, cols: t.columns, rows: t.rows })),
    ex: l.examples.map(e => ({ id: e.id, de: e.de, tr: e.tr })),
    cm: l.commonMistake, sp: { id: l.speakingTask.id, tr: l.speakingTask.instructionTr },
    q: l.exercises.map(x => x.type === 'single_choice'
      ? { id: x.id, t: 'sc', p: x.promptDe, i: x.instructionTr, o: x.options.map(o => [o.id, o.text]), a: x.correctOptionId, e: x.explanationTr }
      : { id: x.id, t: 'fix', p: x.promptDe, i: x.instructionTr, ref: x.referenceAnswerDe, e: x.explanationTr }),
    rs: l.reviewStatus, fix: fixLog[l.id] || []
  }]))
};
fs.writeFileSync(path.join(ROOT, 'gramerekdizin.js'), head + 'window.GEK_DIZIN = ' + JSON.stringify(dizin) + ';\n');
fs.writeFileSync(path.join(ROOT, 'gramerekveri.js'), head + 'window.GEK_VERI = ' + JSON.stringify(veri) + ';\n');
const kb = f => Math.round(fs.statSync(path.join(ROOT, f)).size / 1024);
const t = Object.values(map).reduce((a, e) => (a[e.tur]++, a), { eslesen: 0, kismi: 0, yeni: 0 });
console.log(`Ek gramer: ${L.length} ders (A1 ${cnt.A1} · A2 ${cnt.A2} · B1 ${cnt.B1}) · 320 alıştırma · ${fixes.length} kayıtlı düzeltme · eşleşen ${t.eslesen}, kısmi ${t.kismi}, yeni ${t.yeni} · gramerekdizin.js ${kb('gramerekdizin.js')} KB · gramerekveri.js ${kb('gramerekveri.js')} KB`);
