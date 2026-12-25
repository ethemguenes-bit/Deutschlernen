// Merkezi soru bankası: soru-bankasi/kaynak/*.json + konular.json → sorudizin.js, sorubankasi.js, soru-bankasi/ISTATISTIK.md
// Çalıştırma: node tools/soru_bankasi_build.js   (hata varsa dosya yazmaz, çıkış kodu 1)
//
// sorudizin.js   hemen yüklenir (küçük): konu listesi, her konunun soru kimlikleri, müfredat konusu → kimlikler, eski kimlik → yeni kimlik.
// sorubankasi.js gerektiğinde yüklenir: soru metinleri. Kısa dersler, hikâyeler, Wegweiser mini testleri ve Soru bankası buradan okur.
// Pilot hikâyelerin boşluk/çeviri soruları "ithal" alanıyla hikaye-pilot/*.json paketinden okunur (metin bir kez saklanır).
// Tam gramer derslerinin alıştırmaları ders dosyalarında kalır; dizine yalnız konu başına sayıları yazılır.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SB = path.join(ROOT, 'soru-bankasi');
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'], TIPLER = ['mc', 'gap', 'order', 'tr_de', 'fix', 'don'];
const TIP_AD = { mc: 'çoktan seçmeli', gap: 'boşluk doldurma (yazarak)', order: 'cümle kurma', tr_de: 'Türkçeden Almancaya çeviri', fix: 'hata düzeltme (tam cümle)', don: 'dönüştürme (tam cümle)' };
const errs = [], warn = [];
const err = (id, m) => errs.push(`${id}: ${m}`);

const K = (() => { const w = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'gramerkatalog.js'), 'utf8'))(w); return w.GRAMER_KATALOG; })();
const GK = Object.fromEntries(K.topics.map(t => [t.id, t]));
const KON = JSON.parse(fs.readFileSync(path.join(SB, 'konular.json'), 'utf8'));
const ALT = Object.fromEntries(KON.konular.map(k => [k.id, k]));
for (const k of KON.konular) { if (!GK[k.gk]) err(k.id, 'konu eşlemesi yok: ' + k.gk); for (const g of k.gk2) if (!GK[g]) err(k.id, 'ilgili konu yok: ' + g); if (!KON.gruplar.includes(k.g)) err(k.id, 'grup yok: ' + k.g); }

// Pilot paketi (ithal edilen sorular)
const PIL = {};
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) {
  const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'hikaye-pilot', `stories_${lv}.json`), 'utf8'));
  for (const s of d.stories) { const ak = Object.fromEntries(s.answer_key.map(a => [a.exercise_id, a]));
    for (const e of s.exercises) { const a = ak[e.id] || {}; PIL[e.id] = { ty: e.type, q: e.prompt_de || e.prompt_tr, a: e.type === 'gap_fill' ? a.accepted_answers_de : e.type === 'translation' ? [a.model_answer_de] : null, not: a.guidance_tr }; } }
}

