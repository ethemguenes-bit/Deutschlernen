/* Sınav kartı ve "Hemen soru çöz" (v158).
   Kart Bugün ekranında ve Sınav bölümünün başında durur: DTZ ya da Goethe B1 seçimi, isteğe bağlı sınav tarihi, bölümler.
   "Hemen soru çöz": tek dokunuşla 10 karışık soru. Yeni soru yazılmadı: DTZ Hören/Lesen setleri (sinav2veri.js, dtzveri.js) ve soru bankasının seçmeli gramer soruları kullanılır.
   Deneme sınavlarının soruları (denemeveri.js) buraya girmez; denemeden önce görülmesinler.
   Kayıt: S.settings.sinav = 'dtz' | 'goethe' | 'yok', S.settings.sinavT = 'YYYY-AA-GG'; S.hs = { 'l0-2.1.0': { k, w, s, t, b, d } } (soru bankasıyla aynı tekrar kuralı: srAdim);
   S.hsg = { d: gün, n: o gün çözülen, t: toplam }. Gramer soruları ortak kayda (S.soru, hata defteri) yazılır. */
const HQ_N = 10, SE_AD = { dtz: 'DTZ', goethe: 'Goethe B1' };
let HQ = null, seAc = false;
const seEx = () => { const x = S.settings.sinav; return x === 'dtz' || x === 'goethe' || x === 'yok' ? x : ''; };
/* Hören/Lesen soruları tek tek: { kind, set, ti, ii, qi, key }. Goethe'de Goethe setlerinin kısa metinli bölümleri ile DTZ'nin benzer metinleri sorulur; uzun metinler (Lesen 1 ve 3, Hören 2-4) tek soru için ağır olduğundan kendi sayfasında kalır. */
function hqSetler(ex, ses) {
  const out = [];
  for (const kind of (ex === 'goethe' ? ['gl', 'gh', 'l', 'h'] : ['l', 'h']).filter(k => ses || !s2Hor(k))) s2Data(kind).forEach((D, set) => D.teile.forEach((t, ti) => {
    if (ex === 'goethe' && !(kind === 'gl' ? t.n === 2 || t.n > 3 : kind === 'gh' ? t.n === 1 : kind === 'l' ? t.n === 3 || t.n === 4 : t.n < 4)) return;
    if (t.typ === 'anz') return; // 8 ilanlı eşleştirme tek soru için uzun
    t.items.forEach((it, ii) => it.qs.forEach((q, qi) => out.push({ kind, set, ti, ii, qi, key: `${s2Key(kind, set, ti)}.${ii}.${qi}` })));
  }));
  return out;
}
const hqSeviye = ex => ex === 'dtz' ? ['A2', 'B1'] : ex === 'goethe' ? ['B1'] : [bgPlan().lvl];
/* Sıra: tekrar zamanı gelenler, hiç görülmeyenler, diğerleri. Yanlış yapılan soru aynı gün değil, ertesi gün öne geçer. */
const hqSira = r => !r ? 1 : r.d && r.d <= gunNo() ? 0 : 2;
const hqSec = (l, rec, n) => shuffle(l.slice()).sort((a, b) => hqSira(rec(a)) - hqSira(rec(b))).slice(0, n);
/* 10 soru: sınav seçiliyse 3 okuma + 2 dinleme (ses yoksa 5 okuma) + 5 gramer; değilse 10 gramer. Aynı metinden iki soru gelmez. */
function hqKur(ex, ses, n = HQ_N) {
  const S1 = [], hs = S.hs || {}, var_ = ex === 'dtz' || ex === 'goethe';
  if (var_) for (const [kind, k] of ses ? [['l', 3], ['h', 2]] : [['l', 5]]) {
    const g = new Set(), l = hqSec(hqSetler(ex, ses).filter(x => s2Hor(x.kind) === (kind === 'h')), x => hs[x.key], 999).filter(x => { const m = `${x.kind}${x.set}.${x.ti}.${x.ii}`; return !g.has(m) && g.add(m); });
    S1.push(...l.slice(0, sbHazir() ? k : kind === 'l' ? n - (ses ? 4 : 0) : 4));
  }
  if (sbHazir()) { const M = soruMap(), lv = hqSeviye(ex), l = Object.keys(M).filter(id => M[id].t === 'sec' && lv.includes(SORU_BANKASI[id].lv)); S1.push(...hqSec(l, soruSt, n - S1.length).map(id => ({ id }))); }
  return shuffle(S1);
}
function hqBasla() {
  const ex = seEx(), ac = () => { const q = hqKur(ex, canSpeak()); if (!q.length) { HQ = null; tab = 'study'; toast('Sorular yüklenemedi. İnternet bağlantını kontrol et.'); render(); return; } HQ = { ex, q, i: 0, ok: 0, wrong: [] }; hqHazir(); render(); $('#main').scrollTop = 0; };
  tab = 'hq'; sess = null; quiz = null;
  if (sbHazir()) return ac();
  const y = HQ = { yuk: true }; render(); // banka ilk kez yükleniyor; bu arada ekrandan çıkıldıysa geri çekilmez
  const bit = () => { if (HQ !== y) return; if (tab === 'hq') ac(); else HQ = null; }; sbYukle().then(bit, bit);
}
/* Sıradaki sorunun ortak biçimi */
function hqSoru(x) {
  if (x.id) { const q = soruMap()[x.id]; return { b: q, soru: q.q, o: q.o, a: q.o.indexOf(q.a[0]), neden: q.n }; }
  const t = s2Data(x.kind)[x.set].teile[x.ti], it = t.items[x.ii], q = it.qs[x.qi];
  return { t, it, q, soru: t.typ === 'gap' ? `Welches Wort passt in Lücke ${x.qi + 1}?` : q.q, o: s2Opts(t, q), a: q.a, neden: q.tip };
}
function hqHazir() {
  const x = HQ.q[HQ.i], z = hqSoru(x), id = z.o.map((_, i) => i);
  HQ.sel = null; HQ.plays = 0; HQ.slow = false; HQ.playing = false;
  HQ.ord = x.id || !(z.q.rf || z.t.m || z.t.typ === 'yn' || z.t.typ === 'ads') ? z.t && z.t.typ === 'board' ? shuffle([0, 1]).concat(2) : shuffle(id) : id; // Richtig/Falsch, Ja/Nein, ilan (açıklama a/b harfini söyler) ve eşleştirme sırası sabit
}
function hqCevap(oi) {
  if (!HQ || HQ.yuk || HQ.i >= HQ.q.length || HQ.sel != null) return;
  const x = HQ.q[HQ.i], z = hqSoru(x), ok = oi === z.a; HQ.sel = oi; s2Stop(); HQ.playing = false;
  if (ok) HQ.ok++; else HQ.wrong.push({ x, v: z.o[oi] });
  if (x.id) { soruKaydet(x.id, ok, 0, { v: z.o[oi], tip: 'sec' }); goalAdd('g'); }
  else { const h = S.hs = S.hs || {}; srAdim(h[x.key] || (h[x.key] = { k: 0, w: 0, s: 0 }), ok); markAct(); }
  const g = S.hsg && S.hsg.d === gunNo() ? S.hsg : { d: gunNo(), n: 0, t: (S.hsg && S.hsg.t) || 0 }; g.n++; g.t++; S.hsg = g;
  save(); render(); const b = $('#hqNext'); if (b) { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); }
}
const hqBugun = () => S.hsg && S.hsg.d === gunNo() ? S.hsg.n : 0;
function viewHq() {
  if (!HQ) return exHead('⚡', 'var(--accent-bg)', 'Hemen soru çöz', '10 karışık soru') + '<button class="a2big" data-act="hqbas">Başla</button>';
  if (HQ.yuk) return exHead('⚡', 'var(--accent-bg)', 'Hemen soru çöz', '') + `<section class="sheet"><p class="muted" style="margin:0" role="status">Sorular yükleniyor…</p></section>`;
  const n = HQ.q.length;
  if (HQ.i >= n) return `<div class="a2wrap"><div class="a2res"><span class="big">${HQ.ok} / ${n}</span><b>${HQ.ok / n >= 0.8 ? 'Çok iyi! 🎉' : HQ.ok / n >= 0.6 ? 'İyi gidiyorsun 👍' : 'Biraz daha alıştırma 💪'}</b><small>Bugün ${hqBugun()} soru çözdün</small></div>
    <button class="a2big" data-act="hqbas">⚡ ${HQ_N} soru daha</button>
    ${HQ.wrong.length ? `<div class="exlh">Yanlışların</div>${HQ.wrong.map(({ x, v }) => { const z = hqSoru(x); return `<div class="a2rv"><small>${hqEtiket(x)}</small><p lang="de">${esc(z.soru)}</p><span class="bad" lang="de">✗ ${esc(v)}</span><span class="ok" lang="de">✓ ${esc(z.o[z.a])}</span><p class="a2tip sm">💡 ${esc(z.neden)}</p></div>`; }).join('')}<p class="exnote">Yanlış cevapladıkların yarından itibaren burada önce sorulur. Gramer yanlışların hata defterine de yazıldı.</p>` : ''}
    <button class="btn wide" data-act="hqbit">Bitir</button></div>`;
  const x = HQ.q[HQ.i], z = hqSoru(x), don = HQ.sel != null, t = z.t, L = i => 'abcdef'[i];
  let ust = '';
  if (t) {
    if (t.intro) ust += `<p class="a2intro" lang="de">${esc(t.intro)}</p>`;
    if (z.it.intro) ust += `<p class="a2intro" lang="de">${esc(z.it.intro)}</p>`;
    if (s2Hor(x.kind)) {
      ust += `<div class="a2aud${HQ.playing ? ' on' : ''}" id="hqaud"><button class="pl" data-act="hqplay" ${HQ.plays >= 2 && !don ? 'disabled' : ''} aria-label="Dinle">${HQ.plays ? '↻' : '▶'}</button><div><div class="wv" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="height:${8 + Math.round(Math.abs(Math.sin(i * 1.7 + x.ii)) * 20)}px"></i>`).join('')}</div><small>${t.aud || S2_AUD[t.n]} · ${don ? 'yeniden dinle' : `dinleme ${HQ.plays} / 2`}</small></div><button class="sp" data-act="hqslow" aria-pressed="${HQ.slow}" aria-label="Yavaş oku">${HQ.slow ? '0,8×' : '1×'}</button></div>`;
      if (don) ust += `<div class="a2tr" lang="de">${Array.isArray(z.it.x) ? z.it.x.map(([w, s]) => `<p><span class="who ${w}">${w}</span>${s2Mark(s, [z.q], true)}</p>`).join('') : `<p>${s2Mark(z.it.x, [z.q], true)}</p>`}</div>`;
    } else if (t.typ === 'board') ust += `<div class="a2board" lang="de"><div class="h">${esc(t.board.t)}</div>${t.board.r.map(([f, s]) => `<div class="r${don && f === z.o[z.a] ? ' hl' : ''}"><b>${esc(f)}</b><span>${esc(s)}</span></div>`).join('')}</div>`;
    else if (t.typ === 'gap') ust += `<div class="a2let" lang="de">${esc(z.it.x).replace(/\[(\d)\]/g, (_, d) => { const g = z.it.qs[d - 1]; return +d - 1 === x.qi ? `<span class="a2gap${don ? HQ.sel === z.a ? ' ok' : ' bad' : ''}">${don ? esc(z.o[HQ.sel]) : d}</span>` : `<b>${esc(g.o[g.a])}</b>`; }).replace(/\n/g, '<br>')}</div>`; // diğer boşluklar dolu gösterilir
    else if (z.it.x) ust += `<div class="a2tr${t.typ === 'yn' ? ' cm' : ''}" lang="de">${s2Mark(z.it.x, [z.q], don).replace(/\n/g, '<br>')}</div>`;
  }
  const g = z.b && GK_BY[z.b.gk];
  return `<div class="a2wrap"><div class="a2top"><span>${hqEtiket(x)}</span><span>${HQ.i + 1} / ${n}</span></div><div class="a2bar" aria-hidden="true"><i style="width:${Math.round(100 * HQ.i / n)}%"></i></div>${ust}
    <div class="a2qq"><p class="a2q" lang="de">${esc(z.soru)}</p>${HQ.ord.map((oi, k) => `<button class="a2opt${don ? oi === z.a ? ' ok' : oi === HQ.sel ? ' bad' : '' : ''}${t && t.typ === 'ads' ? ' ad' : ''}" data-hqa="${oi}" ${don ? 'disabled' : ''}><span class="l">${z.q && z.q.rf ? (oi ? 'F' : 'R') : L(k)}</span><span lang="de">${esc(z.o[oi])}</span></button>`).join('')}</div>
    ${don ? `<p class="a2tip" role="status"><b>${HQ.sel === z.a ? 'Doğru.' : 'Yanlış.'}</b> ${z.b ? `<span lang="de">${esc(soruDolu(z.b))}</span><br>` : ''}${esc(z.neden)}${g ? `<br><span class="muted small">Konu: ${g.id} · <span lang="de">${esc(g.de)}</span></span>` : ''}</p><button class="a2big" id="hqNext" data-act="hqnext">${HQ.i === n - 1 ? 'Sonucu gör' : 'Sonraki →'}</button>` : ''}</div>`;
}
const hqEtiket = x => x.id ? `📚 Gramer · ${esc(SORU_BANKASI[x.id].lv)}` : `${s2Hor(x.kind) ? '🎧 <span lang="de">Hören</span>' : '📰 <span lang="de">Lesen</span>'} · ${s2Goe(x.kind) ? 'Goethe' : 'DTZ'} biçimi, Teil ${s2Data(x.kind)[x.set].teile[x.ti].n}`;

/* ---------- kart ---------- */
/* Sınava kalan gün: null = tarih yok ya da bozuk */
function seKalan(d = S.settings.sinavT) { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(d || ''); return m ? gunNo(new Date(+m[1], m[2] - 1, +m[3], 12).getTime()) - gunNo() : null; }
/* Hören/Lesen (h, l, gh, gl): doğru sayısı / toplam. Her Teil için setteki en iyi sonuç ile burada son cevabı doğru olanlardan büyük olanı sayılır. */
function seIlerleme(kind) {
  const b = s2St().best, hs = S.hs || {}, c = {}; let ok = 0, n = 0;
  for (const k in hs) if (hs[k].s) { const t = k.split('.')[0]; c[t] = (c[t] || 0) + 1; }
  s2Data(kind).forEach((D, s) => D.teile.forEach((t, ti) => { const k = s2Key(kind, s, ti); ok += Math.max(b[k] || 0, c[k] || 0); n += t.items.reduce((a, it) => a + it.qs.length, 0); }));
  return [ok, n];
}
function viewSe() {
  const ex = seEx(), k = seKalan(), var_ = ex === 'dtz' || ex === 'goethe', ayar = !ex || seAc, dz = ex === 'dtz', bug = hqBugun();
  const kalan = k == null ? '' : k > 0 ? `Sınavına ${k} gün` : k === 0 ? 'Sınav günün bugün. Başarılar!' : 'Girdiğin sınav tarihi geçti';
  const T = (e, ad, go, alt) => `<button class="tile" ${go ? `data-go="${go}"` : 'disabled'}><span aria-hidden="true">${e}</span><b lang="de">${ad}</b><small>${alt}</small></button>`, P = x => seIlerleme(x).join(' / ');
  return `<section class="bgcard secard" aria-label="Sınav hazırlığı"><div class="bgtop"><div><h2>${var_ ? SE_AD[ex] + ' hazırlığı' : 'Soru çöz'}</h2><p>${[kalan && var_ ? kalan : '', bug ? `bugün ${bug} soru` : ''].filter(Boolean).join(' · ') || '10 karışık soru, cevabı ve nedeni hemen'}</p></div>${ex ? `<button class="bgedit" data-act="seayar" aria-expanded="${seAc}">Ayarla ▾</button>` : ''}</div>
    ${ayar ? `<div class="bgset"><span>Hangi sınava hazırlanıyorsun?</span>${pills('data-sesec', [['dtz', 'DTZ'], ['goethe', 'Goethe B1'], ['yok', 'Şimdilik yok']], ex)}${var_ ? `<label for="seTarih">Sınav tarihin (isteğe bağlı)</label><input type="date" id="seTarih" value="${esc(S.settings.sinavT || '')}">` : ''}</div>` : ''}
    <button class="bggo" data-act="${HQ && !HQ.yuk && HQ.i < HQ.q.length && HQ.ex === ex ? 'hqdev' : 'hqbas'}">⚡ ${HQ && !HQ.yuk && HQ.i < HQ.q.length && HQ.ex === ex ? `Kaldığın yerden devam et · ${HQ.i + 1} / ${HQ.q.length}` : 'Hemen soru çöz'}</button>
    ${var_ ? `<div class="setiles">${dz ? T('📰', 'Lesen', 'dtzlesen', P('l')) + T('🎧', 'Hören', 'dtzhoren', P('h')) + T('✍️', 'Schreiben', 'dtzschreib', 'görevler') + T('🗣️', 'Sprechen', 'dtzsprech', 'görevler')
      : T('📰', 'Lesen', 'goethelesen', P('gl')) + T('🎧', 'Hören', 'goethehoren', P('gh')) + T('✍️', 'Schreiben', 'goetheschreib', 'görevler') + T('🗣️', 'Sprechen', 'goethesprech', 'görevler')}</div>
    <button class="btn wide" data-go="${dz ? 'dtzdeneme' : 'goetheschmod'}">⏱️ ${dz ? 'DTZ deneme sınavı · 4 bölüm' : 'Schreiben modül denemesi · 60 dk'}</button>${dz ? '' : '<button class="btn wide" data-go="goethesprmod">🗣️ Sprechen modül denemesi · ≈30 dk</button>'}` : ''}</section>`;
}
function seHandle(t, a) {
  const d = t.dataset;
  if (tab === 'hq' && (a === 'hback' || d.tab)) s2Stop();
  if (d.sesec) { S.settings.sinav = d.sesec; HQ = null; seAc = d.sesec !== 'yok'; save(); render(); return true; }
  if (d.hqa !== undefined) { hqCevap(+d.hqa); return true; }
  if (a === 'seayar') { seAc = !seAc; render(); return true; }
  if (a === 'hqbas') { hqBasla(); return true; }
  if (a === 'hqdev') { tab = 'hq'; render(); $('#main').scrollTop = 0; return true; }
  if (a === 'hqbit') { HQ = null; tab = 'study'; render(); $('#main').scrollTop = 0; return true; }
  if (a === 'hqnext' && HQ && HQ.sel != null) { s2Stop(); HQ.i++; if (HQ.i < HQ.q.length) hqHazir(); render(); $('#main').scrollTop = 0; window.scrollTo(0, 0); return true; }
  if (a === 'hqslow' && HQ) { HQ.slow = !HQ.slow; render(); return true; }
  if (a === 'hqplay' && HQ && HQ.q) { const x = HQ.q[HQ.i], z = hqSoru(x), H = HQ, i = HQ.i; if (HQ.plays >= 2 && HQ.sel == null) return true;
    HQ.plays++; HQ.playing = true; render(); s2Speak(s2Parts(z.t, z.it, x.ii), HQ.slow, () => { if (HQ === H && H.i === i) { H.playing = false; const el = $('#hqaud'); if (el) el.classList.remove('on'); } }); return true; }
  return false;
}
document.addEventListener('change', e => { if (e.target.id === 'seTarih') { S.settings.sinavT = e.target.value; save(); render(); } });
