// hikaye-pilot/*.json dosyalarından uygulamanın yüklediği hikayepilot.js dosyasını üretir.
// Çalıştırma: node tools/pilot_build.js  (JSON içeriği değiştirilmez; görsel promptları uygulamaya alınmaz)
// Sıra: önce node tools/soru_bankasi_build.js (bankadaki kimlikler), sonra bu araç.
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', 'hikaye-pilot'), out = [];
// Boşluk doldurma ve çeviri soruları merkezî soru bankasına bağlıdır (soru-bankasi/kaynak/*.json, "ithal" alanı):
// uygulama metni sorubankasi.js'den okur; burada yalnız banka kimliği (sb) yazılır.
const SBK = {};
for (const f of fs.readdirSync(path.join(__dirname, '..', 'soru-bankasi', 'kaynak'))) for (const e of JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'soru-bankasi', 'kaynak', f), 'utf8'))) if (e.ithal) SBK[e.ithal.replace(/^hikaye-pilot:/, '')] = e.id;
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) {
  const d = JSON.parse(fs.readFileSync(path.join(R, `stories_${lv}.json`), 'utf8'));
  for (const s of d.stories) {
    const ak = Object.fromEntries(s.answer_key.map(a => [a.exercise_id, a]));
    out.push({
      id: s.id, lv: s.level, t: s.title_de, tt: s.title_tr, cat: s.category_tr, ct: s.content_type, note: s.content_notice_tr,
      s: s.sentences.map(x => [x.de, x.tr, x.analysis_tr]),
      v: s.vocabulary.map(x => [x.headword_de, x.forms_de || '', x.meaning_tr]),
      m: s.mnemonics.map(x => [x.term_de, x.association_tr, x.notice_tr]),
      g: s.grammar.map(x => [x.topic_tr, x.rule_tr, x.example_de]),
      x: s.exercises.map(e => { const a = ak[e.id] || {}, o = { id: e.id, ty: e.type, q: e.prompt_de || e.prompt_tr };
        if (e.type === 'multiple_choice') { o.o = e.options.map(x => x.text_de); o.a = a.answer_de; }
        if (e.type === 'true_false') { o.b = a.correct_boolean; o.why = a.answer_de; }
        if (e.type === 'gap_fill' || e.type === 'translation') { if (!SBK[e.id]) throw new Error(e.id + ': soru bankasında yok'); delete o.q; o.sb = SBK[e.id]; }
        if (a.evidence_sentence_ids) o.ev = a.evidence_sentence_ids.map(i => +i.slice(-2) - 1);
        return o; }),
      p: s.speaking.map(x => [x.prompt_de, x.prompt_tr, x.sample_answer_de]),
      f: s.fact_checks.map(f => ({ pub: f.source.publisher, title: f.source.title, url: f.source.url, sec: f.source.section, on: f.source.verified_on, si: f.sentence_ids.map(i => +i.slice(-2) - 1), scope: f.scope_tr }))
    });
  }
}
const js = `// OTOMATİK ÜRETİLDİ: node tools/pilot_build.js — elle düzenleme; kaynak hikaye-pilot/*.json\nwindow.PILOT_STORIES = ${JSON.stringify(out)};\n`;
fs.writeFileSync(path.join(__dirname, '..', 'hikayepilot.js'), js);
console.log('hikayepilot.js', out.length, 'hikaye', Math.round(js.length / 1024) + ' KB');
require('./hikaye_dizin.js');
