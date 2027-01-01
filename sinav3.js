/* ============ Sınav hazırlık Aşama 3: DTZ deneme sınavı, puan hesaplayıcı, Goethe B1 Schreiben modül denemesi ============ */
// İçerik: denemeveri.js. Hören/Lesen bölümleri sinav2.js'in soru ekranını kullanır (S2.dn ile).
// Kayıt: S.s3 = { cur: { dn, ph: 'h'|'l'|'s'|'p'|'r', brk, run, sc: { h, l }, s: { start, task, text, fin, ck }, p: { i, start, r } }, hist: [ … ], calc: { e, d: [hl, s, p], g: [h, l, s, p] }, gs: { … } }
// DTZ puan sınırları (g.a.s.t., „Der DTZ auf einen Blick“): Hören+Lesen B1 33–45, A2 20–32 · Schreiben B1 15–20, A2 7–14 · Sprechen B1 75–100, A2 35–74,5.
let S3REC = {}, S3MR = null, S3GS = null;
const s3St = () => { const s = S.s3 || (S.s3 = {}); s.hist = s.hist || []; s.adv = s.adv || {}; s.calc = s.calc || { e: 'd', d: [33, 15, 75], g: [60, 60, 60, 60] }; s.gs = s.gs || {}; return s; };
const S3_PH = [['h', '🎧', 'Hören', 25], ['l', '📰', 'Lesen', 45], ['s', '✍️', 'Schreiben', 30], ['p', '🗣️', 'Sprechen', 16]];
const S3_LV = ['A2 altı', 'A2', 'B1'];
const s3Lv = (x, b1, a2) => x >= b1 ? 2 : x >= a2 ? 1 : 0;
function dtzErgebnis(hl, s, p) {
  const H = s3Lv(hl, 33, 20), W = s3Lv(s, 15, 7), P = s3Lv(p, 75, 35);
  const g = P === 2 && ((H === 2 && W >= 1) || (W === 2 && H >= 1)) ? 2 : P >= 1 && (H >= 1 || W >= 1) ? 1 : 0;
  return { H, W, P, g };
}
const s3Cur = () => s3St().cur;
let S3ADV = 'b2';
const s3Dn = () => window.DTZ_DN || [];

/* ---------- Schreiben: otomatik ve kendi kontrolleri ---------- */
function s3SAuto(text) {
  const t = (text || '').trim(), low = ' ' + t.toLowerCase() + ' ', w = s2Words(t).length, lines = t.split(/\n+/).map(x => x.trim()).filter(Boolean);
  return [
    [/^(liebe[rs]?|sehr geehrte[rs]?|hallo|guten tag)\b/i.test(t), 'Hitap var (Liebe …, Sehr geehrte …)', 1],
    [/(viele grüße|liebe grüße|herzliche grüße|mit freundlichen grüßen|freundliche grüße|beste grüße|bis bald)/.test(low) && lines.length > 1 && /[A-Za-zÄÖÜäöüß]/.test(lines[lines.length - 1]), 'Selam ve isim var', 1],
    [true, `${w} kelime · DTZ'de kelime sınırı yok; her maddeye 1–2 cümle yeter`, 0]];
}
function s3SScore(c) {
  const T = s3Dn()[c.dn].s[c.s.task], ck = c.s.ck || [];
  // Kaba tahmin: 4 madde × 3 + hitap 1 + selam 1 + anlaşılırlık 3 + bağlantılı metin 3 = 20. Resmî puanlama değildir.
  return T.p.reduce((a, _, i) => a + (ck[i] ? 3 : 0), 0) + (ck[4] ? 3 : 0) + (ck[5] ? 3 : 0) + s3SAuto(c.s.text).reduce((a, [ok, , p]) => a + (ok ? p : 0), 0);
}

/* ---------- Sprechen adımları ---------- */
function s3PSteps(dn) {
  const P = s3Dn()[dn].p, I = ['Name', 'Land / Herkunft', 'Wohnort', 'Familie', 'Arbeit / Beruf', 'Sprachen'];
  return [
    { t: 1, k: '1A', ad: 'Sich vorstellen', q: 'Guten Tag! Bitte stellen Sie sich vor.', kw: I },
    { t: 1, k: '1B', ad: 'Rückfragen', q: P.b1[0] }, { t: 1, k: '1B', ad: 'Rückfragen', q: P.b1[1], rate: 1 },
    { t: 2, k: '2A', ad: 'Bild und Erfahrungen', q: P.b2a, img: P.img }, { t: 2, k: '2B', ad: 'Rückfragen', q: P.b2[0] }, { t: 2, k: '2B', ad: 'Rückfragen', q: P.b2[1], rate: 2 },
    ...P.t3d.map((q, i) => ({ t: 3, k: '3', ad: 'Gemeinsam planen', q, partner: 1, rate: i === P.t3d.length - 1 ? 3 : 0 }))];
}
const S3_RATE = [['Zorlandım', 25], ['İdare eder', 55], ['İyi', 80], ['Çok iyi', 95]];
const s3PScore = c => { const r = (c.p && c.p.r) || {}, v = [1, 2, 3].map(k => r[k] == null ? 0 : S3_RATE[r[k]][1]); return Math.round(v.reduce((a, b) => a + b, 0) / 3); };
function s3Say() { const c = s3Cur(); if (!c || c.ph !== 'p') return; const st = s3PSteps(c.dn)[c.p.i]; s2Speak([{ t: st.q, v: st.partner ? 1 : 0 }], false); }

