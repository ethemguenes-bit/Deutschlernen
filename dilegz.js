// "Dil egzersizi": zor sesler (gör · kulak testi · söyle) ve tekerlemeler (yavaş · normal · hızlı, sesini kaydet).
// Ses: "#kimlik|emoji|ad|kısa açıklama", "!" ipuçları ("/" ile ayrılır), sonra "kelime A|Türkçesi|kelime B|Türkçesi" (A = çalışılan ses).
window.DIL_RAW = `
#ich|ç|ich sesi ve sch|Kirche mi, Kirsche mi?
!Ağzını “i” der gibi yay, gülümse./Dilinin ucu alt dişlerin arkasında dursun, ortası damağa yaklaşsın./Sesini kullanmadan yalnız hava üfle: “hi” derken başta çıkan hışırtıyı uzat./“sch” ise bildiğimiz “ş” sesidir, dudaklar öne uzar.
Kirche|kilise|Kirsche|kiraz
Männchen|erkek hayvan, küçük adam|Menschen|insanlar
Löcher|delikler|Löscher|söndürücü
Fichte|ladin ağacı|fischte|balık tuttu
mich|beni|misch|karıştır!
wich|çekildi|wisch|sil!
#z|⚡|z sesi ve s|Zoo mu, so mu?
!Almanca z, Türkçe z gibi okunmaz: “ts” diye okunur./Dilinin ucunu üst dişlerin arkasına değdir, sonra havayı birden bırak./“pizza” derken ortada çıkan sesi düşün: Zucker = tsuka./Ünlüden önceki s ise Türkçe z gibidir: so = zo.
Zoo|hayvanat bahçesi|so|böyle
Zeit|zaman|seit|-den beri
Zahl|sayı|Saal|salon
zehn|on (10)|sehn|görmek (kısa söyleyiş)
Ziege|keçi|Siege|zaferler
Zeh|ayak parmağı|See|göl, deniz
#uzun|📏|Uzun ve kısa ünlü|Staat mı, Stadt mı?
!Uzun ünlüyü iki kat uzat: Staat = ştaat. Kısa ünlüyü hemen kes: Stadt = ştat./Ünlüden sonra h ya da çift ünlü (aa, ee, oo, ie) varsa uzun okunur./Ünlüden sonra çift ünsüz (tt, nn, ll, ff) varsa kısa okunur./Elinle göster: uzun seste elini yana çek, kısa seste parmağını şıklat.
Staat|devlet|Stadt|şehir
Miete|kira|Mitte|orta
Ofen|fırın, soba|offen|açık
fühlen|hissetmek|füllen|doldurmak
Höhle|mağara|Hölle|cehennem
Beet|çiçek tarhı|Bett|yatak
`;
// Tekerleme: "kimlik|parçalar ( / ile)|Türkçesi|çalıştırdığı ses|ipucu"
window.DIL_TW = `
fritz|Fischers Fritz / fischt frische Fische, / frische Fische / fischt Fischers Fritz.|Balıkçının oğlu Fritz taze balık tutuyor, taze balığı balıkçının oğlu Fritz tutuyor.|f · sch · r|Önce yalnız “frische Fische” kısmını beş kez söyle.
ziegen|Zehn zahme Ziegen / ziehen zehn Zentner / Zucker zum Zoo.|On uysal keçi, on zentner (500 kilo) şekeri hayvanat bahçesine çekiyor.|z (ts)|Her z'de dilin üst dişlerin arkasına değsin: “ts”.
dichter|Echte Dichter / dichten leichter / bei Licht.|Gerçek şairler ışıkta daha kolay şiir yazar.|ich-ch|Gülümser gibi söyle, hiçbir yerde “ş” çıkmasın.
blau|Blaukraut bleibt Blaukraut / und Brautkleid / bleibt Brautkleid.|Kırmızı lahana kırmızı lahana kalır, gelinlik de gelinlik kalır.|bl · br · kr|“Brautkleid” zor gelir: önce Braut, sonra Kleid, sonra birleştir.
ulm|In Ulm, / um Ulm / und um Ulm herum.|Ulm'da, Ulm'un çevresinde ve Ulm'un etrafında.|kısa u|Kelimeleri birbirine yapıştırma, her u'yu yeni baştan söyle.
`;

