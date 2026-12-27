/* ============ B1 denemeleri: Satzheft B1 · Deneme 01 (özgün karma; resmî Goethe/telc/DTZ sınavı değil) ============ */
// Veri: b1denemeveri.js (aday görünümü) · b1denemeanahtar.js (cevap, açıklama, dinleme senaryosu, örnek cevap; dinlerken ve sonuçta yüklenir).
// Üretim: node tools/b1deneme_build.js (kaynak b1deneme/kaynak/*.json). Cevap anahtarı cihazda durduğu için bu güvenli bir sınav sistemi değildir;
// yalnız öğrenme ve pratik içindir.
// Kayıt: S.b1d = { mode: 'e'|'p', cur: { ex, mode, t0, sec, part, wt, pt, ans: {qid: optId}, plays: {tid: n}, aud: {tid: {fail, teach}}, st: {secId: ts}, fin: {secId: ts}, w: {taskId: metin} },
//                  hist: [{ ex, mode, t0, t1, ans, plays, aud, w, fin, rate: {taskId: {kriter: bant}} }], view }
// Puan: L/G/H nesnel sorular doğruysa 1, yanlış/boşsa 0 (paydalar 30/20/30). Schreiben 40+40+20, Sprechen 15+25+30+30 elle (rubrik).
// Her bölüm yüzdeye çevrilir; beş bölümün eşit ağırlıklı ortalaması yalnız pratik göstergesidir ve el puanları girilmeden hesaplanmaz.

/* ---------- saf puanlama (Node testleri de kullanır: tests/b1deneme.test.js) ---------- */
const B1D_OBJ = ['lesen', 'sprachbausteine', 'hoeren'];
const b1dQs = sec => sec.parts.flatMap(p => (p.questions || []).map(q => ({ q, p })));
const b1dTracks = E => E.sections.flatMap(s => s.parts.flatMap(p => p.tracks || []));
function b1dIsOk(K, qid, a) { return a != null && (a === K.answers[qid] || (K.also[qid] || []).includes(a)); }
// Bir parça hiç dinlenemediyse (ses hatası kaydı var, başarılı çalma ve öğretmen okuması yok) o parçanın soruları puanlanmaz;
// bölümün yüzdesi ve genel ortalama da hesaplanmaz (ses hatası puanı düşürmez, yeniden dinlemeyle tamamlanır).
function b1dLost(run, tid) { const a = (run.aud || {})[tid] || {}; return !!a.fail && !((run.plays || {})[tid] > 0) && !a.teach; }
function b1dObjScore(E, K, run) {
  const out = {};
  for (const sec of E.sections.filter(s => B1D_OBJ.includes(s.id))) {
    const r = out[sec.id] = { ok: 0, bad: 0, blank: 0, lost: 0, max: sec.max, items: [] };
    for (const { q, p } of b1dQs(sec)) {
      const a = (run.ans || {})[q.id];
      const st = sec.id === 'hoeren' && b1dLost(run, q.stimulus_id) ? 'lost' : a == null ? 'blank' : b1dIsOk(K, q.id, a) ? 'ok' : 'bad';
      r[st]++; r.items.push({ q, p, a, st });
    }
    r.pts = r.ok; r.pct = r.lost ? null : 100 * r.ok / r.max;
  }
  return out;
}
// Schreiben: her kriter = kriterin azami puanı × bant çarpanı (1 / 0,5 / 0). Bir görevde eksik kriter varsa görev ve bölüm puanı yok.
function b1dWScore(part, rate) {
  const tasks = part.tasks.map(T => {
    const r = (rate || {})[T.id] || {}, k = T.max === 40 ? 'max_for_40' : 'max_for_20';
    const pts = part.rubric.map(c => { const b = part.bands.find(x => x.id === r[c.id]); return b ? c[k] * b.factor : null; });
    return { id: T.id, max: T.max, pts: pts.some(x => x == null) ? null : pts.reduce((a, b) => a + b, 0) };
  });
  const tot = tasks.some(t => t.pts == null) ? null : tasks.reduce((a, t) => a + t.pts, 0);
  return { tasks, pts: tot, pct: tot == null ? null : tot };
}
// Sprechen: görev puanı = görevin azami puanı × Σ(ağırlık × bant çarpanı); ağırlıklar 0,40 + 0,20 + 0,25 + 0,15 = 1.
function b1dPScore(part, rate) {
  const tasks = part.tasks.map(T => {
    const r = (rate || {})[T.id] || {}, f = part.rubric.map(c => { const b = part.bands.find(x => x.id === r[c.id]); return b ? c.weight * b.factor : null; });
    return { id: T.id, max: T.max, pts: f.some(x => x == null) ? null : T.max * f.reduce((a, b) => a + b, 0) };
  });
  const tot = tasks.some(t => t.pts == null) ? null : tasks.reduce((a, t) => a + t.pts, 0); // yuvarlama yalnız gösterimde
  return { tasks, pts: tot, pct: tot };
}
function b1dResult(E, K, run) {
  const o = b1dObjScore(E, K, run), sec = id => E.sections.find(s => s.id === id).parts[0];
  const W = b1dWScore(sec('schreiben'), run.rate), P = b1dPScore(sec('sprechen'), run.rate);
  const pcts = [o.lesen.pct, o.sprachbausteine.pct, o.hoeren.pct, W.pct, P.pct];
  const overall = pcts.some(x => x == null) ? null : pcts.reduce((a, b) => a + b, 0) / 5;
  const th = E.scoring.practice_threshold;
  return { L: o.lesen, G: o.sprachbausteine, H: o.hoeren, W, P, pcts, overall,
    goal: overall == null ? null : overall >= th.overall_min && pcts.every(x => x >= th.each_section_min) };
}
// Eşleştirme: bir ilan/kelime parçada en çok bir kez; X (kein passendes Angebot) birden çok kez kullanılabilir.
function b1dMatchFree(part, ans, qid, opt) { return opt === 'x' || !part.questions.some(q => q.id !== qid && ans[q.id] === opt); }
const B1D_API = { b1dIsOk, b1dLost, b1dObjScore, b1dWScore, b1dPScore, b1dResult, b1dMatchFree, b1dQs };
if (typeof module === 'object' && module.exports) module.exports = B1D_API;

/* ---------- uygulama (tarayıcı) ---------- */
var B1P = null, B1DREC = {}, B1DMR = null, B1DPREP = {}, b1dKeyState = 0, b1dKeyCb = [], b1dLate = {};
var b1dSt = () => { const s = S.b1d || (S.b1d = {}); s.hist = s.hist || []; s.mode = s.mode || 'e'; return s; };
var b1dExams = () => window.B1D_EXAMS || [];
var b1dEx = id => b1dExams().find(e => e.id === id);
var b1dCur = () => b1dSt().cur;
var b1dSec = (E, id) => E.sections.find(s => s.id === id);
var B1D_SEC = { lesen: ['📰', 'Lesen', 'Okuma'], sprachbausteine: ['🧩', 'Sprachbausteine', 'Dil yapıları'], hoeren: ['🎧', 'Hören', 'Dinleme'], schreiben: ['✍️', 'Schreiben', 'Yazma'], sprechen: ['🗣️', 'Sprechen', 'Konuşma'] };
var B1D_BAND = { full: 'Tam', partial: 'Kısmen', poor: 'Yetersiz' };
var b1dFmt1 = x => (Math.round(x * 10) / 10).toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
var b1dPts = x => (Math.round(x * 100) / 100).toLocaleString('tr-TR', { maximumFractionDigits: 2 });
var b1dTop = () => { $('#main').scrollTop = 0; window.scrollTo(0, 0); };

