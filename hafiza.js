// Hafıza teknikleri ekranları. Çağrışım ve hikâyeler hafizaveri.js'te; anlam, çoğul, resim, ses ve tekrar takvimi (wg.srs) kelime listesinden gelir.
// Kayıt: S.haf[<kelime kimliği>]=1 (kart görüldü). Kelime tekrarının günü, kelime desteleriyle ortaktır.
/* index.html'de KEL hazır olunca bir kez çağrılır: const HAFIZA = hafKur() */
const hafKur = () => (window.HAFIZA_RAW || '').trim().split('\n').map(l => { const p = l.split('|'), w = KEL.find(x => x.de === p[0]); return w && { de: p[0], tr: w.tr, lv: w.lvl, id: hash(w.de + '|' + w.tr), pr: p[1], cag: p[2], em: p[3], hik: p[4], ex: p[5] ? [p[5], p[6]] : ornekCumle(p[0]) }; }).filter(Boolean);
const HAF_NOT = 'Çağrışımları ve hikâyeleri yapay zekâ yazdı; öğretmen incelemesinden geçmedi. Yalnız hatırlamak içindir, kelimenin kökenini anlatmaz.';
const hafHik = s => esc(s).replace(/\*(.+?)\*/g, '<mark class="hafc">$1</mark>').replace(/_(.+?)_/g, '<b class="hafa">$1</b>');
const hafS = () => { if (!S.haf || typeof S.haf !== 'object') S.haf = {}; return S.haf; };
let hafLv = '', hafI = 0, hafT = null;
const hafListe = () => HAFIZA.filter(x => !hafLv || x.lv === hafLv);
const hafDue = () => { const s = lsJSON('wg.srs', {}), g = S.haf || {}, n = Date.now(); return HAFIZA.filter(x => g[x.id] && s[x.id] && s[x.id].due <= n); };
/* Test: önce günü gelenler, sonra görülüp hiç sorulmamışlar, sonra görülenlerin kalanı. Görülmemiş kart sorulmaz. */
function hafSec(n = 10) {
  const s = lsJSON('wg.srs', {}), g = S.haf || {}, d = hafDue(), L = HAFIZA.filter(x => g[x.id] && !d.includes(x)), y = L.filter(x => !s[x.id]), k = L.filter(x => s[x.id]);
  return [...shuffle(d.slice()), ...shuffle(y), ...shuffle(k)].slice(0, n);
}
const hafKutu = x => { const im = kbildI(x.de); return `<div class="hafg">${im ? `<img src="rehber/img/kelime/${im}" alt="${esc(x.tr)}">` : ''}<span role="img" aria-label="Hikâye resmi">${x.em}</span></div>`; };
const hafCag = x => `<div class="hafk cag"><small>Türkçe çağrışım · okunuşu bu değil</small><b>${esc(x.cag)}</b><p>${hafHik(x.hik)}</p></div>`;
const hafOku = x => `<div class="hafk oku"><small>Gerçek okunuş · yaklaşık yazım</small><b>[${esc(x.pr)}]</b>${canSpeak() ? `<div class="row"><button class="btn" data-say="${esc(x.de)}">${ICON.play} Dinle</button><button class="btn" data-sayslow="${esc(x.de)}">${ICON.slow} Yavaş</button></div>` : ''}</div>`;
const hafEx = x => x.ex ? `<div class="hafex"><p lang="de">${esc(x.ex[0])}</p><span class="muted small">${esc(x.ex[1])}</span>${canSpeak() ? `<button class="iconbtn" data-say="${esc(x.ex[0])}" aria-label="Örnek cümleyi dinle">${ICON.play}</button>` : ''}</div>` : '';

