/* Ek gramer pratikleri — özgün A1–B1 paketi (80 ders). Kaynak gramer-ek/, derleme: node tools/gramer_ek_build.js
   gramerekdizin.js hemen yüklenir (başlıklar, modüller, gramerkatalog eşlemesi); gramerekveri.js ilk ek ders açılınca iner.
   Mevcut gramer dersleri, soru bankası, S.gkd ilerlemesi ve favoriler değişmez. Ek pratiğin ilerlemesi ayrı tutulur:
   S.gek = { a: {soruId: seçenekId}, f: {soruId: {t: metin, r: 'ref'|'same'|'ok'|'no'}}, done: {dersId: zaman} }
   Kimlikler paketin shg_… kimlikleridir; paket yeniden derlenince değişmez, ilerleme korunur.
   Cümle düzeltmede örnek cevap tek doğru cevap değildir: metin örnekle aynı değilse kullanıcı kendi cevabını karşılaştırır. */

/* ---------- saf işlevler (testler de kullanır) ---------- */
function gekNorm(s) { // yalnız boşluk ve sondaki noktalama; büyük harf, Umlaut ve ß korunur
  return String(s == null ? '' : s).normalize('NFC').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim().replace(/\s*[.!?]+$/, '').replace(/\s+([,;:])/g, '$1');
}
function gekFixEval(q, raw) { // 'ref' örnekle aynı · 'same' hatalı cümle değiştirilmemiş · 'self' kullanıcı karşılaştırır · null boş
  const t = gekNorm(raw); if (!t) return null;
  if (t === gekNorm(q.ref)) return 'ref';
  if (t === gekNorm(q.p)) return 'same';
  return 'self';
}
function gekQDone(st, q) { // soru cevaplandı mı (cümle düzeltmede: örnekle aynı ya da kullanıcı değerlendirdi)
  if (q.t === 'sc') return !!(st.a && st.a[q.id]);
  const f = st.f && st.f[q.id]; return !!(f && (f.r === 'ref' || f.r === 'ok' || f.r === 'no'));
}
function gekQOk(st, q) {
  if (q.t === 'sc') return !!(st.a && st.a[q.id] === q.a);
  const f = st.f && st.f[q.id]; return !!(f && (f.r === 'ref' || f.r === 'ok'));
}
function gekLesStat(st, L) { const n = L.q.filter(q => gekQDone(st, q)).length; return { n, ok: L.q.filter(q => gekQOk(st, q)).length, all: L.q.length, done: n === L.q.length }; }
if (typeof module !== 'undefined' && module.exports) module.exports = { gekNorm, gekFixEval, gekQDone, gekQOk, gekLesStat };