const n1 = s => String(s).normalize('NFC').replace(/\s+/g, ' ').trim();
const all = [], ids = new Set();
for (const lv of LEVELS) {
  const f = path.join(SB, 'kaynak', lv + '.json'); if (!fs.existsSync(f)) continue;
  let L; try { L = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { err(lv + '.json', 'JSON okunamadı: ' + e.message); continue; }
  for (const e of L) {
    const id = e.id || '(kimliksiz)';
    if (!/^SB-\d{5}$/.test(id)) err(id, 'kimlik biçimi SB-00000 olmalı');
    if (ids.has(id)) err(id, 'kimlik iki kez kullanılmış'); ids.add(id);
    if (e.lv !== lv) err(id, `seviye ${e.lv}, dosya ${lv}`);
    if (!GK[e.gk]) err(id, 'müfredat konusu yok: ' + e.gk);
    if (e.alt && !ALT[e.alt]) err(id, 'alt konu yok: ' + e.alt);
    if (!TIPLER.includes(e.tip)) err(id, 'tip: ' + e.tip);
    if (![1, 2, 3].includes(e.zor)) err(id, 'zorluk 1–3 olmalı');
    if (!n1(e.acik || '')) err(id, 'Türkçe açıklama yok');
    let q = e.q, a = e.a, not;
    if (e.ithal) {
      const p = PIL[e.ithal.replace(/^hikaye-pilot:/, '')];
      if (!p) { err(id, 'ithal kaynağı yok: ' + e.ithal); continue; }
      if ((e.tip === 'gap') !== (p.ty === 'gap_fill') || (e.tip === 'tr_de') !== (p.ty === 'translation')) err(id, 'ithal tipi uyuşmuyor');
      if (e.q || e.a) err(id, 'ithal sorunun metni bankada tekrar yazılmamalı');
      q = p.q; a = p.a; not = p.not;
    }
    if (!n1(q || '')) err(id, 'soru metni yok');
    if (!Array.isArray(a) || !a.length || a.some(x => !n1(x))) { err(id, 'cevap yok'); continue; }
    if (new Set(a.map(n1)).size !== a.length) err(id, 'aynı cevap iki kez yazılmış');
    if (e.tip === 'mc') {
      if (!Array.isArray(e.o) || e.o.length < 2) err(id, 'en az 2 şık');
      else { if (new Set(e.o.map(n1)).size !== e.o.length) err(id, 'aynı şık iki kez');
        if (a.length !== 1 || !e.o.includes(a[0])) err(id, 'doğru cevap şıklarda yok'); }
    } else if (e.o) err(id, 'şık yalnız çoktan seçmelide olur');
    if (e.tip === 'don' && !n1(e.y || '')) err(id, 'dönüştürme yönergesi (y) yok');
    else if (e.tip !== 'don' && e.y) err(id, 'yönerge (y) yalnız dönüştürmede olur');
    if (e.tip === 'fix' && a.some(x => n1(x) === n1(q))) err(id, 'hatalı cümle doğru cevapla aynı');
    if ((e.tip === 'fix' || e.tip === 'don') && /___/.test(q)) err(id, 'tam cümle sorusunda boşluk (___) olmaz');
    if (e.tip === 'gap' && !/___/.test(q) && !/[→=]/.test(q)) warn.push(`${id}: boşluk (___) ya da dönüştürme işareti yok`);
    all.push({ ...e, q, a, not });
  }
}
// Birebir aynı soru (tip + soru + cevaplar) iki kez olmamalı
const key = e => e.tip + '|' + n1(e.q).toLowerCase() + '|' + e.a.map(x => n1(x).toLowerCase()).sort().join('/');
const seen = {}; for (const e of all) { const k = key(e); if (seen[k]) err(e.id, 'birebir aynı soru: ' + seen[k]); else seen[k] = e.id; }
// Eski kimlikler (yalnız Soru bankası ilerlemesi S.soru bu kimliklerle tutuluyordu)
const eski = {};
for (const e of all) if (e.kaynak === 'soru' && e.eski) { if (eski[e.eski]) err(e.id, 'eski kimlik iki kez: ' + e.eski); eski[e.eski] = e.id; }
for (const e of all) for (const x of e.ayni || []) { const m = /^(g[0-9a-z]+) \(soru\)$/.exec(x); if (m) eski[m[1]] = e.id; }

if (errs.length) { console.error(errs.length + ' hata:\n' + errs.slice(0, 60).join('\n')); process.exit(1); }

// Tam ders alıştırmaları: konu başına sayı (içerik ders dosyasında kalır)
const dersN = {}, dersTip = {};
for (const f of fs.readdirSync(path.join(ROOT, 'gramer-katalog', 'dersler'))) {
  const j = JSON.parse(fs.readFileSync(path.join(ROOT, 'gramer-katalog', 'dersler', f), 'utf8'));
  dersN[j.id] = (j.practice || []).length; for (const p of j.practice || []) dersTip[p.type] = (dersTip[p.type] || 0) + 1;
}

// sorubankasi.js
const RUN = ['lv', 'gk', 'alt', 'tip', 'zor', 'y', 'q', 'o', 'a', 'tr', 'acik', 'not', 'hikaye'];
const bank = {}; for (const e of all) bank[e.id] = Object.fromEntries(RUN.filter(k => e[k] != null).map(k => [k, e[k]]));
const head = '// OTOMATİK ÜRETİLDİ: node tools/soru_bankasi_build.js — elle düzenleme; kaynak soru-bankasi/kaynak/*.json\n';
const bankJs = head + `window.SORU_BANKASI = ${JSON.stringify(bank)};\n`;
// sorudizin.js
const gkMap = {}; for (const t of K.topics) gkMap[t.id] = { sb: [], ders: dersN[t.id] || 0 };
for (const e of all) if (e.tip !== 'tr_de') gkMap[e.gk].sb.push(e.id); // serbest çeviri otomatik testlere girmez
for (const k of Object.keys(gkMap)) if (!gkMap[k].sb.length && !gkMap[k].ders) delete gkMap[k];
const dizin = {
  v: 1, toplam: all.length, gruplar: KON.gruplar,
  konular: KON.konular.map(k => ({ ...k, q: all.filter(e => e.alt === k.id).map(e => e.id) })),
  gk: gkMap, eski,
};
const dizinJs = head + `window.SORU_DIZIN = ${JSON.stringify(dizin)};\n`;

// İstatistik
const by = (f, list = all) => list.reduce((m, e) => { const k = f(e); m[k] = (m[k] || 0) + 1; return m; }, {});
const tbl = (h, rows) => `| ${h.join(' | ')} |\n|${h.map(() => '---').join('|')}|\n` + rows.map(r => `| ${r.join(' | ')} |`).join('\n') + '\n';
const lvN = by(e => e.lv), kayN = by(e => e.kaynak), tipN = by(e => e.tip), zorN = by(e => e.zor);
const dersTop = Object.values(dersN).reduce((a, b) => a + b, 0);
let md = `# Soru bankası istatistiği\n\nOtomatik üretildi: \`node tools/soru_bankasi_build.js\`. Elle düzenleme.\n\n`;
md += `- Bankadaki soru: **${all.length}** (merkezî kaynak: \`soru-bankasi/kaynak/*.json\`)\n- Tam gramer derslerindeki alıştırma: **${dersTop}** (ders dosyalarında; konu kimliğiyle dizinde)\n- Toplam: **${all.length + dersTop}**\n\n`;
md += `## Seviyeye göre\n\n` + tbl(['Seviye', 'Banka', 'Ders alıştırması', 'Toplam'], LEVELS.map(l => { const d = K.topics.filter(t => t.lv === l).reduce((a, t) => a + (dersN[t.id] || 0), 0); return [l, lvN[l] || 0, d, (lvN[l] || 0) + d]; })) + '\n';
md += `## Kaynağa göre (banka)\n\n` + tbl(['Kaynak', 'Soru'], [['soru', 'Soru bankası'], ['ders', 'Kısa dersler'], ['rehber', 'Wegweiser mini testleri'], ['hikaye', 'Hikâyeler (gramer alıştırması, pilot boşluk/çeviri)']].map(([k, ad]) => [ad, kayN[k] || 0])) + '\n';
md += `## Tipe göre (banka)\n\n` + tbl(['Tip', 'Soru'], TIPLER.map(t => [TIP_AD[t], tipN[t] || 0])) + '\n';
md += `Tam ders alıştırmalarının tipleri: ${Object.entries(dersTip).map(([k, v]) => `${k} ${v}`).join(', ')}.\n\n`;
md += `## Zorluğa göre (banka)\n\nZorluk otomatik atanır: çoktan seçmeli 1, boşluk ve cümle kurma 2, çeviri 3; B2 ve üstünde +1 (en çok 3).\n\n` + tbl(['Zorluk', 'Soru'], [[1, 'kolay'], [2, 'orta'], [3, 'zor']].map(([z, ad]) => [ad, zorN[z] || 0])) + '\n';
md += `## Müfredat konusuna göre\n\nHedef: konu başına en az 30 doğrulanmış soru (banka + ders alıştırması).\n\n` + tbl(['Konu', 'Başlık', 'Banka', 'Ders', 'Toplam', 'Hedefe kalan'], K.topics.map(t => { const b = all.filter(e => e.gk === t.id).length, d = dersN[t.id] || 0; return [t.id, t.de, b, d, b + d, Math.max(0, 30 - b - d)]; }));
const eksik = K.topics.reduce((a, t) => a + Math.max(0, 30 - all.filter(e => e.gk === t.id).length - (dersN[t.id] || 0)), 0);
md += `\nHedefe (158 × 30 = 4740) kalan: **${eksik}** soru.\n`;
if (warn.length) md += `\n## Uyarılar\n\n${warn.map(w => '- ' + w).join('\n')}\n`;

fs.writeFileSync(path.join(ROOT, 'sorubankasi.js'), bankJs);
fs.writeFileSync(path.join(ROOT, 'sorudizin.js'), dizinJs);
fs.writeFileSync(path.join(SB, 'ISTATISTIK.md'), md);
console.log(`soru bankası: ${all.length} soru · sorubankasi.js ${Math.round(bankJs.length / 1024)} KB · sorudizin.js ${Math.round(dizinJs.length / 1024)} KB · ${warn.length} uyarı · hedefe kalan ${eksik}`);
