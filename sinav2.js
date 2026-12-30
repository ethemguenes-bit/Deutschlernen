/* ============ Sınav hazırlık Aşama 2: DTZ Hören/Lesen, Sprechen Rückfragen, Goethe görüş yazısı ve sunum ============ */
// İçerik: sinav2veri.js. Kayıt: S.s2 = { mode, set: { h, l }, best: { 'h0-2': 3 }, rq: { id: n }, gm: { id: { text, start, done } }, gp: { id: 1 } }
let S2 = null, S2R = null, S2P = null, S2G = null, s2SaveT = null;
const s2St = () => { const s = S.s2 || (S.s2 = {}); s.set = s.set || { h: 0, l: 0 }; s.best = s.best || {}; s.rq = s.rq || {}; s.gm = s.gm || {}; s.gp = s.gp || {}; return s; };
/* Türler: h, l = DTZ Hören, Lesen; gh, gl = Goethe B1 Hören, Lesen (goetheveri.js, v159) */
const s2Data = k => ({ h: window.DTZ_H, l: window.DTZ_L, gh: window.GOETHE_H, gl: window.GOETHE_L })[k] || [];
const s2Hor = k => k === 'h' || k === 'gh', s2Goe = k => k === 'gh' || k === 'gl', s2Ad = k => s2Hor(k) ? 'Hören' : 'Lesen';
const S2_TAB = { h: ['dtzhoren', 'dtzhq'], l: ['dtzlesen', 'dtzlq'], gh: ['goethehoren', 'goethehq'], gl: ['goethelesen', 'goethelq'] };
const s2Dk = (k, D, teile) => k === 'l' ? teile.length > 1 ? 45 : 9 : teile.reduce((a, ti) => a + (D.teile[ti].dk || 0), 0); // Lesen süresi (dk)
/* Bir Teil'in sonuç anahtarı. Soruları değişen Teil (rev) yeni anahtar alır; eski sonuç kayıtta kalır ama yeni sorulara sayılmaz. */
const s2Key = (kind, set, ti) => `${kind}${set}-${ti}${s2Data(kind)[set].teile[ti].rev ? 'r' : ''}`;
const s2SoruN = D => D.teile.reduce((a, t) => a + t.items.reduce((b, it) => b + it.qs.length, 0), 0);
/* Goethe modül puanı: doğru sayısı × 3,33, yuvarlanır (Durchführungsbestimmungen B1) */
const goethePuan = ok => Math.round(ok * 3.33);
// Aşama 3 denemesinde (S2.dn) sorular denemeveri.js'ten gelir.
/* Denemenin bir bölümü. v: kaydın sürümü; v161'den önceki Lesen kayıtları (v yok) eski Teil 2 ve 4'e göredir. */
const DN_V = 2, dnBol = (dn, k, v) => { const D = window.DTZ_DN[dn]; return k === 'l' && v !== DN_V && D.lEski || D[k]; };
const s2D = () => S2.dn != null ? dnBol(S2.dn, S2.kind, S2.v) : s2Data(S2.kind)[S2.set];
const s2Shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const s2L = n => 'abcdefghij'[n], s2Harf = (t, i) => t.typ === 'anz' && i === t.m.length - 1 ? t.nix || '0' : s2L(i); // 0 (DTZ: X): uygun ilan yok
const s2Fmt = s => { const neg = s < 0; s = Math.abs(s); return (neg ? '−' : '') + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const s2TT = end => { const s = Math.round((end - Date.now()) / 1000); return s > 0 ? '⏱ ' + s2Fmt(s) : '⏱ Süre doldu'; };
const s2Words = t => (t.match(/[A-Za-zÄÖÜäöüß0-9-]+/g) || []);
function s2Stop() { try { if (speech.synth) speech.synth.cancel(); if (speech.tts && speech.tts.stop) speech.tts.stop().catch(() => {}); } catch (e) {} if (S2) S2.playing = null; }

/* ---------- ses: cümle cümle, diyalogda iki ses ---------- */
function s2Parts(t, it, ii) {
  if (Array.isArray(it.x)) return it.x.map(([w, x]) => ({ t: x, v: w === 'B' ? 1 : 0, d: 1, ...(t.wer && t.wer.M && w !== 'B' ? { p: w === 'A' ? 1.25 : 0.95 } : {}) })); // tartışmada üç kişi: iki ses + perde farkı
  return it.x.replace(/(\D[.!?:])\s+/g, (m, a, i, t) => a === 'r.' && /(^|\W)D$/.test(t.slice(0, i)) ? m : a + '\u0000').split('\u0000').map(x => ({ t: x, v: t.n === 4 ? ii % 2 : 0 }));
}
function s2Speak(parts, slow, onEnd) {
  const rate = (S.settings.rate || 0.9) * (slow ? 0.8 : 1);
  if (speech.synth) {
    try {
      speech.synth.cancel();
      const vs = speech.synth.getVoices().filter(v => /^de/i.test(v.lang)), cur = speech.voice && speech.voice.name, alt = vs.find(v => v.name !== cur && /^de[-_]DE/i.test(v.lang)) || vs.find(v => v.name !== cur);
      parts.forEach((p, k) => {
        const u = new SpeechSynthesisUtterance(p.t); u.lang = 'de-DE'; u.rate = rate;
        const v = p.v && alt ? alt : speech.voice; if (v) u.voice = v;
        u.pitch = p.p ? p.p : p.v && !alt ? 0.78 : p.d && !alt ? 1.12 : 1;
        if (k === parts.length - 1) u.onend = u.onerror = () => onEnd && onEnd();
        speech.synth.speak(u);
      });
      return;
    } catch (e) {}
  }
  if (speech.tts) { (async () => { for (const p of parts) { try { await speech.tts.speak(p.t, { language: 'de', rate: Math.min(1.5, Math.max(0.7, rate)), pitch: p.p ? p.p : p.v ? 0.8 : p.d ? 1.12 : 1 }); } catch (e) { break; } } onEnd && onEnd(); })(); return; }
  toast('Bu cihazda seslendirme yok. Metni okuyarak devam edebilirsin.'); onEnd && onEnd();
}

/* ---------- Hören / Lesen çalışması ---------- */
function s2Start(kind, set, mode, teile, dn) {
  const D = dn != null ? dnBol(dn, kind, DN_V) : s2Data(kind)[set], steps = [], ord = {};
  teile.forEach(ti => { const t = D.teile[ti]; t.items.forEach((it, ii) => { steps.push({ ti, ii }); it.qs.forEach((q, qi) => {
    const n = q.rf ? 2 : (q.o || t.m).length, id = [...Array(n).keys()];
    ord[`${ti}.${ii}.${qi}`] = q.rf || t.m || t.typ === 'yn' || t.typ === 'ads' ? id /* ilanlarda açıklama a/b harfini söyler: sıra sabit */ : t.typ === 'board' ? s2Shuf([0, 1]).concat(2) : s2Shuf(id);
  }); }); });
  S2 = { kind, set, dn: dn != null ? dn : null, ...(dn != null ? { v: DN_V } : {}), mode, teile, steps, ord, i: 0, ans: {}, plays: {}, slow: false, playing: null, done: false, end: mode === 'e' && !s2Hor(kind) ? Date.now() + s2Dk(kind, D, teile) * 60000 : 0 }; s2Sakla();
  tab = dn != null ? 'dtzdq' : S2_TAB[kind][1]; render(); $('#main').scrollTop = 0;
}
/* Yarım kalan Goethe çalışması kayıtta durur (sınav gibi modda modül 40–65 dk): S.s2.cur */
function s2Sakla() { if (!S2 || S2.dn != null || !s2Goe(S2.kind)) return; s2St().cur = S2.done ? null : S2; clearTimeout(s2SaveT); s2SaveT = setTimeout(save, 400); }
function s2Getir(k) { const c = s2St().cur; if ((!S2 || S2.done) && c && c.kind === k && s2Data(k)[c.set] && c.steps && c.ans) { S2 = c; S2.playing = null; } }
const s2Opts = (t, q) => q.rf ? ['Richtig', 'Falsch'] : q.o || t.m;
function s2Mark(raw, qs, show) {
  let h = esc(raw); if (!show) return h;
  for (const q of qs) { if (q.h) h = h.replace(esc(q.h), `<mark>${esc(q.h)}</mark>`); if (q.s) h = h.replace(esc(q.s), `<s>${esc(q.s)}</s>`); }
  return h;
}
function s2ItemDone(st) { const it = s2D().teile[st.ti].items[st.ii]; return it.qs.every((q, qi) => S2.ans[`${st.ti}.${st.ii}.${qi}`] != null); }
const S2_AUD = { 1: '📞 Telefon mesajı', 2: '📻 Radyo ve anons', 3: '💬 Konuşma', 4: '🗣️ Görüş' };
function viewS2Task() {
  if (!S2 || (S2.dn != null) !== (tab === 'dtzdq')) return viewS2List(Object.keys(S2_TAB).find(k => S2_TAB[k][1] === tab) || 'h');
  if (S2.done) return viewS2Result();
  const D = s2D(), st = S2.steps[S2.i], t = D.teile[st.ti], it = t.items[st.ii], P = S2.mode === 'p';
  const done = s2ItemDone(st), show = P && done, pk = `${st.ti}.${st.ii}`, plays = S2.plays[pk] || 0, max = P ? 2 : t.mal || 1, HO = s2Hor(S2.kind);
  const top = `<div class="a2top"><span lang="de">${s2Ad(S2.kind)} · ${D.ad} · Teil ${t.n} · Aufgabe ${st.ii + 1} / ${t.items.length}</span><span>${P ? '🎯 Alıştırma' : '⏱️ Sınav gibi'}${S2.end ? ` · <b data-s2timer data-end="${S2.end}">${s2TT(S2.end)}</b>` : ''}</span></div><div class="a2bar"><i style="width:${Math.round(100 * S2.i / S2.steps.length)}%"></i></div>`;
  let body = '';
  if (t.intro) body += `<p class="a2intro" lang="de">${esc(t.intro)}</p>`;
  if (it.intro) body += `<p class="a2intro" lang="de">${esc(it.intro)}</p>`;
  if (HO) {
    body += `<div class="a2aud${S2.playing === pk ? ' on' : ''}" id="s2aud"><button class="pl" data-act="s2play" ${plays >= max ? 'disabled' : ''} aria-label="Dinle">${plays ? '↻' : '▶'}</button><div><div class="wv" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="height:${8 + Math.round(Math.abs(Math.sin(i * 1.7 + st.ii)) * 20)}px"></i>`).join('')}</div><small>${t.aud || S2_AUD[t.n]} · dinleme ${plays} / ${max}</small></div>${P ? `<button class="sp" data-act="s2slow" aria-pressed="${S2.slow}">${S2.slow ? '0,8×' : '1×'}</button>` : ''}</div>`;
    if (!canSpeak()) body += `<p class="a2tip">Bu cihazda seslendirme yok. Metni okuyarak çalışabilirsin.</p>`;
  }
  if (t.typ === 'board') { const right = s2Opts(t, it.qs[0])[it.qs[0].a];
    body += `<div class="a2board" lang="de"><div class="h">${esc(t.board.t)}</div>${t.board.r.map(([f, x]) => `<div class="r${show && f === right ? ' hl' : ''}"><b>${esc(f)}</b><span>${esc(x)}</span></div>`).join('')}</div>`; }
  if (t.typ === 'gap') {
    let n = 0; const letter = esc(it.x).replace(/\[(\d)\]/g, (_, d) => { const qi = +d - 1, q = it.qs[qi], a = S2.ans[`${pk}.${qi}`]; n++;
      return `<span class="a2gap${a == null ? '' : P ? (a === q.a ? ' ok' : ' bad') : ' sel'}">${a == null ? d : esc(q.o[a])}</span>`; }).replace(/\n/g, '<br>');
    body += `<div class="a2let" lang="de">${letter}</div>` + it.qs.map((q, qi) => { const key = `${pk}.${qi}`, a = S2.ans[key];
      return `<div class="a2gq"><b>Boşluk ${qi + 1}</b><div class="a2gopt">${S2.ord[key].map(oi => `<button class="${a == null ? '' : P ? (oi === q.a ? 'ok' : oi === a ? 'bad' : '') : oi === a ? 'sel' : ''}" data-s2a="${key}:${oi}" lang="de" ${P && a != null ? 'disabled' : ''}>${esc(q.o[oi])}</button>`).join('')}</div>${P && a != null ? `<p class="a2tip sm">💡 ${esc(q.tip)}</p>` : ''}</div>`; }).join('');
  } else {
    if (!HO && it.x) body += `<div class="a2tr${t.typ === 'yn' ? ' cm' : ''}" lang="de">${s2Mark(it.x, it.qs, show).replace(/\n/g, '<br>')}</div>`;
    body += it.qs.map((q, qi) => { const key = `${pk}.${qi}`, a = S2.ans[key], o = s2Opts(t, q);
      return `<div class="a2qq"><p class="a2q" lang="de">${esc(q.q)}</p>${S2.ord[key].map((oi, k) => {
        const c = a == null ? '' : P ? (oi === q.a ? 'ok' : oi === a ? 'bad' : '') : oi === a ? 'sel' : '';
        return `<button class="a2opt ${c}${t.typ === 'ads' || t.typ === 'anz' ? ' ad' : ''}" data-s2a="${key}:${oi}" ${P && a != null ? 'disabled' : ''}><span class="l">${q.rf ? (oi ? 'F' : 'R') : t.m ? s2Harf(t, oi) : s2L(k)}</span><span lang="de">${esc(o[oi])}</span></button>`; }).join('')}
        ${P && a != null ? `<p class="a2tip">${a === q.a ? '✅' : '❌'} ${esc(q.tip)}</p>` : ''}</div>`; }).join('');
  }
  if (HO && show) body += `<div class="exlh">Metin</div><div class="a2tr" lang="de">${Array.isArray(it.x) ? it.x.map(([w, x]) => `<p><span class="who ${w}">${esc((t.wer || {})[w] || w)}</span>${s2Mark(x, it.qs, true)}</p>`).join('') : `<p>${s2Mark(it.x, it.qs, true)}</p>`}</div>`;
  const last = S2.i === S2.steps.length - 1;
  const prev = !HO && (S2.dn != null || S2.mode === 'e') ? `<button data-act="s2prev" ${S2.i ? '' : 'disabled'}>← Önceki</button>` : '';
  const foot = (prev ? `<div class="a2row2">${prev}<button class="p" data-act="s2next">${last ? 'Lesen bölümünü bitir' : 'Sonraki →'}</button></div>` : '') + (prev ? '' : `<button class="a2big" data-act="s2next" ${P && !done ? 'disabled' : ''}>${last ? (S2.dn != null ? 'Hören bölümünü bitir' : 'Bitir ve sonucu gör') : 'Sonraki →'}</button>`) + `${!P && !done ? '<p class="a2info" style="text-align:center">Boş bırakabilirsin; sonuç sonda gösterilir.</p>' : ''}`;
  return `<div class="a2wrap">${top}${body}${foot}</div>`;
}
function s2Score() {
  const D = s2D(), per = {}; let ok = 0, n = 0; const wrong = [];
  for (const st of S2.steps) { const t = D.teile[st.ti], it = t.items[st.ii]; it.qs.forEach((q, qi) => { const key = `${st.ti}.${st.ii}.${qi}`, a = S2.ans[key], r = a === q.a;
    per[st.ti] = per[st.ti] || [0, 0]; per[st.ti][1]++; n++; if (r) { per[st.ti][0]++; ok++; } else wrong.push({ t, it, q, a, qi }); }); }
  return { ok, n, per, wrong };
}
function viewS2Result() {
  const D = s2D(), r = s2Score(), full = S2.teile.length === D.teile.length;
  const pct = r.ok / r.n, msg = pct >= 0.8 ? 'Çok iyi! 🎉' : pct >= 0.6 ? 'İyi gidiyorsun 👍' : 'Biraz daha alıştırma 💪';
  return `<div class="a2wrap"><div class="a2res"><span class="big">${r.ok} / ${r.n}</span><b>${msg}</b>${full && s2Goe(S2.kind) ? `<b>${goethePuan(r.ok)} / 100 puan · ${goethePuan(r.ok) >= 60 ? 'geçme sınırının üstünde' : 'geçme sınırı 60'}</b>` : ''}<small lang="de">${s2Ad(S2.kind)} · ${D.ad}${full ? ' · tam test' : ' · Teil ' + D.teile[S2.teile[0]].n}</small></div>
    ${Object.entries(r.per).map(([ti, [a, b]]) => `<div class="a2teil"><span class="n">${D.teile[ti].n}</span><div class="t"><b lang="de">${esc(D.teile[ti].ad)}</b><small>${esc(D.teile[ti].tr)}</small></div><span class="st${a === b ? '' : ' no'}">${a} / ${b}</span></div>`).join('')}
    ${full && s2Goe(S2.kind) ? '<p class="exnote">ℹ️ Goethe puanı: doğru sayısı × 3,33. Her modül ayrı geçilir, sınır 60 puan (18 doğru). Bu bir alıştırma sonucudur, resmî puan değildir.</p>' : full ? `<p class="exnote">ℹ️ Gerçek DTZ'de Hören ve Lesen birlikte puanlanır (45 puan): <b>B1 için 33</b>, A2 için 20 puan gerekir. Dört bölümlük tam deneme: DTZ › Deneme sınavı.</p>` : ''}
    ${r.wrong.length ? `<div class="exlh">Yanlış ya da boş kalanlar</div>${r.wrong.map(w => { const o = s2Opts(w.t, w.q);
      return `<div class="a2rv"><small lang="de">Teil ${w.t.n}</small><p lang="de">${esc(w.q.q || 'Boşluk ' + (w.qi + 1))}</p><span class="bad">${w.a == null ? '— boş' : '✗ ' + esc(o[w.a])}</span><span class="ok" lang="de">✓ ${esc(o[w.q.a])}</span><p class="a2tip sm">💡 ${esc(w.q.tip)}</p></div>`; }).join('')}` : ''}
    <button class="a2big" data-act="s2again">↻ Yeniden dene</button><button class="btn wide" data-act="s2list">Listeye dön</button></div>`;
}
function viewS2List(kind) {
  s2Getir(kind);
  const s = s2St(), set = s.set[kind] || 0, mode = s.mode || 'p', SETS = s2Data(kind), D = SETS[set], H = s2Hor(kind), G = s2Goe(kind), topN = s2SoruN(D);
  const head = G ? exHead(H ? '🎧' : '📰', `color-mix(in srgb,${H ? '#2f4fd8' : '#1b8556'} 14%,var(--sheet))`, `Goethe B1 · ${s2Ad(kind)}`, H ? '4 bölüm · 30 soru · ≈40 dk' : '5 bölüm · 30 soru · 65 dk') : H ? exHead('🎧', 'color-mix(in srgb,#2f4fd8 14%,var(--sheet))', 'DTZ · Hören', '4 bölüm · 20 soru · ≈25 dk') : exHead('📰', 'color-mix(in srgb,#1b8556 14%,var(--sheet))', 'DTZ · Lesen', '5 bölüm · 25 soru · 45 dk');
  const info = mode === 'p' ? (H ? '<b>Alıştırma:</b> her metni 2 kez dinle, istersen yavaşlat; cevaptan sonra metni ve Türkçe açıklamayı gör.' : '<b>Alıştırma:</b> her cevaptan sonra doğrusu, metindeki yeri ve Türkçe açıklama gösterilir.')
    : (H ? (G ? '<b>Sınav gibi:</b> Teil 1 ve 4 iki kez, Teil 2 ve 3 bir kez çalar; açıklama yok, sonuç sonda.' : '<b>Sınav gibi:</b> her metin 1 kez çalar, açıklama yok; sonuç ve yanlışların sonda.') : `<b>Sınav gibi:</b> süre işler (tam test ${G ? 65 : 45} dk), açıklama yok; sonuç ve yanlışların sonda.`);
  const resume = S2 && !S2.done && S2.dn == null && S2.kind === kind ? `<button class="exrow" data-act="s2resume"><span class="e">⏸️</span><span class="l">Yarım kalan çalışman var</span><small lang="de">${esc(SETS[S2.set].ad)} · ${S2.i + 1} / ${S2.steps.length}</small>${CHEV}</button>` : '';
  return head + resume + `<div class="exseg two" role="group" aria-label="Mod"><button data-s2mode="p" aria-pressed="${mode === 'p'}">🎯 Alıştırma</button><button data-s2mode="e" aria-pressed="${mode === 'e'}">⏱️ Sınav gibi</button></div>
    <p class="a2info">${info}</p>
    <div class="a2sets">${SETS.map((x, i) => `<button data-s2set="${kind}:${i}" aria-pressed="${i === set}">${esc(x.ad)}</button>`).join('')}</div>
    ${D.teile.map((t, ti) => { const b = s.best[s2Key(kind, set, ti)], n = t.items.reduce((a, it) => a + it.qs.length, 0);
      return `<button class="a2teil" data-s2teil="${kind}:${ti}"><span class="n">${t.n}</span><span class="t"><b lang="de">${esc(t.ad)}</b><small>${esc(t.tr)} · ${n} soru</small></span><span class="st${b === n ? '' : ' no'}">${b == null ? `0 / ${n}` : `${b === n ? '✓ ' : ''}${b} / ${n}`}</span></button>`; }).join('')}
    <button class="a2big" data-act="s2full" data-k="${kind}">▶ Tam ${s2Ad(kind)} testi · ${topN} soru${s.best[`${kind}${set}-all`] != null ? ` · en iyi ${s.best[`${kind}${set}-all`]}` : ''}</button>
    <p class="a2info">${G ? 'Metinler ve sorular bu uygulama için yapay zekâ ile yazıldı; resmî sınav sorusu değildir ve uzman incelemesinden geçmedi. Bölüm ve soru sayısı Goethe-Institut\'un B1 model sınavına göre.' + (H ? ' Dinleme metinlerini cihazın sesi okur.' : '') : 'Metinler ve sorular bu uygulama için yapay zekâ ile yazıldı; resmî sınav sorusu değildir ve uzman incelemesinden geçmedi. Biçim Goethe-Institut\'un DTZ model sınavına göre.'}</p>`;
}

/* ---------- Sprechen 1B / 2B: Rückfragen ---------- */
const SR2 = window.SpeechRecognition || window.webkitSpeechRecognition || null;
function s2Checks(text) {
  const w = s2Words(text), low = ' ' + text.toLowerCase() + ' ';
  return [
    [w.length >= 8, w.length >= 8 ? `Yeterli uzunluk (${w.length} kelime)` : `Kısa kaldı (${w.length} kelime) · 2 cümle söylemeye çalış`],
    [/\b(weil|denn|deshalb|darum|deswegen|wenn|dass|aber|außerdem)\b/.test(low), 'Bağlaç: weil, aber, deshalb, außerdem …'],
    [/(zum beispiel|z\. ?b\.|oft|manchmal|immer|meistens|jeden|jede|seit|letzte[nrs]?|gestern|früher|einmal|zweimal|besonders)/.test(low), 'Ayrıntı: oft, meistens, seit, zum Beispiel …']];
}
function viewS2Rueck() {
  const s = s2St(), R = window.DTZ_RUECK || [];
  const row = r => { const d = Math.min(5, s.rq[r.id] || 0); return `<button class="a2teil" data-s2r="${r.id}"><span class="n">${r.t}</span><span class="t"><b lang="de">${esc(r.ad)}</b><small>${esc(r.tr)} · 5 soru</small></span><span class="st${d === 5 ? '' : ' no'}">${d === 5 ? '✓ ' : ''}${d} / 5</span></button>`; };
  return exHead('🗣️', 'color-mix(in srgb,#7a3fb8 14%,var(--sheet))', 'DTZ · Rückfragen', 'Sınav görevlisinin ek soruları · 10 konu × 5 soru')
    + `<p class="a2info">Sınavda <b>1B</b> kendini tanıttıktan sonra, <b>2B</b> resmi anlatıp deneyimini söyledikten sonra gelir. Soruyu dinle, sesli cevap ver: 2 cümle yeterli.</p>`
    + `<div class="exlh">1B · kendini tanıtma</div>${R.filter(r => r.t === '1B').map(row).join('')}<div class="exlh">2B · deneyimler</div>${R.filter(r => r.t === '2B').map(row).join('')}`;
}
function viewS2RueckQ() {
  const R = (window.DTZ_RUECK || []).find(r => S2R && r.id === S2R.id); if (!R) return viewS2Rueck();
  const [qd, qt, ex] = R.qs[S2R.i], heard = S2R.heard, last = S2R.i === R.qs.length - 1;
  const answer = heard ? `<div class="a2heard"><small>${S2R.typed ? 'YAZDIĞIN' : 'DUYDUĞUM'}</small><span lang="de">${esc(heard)}</span></div><div class="a2chk">${s2Checks(heard).map(([ok, l]) => `<span class="${ok ? '' : 'x'}">${ok ? '✅' : '⭕'} ${esc(l)}</span>`).join('')}</div>`
    : S2R.typed || !SR2 ? `<textarea id="s2rtext" lang="de" rows="3" spellcheck="false" placeholder="Cevabını Almanca yaz …"></textarea><button class="btn wide" data-act="s2rcheck">Kontrol et</button>`
    : `<div class="a2mic"><button data-act="s2rmic" class="${S2R.listening ? 'on' : ''}" aria-label="Cevabını söyle">🎤</button><small>${S2R.listening ? 'Dinliyorum …' : 'Cevabını söyle'}</small></div><button class="a2link" data-act="s2rtype">⌨️ Yazarak cevap ver</button>`;
  return exHead('🗣️', 'color-mix(in srgb,#7a3fb8 14%,var(--sheet))', `DTZ · ${R.t} Rückfragen`, `<span lang="de">${esc(R.ad)}</span> · Soru ${S2R.i + 1} / ${R.qs.length}`)
    + `<button class="a2bub" data-act="s2rtr"><b class="w">🔊 Sınav görevlisi soruyor</b><span class="a2q" lang="de">${esc(qd)}</span>${S2R.tr ? `<small class="trq">${esc(qt)}</small>` : ''}</button>
    <div class="a2row2"><button data-act="s2rsay">🔊 Tekrar dinle</button><button data-act="s2rtr">${S2R.tr ? 'Türkçeyi gizle' : '🇹🇷 Türkçesi'}</button></div>
    ${answer}
    ${heard || S2R.show ? `<div class="a2ex"><b>Örnek cevap</b><p lang="de">${esc(ex)}</p><button class="btn" data-say="${esc(ex)}">🔊 Örneği dinle</button></div>` : `<button class="a2link" data-act="s2rshow">Örnek cevabı göster</button>`}
    ${heard ? `<button class="btn wide" data-act="s2ragain">🎤 Yeniden cevapla</button>` : ''}
    <button class="a2big" data-act="s2rnext">${last ? 'Konuyu bitir ✓' : 'Sonraki soru →'}</button>`;
}

/* ---------- Goethe B1 Schreiben 2: görüş yazısı ---------- */
const S2_PH = [['Ich bin der Meinung, dass …', 'Ich bin der Meinung, dass '], ['Meiner Meinung nach …', 'Meiner Meinung nach '], ['Einerseits … andererseits …', 'Einerseits '], ['Andererseits …', 'Andererseits '], ['Zum Beispiel …', 'zum Beispiel '], ['Außerdem …', 'Außerdem '], ['Deshalb finde ich …', 'Deshalb finde ich '], ['Zusammenfassend …', 'Zusammenfassend kann man sagen, dass ']];
function s2GChecks(text) {
  const low = ' ' + text.toLowerCase() + ' ', sents = cumleBol(text).filter(x => x.trim()), lastS = (sents[sents.length - 1] || '').toLowerCase(), w = s2Words(text).length;
  return [
    [/(ich finde|meiner meinung nach|ich bin (nicht )?(ganz )?(der|derselben) meinung|ich denke|ich glaube|ich sehe das|ich stimme|für mich|ich verstehe)/.test(low), 'Kendi görüşün (Ich finde …, Meiner Meinung nach …)'],
    [/\b(weil|denn|da|deshalb|darum|deswegen)\b/.test(low), 'Bir neden (weil, denn, deshalb)'],
    [/(zum beispiel|z\. ?b\.|beispielsweise|ich selbst|in meiner familie|bei uns|bei mir)/.test(low), 'Bir örnek ya da kendi deneyimin'],
    [/\b(andererseits|aber|jedoch|trotzdem|allerdings|natürlich)\b/.test(low), 'Karşı görüşe değin (aber, andererseits)'],
    [sents.length > 2 && /(finde|meinung|sollte|glaube|denke|am besten|besser|deshalb|insgesamt|zusammenfassend|also)/.test(lastS), 'Sonuç cümlesi'],
    [w >= 70, `Uzunluk: ${w} kelime (hedef ≈80)`]];
}
const s2GChk = text => s2GChecks(text).map(([ok, l]) => `<span class="${ok ? '' : 'x'}">${ok ? '✅' : '⭕'} ${esc(l)}</span>`).join('');
function viewS2GMein() {
  const s = s2St();
  return exHead('✍️', 'color-mix(in srgb,#d9622b 14%,var(--sheet))', 'Goethe B1 · Görüş yazısı', 'Schreiben Teil 2 · ≈80 kelime · 25 dk')
    + `<p class="a2info">Bir TV programının sitesindeki görüşe kendi fikrini yazarsın: görüşün, bir neden, bir örnek, karşı taraf ve sonuç.</p>`
    + (window.G_MEIN || []).map(g => { const st = s.gm[g.id] || {}; return `<button class="a2teil" data-s2g="${g.id}"><span class="n">✍️</span><span class="t"><b lang="de">${esc(g.thema)}</b><small>${esc(g.tr)}</small></span><span class="st${st.done ? '' : ' no'}">${st.done ? '✓ yazıldı' : st.start ? 'yarım' : ''}</span></button>`; }).join('');
}
function viewS2GMeinQ() {
  const g = (window.G_MEIN || []).find(x => x.id === S2G); if (!g) return viewS2GMein();
  const st = s2St().gm[g.id] || {};
  const task = `<p class="a2info" lang="de">Sie haben im Fernsehen eine Diskussionssendung zum Thema „${esc(g.thema)}“ gesehen. Im Online-Gästebuch der Sendung finden Sie folgende Meinung:</p>
    <p class="a2quote" lang="de">„${esc(g.q)}“ <small>— ${esc(g.who)}</small></p><p class="a2info" lang="de"><b>Schreiben Sie nun Ihre Meinung (circa 80 Wörter).</b></p>`;
  const head = exHead('✍️', 'color-mix(in srgb,#d9622b 14%,var(--sheet))', 'Goethe B1 · Schreiben 2', `<span lang="de">${esc(g.thema)}</span> · ≈80 kelime · 25 dk`);
  if (!st.start) return head + task + `<details class="a2ex"><summary><b>Fikir ver</b></summary>${g.fikir.map(f => `<p>${esc(f)}</p>`).join('')}</details><button class="a2big" data-act="s2gstart">▶ Başla · 25 dk</button>`;
  if (!st.done) return head + task + `<div class="a2meta"><b data-s2timer data-end="${st.start + 25 * 60000}">${s2TT(st.start + 25 * 60000)}</b><span id="s2gn">${s2Words(st.text || '').length} / ≈80 kelime</span></div>
    <textarea id="s2gtext" class="a2ed" lang="de" rows="9" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="Görüşünü buraya yaz …">${esc(st.text || '')}</textarea>
    <div class="a2chk" id="s2gchk">${s2GChk(st.text || '')}</div>
    <div class="exchips">${S2_PH.map(([d, ins], i) => `<button data-s2ph="${i}" lang="de">${esc(d)}</button>`).join('')}</div>
    <button class="a2big" data-act="s2gdone">Bitir ve kontrol et</button>`;
  return head + `<div class="exlh">Senin yazın · ${s2Words(st.text).length} kelime</div><div class="a2tr mine" lang="de">${esc(st.text || '—')}</div>
    <div class="a2chk">${s2GChk(st.text || '')}</div>
    <div class="a2ex"><b>Örnek cevap</b><p lang="de">${esc(g.s)}</p><button class="btn" data-say="${esc(g.s)}">🔊 Örneği dinle</button></div>
    <button class="a2big" data-act="s2gredo">✎ Yeniden yaz</button>`;
}

/* ---------- Goethe B1 Sprechen 2: sunum · Sprechen 3: geri bildirim ---------- */
function viewS2GPraes() {
  const s = s2St();
  return exHead('🎤', 'color-mix(in srgb,#7a3fb8 14%,var(--sheet))', 'Goethe B1 · Sunum', 'Sprechen Teil 2 · ≈3 dk · 5 slayt')
    + `<p class="a2info">Sınavda iki konudan birini seçer, 15 dakika hazırlanırsın. Her slaytta 1–2 cümle söyle. Önce örneği dinle, sonra süre tutarak kendin anlat.</p>`
    + (window.G_PRAES || []).map(p => `<button class="a2teil" data-s2p="${p.id}"><span class="n">🎤</span><span class="t"><b lang="de">${esc(p.thema)}</b><small>${esc(p.tr)}</small></span><span class="st${s.gp[p.id] ? '' : ' no'}">${s.gp[p.id] ? '✓ denendi' : ''}</span></button>`).join('')
    + exRow('💬', 'Teil 3 · Rückmeldung: partnerine soru sor', 'go:goetherm', 'Kalıplar');
}
function viewS2GPraesQ() {
  const p = (window.G_PRAES || []).find(x => S2P && x.id === S2P.id); if (!p) return viewS2GPraes();
  const H = window.G_PRAES_H, head = exHead('🎤', 'color-mix(in srgb,#7a3fb8 14%,var(--sheet))', 'Goethe B1 · Sprechen 2', `<span lang="de">${esc(p.thema)}</span> · ≈3 dk`);
  if (S2P.fin) { const sec = Math.round(S2P.fin / 1000), m = sec < 120 ? 'Biraz kısa kaldı; her slayta bir cümle daha ekle.' : sec > 240 ? 'Biraz uzun; sınavda yaklaşık 3 dakika konuş.' : 'Süre çok iyi! 👍';
    return head + `<div class="a2res"><span class="big">${s2Fmt(sec)}</span><b>${m}</b><small>Hedef: yaklaşık 3:00</small></div><button class="a2big" data-act="s2prun">↻ Yeniden dene</button><button class="btn wide" data-act="s2pback">Slaytlara dön</button>`; }
  if (S2P.run) { const k = S2P.step;
    return head + `<div class="a2meta"><b data-s2up="${S2P.start}">⏱ ${s2Fmt(Math.round((Date.now() - S2P.start) / 1000))}</b><span>Slayt ${k + 1} / 5</span></div><div class="a2bar"><i style="width:${k * 20}%"></i></div>
      <div class="a2slide"><span class="n">${k + 1}</span><b>${esc(H[k])}</b>${S2P.hint ? `<p lang="de">${esc(p.s[k])}</p>` : ''}</div>
      <button class="a2link" data-act="s2phint">${S2P.hint ? 'İpucunu gizle' : '💡 Örnek cümleyi göster'}</button>
      <button class="a2big" data-act="s2pnext">${k === 4 ? 'Bitir ⏹' : 'Sonraki slayt →'}</button>`; }
  return head + p.s.map((x, k) => `<button class="a2sl" data-say="${esc(x)}"><span class="n">${k + 1}</span><span><b>${esc(H[k])}</b><small lang="de">${esc(x)}</small></span></button>`).join('')
    + `<div class="a2row2"><button data-act="s2pall">🔊 Örneği dinle</button><button class="p" data-act="s2prun">⏱️ Süreli dene</button></div>
    <p class="a2info">Bir slayta dokununca o cümle okunur.</p>`;
}
function viewS2GRm() {
  return exHead('💬', 'color-mix(in srgb,#7a3fb8 14%,var(--sheet))', 'Goethe B1 · Rückmeldung', 'Sprechen Teil 3 · geri bildirim ve soru')
    + `<p class="a2info">Partnerin sunumunu bitirince kısa bir geri bildirim ver ve bir soru sor. Sonra senin sunumunla ilgili soruyu cevapla. Kalıba dokununca okunur.</p>`
    + (window.G_RM || []).map(([h, list]) => `<div class="exlh">${esc(h)}</div>${list.map(([de, tr]) => `<button class="a2sl rm" data-say="${esc(de)}"><span class="n">🔊</span><span><b lang="de">${esc(de)}</b><small>${esc(tr)}</small></span></button>`).join('')}`).join('');
}

/* ---------- tıklamalar ---------- */
function s2Go(t) { tab = t; render(); $('#main').scrollTop = 0; }
function s2RSay() { const R = DTZ_RUECK.find(r => r.id === S2R.id); s2Speak([{ t: R.qs[S2R.i][0], v: 0 }], false); }
function s2Handle(t, a) {
  const d = t.dataset;
  if ((a === 'hback' || d.tab) && /^(dtz|goethe)/.test(tab)) s2Stop();
  if (d.s2mode) { s2St().mode = d.s2mode; save(); render(); return true; }
  if (d.s2set) { const [k, i] = d.s2set.split(':'); s2St().set[k] = +i; save(); render(); return true; }
  if (d.s2teil) { const [k, ti] = d.s2teil.split(':'), s = s2St(); s2Start(k, s.set[k] || 0, s.mode || 'p', [+ti]); return true; }
  if (d.s2a && S2) { const i = d.s2a.lastIndexOf(':'), key = d.s2a.slice(0, i), oi = +d.s2a.slice(i + 1);
    if (S2.mode === 'p' && S2.ans[key] != null) return true; S2.ans[key] = oi; markAct(); if (S2.dn != null) { clearTimeout(s2SaveT); s2SaveT = setTimeout(save, 400); } s2Sakla(); render(); return true; }
  if (d.s2r) { S2R = { id: d.s2r, i: 0, heard: '', typed: false, show: false, tr: false }; s2Go('dtzrueckq'); s2RSay(); return true; }
  if (d.s2g) { S2G = d.s2g; s2Go('goethemeinq'); return true; }
  if (d.s2p) { S2P = { id: d.s2p, run: false, step: 0 }; s2Go('goethepraesq'); return true; }
  if (d.s2ph) { const ta = $('#s2gtext'); if (!ta) return true; const ins = S2_PH[+d.s2ph][1], p = ta.selectionStart ?? ta.value.length, pre = ta.value.slice(0, p), sp = pre && !/\s$/.test(pre) ? ' ' : '';
    ta.value = pre + sp + ins + ta.value.slice(ta.selectionEnd ?? p); const np = (pre + sp + ins).length; ta.focus(); ta.setSelectionRange(np, np); s2GInput(ta); return true; }
  if (!a) return false;
  if (a === 's2full') { const k = d.k, s = s2St(); s2Start(k, s.set[k] || 0, s.mode || 'p', s2Data(k)[s.set[k] || 0].teile.map((_, i) => i)); return true; }
  if (a === 's2resume' && S2) { s2Go(S2_TAB[S2.kind][1]); return true; }
  if (a === 's2play' && S2) { const st = S2.steps[S2.i], pk = `${st.ti}.${st.ii}`, max = S2.mode === 'p' ? 2 : s2D().teile[st.ti].mal || 1; if ((S2.plays[pk] || 0) >= max) return true;
    S2.plays[pk] = (S2.plays[pk] || 0) + 1; S2.playing = pk; s2Sakla(); render(); const tt = s2D().teile[st.ti];
    s2Speak(s2Parts(tt, tt.items[st.ii], st.ii), S2.slow, () => { if (S2 && S2.playing === pk) { S2.playing = null; const el = $('#s2aud'); if (el) el.classList.remove('on'); } }); return true; }
  if (a === 's2slow' && S2) { S2.slow = !S2.slow; render(); return true; }
  if (a === 's2next' && S2) { s2Stop();
    if (S2.i < S2.steps.length - 1) { S2.i++; if (S2.dn != null) save(); s2Sakla(); render(); $('#main').scrollTop = 0; window.scrollTo(0, 0); return true; }
    if (S2.dn != null) { s3RunDone(); return true; }
    S2.done = true; s2Sakla(); const r = s2Score(), s = s2St(), key = S2.teile.length > 1 ? `${S2.kind}${S2.set}-all` : s2Key(S2.kind, S2.set, S2.teile[0]); s.best[key] = Math.max(s.best[key] || 0, r.ok);
    if (S2.teile.length > 1) Object.entries(r.per).forEach(([ti, [ok]]) => { const k2 = s2Key(S2.kind, S2.set, ti); s.best[k2] = Math.max(s.best[k2] || 0, ok); });
    save(); render(); $('#main').scrollTop = 0; window.scrollTo(0, 0); return true; }
  if (a === 's2again' && S2) { s2Start(S2.kind, S2.set, S2.mode, S2.teile); return true; }
  if (a === 's2list' && S2) { const k = S2.kind; S2 = null; s2Go(S2_TAB[k][0]); return true; }
  /* Rückfragen */
  if (a === 's2rsay' && S2R) { s2RSay(); return true; }
  if (a === 's2rtr' && S2R) { S2R.tr = !S2R.tr; render(); return true; }
  if (a === 's2rshow' && S2R) { S2R.show = true; render(); return true; }
  if (a === 's2rtype' && S2R) { S2R.typed = true; render(); const x = $('#s2rtext'); if (x) x.focus(); return true; }
  if (a === 's2ragain' && S2R) { S2R.heard = ''; render(); return true; }
  if (a === 's2rcheck' && S2R) { const x = $('#s2rtext'), v = x ? x.value.trim() : ''; if (!v) { toast('Önce cevabını yaz'); return true; } S2R.heard = v; S2R.typed = true; markAct(); render(); return true; }
  if (a === 's2rmic' && S2R) {
    if (!SR2) { S2R.typed = true; render(); return true; } if (S2R.listening) return true; s2Stop();
    const r = new SR2(); r.lang = 'de-DE'; r.interimResults = false; r.maxAlternatives = 1; S2R.listening = true; render();
    r.onresult = e => { S2R.heard = e.results[0][0].transcript || ''; S2R.typed = false; markAct(); };
    r.onerror = e => { S2R.listening = false; toast(e.error === 'not-allowed' ? 'Mikrofon izni verilmedi' : 'Ses anlaşılamadı, tekrar dene'); render(); };
    r.onend = () => { S2R.listening = false; if (tab === 'dtzrueckq') render(); };
    try { r.start(); } catch (e) { S2R.listening = false; render(); } return true; }
  if (a === 's2rnext' && S2R) { const s = s2St(), R = DTZ_RUECK.find(r => r.id === S2R.id); s.rq[R.id] = Math.max(s.rq[R.id] || 0, S2R.i + 1); save();
    if (S2R.i < R.qs.length - 1) { S2R = { ...S2R, i: S2R.i + 1, heard: '', show: false, tr: false }; render(); $('#main').scrollTop = 0; s2RSay(); } else { S2R = null; toast('Konu bitti 🎉'); s2Go('dtzrueck'); } return true; }
  /* görüş yazısı */
  if (a === 's2gstart') { s2St().gm[S2G] = { text: '', start: Date.now() }; save(); render(); const x = $('#s2gtext'); if (x) x.focus(); return true; }
  if (a === 's2gdone') { const g = s2St().gm[S2G]; if (!g || !s2Words(g.text || '').length) { toast('Önce birkaç cümle yaz'); return true; } g.done = 1; markAct(); save(); render(); $('#main').scrollTop = 0; window.scrollTo(0, 0); return true; }
  if (a === 's2gredo') { delete s2St().gm[S2G]; save(); render(); return true; }
  /* sunum */
  if (a === 's2pall' && S2P) { const p = G_PRAES.find(x => x.id === S2P.id); s2Speak(p.s.flatMap(x => cumleBol(x)).map(x => ({ t: x, v: 0 })), false); return true; }
  if (a === 's2prun' && S2P) { s2Stop(); S2P = { id: S2P.id, run: true, step: 0, start: Date.now(), hint: false }; render(); return true; }
  if (a === 's2phint' && S2P) { S2P.hint = !S2P.hint; render(); return true; }
  if (a === 's2pnext' && S2P) { if (S2P.step < 4) { S2P.step++; S2P.hint = false; render(); return true; } S2P.fin = Date.now() - S2P.start; S2P.run = false; s2St().gp[S2P.id] = 1; markAct(); save(); render(); return true; }
  if (a === 's2pback' && S2P) { S2P = { id: S2P.id, run: false, step: 0 }; render(); return true; }
  return false;
}
function s2GInput(ta) {
  const g = s2St().gm[S2G]; if (!g) return; g.text = ta.value;
  const n = $('#s2gn'), c = $('#s2gchk'); if (n) n.textContent = `${s2Words(g.text).length} / ≈80 kelime`; if (c) c.innerHTML = s2GChk(g.text);
  clearTimeout(s2SaveT); s2SaveT = setTimeout(save, 600);
}
document.addEventListener('input', e => { if (e.target.id === 's2gtext') s2GInput(e.target); });
setInterval(() => {
  document.querySelectorAll('[data-s2timer]').forEach(el => { const s = Math.round((+el.dataset.end - Date.now()) / 1000); el.textContent = s > 0 ? '⏱ ' + s2Fmt(s) : '⏱ Süre doldu'; el.classList.toggle('late', s <= 0); });
  document.querySelectorAll('[data-s2up]').forEach(el => { el.textContent = '⏱ ' + s2Fmt(Math.round((Date.now() - +el.dataset.s2up) / 1000)); });
}, 1000);