function b1dNeedKey(cb) {
  if (window.B1D_KEY) return true; // yüklüyse geri çağrı yok: çağıran devam eder (cb yalnız sonradan yüklenince çalışır)
  if (cb) b1dKeyCb.push(cb);
  if (b1dKeyState !== 1) {
    b1dKeyState = 1; const s = document.createElement('script'); s.src = 'b1denemeanahtar.js?v=' + APP_VER.slice(1);
    s.onload = () => { b1dKeyState = 2; b1dKeyCb.splice(0).forEach(f => f()); render(); };
    s.onerror = () => { b1dKeyState = 3; b1dKeyCb = []; s.remove(); toast('Cevap dosyası yüklenemedi; internet bağlantını kontrol et.'); render(); };
    document.head.appendChild(s);
  }
  return false;
}
var b1dKey = E => window.B1D_KEY && window.B1D_KEY[E.id];

/* ---------- liste sayfası ---------- */
function viewB1D() {
  const s = b1dSt(), dt = d => new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });
  const head = exHead('📝', 'color-mix(in srgb,#2f4fd8 14%,var(--sheet))', 'B1 Denemeleri', 'Satzheft\'in özgün karma deneme sınavları · resmî sınav değildir');
  return head + b1dExams().map(E => {
    const c = s.cur && s.cur.ex === E.id ? s.cur : null, H = s.hist.map((h, i) => [h, i]).filter(([h]) => h.ex === E.id).reverse();
    const rows = E.sections.map(x => [`${B1D_SEC[x.id][0]} <span lang="de">${x.title_de}</span> · ${x.id === 'schreiben' ? '3 görev' : x.id === 'sprechen' ? '4 görev (+10 dk hazırlık)' : b1dQs(x).length + ' soru'}`, `${x.min} dk`]);
    return `<section class="sheet b1card"><h3>${esc(E.ad_tr)}</h3>
      <p class="b1note">⚠️ ${esc(E.notice_tr)}</p>
      <table class="b1tbl">${rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}<tr><td><b>Toplam (önerilen)</b></td><td><b>${E.format_profile.recommended_total_minutes} dk</b></td></tr></table>
      <div class="exseg two" role="group" aria-label="Mod"><button data-b1mode="e" aria-pressed="${s.mode === 'e'}">⏱️ Sınav modu</button><button data-b1mode="p" aria-pressed="${s.mode === 'p'}">🎯 Alıştırma modu</button></div>
      <p class="a2info">${s.mode === 'e' ? '<b>Sınav modu:</b> bölümler sırayla açılır; önerilen süre işler (süre dolunca uyarır, zorla bitirmez); her dinleme metni görevdeki kadar (1 ya da 2 kez) çalar; bitirilen bölüm kilitlenir. Açıklamalar ve dinleme metinleri sınav bitince.'
        : '<b>Alıştırma modu:</b> süre yok, bölümleri istediğin sırayla açarsın, dinleme sınırı yok, bitirdiğin bölüme dönebilirsin. Açıklamalar ve dinleme metinleri sınav bitince.'}</p>
      ${c ? `<button class="a2big" data-act="b1dresume">⏸️ Yarım kalan denemeye devam et</button><button class="btn wide" data-act="b1dstart" data-ex="${E.id}">↻ Baştan başla</button>`
        : `<button class="a2big" data-act="b1dstart" data-ex="${E.id}">▶ Denemeyi başlat</button>`}
      ${H.length ? `<div class="exlh">Önceki denemeler</div>${H.map(([h, i]) => { const K = b1dKey(E), R = K ? b1dResult(E, K, h) : null;
        return `<button class="a3hist" data-b1hist="${i}"><span>${dt(h.t1)} · ${h.mode === 'e' ? 'sınav' : 'alıştırma'}</span><small>${R ? `L ${R.L.ok}/30 · G ${R.G.ok}/20 · H ${R.H.ok}/30 · W ${R.W.pts == null ? '—' : b1dPts(R.W.pts)} · P ${R.P.pts == null ? '—' : b1dPts(R.P.pts)}` : 'sonucu aç'}</small><b>${R && R.overall != null ? b1dFmt1(R.overall) + ' %' : '›'}</b></button>`; }).join('')}` : ''}
    </section>
    <details class="sheet b1det"><summary>Bu deneme hakkında</summary>
      <p>${esc(E.format_profile.sections_note_tr)}</p><p>${esc(E.source_policy)}</p>
      <p><b>Format kaynakları</b> (yalnız yapı ve beceri türleri; sorular ve metinler özgün):</p>
      <ul>${E.format_sources.map(f => `<li>${esc(f.provider)}: <a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.url.replace(/^https:\/\/(www\.)?/, '').split('/')[0])}</a> · ${esc(f.used)}</li>`).join('')}</ul>
      <p><b>İçerik durumu:</b> ${esc(E.content_review.notice_tr)}</p>
      <p><b>Ses:</b> Dinleme metinleri gerçek ses kaydı değildir; cihazın Almanca sesiyle (TTS) okunur. Cihazda Almanca ses yoksa ya da ses çalınamazsa dinleme hakkın azalmaz; metni bir öğretmen veya arkadaşın okuyabilir.</p>
      <p><b>Puan:</b> Lesen 30, Sprachbausteine 20, Hören 30 soru (her doğru 1 puan). Schreiben (40 + 40 + 20) ve Sprechen (15 + 25 + 30 + 30) rubrikle elle puanlanır; örnek cevap tek doğru cevap değildir. Her bölüm yüzdeye çevrilir; beş bölümün ortalaması yalnız pratik göstergesidir. Genel ve her bölümde %60 Satzheft çalışma hedefidir; resmî geçme şartı değildir, B1 sertifikası sonucu vermez.</p>
      <p><b>Gizlilik:</b> Cevapların ve yazdıkların uygulamanın normal kaydında (bu cihazda) tutulur; ayrıca bir sunucuya gönderilmez. Ses kaydı isteğe bağlıdır, yalnız sen başlatırsın, kaydedilmez ve sayfa kapanınca silinir. Cevap anahtarı da cihazdadır; bu yüzden bu bir güvenli sınav değil, öğrenme ve pratik aracıdır.</p>
      <p class="muted small">Goethe, telc ve DTZ için ayrı tam formatlı özgün denemeler henüz yok. DTZ'nin kendi deneme sınavı: menü › DTZ A2–B1 › Deneme sınavı.</p>
    </details>`;
  }).join('');
}

