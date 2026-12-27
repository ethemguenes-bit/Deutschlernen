// Sınav modu (rehber.html#/sinav): süreli mektup, B1 mini denemesi, rol yapma, artikel oyunu.
// Bu dosya rehber.html'deki ana koddan önce yüklenir; D, bar, say, store … yalnız işlevlerin içinde kullanılır.
const SNV_SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
const SNV_KEYS = { a: ['briefe'], b2: ['b2briefe', 'beruf'], c1: ['c1briefe'] };
// Serbest tek görev alıştırması: süre ve kelime hedefi pratik içindir, resmî modül yapısı değildir (resmî B2/C1 iki görevli deneme ana uygulamada).
const SNV_LVL = { a: { ad: 'A1–B1 · DTZ', min: 30, w: 0 }, b2: { ad: 'B2', min: 30, w: 150 }, c1: { ad: 'C1', min: 60, w: 200 } };
const SNV_TESTS = (() => { const out = []; let t = null, x = null;
  for (const raw of (window.SINAV_B1 || '').split('\n')) { const l = raw.trim(); if (!l) continue;
    if (l[0] === '=') { const p = l.slice(1).split('|'); t = { id: p[0], ad: p[1], h: [], l: [] }; out.push(t); }
    else if (/^[hl]\|/.test(l)) { x = { title: l.slice(2), text: [], qs: [] }; t[l[0]].push(x); }
    else if (l[0] === '>') x.text.push(l.slice(1).trim());
    else if (l[0] === '?') { const p = l.slice(1).split('|'); x.qs.push({ q: p[0], o: p.slice(1) }); } }
  return out; })();