/* ---------- veri ---------- */
const DIL = (() => { const out = []; let g = null;
  for (const raw of window.DIL_RAW.split('\n')) { const l = raw.trim(); if (!l) continue;
    if (l[0] === '#') { const [id, e, n, sub] = l.slice(1).split('|'); out.push(g = { id, e, n, sub, tips: [], v: [] }); continue; }
    if (l[0] === '!') { g.tips = l.slice(1).split('/'); continue; }
    const [a, at, b, bt] = l.split('|'); if (bt) g.v.push({ a, at, b, bt }); }
  return out; })();
const DILT = window.DIL_TW.trim().split('\n').map(l => { const [id, de, tr, snd, tip] = l.split('|'), parts = de.split('/').map(x => x.trim()); return { id, parts, de: parts.join(' '), tr, snd, tip }; });
const DIL_HIZ = [['yavas', '🐢 Yavaş', 0.6], ['normal', '🚶 Normal', 0.95], ['hizli', '🏃 Hızlı', 1.35]];
/* Kayıt (S.dil): { s: { sesId: en iyi kulak puanı }, t: { tekerlemeId: ulaşılan hız 0–3 } }. Ses kaydı saklanmaz, hiçbir yere gönderilmez. */
const dilS = () => { const d = S.dil = S.dil || {}; d.s = d.s || {}; d.t = d.t || {}; return d; };
const DIL_GEC = 8, DIL_SORU = 10;
const dilPct = () => Math.round(100 * (DIL.filter(g => (dilS().s[g.id] || 0) >= DIL_GEC).length + DILT.reduce((n, t) => n + (dilS().t[t.id] || 0) / 3, 0)) / (DIL.length + DILT.length));
function dilSay(text, rate) {
  if (!speech.synth) { speak(text, rate < 0.8); return; }
  try { speech.synth.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; if (speech.voice) u.voice = speech.voice; u.rate = rate; speech.synth.speak(u); } catch (e) { speak(text, rate < 0.8); }
}

/* ---------- ağız resmi (yandan kesit) ---------- */
const DIL_TONGUE = {
  ich: ['M77 123C84 112 92 84 116 73C146 64 172 90 182 130L180 172C140 172 98 152 77 123Z', 'M176 66C150 48 112 52 84 92L30 108'],
  z: ['M78 92C86 88 95 106 120 110C150 110 176 114 184 136L180 172C140 172 100 154 90 130C84 118 78 106 78 92Z', 'M62 106L26 108']
};
function dilAgiz(id) {
  const t = DIL_TONGUE[id];
  if (!t) return `<div class="dil-bar" aria-hidden="true"><div><b lang="de">Sta<u>a</u>t</b><i style="width:100%"></i><small>uzun</small></div><div><b lang="de">St<u>a</u>dt</b><i style="width:34%"></i><small>kısa</small></div></div>`;
  return `<svg class="dil-agiz" viewBox="0 0 240 200" role="img" aria-label="${id === 'ich' ? 'Dilin ucu aşağıda, ortası damağa yakın' : 'Dilin ucu üst dişlerin arkasına değiyor'}">
    <path class="skin" d="M70 0C62 22 58 34 44 56C36 66 40 72 52 74C56 80 46 86 46 94C46 100 54 101 62 100L62 112C52 112 46 116 48 124C50 132 56 132 56 140C50 152 54 172 74 178C104 184 128 186 140 200L240 200L240 0Z"/>
    <path class="cav" d="M62 98L74 98C76 88 80 84 88 78C104 62 124 56 144 58C170 62 184 78 190 98C194 108 198 110 200 98C202 78 206 60 206 50L218 50L216 200L178 200C180 182 182 172 178 172C140 172 96 158 74 128L62 126Z"/>
    <path class="tooth" d="M62 82h10v18q-5 5-10 0zM62 132h10v-18q-5-5-10 0z"/>
    <path class="tongue" d="${t[0]}"/>
    <path class="air" d="${t[1]}" marker-end="url(#dilok)"/><defs><marker id="dilok" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10Z" class="airh"/></marker></defs>
    <text x="128" y="142">dil</text><text x="136" y="40">damak</text></svg>`;
}