/* ---------- yürütme: genel görünüm ---------- */
function b1dSecDone(c, id) { return !!(c.fin || {})[id]; }
function b1dSecOpen(c, E, id) { // sınav modunda bölümler sırayla
  if (c.mode === 'p') return true;
  const i = E.sections.findIndex(s => s.id === id);
  return !b1dSecDone(c, id) && E.sections.slice(0, i).every(s => b1dSecDone(c, s.id));
}
function b1dSecInfo(c, E, sec) {
  if (sec.id === 'schreiben') { const n = sec.parts[0].tasks.filter(T => s2Words((c.w || {})[T.id] || '').length).length; return `${n} / 3 görev yazıldı`; }
  if (sec.id === 'sprechen') return 'Konuşma görevleri · elle puan';
  const Q = b1dQs(sec), n = Q.filter(({ q }) => (c.ans || {})[q.id] != null).length; return `${n} / ${Q.length} cevaplandı`;
}
function viewB1DRun() {
  const c = b1dCur(), E = c && b1dEx(c.ex); if (!E) return viewB1D();
  if (c.sec) return viewB1DSec(c, E);
  const all = E.sections.every(s => b1dSecDone(c, s.id));
  return `<div class="a2wrap"><div class="a3sticky"><small>${esc(E.ad_tr)}</small><b class="tm">${c.mode === 'e' ? '⏱️ Sınav' : '🎯 Alıştırma'}</b></div>
    <p class="a2info">Önerilen sıra: Lesen → Sprachbausteine → Hören → Schreiben → Sprechen.${c.mode === 'e' ? ' Sınav modunda bir sonraki bölüm, öncekini bitirince açılır.' : ''} Cevapların otomatik kaydedilir; çıkıp sonra devam edebilirsin.</p>
    ${E.sections.map((s, i) => { const done = b1dSecDone(c, s.id), open = b1dSecOpen(c, E, s.id) || (c.mode === 'p' && done), [ic, de, tr] = B1D_SEC[s.id];
      return `<button class="a2teil" ${open ? `data-b1sec="${s.id}"` : 'disabled'}><span class="n">${done ? '✓' : i + 1}</span><span class="t"><b lang="de">${ic} ${de}</b><small>${tr} · ${s.min} dk önerilen · ${b1dSecInfo(c, E, s)}</small></span><span class="st${done ? '' : ' no'}">${done ? 'bitti' : (c.st || {})[s.id] ? 'devam' : open ? 'başla ›' : '🔒'}</span></button>`; }).join('')}
    <button class="a2big" data-act="b1dexamfin">${all ? 'Sonucu gör' : 'Sınavı şimdi bitir ve sonucu gör'}</button>
    <button class="btn wide" data-go="b1d">Denemeler listesine dön</button></div>`;
}

/* ---------- bölüm ekranı ---------- */
function b1dTimer(c, sec) {
  if (c.mode !== 'e') return '<b class="tm">🎯 süre yok</b>';
  const st = (c.st || {})[sec.id]; if (!st) return '';
  const end = st + sec.min * 60000; return `<b class="tm" data-s2timer data-end="${end}">${s2TT(end)}</b>`;
}
function viewB1DSec(c, E) {
  const sec = b1dSec(E, c.sec), [ic, de] = B1D_SEC[sec.id], ro = b1dSecDone(c, sec.id);
  const head = `<div class="a3sticky b1sticky"><small lang="de">${ic} ${de}${ro ? ' · bitti (yalnız görüntüleme)' : ''}</small>${b1dTimer(c, sec)}</div>`;
  let body;
  if (sec.id === 'schreiben') body = b1dWView(c, sec, ro);
  else if (sec.id === 'sprechen') body = b1dPView(c, sec, ro);
  else {
    const pi = Math.min(c.part || 0, sec.parts.length - 1), P = sec.parts[pi];
    const tabs = `<div class="b1tabs" role="tablist">${sec.parts.map((p, i) => { const n = p.questions.filter(q => (c.ans || {})[q.id] != null).length;
      return `<button role="tab" aria-selected="${i === pi}" data-b1part="${i}"><b>Teil ${i + 1}</b><small>${n}/${p.questions.length}</small></button>`; }).join('')}</div>`;
    const nav = `<div class="a2row2"><button data-b1part="${pi - 1}" ${pi ? '' : 'disabled'}>← Önceki Teil</button>${pi < sec.parts.length - 1 ? `<button class="p" data-b1part="${pi + 1}">Sonraki Teil →</button>` : `<button class="p" data-act="b1dsecfin" ${ro ? 'disabled' : ''}>Bölümü bitir</button>`}</div>`;
    body = tabs + `<h3 class="b1h" lang="de">${esc(P.title_de)}</h3><p class="b1ins" lang="de">${esc(P.instructions_de)}</p>` + b1dPartView(c, sec, P, ro) + nav;
  }
  return `<div class="a2wrap">${head}${body}<button class="btn wide" data-act="b1dov">Bölümler listesine dön (cevaplar kayıtlı)</button></div>`;
}
// Metindeki "(n) ___" boşluklarına seçilen cevabı yaz; cümle başında büyük harfle göster (cevap kimlikle karşılaştırılır, harf puanı etkilemez).
function b1dGapText(text, P, c) {
  const byN = {}; P.questions.forEach(q => { const m = /(\d+)/.exec(q.prompt_de); if (m) byN[m[1]] = q; });
  return esc(text).replace(/(^|[\s\S]{0,3})\((\d+)\) ___/g, (all, pre, n) => {
    const q = byN[n], a = q && (c.ans || {})[q.id], o = a != null && q.options.find(x => x.id === a);
    let w = o ? o.text_de : ''; const start = /(^|[.!?:]\s*|\n\s*)$/.test(pre);
    if (w && start) w = w[0].toUpperCase() + w.slice(1);
    return `${pre}<span class="a2gap${o ? ' sel' : ''}" title="Lücke ${n}">${o ? `<sup>${n}</sup> ${esc(w)}` : n}</span>`;
  }).replace(/\n/g, '<br>');
}
var b1dLbl = (q, o) => q.type === 'matching' ? o.id.toUpperCase() : q.type === 'true_false' ? (o.id === 'r' ? 'R' : 'F') : q.type === 'yes_no' ? (o.id === 'j' ? 'J' : 'N') : o.id;
function b1dQView(c, P, q, ro) {
  const a = (c.ans || {})[q.id], num = q.id.replace(/^\D+0?/, '');
  if (q.type === 'matching') {
    const used = P.questions.filter(x => x.id !== q.id).map(x => (c.ans || {})[x.id]);
    return `<div class="a2qq b1m"><label for="b1m-${q.id}" class="a2q" lang="de"><span class="b1n">${num}</span> ${esc(q.prompt_de)}</label>
      <select id="b1m-${q.id}" data-b1m="${q.id}" lang="de" ${ro ? 'disabled' : ''}><option value="">— seç —</option>${q.options.map(o => { const u = o.id !== 'x' && used.includes(o.id);
        return `<option value="${o.id}" ${a === o.id ? 'selected' : ''} ${u ? 'disabled' : ''}>${b1dLbl(q, o)} · ${esc(o.text_de)}${u ? ' (kullanıldı)' : ''}</option>`; }).join('')}</select></div>`;
  }
  return `<div class="a2qq"><p class="a2q" lang="de"><span class="b1n">${num}</span> ${esc(q.prompt_de)}</p>${q.options.map(o =>
    `<button class="a2opt${a === o.id ? ' sel' : ''}" data-b1a="${q.id}:${o.id}" aria-pressed="${a === o.id}" ${ro ? 'disabled' : ''}><span class="l">${b1dLbl(q, o)}</span><span lang="de">${esc(o.text_de)}</span></button>`).join('')}</div>`;
}
function b1dStim(P, x, c) {
  const gap = /\(\d+\) ___/.test(x.text_de);
  if (P.matching && P.stimuli.length > 1 && x.id === P.stimuli[P.stimuli.length - 1].id && /·/.test(x.text_de)) { // kelime listesi
    const used = new Set(P.questions.map(q => (c.ans || {})[q.id]).filter(Boolean));
    return `<div class="b1bank" lang="de"><b>${esc(x.title_de)}</b><div>${P.questions[0].options.filter(o => o.id !== 'x').map(o => `<span class="${used.has(o.id) ? 'u' : ''}">${o.id.toUpperCase()} ${esc(o.text_de)}</span>`).join('')}</div>
      <small lang="tr">Listede kelimeler küçük harfle yazılı; cümle başına gelen kelime büyük harfle okunur (obwohl → Obwohl). Her kelime en çok bir kez; beş kelime artar. Büyük/küçük harf puanı etkilemez.</small></div>`;
  }
  if (/^[A-J] \| /m.test(x.text_de)) // ilanlar
    return `<div class="b1ads" lang="de">${x.text_de.split(/\n\s*\n/).map(b => { const [h, ...r] = b.split('\n'), m = /^([A-J]) \| (.*)$/.exec(h) || [0, '', h];
      return `<div class="b1ad"><span class="b1n">${m[1]}</span><b>${esc(m[2])}</b><p>${esc(r.join(' '))}</p></div>`; }).join('')}</div>`;
  return `<div class="${gap ? 'a2let' : 'a2tr'} b1txt" lang="de">${x.title_de ? `<b class="b1st">${esc(x.title_de)}</b>` : ''}${gap ? b1dGapText(x.text_de, P, c) : esc(x.text_de).replace(/\n/g, '<br>')}</div>`;
}
function b1dPartView(c, sec, P, ro) {
  if (sec.id === 'hoeren') return P.tracks.map(T => b1dTrackView(c, T, ro) + P.questions.filter(q => q.stimulus_id === T.id).map(q => b1dQView(c, P, q, ro)).join('')).join('<hr class="b1hr">');
  const per = P.stimuli.length === P.questions.length && P.questions.every((q, i) => q.stimulus_id === P.stimuli[i].id) && P.stimuli.length > 1;
  if (per) return P.questions.map((q, i) => `<div class="b1pair">${b1dStim(P, P.stimuli[i], c)}${b1dQView(c, P, q, ro)}</div>`).join(''); // Teil 4: her görüşün altında sorusu
  return P.stimuli.map(x => b1dStim(P, x, c)).join('') + `<div class="exlh">Aufgaben</div>` + P.questions.map(q => b1dQView(c, P, q, ro)).join('');
}

