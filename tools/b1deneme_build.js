// B1 deneme sınavları: node tools/b1deneme_build.js
// Kaynak: b1deneme/kaynak/*.json (paket JSON'u, değiştirilmeden) + b1deneme/kaynak/duzeltmeler.json (ek kararlar).
// Çıktı (elle düzenleme):
//   b1denemeveri.js    → window.B1D_EXAMS: aday görünümü (görev, metin, seçenek, dinleme ayarı). Cevap, açıklama, dinleme metni ve örnek cevap YOK.
//   b1denemeanahtar.js → window.B1D_KEY: cevaplar, Türkçe açıklamalar, dinleme senaryoları, örnek cevaplar. Uygulama bunu yalnız
//                        dinleme çalınırken ve sonuç ekranında yükler. Aynı cihazda durduğu için güvenli/sızdırmaz bir sınav değildir;
//                        yalnız öğrenme ve pratik amaçlıdır.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), K = path.join(ROOT, 'b1deneme', 'kaynak');
const FIX = JSON.parse(fs.readFileSync(path.join(K, 'duzeltmeler.json'), 'utf8'));
const IMG = { 'sprechbild_reparatur.png': 'img/sinav/b1d01-sprechbild-reparatur.webp' };
const OBJ = ['single_choice', 'true_false', 'yes_no', 'matching'];
const err = [];
const must = (c, m) => { if (!c) err.push(m); };

function build(file) {
  const d = JSON.parse(fs.readFileSync(path.join(K, file), 'utf8')), fx = FIX[d.exam_id] || {};
  const ids = new Set(), key = { answers: {}, also: {}, also_note: {}, expl: {}, tracks: {}, models: {} };
  const uniq = id => { must(id && !ids.has(id), `${d.exam_id}: kimlik tekrarı ya da boş: ${id}`); ids.add(id); };
  let nObj = 0, nTask = 0, nTrack = 0;
  const sections = d.sections.map(s => {
    uniq(s.id);
    const out = { id: s.id, title_de: s.title_de, min: s.recommended_minutes, max: s.max_raw_points, parts: [] };
    let raw = 0;
    for (const p of s.parts) {
      uniq(p.id);
      const P = { id: p.id, title_de: p.title_de, instructions_de: p.instructions_de };
      if (p.questions) {
        const stim = new Set();
        P.stimuli = (p.stimuli || []).map(x => { uniq(x.id); stim.add(x.id); return { id: x.id, title_de: x.title_de || '', text_de: x.text_de || '' }; });
        P.tracks = (p.tracks || []).map(t => {
          uniq(t.id); stim.add(t.id); nTrack++;
          must(Array.isArray(t.speech_segments) && t.speech_segments.length, `${t.id}: speech_segments yok`);
          for (const k of ['max_plays', 'preview_seconds', 'repeat_pause_seconds', 'post_seconds']) must(Number.isFinite(t[k]) && t[k] >= 0, `${t.id}: ${k} yok`);
          must(t.max_plays >= 1, `${t.id}: max_plays < 1`);
          key.tracks[t.id] = t.speech_segments.map(g => ({ speaker: g.speaker, text_de: g.text_de }));
          const sp = [...new Set(t.speech_segments.map(g => g.speaker))];
          return { id: t.id, title_de: t.title_de, max_plays: t.max_plays, preview_seconds: t.preview_seconds, repeat_pause_seconds: t.repeat_pause_seconds, post_seconds: t.post_seconds,
            speakers: sp, gender: (fx.speakers || {})[t.id] || {}, names: (fx.speaker_names || {})[t.id] || {}, segments: t.speech_segments.length,
            words: t.speech_segments.reduce((a, g) => a + g.text_de.split(/\s+/).length, 0) };
        });
        P.questions = p.questions.map(q => {
          uniq(q.id); nObj++;
          must(OBJ.includes(q.type), `${q.id}: bilinmeyen tür ${q.type}`);
          const oid = q.options.map(o => o.id);
          must(new Set(oid).size === oid.length, `${q.id}: seçenek kimliği tekrarı`);
          must(oid.includes(q.answer_id), `${q.id}: cevap ${q.answer_id} seçeneklerde yok`);
          must(stim.has(q.stimulus_id), `${q.id}: stimulus ${q.stimulus_id} bu parçada yok`);
          must(q.points === 1, `${q.id}: puan 1 değil`);
          if (q.type === 'true_false') must(oid.join() === 'r,f', `${q.id}: richtig/falsch seçenekleri`);
          if (q.type === 'yes_no') must(oid.join() === 'j,n', `${q.id}: ja/nein seçenekleri`);
          key.answers[q.id] = q.answer_id; key.expl[q.id] = q.explanation_tr;
          const al = (fx.also_accept || {})[q.id];
          if (al) { al.ids.forEach(a => must(oid.includes(a) && a !== q.answer_id, `${q.id}: ek doğru ${a} geçersiz`)); key.also[q.id] = al.ids; key.also_note[q.id] = al.note_tr; }
          raw += q.points;
          return { id: q.id, type: q.type, prompt_de: q.prompt_de, options: q.options.map(o => ({ id: o.id, text_de: o.text_de })), stimulus_id: q.stimulus_id };
        });
        // Eşleştirme: aynı parçadaki bütün sorular aynı seçenek listesini paylaşmalı; X birden çok kez kullanılabilir.
        const M = P.questions.filter(q => q.type === 'matching');
        if (M.length) {
          must(M.length === P.questions.length, `${p.id}: karışık eşleştirme parçası`);
          const o0 = JSON.stringify(M[0].options);
          M.forEach(q => must(JSON.stringify(q.options) === o0, `${q.id}: eşleştirme seçenekleri parçada farklı`));
          const used = M.map(q => key.answers[q.id]).filter(a => a !== 'x');
          must(new Set(used).size === used.length, `${p.id}: cevap anahtarında bir seçenek iki kez kullanılmış`);
          P.matching = true;
        }
      }
      if (p.tasks) {
        P.manual = true;
        P.tasks = p.tasks.map(t => {
          uniq(t.id); nTask++; raw += t.max_points;
          key.models[t.id] = { model_de: t.model_de, followup_de: t.model_followup_de || '' };
          const T = { id: t.id, title_de: t.title_de, prompt_de: t.prompt_de, max: t.max_points, words: t.suggested_words, minutes: t.suggested_minutes };
          if (t.image_ref) { must(IMG[t.image_ref] && fs.existsSync(path.join(ROOT, IMG[t.image_ref])), `${t.id}: görsel ${t.image_ref} yerel dizinde yok`); T.image = IMG[t.image_ref]; T.image_ref = t.image_ref; T.image_alt_de = t.image_alt_de; }
          return T;
        });
        P.rubric = p.rubric; P.bands = p.rubric_band_factors.map(b => ({ id: b.id, factor: b.factor, description_tr: b.description_tr }));
        if (s.id === 'schreiben') for (const T of P.tasks) {
          const k = T.max === 40 ? 'max_for_40' : T.max === 20 ? 'max_for_20' : null;
          must(k && p.rubric.reduce((a, r) => a + r[k], 0) === T.max, `${T.id}: rubrik toplamı ${T.max} değil`);
        }
        if (s.id === 'sprechen') must(Math.abs(p.rubric.reduce((a, r) => a + r.weight, 0) - 1) < 1e-9, 'Sprechen ağırlıkları toplamı 1 değil');
      }
      out.parts.push(P);
    }
    must(raw === s.max_raw_points, `${s.id}: puan toplamı ${raw}, beklenen ${s.max_raw_points}`);
    return out;
  });
  must(nObj === d.counts.objective_questions, `nesnel soru ${nObj} ≠ ${d.counts.objective_questions}`);
  must(nObj + nTask === d.counts.total, `toplam görev ${nObj + nTask} ≠ ${d.counts.total}`);
  must(nTrack === d.counts.listening_tracks, `track ${nTrack} ≠ ${d.counts.listening_tracks}`);
  must(sections.map(s => s.id).join() === 'lesen,sprachbausteine,hoeren,schreiben,sprechen', 'bölüm sırası');
  const exam = { id: d.exam_id, file: file, title: d.title, edition: d.edition, level: d.level, ad_tr: 'Satzheft B1 · Deneme 01 (özgün karma)',
    notice_de: d.notice_de, notice_tr: d.notice_tr, source_policy: d.source_policy, format_sources: d.format_sources, format_profile: d.format_profile,
    content_review: d.content_review, audio: d.audio, scoring: d.scoring, counts: d.counts, sections };
  return { exam, key: [d.exam_id, key] };
}

