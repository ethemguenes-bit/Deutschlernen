// Mesleki Almanca ekranları. İçerik meslekveri.js'te. Kayıt: S.mes.d[<diyalog kimliği>]=1 (rol canlandırma sonuna kadar yapıldı);
// kelime ve kalıp kartları cep kılavuzunun kart ekranını ve kaydını (S.kil) kullanır, kimlikleri "mes:" ile başlar.
const MES_LV = ['A1', 'A2', 'B1', 'B2'];
const MES_NOT = 'Bu bölümü yapay zekâ hazırladı; öğretmen veya meslek uzmanı incelemesinden geçmedi. İş güvenliği, sağlık ve hukuk konularında iş yerinin ve kurumun kurallarını esas al.';
const mesKelMap = new Map();
/* index.html'de KEL hazır olunca bir kez çağrılır: const MESLEK = mesKur() */
function mesKur() { for (const w of KEL) if (!mesKelMap.has(w.de)) mesKelMap.set(w.de, w);
  const out = []; let m = null, sec = '', d = null;
  for (const raw of (window.MESLEK_RAW || '').split('\n')) { const l = raw.trim(); if (!l) continue;
    if (l[0] === '=') { const p = l.slice(1).split('|'); m = { id: p[0], em: p[1], ad: p[2], alt: p[3], gram: [], kil: [], k: [], s: [], d: [] }; out.push(m); continue; }
    if (l.startsWith('#gram ')) { m.gram = l.slice(6).split(','); continue; }
    if (l.startsWith('#kil ')) { m.kil = l.slice(5).split(','); continue; }
    if (l === '>k' || l === '>s') { sec = l[1]; continue; }
    if (l.startsWith('>d ')) { const p = l.slice(3).split('|'); sec = 'd'; d = { id: m.id + ':d' + m.d.length, lv: p[0], de: p[1], tr: p[2], rol: { A: p[3], B: p[4] }, ben: p[5], ses: p[6] || 'CK', l: [] }; m.d.push(d); continue; }
    if (sec === 'd') { const r = /^([AB]): (.+)\|(.+)$/.exec(l); if (r) d.l.push({ k: r[1], de: r[2], tr: r[3] }); continue; }
    const p = l.split('|');
    if (sec === 's') m.s.push({ lv: p[0], tr: p[1], de: p[2], pr: '', tip: '', k: `mes:${m.id}:s${m.s.length}` });
    // kelime listesindeki kelime yeniden yazılmaz; yalnız burada olan kelimede "seviye|Almanca|çoğul|Türkçe" (fiil ve sıfatta çoğul yok)
    else { const w = mesKelMap.get(p[1]), cg = p.length > 3 ? (p[2] === '-' ? 'genelde tekil' : p[2] === '*' ? 'çoğul kelime' : 'çoğulu: die ' + p[2]) : w ? cogulYaz(p[1]) : '';
      m.k.push({ lv: p[0], de: p[1], tr: p.length > 2 ? p[p.length - 1] : w ? w.tr : '', pr: '', tip: cg, k: `mes:${m.id}:k${m.k.length}` }); } }
  return out; }
const mesS = () => { if (!S.mes || typeof S.mes !== 'object') S.mes = {}; if (!S.mes.d || typeof S.mes.d !== 'object') S.mes.d = {}; return S.mes; };
const mesOk = (m, lv) => { const f = x => !lv || x.lv === lv, kil = S.kil || {}, d = (S.mes && S.mes.d) || {}, a = [...m.k, ...m.s].filter(f), b = m.d.filter(f); return { n: a.filter(x => kil[x.k]).length + b.filter(x => d[x.id]).length, t: a.length + b.length }; };
let mesM = null, mesLv = null, mesD = null, mesTr = true, mesTok = 0;
const mesSeviye = () => mesLv || (MES_LV.includes(bgPlan().lvl) ? bgPlan().lvl : 'B2');
const mesBy = id => MESLEK.find(m => m.id === id);
const mesDeste = m => 'Mesleki: ' + m.ad;