/* ---------- Hören: oynatıcı ---------- */
// B1P = { tid, ph: 'pre'|'play'|'gap'|'post'|'err', end, why, tok, auto } · çalma ancak başarıyla bitince sayılır (S.b1d.cur.plays).
var B1D_F = /katja|anna|hedda|petra|marlene|vicki|helena|amala|elke|gisela|louisa|maja|seraphina|tanja|sabine|julia|female|weiblich/i;
var B1D_M = /conrad|stefan|markus|hans|killian|florian|ralf|bernd|christoph|kasper|klaus|jonas|male|männlich/i;
function b1dVoiceMap(T) {
  const vs = speech.synth ? speech.synth.getVoices().filter(v => /^de/i.test(v.lang)) : [];
  const main = speech.voice && /^de/i.test(speech.voice.lang) ? speech.voice : vs.find(v => /^de[-_]DE/i.test(v.lang)) || vs[0] || null, used = new Set(), m = {};
  T.speakers.forEach((sp, i) => {
    const g = T.gender[sp], pool = vs.filter(v => !used.has(v.name));
    const v = T.speakers.length === 1 ? main : (g === 'f' && pool.find(x => B1D_F.test(x.name))) || (g === 'm' && pool.find(x => B1D_M.test(x.name)))
      || (i === 0 && main && !used.has(main.name) ? main : null) || pool.find(x => /^de[-_]DE/i.test(x.lang)) || pool[0] || main;
    if (v) used.add(v.name); m[sp] = { v, pitch: 1 };
  });
  const cnt = {}; T.speakers.forEach(sp => { const k = m[sp].v ? m[sp].v.name : '-'; cnt[k] = (cnt[k] || 0) + 1; });
  const seen = {}; T.speakers.forEach(sp => { const k = m[sp].v ? m[sp].v.name : '-'; if (cnt[k] > 1) { const j = seen[k] = (seen[k] || 0) + 1, g = T.gender[sp]; m[sp].pitch = g === 'm' ? 0.78 : g === 'f' ? 1.18 : [1, 0.82, 1.2][j - 1] || 1; } });
  return m;
}
var b1dHasDe = () => !!(speech.synth && speech.synth.getVoices().some(v => /^de/i.test(v.lang))) || !!speech.tts;
function b1dSpeak(T, done) {
  const segs = window.B1D_KEY[b1dCur().ex].tracks[T.id], tok = {}, rate = 0.95;
  B1P.tok = tok; const live = () => B1P && B1P.tok === tok;
  // Uzun cümleler bazı tarayıcılarda yarıda kesilir: cümle cümle oku, konuşmacı sırasını koru.
  const parts = segs.flatMap(g => g.text_de.replace(/([.!?])\s+(?=[A-ZÄÖÜ„])/g, '$1\u0000').split('\u0000').map(t => ({ sp: g.speaker, t })));
  const expect = T.words / (2.7 * rate), t0 = Date.now();
  let started = false, ended = false;
  const finish = (ok, why) => { if (ended || !live()) return; ended = true; clearTimeout(B1P.guard); done(ok, why); };
  if (speech.synth) {
    try {
      speech.synth.cancel(); if (!live()) return;
      const m = b1dVoiceMap(T);
      parts.forEach((p, k) => {
        const u = new SpeechSynthesisUtterance(p.t), x = m[p.sp] || {}; u.lang = 'de-DE'; u.rate = rate; if (x.v) u.voice = x.v; u.pitch = x.pitch || 1;
        u.onstart = () => { if (live()) started = true; };
        u.onerror = e => { if (!live()) return; finish(false, e && e.error ? 'Ses hatası (' + e.error + ')' : 'Ses hatası'); };
        if (k === parts.length - 1) u.onend = () => { if (!live()) return; const sec = (Date.now() - t0) / 1000;
          if (!started || sec < expect * 0.3) finish(false, 'Ses duyulmadı (cihaz konuşmayı hemen bitirdi)'); else finish(true); };
        speech.synth.speak(u);
      });
      B1P.guard = setTimeout(() => finish(false, 'Ses zaman aşımı'), (expect * 4 + 20) * 1000);
      return;
    } catch (e) { finish(false, 'Ses başlatılamadı'); return; }
  }
  if (speech.tts) {
    (async () => { for (const p of parts) { if (!live()) return; const g = T.gender[p.sp];
      try { await speech.tts.speak(p.t, { language: 'de', rate, pitch: T.speakers.length > 1 ? (g === 'm' ? 0.8 : g === 'f' ? 1.15 : 1) : 1 }); started = true; } catch (e) { finish(false, 'Ses hatası'); return; } }
      finish(true); })();
    return;
  }
  finish(false, 'Bu cihazda seslendirme yok');
}
function b1dStop() { if (B1P) { B1P.tok = null; clearTimeout(B1P.guard); } B1P = null; try { if (speech.synth) speech.synth.cancel(); if (speech.tts && speech.tts.stop) speech.tts.stop().catch(() => {}); } catch (e) {} }
function b1dTrack(c, tid) { const E = b1dEx(c.ex); return b1dTracks(E).find(t => t.id === tid); }
function b1dMax(c, T) { return c.mode === 'e' ? T.max_plays : Infinity; }
function b1dPlay(tid, skipPre) {
  const c = b1dCur(), T = b1dTrack(c, tid); if (!T) return;
  if (((c.plays || {})[tid] || 0) >= b1dMax(c, T)) { toast('Bu metnin dinleme hakkı bitti'); return; }
  if (!b1dNeedKey(() => b1dPlay(tid, skipPre))) { toast('Ses hazırlanıyor…'); return; }
  const prev = B1P; b1dStop();
  const plays = (c.plays || {})[tid] || 0;
  if (!plays && !skipPre && T.preview_seconds) { B1P = { tid, ph: 'pre', end: Date.now() + T.preview_seconds * 1000, auto: true }; render(); return; }
  B1P = { tid, ph: 'play', auto: !!(prev && prev.tid === tid && prev.auto) }; render();
  b1dSpeak(T, (ok, why) => {
    const cc = b1dCur(); if (!cc || cc !== c) return;
    if (!ok) { const a = (cc.aud = cc.aud || {})[tid] = cc.aud[tid] || {}; a.fail = (a.fail || 0) + 1; save(); B1P = { tid, ph: 'err', why }; render(); return; }
    cc.plays = cc.plays || {}; cc.plays[tid] = (cc.plays[tid] || 0) + 1; save();
    const n = cc.plays[tid];
    if (n === 1 && T.max_plays > 1 && B1P && B1P.auto && n < b1dMax(cc, T)) { B1P = { tid, ph: 'gap', end: Date.now() + T.repeat_pause_seconds * 1000, auto: true }; render(); return; }
    B1P = T.post_seconds ? { tid, ph: 'post', end: Date.now() + T.post_seconds * 1000 } : null; render();
  });
}
function b1dTrackView(c, T, ro) {
  const plays = (c.plays || {})[T.id] || 0, max = b1dMax(c, T), P = B1P && B1P.tid === T.id ? B1P : null, a = (c.aud || {})[T.id] || {};
  const left = max === Infinity ? '' : ` · ${plays} / ${max}`, spk = T.speakers.length > 1 ? ` · ${T.speakers.length} konuşmacı` : '';
  const cd = P && P.end ? `<b data-b1cd="${P.end}">${Math.max(0, Math.ceil((P.end - Date.now()) / 1000))} sn</b>` : '';
  const msg = !P ? (plays >= max ? 'Dinleme hakkı bitti.' : a.fail && !plays && !a.teach ? '⚠️ Önceki denemede ses çalınamadı; dinleme hakkın azalmadı. Tekrar dene.' : plays ? `${plays}. dinleme tamam.` : T.max_plays === 1 ? 'Bu metni sınavda bir kez dinlersin.' : 'Bu metni sınavda iki kez dinlersin.')
    : P.ph === 'pre' ? `Önce soruları oku · ${cd}` : P.ph === 'play' ? 'Çalıyor…' : P.ph === 'gap' ? `İkinci dinleme birazdan · ${cd}` : P.ph === 'post' ? `Cevaplarını işaretle · ${cd}` : `⚠️ ${esc(P.why)}. Dinleme hakkın azalmadı.`;
  const btn = P && (P.ph === 'pre' || P.ph === 'gap') ? `<button class="pl" data-b1skip="${T.id}" aria-label="Hemen başlat">⏭</button>`
    : P && P.ph === 'play' ? `<button class="pl" data-act="b1dstop" aria-label="Durdur">⏹</button>`
    : `<button class="pl" data-b1play="${T.id}" ${plays >= max || ro ? 'disabled' : ''} aria-label="Dinle">${plays ? '↻' : '▶'}</button>`;
  return `<div class="a2aud b1aud${P && P.ph === 'play' ? ' on' : ''}">${btn}<div class="b1audt"><b lang="de">${esc(T.title_de)}</b><small>🔊 Cihaz sesi (TTS) · gerçek kayıt değil${spk}${left}</small><small>${msg}</small></div></div>
    ${P && P.ph === 'play' ? '<p class="a2info">Durdurursan bu dinleme sayılmaz.</p>' : ''}
    ${!ro && ((P && P.ph === 'err') || (a.fail && !plays) || !b1dHasDe()) ? `<div class="b1warn">${!b1dHasDe() ? '⚠️ Bu cihazda Almanca ses bulunamadı. Dinleme çalışmayabilir. ' : ''}Ses çalışmazsa metni bir öğretmen ya da arkadaşın sana okuyabilir; puanın düşmez.
      <button class="btn" data-b1teach="${T.id}">🧑‍🏫 Metni okuyucuya göster</button></div>` : ''}
    ${a.teach ? '<p class="a2info">🧑‍🏫 Bu metin okuyucu tarafından okundu olarak işaretli.</p>' : ''}
    ${B1P && B1P.reader === T.id ? b1dReader(c, T) : ''}`;
}
function b1dReader(c, T) {
  const segs = (window.B1D_KEY[c.ex].tracks || {})[T.id] || [];
  return `<div class="b1reader"><b>🧑‍🏫 Okuyucu için metin · adaya gösterme</b><small>${T.max_plays === 1 ? 'Bir kez' : 'İki kez'} oku; önce ${T.preview_seconds} sn soruları okuma süresi ver${T.max_plays > 1 ? `, iki okuma arasında ${T.repeat_pause_seconds} sn bekle` : ''}.</small>
    <div class="a2tr" lang="de">${segs.map(g => `<p>${T.speakers.length > 1 ? `<span class="who ${g.speaker === 'A' ? '' : g.speaker}">${esc((T.names || {})[g.speaker] || g.speaker)}</span>` : ''}${esc(g.text_de)}</p>`).join('')}</div>
    <button class="a2big" data-act="b1dreaderclose">Okuma bitti · metni gizle</button></div>`;
}