const snvLvlOf = key => Object.keys(SNV_KEYS).find(l => SNV_KEYS[l].includes(key)) || 'a';
const snvWords = s => (s.match(/[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu) || []);
const snvFmt = s => { const n = s < 0 ? '+' : ''; s = Math.abs(s); return n + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const snvBtn = (act, label, cls = '') => `<button class="btn ${cls}" data-snv="${act}">${label}</button>`;
const snvRedo = () => { const y = window.scrollY; render(); window.scrollTo(0, y); };

/* ---------- Giriş ekranı ---------- */
function renderSinav(r) {
  if (r.a === 'yaz' && Object.values(SNV_KEYS).flat().includes(r.b) && D[r.b][+r.c]) return snvYaz(r.b, +r.c);
  if (r.a === 'mektup') return snvMektupDetay(+r.b);
  if (r.a === 'deneme') return snvDeneme(r.b);
  if (r.a === 'rol') return snvRol(r.b);
  if (r.a === 'artikel') return snvArtikel();
  const lvl = SNV_LVL[store.get('snvLvl', 'a')] ? store.get('snvLvl', 'a') : 'a', L = SNV_LVL[lvl], d = store.get('yaz', null), hist = store.get('yazilar', []), res = store.get('denemeler', {}), dn = store.get('deneme', null);
  const row = (href, em, t, s) => `<li><a class="row" href="${href}"><span class="em" aria-hidden="true">${em}</span><span class="t"><b>${esc(t)}</b><span>${esc(s)}</span></span>${I.chev}</a></li>`;
  return bar('Sınav modu', 'Süreli yazma, deneme ve konuşma') + `<main class="wrap stack">
    ${d && d.text && D[d.key] && D[d.key][d.i] ? `<a class="banner" href="#/sinav/yaz/${d.key}/${d.i}"><span>Yarım mektubun var<small>${esc(D[d.key][d.i].tr)}</small></span>${I.chev}</a>` : ''}
    <div class="grp">✍️ Mektup yaz<span>süreli</span></div>
    <div class="chips" role="group" aria-label="Seviye">${Object.entries(SNV_LVL).map(([k, v]) => `<button class="chip" data-snv="lvl:${k}" aria-pressed="${k === lvl}">${v.ad}</button>`).join('')}</div>
    ${snvBtn('rastgele', `Rastgele görev al · ${L.min} dk`, 'pri')}
    <p class="muted" style="margin:0;font-size:13px">Serbest alıştırma: tek görev, ${L.min} dk${L.w ? ` · ≈${L.w} kelime` : ''}. Resmî sınav yapısı değildir${lvl === 'a' ? '' : `; Goethe ${L.ad} Schreiben 2 görev ve 75 dakikadır (ana uygulamada modül denemesi)`}.</p>
    <div class="grp">📝 B1 mini deneme<span>yaklaşık 45 dk</span></div>
    <ul class="list">${SNV_TESTS.map(t => row('#/sinav/deneme/' + t.id, '📝', t.ad, dn && dn.id === t.id ? 'Yarım kaldı, devam et' : res[t.id] ? `Son sonuç: dinleme ${res[t.id].h}/6 · okuma ${res[t.id].l}/6` : 'Dinleme · okuma · yazma · konuşma')).join('')}</ul>
    <div class="grp">🗣️ Konuşma</div>
    <ul class="list">${row('#/sinav/rol', '🎭', 'Rol yap', `Karşılıklı konuşma: ${D.planen.length} diyalog`)}${row('#/s/bild', '🖼️', 'Resim anlat', 'Fotoğrafa bak, 1 dakika konuş')}</ul>
    <div class="grp">🎯 Artikel</div>
    <ul class="list">${row('#/sinav/artikel', '🎯', 'der, die, das', '20 soruluk hızlı oyun')}</ul>
    ${hist.length ? `<div class="grp">Yazdığın mektuplar<span>${hist.length}</span></div><ul class="list">${hist.map((h, i) => row('#/sinav/mektup/' + i, '✉️', h.title, `${new Date(h.at).toLocaleDateString('tr-TR')} · ${h.n} kelime · ${h.ok}/${h.all} kontrol`)).join('')}</ul>` : ''}
  </main>`;
}

/* ---------- Mektup kontrolü: yalnız biçim ve yapı; dil bilgisini denetlemez ---------- */
function snvCheck(text, kind, target) {
  const w = snvWords(text), low = w.map(x => x.toLowerCase()), has = a => a.some(x => low.includes(x)), out = [];
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean), first = lines[0] || '', tail = lines.slice(-3).join('\n');
  const add = (ok, t, tip) => out.push({ ok, t, tip: ok ? '' : tip });
  if (target) add(w.length >= target * 0.9, `Uzunluk: ${w.length} kelime`, `Hedef yaklaşık ${target} kelime. Bir neden, bir örnek veya bir soru daha ekle.`);
  else add(true, `Uzunluk: ${w.length} kelime · DTZ'de kelime sınırı yok; görevdeki 4 maddenin hepsini işle.`, '');
  if (kind === 'formell' || kind === 'informell') {
    const hi = /^(Sehr geehrte[rns]?|Liebe[rs]?|Hallo|Hi|Guten Tag)\s/i.test(first);
    add(hi, 'Hitap var', kind === 'formell' ? 'Sehr geehrte Damen und Herren, veya Sehr geehrte Frau … ile başla.' : 'Liebe … / Lieber … / Hallo …, ile başla.');
    if (hi) {
      const own = /,$/.test(first);
      add(own || /^[^,.!?]{4,45},\s/.test(first), 'Hitaptan sonra virgül', 'Hitabın sonuna virgül koy ve alt satıra geç.');
      const next = (own ? lines[1] : first.replace(/^[^,]*,\s*/, '')) || '';
      add(!/^(Ich|Vielen|Wie|Leider|Mein|Meine|Heute|Am|Wir|Es|Danke|Hiermit|In|Vor|Seit|Letzte|Letzten)\s/.test(next), 'Hitaptan sonra küçük harf', 'Hitaptaki virgülden sonra cümle küçük harfle başlar: "ich schreibe Ihnen …"');
    }
    add(/gr(ü|ue)(ß|ss)|gru(ß|ss)/i.test(tail) || (kind === 'informell' && /bis bald|alles (liebe|gute)|dein|euer|eure/i.test(tail)), 'Selamla bitiyor', kind === 'formell' ? 'Sonuna "Mit freundlichen Grüßen" ve adını yaz.' : 'Sonuna "Viele Grüße" veya "Liebe Grüße" ve adını yaz.');
    if (/gr(ü|ue)(ß|ss)en?\s*,/i.test(tail)) add(false, 'Selamdan sonra virgül var', 'Almancada "Mit freundlichen Grüßen" ardından virgül konmaz.');
    const du = has(['du', 'dich', 'dir', 'dein', 'deine', 'deinen', 'deinem', 'deiner']), sie = w.some(x => /^(Ihnen|Ihre?[nmrs]?)$/.test(x)) || /[^.!?\n]\sSie(?![\p{L}])/u.test(text);
    add(kind === 'formell' ? !du : !/Sehr geehrte/.test(text) && !(du && sie) && (!sie || /Frau|Herr/.test(first)), kind === 'formell' ? 'Resmî dil (Sie)' : 'Samimi dil (du)', kind === 'formell' ? 'Resmî mektupta yalnız Sie / Ihnen / Ihr kullan; du, dir, dein kullanma.' : 'Arkadaşına du / dir / dein ile yaz.');
  }
  const CON = ['weil', 'dass', 'wenn', 'ob', 'obwohl', 'damit', 'denn', 'deshalb', 'deswegen', 'trotzdem', 'außerdem', 'aber', 'danach', 'zuerst', 'dann', 'jedoch', 'sondern', 'einerseits', 'andererseits', 'nachdem', 'bevor', 'während', 'daher', 'zudem', 'schließlich'], used = CON.filter(c => low.includes(c));
  add(used.length >= 2, `Bağlaçlar: ${used.length ? used.join(', ') : 'yok'}`, 'Cümleleri bağla: neden için weil/denn, sonuç için deshalb, ek bilgi için außerdem, karşıtlık için aber. Bağlaç sayısı tek başına puan getirmez; anlama uygun olsun.');
  add(has(['weil', 'dass', 'wenn', 'ob', 'obwohl', 'damit', 'nachdem', 'bevor', 'während']), 'Yan cümle var', 'Uygun yerde bir yan cümle kur, örneğin bir nedeni weil ile açıkla; fiil en sona gider.');
  add(lines.length >= 4, 'Bölümlere ayrılmış', 'Hitap, giriş, asıl konu ve selamı ayrı satırlara yaz.');
  if (/[\p{L}]{3,}[.!?] +[a-zäöü]/u.test(text.replace(/(bzw|usw|evtl|inkl)\./g, ''))) add(false, 'Cümle başında küçük harf', 'Noktadan sonra büyük harfle başla.');
  if (/[a-zäöüß,] Ich\s/.test(text)) add(false, 'Cümle içinde "Ich"', 'Cümlenin ortasında ich küçük yazılır.');
  return out;
}
function snvPoints(task) { // görev metnini maddelere ayır
  const i = task.indexOf(':'), src = i > 0 ? task.slice(i + 1).split(/,|;/) : task.replace(/([.!?])\s+/g, '$1\u0000').split('\u0000');
  return src.map(x => x.replace(/[.\s]+$/, '').trim()).filter(x => x.length > 2);
}
const snvCheckHtml = c => `<ul class="list">${c.map(x => `<li class="snvc ${x.ok ? 'ok' : ''}"><b aria-label="${x.ok ? 'tamam' : 'eksik'}">${x.ok ? '✓' : '!'}</b><span><b>${esc(x.t)}</b>${x.tip ? `<small>${esc(x.tip)}</small>` : ''}</span></li>`).join('')}</ul>`;
const snvSample = b => `<div class="paper">${b.secs.flatMap(s => s.lines).map(([de, tr]) => `<div class="ln ph" style="padding-inline:0"><div class="t" data-reveal><p class="de" lang="de">${esc(de)}</p><p class="tr">${esc(tr)}</p></div></div>`).join('')}</div>`;
function snvEditor(b, d, target) {
  const lvl = snvLvlOf(d.key || 'briefe');
  return `<div class="task"><b>Görev</b>${esc(b.b)}<br><small>${b.a === 'formell' ? 'Resmî mektup (Sie)' : b.a === 'informell' ? 'Samimi mektup (du)' : esc(b.a)}</small></div>
    <div class="snvtop"><b class="selft" data-snvtimer>${snvFmt(Math.round((d.end - Date.now()) / 1000))}</b><span id="snvn">${snvWords(d.text).length}${target ? ' / ' + target : ''} kelime</span></div>
    <textarea id="snvtext" lang="de" rows="13" spellcheck="false" autocomplete="off" autocorrect="off" aria-label="Mektubun" placeholder="Mektubunu buraya yaz …">${esc(d.text)}</textarea>
    <div class="snvkeys" role="group" aria-label="Almanca harfler">${[...'äöüßÄÖÜ'].map(c => `<button class="btn" data-snv="key:${c}" lang="de">${c}</button>`).join('')}</div>
    <details class="card pad"><summary>İpucu: hazır kalıplar</summary>${(lvl === 'a' ? D.briefRed : lvl === 'b2' ? D.b2red : D.c1red).map(g => `<p class="snvred"><b>${esc(g.tr || g.title)}</b>${g.items.slice(0, 4).map(x => `<span lang="de">${esc(x[0])}</span>`).join('')}</p>`).join('')}</details>`;
}
/* ---------- Tek mektup ---------- */
function snvYaz(key, i) {
  const b = D[key][i], L = SNV_LVL[snvLvlOf(key)], d = store.get('yaz', null), mine = d && d.key === key && d.i === i;
  if (!mine) return bar('Mektup yaz', L.ad) + `<main class="wrap stack"><div class="card pad stack"><h3 style="margin:0">${esc(b.tr)}</h3><p style="margin:0">${L.min} dakikan var. ${L.w ? `Yaklaşık ${L.w} kelime yaz` : 'Görevdeki 4 maddenin hepsini işle (kelime sınırı yok)'}, sonra örnek mektupla karşılaştır. Süre dolsa da yazmaya devam edebilirsin.</p>
    ${d && d.text ? '<p class="note" style="margin:0"><b>Dikkat:</b> Başlarsan yarım kalan diğer mektubun silinir.</p>' : ''}${snvBtn(`basla:${key}:${i}`, '▶ Başla', 'pri')}${snvBtn('rastgele', 'Başka görev ver')}</div></main>`;
  return bar('Mektup yaz', b.tr) + `<main class="wrap stack">${snvEditor(b, d, L.w)}${snvBtn('bitir', 'Bitir ve kontrol et', 'pri')}</main>`;
}
function snvMektupDetay(n) {
  const h = store.get('yazilar', [])[n], b = h && D[h.key] && D[h.key].find(x => x.title === h.title); if (!b) return bar('Mektup', '') + '<main class="wrap"><p class="empty">Bu mektup bulunamadı.</p></main>';
  const c = snvCheck(h.text, b.a, SNV_LVL[snvLvlOf(h.key)].w);
  return bar(b.title, `${h.n} kelime · ${h.dk} dakika`, { tr: true }) + `<main class="wrap stack">
    <div class="task"><b>Görev</b>${esc(b.b)}</div>
    <div class="grp">Kontrol<span>${c.filter(x => x.ok).length} / ${c.length}</span></div>${snvCheckHtml(c)}
    <p class="note" style="margin:0"><b>Not:</b> Bu bir biçim kontrolüdür, sınav puanı değildir. Görev maddelerinin yerine getirilmesini, kelime seçimini, dil bilgisini ve metnin bütünlüğünü ölçmez.</p>
    <div class="grp">Görevdeki her noktayı yazdın mı?</div><div class="card pad">${snvPoints(b.b).map(p => `<label class="snvpt"><input type="checkbox"> ${esc(p)}</label>`).join('')}</div>
    <div class="grp">Senin mektubun</div><div class="card pad snvmine" lang="de">${esc(h.text)}</div>
    ${snvBtn('kopya:' + n, '📋 Düzeltme isteğiyle kopyala')}<p class="muted small" style="margin:-4px 2px 0">Öğretmenine ya da bir yapay zekâ sohbetine yapıştırıp hatalarını sorabilirsin.</p>
    <div class="grp">Örnek mektup</div>${snvSample(b)}
    ${snvBtn('rastgele', 'Yeni görev', 'pri')}<a class="btn" href="#/sinav/yaz/${h.key}/${D[h.key].indexOf(b)}">Aynı mektubu yeniden yaz</a>
  </main>`;
}
/* ---------- B1 mini deneme ---------- */
const SNV_ST = ['Dinleme', 'Okuma', 'Yazma', 'Konuşma', 'Sonuç'], SNV_STMIN = [10, 12, 20, 0, 0];
const snvTest = id => SNV_TESTS.find(t => t.id === id);
function snvNew(id) {
  const t = snvTest(id), ord = {}; for (const k of ['h', 'l']) t[k].forEach((x, i) => x.qs.forEach((q, j) => { ord[k + i + j] = shuffle(q.o.map((_, n) => n)); }));
  const letters = D.briefe.map((b, i) => i).filter(i => /^(in)?formell$/.test(D.briefe[i].a)), fotos = D.bild.map((b, i) => i).filter(i => fotoFig(D.bild[i]));
  return { id, st: 0, ord, ans: {}, plays: {}, bi: shuffle(letters)[0], foto: shuffle(fotos)[0], text: '', self: 0, end: Date.now() + SNV_STMIN[0] * 60000 };
}
const snvScore = (d, k) => { let n = 0; snvTest(d.id)[k].forEach((x, i) => x.qs.forEach((q, j) => { if (d.ans[k + i + j] === 0) n++; })); return n; };
function snvQs(x, k, i, d, done) {
  return x.qs.map((q, j) => { const id = k + i + j; return `<div class="q"><p lang="de">${esc(q.q)}</p><div class="qopts snvo">${d.ord[id].map(n => `<button data-snv="cevap:${id}:${n}" lang="de" ${done ? 'disabled' : ''} aria-pressed="${d.ans[id] === n}" class="${done ? (n === 0 ? 'ok' : d.ans[id] === n ? 'no' : '') : ''}">${esc(q.o[n])}</button>`).join('')}</div></div>`; }).join('');
}
function snvDeneme(id) {
  const t = snvTest(id); if (!t) return bar('Deneme', '') + '<main class="wrap"><p class="empty">Deneme bulunamadı.</p></main>';
  let d = store.get('deneme', null); const other = d && d.id !== id && d.st < 4; if (d && d.id !== id) d = null;
  if (!d) return bar(t.ad, 'B1 mini deneme') + `<main class="wrap stack"><div class="card pad stack"><p style="margin:0">Dört bölüm, yaklaşık 45 dakika. Cevaplar sonunda gösterilir; yarıda bırakırsan kaldığın bölümden devam edersin.</p>
    <ul style="margin:0;padding-left:20px"><li><b>Dinleme:</b> 2 metin, 6 soru, 10 dk</li><li><b>Okuma:</b> 2 metin, 6 soru, 12 dk</li><li><b>Yazma:</b> 1 mektup, 20 dk</li><li><b>Konuşma:</b> 1 fotoğraf, 1 dk</li></ul>
    ${other ? '<p class="note" style="margin:0"><b>Dikkat:</b> Başlarsan yarım kalan diğer denemen silinir.</p>' : ''}<p class="muted small" style="margin:0">Sorular bu uygulama için hazırlandı; resmî DTZ veya Goethe sorusu değildir.</p>${snvBtn('dbasla:' + id, '▶ Denemeye başla', 'pri')}</div></main>`;
  const head = bar(t.ad, d.st < 4 ? `${d.st + 1} / 4 · ${SNV_ST[d.st]}` : 'Sonuç') + '<main class="wrap stack"' + (d.st === 3 ? ` data-bild="${d.foto}"` : '') + '>' + (d.st < 2 ? `<div class="snvtop"><b class="selft" data-snvtimer>${snvFmt(Math.round((d.end - Date.now()) / 1000))}</b><span>${SNV_ST[d.st]}</span></div>` : '');
  const left = k => t[k].reduce((n, x, i) => n + x.qs.filter((q, j) => d.ans[k + i + j] == null).length, 0);
  if (d.st === 0) return head + t.h.map((x, i) => { const p = d.plays[i] || 0; return `<div class="grp">Metin ${i + 1}</div>${canSpeak() ? `<button class="btn pri" data-snv="dinle:${i}" ${p >= 2 ? 'disabled' : ''}>${I.play} ${p >= 2 ? 'İki kez dinledin' : p ? 'Bir kez daha dinle' : 'Dinle (en çok 2 kez)'}</button>` : `<div class="card pad" lang="de">${esc(x.text.join(' '))}</div>`}${snvQs(x, 'h', i, d)}`; }).join('') + snvBtn('ileri', `Okumaya geç${left('h') ? ` · ${left('h')} soru boş` : ''}`, 'pri') + '</main>';
  if (d.st === 1) return head + t.l.map((x, i) => `<div class="grp">${esc(x.title)}</div><div class="card pad snvtxt" lang="de">${x.text.map(p => `<p>${esc(p)}</p>`).join('')}</div>${snvQs(x, 'l', i, d)}`).join('') + snvBtn('ileri', `Yazmaya geç${left('l') ? ` · ${left('l')} soru boş` : ''}`, 'pri') + '</main>';
  if (d.st === 2) return head + snvEditor(D.briefe[d.bi], d, 0) + snvBtn('ileri', 'Konuşmaya geç', 'pri') + '</main>';
  const f = D.bild[d.foto];
  if (d.st === 3) return head + `${fotoFig(f)}<p class="muted" style="margin:0">Fotoğrafı 1 dakika anlat. İstersen sesini kaydet, sonra örnek metinle karşılaştır.</p><div class="selfbox" data-selfbox><button class="btn pri" data-self="${d.foto}">🎤 Anlatmaya başla</button></div>
    <div class="bsec stack"><details class="card pad"><summary>Örnek metin</summary>${f.secs.map(sc => `<ul class="list" style="margin-top:8px">${sc.lines.map(([de, tr]) => phrase(de, tr)).join('')}</ul>`).join('')}</details>
    <div class="grp">Nasıl geçti?</div><div class="chips">${['Zorlandım', 'İdare eder', 'İyi', 'Çok iyi'].map((x, n) => `<button class="chip" data-snv="self:${n + 1}" aria-pressed="${d.self === n + 1}">${x}</button>`).join('')}</div>${snvBtn('ileri', 'Sonucu gör', 'pri')}</div></main>`;
  const h = snvScore(d, 'h'), l = snvScore(d, 'l'), wrote = !!d.text.trim(), c = snvCheck(d.text, D.briefe[d.bi].a, 0), low = [['Dinleme', h / 6], ['Okuma', l / 6]].sort((a, b) => a[1] - b[1])[0]; // yalnız ölçülen iki beceri karşılaştırılır; yazma biçim kontrolü, konuşma öz değerlendirmedir
  return head + `<div class="stats snvres"><div class="stat"><b>${h}/6</b><span>Dinleme</span></div><div class="stat"><b>${l}/6</b><span>Okuma</span></div><div class="stat"><b>${wrote ? c.filter(x => x.ok).length + '/' + c.length : '–'}</b><span>Yazma (biçim)</span></div><div class="stat"><b>${d.self ? d.self + '/4' : '–'}</b><span>Konuşma (senin puanın)</span></div></div>
    <div class="note"><b>Öneri:</b> ${low[1] >= 0.99 ? 'Dinleme ve okuma çok iyi.' : `Dinleme ve okuma arasında önce <b>${low[0]}</b> çalış.`} Yazma satırı yalnız biçim kontrolüdür, konuşma ise kendi değerlendirmendir; bunlar sınav puanı değildir. Mektubunu örnekle karşılaştır.</div>
    ${['h', 'l'].map(k => t[k].map((x, i) => `<details class="card pad"><summary>${k === 'h' ? 'Dinleme' : 'Okuma'}: ${esc(x.title)}</summary><div class="snvtxt" lang="de" style="margin-top:10px">${x.text.map(p => `<p>${esc(p)}</p>`).join('')}</div>${snvQs(x, k, i, d, true)}</details>`).join('')).join('')}
    <details class="card pad"><summary>Yazma: ${esc(D.briefe[d.bi].tr)}</summary>${wrote ? `<p class="snvmine" lang="de">${esc(d.text)}</p>${snvCheckHtml(c)}` : '<p class="muted">Mektup yazmadın.</p>'}<p><b>Örnek</b></p>${snvSample(D.briefe[d.bi])}</details>
    ${snvBtn('dbitir', 'Denemeyi kapat', 'pri')}</main>`;
}
/* ---------- Rol yap ---------- */
let ROL = null, SNV_MIC = null;
function snvRol(i) {
  if (i == null || !D.planen[+i]) return bar('Rol yap', 'Karşılıklı konuşma') + `<main class="wrap stack"><p class="muted" style="margin:0">Uygulama A kişisini seslendirir. Sen B kişisinin Türkçesini görür, Almancasını söylersin.</p><ul class="list">${D.planen.map((p, k) => `<li><a class="row" href="#/sinav/rol/${k}"><span class="t"><b lang="de">${esc(p.title)}</b><span>${esc(p.tr)}</span></span>${I.chev}</a></li>`).join('')}</ul></main>`;
  const p = D.planen[+i];
  if (!ROL || ROL.i !== +i) ROL = { i: +i, k: 0, open: false, heard: null, ok: 0, n: 0, start: false, L: p.secs.flatMap(s => s.lines).map(([de, tr]) => { const m = /^([AB]):\s*(.*)$/.exec(de); return { who: m ? m[1] : 'A', de: m ? m[2] : de, tr: tr.replace(/^[AB]:\s*/, '') }; }) };
  const R = ROL, L = R.L, cur = L[R.k];
  const bub = x => `<div class="bub ${x.who === 'B' ? 'b' : ''}"><div class="who">${x.who === 'A' ? 'A kişisi' : 'Sen'}</div><p class="de" lang="de" style="margin:0">${esc(x.de)}</p></div>`;
  const foot = !R.start ? snvBtn('rolbasla', '▶ Başla', 'pri')
    : !cur ? `<div class="card pad" style="text-align:center"><h3 style="margin:0">Diyalog bitti 🎉</h3><p class="muted" style="margin:6px 0 0">${SNV_SR ? `${R.n} repliğin ${R.ok} tanesi iyi anlaşıldı.` : `${R.n} replik söyledin.`}</p></div>${snvBtn('rolbasla', '↺ Baştan')}<a class="btn pri" href="#/sinav/rol">Başka diyalog</a>`
    : cur.who === 'A' ? `${snvBtn('rolsay', `${I.play} Tekrar dinle`)}${snvBtn('rolileri', 'Devam', 'pri')}`
    : `<div class="card pad stack"><span class="muted small">Sıra sende. Almancasını söyle:</span><b style="font-size:18px">${esc(cur.tr)}</b>${R.heard ? `<div class="snvheard ${R.heard.ok ? 'ok' : ''}"><b>${R.heard.ok ? '✓ Çok iyi.' : 'Örnekten farklı.'}</b> Duyduğum: <span lang="de">${esc(R.heard.t)}</span></div>` : ''}${R.open ? `<div><span class="muted small">Örnek:</span><p class="de" lang="de" style="margin:2px 0 0;font-size:18px">${esc(cur.de)}</p></div>` : ''}
      ${SNV_SR ? snvBtn('rolmic', SNV_MIC ? '● Dinliyorum…' : R.heard ? '🎤 Tekrar söyle' : '🎤 Söyle', R.open ? '' : 'pri') : ''}${R.open ? `${snvBtn('rolsay', `${I.play} Örneği dinle`)}${snvBtn('rolileri', 'Devam', 'pri')}` : snvBtn('rolac', 'Örneği göster')}</div>`;
  return bar(p.title, p.tr) + `<main class="wrap stack"><div class="task"><b>Görev</b>${esc(p.b)}</div><div class="dlg">${R.start ? L.slice(0, R.k).map(bub).join('') + (cur && cur.who === 'A' ? bub(cur) : '') : ''}</div>${foot}</main>`;
}
function snvRolStep() { const c = ROL.L[ROL.k]; ROL.open = false; ROL.heard = null; render(); window.scrollTo(0, document.body.scrollHeight); if (c && c.who === 'A') say(c.de); if (!c) goalMark('q', 1); }
function snvMicStop() { if (SNV_MIC) { const r = SNV_MIC; SNV_MIC = null; try { r.abort(); } catch (e) {} } }
function snvSim(target, heard) { // sıraya uyan ortak kelime oranı
  const f = s => snvWords(s.toLowerCase().replace(/ß/g, 'ss')), a = f(target), b = f(heard), t = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  return a.length ? t[0][0] / Math.max(a.length, b.length) : 0;
}
function snvListen(target, done) {
  if (SNV_MIC) { snvMicStop(); snvRedo(); return; }
  if (canSpeak()) speechSynthesis.cancel();
  const r = new SNV_SR(); r.lang = 'de-DE'; r.maxAlternatives = 3; SNV_MIC = r;
  r.onresult = e => { if (SNV_MIC !== r) return; SNV_MIC = null; let best = { t: '', s: -1 }; for (const x of Array.from(e.results[0])) { const s = snvSim(target, x.transcript); if (s > best.s) best = { t: x.transcript, s }; } done({ t: best.t, ok: best.s >= 0.7 }); };
  r.onerror = e => { if (SNV_MIC !== r) return; SNV_MIC = null; toast(e.error === 'not-allowed' ? 'Mikrofon izni verilmedi' : e.error === 'network' ? 'Ses tanıma için internet gerekli' : 'Duyamadım, tekrar dene'); snvRedo(); };
  r.onend = () => { if (SNV_MIC === r) { SNV_MIC = null; snvRedo(); } };
  try { r.start(); } catch (e) { SNV_MIC = null; }
  snvRedo();
}
/* ---------- Artikel oyunu ---------- */
let ART = null;
const ART_RULE = [[/(ung|heit|keit|schaft|tät|ion)$/, 'die', '-ung, -heit, -keit, -schaft, -tät, -ion ile bitenler die alır.'], [/(chen|lein)$/, 'das', '-chen ve -lein ile bitenler das alır.'], [/(ling|ismus)$/, 'der', '-ling ve -ismus ile bitenler der alır.'], [/ment$/, 'das', '-ment ile bitenler çoğunlukla das alır.'], [/(tag|woch|abend|morgen)$/i, 'der', 'Günler ve günün bölümleri çoğunlukla der alır.'], [/e$/, 'die', '-e ile bitenlerin çoğu die alır.']];
function artNew() {
  const st = store.get('art', {}), lvl = store.get('snvArtLvl', 'A1');
  const all = D.words.filter(g => g.lvl === lvl).flatMap(g => g.items).map(([de, tr]) => { const m = /^(der|die|das) ([\p{L}-]+)$/u.exec(de); return m && { a: m[1], w: m[2], tr }; }).filter(Boolean);
  const sc = x => { const s = st[x.w]; return (!s ? 1 : s.w > s.k ? 3 : -s.k) + Math.random(); }; // önce yanlış bilinenler, sonra yeniler
  ART = { lvl, q: shuffle(all.map(x => [sc(x), x]).sort((a, b) => b[0] - a[0]).slice(0, 20).map(x => x[1])), i: 0, ans: null, ok: 0, n: 0 };
}
function snvArtikel() {
  const lvl = store.get('snvArtLvl', 'A1'); if (!ART || ART.lvl !== lvl) artNew();
  const A = ART, x = A.q[A.i], rule = x && ART_RULE.find(r => r[0].test(x.w) && r[1] === x.a);
  const top = bar('der, die, das', x ? `${A.i + 1} / ${A.q.length}` : 'Bitti') + '<main class="wrap stack">';
  if (!x) return top + `<div class="card pad" style="text-align:center"><p style="font-size:40px;margin:0">🎯</p><h3 style="margin:6px 0">${A.ok} / ${A.n} ilk seferde doğru</h3></div>${snvBtn('artyeni', 'Yeni tur', 'pri')}<a class="btn" href="#/sinav">Sınav modu</a></main>`;
  return top + `${A.i || A.ans ? '' : `<div class="chips" role="group" aria-label="Seviye">${['A1', 'A2', 'B1'].map(l => `<button class="chip" data-snv="artlvl:${l}" aria-pressed="${l === lvl}">${l}</button>`).join('')}</div>`}<div class="prog"><i style="width:${100 * A.i / A.q.length}%"></i></div>
    <section class="card fc"><div class="front" lang="de">${A.ans ? `<span class="art-${x.a}">${x.a}</span> ` : '… '}${esc(x.w)}</div><div class="hint">${esc(x.tr)}</div>${A.ans && rule ? `<div class="hint">💡 ${rule[2]}</div>` : ''}</section>
    <div class="snvart">${['der', 'die', 'das'].map(a => `<button class="btn ${A.ans ? (a === x.a ? 'good' : a === A.ans ? 'bad' : '') : ''}" data-snv="art:${a}" lang="de">${a}</button>`).join('')}</div>
    ${A.ans ? snvBtn('artileri', A.ans === x.a ? 'Doğru · Devam' : `Doğrusu: ${x.a} ${esc(x.w)} · Devam`, 'pri') : ''}</main>`;
}
/* ---------- Olaylar ---------- */
function snvSaveLetter(key, i, text, dk) {
  const b = D[key][i], c = snvCheck(text, b.a, SNV_LVL[snvLvlOf(key)].w), h = store.get('yazilar', []);
  h.unshift({ key, title: b.title, text, n: snvWords(text).length, ok: c.filter(x => x.ok).length, all: c.length, dk, at: Date.now() }); store.set('yazilar', h.slice(0, 30)); goalMark('b', 1); markAct();
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-snv]'); if (!t || t.disabled) return;
  const [a, x, y] = t.dataset.snv.split(':'), d = store.get('deneme', null), top = () => { render(); window.scrollTo(0, 0); };
  if (a === 'lvl') { store.set('snvLvl', x); snvRedo(); }
  else if (a === 'rastgele') { const l = store.get('snvLvl', 'a'), pool = (SNV_KEYS[l] || SNV_KEYS.a).flatMap(k => D[k].map((_, i) => `#/sinav/yaz/${k}/${i}`)).filter(h => h !== location.hash); go(shuffle(pool)[0]); }
  else if (a === 'basla') { store.set('yaz', { key: x, i: +y, text: '', start: Date.now(), end: Date.now() + SNV_LVL[snvLvlOf(x)].min * 60000 }); top(); }
  else if (a === 'key') { const ta = $('#snvtext'); if (ta) { ta.focus(); ta.setRangeText(x, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input', { bubbles: true })); } }
  else if (a === 'bitir') { const z = store.get('yaz', null); if (!z) return; if (snvWords(z.text).length < 10) { toast('Önce birkaç cümle yaz'); return; }
    snvSaveLetter(z.key, z.i, z.text, Math.max(1, Math.round((Date.now() - z.start) / 60000))); store.set('yaz', null); go('#/sinav/mektup/0'); }
  else if (a === 'kopya') { const h = store.get('yazilar', [])[+x], b = h && D[h.key].find(q => q.title === h.title); if (!b) return;
    const txt = `Almanca (${SNV_LVL[snvLvlOf(h.key)].ad}) mektubumu düzelt. Hatalarımı tek tek göster, nedenini Türkçe açıkla, sonra düzeltilmiş hâlini yaz.\n\nGörev: ${b.b}\n\nMektubum:\n${h.text}`;
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Kopyalandı'), () => toast('Kopyalanamadı. Metni elle seçip kopyala.')); }
  else if (a === 'dbasla') { store.set('deneme', snvNew(x)); top(); }
  else if (a === 'dinle' && d) { d.plays[x] = (d.plays[x] || 0) + 1; store.set('deneme', d); snvRedo(); say(snvTest(d.id).h[+x].text.join(' ')); }
  else if (a === 'cevap' && d && d.st < 2) { d.ans[x] = +y; store.set('deneme', d); snvRedo(); }
  else if (a === 'self' && d) { d.self = +x; store.set('deneme', d); t.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === t)); }
  else if (a === 'ileri' && d) { if (canSpeak()) speechSynthesis.cancel();
    if (d.st === 2 && snvWords(d.text).length >= 10) snvSaveLetter('briefe', d.bi, d.text, Math.max(1, Math.round(SNV_STMIN[2] - (d.end - Date.now()) / 60000)));
    d.st = Math.min(4, d.st + 1); d.end = Date.now() + SNV_STMIN[d.st] * 60000;
    if (d.st === 4) { const r = store.get('denemeler', {}); r[d.id] = { h: snvScore(d, 'h'), l: snvScore(d, 'l'), self: d.self, at: Date.now() }; store.set('denemeler', r); goalMark('q', 1); }
    store.set('deneme', d); top(); }
  else if (a === 'dbitir') { store.set('deneme', null); go('#/sinav'); }
  else if (a === 'rolbasla' && ROL) { snvMicStop(); Object.assign(ROL, { k: 0, ok: 0, n: 0, start: true }); snvRolStep(); }
  else if (a === 'rolsay' && ROL) say(ROL.L[ROL.k].de);
  else if (a === 'rolac' && ROL) { snvMicStop(); ROL.open = true; snvRedo(); say(ROL.L[ROL.k].de); }
  else if (a === 'rolmic' && ROL) { const R = ROL, k = R.k; snvListen(R.L[k].de, h => { if (ROL !== R || R.k !== k) return; R.heard = h; R.open = true; snvRedo(); }); }
  else if (a === 'rolileri' && ROL) { snvMicStop(); const c = ROL.L[ROL.k]; if (c && c.who === 'B') { ROL.n++; if (ROL.heard && ROL.heard.ok) ROL.ok++; markAct(); } ROL.k++; snvRolStep(); }
  else if (a === 'artlvl') { store.set('snvArtLvl', x); ART = null; top(); }
  else if (a === 'artyeni') { ART = null; top(); }
  else if (a === 'art' && ART && !ART.ans) { const q = ART.q[ART.i], ok = x === q.a, st = store.get('art', {}), s = st[q.w] || (st[q.w] = { k: 0, w: 0 }); ART.ans = x; if (ok) s.k++; else s.w++; store.set('art', st); markAct();
    if (!q.re) { ART.n++; if (ok) ART.ok++; } if (!ok) ART.q.splice(Math.min(ART.i + 4, ART.q.length), 0, { ...q, re: 1 }); snvRedo(); say(q.a + ' ' + q.w); }
  else if (a === 'artileri' && ART && ART.ans) { ART.i++; ART.ans = null; if (ART.i >= ART.q.length) goalMark('q', 1); top(); }
});
document.addEventListener('input', e => {
  if (e.target.id !== 'snvtext') return;
  const k = ROUTE.a === 'deneme' ? 'deneme' : 'yaz', d = store.get(k, null); if (!d) return; d.text = e.target.value; store.set(k, d);
  const n = $('#snvn'); if (n) n.textContent = (t => `${snvWords(d.text).length}${t ? ' / ' + t : ''} kelime`)(k === 'deneme' ? 0 : SNV_LVL[snvLvlOf(d.key)].w);
});
setInterval(() => { const el = document.querySelector('[data-snvtimer]'); if (!el) return; const d = store.get(ROUTE.a === 'deneme' ? 'deneme' : 'yaz', null); if (!d) return; const s = Math.round((d.end - Date.now()) / 1000); el.textContent = s < 0 ? 'Süre doldu ' + snvFmt(s) : snvFmt(s); el.classList.toggle('done', s < 0); }, 1000);