function viewMeslek() {
  return exHead('💼', 'var(--accent-bg)', 'Mesleki Almanca', `${MESLEK.length} modül · A1–B2`)
    + MESLEK.map(m => { const o = mesOk(m); return `<button class="exrow" data-mes="${m.id}"><span class="e" aria-hidden="true">${m.em}</span><span class="l">${esc(m.ad)}<br><span class="muted small">${esc(m.alt)}</span></span><small>${o.n ? `${o.n} / ${o.t}` : ''}</small>${CHEV}</button>`; }).join('')
    + `<div class="exlh">Ayrıca</div>` + exRow('✉️', 'İş yazışması örnekleri', 'href:rehber.html#/s/beruf') + `<p class="exnote">${MES_NOT}</p>`;
}
function viewMeslekM() {
  const m = mesM; if (!m) return viewMeslek();
  const lv = mesSeviye(), f = x => x.lv === lv, K = m.k.filter(f), P = m.s.filter(f), D = m.d.filter(f), o = mesOk(m, lv), H = t => `<div class="exlh">${t}</div>`, dn = (S.mes && S.mes.d) || {};
  const var1 = new Set(allSentences().map(s => s.de.trim().toLowerCase())), ekli = P.every(x => var1.has(x.de.toLowerCase()));
  const G = m.gram.filter(t => t.startsWith(lv)).map(t => GK_BY[t]).filter(Boolean);
  return exHead(m.em, 'var(--accent-bg)', esc(m.ad), `${lv} · ${o.n} / ${o.t} tamam`)
    + pills('data-meslv', MES_LV.map(l => [l, l]), lv)
    + H('Diyalog') + D.map(d => `<section class="sheet mesdk"><h3 lang="de">${esc(d.de)}</h3><p class="muted small">${esc(d.tr)} · ${d.l.length} cümle${dn[d.id] ? ' · ✓ çalışıldı' : ''}</p>
        <div class="row"><button class="btn" data-act="mesdinle" data-v="${d.id}">${ICON.play} Dinle ve oku</button><button class="btn primary" data-act="mesrol" data-v="${d.id}">🎭 Rol yap</button></div></section>`).join('')
    + H('Konuşma kalıpları') + `<div class="stack" style="gap:8px">${P.map(kilRow).join('')}</div>
      <button class="btn wide" data-act="mesekle"${ekli ? ' disabled' : ''}>${ekli ? '✓ Kalıplar cümle tekrarında' : 'Kalıpları cümle tekrarıma ekle'}</button>`
    + H('Kelimeler') + `<div class="sheet mesk">${K.map(x => { const im = kbildI(x.de); return `<div>${im ? `<img src="rehber/img/kelime/${im}" alt="" loading="lazy">` : ''}<span class="t"><b lang="de">${artHtml(x.de)}</b><span>${esc(x.tr)}</span>${x.tip ? `<small class="muted">${esc(x.tip)}</small>` : ''}</span>${canSpeak() ? `<button class="iconbtn" data-say="${esc(x.de)}" aria-label="Dinle: ${esc(x.de)}">${ICON.play}</button>` : ''}</div>`; }).join('')}</div>
      <button class="btn primary wide" data-act="meskart">🃏 Kelime ve kalıpları kartla çalış (${K.length + P.length})</button>`
    + (G.length ? H('İlgili gramer') + G.map(t => gkRow(t.id)).join('') : '')
    + H('Cep kılavuzunda') + m.kil.map(k => KILT[k]).filter(Boolean).map(t => `<button class="exrow" data-kil="${t.id}"><span class="e" aria-hidden="true">${t.em}</span><span class="l">${esc(t.ad)}</span><small>${t.s.length + t.h.length} cümle</small>${CHEV}</button>`).join('')
    + `<p class="exnote">${MES_NOT}</p>`;
}
/* ---------- Diyalog: dinle ve oku · rol canlandırma ---------- */
function mesSus() { mesTok++; sesDur(); if (speech.synth) try { speech.synth.cancel(); } catch (e) {} if (mesD) mesD.cal = -1; }
/* Cümleyi çalar, bitince done(); kayıt yoksa cihazın Almanca sesi */
function mesCal(text, done) {
  const tok = ++mesTok, rate = S.settings.rate || 0.9, bit = () => { if (tok === mesTok && done) done(); }, yol = sesYolu(text);
  const tts = () => { if (tok !== mesTok) return; if (!speech.synth) { speakTts(text, rate); if (mesD) { mesD.cal = -1; } return; }
    const u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; if (speech.voice) u.voice = speech.voice; u.rate = rate; u.onend = bit; speech.synth.speak(u); };
  if (speech.synth) try { speech.synth.cancel(); } catch (e) {}
  if (yol) sesCal(yol, rate, { onend: bit, onfail: tts }); else { sesDur(); tts(); }
}
function mesHepsi(i) {
  const d = mesD; if (!d || tab !== 'mesdia') return;
  if (i >= d.d.l.length) { d.cal = -1; render(); return; }
  d.cal = i; render(); const el = document.querySelector('.mesb.cal'); if (el) el.scrollIntoView({ block: 'nearest' });
  mesCal(d.d.l[i].de, () => setTimeout(() => { if (mesD === d && d.cal === i) mesHepsi(i + 1); }, 350));
}
const mesBul = id => mesBy(id.split(':')[0]).d.find(d => d.id === id);
function mesBasla(id, mod, ben) {
  bgMicStop(); mesSus(); const d = mesBul(id); mesD = { d, mod, ben: ben || d.ben, i: 0, ac: false, duy: null, cal: -1 }; tab = 'mesdia'; render(); $('#main').scrollTop = 0; if (mod === 'rol') mesSira();
}
/* Sıra karşı taraftaysa cümlesi okunur */
function mesSira() { const o = mesD, l = o && o.d.l[o.i]; if (l && l.k !== o.ben) mesCal(l.de); }
function mesIleri() {
  const o = mesD; bgMicStop(); mesSus(); o.i++; o.ac = false; o.duy = null;
  if (o.i >= o.d.l.length) { mesS().d[o.d.id] = 1; markAct(); save(); }
  render(); mesSira(); const e = document.querySelector('.messon'); if (e) e.scrollIntoView({ block: 'end' });
}
function mesDuy() {
  if (bgMic) { bgMicStop(); render(); return; }
  mesSus(); const o = mesD, l = o.d.l[o.i], r = new SR(); r.lang = 'de-DE'; r.interimResults = false; r.maxAlternatives = 3; bgMic = r;
  r.onresult = e => { if (bgMic !== r || mesD !== o) return; let best = null; for (const a of Array.from(e.results[0])) { const c = compare(l.de, a.transcript, 'de'); if (!best || c.score > best.score) best = { text: a.transcript, score: c.score }; } o.duy = best; o.ac = true; bgMic = null; render(); };
  r.onerror = e => { if (bgMic !== r) return; bgMic = null; toast(e.error === 'not-allowed' ? 'Mikrofon izni verilmedi. Sesli söyleyip cevabı açabilirsin.' : e.error === 'network' ? 'Ses tanıma için internet gerekli.' : 'Duyamadım, tekrar dene.'); render(); };
  r.onend = () => { if (bgMic === r) { bgMic = null; render(); } };
  try { r.start(); } catch (e) { bgMic = null; } render();
}
function mesBalon(o, l, i) {
  const ben = l.k === o.ben;
  return `<div class="mesb${ben ? ' ben' : ''}${o.cal === i ? ' cal' : ''}"><small>${esc(o.d.rol[l.k])}${ben && o.mod === 'rol' ? ' · sen' : ''}</small><p lang="de">${esc(l.de)}</p>${mesTr || o.mod === 'rol' ? `<span>${esc(l.tr)}</span>` : ''}${canSpeak() ? `<button class="iconbtn" data-act="mesbir" data-v="${i}" aria-label="Dinle">${ICON.play}</button>` : ''}</div>`;
}
function viewMesDia() {
  const o = mesD; if (!o) return viewMeslekM();
  const d = o.d, head = exHead(mesBy(d.id.split(':')[0]).em, 'var(--accent-bg)', `<span lang="de">${esc(d.de)}</span>`, `${d.lv} · ${esc(d.tr)}`);
  if (o.mod === 'dinle') return head + `<div class="row"><button class="btn primary" data-act="meshepsi">${o.cal >= 0 ? '⏹ Durdur' : ICON.play + ' Hepsini dinle'}</button><button class="btn" data-act="mestr" aria-pressed="${mesTr}">Türkçe: ${mesTr ? 'açık' : 'kapalı'}</button></div>
    <div class="mesl">${d.l.map((l, i) => mesBalon(o, l, i)).join('')}</div><button class="btn primary wide" data-act="mesrol" data-v="${d.id}">🎭 Rol yap</button>`;
  const bitti = o.i >= d.l.length, l = d.l[o.i], eski = d.l.slice(0, o.i).map((x, i) => mesBalon(o, x, i)).join(''), ob = o.ben === 'A' ? 'B' : 'A';
  if (bitti) return head + `<div class="mesl">${eski}</div><section class="sheet stack messon"><h3>Diyalog bitti</h3><p class="muted" style="margin:0">Bu bir puan değildir; tekrar ettikçe akıcılaşır.</p>
    <button class="btn primary wide" data-act="mesrol" data-v="${d.id}" data-ben="${ob}">Rolleri değiştir: ${esc(d.rol[ob])}</button><button class="btn wide" data-act="mesrol" data-v="${d.id}" data-ben="${o.ben}">Aynı rolle yeniden</button><button class="btn wide" data-act="mesdon">Modüle dön</button></section>`;
  const sen = l.k === o.ben;
  return head + `<p class="muted small" style="margin:0">Senin rolün: <b>${esc(d.rol[o.ben])}</b> · ${o.i + 1} / ${d.l.length}</p><div class="mesl">${eski}${sen ? '' : mesBalon(o, l, o.i)}</div>
    <section class="sheet stack messon">${!sen ? `<button class="btn primary wide" data-act="mesileri">Devam</button>` : `<span class="muted small">Sıra sende · Almancasını sesli söyle</span><b class="mesq">${esc(l.tr)}</b>
      ${o.ac ? `<p class="de" lang="de" style="margin:0">${esc(l.de)}</p>${o.duy ? `<div class="bgheard ${o.duy.score >= 0.8 ? 'ok' : ''}"><b>${o.duy.score >= 0.8 ? '✓ Çok iyi!' : 'Kayıtlı cümleden farklı'}</b><span>Duyduğum: <span lang="de">${esc(o.duy.text)}</span></span></div>` : ''}<p class="muted small" style="margin:0">Aynı anlama gelen başka cümleler de doğru olabilir.</p>
        <div class="row"><button class="btn" data-act="mesbir" data-v="${o.i}">${ICON.play} Dinle</button><button class="btn primary" data-act="mesileri" style="flex:1">Devam</button></div>`
      : `${SR ? `<button class="btn primary wide" data-act="mesmic" aria-pressed="${!!bgMic}">${bgMic ? '● Dinliyorum…' : '🎤 Söyle'}</button>` : ''}<button class="btn wide${SR ? '' : ' primary'}" data-act="mesac">Cevabı göster</button>`}`}</section>`;
}
function mesHandle(t, a) {
  if (t.dataset.mes) { mesM = mesBy(t.dataset.mes); tab = 'meslekm'; render(); $('#main').scrollTop = 0; return true; }
  if (t.dataset.meslv) { mesLv = t.dataset.meslv; render(); return true; }
  if (!a || !a.startsWith('mes')) return false;
  const v = t.dataset.v;
  if (a === 'mesdinle') mesBasla(v, 'dinle');
  else if (a === 'mesrol') mesBasla(v, 'rol', t.dataset.ben);
  else if (a === 'meshepsi') { if (mesD.cal >= 0) { mesSus(); render(); } else { markAct(); mesHepsi(0); } }
  else if (a === 'mestr') { mesTr = !mesTr; render(); }
  else if (a === 'mesbir') { const c = mesD.cal >= 0; mesSus(); if (c) render(); mesCal(mesD.d.l[+v].de); }
  else if (a === 'mesmic') mesDuy();
  else if (a === 'mesac') { bgMicStop(); mesD.ac = true; render(); mesCal(mesD.d.l[mesD.i].de); }
  else if (a === 'mesileri') mesIleri();
  else if (a === 'mesdon') { mesSus(); tab = 'meslekm'; render(); $('#main').scrollTop = 0; }
  else if (a === 'meskart') { const lv = mesSeviye(); kilStartCard([...mesM.k, ...mesM.s].filter(x => x.lv === lv), `${mesM.ad} · ${lv}`, 'meslekm'); }
  else if (a === 'mesekle') { const lv = mesSeviye(), r = addSentences(mesM.s.filter(x => x.lv === lv).map(x => [x.tr, x.de]), mesDeste(mesM)); toast(`${r.added} cümle tekrar listene eklendi`); render(); }
  else return false;
  return true;
}