/* ---------- Schreiben ---------- */
function b1dWView(c, sec, ro) {
  const P = sec.parts[0], k = Math.min(c.wt || 0, P.tasks.length - 1), T = P.tasks[k], txt = (c.w || {})[T.id] || '', n = s2Words(txt).length;
  return `<p class="b1ins" lang="de">${esc(P.instructions_de)}</p>
    <div class="b1tabs" role="tablist">${P.tasks.map((x, i) => `<button role="tab" aria-selected="${i === k}" data-b1wt="${i}"><b>Teil ${i + 1}</b><small>${s2Words((c.w || {})[x.id] || '').length} kelime</small></button>`).join('')}</div>
    <h3 class="b1h" lang="de">${esc(T.title_de)}</h3><div class="a2tr b1txt" lang="de">${esc(T.prompt_de).replace(/\n/g, '<br>')}</div>
    <p class="a2info">${T.max} puan · önerilen ≈${T.words} kelime, ${T.minutes} dk · elle puanlanır.</p>
    <textarea id="b1w" data-w="${T.id}" class="a2ed" lang="de" rows="11" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="Metnini buraya yaz …" ${ro ? 'readonly' : ''}>${esc(txt)}</textarea>
    <div class="a2meta"><span id="b1wn">${n} kelime</span><span>hedef ≈${T.words}</span></div>
    <div class="a2row2"><button data-b1wt="${k - 1}" ${k ? '' : 'disabled'}>← Önceki görev</button>${k < P.tasks.length - 1 ? `<button class="p" data-b1wt="${k + 1}">Sonraki görev →</button>` : `<button class="p" data-act="b1dsecfin" ${ro ? 'disabled' : ''}>Bölümü bitir</button>`}</div>`;
}

