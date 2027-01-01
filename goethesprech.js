/* ============ Goethe B1 Sprechen modül denemesi (v179) ============
   İçerik ve puanlama formu: goethesprechveri.js. Ses kaydı ve kayıt düğmeleri: sinav3.js (s3RecUi; kayıt yalnız bu cihazda, sayfa kapanınca silinir).
   Uygulama konuşmayı dinleyip puanlamaz: partnerin cümleleri önceden yazılıdır, puanı kişi (ya da yanındaki biri) resmî formdaki ölçütlerle verir.
   Kayıt: S.gsp = { set, mod: 'e' sınav gibi | 'p' alıştırma, cur: { set, mod, ph: 'v' hazırlık | 'b' hazır mısın | 'k' konuşma | 'd' puanlama, t0, th, n: { t, s: [5] }, i, sl, st, sec: { 1, 2 }, r: { ölçüt: bant 0-4 } }, hist: [{ d, set, th, mod, p, r, sec }], g } */
const GSP_DK = 15, GSP_H = ['Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur.', 'Berichten Sie von Ihrer Situation oder einem Erlebnis.', 'Berichten Sie von der Situation in Ihrem Heimatland. Geben Sie Beispiele.', 'Nennen Sie Vor- und Nachteile und sagen Sie Ihre Meinung.', 'Beenden Sie Ihre Präsentation und bedanken Sie sich.'];
const gspSt = () => { const s = S.gsp || (S.gsp = {}); s.hist = s.hist || []; return s; };
const gspL = () => window.GOETHE_SP || [], gspK = () => window.GOETHE_SP_K || [];
let gspTx = false, gspOr = false, gspSaveT = null; // metni göster, örnek cevabı göster (yalnız bu adım)
const gspHead = (t, s) => exHead('🗣️', 'color-mix(in srgb,#7a3fb8 14%,var(--sheet))', t, s);
/* Konuşma adımları. k: 1 = partner konuşur, 0 = sınav görevlisi; q: duyulan, or: örnek cevap, ip: ne yapılacağı */
function gspAdim(c) {
  const X = gspL()[c.set], T = X.th[c.th || 0], G = window.GOETHE_SP_GIRIS;
  return [
    { t: 0, ad: 'Tanışma', k: 0, q: G[0], ip: 'Kısaca tanış. Bu bölüm puanlanmaz.' }, { t: 0, ad: 'Tanışma', k: 0, q: G[1], ip: 'Bir iki cümle yeter.' },
    ...X.t1.d.map(([q, or], i) => ({ t: 1, ad: 'Gemeinsam etwas planen', k: 1, q, or, n: i, son: i === X.t1.d.length - 1, ip: i === X.t1.d.length - 1 ? 'Kararları kısaca özetle.' : 'Tepki ver, öneri yap, sonra sen de bir şey sor.' })),
    { t: 2, ad: 'Ein Thema präsentieren', k: 0, sun: 1, q: `Wir kommen nun zu Teil 2. Sie haben das Thema „${T.thema}“ gewählt. Bitte beginnen Sie mit Ihrer Präsentation.`, or: T.s },
    ...T.f.map(([k, q, or]) => ({ t: 3, ad: 'Fragen beantworten', k, q, or, ip: 'Soruyu iki üç cümleyle cevapla.' })),
    { t: 3, ad: 'Zuhören', k: 1, din: 1, q: X.pr.s, ip: 'Dinle ve kafanda bir soru hazırla.' },
    { t: 3, ad: 'Rückmeldung geben', k: 0, q: `Vielen Dank. Wie hat Ihnen die Präsentation von ${X.w} gefallen? Geben Sie bitte eine Rückmeldung, und stellen Sie auch eine Frage.`, or: `${X.pr.rm} ${X.pr.q}`, ip: 'Önce geri bildirim ver, sonra bir soru sor.' },
    { t: 3, ad: 'Abschluss', k: 1, q: X.pr.a, k2: 'Wir sind am Ende der Prüfung angekommen. Vielen Dank und auf Wiedersehen!', ip: 'Dinle; istersen kısaca tepki ver ve vedalaş.' }];
}
/* Resmî form: bant A–E = azaminin 4/4 … 0'ı. Teil 1 ya da 2'de Erfüllung E ise o bölümün tamamı 0. */
function gspPuan(r) {
  const K = gspK(), b = { 1: 0, 2: 0, 3: 0, 0: 0 }, sifir = {};
  K.forEach((x, i) => { if (x.k === 'Erfüllung' && r[i] === 4) sifir[x.t] = 1; });
  K.forEach((x, i) => { if (r[i] != null && !sifir[x.t]) b[x.t] += x.m * (4 - r[i]) / 4; });
  return { b, top: b[0] + b[1] + b[2] + b[3], tam: K.every((_, i) => r[i] != null) };
}
const gspMax = t => gspK().filter(x => x.t === t).reduce((a, x) => a + x.m, 0);
function gspSoyle() {
  const c = gspSt().cur; if (!c || c.ph !== 'k') return;
  const a = gspAdim(c)[c.i], P = (x, v) => cumleBol(x).filter(Boolean).map(t => ({ t, v }));
  s2Speak([...(Array.isArray(a.q) ? a.q.flatMap(x => P(x, a.k)) : P(a.q, a.k)), ...(a.k2 ? P(a.k2, 0) : [])], false);
}
const gspGorev = X => `<div class="a3task on"><span class="h"><span lang="de">Teil 1 · ${esc(X.t1.h)}</span><span>≈3 dk</span></span><p lang="de">${esc(X.t1.t)}</p><ul lang="de">${X.t1.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;

function viewGsp() {
  const s = gspSt(), c = s.cur, L = gspL(), sel = s.set || 0, mod = s.mod || 'e', X = L[sel];
  const R = (e, n, a, d) => `<div class="a3part"><span class="e" aria-hidden="true">${e}</span><div class="t"><b lang="de">${n}</b><small>${a}</small></div><span class="d">${d}</span></div>`;
  return gspHead('Goethe B1 · Sprechen modül denemesi', 'Hazırlık 15 dk · konuşma ≈15 dk · 100 puan, sınır 60')
    + (c ? `<button class="exrow" data-act="gspdev"><span class="e">⏸️</span><span class="l">Yarım kalan deneme: ${esc(L[c.set].ad)}</span><small>${{ v: 'hazırlık', b: 'konuşma', k: 'konuşma', d: 'puanlama' }[c.ph]}</small>${CHEV}</button>` : '')
    + `<div class="a2sets">${L.map((x, i) => `<button data-gspset="${i}" aria-pressed="${i === sel}">${esc(x.ad)}${s.hist.some(h => h.set === i) ? ' ✓' : ''}</button>`).join('')}</div>
    <div class="exseg two" role="group" aria-label="Mod"><button data-gspmod="p" aria-pressed="${mod === 'p'}">🎯 Alıştırma</button><button data-gspmod="e" aria-pressed="${mod === 'e'}">⏱️ Sınav gibi</button></div>
    <p class="a2info">${mod === 'e' ? 'Hazırlık 15 dakikada biter. Konuşurken örnek cevap yok; partnerin söylediklerini dinlersin, metin istersen açılır.' : 'Süre sınırı yok. Söylenenler yazılı da görünür, her adımda örnek cevaba bakabilirsin.'}</p>`
    + R('📝', 'Vorbereitung', 'İki konudan birini seç, not al', '15 dk') + R('🤝', 'Teil 1 · Gemeinsam etwas planen', `${esc(X.t1.tr)} · partnerin: ${esc(X.w)}`, '≈3 dk') + R('🎤', 'Teil 2 · Ein Thema präsentieren', '5 slayt, notlarına bakarak', '≈3 dk') + R('💬', 'Teil 3 · Über ein Thema sprechen', 'Soruları cevapla, partnerine geri bildirim ver ve soru sor', '≈2 dk')
    + `<p class="a3rule">ℹ️ Uygulama konuşmanı <b>anlamaz ve puanlamaz</b>. Partnerin cümleleri önceden yazılıdır ve cihazın sesiyle okunur. Sonda kaydını dinleyip resmî formdaki ölçütlerle puanı sen verirsin; yanında Almanca bilen biri varsa o versin.</p>
    <button class="a2big" data-act="gspbas">▶ ${c ? 'Yeni deneme başlat' : 'Denemeyi başlat'}</button>`
    + (s.hist.length ? `<div class="exlh">Önceki denemeler</div>${s.hist.map((h, i) => [h, i]).slice(-6).reverse().map(([h, i]) => `<button class="a3hist" data-gsphist="${i}"><span>${new Date(h.d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })} · ${esc((L[h.set] || {}).ad || '')}</span><small>kendi puanlaman</small><b class="${h.p >= 60 ? '' : 'u'}">${h.p} / 100</b></button>`).join('')}` : '')
    + `<p class="a2info">Görevler bu uygulama için yapay zekâ ile yazıldı; resmî sınav sorusu değildir ve uzman incelemesinden geçmedi. Biçim ve puanlama formu: Goethe-Institut, B1 model ve alıştırma seti.</p>`;
}
function viewGspQ() {
  const s = gspSt(), c = s.cur;
  if (s.g != null && s.hist[s.g]) return gspSonuc(s.hist[s.g]);
  if (!c || !gspL()[c.set]) return viewGsp();
  const X = gspL()[c.set], ad = `${esc(X.ad)} · ${c.mod === 'e' ? 'sınav gibi' : 'alıştırma'}`;
  if (c.ph === 'v') {
    const T = c.th == null ? null : X.th[c.th], son = c.t0 + GSP_DK * 60000;
    return `<div class="a3sticky"><small>Hazırlık · ${ad}</small>${c.mod === 'e' ? `<b class="tm" data-s2timer data-end="${son}">${s2TT(son)}</b>` : `<b class="tm" data-s2up="${c.t0}">⏱ 0:00</b>`}</div>
      <p class="a2info">Tam cümle değil, kısa notlar yaz. Konuşurken bu notları göreceksin. Sınavda sözlük ve telefon yasaktır.</p>${gspGorev(X)}
      <label class="exlh" for="gspn-t">Teil 1 notların</label><textarea id="gspn-t" class="a2ed" lang="de" rows="4" spellcheck="false" placeholder="Öneriler, sorular …">${esc(c.n.t || '')}</textarea>
      <div class="exlh">Teil 2 · Bir konu seç</div>${X.th.map((t, i) => `<button class="a3task${c.th === i ? ' on' : ''}" data-gspth="${i}" aria-pressed="${c.th === i}"><span class="h"><span lang="de">Thema ${i + 1}</span><span>${c.th === i ? '✓ seçildi' : ''}</span></span><p lang="de"><b>${esc(t.thema)}</b><br>${esc(t.u)}</p></button>`).join('')}
      ${T ? GSP_H.map((h, i) => `<label class="exlh" for="gspn-${i}">Slayt ${i + 1} · ${esc(window.G_PRAES_H[i])}</label><p class="a2info" lang="de">${esc(h)}</p><textarea id="gspn-${i}" class="a2ed" lang="de" rows="2" spellcheck="false" placeholder="Anahtar kelimeler …">${esc(c.n.s[i] || '')}</textarea>`).join('') : ''}
      <button class="a2big" data-act="gsphazir" ${T ? '' : 'disabled'}>${T ? 'Hazırım, konuşmaya geç →' : 'Önce bir konu seç'}</button>`;
  }
  if (c.ph === 'b') return `<div class="a3brk"><span class="e" aria-hidden="true">🗣️</span><b lang="de">Sprechen</b><small>≈15 dakika · ${ad}</small><p>Sessiz bir yer bul ve sesi aç. Her adımda önce dinle, sonra <b>sesli</b> cevap ver. Kaydetmek isteğe bağlı; kayıt sonda puan verirken işine yarar.</p></div>
    <p class="a2info">🎙️ Kaydı yalnız sen başlatırsın. Kayıt bu cihazdan çıkmaz ve uygulama kapanınca silinir.</p><button class="a2big" data-act="gspgo">▶ Konuşma başlasın</button>`;
  if (c.ph === 'd') return gspForm(c);
  const A = gspAdim(c), a = A[c.i], W = a.k ? esc(X.w) : 'Sınav görevlisi', goster = c.mod === 'p' || gspTx || !canSpeak(), T = X.th[c.th], son = c.i === A.length - 1;
  let b = `<div class="a3sticky"><small lang="de">${a.t ? 'Teil ' + a.t + ' · ' : ''}${esc(a.ad)}</small><b class="tm" data-s2up="${c.st}">⏱ ${s2Fmt(Math.round((Date.now() - c.st) / 1000))}</b></div><div class="a2bar" aria-hidden="true"><i style="width:${Math.round(100 * c.i / A.length)}%"></i></div>`;
  if (a.t === 1) b += gspGorev(X) + (c.n.t ? `<div class="a2tr mine" lang="de">${esc(c.n.t).replace(/\n/g, '<br>')}</div>` : '');
  const metin = Array.isArray(a.q) ? a.q.join(' ') : a.q;
  b += `<button class="a2bub" data-act="gspsay"><b class="w">🔊 ${W}${a.din ? ` · „<span lang="de">${esc(X.pr.thema)}</span>“` : ''}</b>${goster ? `<span class="a2q" lang="de">${esc(metin)}</span>${a.k2 ? `<b class="w">🔊 Sınav görevlisi</b><span class="a2q" lang="de">${esc(a.k2)}</span>` : ''}` : '<span>Dinlemek için dokun</span>'}</button>`;
  b += `<div class="a2row2"><button data-act="gspsay">🔊 Tekrar dinle</button>${c.mod === 'e' && canSpeak() ? `<button data-act="gsptx" aria-pressed="${gspTx}">${gspTx ? 'Metni gizle' : '📄 Metni göster'}</button>` : `<span class="a3hint">${a.ip || ''}</span>`}</div>`;
  if (a.ip && c.mod === 'e') b += `<p class="a2info">${a.ip}</p>`;
  if (a.sun) { const k = c.sl || 0;
    b += `<div class="a2slide"><span class="n">${k + 1}</span><b>${esc(window.G_PRAES_H[k])}</b><small lang="de">${esc(GSP_H[k])}</small>${c.n.s[k] ? `<p lang="de">${esc(c.n.s[k]).replace(/\n/g, '<br>')}</p>` : '<p class="muted">Bu slayta not yazmadın.</p>'}</div>
      ${s3RecUi('gsp-' + c.i)}${c.mod === 'p' ? gspOrnek(T.s[k]) : ''}
      <div class="a2row2"><button data-act="gspslg" ${k ? '' : 'disabled'}>← Önceki slayt</button><button class="p" data-act="${k < 4 ? 'gspsl' : 'gspnext'}">${k < 4 ? `Slayt ${k + 2} →` : 'Sunumu bitir'}</button></div><p class="a2info">Hedef: toplam yaklaşık 3 dakika. Kaydı başlattıysan slayt değiştirince kayıt sürer.</p>`;
    return b; }
  if (!a.din) b += s3RecUi('gsp-' + c.i);
  if (c.mod === 'p' && a.or) b += gspOrnek(a.or);
  return b + `<button class="a2big" data-act="gspnext">${son ? 'Bitir ve puanla' : A[c.i + 1].t !== a.t ? `Teil ${A[c.i + 1].t} →` : a.din ? 'Dinledim →' : 'Cevapladım →'}</button>`;
}
const gspOrnek = x => `<button class="a2link" data-act="gspor" aria-expanded="${gspOr}">${gspOr ? 'Örneği gizle' : '💡 Örnek cevabı göster'}</button>${gspOr ? `<button class="a2sl" data-say="${esc(x)}"><span class="n">🔊</span><span><b>Örnek</b><small lang="de">${esc(x)}</small></span></button>` : ''}`;
/* Sunum süresi notu: resmî süre kişi başına ≈3 (en çok 4) dakika */
const gspSure = sec => sec == null ? '' : `${s2Fmt(sec)} · ${sec < 120 ? 'kısa kaldı, hedef yaklaşık 3 dakika' : sec > 240 ? 'uzun, hedef yaklaşık 3 dakika' : 'süre uygun'}`;
function gspKayit(c) {
  const A = gspAdim(c), L = A.map((a, i) => [a, S3REC['gsp-' + i]]).filter(x => x[1]);
  return L.length ? `<div class="exlh">Kayıtların</div>${L.map(([a, u]) => `<div class="a3recrow"><small lang="de">${a.t ? 'Teil ' + a.t + ' · ' : ''}${esc(a.ad)}</small><audio controls src="${u}" preload="metadata"></audio></div>`).join('')}` : '<p class="a2info">Ses kaydı yok. Puanı aklında kaldığı kadarıyla ver; bir dahaki sefere kayıt alırsan daha doğru puanlarsın.</p>';
}
function gspForm(c) {
  const K = gspK(), R = gspPuan(c.r), N = { 1: 'Teil 1 · Planen', 2: 'Teil 2 · Präsentieren', 3: 'Teil 3 · Fragen und Rückmeldung', 0: 'Teil 1, 2, 3 · birlikte' }, kal = K.filter((_, i) => c.r[i] == null).length;
  let t = -1;
  return gspHead('Konuşmanı puanla', 'Resmî formdaki 10 ölçüt · A en iyi, E sıfır puan') + gspKayit(c)
    + (c.sec[2] != null ? `<p class="a2info">🎤 Sunum süren: ${gspSure(c.sec[2])}</p>` : '')
    + K.map((x, i) => { const h = x.t !== t ? `<div class="exlh">${N[x.t]} · ${gspMax(x.t)} puan</div>` : ''; t = x.t; const v = c.r[i];
      return h + `<section class="sheet stack" aria-label="${x.k}"><div><b lang="de">${x.k}</b><div class="muted small">${esc(x.tr)}</div></div><div class="a3rate gsp5">${'ABCDE'.split('').map((L, j) => `<button data-gspr="${i}:${j}" aria-pressed="${v === j}" aria-label="${L}: ${x.m * (4 - j) / 4} puan, ${esc(x.e[j])}">${L}<br><small>${x.m * (4 - j) / 4}</small></button>`).join('')}</div>
        ${v != null ? `<p class="a2tip sm"><b>${'ABCDE'[v]}:</b> ${esc(x.e[v])}</p>` : ''}<details class="small"><summary>Harfler ne demek?</summary>${x.e.map((e, j) => `<p class="small" style="margin:4px 0"><b>${'ABCDE'[j]}</b> · ${esc(e)}</p>`).join('')}</details></section>`; }).join('')
    + `<div class="a3est${R.top >= 60 ? '' : ' u'}"><span>${kal ? `${kal} ölçüt kaldı` : 'Toplam'}</span><big>${R.top} / 100</big></div><button class="a2big" data-act="gspbit" ${kal ? 'disabled' : ''}>Sonucu kaydet</button>`;
}
function gspSonuc(h) {
  const X = gspL()[h.set], R = gspPuan(h.r), T = X.th[h.th] || X.th[0], gec = R.top >= 60, K = gspK();
  const bar = (ad, t) => { const v = R.b[t], m = gspMax(t); return `<div class="a3bar"><div class="h"><span style="color:inherit" lang="de">${ad}</span><span class="${v / m >= .6 ? '' : 'u'}">${v} / ${m}</span></div><div class="tr"><i class="${v / m >= .6 ? '' : 'u'}" style="width:${100 * v / m}%"></i></div></div>`; };
  const zayif = K.map((x, i) => [x, h.r[i]]).filter(([, v]) => v >= 2).sort((a, b) => b[0].m * b[1] - a[0].m * a[1]).slice(0, 3);
  const on = t => t === 2 ? ['go:goethepraes', 'Sunum çalış'] : t === 3 ? ['go:goetherm', 'Geri bildirim kalıpları'] : t === 1 ? ['href:rehber.html#/s/planen', 'Planlama diyalogları'] : ['go:konus', 'Konuşma pratiği'];
  const go = [...new Map(zayif.map(([x]) => [x.t, on(x.t)])).values()];
  const O = (ad, l) => `<details class="a2ex"><summary><b>${ad}</b></summary>${l.map(([w, x]) => `<p lang="de">${w ? `<b>${esc(w)}:</b> ` : ''}${esc(x)}</p>`).join('')}</details>`;
  return `<div class="a3badge${gec ? '' : ' u'}"><small>Kendi puanlaman · ${esc(X.ad)}</small><big>${R.top} / 100</big><small>${gec ? 'geçme sınırının (60) üstünde' : `geçme sınırı 60 · ${60 - R.top} puan eksik`}</small></div>
    ${bar('Teil 1 · Planen', 1)}${bar('Teil 2 · Präsentieren', 2)}${bar('Teil 3 · Fragen', 3)}${bar('Aussprache', 0)}
    ${h.sec && h.sec[2] != null ? `<p class="a2info">🎤 Sunum süren: ${gspSure(h.sec[2])}</p>` : ''}
    <p class="a3rule">Bu puan <b>senin değerlendirmen</b>, resmî sonuç değildir. Gerçek sınavda iki sınav görevlisi ayrı ayrı puanlar ve ortalama alınır.</p>
    ${zayif.length ? `<div class="exlh">En çok puan kazandıracaklar</div>${zayif.map(([x, v]) => `<p class="a2tip sm"><b lang="de">${x.t ? 'Teil ' + x.t + ' · ' : ''}${x.k}</b> (${x.m * (4 - v) / 4} / ${x.m}): ${esc(x.tr)}</p>`).join('')}${go.map(([g, ad]) => exRow('📚', ad, g)).join('')}` : ''}
    <div class="exlh">Örnek cevaplar</div>${O('Teil 1 · Planlama diyaloğu', X.t1.d.flatMap(([a, b]) => [[X.w, a], ['Sie', b]]))}${O(`Teil 2 · „${esc(T.thema)}“`, T.s.map(x => ['', x]))}${O('Teil 3 · Sorular ve cevaplar', T.f.flatMap(([k, q, a]) => [[k ? X.w : 'Prüfer', q], ['Sie', a]]))}${O(`Teil 3 · ${esc(X.w)}: „${esc(X.pr.thema)}“`, [...X.pr.s.map(x => [X.w, x]), ['Sie', `${X.pr.rm} ${X.pr.q}`]])}
    <div class="a2row2"><button data-act="gsplist">Denemelere dön</button><button class="p" data-act="gspyeni">↻ Yeni deneme</button></div>`;
}
function gspYukari() { render(); const m = $('#main'); if (m) m.scrollTop = 0; window.scrollTo(0, 0); }
function gspHandle(t, a) {
  const d = t.dataset, s = gspSt(), c = s.cur;
  if (tab === 'goethesprmodq' && (a === 'hback' || d.tab || d.go)) { s3RecStop(); s2Stop(); return false; }
  if (d.gspset != null) { s.set = +d.gspset; save(); render(); return true; }
  if (d.gspmod) { s.mod = d.gspmod; save(); render(); return true; }
  if (d.gsphist != null) { s.g = +d.gsphist; s2Go('goethesprmodq'); return true; }
  if (d.gspth != null && c) { c.th = +d.gspth; save(); render(); return true; }
  if (d.gspr && c) { const [i, v] = d.gspr.split(':'); c.r[i] = +v; save(); render(); return true; }
  if (!a || !a.startsWith('gsp')) return false;
  if (a === 'gspbas') {
    if (c && !confirm('Yarım kalan denemen silinecek. Yeni deneme başlasın mı?')) return true;
    gspKayitSil(); s.g = null; gspTx = gspOr = false; s.cur = { set: s.set || 0, mod: s.mod || 'e', ph: 'v', t0: Date.now(), th: null, n: { t: '', s: ['', '', '', '', ''] }, i: 0, sl: 0, sec: {}, r: {} }; save(); s2Go('goethesprmodq'); return true; }
  if (a === 'gspdev') { s.g = null; if (c && c.ph === 'k') c.st = Date.now(); save(); s2Go('goethesprmodq'); return true; }
  if (a === 'gsplist' || a === 'gspyeni') { s.g = null; save(); s2Go('goethesprmod'); return true; }
  if (!c) return true;
  if (a === 'gsphazir') { if (c.th == null) return true; c.ph = 'b'; save(); gspYukari(); return true; }
  if (a === 'gspgo') { c.ph = 'k'; c.i = 0; c.sl = 0; c.st = Date.now(); gspTx = gspOr = false; save(); gspYukari(); gspSoyle(); return true; }
  if (a === 'gspsay') { gspSoyle(); return true; }
  if (a === 'gsptx') { gspTx = !gspTx; render(); return true; }
  if (a === 'gspor') { gspOr = !gspOr; render(); return true; }
  if (a === 'gspsl' || a === 'gspslg') { c.sl = Math.max(0, Math.min(4, (c.sl || 0) + (a === 'gspsl' ? 1 : -1))); gspOr = false; s2Stop(); save(); render(); return true; }
  if (a === 'gspnext') {
    const A = gspAdim(c), e = A[c.i], n = A[c.i + 1]; s3RecStop(); s2Stop(); gspTx = gspOr = false;
    if (!n || n.t !== e.t || n.sun || e.sun) { if (e.sun) c.sec[2] = Math.round((Date.now() - c.st) / 1000); else if (e.t === 1) c.sec[1] = Math.round((Date.now() - c.st) / 1000); c.st = Date.now(); }
    if (!n) { c.ph = 'd'; markAct(); save(); gspYukari(); return true; }
    c.i++; save(); gspYukari(); gspSoyle(); return true; }
  if (a === 'gspbit') { const R = gspPuan(c.r); if (!R.tam) return true;
    s.hist.push({ d: Date.now(), set: c.set, th: c.th, mod: c.mod, p: R.top, r: c.r, sec: c.sec }); if (s.hist.length > 20) s.hist.shift();
    s.g = s.hist.length - 1; s.cur = null; gspKayitSil(); markAct(); save(); gspYukari(); return true; }
  return false;
}
function gspKayitSil() { s3RecStop(); for (const k in S3REC) if (k.startsWith('gsp-')) { URL.revokeObjectURL(S3REC[k]); delete S3REC[k]; } }
document.addEventListener('input', e => {
  const m = /^gspn-(t|\d)$/.exec(e.target.id || ''), c = gspSt().cur; if (!m || !c) return;
  if (m[1] === 't') c.n.t = e.target.value; else c.n.s[+m[1]] = e.target.value;
  clearTimeout(gspSaveT); gspSaveT = setTimeout(save, 600);
});
/* Sınav gibi modda hazırlık 15 dakikada biter; konu seçilmediyse ilk konu alınır */
setInterval(() => { if (tab !== 'goethesprmodq') return; const s = gspSt(), c = s.cur;
  if (c && s.g == null && c.ph === 'v' && c.mod === 'e' && Date.now() > c.t0 + GSP_DK * 60000) { if (c.th == null) c.th = 0; c.ph = 'b'; toast('⏱ Hazırlık süresi doldu'); save(); gspYukari(); } }, 1000);