/* ---------- ses kaydı (sadece telefonda kalır) ---------- */
const s3CanRec = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
function s3RecStop() { if (S3MR && S3MR.state === 'recording') { try { S3MR.stop(); } catch (e) {} } }
async function s3RecStart(key) {
  if (!s3CanRec()) { toast('Bu cihazda ses kaydı yok'); return; }
  s2Stop(); s3RecStop();
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('Mikrofon izni verilmedi'); return; }
  const mr = new MediaRecorder(stream), parts = []; S3MR = mr; mr.key = key; mr.t0 = Date.now();
  mr.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); };
  mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); if (S3REC[key]) URL.revokeObjectURL(S3REC[key]); if (parts.length) S3REC[key] = URL.createObjectURL(new Blob(parts, { type: mr.mimeType || 'audio/webm' })); if (S3MR === mr) S3MR = null; if (tab === 'dtzdq' || tab === 'goethesprmodq') render(); };
  mr.start(); render();
}
function s3RecUi(key) {
  if (!s3CanRec()) return '<p class="a2info">Bu cihazda ses kaydı desteklenmiyor; sesli cevap vermeye devam et.</p>';
  if (S3MR && S3MR.key === key) return `<div class="a3rec"><span class="dot"></span>Kaydediliyor · <b data-s2up="${S3MR.t0}">⏱ 0:00</b><button data-act="s3recstop">⏹ Durdur</button></div>`;
  return `<div class="a3recrow"><button class="btn" data-act="s3rec" data-k="${key}">${S3REC[key] ? '🔴 Yeniden kaydet' : '🔴 Cevabımı kaydet'}</button>${S3REC[key] ? `<audio controls src="${S3REC[key]}" preload="metadata"></audio>` : ''}</div>`;
}

/* ---------- başlangıç sayfası ---------- */
function viewS3Start() {
  const s = s3St(), c = s.cur, D = s3Dn(), sel = s.sel || 0;
  const rows = S3_PH.map(([k, e, n, m]) => `<div class="a3part"><span class="e" aria-hidden="true">${e}</span><div class="t"><b lang="de">${n}</b><small>${{ h: '20 soru · her metin 1 kez, durdurma yok', l: '25 soru · süre işler, sorular arasında gezebilirsin', s: '1 mektup · A ya da B görevi, sonra kendini değerlendir', p: 'Uygulama sınav görevlisi olur · ses kaydı isteğe bağlı' }[k]}</small></div><span class="d">${k === 'p' ? '≈' : ''}${m} dk</span></div>`).join('');
  const resume = c && c.ph !== 'r' ? `<button class="exrow" data-act="s3resume"><span class="e">⏸️</span><span class="l">Yarım kalan deneme: ${esc(D[c.dn].ad)}</span><small>${S3_PH.find(p => p[0] === c.ph)[2]}</small>${CHEV}</button>` : '';
  return exHead('⏱️', 'var(--accent-bg)', 'DTZ deneme sınavı', 'Gerçek süreler · ≈2 saat · A2 / B1 sonucu') + resume
    + `<div class="a2sets">${D.map((x, i) => `<button data-s3sel="${i}" aria-pressed="${i === sel}">${esc(x.ad)}${s.hist.some(h => h.dn === i) ? ' ✓' : ''}</button>`).join('')}</div>${rows}
    <p class="a3rule">ℹ️ Bölümler arasında mola verebilirsin; çıkarsan kaldığın yerden devam edersin. Sonuç <b>tahminidir</b>: Hören ve Lesen kesin puan, Schreiben ve Sprechen senin değerlendirmenle.</p>
    <button class="a2big" data-act="s3start">▶ ${c && c.ph !== 'r' ? 'Yeni deneme başlat' : 'Denemeyi başlat'}</button>
    ${s.hist.length ? `<div class="exlh">Önceki denemeler</div>${s.hist.slice(-6).reverse().map((h, i) => `<button class="a3hist" data-s3hist="${s.hist.length - 1 - i}"><span>${new Date(h.d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })} · ${esc((D[h.dn] || {}).ad || '')}</span><small>H+L ${h.hl}/45 · S ${h.s}/20 · P ${h.p}/100</small><b class="${['u', 'a2', ''][h.g]}">${S3_LV[h.g]}</b></button>`).join('')}` : ''}
    ${exRow('🧮', 'Puan hesaplayıcı', 'go:puanhesap', 'DTZ · Goethe')}
    <p class="a2info">Metin ve sorular bu uygulama için yapay zekâ ile yazıldı; resmî sınav sorusu değildir ve uzman incelemesinden geçmedi. Alıştırma setlerinden farklıdır.</p>`;
}