/* ---------- Sprechen ---------- */
var b1dCanRec = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
function b1dRecStop() { if (B1DMR && B1DMR.state === 'recording') { try { B1DMR.stop(); } catch (e) {} } }
async function b1dRecStart(key) {
  if (!b1dCanRec()) { toast('Bu cihazda ses kaydı yok'); return; }
  b1dStop(); b1dRecStop();
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('Mikrofon izni verilmedi'); return; }
  const mr = new MediaRecorder(stream), parts = []; B1DMR = mr; mr.key = key; mr.t0 = Date.now();
  mr.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); };
  mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); if (B1DREC[key]) URL.revokeObjectURL(B1DREC[key]); if (parts.length) B1DREC[key] = URL.createObjectURL(new Blob(parts, { type: mr.mimeType || 'audio/webm' })); B1DMR = null; render(); };
  mr.start(); render();
}
function b1dRecUi(key) {
  if (!b1dCanRec()) return '<p class="a2info">Bu cihazda ses kaydı desteklenmiyor; sesli konuşmaya devam et.</p>';
  if (B1DMR && B1DMR.key === key) return `<div class="a3rec"><span class="dot"></span>Kaydediliyor · <b data-s2up="${B1DMR.t0}">⏱ 0:00</b><button data-act="b1drecstop">⏹ Durdur</button></div>`;
  return `<div class="a3recrow">${B1DREC[key] ? `<audio controls src="${B1DREC[key]}"></audio>` : ''}<button class="btn" data-b1rec="${key}">🎙️ ${B1DREC[key] ? 'Yeniden kaydet' : 'İsteğe bağlı: kendini kaydet'}</button>
    <small class="muted">Kaydı yalnız sen başlatırsın; mikrofon izni istenir. Kayıt bu cihazdan çıkmaz, kaydedilmez ve sayfa kapanınca silinir.</small></div>`;
}
function b1dPView(c, sec, ro) {
  const P = sec.parts[0], k = Math.min(c.pt || 0, P.tasks.length - 1), T = P.tasks[k], prep = B1DPREP[T.id];
  return `<p class="b1ins" lang="de">${esc(P.instructions_de)}</p>
    <div class="b1tabs" role="tablist">${P.tasks.map((x, i) => `<button role="tab" aria-selected="${i === k}" data-b1pt="${i}"><b>Teil ${i + 1}</b><small>${x.max} P.</small></button>`).join('')}</div>
    <h3 class="b1h" lang="de">${esc(T.title_de)}</h3><div class="a2tr b1txt" lang="de">${esc(T.prompt_de).replace(/\n/g, '<br>')}</div>
    ${T.image ? `<figure class="b1fig"><img src="${T.image}" alt="${esc(T.image_alt_de)}" lang="de" loading="lazy" width="1024" height="768"><figcaption>Görsel yapay zekâ ile üretildi (özgün).</figcaption></figure>` : ''}
    <p class="a2info">${T.max} puan · ≈${T.minutes} dk konuşma · bir partner ya da öğretmenle konuş; ezberlenmiş metin okuma. Sonda rubrikle puanlanır.</p>
    ${T.id === 'P03' ? (prep ? `<div class="a3sticky"><small>Hazırlık (en çok 10 dk)</small><b class="tm" data-s2timer data-end="${prep}">${s2TT(prep)}</b></div>` : `<button class="btn wide" data-b1prep="${T.id}">⏱️ 10 dakikalık hazırlık süresini başlat (isteğe bağlı)</button>`) : ''}
    ${ro ? '' : b1dRecUi(T.id)}
    <div class="a2row2"><button data-b1pt="${k - 1}" ${k ? '' : 'disabled'}>← Önceki görev</button>${k < P.tasks.length - 1 ? `<button class="p" data-b1pt="${k + 1}">Sonraki görev →</button>` : `<button class="p" data-act="b1dsecfin" ${ro ? 'disabled' : ''}>Bölümü bitir</button>`}</div>`;
}