/* ---------- uygulama (tarayıcı) ---------- */
var GEKD = (typeof window !== 'undefined' && window.GEK_DIZIN) || { les: {}, mods: [], byTopic: {}, n: 0 };
var gekCur = null, gekFromGk = null, gekLv = null, gekLoad = 0; // gekLoad: 0 yok, 1 yükleniyor, 2 hata
const GEK_TUR = { eslesen: 'Eşleşen konu', kismi: 'Kısmen eşleşen', yeni: 'Yeni konu' };
function gekSt() { if (!S.gek || typeof S.gek !== 'object') S.gek = {}; const g = S.gek; g.a = g.a || {}; g.f = g.f || {}; g.done = g.done || {}; return g; }
function gekNeed() {
  if (window.GEK_VERI) return true;
  if (gekLoad === 1 || gekLoad === 2) return false;
  gekLoad = 1; const s = document.createElement('script'); s.src = 'gramerekveri.js?v=' + APP_VER.slice(1);
  s.onload = () => { gekLoad = window.GEK_VERI ? 0 : 2; if (tab === 'gekd') render(); };
  s.onerror = () => { gekLoad = 2; s.remove(); if (tab === 'gekd') render(); };
  document.head.appendChild(s); return false;
}
const gekL = id => window.GEK_VERI && window.GEK_VERI.les[id];
const gekDoneId = id => !!gekSt().done[id];
const gekTurChip = e => `<span class="chip gek-${e.tur}">${GEK_TUR[e.tur]}</span>`;
const gekAiNote = () => `<p class="gek-ai">🤖 Yapay zekâ ile üretilmiş özgün pratik · öğretmen incelemesi bekliyor. Resmî Goethe, telc veya DTZ içeriği değildir.</p>`;
const gekDefLv = () => { const l = typeof gkLvl === 'function' ? gkLvl() : 'A1'; return ['A1', 'A2', 'B1'].includes(l) ? l : 'B1'; };
function gekRow(id) {
  const e = GEKD.les[id]; if (!e) return '';
  const k = e.k.length ? `<small class="muted"> · ${e.tur === 'yeni' ? 'ilgili: ' : ''}${e.k.join(', ')}</small>` : '';
  return `<li><button data-gekl="${id}"><span class="tr"><b>${esc(e.tr)}</b>${k}</span><span class="de" lang="de">${esc(e.de)}</span>
    <span class="meta">${gekDoneId(id) ? '<span class="chip mature">✓ Tamam</span> ' : ''}${e.tur !== 'eslesen' ? gekTurChip(e) : ''}</span></button></li>`;
}
function viewGek() {
  const lv = gekLv || gekDefLv(), all = Object.keys(GEKD.les), done = all.filter(gekDoneId).length;
  const P = (window.GEK_VERI && window.GEK_VERI.prov) || null;
  return `<div><h3>➕ Ek gramer pratikleri</h3><p class="muted small">Özgün A1–B1 paketi: ${GEKD.n} kısa ders, her derste anlatım, 2 örnek, 3 seçmeli soru, 1 cümle düzeltme ve konuşma görevi. ${done} ders tamamlandı.</p></div>
    ${gekAiNote()}
    <div class="seg gk-seg" role="group" aria-label="Seviye">${['A1', 'A2', 'B1'].map(l => { const ids = all.filter(id => GEKD.les[id].lv === l);
      return `<button data-geklv="${l}" aria-pressed="${l === lv}">${l}<br><span class="small muted">${ids.filter(gekDoneId).length}/${ids.length}</span></button>`; }).join('')}</div>
    ${GEKD.mods.filter(m => m.lv === lv).map(m => `<div class="exlh">${esc(m.tr)}</div><ul class="slist gk-list">${m.ids.map(gekRow).join('')}</ul>`).join('')}
    <details class="how"><summary>Bu paket hakkında</summary>
      <p class="small">Derslerin çoğu uygulamadaki tam gramer derslerinin konularıyla eşleşir; bunlar ek pratik olarak o konunun sayfasında da görünür. "Yeni konu" etiketliler uygulamada ayrı bir konu olarak yoktur. Seviyeler Satzheft'in önerisidir; resmî müfredat değildir.</p>
      <p class="small">Anlatımlar, örnekler ve alıştırmalar bağımsız olarak yazılmıştır; konu kapsamı bir gramer kitabının içindekiler bölümüyle karşılaştırılmıştır, kitaptan metin, tablo ya da alıştırma aktarılmamıştır. Bu bir hukukî izin beyanı değildir.</p>
      <p class="small">İçerik bir Almanca öğretmeni tarafından incelenmemiştir. Satzheft'in denetiminde bulunan hatalar kayıt altında düzeltilmiştir (ders sayfasında "Düzeltmeler"). Hata görürsen ders sayfasındaki "⚑ Hata bildir" bağlantısını kullan.</p>
      ${P ? `<p class="small muted">Paket: ${esc(GEKD.id)} · şema ${esc(GEKD.sv)}</p>` : ''}
    </details>`;
}
/* Konu sayfasında ek pratik bağlantıları (gramerkatalog konusu → paket dersleri) */
function gekTopicHtml(tid) {
  const ids = GEKD.byTopic[tid] || []; if (!ids.length) return '';
  return `<section class="sheet gk-sec"><h4>Ek pratik</h4><p class="small muted">Özgün A1–B1 paketi · yapay zekâ üretimi, öğretmen incelemesi bekliyor.</p>
    ${ids.map(id => { const e = GEKD.les[id]; return `<button class="lrow" data-gekl="${id}" data-gekfrom="${tid}"><span>➕ <b>${esc(e.tr)}</b> <small class="muted" lang="de">${esc(e.de)} · ${e.lv}</small>${gekDoneId(id) ? ' <small>✓</small>' : ''}</span>${CHEV}</button>`; }).join('')}</section>`;
}
function gekSearchHtml(q) {
  q = (q || '').trim().toLocaleLowerCase('tr'); if (q.length < 2) return '';
  const hit = Object.keys(GEKD.les).filter(id => { const e = GEKD.les[id]; return (e.tr + ' ' + e.de + ' ' + e.lv).toLocaleLowerCase('tr').includes(q); });
  return hit.length ? `<div class="exlh">➕ Ek gramer pratikleri · ${hit.length}</div><ul class="slist gk-list">${hit.slice(0, 12).map(gekRow).join('')}</ul>` : '';
}
const gekGap = p => esc(p).replace('___', '<span class="a2gap">___</span>');
function gekQHtml(L, q, n) {
  const st = gekSt();
  if (q.t === 'sc') {
    const a = st.a[q.id], ans = !!a;
    return `<div class="gek-q" id="gq-${q.id}"><p class="gek-qh"><span class="b1n">${n}</span> <span class="small muted">${esc(q.i)}</span></p>
      <p class="gek-p" lang="de">${gekGap(q.p)}</p>
      <div class="stack" style="gap:6px">${q.o.map(([oid, tx], i) => {
        const cls = !ans ? '' : oid === q.a ? ' ok' : oid === a ? ' bad' : '';
        return `<button class="a2opt${cls}" data-geka="${q.id}:${oid}" ${ans ? 'disabled' : ''} aria-pressed="${a === oid}"><span class="l">${'abc'[i]}</span><span lang="de">${tx === '—' ? '— <small class="muted">(artikel yok)</small>' : esc(tx)}</span></button>`; }).join('')}</div>
      ${ans ? `<p class="exnote${a === q.a ? '' : ' ex'}">${a === q.a ? '✓ Doğru. ' : `✗ Doğrusu: <b lang="de">${esc(q.o.find(o => o[0] === q.a)[1])}</b>. `}${esc(q.e)}</p>` : ''}</div>`;
  }
  const f = st.f[q.id] || {}, r = f.r;
  const fb = !r ? '' : r === 'same' ? `<p class="exnote ex">Cümleyi değiştirmedin; bu cümlede bir hata var. Düzeltip yeniden dene.</p>`
    : `<div class="exnote${r === 'no' ? ' ex' : ''}">${r === 'ref' ? '✓ Örnek cevapla aynı. ' : ''}<b>Örnek doğru cevap:</b> <span lang="de">${esc(q.ref)}</span><br>${esc(q.e)}
      ${r === 'self' ? `<br><small>Bu tek doğru cevap değil. Kendi cevabını karşılaştır: aynı hatayı düzelttin mi?</small><div class="row" style="gap:6px;margin-top:6px"><button class="btn" data-gekself="${q.id}:ok" style="flex:1">Benimki de doğru</button><button class="btn" data-gekself="${q.id}:no" style="flex:1">Benimki yanlıştı</button></div>`
        : r === 'ok' ? '<br><small>Kendi değerlendirmen: doğru.</small>' : r === 'no' ? '<br><small>Kendi değerlendirmen: yanlış.</small>' : ''}</div>`;
  return `<div class="gek-q" id="gq-${q.id}"><p class="gek-qh"><span class="b1n">${n}</span> <span class="small muted">${esc(q.i)}</span></p>
    <p class="gek-p gek-bad" lang="de">${esc(q.p)}</p>
    <textarea class="gek-in" id="gekf-${q.id}" data-gekin="${q.id}" rows="2" lang="de" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Düzeltilmiş cümle">${esc(f.t != null ? f.t : q.p)}</textarea>
    <button class="btn primary wide" data-gekf="${q.id}">Kontrol et</button>${fb}</div>`;
}
function viewGekD() {
  const id = gekCur, e = GEKD.les[id];
  if (!e) { tab = 'gek'; return viewGek(); }
  if (!gekNeed()) return `<div><h3>${esc(e.tr)}</h3></div><section class="sheet gk-sec">${gekLoad === 2 ? `<p>Ders dosyası yüklenemedi. İnternet bağlantını kontrol edip yeniden dene.</p><button class="btn" data-act="gekretry">Yeniden dene</button>` : '<p class="muted">Ders yükleniyor…</p>'}</section>`;
  const L = gekL(id), st = gekSt(), S4 = gekLesStat(st, L), q4 = L.q[3], q4done = gekQDone(st, q4) || (st.f[q4.id] && st.f[q4.id].r === 'self');
  const order = GEKD.mods.flatMap(m => m.ids), i = order.indexOf(id), prev = order[i - 1], next = order[i + 1];
  return `<div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip">${e.lv}</span><span class="chip">Ek pratik</span>${gekTurChip(e)}${S4.done ? '<span class="chip mature">✓ Tamam</span>' : ''}</div>
    <div><h3 class="stitle">${esc(L.tr)}</h3><p class="muted" lang="de" style="margin:0">${esc(L.de)}</p></div>
    ${gekAiNote()}
    <section class="sheet gk-sec"><h4>Konu</h4><p class="small muted">🎯 ${esc(L.obj)}</p><p>${esc(L.exp)}</p><p class="gek-rule"><b>Kısa kural:</b> <span lang="de">${esc(L.rule)}</span></p>
      ${L.tables.map(t => `<div class="gek-tw"><table class="gek-tbl"><caption>${esc(t.tr)}</caption><thead><tr>${t.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map((c, j) => `<td${j ? ' lang="de"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}</section>
    <section class="sheet gk-sec"><h4>Örnekler</h4>${L.ex.map(x => `<details class="gek-ex"><summary lang="de">${esc(x.de)}</summary><p>${esc(x.tr)}</p></details>`).join('')}<p class="small muted">Çeviriyi görmek için cümleye dokun.</p></section>
    <section class="sheet gk-sec"><h4>Alıştırmalar <small class="muted">${S4.n}/${S4.all}${S4.n ? ` · doğru ${S4.ok}` : ''}</small></h4>${L.q.map((q, j) => gekQHtml(L, q, j + 1)).join('<hr class="b1hr">')}</section>
    <section class="sheet gk-sec"><h4>Sık hata</h4>${q4done ? `<p lang="de"><s class="gek-x">${esc(L.cm.incorrectDe)}</s></p><p lang="de" class="gek-v">${esc(L.cm.correctDe)}</p><p class="small">${esc(L.cm.reasonTr)}</p>` : '<p class="small muted">4. alıştırmayı yaptıktan sonra açılır (aynı hatayı işler).</p>'}</section>
    <section class="sheet gk-sec"><h4>🗣️ Konuşma görevi</h4><p>${esc(L.sp.tr)}</p><p class="small muted">Kendi kendine ya da öğretmeninle değerlendir; otomatik puan verilmez, kayıt yapılmaz.</p></section>
    ${e.k.length ? `<section class="sheet gk-sec"><h4>${e.tur === 'yeni' ? 'İlgili konular' : 'Uygulamadaki tam ders'}</h4>${e.k.map(k => { const t = typeof GK_BY !== 'undefined' && GK_BY[k]; return t ? `<button class="lrow" data-gekgk="${k}"><span>📚 <small class="muted">${k}</small> <span lang="de">${esc(t.de)}</span></span>${CHEV}</button>` : ''; }).join('')}</section>` : ''}
    ${L.fix.length ? `<details class="how"><summary>Düzeltmeler (${L.fix.length})</summary>${L.fix.map(f => `<p class="small"><b>${esc(f.id)}</b> · ${esc(f.alan)}<br><s>${esc(f.eski)}</s><br>→ ${esc(f.yeni)}<br><span class="muted">${esc(f.neden)}</span></p>`).join('')}</details>` : ''}
    <div class="row" style="gap:6px">${prev ? `<button class="btn" data-gekl="${prev}" style="flex:1">‹ Önceki</button>` : ''}${next ? `<button class="btn primary" data-gekl="${next}" style="flex:1">Sonraki ›</button>` : ''}</div>
    ${S4.n ? `<button class="btn wide" data-act="gekreset">Bu dersin cevaplarını sıfırla</button>` : ''}
    <p class="muted small">Kimlik: ${esc(id)}</p>${hataBtn('gramer-ek', id, L.de)}`;
}
function gekMarkDone(id) { const L = gekL(id), st = gekSt(); if (L && gekLesStat(st, L).done && !st.done[id]) { st.done[id] = Date.now(); if (typeof markAct === 'function') markAct(); } }
function gekOpen(id, from) { gekCur = id; gekFromGk = from || null; tab = 'gekd'; render(); $('#main').scrollTop = 0; }
function gekRerender(qid) { const y = $('#main').scrollTop; render(); $('#main').scrollTop = y; const el = document.getElementById('gq-' + qid); if (el && el.scrollIntoView && el.getBoundingClientRect().top < 60) el.scrollIntoView({ block: 'start' }); }
function gekHandle(t, a) {
  const d = t.dataset;
  if (d.gekl) { gekOpen(d.gekl, d.gekfrom || (tab === 'gekd' ? gekFromGk : null)); return true; }
  if (d.geklv) { gekLv = d.geklv; render(); return true; }
  if (d.gekgk) { gkTopic = d.gekgk; gkPr = null; tab = 'read'; learnSub = 'grammar'; gkFromT = 'gekd'; render(); $('#main').scrollTop = 0; return true; }
  if (d.geka) {
    const [qid, oid] = d.geka.split(':'), st = gekSt(); if (st.a[qid]) return true; // ilk cevap sayılır; tekrar tıklamak değiştirmez
    st.a[qid] = oid; gekMarkDone(gekCur); save(); gekRerender(qid); return true;
  }
  if (d.gekf) {
    const L = gekL(gekCur), q = L && L.q.find(x => x.id === d.gekf), el = document.getElementById('gekf-' + d.gekf); if (!q || !el) return true;
    const r = gekFixEval(q, el.value); if (!r) { toast('Önce cümleyi yaz.'); return true; }
    gekSt().f[q.id] = { t: el.value, r }; gekMarkDone(gekCur); save(); gekRerender(q.id); return true;
  }
  if (d.gekself) { const [qid, v] = d.gekself.split(':'), f = gekSt().f[qid]; if (f) { f.r = v; gekMarkDone(gekCur); save(); gekRerender(qid); } return true; }
  if (a === 'gekreset') {
    const L = gekL(gekCur); if (!L || !confirm('Bu dersin cevapları silinsin mi? Diğer derslerin ilerlemesi değişmez.')) return true;
    const st = gekSt(); L.q.forEach(q => { delete st.a[q.id]; delete st.f[q.id]; }); delete st.done[gekCur]; save(); render(); return true;
  }
  if (a === 'gekretry') { gekLoad = 0; render(); return true; }
  if (a === 'hback' && tab === 'gekd') { if (gekFromGk) { gkTopic = gekFromGk; gkPr = null; gekFromGk = null; tab = 'read'; learnSub = 'grammar'; } else tab = 'gek'; render(); $('#main').scrollTop = 0; return true; }
  if (a === 'hback' && tab === 'gek') { tab = 'read'; learnSub = 'grammar'; gkTopic = null; render(); $('#main').scrollTop = 0; return true; }
  return false;
}
if (typeof document !== 'undefined') document.addEventListener('input', e => { // yazılan düzeltme kaydedilir (yeniden çizimde kaybolmaz)
  const el = e.target; if (!el.dataset || !el.dataset.gekin) return;
  const f = gekSt().f[el.dataset.gekin]; if (f) { f.t = el.value; if (f.r === 'same') f.r = null; } else gekSt().f[el.dataset.gekin] = { t: el.value, r: null };
});
