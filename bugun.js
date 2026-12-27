// "Bugün çalış": kelime, cümle, Poliglot ve kalıp tekrarlarını tek günlük akışta toplar.
// Her kart kendi bölümündeki kaydı günceller; burada ayrı bir ilerleme tutulmaz (yalnız bugünkü sıra: satzheft.plan).
// Kart: { t: 'w' kelime | 's' cümle | 'p' Poliglot | 'b' kalıp | 'd' Daha iyi söyle, id, ph: 'rev' | 'new' | 'say', intro?, re? }
const BG_KEY = 'satzheft.plan';
const BG_LVL = ['A1', 'A2', 'B1', 'B2', 'C1'], BG_MIN = [5, 10, 15, 20, 30];
const BG_PH = { rev: '🔁 Tekrar', new: '✨ Yeni', say: '🗣️ Konuşma' };
const BG_TYPE = { w: 'Kelime', s: 'Cümle', p: 'Poliglot', b: 'Kalıp', d: 'Daha iyi söyle' };
let bg = null, bgOpen = false, bgHeard = null, bgMic = null, bgEdit = false;

function bgPlan() {
  const p = S.settings.plan || {}, l = S.settings.level;
  return { lvl: BG_LVL.includes(p.lvl) ? p.lvl : BG_LVL.includes(l) ? l : BG_LVL.includes(S.settings.kelLvl) ? S.settings.kelLvl : 'A1', min: BG_MIN.includes(p.min) ? p.min : 15 };
}
const bgWid = w => hash(w.de + '|' + w.tr);
let bgKelMap = null;
const bgInKel = id => { if (!bgKelMap) bgKelMap = new Map(KEL.map(w => [bgWid(w), w])); return bgKelMap.has(id); };
function bgWord(id) {
  if (!bgKelMap) bgKelMap = new Map(KEL.map(w => [bgWid(w), w]));
  const c = bgKelMap.get(id) || lsJSON('wg.cards', {})[id] || lsJSON('wg.srs', {})[id];
  return c && c.de ? { de: c.de, tr: c.tr } : null;
}
/* Kartın metni; kaynağı silinmişse null */
function bgText(it) {
  if (it.t === 'w') return bgWord(it.id);
  if (it.t === 's') { const s = findSentence(it.id); return s ? { de: s.de, tr: s.tr } : null; }
  if (it.t === 'p') { const x = polX(it.id); return x ? { de: x.de, tr: x.tr, pr: x.pr } : null; }
  if (it.t === 'd') { const x = BES_T[it.id], e = x && x.ex[it.k || 0]; return e ? { de: besPlain(e.b), tr: e.tr, pair: x, ex: e } : null; }
  const b = BLK[it.id], p = b && b.parts[it.k || 0]; return p ? { de: blkSent(b, p), tr: p.tr } : null;
}
/* Günü gelen her şey, en çok gecikmiş önce */
function bgDue() {
  const now = Date.now(), m = new Map();
  const add = (t, id, due) => { const k = t + id, o = m.get(k); if (!o || due < o.due) m.set(k, { t, id, due }); };
  for (const src of ['wg.srs', 'wg.cards']) for (const [id, r] of Object.entries(lsJSON(src, {}))) if ((r.due || 0) <= now && (r.de || bgInKel(id))) add('w', id, r.due || 0);
  for (const s of allSentences()) { if (!deckOn(s.deck)) continue; const c = cardOf(s.id); if (c && c.d <= now) add('s', s.id, c.d); }
  for (const id of polDueList()) add('p', id, polSt(id).d);
  for (const b of BLOCKS) { const o = blkState(b.id); if (o.st >= 3 && (o.due || 0) <= now) add('b', b.id, o.due || 0); }
  for (const x of besDue()) add('d', x.id, besS()[x.id].due || 0);
  return [...m.values()].sort((a, b) => a.due - b.due);
}
function bgBuild(min) {
  const P = bgPlan(), M = min || P.min, due = bgDue(), cap = Math.round(M * 1.4);
  const rev = due.slice(0, cap).map(({ t, id }) => ({ t, id, ph: 'rev', ...(t === 'b' ? { k: Math.floor(Math.random() * BLK[id].parts.length) } : t === 'd' ? { k: Math.floor(Math.random() * BES_T[id].ex.length) } : {}) }));
  let nw = Math.round(M * 0.4), ns = Math.max(1, Math.round(M * 0.27));
  if (due.length > cap * 2) { nw = Math.ceil(nw / 2); ns = Math.ceil(ns / 2); } // tekrar biriktiyse daha az yeni
  else if (rev.length < cap / 2) nw = Math.round(nw * 1.6);                     // tekrar azsa daha çok yeni kelime
  ns = Math.min(ns, newLimitLeft());
  const srs = lsJSON('wg.srs', {}), mine = lsJSON('wg.cards', {});
  const from = BG_LVL.slice(BG_LVL.indexOf(P.lvl)); // seviye bitince bir sonrakine geç
  const words = from.flatMap(l => KEL.filter(w => w.lvl === l)).filter(w => !srs[bgWid(w)] && !mine[bgWid(w)]).slice(0, nw).map(w => ({ t: 'w', id: bgWid(w), ph: 'new', intro: 1 }));
  const all = allSentences().filter(s => deckOn(s.deck) && !cardOf(s.id));
  const sents = [...all.filter(s => s.custom), ...from.flatMap(l => all.filter(s => !s.custom && levelOfDeck(s.deck) === l))].slice(0, ns).map(s => ({ t: 's', id: s.id, ph: 'new', intro: 1 }));
  const talk = [...rev, ...sents].filter(x => x.t !== 'w' && x.t !== 'd');
  const say = shuffle(talk.slice()).slice(0, M <= 5 ? 2 : 3).map(x => ({ t: x.t, id: x.id, k: x.k, ph: 'say' }));
  return { d: dayKey(), min: M, q: [...shuffle(rev), ...words, ...sents, ...say], i: 0, ok: 0, bad: 0, nw: words.length, ns: sents.length, nr: rev.length, say: say.length };
}
function bgLoad() { const p = lsJSON(BG_KEY, null); return p && p.d === dayKey() && Array.isArray(p.q) ? p : null; }
function bgStore() { try { localStorage.setItem(BG_KEY, JSON.stringify(bg)); } catch (e) {} }
function bgDrop() { bg = null; bgOpen = false; bgHeard = null; try { localStorage.removeItem(BG_KEY); } catch (e) {} }
function bgLeft() { const p = bgLoad(); return p ? Math.max(0, p.q.length - p.i) : bgBuild().q.length; }
function bgStart(min) {
  if (!S.settings.plan) { S.settings.plan = bgPlan(); save(); }
  const p = min ? null : bgLoad();
  bg = p && p.i < p.q.length ? p : bgBuild(min);
  if (!bg.q.length) { bg = null; toast('Şu an çalışılacak kart yok'); return; }
  bgOpen = false; bgHeard = null; sess = null; quiz = null; tab = 'bugun'; bgStore(); bgArrive(); render(); $('#main').scrollTop = 0;
}
/* Silinmiş kartları atla; tanıtım ve dinleme kartlarında sesi çal */
function bgArrive() {
  while (bg.i < bg.q.length && !bgText(bg.q[bg.i])) bg.q.splice(bg.i, 1);
  const it = bg.q[bg.i]; if (!it) { bgStore(); return; }
  if (it.intro || bgAsk(it) === 'listen') { if (S.settings.autoSpeak || !it.intro) speak(bgText(it).de); }
}
/* Hangi yönden sorulur */
function bgAsk(it) {
  if (it.ph === 'say' || it.t === 'p' || it.t === 'b' || it.t === 'd') return 'tr-de';
  if (it.t === 'w') return lsJSON('wg.dir', 'de') === 'de' ? 'de-tr' : 'tr-de';
  const d = S.settings.dir; return d === 'listen' && !canSpeak() ? 'tr-de' : d;
}
function bgGrade(it, ok) {
  const now = Date.now(); let again = !ok;
  if (it.t === 'w') {
    const w = bgWord(it.id), srs = lsJSON('wg.srs', {}), cards = lsJSON('wg.cards', {});
    const r = srs[it.id] || (srs[it.id] = { box: 0, due: 0 }); if (!bgKelMap.has(it.id)) { r.de = w.de; r.tr = w.tr; }
    TEKRAR.next(r, ok);
    if (cards[it.id]) TEKRAR.next(cards[it.id], ok); else if (!ok) cards[it.id] = { de: w.de, tr: w.tr, box: 0, due: now, t: now };
    try { localStorage.setItem('wg.srs', JSON.stringify(srs)); localStorage.setItem('wg.cards', JSON.stringify(cards));
      if (ok) { const ks = lsJSON('satzheft.kseen', {}); ks[w.de] = 1; localStorage.setItem('satzheft.kseen', JSON.stringify(ks)); } } catch (e) {}
    if (!it.re) goalAdd('k');
  } else if (it.t === 's') {
    const prev = cardOf(it.id), t = today(); if (!prev) t.nw++;
    if (!prev || !ok || prev.s !== 2 || prev.d <= now) S.cards[it.id] = schedule(prev, ok ? 3 : 1, now);
    const c = S.cards[it.id]; if (ok) c.k = (c.k || 0) + 1; else c.w = (c.w || 0) + 1; c.ls = now; t.n++; if (ok) t.ok++;
    again = c.s !== 2; save(); // öğrenme adımı bitene kadar aynı turda yine gelir
  } else if (it.t === 'p') { if (ok || !it.re) polGrade(it.id, ok, true); }
  else if (it.t === 'd') besGrade(it.id, ok);
  else { const o = blkState(it.id); if (!ok || (o.due || 0) <= now) { const iv = ok ? Math.min(60, (o.iv || 1) * 2) : 1; blkSet(it.id, { iv, due: now + iv * DAY }); } }
  markAct(); if (ok) bg.ok++; else bg.bad++;
  return again;
}
function bgInsert(it, gap) { // konuşma bölümünün önüne, birkaç kart sonraya
  let end = bg.q.findIndex((x, k) => k > bg.i && x.ph === 'say'); if (end < 0) end = bg.q.length;
  bg.q.splice(Math.max(bg.i + 1, Math.min(bg.i + gap, end)), 0, it);
}
function bgNext() {
  bgMicStop(); bg.i++; bgOpen = false; bgHeard = null; bgArrive();
  if (bg.i >= bg.q.length) goalAdd('q'); bgStore(); render(); $('#main').scrollTop = 0;
}
function bgMicStop() { if (bgMic) { const r = bgMic; bgMic = null; try { r.abort(); } catch (e) {} } }
function bgListen() {
  if (bgMic) { bgMicStop(); render(); return; }
  if (speech.synth) speech.synth.cancel();
  const r = new SR(), x = bgText(bg.q[bg.i]); r.lang = 'de-DE'; r.interimResults = false; r.maxAlternatives = 3; bgMic = r;
  r.onresult = e => { if (bgMic !== r) return;
    let best = null; for (const a of Array.from(e.results[0])) { const c = compare(x.de, a.transcript, 'de'); if (!best || c.score > best.score) best = { text: a.transcript, score: c.score }; }
    bgHeard = best; bgMic = null; bgOpen = true; render(); };
  r.onerror = e => { if (bgMic !== r) return; bgMic = null; toast(e.error === 'not-allowed' ? 'Mikrofon izni verilmedi. Sesli söyleyip cevabı açabilirsin.' : e.error === 'network' ? 'Ses tanıma için internet gerekli.' : 'Duyamadım, tekrar dene.'); render(); };
  r.onend = () => { if (bgMic === r) { bgMic = null; render(); } };
  try { r.start(); } catch (e) { bgMic = null; } render();
}
function viewBugun() {
  if (!bg) bg = bgLoad();
  if (!bg) return '';
  if (bg.i >= bg.q.length) {
    const all = bg.ok + bg.bad;
    return `<section class="sheet stack bgend"><div class="bgparty" aria-hidden="true">🎉</div><h2>Bugünü tamamladın</h2>
      <div class="bgstats"><div><b>${streak()}</b><span>gün seri</span></div><div><b>${bg.nw + bg.ns}</b><span>yeni</span></div><div><b>${all ? '%' + Math.round(100 * bg.ok / all) : '–'}</b><span>doğru</span></div></div>
      <p class="muted" style="margin:0">Bugünkü kartlar, unutmadan hemen önce yeniden karşına çıkacak. Yarın görüşürüz.</p>
      <button class="btn primary wide" data-act="bghome">Ana sayfa</button><button class="btn wide" data-act="bgmore">5 dakika daha çalış</button></section>`;
  }
  const it = bg.q[bg.i], x = bgText(it); if (!x) return '';
  const de = it.t === 'w' ? artHtml(x.de) : esc(x.de), im = it.t === 'w' && kbildI(x.de), img = im ? `<img class="bgimg" src="rehber/img/kelime/${im}" alt="">` : '';
  const say = canSpeak() ? `<button class="btn" data-say="${esc(x.de)}">${ICON.play} Dinle</button><button class="btn" data-sayslow="${esc(x.de)}">${ICON.slow} Yavaş</button>` : '';
  const head = `<div class="bghead"><div class="bgph">${Object.entries(BG_PH).filter(([k]) => bg.q.some(q => q.ph === k)).map(([k, l]) => `<span class="${k === it.ph ? 'on' : ''}">${l}</span>`).join('')}</div>
    <div class="pbar2" role="progressbar" aria-valuemin="0" aria-valuemax="${bg.q.length}" aria-valuenow="${bg.i}" aria-label="İlerleme"><i style="width:${Math.max(2, 100 * bg.i / bg.q.length)}%;background:var(--accent)"></i></div>
    <div class="bgsub"><span>${bg.q.length - bg.i} kart kaldı</span><button class="linkbtn" data-act="bghome">Ara ver</button></div></div>`;
  const ek = it.t === 'w' ? (cogulYaz(x.de) ? `<span class="muted small">${esc(cogulYaz(x.de))}</span>` : '') + (e => e ? `<div class="bgex" data-say="${esc(e[0])}"><span lang="de">${esc(e[0])}</span><span class="muted small">${esc(e[1])}</span></div>` : '')(ornekCumle(x.de)) : '';
  const tag = t => `<span class="muted small">${t}</span>`;
  if (it.intro) return head + `<section class="kflip">${tag('Yeni ' + BG_TYPE[it.t].toLocaleLowerCase('tr') + ' · dinle ve sesli tekrarla')}${img}<p class="de" lang="de">${de}</p><hr><b class="q">${esc(x.tr)}</b>${ek}<div class="row" style="justify-content:center">${say}</div></section>
    <button class="btn primary wide bgbtn" data-act="bgintro">Anladım</button>`;
  const ask = bgAsk(it), front = it.t === 'd' ? `<p class="de" lang="de" style="color:var(--ink)">${besMark(x.ex.a, 'dis-old')}</p><span class="muted small">${esc(x.tr)}</span>` : ask === 'de-tr' ? `<p class="de" lang="de">${de}</p>` : ask === 'listen' ? `<button class="bigplay" data-say="${esc(x.de)}" aria-label="Dinle">${ICON.play}</button>` : `<b class="q">${esc(x.tr)}</b>`;
  const back = it.t === 'd' ? `<p class="de" lang="de" style="color:var(--ink)">${besMark(x.ex.b, 'dis-hl')}</p><span class="muted small">${esc(x.pair.note)}</span>` : ask === 'de-tr' ? `<b class="q">${esc(x.tr)}</b>` : `<p class="de" lang="de">${de}</p>${x.pr ? `<i class="muted">(${esc(x.pr)})</i>` : ''}${ask === 'listen' ? `<b class="q">${esc(x.tr)}</b>` : ''}`;
  const hint = it.ph === 'say' ? 'Almancasını yüksek sesle söyle' : it.t === 'd' ? 'Daha iyi söyle · Renkli yerin yerine ne dersin?' : BG_TYPE[it.t] + ' · ' + (ask === 'de-tr' ? 'Türkçesi ne?' : ask === 'listen' ? 'Ne duydun?' : 'Almancası ne? Önce sesli söyle.');
  const heard = bgHeard ? `<div class="bgheard ${bgHeard.score >= 0.8 ? 'ok' : ''}"><b>${bgHeard.score >= 0.8 ? '✓ Çok iyi!' : 'Az kaldı'}</b><span>Duyduğum: <span lang="de">${esc(bgHeard.text)}</span></span></div>` : '';
  const foot = it.ph === 'say'
    ? (bgOpen ? `<div class="row" style="flex-wrap:nowrap">${SR ? '<button class="btn bgbtn" data-act="bgmic" style="flex:1">🎤 Tekrar söyle</button>' : ''}<button class="btn primary bgbtn" data-act="bgsaid" style="flex:1">Devam</button></div>`
      : `${SR ? `<button class="btn primary wide bgbtn" data-act="bgmic" aria-pressed="${!!bgMic}">${bgMic ? '● Dinliyorum…' : '🎤 Söyle'}</button>` : ''}<button class="btn wide bgbtn ${SR ? '' : 'primary'}" data-act="bgflip">Cevabı göster</button>`)
    : bgOpen ? `<div class="row" style="flex-wrap:nowrap"><button class="btn kno bgbtn" data-act="bgno" style="flex:1">Bilmedim</button><button class="btn kyes bgbtn" data-act="bgyes" style="flex:1">Bildim</button></div>`
      : `${SR && ask === 'tr-de' ? `<button class="btn wide bgbtn" data-act="bgmic" aria-pressed="${!!bgMic}">${bgMic ? '● Dinliyorum…' : '🎤 Söyle'}</button>` : ''}<button class="btn primary wide bgbtn" data-act="bgflip">Cevabı göster</button>`;
  return head + `<section class="kflip"${bgOpen ? '' : ' data-bgflip'}>${tag(hint)}${bgOpen || ask !== 'de-tr' ? (ask === 'listen' && !bgOpen ? '' : img) : ''}${front}${bgOpen ? `<hr>${back}${ek}${heard}<div class="row" style="justify-content:center">${say}</div>` : ''}</section>${foot}`;
}
/* Günün grameri: yarım kalan ders, yoksa hedef seviyedeki sıradaki konu; tekrar zamanı gelen gramer soruları (banka + ders) */
function bgGram() {
  const yarim = gkYarim(), t = yarim || gkSiradaki(bgPlan().lvl), n = soruTekrar().length + gkTekrarIds().length;
  const row = (at, e, k, b) => `<button class="bggram" ${at}><i aria-hidden="true" style="font-style:normal">${e}</i><span><small>${k}</small>${b}</span>${CHEV}</button>`;
  return (t ? row(`data-gk="${t.id}"`, '📚', `${yarim ? 'Kaldığın gramer dersi' : 'Günün grameri'} · ${t.id}${yarim ? ` · ${gkCevap(t.id)} soru çözüldü` : ''}`, `<b lang="de">${esc(t.de)}</b>`) : '')
    + (n ? row('data-go="tekrarm"', '🔁', 'Tekrar zamanı geldi', `<b>${n} gramer sorusu</b>`) : '');
}
/* Ana sayfadaki kart */
function bgCard(nx) {
  const p = bgLoad(), P = bgPlan(), act = lsJSON('satzheft.act', {}), q = p || bgBuild(), done = p && p.i >= p.q.length, going = p && !done, first = !S.settings.plan;
  const dn = ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'], days = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = dayKey(d.getTime()), on = act[k] || (S.days[k] && S.days[k].n); days.push(`<li class="${on ? 'on' : ''}${i ? '' : ' now'}"><i>${on ? '✓' : ''}</i>${dn[d.getDay()]}</li>`); }
  const edit = first || bgEdit ? `<div class="bgset"><span>Seviyen</span>${pills('data-bglvl', BG_LVL.map(l => [l, l]), P.lvl)}<span>Günde kaç dakika?</span>${pills('data-bgmin', BG_MIN.map(m => [String(m), m + ' dk']), String(P.min))}</div>` : '';
  const chips = [[q.nr, '🔁', 'tekrar'], [q.nw, '⚡', 'yeni kelime'], [q.ns, '💬', 'yeni cümle'], [q.say, '🗣️', 'konuşma']].filter(x => x[0]).map(x => `<span>${x[1]} ${x[0]} ${x[2]}</span>`).join('');
  const story = nx ? `<button class="bgstory" data-act="hknext"><b lang="de">${esc(nx.title)}</b><small>Sıradaki hikaye · ${esc(nx.level)} · ${esc(nx.titleTr)}</small></button>` : '';
  return `<section class="bgcard" aria-label="Bugün çalış"><div class="bgtop"><div><span class="bgbadge">📅 ${done ? 'Bugün tamam ✓' : 'Bugün çalış'}</span><p>${done ? 'Yarın yeni kartların hazır olacak.' : going ? `${p.q.length - p.i} kart kaldı` : chips ? `<span class="bgchips">${chips}</span>` : 'Şu an bekleyen kart yok'}</p></div>${first ? '' : `<button class="bgedit" data-act="bgedit" aria-expanded="${bgEdit}">${P.lvl} · ${P.min} dk ▾</button>`}</div>
    ${edit}${bgGram()}${story}<button class="bggo" data-act="${done ? 'bgmore' : 'bgstart'}">${done ? '5 dakika daha' : going ? '▶ Devam et' : '▶ Çalışmaya başla'}</button>
    <ol class="bgweek" aria-label="Son 7 gün">${days.join('')}</ol></section>`;
}
function bgHandle(t, a) {
  if (t.dataset.bglvl || t.dataset.bgmin) {
    const p = bgPlan(); if (t.dataset.bglvl) { p.lvl = t.dataset.bglvl; hedefDegisti(); } else p.min = +t.dataset.bgmin;
    const old = bgLoad(); if (!(old && old.i >= old.q.length)) bgDrop(); // verilen cevaplar zaten kayıtlı; kalan sıra yeni ayara göre kurulur
    S.settings.plan = p; bgEdit = true; save(); render(); return true; }
  if (!a || !a.startsWith('bg')) return false;
  if (a === 'bgstart') { bgEdit = false; bgStart(); return true; }
  if (a === 'bgmore') { bgStart(5); return true; }
  if (a === 'bgedit') { bgEdit = !bgEdit; render(); return true; }
  if (a === 'bghome') { bgMicStop(); if (speech.synth) speech.synth.cancel(); tab = 'study'; render(); $('#main').scrollTop = 0; return true; }
  if (tab !== 'bugun' || !bg || !bg.q[bg.i]) return true;
  const it = bg.q[bg.i];
  if (a === 'bgintro') { if (it.intro) { bgInsert({ t: it.t, id: it.id, ph: it.ph }, 4); bgNext(); } }
  else if (a === 'bgflip') { if (!bgOpen) { bgMicStop(); bgOpen = true; render(); if (S.settings.autoSpeak && bgAsk(it) !== 'listen') speak(bgText(it).de); } }
  else if (a === 'bgmic') { if (SR) bgListen(); }
  else if (a === 'bgsaid') { markAct(); bgNext(); }
  else if ((a === 'bgyes' || a === 'bgno') && bgOpen) { const n = it.re || 0; if (bgGrade(it, a === 'bgyes') && n < 3) bgInsert({ ...it, re: n + 1 }, 6); bgNext(); }
  return true;
}