/* ---------- sonuç ---------- */
function b1dHist() { const s = b1dSt(); return s.hist[s.view != null ? s.view : s.hist.length - 1]; }
function viewB1DRes() {
  const h = b1dHist(), E = h && b1dEx(h.ex); if (!E) return viewB1D();
  if (!b1dNeedKey()) return `<div class="a2wrap"><p class="a2info">${b1dKeyState === 3 ? 'Cevap dosyası yüklenemedi. İnternete bağlanıp sayfayı yenile.' : 'Sonuç hazırlanıyor…'}</p></div>`;
  const K = b1dKey(E), R = b1dResult(E, K, h), hi = b1dSt().hist.indexOf(h), th = E.scoring.practice_threshold;
  const pct = x => x == null ? '—' : b1dFmt1(x) + ' %';
  const row = (ic, de, pts, max, p, note) => `<tr><td>${ic} <span lang="de">${de}</span>${note ? `<small>${note}</small>` : ''}</td><td>${pts == null ? '<span class="muted">puan bekliyor</span>' : `${b1dPts(pts)} / ${max}`}</td><td><b>${pct(p)}</b></td></tr>`;
  const hn = R.H.lost ? `${R.H.lost} soru puanlanmadı: metin hiç dinlenemedi (ses hatası). Yeniden dinleme için “Aynı denemeyi tekrar” ya da okuyucu kullan.` : '';
  const sum = `<section class="sheet b1card"><h3>${esc(E.ad_tr)} · sonuç</h3><p class="b1note">⚠️ ${esc(th.notice)}</p>
    <table class="b1tbl b1res"><tr><th>Bölüm</th><th>Puan</th><th>%</th></tr>
      ${row('📰', 'Lesen', R.L.pts, 30, R.L.pct, `${R.L.ok} doğru · ${R.L.bad} yanlış · ${R.L.blank} boş`)}
      ${row('🧩', 'Sprachbausteine', R.G.pts, 20, R.G.pct, `${R.G.ok} doğru · ${R.G.bad} yanlış · ${R.G.blank} boş`)}
      ${row('🎧', 'Hören', R.H.pts, 30, R.H.pct, `${R.H.ok} doğru · ${R.H.bad} yanlış · ${R.H.blank} boş${R.H.lost ? ` · ${R.H.lost} puanlanmadı` : ''}`)}
      ${row('✍️', 'Schreiben', R.W.pts, 100, R.W.pct, 'elle puanlanır (aşağıda)')}
      ${row('🗣️', 'Sprechen', R.P.pts, 100, R.P.pct, 'elle puanlanır (aşağıda)')}
      <tr class="tot"><td>Genel (5 bölümün ortalaması)</td><td colspan="2"><b>${R.overall == null ? '—' : b1dFmt1(R.overall) + ' %'}</b></td></tr></table>
    ${hn ? `<p class="a2tip sm">⚠️ ${hn}</p>` : ''}
    <p class="a2info">${R.overall == null ? 'Genel yüzde, Schreiben ve Sprechen puanları rubrikle girilmeden (ve bütün dinleme metinleri dinlenmeden) hesaplanmaz.'
      : R.goal ? `🎯 Genel ve her bölüm %${th.overall_min} ve üstü: Satzheft çalışma hedefine ulaştın. Bu resmî bir sınav sonucu değildir.` : `Çalışma hedefi: genel ve her bölüm en az %${th.overall_min}. %${th.overall_min}'ın altındaki bölümlere odaklan. Bu resmî bir sınav sonucu değildir.`}</p></section>`;
  const objRev = (id, ic, de) => { const r = R[id === 'lesen' ? 'L' : id === 'sprachbausteine' ? 'G' : 'H'], sec = b1dSec(E, id);
    return `<details class="sheet b1det"><summary>${ic} <span lang="de">${de}</span> · cevaplar ve açıklamalar</summary>${sec.parts.map(P => `<div class="exlh" lang="de">${esc(P.title_de)}</div>`
      + (P.tracks || []).map(T => `<details class="b1scr"><summary>🎧 Dinleme metni: <span lang="de">${esc(T.title_de)}</span></summary><div class="a2tr" lang="de">${(K.tracks[T.id] || []).map(g => `<p>${T.speakers.length > 1 ? `<span class="who ${g.speaker === 'A' ? '' : g.speaker}">${esc((T.names || {})[g.speaker] || g.speaker)}</span>` : ''}${esc(g.text_de)}</p>`).join('')}</div></details>`).join('')
      + r.items.filter(it => it.p === P).map(it => { const q = it.q, o = id => q.options.find(x => x.id === id), A = o(K.answers[q.id]), mine = it.a != null && o(it.a), alt = (K.also[q.id] || []).map(o);
        return `<div class="a2rv b1rv ${it.st}"><small lang="de">${q.id} · ${esc(q.prompt_de)}</small>
          <span class="${it.st === 'ok' ? 'ok' : 'bad'}">${it.st === 'ok' ? '✓' : it.st === 'blank' ? '— boş' : it.st === 'lost' ? '⚠️ puanlanmadı (ses çalınamadı)' : '✗'} ${mine ? `<span lang="de">${b1dLbl(q, mine)} · ${esc(mine.text_de)}</span>` : ''}</span>
          ${it.st !== 'ok' ? `<span class="ok" lang="de">✓ ${b1dLbl(q, A)} · ${esc(A.text_de)}${alt.length ? ` <span lang="tr">(ayrıca kabul: ${alt.map(x => b1dLbl(q, x) + ' · ' + esc(x.text_de)).join(', ')})</span>` : ''}</span>` : ''}
          <p class="a2tip sm">💡 ${esc(K.expl[q.id])}${K.also_note[q.id] ? '<br>➕ ' + esc(K.also_note[q.id]) : ''}</p></div>`; }).join('')).join('')}</details>`; };
  const rub = (sec, kind) => { const P = b1dSec(E, sec).parts[0], S2c = kind === 'w' ? R.W : R.P;
    return `<section class="sheet b1card"><h3>${kind === 'w' ? '✍️ Schreiben' : '🗣️ Sprechen'} · elle puanlama</h3>
      <p class="a2info">Her ölçüt için bir bant seç: <b>Tam</b> (×1), <b>Kısmen</b> (×0,5), <b>Yetersiz</b> (×0). Mümkünse bir öğretmen puanlasın; kendin puanlıyorsan dürüst ol. Örnek cevap tek doğru cevap değildir.</p>
      ${P.tasks.map((T, ti) => { const r = (h.rate || {})[T.id] || {}, tp = S2c.tasks[ti].pts, txt = kind === 'w' ? (h.w || {})[T.id] || '' : '';
        return `<div class="b1rub"><div class="exlh" lang="de">${esc(T.title_de)} · ${tp == null ? '—' : b1dPts(tp)} / ${T.max}</div>
          ${kind === 'w' ? `<details><summary>Görev</summary><div class="a2tr" lang="de">${esc(T.prompt_de).replace(/\n/g, '<br>')}</div></details>
            <div class="a2tr mine" lang="de">${txt.trim() ? esc(txt) : '<span class="muted" lang="tr">Bu görev yazılmadı.</span>'}</div><small class="muted">${s2Words(txt).length} kelime · önerilen ≈${T.words}</small>`
            : `<details><summary>Görev</summary><div class="a2tr" lang="de">${esc(T.prompt_de).replace(/\n/g, '<br>')}</div>${T.image ? `<img class="b1thumb" src="${T.image}" alt="${esc(T.image_alt_de)}" lang="de">` : ''}</details>${B1DREC[T.id] ? `<audio controls src="${B1DREC[T.id]}"></audio>` : ''}`}
          <details><summary>Örnek cevap (tek doğru cevap değil)</summary><div class="a2tr" lang="de">${esc(K.models[T.id].model_de).replace(/\n/g, '<br>')}${K.models[T.id].followup_de ? '<br><br>' + esc(K.models[T.id].followup_de) : ''}</div></details>
          ${P.rubric.map(cr => { const mx = kind === 'w' ? cr[T.max === 40 ? 'max_for_40' : 'max_for_20'] : null;
            return `<div class="b1crit"><div><b>${esc(cr.label_tr)}</b> <small>${kind === 'w' ? `en çok ${mx} puan` : `ağırlık ${String(cr.weight).replace('.', ',')}`}</small><small class="muted">${esc(cr.description)}</small></div>
              <div class="b1band" role="group" aria-label="${esc(cr.label_tr)}">${P.bands.map(b => `<button data-b1r="${hi}:${T.id}:${cr.id}:${b.id}" aria-pressed="${r[cr.id] === b.id}" title="${esc(b.description_tr)}">${B1D_BAND[b.id] || b.id}${kind === 'w' ? ` · ${b1dPts(mx * b.factor)}` : ''}</button>`).join('')}</div></div>`; }).join('')}</div>`; }).join('')}
      <p class="a2info">Toplam: <b>${S2c.pts == null ? 'bütün ölçütler puanlanınca' : b1dPts(S2c.pts) + ' / 100'}</b></p></section>`; };
  return `<div class="a2wrap">${sum}${objRev('lesen', '📰', 'Lesen')}${objRev('sprachbausteine', '🧩', 'Sprachbausteine')}${objRev('hoeren', '🎧', 'Hören')}${rub('schreiben', 'w')}${rub('sprechen', 'p')}
    <button class="a2big" data-act="b1dstart" data-ex="${E.id}">↻ Aynı denemeyi yeniden başlat</button><button class="btn wide" data-go="b1d">Denemeler listesine dön</button></div>`;
}

