// A1, A2 ve B1 Tekrarı ekranları (v165, v170, v175). Sorular a1tekrarveri.js, a2tekrarveri.js ve b1tekrarveri.js'te; konu numarası 201'den başlıyorsa A2, 301'den başlıyorsa B1'dir. Kayıt: S.a1t[<konu no>] = 20 karakter: 0 çözülmedi, 1 doğru, 2 yanlış (son cevap).
// Seçenek ve metin kuralları orada yazılı. Yazılı cevap denetimi sorular.js'teki soruYazKontrol / soruCumleKontrol ile yapılır.
const A1T_N = 20, A1T_TEST = 20;
let a1tCur = 1, a1tT = null; // açık konu; açık test { ids: [[konu, sıra]], i, ok, wrong, w, … }
const A1T_HEP = [...A1T, ...A2T, ...B1T];
const A1T_SET = {
  a1: { k: 'a1', ad: 'A1 Tekrarı', L: A1T, B: A1T_BOLUM, not: 'Sorular, uygulamaya yüklenen „Almanca A1 Alıştırma Kitapçığı”ndan alındı. Resmî sınav sorusu değildir; öğretmen incelemesi yapılmadı.' },
  a2: { k: 'a2', ad: 'A2 Tekrarı', L: A2T, B: A2T_BOLUM, not: 'Sorular bu uygulama için yapay zekâ yardımıyla yazıldı. Resmî sınav sorusu değildir; öğretmen incelemesi yapılmadı.' },
  b1: { k: 'b1', ad: 'B1 Tekrarı', L: B1T, B: B1T_BOLUM, not: 'Sorular bu uygulama için yapay zekâ yardımıyla yazıldı. Resmî sınav sorusu değildir; öğretmen incelemesi yapılmadı. Yeni konular hazırlanıyor.' }
};
const A1T_EK = { a1: '', a2: '2', b1: '3' }; // karışık test ve yanlışlar: kar, kar2, kar3
const a1tSet = n => A1T_SET[+n > 300 ? 'b1' : +n > 200 ? 'a2' : 'a1'], a1tNo = n => n > 200 ? n % 100 : n; // ekranda görünen konu numarası
const a1tKonu = n => A1T_HEP.find(t => t.n === +n) || A1T[0];
const a1tKayit = n => { const x = S.a1t && typeof S.a1t === 'object' && S.a1t[n]; return typeof x === 'string' && x.length === A1T_N ? x : '0'.repeat(A1T_N); };
const a1tSay = n => { const x = a1tKayit(n); return { ok: x.split('1').length - 1, y: x.split('2').length - 1, bos: x.split('0').length - 1 }; };
const a1tTop = (k = 'a1') => A1T_SET[k].L.reduce((o, t) => { const s = a1tSay(t.n); return { ok: o.ok + s.ok, y: o.y + s.y, bos: o.bos + s.bos }; }, { ok: 0, y: 0, bos: 0 });
/* "soru~doğru|ek doğru~seçenekler" satırını açar */
function a1tSoru(n, i) {
  const t = a1tKonu(n), b = t.b[i < 10 ? 0 : 1], [q, a, o] = b.q[i % 10].split('~');
  return { n: t.n, i, t, b, tur: b.t.split(':')[0], q, a: a.split('|'), o: o ? o.split(',') : b.t.startsWith('s:') ? b.t.slice(2).split(',') : null };
}
const a1tBuyuk = x => x.replace(/^./, c => c.toLocaleUpperCase('de'));
/* Boşluk cümle başındaysa seçenek ve cevap büyük harfle gösterilir */
const a1tBas = q => /^\s*___.*[.?!](\s|$)/.test(q.q) && q.tur !== 'k';
function a1tSecenek(q) {
  let L;
  if (q.tur === 'm') {
    const yak = (q.t.yak || []).filter(p => p.includes(q.a[0])).flat(), H = q.b.q.map(x => x.split('~')[1].split('|')[0]).filter(x => x !== q.a[0] && !yak.includes(x));
    L = [q.a[0], ...shuffle([...new Set(H)]).slice(0, 3)];
  } else if (q.tur === 'c') L = q.q.match(/\(([^)]*)\)\s*$/)[1].split(',')[0].split('/').map(x => x.trim());
  else L = q.o.length > 5 ? [q.a[0].toLowerCase(), ...shuffle(q.o.filter(x => x !== q.a[0].toLowerCase())).slice(0, 3)] : q.o.slice();
  if (a1tBas(q)) L = L.map(a1tBuyuk);
  return q.tur === 's' && q.o.length <= 5 ? L : shuffle(L);
}
const a1tMetin = q => q.tur === 'c' ? q.q.replace(/\s*\([^)]*\)\s*$/, /çoğul/.test(q.q) ? ' (çoğul)' : '') : q.q;
/* Cevabı yerine koyar: tam cümle ya da "soru → cevap" */
function a1tDolu(q) {
  const a = a1tBas(q) ? a1tBuyuk(q.a[0]) : q.a[0]; if (!q.q.includes('___')) return a;
  const p = q.tur === 'k' ? a.split(' / ') : [a]; let k = 0;
  return q.q.replace(/\s*\([^)]*\)/g, '').replace(/___/g, () => p[Math.min(k++, p.length - 1)]);
}
/* Sorusu Türkçe yazılan alıştırmalar (ekran okuyucunun dili için) */
const a1tTr = q => (q.i > 9 && [1, 2, 7, 14, 15, 19, 33, 36].includes(q.n)) || (q.i < 10 && q.n === 50);
const a1tSes = q => ['p', 'n'].includes(q.tur) ? (/^[a-zäöüß ]+$/i.test(q.q) ? q.q : '') : q.tur === 'm' || q.b.t.includes('richtig') ? q.q.replace(/[„“]/g, '') : a1tDolu(q);
const a1tRakam = x => x.toLowerCase().replace(/euro|€|uhr|\s/g, '').replace(/^[.,;]+|[.,;!]+$/g, '');
const a1tSie = /^(sie|ihr|ihre|ihnen)$/i;
function a1tKontrol(q, v) {
  v = v.normalize('NFC').replace(/[’'`´‘]/g, '’').trim();
  if (q.tur === 'n') { // saat 7:30 = 07.30, tarih 12.6.2001 = 12.06.2001; ad ve adres harf farkı gözetmez
    const f = x => { const y = a1tRakam(x); return /^\d+([.:]\d+)+$/.test(y) ? y.split(/[.:]/).map(Number).join(':') : y; };
    return { ok: q.a.some(a => f(a) === f(v)), not: '' };
  }
  if (q.tur === 'p') { const s = a1tRakam(v).replace('.', ','), f = x => /^\d+(,\d{1,2})?$/.test(x) ? Math.round(100 * parseFloat(x.replace(',', '.'))) : NaN; return { ok: f(s) === f(a1tRakam(q.a[0])), not: '' }; }
  if (q.tur === 'k') { const f = x => x.replace(/[\/,…+_-]/g, ' '); return soruYazKontrol({ q: '', a: q.a.map(f), n: '' }, f(v)); }
  if (v.includes('/') && q.a.length > 1) { const L = v.split('/').map(x => x.trim()).filter(Boolean); if (L.length > 1) return { ok: L.every(x => a1tKontrol(q, x).ok), not: '' }; } // jung / neu
  // Sie / sie, Ihr / ihr: cümle başı dışında büyük harf anlamı değiştirir
  const cumle = q.tur === 'a' || /[.!?]$/.test(q.a[0]), w = soruNorm(cumle ? a1tBuyuk(v) : v).split(' '), bas = cumle || a1tBas(q); // Komm! gibi tek sözcük de cümledir
  if (q.a.some(a => { const x = soruNorm(a).split(' '); return x.join(' ').toLowerCase() === w.join(' ').toLowerCase() && x.some((y, k) => (k || !bas) && a1tSie.test(y) && y !== w[k]); }) && !q.a.some(a => soruNorm(a) === w.join(' ')))
    return { ok: false, not: 'Büyük/küçük harf burada anlamı değiştirir (Sie = siz, sie = o/onlar; Ihr = sizin, ihr = onun/onların).' };
  const s = { q: a1tBas(q) ? '___' : '', a: q.a, n: '' };
  return cumle ? soruCumleKontrol(s, v) : soruYazKontrol(s, v);
}
/* ---------- Test ---------- */
function a1tHazirla() { const T = a1tT, x = T.ids[T.i]; T.done = false; T.sel = null; T.txt = ''; T.not = ''; T.opts = null; if (x) { const q = a1tSoru(...x); if ('msc'.includes(q.tur)) T.opts = a1tSecenek(q); } }
function a1tListe(w) {
  const all = n => Array.from({ length: A1T_N }, (_, i) => [n, i]), y = n => all(n).filter(([, i]) => a1tKayit(n)[i] === '2');
  const g = w.match(/^(kar|yan)([23]?)$/); // kar, yan: A1 · kar2, yan2: A2 · kar3, yan3: B1
  if (g) return shuffle(A1T_SET[{ 2: 'a2', 3: 'b1' }[g[2]] || 'a1'].L.flatMap(t => g[1] === 'kar' ? all(t.n) : y(t.n))).slice(0, A1T_TEST);
  const [k, n] = w.split(':'); // hep:5 baştan · dev:5 kalanlar · yan:5 yanlışlar
  return k === 'hep' ? all(+n) : k === 'yan' ? y(+n) : all(+n).filter(([, i]) => a1tKayit(+n)[i] === '0');
}
function a1tBasla(w) {
  const ids = a1tListe(w); if (!ids.length) { toast('Burada çözülecek soru yok.'); return; }
  a1tT = { w, k: a1tSet(ids[0][0]).k, ids, i: 0, ok: 0, wrong: [] }; a1tHazirla(); tab = a1tT.k + 'ts'; render(); $('#main').scrollTop = 0;
}
function a1tYaz(q, ok) { const x = a1tKayit(q.n); if (!S.a1t || typeof S.a1t !== 'object') S.a1t = {}; S.a1t[q.n] = x.slice(0, q.i) + (ok ? 1 : 2) + x.slice(q.i + 1); }
function a1tCevap(v) { // v: seçenek sırası (sayı) ya da yazılan metin; null = cevabı göster
  const T = a1tT; if (!T || T.done || !T.ids[T.i]) return;
  const q = a1tSoru(...T.ids[T.i]); let ok = false;
  if (typeof v === 'number') { T.sel = v; ok = T.opts[v].toLowerCase() === q.a[0].toLowerCase(); }
  else if (v === null) T.gos = true;
  else { if (!v.trim()) { toast('Önce cevabını yaz.'); return; } T.txt = v; const r = a1tKontrol(q, v); ok = r.ok; T.not = r.not; }
  T.done = true; T.dogru = ok; T.kendi = false; if (ok) T.ok++; else T.wrong.push(T.ids[T.i]);
  a1tYaz(q, ok); ksCevap(ok); goalAdd('g'); save(); a1tCiz();
}
function a1tCiz() { const m = $('#main'), y = m.scrollTop; render(); m.scrollTop = y; const b = $('#a1tNext'); if (b && b.focus) { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); } }
function a1tKendi() { // açık cevaplı soru: öğrenci kendi cevabını doğru sayar
  const T = a1tT; if (!T || !T.done || T.dogru || T.gos) return; const q = a1tSoru(...T.ids[T.i]); if (q.tur !== 'a') return;
  T.dogru = T.kendi = true; T.ok++; T.wrong.pop(); a1tYaz(q, true); save(); a1tCiz();
}
/* ---------- Ekranlar ---------- */
function viewA1t(k = 'a1') {
  const { ad: AD, L, B, not } = A1T_SET[k], e = A1T_EK[k], s = a1tTop(k), top = L.length * A1T_N, dev = L.find(t => a1tSay(t.n).bos), yap = top - s.bos;
  return exHead('🔁', 'var(--green-bg)', AD, `${L.length} konu · ${top} soru · her konuda 20 alıştırma`)
    + `<div class="sbar"><div class="meter" aria-hidden="true"><i style="width:${Math.round(100 * s.ok / top)}%"></i></div><span class="cnt">${s.ok} / ${top} doğru</span></div>`
    + (dev ? `<button class="btn primary wide" data-a1tgo="dev:${dev.n}">${yap ? 'Devam et' : 'Başla'}: ${a1tNo(dev.n)}. ${esc(dev.tr)}</button>` : '')
    + `<div class="row" style="gap:8px"><button class="btn" style="flex:1" data-a1tgo="kar${e}">🔀 Karışık ${A1T_TEST} soru</button>${s.y ? `<button class="btn" style="flex:1" data-a1tgo="yan${e}">🔁 Yanlışlarım (${s.y})</button>` : ''}</div>`
    + B.map((ad, b) => !b ? '' : `<div class="exlh">${b}. ${esc(ad)}</div>` + L.filter(t => t.s === b).map(t => { const x = a1tSay(t.n), bit = !x.bos;
      return `<button class="exrow${bit && !x.y ? ' done' : ''}" data-a1tk="${t.n}"><span class="e a1tno" aria-hidden="true">${a1tNo(t.n)}</span><span class="l">${esc(t.tr)}<br><span class="muted small" lang="de">${esc(t.de)}</span></span><small>${x.bos === A1T_N ? '20 soru' : `${bit && !x.y ? '✓ ' : ''}${x.ok}/${A1T_N}`}</small>${CHEV}</button>`; }).join('')).join('')
    + `<p class="exnote">${not}</p>`;
}
function viewA1tK() {
  const t = a1tKonu(a1tCur), s = a1tSay(t.n), k = a1tKayit(t.n), bas = s.bos === A1T_N, set = a1tSet(t.n), on = A1T_HEP.find(x => x.n === t.n - 1), so = A1T_HEP.find(x => x.n === t.n + 1);
  return `<div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip">${set.ad}</span><span class="chip">${a1tNo(t.n)} / ${set.L.length}</span><span class="chip">${esc(set.B[t.s])}</span></div>
    <div><h3 class="stitle">${esc(t.tr)}</h3><p class="muted" lang="de" style="margin:0">${esc(t.de)}</p></div>
    <section class="sheet stack"><h4 style="margin:0">Kural</h4><p style="margin:0">${esc(t.k)}</p>
      ${t.gk.filter(id => GK_BY[id]).map(id => `<button class="lrow" data-gk="${id}"><span>📚 Ayrıntılı ders <small class="muted">${id}</small> <span lang="de">${esc(GK_BY[id].de)}</span></span>${CHEV}</button>`).join('')}</section>
    <section class="sheet stack"><h4 style="margin:0">Alıştırmalar <small class="muted">${s.ok}/${A1T_N} doğru${s.y ? ` · ${s.y} yanlış` : ''}</small></h4>
      <ol class="a1tn" aria-label="Soruların durumu">${[...k].map((c, i) => `<li class="${['', 'ok', 'no'][+c]}"><span aria-hidden="true">${i + 1}</span><span class="sr">${i + 1}: ${['çözülmedi', 'doğru', 'yanlış'][+c]}</span></li>`).join('')}</ol>
      <p class="muted small" style="margin:0">A · ${esc(t.b[0].y)}<br>B · ${esc(t.b[1].y)}</p>
      ${s.bos ? `<button class="btn primary wide" data-a1tgo="dev:${t.n}">${bas ? 'Başla' : `Devam et (${s.bos} soru kaldı)`}</button>` : ''}
      ${s.y ? `<button class="btn${s.bos ? '' : ' primary'} wide" data-a1tgo="yan:${t.n}">Yanlışlarımı çöz (${s.y})</button>` : ''}
      ${bas ? '' : `<button class="btn wide" data-a1tgo="hep:${t.n}">20 soruyu baştan çöz</button>`}</section>
    <details class="how"><summary>Cevap anahtarı</summary><ol class="a1tkey">${k.split('').map((_, i) => { const q = a1tSoru(t.n, i); return `<li>${esc(q.q)} → <b>${esc(q.a[0])}</b></li>`; }).join('')}</ol></details>
    <div class="row" style="gap:8px">${on ? `<button class="btn" data-a1tk="${on.n}" style="flex:1">‹ Önceki</button>` : ''}${so ? `<button class="btn" data-a1tk="${so.n}" style="flex:1">Sonraki ›</button>` : ''}</div>`;
}
function viewA1tS() {
  const T = a1tT; if (!T) { const k = A1T_SET[tab.slice(0, 2)] ? tab.slice(0, 2) : 'a1'; tab = k + 't'; return viewA1t(k); }
  const n = T.ids.length, tek = +T.w.split(':')[1] || 0, geri = tek ? `data-a1tk="${tek}"` : `data-tab="${T.k}t"`, kar = T.w.startsWith('kar');
  const top = `<div class="sbar"><button class="iconbtn" ${geri} aria-label="Testi bitir">${ICON.close}</button><div class="meter" aria-hidden="true"><i style="width:${Math.round(100 * T.i / n)}%"></i></div><span class="cnt">${Math.min(T.i + 1, n)} / ${n}</span></div>`;
  if (T.i >= n) {
    const so = tek && A1T_HEP.find(x => x.n === tek + 1), y = tek ? a1tSay(tek).y : a1tTop(T.k).y;
    return top + `<section class="sheet stack"><h3>${tek ? esc(a1tKonu(tek).tr) : kar ? 'Karışık tekrar' : 'Yanlışlarım'} · bitti</h3>
      <div class="today"><div class="${T.ok === n ? 'n-rev' : ''}"><strong>${T.ok}/${n}</strong><span>doğru</span></div><div class="n-rev"><strong>%${Math.round(100 * T.ok / n)}</strong><span>başarı</span></div><div class="${T.wrong.length ? 'n-learn' : ''}"><strong>${T.wrong.length}</strong><span>yanlış</span></div></div>
      ${T.wrong.length ? `<div class="qwrong"><div class="lang">Tekrar bak</div>${T.wrong.map(x => { const q = a1tSoru(...x); return `<div class="qwr"><b>${esc(q.q)}</b><span>→ ${esc(q.a[0])}</span></div>`; }).join('')}</div>` : '<p class="muted" style="margin:0">Hepsi doğru, tebrikler!</p>'}
      ${y ? `<button class="btn primary wide" data-a1tgo="${tek ? 'yan:' + tek : 'yan' + A1T_EK[T.k]}">Yanlışlarımı çöz (${y})</button>` : ''}
      ${so ? `<button class="btn${y ? '' : ' primary'} wide" data-a1tk="${so.n}">Sıradaki: ${a1tNo(so.n)}. ${esc(so.tr)}</button>` : ''}
      ${kar ? `<button class="btn wide" data-a1tgo="${T.w}">Yeni karışık test</button>` : ''}<button class="btn wide" ${geri}>${tek ? 'Konuya dön' : 'Konulara dön'}</button></section>`;
  }
  const q = a1tSoru(...T.ids[T.i]), tr = q.tur === 'm', al = a1tDolu(q), ek = q.a.slice(1, 5), cok = q.tur === 'a' && q.a[0].includes(' ');
  const cevap = tr || ['n', 'p'].includes(q.tur) ? 'tr' : 'de', attr = `id="a1tIn" lang="${cevap}" aria-label="Cevabın" placeholder="${q.tur === 'k' ? 'fiil / ön ek' : q.tur === 'a' ? 'Almanca cümleyi yaz' : 'Cevabın'}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${T.done ? 'disabled' : ''} class="soruin${T.done ? (T.dogru ? ' good' : ' bad') : ''}"`;
  const govde = T.opts ? `<div class="qopts">${T.opts.map((o, i) => `<button class="qopt${T.done ? (o.toLowerCase() === q.a[0].toLowerCase() ? ' good' : i === T.sel ? ' bad' : '') : ''}" data-a1topt="${i}" ${T.done ? 'disabled' : ''}${tr ? '' : ' lang="de"'}>${esc(o)}</button>`).join('')}</div>`
    : `<form id="a1tForm" class="stack" style="gap:10px">${cok ? `<textarea rows="2" ${attr}>${esc(T.txt)}</textarea>` : `<input type="text"${q.tur === 'p' ? ' inputmode="decimal"' : ''} ${attr} value="${esc(T.txt)}">`}
      ${T.done ? '' : '<button class="btn primary wide">Kontrol et</button><button type="button" class="linkbtn" data-a1tgos="1">Bilmiyorum, cevabı göster</button>'}</form>`;
  const ses = canSpeak() && a1tSes(q);
  const fb = !T.done ? '' : `<div class="qfb ${T.dogru ? 'good' : 'bad'}" role="status"><b>${T.kendi ? 'Kendi değerlendirmen: doğru. Örnek cevap:' : T.dogru ? 'Doğru!' : q.tur === 'a' ? 'Örnek cevap:' : 'Doğrusu:'}</b> <span${tr ? '' : ' lang="de"'}>${T.dogru && T.opts ? (q.q.includes('___') ? esc(al) : '') : esc(al)}</span>${ek.length && !T.opts ? `<br><small>Bunlar da kabul edilir: <span lang="de" style="font-size:inherit">${esc(ek.join(' · '))}</span></small>` : ''}</div>
      ${T.not ? `<p style="margin:0"><b>${esc(T.not)}</b></p>` : ''}
      ${!T.dogru && !T.gos && q.tur === 'a' ? '<p class="muted small" style="margin:0">Bu soruda başka doğru cevaplar da olabilir. Cevabın aynı anlama geliyorsa kendin değerlendir.</p><button class="linkbtn" data-a1tkendi="1">Cevabım da doğru</button>' : ''}
      <div class="row" style="gap:8px">${ses ? `<button class="btn" data-say="${esc(ses)}">${ICON.play} Dinle</button>` : ''}<button class="btn primary" id="a1tNext" data-a1tnext="1" style="flex:1">${T.i + 1 < n ? 'Sonraki' : 'Sonuç'}</button></div>${typeof hataBtn === 'function' ? hataBtn(T.k + '-tekrar', a1tNo(q.n) + '-' + (q.i + 1), q.t.de + ' · ' + q.q + ' → ' + q.a[0]) : ''}`;
  return top + `<section class="sheet stack"><span class="chip" style="align-self:flex-start;white-space:normal">${a1tNo(q.n)} · ${esc(q.t.tr)}</span><div class="lang a1ty">${esc(q.b.y)}</div><div class="prompt"${a1tTr(q) ? '' : ' lang="de"'}>${esc(a1tMetin(q))}</div>${govde}${fb}</section>
    <details class="how"><summary>Kural</summary><p style="margin:8px 0 0">${esc(q.t.k)}</p></details>`;
}
/* index.html'deki tıklama yöneticisi çağırır; işlediyse true döner */
function a1tHandle(t, a) {
  const d = t.dataset;
  if (d.a1tk) { a1tCur = +d.a1tk; tab = a1tSet(a1tCur).k + 'tk'; render(); $('#main').scrollTop = 0; return true; }
  if (d.a1tgo) { const n = +d.a1tgo.split(':')[1]; if (n) a1tCur = n; a1tBasla(d.a1tgo); return true; }
  if (d.a1topt !== undefined) { a1tCevap(+d.a1topt); return true; }
  if (d.a1tgos) { a1tCevap(null); return true; }
  if (d.a1tkendi) { a1tKendi(); return true; }
  if (d.a1tnext && a1tT) { a1tT.i++; a1tT.gos = false; a1tHazirla(); render(); $('#main').scrollTop = 0; const i = $('#a1tIn'); if (i && i.focus) i.focus({ preventScroll: true }); return true; }
  if (a === 'hback' && /^(a1|a2|b1)ts$/.test(tab) && a1tT && a1tT.w.includes(':')) { tab = a1tT.k + 'tk'; render(); $('#main').scrollTop = 0; return true; }
  return false;
}
document.addEventListener('submit', e => { if (e.target.id === 'a1tForm') { e.preventDefault(); a1tCevap($('#a1tIn').value); } });
// Cümle kutusunda Enter yeni satır açmaz, cevabı gönderir
document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.target.id === 'a1tIn' && e.target.tagName === 'TEXTAREA') { e.preventDefault(); a1tCevap(e.target.value); } });