/* ---------- ekranlar ---------- */
let dilCur = null, dilQ = null, dilT = null; // dilCur: ses kimliği; dilQ: kulak testi; dilT: tekerleme kimliği
const dilG = () => DIL.find(g => g.id === dilCur) || DIL[0], dilTw = () => DILT.find(t => t.id === dilT) || DILT[0];
function dilGo(t) { dilStop(true); tab = t; render(); $('#main').scrollTop = 0; }
const dilBtn = (de, rate, cls = 'iconbtn', label = ICON.play) => canSpeak() ? `<button class="${cls}" data-dilsay="${esc(de)}" data-rate="${rate}" aria-label="${esc(de)}: ${rate < 0.8 ? 'yavaş ' : ''}dinle">${label}</button>` : '';
function viewDil() {
  const d = dilS();
  return secHead('👅 Dil egzersizi', 'Zor sesleri duy, söyle, hızlan')
    + `<div class="ssec">Zor sesler</div><div class="lrows">${DIL.map(g => { const s = d.s[g.id] || 0;
      return `<button class="lrow" data-dils="${g.id}"><span><b>${esc(g.n)}</b><br><span class="muted small">${esc(g.sub)}</span></span><span class="muted small dil-nw">${s ? `${s >= DIL_GEC ? '✓ ' : ''}${s}/${DIL_SORU} ` : ''}${CHEV}</span></button>`; }).join('')}</div>
    <div class="ssec">Tekerlemeler</div><div class="lrows">${DILT.map(t => `<button class="lrow" data-dilt="${t.id}"><span><b lang="de">${esc(t.parts[0].replace(/,$/, ''))} …</b><br><span class="muted small">${esc(t.snd)}</span></span><span class="muted small dil-nw">${dilStars(t.id)} ${CHEV}</span></button>`).join('')}</div>
    <div class="tip">💡 Günde 3 dakika yeter. Bir ses çalış, sonra bir tekerlemeyi üç hızda söyle.</div>`;
}
const dilStars = id => { const n = dilS().t[id] || 0; return `<span aria-label="${n} / 3 hız">${'●'.repeat(n)}${'○'.repeat(3 - n)}</span>`; };
/* Ses: gör, dinle, söyle */
function viewDilS() {
  const g = dilG();
  return secHead(esc(g.n), esc(g.sub))
    + `<section class="sheet dil-how">${dilAgiz(g.id)}<ol>${g.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ol></section>
    <div class="ssec">Dinle ve tekrar et</div><section class="sheet dil-pairs">${g.v.map(p => `<div class="dil-p">${[[p.a, p.at], [p.b, p.bt]].map(([w, tr]) => `<button data-dilsay="${esc(w)}" data-rate="0.8"><b lang="de">${esc(w)}</b><small>${esc(tr)}</small></button>`).join('')}</div>`).join('')}</section>
    ${dilRecBox('Bir kelime çifti söyle, kendini dinle ve örnekle karşılaştır.')}
    <button class="btn primary wide obtn dil-go" data-act="dilear" ${canSpeak() ? '' : 'disabled'}>👂 Kulak testi · ${DIL_SORU} soru</button>`;
}
/* Kulak testi: hangisini duydun? */
function dilStartEar() {
  const g = dilG(), pool = []; while (pool.length < DIL_SORU) pool.push(...shuffle(g.v.slice()));
  dilQ = { q: pool.slice(0, DIL_SORU).map(p => ({ p, k: Math.random() < 0.5 ? 'a' : 'b' })), i: 0, ok: 0, ans: null }; dilGo('dilear'); dilSay(dilWord(), 0.8);
}
const dilWord = () => { const x = dilQ.q[dilQ.i]; return x.p[x.k]; };
function viewDilEar() {
  const Q = dilQ, g = dilG(); if (!Q) return viewDilS();
  if (Q.i >= Q.q.length) return secHead('👂 Kulak testi', esc(g.n)) + `<div class="sheet ofin"><p class="big">${Q.ok >= DIL_GEC ? '🎉' : '💪'}</p><b>${DIL_SORU} sorudan ${Q.ok} doğru</b><p class="muted small">${Q.ok >= DIL_GEC ? 'Farkı duyuyorsun. Şimdi aynı kelimeleri sesli söyle.' : `${DIL_GEC} doğruya ulaşınca bu ses tamamlanır. Kelimeleri bir kez daha dinle.`}</p></div>
    <button class="btn primary wide obtn dil-go" data-act="dilear">↺ Bir daha</button><button class="btn wide" data-act="dilback">Sese dön</button>`;
  const x = Q.q[Q.i], done = Q.ans !== null, right = Q.ans === x.k;
  return secHead('👂 Kulak testi', 'Hangisini duydun?') + `<div class="oscore"><span>Soru ${Q.i + 1} / ${Q.q.length}</span><span>✓ ${Q.ok}</span></div>
    <section class="sheet dil-ear"><button class="dil-big" data-dilsay="${esc(dilWord())}" data-rate="0.8" aria-label="Tekrar dinle">${ICON.play}</button><button class="btn" data-dilsay="${esc(dilWord())}" data-rate="0.55">🐢 Yavaş</button></section>
    <div class="dil-opts">${['a', 'b'].map(k => `<button data-dilans="${k}" ${done ? 'disabled' : ''} class="${done ? (k === x.k ? 'ok' : k === Q.ans ? 'no' : '') : ''}"><b lang="de">${esc(x.p[k])}</b><small>${esc(x.p[k + 't'])}</small></button>`).join('')}</div>
    ${done ? `<div class="ofb ${right ? 'ok' : 'no'}"><b>${right ? 'Doğru!' : `Söylenen: <span lang="de">${esc(dilWord())}</span>`}</b>${right ? 'Şimdi sen de sesli söyle.' : 'İkisini arka arkaya dinle, farkı duymaya çalış.'}</div>
      ${right ? '' : `<div class="dil-cmp">${dilBtn(x.p.a, 0.7, 'btn', `▶ ${esc(x.p.a)}`)}${dilBtn(x.p.b, 0.7, 'btn', `▶ ${esc(x.p.b)}`)}</div>`}
      <button class="btn primary wide obtn dil-go" data-act="dilnext">${Q.i + 1 < Q.q.length ? 'Sonraki →' : 'Sonucu gör →'}</button>` : ''}`;
}
/* Tekerleme */
function viewDilT() {
  const t = dilTw(), n = dilS().t[t.id] || 0, nx = DILT[DILT.indexOf(t) + 1];
  return secHead('Tekerleme', `Çalıştırdığı ses: ${esc(t.snd)}`)
    + `<section class="sheet dil-tw"><div class="dil-parts" lang="de">${t.parts.map(p => `<button data-dilsay="${esc(p)}" data-rate="0.65">${esc(p)}</button>`).join(' ')}</div><p class="muted small">${esc(t.tr)}</p><p class="dis-note"><b>İpucu:</b> ${esc(t.tip)}</p><p class="muted small">Bir parçaya dokun, yavaşça dinle.</p></section>
    <div class="ssec">Üç hızda söyle</div><section class="sheet dil-hiz">${DIL_HIZ.map(([id, l, r], i) => `<div><button class="btn" data-dilsay="${esc(t.de)}" data-rate="${r}" ${canSpeak() ? '' : 'disabled'}>${l}</button><button class="dil-ok" data-dilok="${i}" aria-pressed="${i < n}">${i < n ? '✓ Söyledim' : 'Söyledim'}</button></div>`).join('')}</section>
    ${dilRecBox('Tekerlemeyi söyle, kendini dinle ve örnekle karşılaştır.')}
    ${n >= 3 ? `<div class="ofb ok"><b>Üç hız da tamam! 🎉</b>Takılmadan üst üste üç kez söylemeyi dene.</div>` : ''}
    ${nx ? `<button class="btn wide" data-dilt="${nx.id}">Sıradaki tekerleme →</button>` : ''}`;
}
/* ---------- ses kaydı: yalnız bellekte, ekrandan çıkınca silinir ---------- */
const dilR = { rec: null, stream: null, url: null, t: 0, wait: false };
const dilCanRec = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
const dilOn = () => !!(dilR.rec && dilR.rec.state === 'recording');
function dilRecBox(txt) {
  if (!dilCanRec()) return '';
  return `<div class="ssec">Kendini dinle</div><section class="sheet dil-rec"><p class="muted small">${txt} Kayıt telefonunda kalır, saklanmaz.</p>
    <button class="btn wide ${dilOn() ? 'on' : ''}" data-act="dilrec">${dilOn() ? '■ Kaydı bitir' : dilR.url ? '🎙️ Yeniden kaydet' : '🎙️ Sesimi kaydet'}</button>${dilR.url && !dilOn() ? `<audio controls src="${dilR.url}"></audio>` : ''}</section>`;
}
function dilStop(drop) {
  clearTimeout(dilR.t); const r = dilR.rec; if (drop) { dilR.wait = false; if (r) r.onstop = null; }
  try { if (r && r.state !== 'inactive') r.stop(); } catch (e) {}
  if (dilR.stream) { dilR.stream.getTracks().forEach(x => x.stop()); dilR.stream = null; }
  if (drop) { dilR.rec = null; if (dilR.url) { URL.revokeObjectURL(dilR.url); dilR.url = null; } }
}
async function dilRec() {
  if (dilOn()) { dilStop(); return; }
  if (dilR.wait) return;
  dilStop(true); if (speech.synth) speech.synth.cancel(); dilR.wait = true; const here = tab;
  let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { dilR.wait = false; toast('Mikrofona izin verilmedi'); return; }
  if (!dilR.wait || tab !== here) { st.getTracks().forEach(x => x.stop()); return; } // izin beklerken ekrandan çıkıldı
  dilR.wait = false; dilR.stream = st; const ch = [], r = dilR.rec = new MediaRecorder(st);
  r.ondataavailable = e => { if (e.data && e.data.size) ch.push(e.data); };
  r.onstop = () => { if (ch.length) dilR.url = URL.createObjectURL(new Blob(ch, { type: r.mimeType || 'audio/webm' })); markAct(); if (tab === here) render(); };
  r.start(); dilR.t = setTimeout(() => dilStop(), 30000); render();
}
/* ---------- olaylar ---------- */
function dilHandle(t, a) {
  const d = t.dataset;
  if (d.dilsay) { if (!dilOn()) dilSay(d.dilsay, +d.rate || 0.9); return true; }
  if (d.dils) { dilCur = d.dils; dilGo('dilses'); return true; }
  if (d.dilt) { dilT = d.dilt; dilGo('diltek'); return true; }
  if (d.dilok !== undefined) { const i = +d.dilok, s = dilS().t, n = s[dilTw().id] || 0; s[dilTw().id] = i < n ? i : i + 1; save(); markAct(); render(); return true; }
  if (d.dilans) { const Q = dilQ; if (!Q || Q.ans !== null) return true; Q.ans = d.dilans; if (Q.ans === Q.q[Q.i].k) Q.ok++; markAct(); render(); return true; }
  if (a === 'dilear') dilStartEar();
  else if (a === 'dilback') dilGo('dilses');
  else if (a === 'dilrec') dilRec();
  else if (a === 'dilnext') { const Q = dilQ; Q.i++; Q.ans = null; if (Q.i >= Q.q.length) { const s = dilS().s; s[dilG().id] = Math.max(s[dilG().id] || 0, Q.ok); save(); } render(); $('#main').scrollTop = 0; if (Q.i < Q.q.length) dilSay(dilWord(), 0.8); }
  else return false;
  return true;
}
document.addEventListener('click', () => setTimeout(() => { if (tab !== 'dilses' && tab !== 'diltek' && (dilR.rec || dilR.wait || dilR.url)) dilStop(true); }, 0));
document.addEventListener('visibilitychange', () => { if (document.hidden && dilOn()) dilStop(); });