function viewHafiza() {
  const g = S.haf || {}, L = hafListe(), n = HAFIZA.filter(x => g[x.id]).length, d = hafDue().length, lv = [...new Set(HAFIZA.map(x => x.lv))].sort();
  return exHead('💡', 'color-mix(in srgb,#b8860b 16%,var(--sheet))', 'Hafıza teknikleri', `${n} / ${HAFIZA.length} kart görüldü${d ? ` · ${d} tekrar bekliyor` : ''}`)
    + `<p class="exnote">Almanca kelimeyi benzer sesli bir Türkçe kelimeye ve komik bir sahneye bağla. Sahneyi gözünde canlandır, sonra gerçek okunuşu dinleyip tekrar et.</p>`
    + `<button class="btn primary wide" data-act="haftest"${n ? '' : ' disabled'}>Hatırlama testi${n ? ` (${Math.min(10, n)})` : ' · önce birkaç kart aç'}</button>`
    + pills('data-haflv', [['', 'Hepsi'], ...lv.map(l => [l, l])], hafLv)
    + L.map((x, i) => `<button class="exrow" data-haf="${i}"><span class="e" aria-hidden="true">${[...new Intl.Segmenter('tr', { granularity: 'grapheme' }).segment(x.em)][0].segment}</span><span class="l"><span lang="de">${artHtml(x.de)}</span><br><span class="muted small">${esc(x.tr)}</span></span><small>${g[x.id] ? '✓' : x.lv}</small>${CHEV}</button>`).join('')
    + `<p class="exnote">${HAF_NOT}</p>`;
}
function viewHafizaK() {
  const L = hafListe(), x = L[hafI]; if (!x) return viewHafiza();
  const cg = cogulYaz(x.de);
  return exHead('💡', 'color-mix(in srgb,#b8860b 16%,var(--sheet))', 'Hafıza kartı', `${hafI + 1} / ${L.length} · ${x.lv}`)
    + `<section class="sheet hafcard">${hafKutu(x)}<p class="hafw" lang="de">${artHtml(x.de)}</p>${cg ? `<span class="muted small">${esc(cg)}</span>` : ''}<b class="haft">${esc(x.tr)}</b>${hafCag(x)}${hafOku(x)}${hafEx(x)}</section>
    <div class="row" style="flex-wrap:nowrap"><button class="btn" data-act="hafgit" data-v="-1" style="flex:1"${hafI ? '' : ' disabled'}>Önceki</button><button class="btn primary" data-act="hafgit" data-v="1" style="flex:1">${hafI + 1 < L.length ? 'Sonraki' : 'Listeye dön'}</button></div><p class="exnote">${HAF_NOT}</p>`;
}
function hafAc(i) { hafI = i; const x = hafListe()[i]; if (x && !hafS()[x.id]) { hafS()[x.id] = 1; markAct(); save(); } tab = 'hafizak'; render(); $('#main').scrollTop = 0; }
/* ---------- Hatırlama testi ---------- */
function hafBasla() { const q = hafSec(); if (!q.length) return; hafT = { q, n: q.length, i: 0, ok: 0, ip: false, r: null, bak: [] }; tab = 'hafizat'; render(); $('#main').scrollTop = 0; }
/* 'ok' | 'art' (kelime doğru, artikel eksik ya da yanlış) | 'no' */
function hafKontrol(de, v) {
  const nt = s => s.trim().split(/\s+/).map(w => normTok(w, 'de')).filter(Boolean).join(' '), a = nt(de), b = nt(v), art = /^(der|die|das) /;
  return a === b ? 'ok' : art.test(a) && a.replace(art, '') === b.replace(art, '') ? 'art' : 'no';
}
function hafCevap(v) {
  const T = hafT; if (!T || T.r || !T.q[T.i]) return; if (v !== null && !v.trim()) { toast('Önce cevabını yaz'); return; }
  const x = T.q[T.i], re = T.i >= T.n, r = v === null ? 'no' : hafKontrol(x.de, v); T.r = { r, v: v || '' };
  if (!re) { if (r === 'ok' && !T.ip) { T.ok++; bgKelNot(x.id, true); } else if (r !== 'ok') bgKelNot(x.id, false); // ipucuyla bilinen kelimenin tekrar günü değişmez
    if (r !== 'ok' || T.ip) { T.q.push(x); T.bak.push(x); } }
  markAct(); render(); if (S.settings.autoSpeak) speak(x.de);
}
function viewHafizaT() {
  const T = hafT; if (!T) return viewHafiza();
  if (T.i >= T.q.length) return exHead('💡', 'var(--accent-bg)', 'Hatırlama testi', 'Bitti') + `<section class="sheet stack"><h3>${T.ok} / ${T.n} kelimeyi ipucusuz hatırladın</h3>${T.bak.length ? `<p class="muted" style="margin:0">Tekrar bakman gerekenler:</p><div class="mesk">${T.bak.map(x => `<div><span class="t"><b lang="de">${artHtml(x.de)}</b><span>${esc(x.tr)} · çağrışım: ${esc(x.cag)}</span></span></div>`).join('')}</div>` : ''}
    <button class="btn primary wide" data-act="haftest">Yeni test</button><button class="btn wide" data-act="hafliste">Kartlara dön</button></section>`;
  const x = T.q[T.i], r = T.r, isim = /^(der|die|das) /.test(x.de);
  return exHead('💡', 'var(--accent-bg)', 'Hatırlama testi', T.i >= T.n ? 'Bilemediklerin yeniden' : `${T.i + 1} / ${T.n}`)
    + `<section class="sheet stack"><span class="muted small">Almancası ne?${isim ? ' Artikeliyle yaz.' : ''}</span><b class="haft">${esc(x.tr)}</b>
    ${T.ip && !r ? `<div class="hafk cag"><small>İpucu · Türkçe çağrışım</small><b>${esc(x.cag)}</b></div>` : ''}
    ${!r ? `<form id="hafform" class="stack"><input id="hafin" class="fbox" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Almanca kelime"><button class="btn primary wide">Kontrol et</button></form>
      <div class="row">${T.ip ? '' : '<button class="btn" data-act="hafip">İpucu</button>'}<button class="btn" data-act="hafbil">Bilmiyorum</button></div>`
    : `<div class="hafr ${r.r === 'ok' ? 'ok' : 'no'}"><b>${r.r === 'ok' ? '✓ Doğru' : r.r === 'art' ? 'Kelime doğru, artikeli değil' : '✗ Doğrusu'}</b><p class="hafw" lang="de">${artHtml(x.de)}</p>${r.r !== 'ok' && r.v ? `<span>Senin cevabın: <span lang="de">${esc(r.v)}</span></span>` : ''}</div>${r.r === 'ok' ? '' : hafCag(x)}${hafOku(x)}<button class="btn primary wide" data-act="hafson">Devam</button>`}</section>`;
}
document.addEventListener('submit', e => { if (e.target.id === 'hafform') { e.preventDefault(); hafCevap($('#hafin').value); } });
function hafHandle(t, a) {
  if (t.dataset.haf !== undefined) { hafAc(+t.dataset.haf); return true; }
  if (t.dataset.haflv !== undefined) { hafLv = t.dataset.haflv; render(); return true; }
  if (a === 'haftest') hafBasla();
  else if (a === 'hafgit') { const i = hafI + +t.dataset.v; if (i >= hafListe().length) { tab = 'hafiza'; render(); $('#main').scrollTop = 0; } else hafAc(Math.max(0, i)); }
  else if (a === 'hafip' && hafT) { hafT.ip = true; render(); const i = $('#hafin'); if (i) i.focus(); }
  else if (a === 'hafbil') hafCevap(null);
  else if (a === 'hafson' && hafT) { hafT.i++; hafT.r = null; hafT.ip = false; render(); $('#main').scrollTop = 0; const i = $('#hafin'); if (i) i.focus(); }
  else if (a === 'hafliste') { tab = 'hafiza'; render(); $('#main').scrollTop = 0; }
  else return false;
  return true;
}