/* ---------- deneme sürerken ---------- */
function s3Steps(ph) { const i = S3_PH.findIndex(p => p[0] === ph); return `<div class="a3step">${S3_PH.map(([k, , n], j) => `<span class="${j < i ? 'ok' : j === i ? 'cur' : ''}">${j < i ? '✓ ' : ''}${n}</span>`).join('')}</div>`; }
function s3Brk(c) {
  const [k, e, n, m] = S3_PH.find(p => p[0] === c.ph), first = k === 'h';
  const info = { h: 'Her metni <b>sadece bir kez</b> dinleyeceksin; tekrar ve yavaşlatma yok. Cevapları sonda göreceksin.', l: '<b>45 dakika</b> süren var. Sorular arasında ileri geri gidebilirsin. Süre bitince bölüm kendiliğinden kapanır.', s: 'İki görevden <b>birini</b> seç ve 30 dakikada mektubu yaz. Dört maddenin hepsini işle.', p: 'Sınav görevlisi ve partnerin rolünü uygulama üstlenir. Soruyu dinle, sesli cevap ver. İstersen cevabını kaydedip dinleyebilirsin.' }[k];
  return s3Steps(c.ph) + `<div class="a3brk"><span class="e" aria-hidden="true">${e}</span><b lang="de">${n}</b><small>${k === 'p' ? '≈' : ''}${m} dakika</small><p>${info}</p></div>`
    + (first ? '' : '<p class="a2info" style="text-align:center">☕ Önceki bölüm kaydedildi. İstersen şimdi mola ver; uygulamayı kapatsan da buradan devam edersin.</p>')
    + `<button class="a2big" data-act="s3go">▶ ${n} başlasın</button>`;
}
function s3Map() {
  if (!S2 || S2.kind !== 'l') return '';
  return `<div class="a3map" aria-label="Soru haritası">${S2.steps.map((st, i) => { const it = s2D().teile[st.ti].items[st.ii], done = it.qs.every((q, qi) => S2.ans[`${st.ti}.${st.ii}.${qi}`] != null);
    return `<button data-s3jump="${i}" class="${i === S2.i ? 'cur' : done ? 'ok' : ''}" aria-label="Görev ${i + 1}">${i + 1}</button>`; }).join('')}</div>`;
}
function viewS3Run() {
  const c = s3Cur(); if (!c) return viewS3Start();
  if (c.ph === 'r') return viewS3Res();
  if (c.brk) return s3Brk(c);
  if (c.ph === 'h' || c.ph === 'l') { if (!c.run && S2 && S2.dn === c.dn && S2.kind === c.ph && !S2.done) c.run = S2; if (S2 !== c.run) { S2 = c.run; if (S2) S2.playing = null; } if (!S2) { c.brk = true; return s3Brk(c); } return s3Steps(c.ph) + viewS2Task() + s3Map(); }
  if (c.ph === 's') return s3Steps('s') + viewS3Schreib(c);
  return s3Steps('p') + viewS3Sprech(c);
}
function viewS3Schreib(c) {
  const D = s3Dn()[c.dn], s = c.s, end = s.start + 30 * 60000;
  const timer = `<div class="a3sticky"><small>Schreiben · ${s.task == null ? 'bir görev seç' : 'Aufgabe ' + 'AB'[s.task]}</small><b class="tm" data-s2timer data-end="${end}">${s2TT(end)}</b></div>`;
  const card = (T, i, on) => `<button class="a3task${on ? ' on' : ''}" ${s.wr ? '' : `data-s3task="${i}"`}><span class="h"><span>Aufgabe ${'AB'[i]}</span><span>${on && !s.wr ? '✓ seçildi' : ''}</span></span><p lang="de">${esc(T.t)}</p><ul lang="de">${T.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul></button>`;
  if (!s.wr) return timer + D.s.map((T, i) => card(T, i, s.task === i)).join('') + `<p class="a2info">Dört maddenin hepsini işle. Hitap ve selamı unutma. Kelime sınırı yok.</p><button class="a2big" data-act="s3write" ${s.task == null ? 'disabled' : ''}>✍️ Yazmaya başla</button>`;
  const T = D.s[s.task];
  if (!s.fin) return timer + card(T, s.task, true) + `<div class="a2meta"><span id="s3n">${s2Words(s.text || '').length} kelime</span><span>Kelime sınırı yok</span></div>
    <textarea id="s3text" class="a2ed" lang="de" rows="11" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="Mektubunu buraya yaz …">${esc(s.text || '')}</textarea>
    <button class="a2big" data-act="s3sfin">Bitir ve değerlendir</button>`;
  const auto = s3SAuto(s.text), ck = s.ck || [], sc = s3SScore(c), lv = s3Lv(sc, 15, 7), miss = T.p.filter((_, i) => !ck[i]).length;
  return exHead('✍️', 'color-mix(in srgb,#d9622b 14%,var(--sheet))', 'Schreiben · değerlendirme', 'Mektubunu oku, işlediğin maddeleri işaretle')
    + `<div class="a2tr mine" lang="de">${esc(s.text || '—')}</div>`
    + auto.slice(0, 2).map(([ok, l]) => `<div class="a3ck${ok ? ' on' : ''}"><span class="b">${ok ? '✓' : ''}</span>${esc(l)}<span class="p">otomatik</span></div>`).join('')
    + T.p.map((p, i) => `<button class="a3ck${ck[i] ? ' on' : ''}" data-s3ck="${i}"><span class="b">${ck[i] ? '✓' : ''}</span><span><span lang="de">${esc(p)}</span> işlendi</span></button>`).join('')
    + `<button class="a3ck${ck[4] ? ' on' : ''}" data-s3ck="4"><span class="b">${ck[4] ? '✓' : ''}</span>Cümlelerim anlaşılır, büyük dilbilgisi hatası yok</button>`
    + `<button class="a3ck${ck[5] ? ' on' : ''}" data-s3ck="5"><span class="b">${ck[5] ? '✓' : ''}</span>Metin bağlantılı: maddeler sıralı, bağlaçlar anlama uygun</button>`
    + auto.slice(2).map(([, l]) => `<p class="a2info">ℹ️ ${esc(l)}</p>`).join('')
    + `<div class="a3est${lv === 2 ? '' : lv ? ' a2' : ' u'}"><span>Tahmini puan</span><big>${sc} / 20 · ${S3_LV[lv]}</big></div>`
    + `<p class="a2tip">💡 ${miss ? `İşlenmemiş ${miss} madde puanı düşürüyor. Sınavda her maddeye bir iki cümle yeter.` : 'Dört maddenin hepsi var. Örnek mektupla karşılaştırıp kelime ve dilbilgisi hatalarına bak.'} Bu kaba bir tahmindir: gerçek sınavda metni eğitimli değerlendiriciler puanlar.</p>`
    + (s.ex ? `<div class="a2ex"><b>Örnek mektup</b><p lang="de" style="white-space:pre-wrap">${esc(T.ex)}</p></div>` : '')
    + `<div class="a2row2"><button data-act="s3ex">${s.ex ? 'Örneği gizle' : '📄 Örnek mektup'}</button><button class="p" data-act="s3next">Sprechen'e geç →</button></div>`;
}
function viewS3Sprech(c) {
  const steps = s3PSteps(c.dn), st = steps[c.p.i], P = s3Dn()[c.dn].p, last = c.p.i === steps.length - 1, rk = c.p.r[st.rate];
  const head = `<div class="a3sticky"><small lang="de">Sprechen · Teil ${st.k} · ${esc(st.ad)}</small><b class="tm" data-s2up="${c.p.start}">⏱ ${s2Fmt(Math.round((Date.now() - c.p.start) / 1000))}</b></div><div class="a2bar"><i style="width:${Math.round(100 * c.p.i / steps.length)}%"></i></div>`;
  let body = '';
  if (st.t === 3) body += `<div class="a3task on"><span class="h"><span>Aufgabe</span><span></span></span><p lang="de">${esc(P.t3)}</p><ul lang="de">${P.t3p.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
  body += `<button class="a2bub" data-act="s3say"><b class="w">🔊 ${st.partner ? 'Partnerin' : 'Sınav görevlisi'}</b><span class="a2q" lang="de">${esc(st.q)}</span></button>`;
  if (st.kw) body += `<div class="exchips">${st.kw.map(x => `<span class="a3kw" lang="de">${esc(x)}</span>`).join('')}</div>`;
  if (st.img) { const F = (window.BILD_FOTOS ? Object.values(BILD_FOTOS) : []).find(f => f.f === st.img.f) || st.img;
    body += `<figure class="a3img"><img src="rehber/img/bild/${st.img.f}" alt="" decoding="async"><figcaption>Foto: ${esc(F.by)} · ${esc(F.lic)}</figcaption></figure>`; }
  body += `<div class="a2row2"><button data-act="s3say">🔊 Tekrar dinle</button><span class="a3hint">${st.partner ? 'Partnerine cevap ver, sonra devam et.' : st.k === '1A' ? '≈1 dakika konuş.' : st.k === '2A' ? 'Resmi anlat, sonra kendi deneyimini söyle.' : '2 cümle yeterli.'}</span></div>`;
  body += s3RecUi(`${c.dn}-${c.p.i}`);
  if (st.rate) body += `<div class="exlh">Nasıl geçti? (Teil ${st.rate})</div><div class="a3rate">${S3_RATE.map(([l], i) => `<button data-s3rate="${st.rate}:${i}" aria-pressed="${rk === i}">${l}</button>`).join('')}</div>`;
  const nx = last ? 'Bitir ve sonucu gör' : steps[c.p.i + 1].t !== st.t ? `Teil ${steps[c.p.i + 1].k} →` : 'Sonraki →';
  return head + body + `<button class="a2big" data-act="s3pnext" ${st.rate && rk == null ? 'disabled' : ''}>${nx}</button>${st.rate && rk == null ? '<p class="a2info" style="text-align:center">Devam etmek için bu bölümü puanla.</p>' : ''}`;
}

/* ---------- sonuç ---------- */
function s3Bar(t, v, max, b1, a2, note) {
  const lv = s3Lv(v, b1, a2), cl = ['u', 'a2', ''][lv];
  return `<div class="a3bar"><div class="h">${t}<span class="${cl}">${v} / ${max} · ${S3_LV[lv]}</span></div><div class="tr"><i class="${cl}" style="width:${Math.min(100, 100 * v / max)}%"></i><b style="left:${100 * b1 / max}%"></b></div><small>${note}</small></div>`;
}
function s3Wrong(dn, k, ans, v) {
  const D = dnBol(dn, k, v), out = [];
  D.teile.forEach((t, ti) => t.items.forEach((it, ii) => it.qs.forEach((q, qi) => { const a = ans[`${ti}.${ii}.${qi}`]; if (a !== q.a) out.push({ t, q, a, qi }); })));
  return out;
}
function viewS3Res(h) {
  const s = s3St(); h = h || s.hist[s.hist.length - 1]; if (!h) return viewS3Start();
  const D = s3Dn()[h.dn], E = dtzErgebnis(h.hl, h.s, h.p), ok = x => x ? '✅' : '❌';
  const per = [...['h', 'l'].flatMap(k => (h.per[k] || []).map(([a, b], ti) => ({ k, ti, a, b, r: a / b })))].sort((x, y) => x.r - y.r);
  const sug = [];
  if (h.s < 15) sug.push(exRow('✍️', 'Schreiben: mektup çalış', 'go:dtzschreib', `${15 - h.s} puan eksik`));
  if (h.p < 75) sug.push(exRow('🗣️', 'Sprechen: Rückfragen ve resim', 'go:dtzsprech', `${75 - h.p} puan eksik`));
  per.filter(x => x.r < 1).slice(0, 2).forEach(x => { const t = dnBol(h.dn, x.k, h.v).teile[x.ti]; sug.push(exRow(x.k === 'h' ? '🎧' : '📰', `${x.k === 'h' ? 'Hören' : 'Lesen'} Teil ${t.n} · <span lang="de">${esc(t.ad)}</span>`, 'go:' + (x.k === 'h' ? 'dtzhoren' : 'dtzlesen'), `${x.a} / ${x.b}`)); });
  const wr = s.showWrong ? ['h', 'l'].flatMap(k => s3Wrong(h.dn, k, h.ans[k] || {}, h.v).map(w => ({ ...w, k }))) : [];
  return `<div class="a3badge${E.g ? '' : ' u'}"><small>Tahmini sonuç · ${esc(D.ad)}</small><big>${S3_LV[E.g]}</big><small>Sprechen ${S3_LV[E.P]} · Hören+Lesen ${S3_LV[E.H]} · Schreiben ${S3_LV[E.W]}</small></div>
    ${s3Bar('🎧📰 Hören + Lesen', h.hl, 45, 33, 20, `B1 sınırı 33 · A2 20 · Hören ${h.h}/20, Lesen ${h.l}/25`)}
    ${s3Bar('✍️ Schreiben', h.s, 20, 15, 7, 'B1 sınırı 15 · A2 7 · senin değerlendirmen')}
    ${s3Bar('🗣️ Sprechen', h.p, 100, 75, 35, 'B1 sınırı 75 · A2 35 · senin değerlendirmen')}
    <p class="a3rule">B1 için: ${ok(E.P === 2)} Sprechen B1 · ${ok(E.H === 2 || E.W === 2)} Hören+Lesen ya da Schreiben B1 · ${ok(E.H >= 1 && E.W >= 1)} kalan bölüm en az A2<br><span class="muted">Kural ve puan sınırları: g.a.s.t. Schreiben ve Sprechen puanı tahminidir.</span></p>
    ${sug.length ? `<div class="exlh">Çalışma önerisi</div>${sug.join('')}` : '<p class="a2tip">🎉 Bütün bölümler B1 düzeyinde. Diğer denemeyi de dene.</p>'}
    ${wr.length ? `<div class="exlh">Yanlış ya da boş kalanlar · ${wr.length}</div>${wr.map(w => { const o = s2Opts(w.t, w.q);
      return `<div class="a2rv"><small lang="de">${w.k === 'h' ? 'Hören' : 'Lesen'} · Teil ${w.t.n}</small><p lang="de">${esc(w.q.q || 'Boşluk ' + (w.qi + 1))}</p><span class="bad">${w.a == null ? '— boş' : '✗ ' + esc(o[w.a])}</span><span class="ok" lang="de">✓ ${esc(o[w.q.a])}</span><p class="a2tip sm">💡 ${esc(w.q.tip)}</p></div>`; }).join('')}` : ''}
    <div class="a2row2"><button data-act="s3wrong">${s.showWrong ? 'Yanlışları gizle' : '🔍 Yanlışlarım'}</button><button class="p" data-act="s3new">↻ Yeni deneme</button></div>`;
}

/* ---------- puan hesaplayıcı ---------- */
function s3CalcRes() {
  const c = s3St().calc;
  if (c.e === 'd') { const [hl, s, p] = c.d, E = dtzErgebnis(hl, s, p);
    return `<div class="a3badge${E.g ? '' : ' u'}"><small>Sonuç</small><big>${S3_LV[E.g]}</big><small>Sprechen ${S3_LV[E.P]} · Hören+Lesen ${S3_LV[E.H]} · Schreiben ${S3_LV[E.W]}</small></div>`; }
  const n = c.g.filter(x => x >= 60).length;
  return `<div class="a3badge${n === 4 ? '' : ' u'}"><small>Goethe-Zertifikat B1</small><big>${n} / 4</big><small>${n === 4 ? 'Bütün modüller geçti 🎉' : 'modül geçti · geçemediğini tek başına tekrar alabilirsin'}</small></div>`;
}
const S3_CD = [['🎧📰 Hören + Lesen', 45, 33, 20], ['✍️ Schreiben', 20, 15, 7], ['🗣️ Sprechen', 100, 75, 35]];
const S3_CG = ['🎧 Hören', '📰 Lesen', '✍️ Schreiben', '🗣️ Sprechen'];
function s3SlLbl(i) {
  const c = s3St().calc;
  if (c.e === 'd') { const [, max, b1, a2] = S3_CD[i], v = c.d[i], lv = s3Lv(v, b1, a2); return `${v} / ${max} · <span class="${['u', 'a2', ''][lv]}">${S3_LV[lv]}</span>`; }
  const v = c.g[i]; return `${v} / 100 · ${v >= 60 ? '<span>✓ geçti</span>' : `<span class="u">✗ ${60 - v} puan eksik</span>`}`;
}
function viewS3Calc() {
  const c = s3St().calc, D = c.e === 'd';
  const sl = D ? S3_CD.map(([t, max, b1, a2], i) => `<div class="a3sl"><div class="h"><span>${t}</span><span id="s3v${i}">${s3SlLbl(i)}</span></div><input type="range" min="0" max="${max}" step="${i === 2 ? 0.5 : 1}" value="${c.d[i]}" data-s3sl="${i}" aria-label="${t}"><small class="a2info">B1 ≥ ${b1} · A2 ≥ ${a2}</small></div>`).join('')
    : S3_CG.map((t, i) => `<div class="a3sl"><div class="h"><span>${t}</span><span id="s3v${i}">${s3SlLbl(i)}</span></div><input type="range" min="0" max="100" value="${c.g[i]}" data-s3sl="${i}" aria-label="${t}"><small class="a2info">Geçme sınırı 60</small></div>`).join('');
  return exHead('🧮', 'var(--green-bg)', 'Puan hesaplayıcı', D ? 'DTZ · gerçek ya da deneme puanlarını gir' : 'Goethe-Zertifikat B1 · modüller ayrı')
    + `<div class="exseg two" role="group" aria-label="Sınav"><button data-s3calc="d" aria-pressed="${D}">🇩🇪 DTZ</button><button data-s3calc="g" aria-pressed="${!D}">🎓 Goethe B1</button></div>${sl}<div id="s3cres">${s3CalcRes()}</div>`
    + (D ? '<p class="a3rule">Sprechen her zaman hedef seviyede olmalı. B1 için: Sprechen B1, diğer iki bölümden biri B1 ve kalan bölüm en az A2. <span class="muted">Kaynak: g.a.s.t.</span></p>'
      : '<p class="a3rule">Her modül ayrı değerlendirilir; her modülde geçmek için 100 üzerinden 60 puan gerekir. Geçemediğin modülü tek başına tekrar alabilirsin. <span class="muted">Lesen ve Hören: doğru sayısı × 3,33. Kaynak: Goethe-Institut, Durchführungsbestimmungen B1 (29.12.2026).</span></p>'
        + exRow('✍️', 'Goethe Schreiben modül denemesi', 'go:goetheschmod', '60 dk'));
}

/* ---------- Goethe B1 Schreiben modül denemesi (3 görev · 60 dk) ---------- */
const S3_GT = [['Teil 1 · Kişisel e-posta', '≈80 kelime · önerilen 20 dk', 80], ['Teil 2 · Görüş yazısı', '≈80 kelime · önerilen 25 dk', 80], ['Teil 3 · Resmî e-posta', '≈40 kelime · önerilen 15 dk', 40]];
function s3GTask(M, k) {
  if (k === 1) { const g = (window.G_MEIN || []).find(x => x.id === M.t2) || {}; return { t: `Sie haben im Fernsehen eine Diskussionssendung zum Thema „${g.thema}“ gesehen. Im Online-Gästebuch der Sendung finden Sie folgende Meinung: „${g.q}“ — ${g.who}. Schreiben Sie nun Ihre Meinung (circa 80 Wörter).`, ex: g.s }; }
  return k === 0 ? M.t1 : M.t3;
}
function s3GChecks(k, text) {
  const t = (text || '').trim(), low = ' ' + t.toLowerCase() + ' ', w = s2Words(t).length, goal = S3_GT[k][2];
  if (k === 1) return s2GChecks(t);
  const r = [[w >= goal * 0.85, `Uzunluk: ${w} kelime (hedef ≈${goal})`],
    [k === 2 ? /^sehr geehrte[rs]?\b/i.test(t) : /^(liebe[rs]?|hallo)\b/i.test(t), k === 2 ? 'Resmî hitap (Sehr geehrte …)' : 'Samimi hitap (Liebe …, Hallo …)'],
    [k === 2 ? /mit freundlichen grüßen|freundliche grüße/.test(low) : /(viele grüße|liebe grüße|herzliche grüße|bis bald)/.test(low), k === 2 ? 'Resmî selam (Mit freundlichen Grüßen)' : 'Samimi selam (Viele Grüße …)']];
  if (k === 0) r.push([/\b(weil|denn|deshalb|darum)\b/.test(low), 'Bir neden (weil, denn, deshalb)'], [/(wollen wir|hast du (lust|zeit)|können wir|sollen wir|wie wäre es|vielleicht|möchtest du)/.test(low), 'Bir öneri (Wollen wir …? Hast du Lust …?)']);
  else r.push([/(leider|leid|entschuldig)/.test(low), 'Özür / gerekçe (leider, Entschuldigung)']);
  return r;
}
function viewS3GSList() {
  const s = s3St();
  return exHead('✍️', 'color-mix(in srgb,#d9622b 14%,var(--sheet))', 'Goethe B1 · Schreiben modül denemesi', '3 görev arka arkaya · 60 dk')
    + `<p class="a2info">Sınavdaki gibi üç görevi tek oturumda yazarsın. Süre toplam 60 dakika; görevler arasında geçiş yapabilirsin. Sonunda kontrol listeleri ve örnek cevaplar gelir.</p>`
    + `<div class="a3part"><span class="e">✉️</span><div class="t"><b>Teil 1 · E-posta</b><small>Bir arkadaşa · ≈80 kelime · 20 dk</small></div></div><div class="a3part"><span class="e">💬</span><div class="t"><b>Teil 2 · Görüş</b><small>Forumda görüş · ≈80 kelime · 25 dk</small></div></div><div class="a3part"><span class="e">🏢</span><div class="t"><b>Teil 3 · Resmî e-posta</b><small>Özür ve gerekçe · ≈40 kelime · 15 dk</small></div></div>`
    + (window.G_SMOD || []).map((M, i) => { const g = s.gs[i] || {}; return `<button class="a2teil" data-s3gs="${i}"><span class="n">${i + 1}</span><span class="t"><b>${esc(M.ad)}</b><small>3 görev · 60 dk</small></span><span class="st${g.fin ? '' : ' no'}">${g.fin ? '✓ yazıldı' : g.start ? 'yarım' : ''}</span></button>`; }).join('')
    + `<p class="a2info">Görevler bu uygulama için yazıldı; resmî sınav sorusu değildir.</p>`;
}
function viewS3GS() {
  const M = (window.G_SMOD || [])[S3GS]; if (!M) return viewS3GSList();
  const g = s3St().gs[S3GS] || {}, head = exHead('✍️', 'color-mix(in srgb,#d9622b 14%,var(--sheet))', 'Goethe B1 · Schreiben', `${esc(M.ad)} · 60 dk`);
  if (!g.start) return head + `<p class="a2info">Başlayınca 60 dakikalık süre işlemeye başlar. Görevler arasında üstteki sekmelerle geçebilirsin.</p><button class="a2big" data-act="s3gsgo">▶ Başla · 60 dk</button>`;
  const k = g.k || 0, T = s3GTask(M, k), txt = (g.t || [])[k] || '';
  if (g.fin) return head + S3_GT.map(([n], i) => { const x = (g.t || [])[i] || '', TT = s3GTask(M, i);
    return `<div class="exlh">${n} · ${s2Words(x).length} kelime</div><div class="a2tr mine" lang="de">${esc(x || '—')}</div><div class="a2chk">${s3GChecks(i, x).map(([ok, l]) => `<span class="${ok ? '' : 'x'}">${ok ? '✅' : '⭕'} ${esc(l)}</span>`).join('')}</div><details class="a2ex"><summary><b>Örnek cevap</b></summary><p lang="de" style="white-space:pre-wrap">${esc(TT.ex)}</p></details>`; }).join('')
    + `<p class="a3rule">Goethe B1'de Schreiben modülünü geçmek için 100 üzerinden 60 puan gerekir. Kontrol listesindeki maddeler tamamsa iyi bir yoldasın.</p>`
    + exRow('🧮', 'Puanını hesaplayıcıya gir', 'go:puanhesap') + `<button class="a2big" data-act="s3gsredo">↻ Yeniden yaz</button>`;
  return head + `<div class="a3sticky"><small>${S3_GT[k][0]}</small><b class="tm" data-s2timer data-end="${g.start + 60 * 60000}">${s2TT(g.start + 60 * 60000)}</b></div>
    <div class="exseg" role="group" aria-label="Görev">${S3_GT.map((x, i) => `<button data-s3gk="${i}" aria-pressed="${i === k}">Teil ${i + 1}${s2Words((g.t || [])[i] || '').length ? ' ✓' : ''}</button>`).join('')}</div>
    <div class="a3task on"><span class="h"><span>${S3_GT[k][0]}</span><span>${S3_GT[k][1]}</span></span><p lang="de">${esc(T.t)}</p>${T.p ? `<ul lang="de">${T.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>
    <div class="a2meta"><span id="s3gn">${s2Words(txt).length} / ≈${S3_GT[k][2]} kelime</span></div>
    <textarea id="s3gtext" class="a2ed" lang="de" rows="9" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="Buraya yaz …">${esc(txt)}</textarea>
    <div class="a2row2">${k < 2 ? `<button data-s3gk="${k + 1}">Sonraki görev →</button>` : '<span></span>'}<button class="p" data-act="s3gsfin">Bitir ve kontrol et</button></div>`;
}

/* ---------- Goethe B2 / C1 Schreiben modül denemesi (2 görev · 75 dk) ---------- */
function s3AChecks(T, text) {
  const t = (text || '').trim(), low = ' ' + t.toLowerCase() + ' ', w = s2Words(t).length, sents = cumleBol(t).filter(Boolean), lastS = (sents[sents.length - 1] || '').toLowerCase();
  const r = [[w >= T.goal * 0.85, `Uzunluk: ${w} kelime (hedef ≈${T.goal})`]];
  if (T.kind === 'formal') r.push([/^sehr geehrte[rs]?\b/i.test(t), 'Resmî hitap (Sehr geehrte …)'], [/mit freundlichen grüßen|freundliche grüße/.test(low), 'Resmî selam (Mit freundlichen Grüßen)'],
    [/(vorschlag|schlage|könnte|würde|alternativ|bitte)/.test(low), 'Öneri ya da rica var']);
  else r.push([/(meiner meinung|ich bin der (meinung|ansicht|überzeugung)|ich halte|ich finde|meines erachtens|aus meiner sicht)/.test(low), 'Kendi görüşün açık'],
    [/\b(weil|denn|da|deshalb|daher|zum einen|einerseits)\b/.test(low), 'Gerekçe'], [/\b(allerdings|jedoch|andererseits|zwar|dennoch|trotzdem)\b/.test(low), 'Karşı görüş / tartma'],
    [sents.length > 3 && /(insgesamt|zusammenfassend|abschließend|alles in allem|deshalb|daher|also)/.test(lastS + ' ' + (sents[sents.length - 2] || '').toLowerCase()), 'Sonuç']);
  return r;
}
function viewS3Adv() {
  const A = (window.G_SMOD_ADV || {})[S3ADV]; if (!A) return '';
  const g = s3St().adv[S3ADV] || {}, head = exHead('✍️', 'color-mix(in srgb,#d9622b 14%,var(--sheet))', A.ad + ' modül denemesi', `${A.tasks.length} görev · ${A.min} dk`);
  const info = `<p class="a3rule">Resmî yapı: ${A.tasks.map(T => `${T.ad.replace(/^Teil \d · /, '')} ≈${T.goal} kelime`).join(' + ')}, toplam ${A.min} dk (önerilen dağılım ${A.tasks.map(T => T.min).join(' + ')} dk). <span class="muted">Kaynak: Goethe-Institut örnek görevleri. Görevler bu uygulama için yazıldı.</span></p>`;
  if (!g.start) return head + info + A.tasks.map((T, i) => `<div class="a3part"><span class="e">${i ? '✉️' : '💬'}</span><div class="t"><b lang="de">${esc(T.ad)}</b><small>≈${T.goal} kelime · önerilen ${T.min} dk</small></div></div>`).join('') + `<button class="a2big" data-act="s3advgo">▶ Başla · ${A.min} dk</button>`;
  if (g.fin) return head + A.tasks.map((T, i) => { const x = (g.t || [])[i] || '';
    return `<div class="exlh">${esc(T.ad)} · ${s2Words(x).length} kelime</div><div class="a2tr mine" lang="de">${esc(x || '—')}</div><div class="a2chk">${s3AChecks(T, x).map(([ok, l]) => `<span class="${ok ? '' : 'x'}">${ok ? '✅' : '⭕'} ${esc(l)}</span>`).join('')}</div><details class="a2ex"><summary><b>Örnek cevap</b></summary><p lang="de" style="white-space:pre-wrap">${esc(T.ex)}</p></details>`; }).join('')
    + `<p class="a3rule">Bu liste yalnız biçimi ve görevin ana parçalarını kontrol eder; puan değildir. Gerçek sınavda görevin yerine getirilmesi, metnin tutarlılığı, kelime ve dilbilgisi değerlendirilir.</p><button class="a2big" data-act="s3advredo">↻ Yeniden yaz</button>`;
  const k = g.k || 0, T = A.tasks[k], txt = (g.t || [])[k] || '';
  return head + `<div class="a3sticky"><small lang="de">${esc(T.ad)}</small><b class="tm" data-s2timer data-end="${g.start + A.min * 60000}">${s2TT(g.start + A.min * 60000)}</b></div>
    <div class="exseg two" role="group" aria-label="Görev">${A.tasks.map((x, i) => `<button data-s3ak="${i}" aria-pressed="${i === k}">Teil ${i + 1}${s2Words((g.t || [])[i] || '').length ? ' ✓' : ''}</button>`).join('')}</div>
    <div class="a3task on"><span class="h"><span lang="de">${esc(T.ad)}</span><span>≈${T.goal} kelime</span></span><p lang="de">${esc(T.t)}</p><ul lang="de">${T.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="a2meta"><span id="s3an">${s2Words(txt).length} / ≈${T.goal} kelime</span></div>
    <textarea id="s3atext" class="a2ed" lang="de" rows="11" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="Buraya yaz …">${esc(txt)}</textarea>
    <div class="a2row2">${k < A.tasks.length - 1 ? `<button data-s3ak="${k + 1}">Sonraki görev →</button>` : '<span></span>'}<button class="p" data-act="s3advfin">Bitir ve kontrol et</button></div>`;
}

/* ---------- tıklamalar ---------- */
function s3Finish(c) {
  const s = s3St(), sc = c.sc, h = { d: Date.now(), dn: c.dn, h: sc.h.ok, l: sc.l.ok, hl: sc.h.ok + sc.l.ok, s: s3SScore(c), p: s3PScore(c), per: { h: sc.h.per, l: sc.l.per }, ans: { h: sc.h.ans, l: sc.l.ans }, v: sc.l.v };
  h.g = dtzErgebnis(h.hl, h.s, h.p).g; s.hist.push(h); if (s.hist.length > 20) s.hist.shift();
  c.ph = 'r'; s.showWrong = false; s.cur = null; markAct(); save();
}
function s3RunDone() {
  const c = s3Cur(); if (!c || !S2 || S2.dn == null) return;
  const D = s2D(), r = s2Score(), per = D.teile.map((_, ti) => r.per[ti] || [0, D.teile[ti].items.reduce((a, it) => a + it.qs.length, 0)]);
  c.sc = c.sc || {}; c.sc[S2.kind] = { ok: r.ok, per, ans: S2.ans, v: S2.v }; c.run = null; S2 = null;
  c.ph = c.ph === 'h' ? 'l' : 's'; c.brk = true; save(); tab = 'dtzdq'; render(); $('#main').scrollTop = 0; window.scrollTo(0, 0);
}
function s3Handle(t, a) {
  const d = t.dataset;
  if ((a === 'hback' || d.tab || d.go) && tab === 'dtzdq') s3RecStop();
  if (d.s3sel != null) { s3St().sel = +d.s3sel; save(); render(); return true; }
  if (d.s3hist != null) { const s = s3St(); s.view = +d.s3hist; s.showWrong = false; s2Go('dtzdres'); return true; }
  if (d.s3jump != null && S2) { S2.i = +d.s3jump; save(); render(); return true; }
  if (d.s3task != null) { const c = s3Cur(); c.s.task = +d.s3task; save(); render(); return true; }
  if (d.s3ck != null) { const c = s3Cur(), ck = c.s.ck || (c.s.ck = []); ck[+d.s3ck] = !ck[+d.s3ck]; save(); render(); return true; }
  if (d.s3rate) { const [k, v] = d.s3rate.split(':'), c = s3Cur(); c.p.r[k] = +v; save(); render(); return true; }
  if (d.s3calc) { s3St().calc.e = d.s3calc; save(); render(); return true; }
  if (d.s3gs != null) { S3GS = +d.s3gs; s2Go('goetheschmodq'); return true; }
  if (d.s3gk != null) { const g = s3St().gs[S3GS]; if (g) { g.k = +d.s3gk; save(); render(); $('#main').scrollTop = 0; } return true; }
  if (d.s3ak != null) { const g = s3St().adv[S3ADV]; if (g) { g.k = +d.s3ak; save(); render(); $('#main').scrollTop = 0; } return true; }
  if (!a) return false;
  if (a === 's3advgo') { s3St().adv[S3ADV] = { start: Date.now(), k: 0, t: [] }; save(); render(); const x = $('#s3atext'); if (x) x.focus(); return true; }
  if (a === 's3advfin') { const g = s3St().adv[S3ADV]; if (!g || !(g.t || []).some(x => s2Words(x || '').length)) { toast('Önce en az bir görevi yaz'); return true; } g.fin = 1; markAct(); save(); render(); $('#main').scrollTop = 0; window.scrollTo(0, 0); return true; }
  if (a === 's3advredo') { delete s3St().adv[S3ADV]; save(); render(); return true; }
  if (a === 's3start') { const s = s3St(); s.cur = { dn: s.sel || 0, ph: 'h', brk: true, sc: {}, s: {}, p: { i: 0, r: {} } }; S2 = null; save(); s2Go('dtzdq'); return true; }
  if (a === 's3resume') { s2Go('dtzdq'); return true; }
  if (a === 's3go') { const c = s3Cur(); c.brk = false;
    if (c.ph === 'h' || c.ph === 'l') { s2Start(c.ph, 0, 'e', dnBol(c.dn, c.ph, DN_V).teile.map((_, i) => i), c.dn); c.run = S2; save(); return true; }
    if (c.ph === 's') c.s = { start: Date.now(), task: null, ck: [] };
    if (c.ph === 'p') { c.p = { i: 0, start: Date.now(), r: {} }; save(); render(); $('#main').scrollTop = 0; s3Say(); return true; }
    save(); render(); $('#main').scrollTop = 0; return true; }
  if (a === 's3write') { const c = s3Cur(); if (c.s.task == null) return true; c.s.wr = 1; save(); render(); const x = $('#s3text'); if (x) x.focus(); return true; }
  if (a === 's3sfin') { const c = s3Cur(); if (!s2Words(c.s.text || '').length && !confirm('Mektup boş. Yine de bitirmek istiyor musun?')) return true; c.s.fin = 1; c.s.ck = c.s.ck || []; markAct(); save(); render(); $('#main').scrollTop = 0; window.scrollTo(0, 0); return true; }
  if (a === 's3ex') { const c = s3Cur(); c.s.ex = !c.s.ex; render(); return true; }
  if (a === 's3next') { const c = s3Cur(); c.ph = 'p'; c.brk = true; save(); render(); $('#main').scrollTop = 0; window.scrollTo(0, 0); return true; }
  if (a === 's3say') { s3Say(); return true; }
  if (a === 's3rec') { s3RecStart(d.k); return true; }
  if (a === 's3recstop') { s3RecStop(); return true; }
  if (a === 's3pnext') { const c = s3Cur(), steps = s3PSteps(c.dn); s3RecStop(); s2Stop();
    if (c.p.i < steps.length - 1) { c.p.i++; save(); render(); $('#main').scrollTop = 0; window.scrollTo(0, 0); s3Say(); return true; }
    s3Finish(c); s3St().view = null; s2Go('dtzdres'); return true; }
  if (a === 's3wrong') { const s = s3St(); s.showWrong = !s.showWrong; render(); return true; }
  if (a === 's3new') { s2Go('dtzdeneme'); return true; }
  if (a === 's2prev' && S2) { if (S2.i > 0) { S2.i--; save(); render(); $('#main').scrollTop = 0; } return true; }
  if (a === 's3gsgo') { s3St().gs[S3GS] = { start: Date.now(), k: 0, t: ['', '', ''] }; save(); render(); const x = $('#s3gtext'); if (x) x.focus(); return true; }
  if (a === 's3gsfin') { const g = s3St().gs[S3GS]; if (!g || !(g.t || []).some(x => s2Words(x).length)) { toast('Önce en az bir görevi yaz'); return true; } g.fin = 1; markAct(); save(); render(); $('#main').scrollTop = 0; window.scrollTo(0, 0); return true; }
  if (a === 's3gsredo') { delete s3St().gs[S3GS]; save(); render(); return true; }
  return false;
}
let s3SaveT = null;
document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 's3text') { const c = s3Cur(); if (!c) return; c.s.text = el.value; const n = $('#s3n'); if (n) n.textContent = `${s2Words(el.value).length} kelime`; clearTimeout(s3SaveT); s3SaveT = setTimeout(save, 600); }
  else if (el.id === 's3atext') { const g = s3St().adv[S3ADV]; if (!g) return; g.t[g.k || 0] = el.value; const T = G_SMOD_ADV[S3ADV].tasks[g.k || 0], n = $('#s3an'); if (n) n.textContent = `${s2Words(el.value).length} / ≈${T.goal} kelime`; clearTimeout(s3SaveT); s3SaveT = setTimeout(save, 600); }
  else if (el.id === 's3gtext') { const g = s3St().gs[S3GS]; if (!g) return; g.t[g.k || 0] = el.value; const n = $('#s3gn'); if (n) n.textContent = `${s2Words(el.value).length} / ≈${S3_GT[g.k || 0][2]} kelime`; clearTimeout(s3SaveT); s3SaveT = setTimeout(save, 600); }
  else if (el.dataset && el.dataset.s3sl != null) { const c = s3St().calc, i = +el.dataset.s3sl; (c.e === 'd' ? c.d : c.g)[i] = +el.value; const v = $('#s3v' + i), r = $('#s3cres'); if (v) v.innerHTML = s3SlLbl(i); if (r) r.innerHTML = s3CalcRes(); clearTimeout(s3SaveT); s3SaveT = setTimeout(save, 600); }
});
setInterval(() => {
  if (tab !== 'dtzdq') return; const c = s3Cur(); if (!c || c.brk) return;
  if (c.ph === 'l' && S2 && S2.dn != null && S2.end && Date.now() > S2.end) { toast('⏱ Lesen süresi doldu'); s3RunDone(); }
  else if (c.ph === 's' && c.s.start && !c.s.fin && Date.now() > c.s.start + 30 * 60000) { c.s.wr = 1; if (c.s.task == null) c.s.task = 0; c.s.fin = 1; c.s.ck = c.s.ck || []; toast('⏱ Schreiben süresi doldu'); save(); render(); }
}, 1000);