const files = fs.readdirSync(K).filter(f => /^Satzheft_B1_Deneme_\d+\.json$/.test(f)).sort();
const all = files.map(build);
if (err.length) { console.error('HATA:\n' + err.join('\n')); process.exit(1); }
const head = '// OTOMATİK ÜRETİLDİ: node tools/b1deneme_build.js — elle düzenleme; kaynak b1deneme/kaynak/*.json\n';
fs.writeFileSync(path.join(ROOT, 'b1denemeveri.js'), head + '// Aday görünümü: cevaplar, açıklamalar ve dinleme metinleri bu dosyada yok (b1denemeanahtar.js).\nwindow.B1D_EXAMS = ' + JSON.stringify(all.map(x => x.exam)) + ';\n');
fs.writeFileSync(path.join(ROOT, 'b1denemeanahtar.js'), head + '// Cevap anahtarı ve dinleme senaryoları. Yalnız dinleme sırasında ve sonuç ekranında yüklenir. Cihazda durduğu için güvenli bir sınav değildir; öğrenme ve pratik amaçlıdır.\nwindow.B1D_KEY = ' + JSON.stringify(Object.fromEntries(all.map(x => x.key))) + ';\n');
const kb = f => Math.round(fs.statSync(path.join(ROOT, f)).size / 1024);
console.log(`B1 denemeleri: ${all.length} sınav · ${all.map(x => x.exam.counts.total + ' görev').join(', ')} · b1denemeveri.js ${kb('b1denemeveri.js')} KB · b1denemeanahtar.js ${kb('b1denemeanahtar.js')} KB`);