/* ---------- olaylar ---------- */
function b1dBlank(c, E, sec) {
  if (sec.id === 'schreiben') return sec.parts[0].tasks.filter(T => !s2Words((c.w || {})[T.id] || '').length).length;
  if (sec.id === 'sprechen') return 0;
  return b1dQs(sec).filter(({ q }) => (c.ans || {})[q.id] == null).length;
}
function b1dFinishExam(c) {
  b1dStop(); b1dRecStop();
  const s = b1dSt(), h = { ex: c.ex, mode: c.mode, t0: c.t0, t1: Date.now(), ans: c.ans || {}, plays: c.plays || {}, aud: c.aud || {}, w: c.w || {}, fin: c.fin || {}, rate: {} };
  s.hist.push(h); s.view = s.hist.length - 1; s.cur = null; markAct(); save(); b1dNeedKey(); tab = 'b1dres'; render(); b1dTop();
}
function b1dHandle(t, a) {
  const d = t.dataset;
  if ((a === 'hback' || d.tab || d.go) && /^b1d/.test(tab)) { b1dStop(); b1dRecStop(); }
  if (d.b1mode) { b1dSt().mode = d.b1mode; save(); render(); return true; }
  if (d.b1hist != null) { b1dSt().view = +d.b1hist; b1dNeedKey(); s2Go('b1dres'); return true; }
  if (d.b1sec) { const c = b1dCur(), E = b1dEx(c.ex); if (!b1dSecOpen(c, E, d.b1sec)) { toast(b1dSecDone(c, d.b1sec) ? 'Bu bölüm bitti; sınav modunda geri dönülmez.' : 'Önce önceki bölümü bitir'); return true; }
    c.sec = d.b1sec; c.part = 0; c.wt = 0; c.pt = 0; c.st = c.st || {}; if (!c.st[d.b1sec] && !b1dSecDone(c, d.b1sec)) c.st[d.b1sec] = Date.now(); save(); render(); b1dTop(); return true; }
  if (d.b1part != null) { b1dStop(); const c = b1dCur(); c.part = Math.max(0, +d.b1part); save(); render(); b1dTop(); return true; }
  if (d.b1wt != null) { const c = b1dCur(); c.wt = Math.max(0, +d.b1wt); save(); render(); b1dTop(); return true; }
  if (d.b1pt != null) { b1dRecStop(); const c = b1dCur(); c.pt = Math.max(0, +d.b1pt); save(); render(); b1dTop(); return true; }
  if (d.b1a) { const c = b1dCur(); if (!c || b1dSecDone(c, c.sec) && c.mode === 'e') return true; const [q, o] = d.b1a.split(':'); c.ans = c.ans || {};
    if (c.ans[q] !== o) { c.ans[q] = o; save(); } render(); return true; } // aynı cevaba tekrar dokunmak bir şey değiştirmez
  if (d.b1play) { b1dPlay(d.b1play); return true; }
  if (d.b1skip) { b1dPlay(d.b1skip, true); return true; }
  if (d.b1teach) { if (!b1dNeedKey(() => { B1P = { tid: d.b1teach, reader: d.b1teach }; render(); })) return true;
    if (!confirm('Dinleme metni ekranda açılacak. Metni yalnız yüksek sesle okuyacak kişi görmeli. Devam edilsin mi?')) return true;
    const c = b1dCur(); b1dStop(); const x = (c.aud = c.aud || {})[d.b1teach] = c.aud[d.b1teach] || {}; x.teach = 1; save(); B1P = { tid: d.b1teach, reader: d.b1teach }; render(); return true; }
  if (d.b1rec) { b1dRecStart(d.b1rec); return true; }
  if (d.b1prep) { B1DPREP[d.b1prep] = Date.now() + 10 * 60000; render(); return true; }
  if (d.b1r) { const [hi, tid, cr, band] = d.b1r.split(':'), h = b1dSt().hist[+hi]; if (!h) return true; h.rate = h.rate || {}; const r = h.rate[tid] = h.rate[tid] || {}; r[cr] = band; save(); render(); return true; }
  if (!a) return false;
  if (a === 'b1dstart') {
    const s = b1dSt(), E = b1dEx(d.ex || (s.cur && s.cur.ex)); if (!E) return true;
    if (s.cur && !confirm('Yarım kalan deneme silinip yeni deneme başlasın mı?')) return true;
    b1dStop(); s.cur = { ex: E.id, mode: s.mode, t0: Date.now(), sec: null, part: 0, ans: {}, plays: {}, aud: {}, st: {}, fin: {}, w: {} }; save(); s2Go('b1dq'); return true;
  }
  if (a === 'b1dresume') { s2Go('b1dq'); return true; }
  if (a === 'b1dov') { b1dStop(); b1dRecStop(); const c = b1dCur(); if (c) { c.sec = null; save(); } render(); b1dTop(); return true; }
  if (a === 'b1dstop') { b1dStop(); render(); return true; }
  if (a === 'b1dreaderclose') { B1P = null; render(); return true; }
  if (a === 'b1drecstop') { b1dRecStop(); return true; }
  if (a === 'b1dsecfin') {
    const c = b1dCur(), E = b1dEx(c.ex), sec = b1dSec(E, c.sec), n = b1dBlank(c, E, sec);
    const lost = sec.id === 'hoeren' ? b1dTracks(E).filter(T => b1dLost(c, T.id)) : [];
    if (lost.length && !confirm(`${lost.map(T => T.title_de).join(', ')}: ses çalınamadığı için hiç dinlenemedi. Bölümü bitirmeden önce tekrar deneyebilir ya da metni bir okuyucuya okutabilirsin. Bitirirsen bu soruları puanlanmaz ve Hören yüzdesi hesaplanmaz. Yine de bitirilsin mi?`)) return true;
    if (n && !confirm(`${n} ${sec.id === 'schreiben' ? 'görev' : 'soru'} boş. Boş kalanlar 0 puan sayılır. Bölüm yine de bitirilsin mi?`)) return true;
    if (!n && !confirm(c.mode === 'e' ? 'Bölüm bitirilsin mi? Sınav modunda bitirilen bölüme geri dönülemez.' : 'Bölüm bitirilsin mi?')) return true;
    b1dStop(); b1dRecStop(); c.fin = c.fin || {}; c.fin[sec.id] = Date.now(); c.sec = null; save();
    if (E.sections.every(s => b1dSecDone(c, s.id))) { b1dFinishExam(c); return true; }
    render(); b1dTop(); return true;
  }
  if (a === 'b1dexamfin') {
    const c = b1dCur(), E = b1dEx(c.ex), open = E.sections.filter(s => !b1dSecDone(c, s.id));
    if (open.length && !confirm(`Bitirilmemiş bölümler: ${open.map(s => B1D_SEC[s.id][1]).join(', ')}. Boş sorular 0 puan sayılır. Sınav bitirilsin mi?`)) return true;
    b1dFinishExam(c); return true;
  }
  return false;
}
if (typeof document !== 'undefined') {
document.addEventListener('change', e => {
  const el = e.target; if (!el.dataset || !el.dataset.b1m) return;
  const c = b1dCur(); if (!c) return; const E = b1dEx(c.ex), q = el.dataset.b1m, sec = b1dSec(E, c.sec), P = sec && sec.parts.find(p => (p.questions || []).some(x => x.id === q));
  if (!P) return; const v = el.value || null; c.ans = c.ans || {};
  if (v && !b1dMatchFree(P, c.ans, q, v)) { toast('Bu seçenek bu bölümde zaten kullanıldı. Yalnız X birden çok kez seçilebilir.'); el.value = c.ans[q] || ''; return; }
  if (v) c.ans[q] = v; else delete c.ans[q]; save(); render();
});
let b1dSaveT = null;
document.addEventListener('input', e => {
  const el = e.target; if (el.id !== 'b1w') return; const c = b1dCur(); if (!c) return;
  c.w = c.w || {}; c.w[el.dataset.w] = el.value; const n = $('#b1wn'); if (n) n.textContent = `${s2Words(el.value).length} kelime`; clearTimeout(b1dSaveT); b1dSaveT = setTimeout(save, 600);
});
setInterval(() => {
  if (!/^b1d/.test(tab)) { if (B1P && B1P.ph === 'play') b1dStop(); return; }
  document.querySelectorAll('[data-b1cd]').forEach(el => { el.textContent = Math.max(0, Math.ceil((+el.dataset.b1cd - Date.now()) / 1000)) + ' sn'; });
  if (B1P && B1P.end && Date.now() >= B1P.end) {
    if (B1P.ph === 'pre' || B1P.ph === 'gap') { const tid = B1P.tid; B1P.end = 0; b1dPlay(tid, true); }
    else if (B1P.ph === 'post') { B1P = null; render(); }
  }
  const c = b1dCur(); if (tab === 'b1dq' && c && c.sec && c.mode === 'e' && !b1dSecDone(c, c.sec)) {
    const E = b1dEx(c.ex), sec = b1dSec(E, c.sec), st = (c.st || {})[c.sec], k = c.t0 + ':' + c.sec;
    if (st && Date.now() > st + sec.min * 60000 && !b1dLate[k]) { b1dLate[k] = 1; toast(`⏱ ${B1D_SEC[c.sec][1]} için önerilen süre doldu. İstersen bölümü bitir.`); }
  }
}, 250);
}
