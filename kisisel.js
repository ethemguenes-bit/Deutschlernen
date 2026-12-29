/* Kişisel öğrenme (v153): konu durumu (çalışıldı / pekişti), hedefler, seviye ve eksik konu testi, haftalık öneri ve rapor, rozetler, günün sorusu.
   Kayıtlar: S.settings.hedef [], S.tespit (son test sonucu), S.rozet { id: 1 }; localStorage satzheft.gunluk { gün: { c: gramer cevabı, d: doğrusu, g, h, k, t: plan tamam } },
   satzheft.hafta (haftanın önerisi), satzheft.gsoru (günün sorusu). */
const KS_LINK = 'https://ethemguenes-bit.github.io/Deutschlernen/';
/* ---------- Konu durumu ----------
   Çalışıldı: ders bir kez bitirildi (eski "tamam" kayıtları da böyle sayılır). Pekişti: ayrıca en az 10 farklı soruda son cevapların en az %80'i doğru.
   Tekrar et: en az 4 cevap ve %70'in altında. */
const KS_PEK_N = 10, KS_PEK_P = 0.8;
const KS_DURUM = { pek: ['✓✓', 'Pekişti'], cal: ['✓', 'Çalışıldı'], zay: ['!', 'Tekrar et'], sur: ['…', 'Başladın'], yok: ['', 'Yeni'] };
let ksMap = null, ksMapA = -1, ksMapS = null;
function ksKonular() { if (ksMapS !== S || ksMapA !== S.updatedAt || !ksMap) { ksMap = Object.fromEntries(konuDurum().map(o => [o.gk, o])); ksMapA = S.updatedAt; ksMapS = S; } return ksMap; }
function ksDurum(t) {
  const o = ksKonular()[t.id];
  if (o && o.n >= 4 && o.p < 0.7) return 'zay';
  if (gkDone(t)) return o && o.n >= KS_PEK_N && o.p >= KS_PEK_P ? 'pek' : 'cal';
  return o ? 'sur' : 'yok';
}
const ksPek = T => T.filter(t => ksDurum(t) === 'pek').length;
/* Bir konunun pekişmesi için kalan iş, tek cümle */
function ksKalan(t) {
  const d = ksDurum(t), o = ksKonular()[t.id] || { n: 0, ok: 0, p: 0 };
  if (d === 'pek') return 'Bu konu pekişti: son cevaplarında %' + Math.round(100 * o.p) + ' doğru.';
  const l = []; if (!gkDone(t)) l.push('dersin alıştırmalarını bitir'); if (o.n < KS_PEK_N) l.push(`${KS_PEK_N - o.n} farklı soru daha çöz`); if (o.n && o.p < KS_PEK_P) l.push('son cevapların %80\'i doğru olsun');
  return `Pekiştirmek için: ${l.join(', ')}.`;
}
function ksHarita() {
  const say = d => GK.topics.filter(t => ksDurum(t) === d).length;
  return `<section class="sheet"><h2>Gramer konu haritası</h2><div class="ksleg">${Object.entries(KS_DURUM).map(([k, [s, ad]]) => `<span><i class="ksk ks-${k}" aria-hidden="true">${s}</i>${ad} ${say(k)}</span>`).join('')}</div>
    ${GK_LV.map(l => { const T = GK.topics.filter(t => t.lv === l); return `<h3>${l} <small class="muted">${T.filter(gkDone).length}/${T.length} çalışıldı · ${ksPek(T)} pekişti</small></h3><div class="ksmap">${T.map(t => { const d = ksDurum(t); return `<button class="ksk ks-${d}" data-gk="${t.id}" aria-label="${t.id} ${esc(t.tr)}: ${KS_DURUM[d][1]}">${t.id.slice(3)}<small aria-hidden="true">${KS_DURUM[d][0]}</small></button>`; }).join('')}</div>`; }).join('')}
    <p class="muted small">Çalışıldı: dersi bir kez bitirdin. Pekişti: ayrıca en az ${KS_PEK_N} farklı soruda son cevaplarının en az %80'i doğru. Resmî bir seviye belgesi değildir.</p></section>`;
}
/* ---------- Günlük sayaç (haftalık rapor için) ---------- */
const KS_GUN = 'satzheft.gunluk';
function ksGun(o, t = Date.now()) {
  try { const h = lsJSON(KS_GUN, {}), k = dayKey(t), g = h[k] || (h[k] = {}); for (const [a, n] of Object.entries(o)) g[a] = a === 't' ? 1 : (g[a] || 0) + n;
    for (const x of Object.keys(h).sort().slice(0, -60)) delete h[x]; localStorage.setItem(KS_GUN, JSON.stringify(h)); } catch (e) {}
}
const ksCevap = (ok, t) => ksGun({ c: 1, d: ok ? 1 : 0 }, t);
/* Haftanın pazartesisi ve günleri (hafta pazartesi başlar) */
function ksPzt(kac = 0) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7 - 7 * kac); return d; }
function ksHaftaOzet(kac = 0) {
  const act = lsJSON('satzheft.act', {}), G = lsJSON(KS_GUN, {}), d = ksPzt(kac), o = { gun: 0, c: 0, d: 0, k: 0, t: 0 };
  for (let i = 0; i < 7; i++) { const k = dayKey(d.getTime()), g = G[k] || {}; if (act[k] || (S.days[k] && S.days[k].n)) o.gun++; for (const a of ['c', 'd', 'k', 't']) o[a] += g[a] || 0; d.setDate(d.getDate() + 1); }
  return o;
}
/* ---------- Hedefler ---------- */
const KS_HEDEF = [['gunluk', '💬', 'Günlük Almanca'], ['konus', '🗣️', 'Almanca konuşabilmek'], ['gramer', '📚', 'Gramerimi geliştirmek'], ['is', '💼', 'İş hayatında Almanca'], ['dtz', '🇩🇪', 'DTZ sınavı'], ['goethe', '🎓', 'Goethe sınavı'], ['telc', '📘', 'telc sınavı']];
const ksHedefler = () => (Array.isArray(S.settings.hedef) ? S.settings.hedef : []).filter(k => KS_HEDEF.some(x => x[0] === k));
/* Hedefe göre bu haftanın çalışması: [ad, bağlantı]; hafta numarasıyla sırayla değişir */
function ksHedefIs(k, lv, w) {
  const ust = lv === 'B2' ? 'b2' : lv === 'C1' ? 'c1' : '', L = {
    gunluk: [['Poliglot yolunda bir aşama çalış', 'go:pol'], ['Günlük hayat cümlelerini dinle', 'href:rehber.html#/s/alltag'], ['Bir hikâye oku ve sorularını çöz', 'act:shikaye']],
    konus: [['Kendini sesli tanıt', 'go:tanit'], ['Kalıp bloklarını sesli kur', 'go:blok'], ['Konuşma pratiğinden bir görev seç', 'go:konus']],
    gramer: [['Soru bankasında karışık test çöz', 'go:soru'], [ust ? 'Akıllı tekrardaki soruları bitir' : 'Ek gramer pratiklerinden 2 ders çöz', ust ? 'go:tekrarm' : 'go:gek']],
    is: [['Mesleki Almanca’dan bir diyalog canlandır', 'go:meslek'], ['İş yazışması örneklerini incele', 'href:rehber.html#/s/beruf']],
    dtz: [['DTZ Hören setlerinden birini çöz', 'go:dtzhoren'], ['DTZ Lesen setlerinden birini çöz', 'go:dtzlesen'], ['DTZ mektubu yaz', 'go:dtzschreib'], ['DTZ konuşma görevi çalış', 'go:dtzsprech']],
    goethe: ust ? [[`Goethe ${ust.toUpperCase()} görevlerinden birini çalış`, 'go:sinav' + ust]] : [['Goethe B1 sunumu hazırla', 'go:goethepraes'], ['Goethe B1 yazma görevi çöz', 'go:goetheschreib'], ['Goethe B1 Lesen setinden bir bölüm çöz', 'go:goethelesen'], ['Goethe B1 Hören setinden bir bölüm çöz', 'go:goethehoren']],
    telc: [[`telc ${ust ? ust.toUpperCase() : 'A2·B1'} görevlerinden birini çalış`, 'go:telc' + (ust || 'a2b1')]] }[k];
  return L[w % L.length];
}
/* ---------- Haftalık öneri ----------
   Hafta başında öğrenme geçmişinden kurulur ve hafta boyunca aynı kalır; seviye ya da hedef değişince yenilenir. Bitip bitmediği canlı kayıtlardan okunur. */
const KS_HAFTA = 'satzheft.hafta';
/* Saf işlev. d: { lv, hedef, once: geçen haftaki gün sayısı, bek: bekleyen tekrar, zayif: [gk], ders: [gk], kat: [k, n] | null, w } */
function ksOneriKur(d) {
  const o = [{ k: 'gun', h: Math.min(6, Math.max(3, d.once + 1)) }];
  for (const gk of d.zayif.slice(0, 2)) o.push({ k: 'zayif', gk });
  if (d.bek) o.push({ k: 'tekrar' });
  if (d.kat && d.kat[1] >= 3) o.push({ k: 'kat', c: d.kat[0], h: Math.floor(d.kat[1] / 2) });
  for (const gk of d.ders.slice(0, d.zayif.length > 1 ? 1 : 2)) o.push({ k: 'ders', gk });
  for (const h of d.hedef.slice(0, 3)) o.push({ k: 'hedef', c: h, w: d.w });
  return o;
}
function ksOneri() {
  const lv = bgPlan().lvl, hedef = ksHedefler(), w = dayKey(ksPzt().getTime()), key = [w, lv, ...hedef].join(), p = lsJSON(KS_HAFTA, null);
  if (p && p.key === key && Array.isArray(p.o)) return p.o;
  const say = Object.entries(hdSay(hdAcik())).sort((a, b) => b[1] - a[1])[0] || null, y = gkYarim(), zayif = zayifKonular().map(z => z.gk).filter(g => GK_BY[g]);
  const ders = [...new Set([...(y ? [y.id] : []), ...GK.topics.filter(t => t.lv === lv && !gkDone(t)).map(t => t.id)])].filter(g => !zayif.slice(0, 2).includes(g));
  const o = ksOneriKur({ lv, hedef, once: ksHaftaOzet(1).gun, bek: gpSoruN(), zayif, ders, kat: say, w: Math.floor(ksPzt().getTime() / 6048e5) });
  try { localStorage.setItem(KS_HAFTA, JSON.stringify({ key, o })); } catch (e) {}
  return o;
}
function ksOneriSatir(o, H) {
  const t = GK_BY[o.gk], K = HD_KAT.find(x => x[0] === o.c), at = x => { const [a, b] = x.split(/:(.+)/); return a === 'href' ? `data-href="${b}"` : `data-${a}="${b}"`; };
  if (o.k === 'gun') return { ic: '📅', ad: `Bu hafta ${o.h} gün çalış`, alt: `${H.gun} gün çalıştın`, at: 'data-go="study"', ok: H.gun >= o.h };
  if (o.k === 'zayif') { const z = ksKonular()[o.gk]; return { ic: '🎯', ad: t.de, de: 1, alt: `Zayıf konu · ${t.id}${z ? ` · son cevaplarda %${Math.round(100 * z.p)} doğru` : ''}`, at: `data-gk="${t.id}"`, ok: ksDurum(t) !== 'zay' }; }
  if (o.k === 'ders') return { ic: '📘', ad: t.de, de: 1, alt: `${gkCevap(t.id) ? 'Yarım kalan ders' : 'Sıradaki ders'} · ${t.id}`, at: `data-gk="${t.id}"`, ok: gkDone(t) && ksDurum(t) !== 'zay' };
  if (o.k === 'tekrar') { const n = gpSoruN(); return { ic: '🔁', ad: 'Bekleyen tekrarları bitir', alt: n ? n + ' soru bekliyor' : 'Bekleyen soru yok', at: 'data-go="tekrarm"', ok: !n }; }
  if (o.k === 'kat') { const n = hdSay(hdAcik())[o.c] || 0; return { ic: K[1], ad: `${K[2]} yanlışlarını azalt`, alt: `${n} açık yanlış · hedef en çok ${o.h}`, at: 'data-go="hata"', ok: n <= o.h }; }
  const [ad, yer] = ksHedefIs(o.c, bgPlan().lvl, o.w); return { ic: KS_HEDEF.find(x => x[0] === o.c)[1], ad, alt: 'Hedefin: ' + KS_HEDEF.find(x => x[0] === o.c)[2], at: at(yer), oz: 1 };
}
const ksOneriler = () => { const H = ksHaftaOzet(); return ksOneri().filter(o => !o.gk || GK_BY[o.gk]).map(o => ksOneriSatir(o, H)); };
function viewHaftam() {
  const L = ksOneriler(), olc = L.filter(x => !x.oz), a = ksHaftaOzet(), b = ksHaftaOzet(1), y = x => x.c ? '%' + Math.round(100 * x.d / x.c) : '–', H = t => `<div class="exlh">${t}</div>`;
  const sat = (ad, f) => `<tr><th scope="row">${ad}</th><td>${f(a)}</td><td>${f(b)}</td></tr>`;
  return exHead('🗓️', 'var(--accent-bg)', 'Haftalık rapor ve öneri', `Seviye ${bgPlan().lvl} · ${olc.filter(x => x.ok).length} / ${olc.length} öneri tamam`)
    + H('Bu haftanın önerisi') + L.map(x => `<button class="exrow${x.ok ? ' ksok' : ''}" ${x.at}><span class="e" aria-hidden="true">${x.ok ? '✅' : x.ic}</span><span class="l"><span${x.de ? ' lang="de"' : ''}>${esc(x.ad)}</span><br><span class="muted small">${esc(x.alt)}</span></span>${x.ok ? '<small>tamam</small>' : ''}${CHEV}</button>`).join('')
    + `<p class="exnote">Öneri zayıf konularından, açık yanlışlarından, sıradaki derslerinden ve hedeflerinden kurulur; hafta boyunca aynı kalır. Hedef çalışmaları otomatik işaretlenmez.</p>${ksHedefler().length ? '' : exRow('🎯', 'Hedef seçersen ona uygun çalışma da eklenir', 'go:hedef')}`
    + H('Haftalık rapor') + `<section class="sheet"><table class="kstb"><thead><tr><td></td><th scope="col">Bu hafta</th><th scope="col">Geçen hafta</th></tr></thead><tbody>${sat('Çalıştığın gün', x => x.gun)}${sat('Günlük planı tamamladığın gün', x => x.t)}${sat('Gramer cevabı', x => x.c)}${sat('Doğru oranı', y)}${sat('Kelime cevabı', x => x.k)}</tbody></table>
      <p class="muted small">Gün sayısı bütün geçmişinden gelir. Diğer satırlar v153 sürümünden beri sayılıyor. Çalıştığın gün ile tamamladığın plan ayrı sayılır.</p></section>` + H('Zayıf konular') + (zayifKonular().slice(0, 5).map(gpZayif).join('') || '<p class="exnote">Şu an zayıf konu görünmüyor.</p>');
}
/* ---------- Seviye ve eksik konu testi ----------
   Sorular mevcut bankadan, seviye başına 5 farklı konudan gelir. 4–5 doğru: bir üst seviye; 0–2 doğru: bir alt seviye; 3 doğru: durur. En çok 25 soru.
   Cevaplar tekrar takvimine ve hata defterine yazılmaz. */
const TS_N = 5; let ts = null;
/* Bir seviyeden 5 soru: farklı konu, önce farklı kategori; kolay ve orta zorlukta çoktan seçmeli */
function tsSec(lv) {
  const T = shuffle(GK.topics.filter(t => t.lv === lv)), kat = new Set(), sec = [], uy = t => shuffle(soruGk(t.id).filter(id => { const e = SORU_BANKASI[id]; return e && e.tip === 'mc' && e.zor < 3 && e.o.length > 2; }))[0];
  for (const tur of [1, 0]) for (const t of T) { if (sec.length >= TS_N) break; if (sec.some(x => hdGk(x) === t.id) || (tur && kat.has(HD_GK[t.id]))) continue; const q = uy(t); if (q) { sec.push(q); kat.add(HD_GK[t.id]); } }
  return sec;
}
/* Saf işlev. r: { seviye: doğru sayısı } → sıradaki seviye ya da '' (bitti) */
function tsSonra(r, lv) { const i = GK_LV.indexOf(lv), n = r[lv]; if (n >= 4) return GK_LV[i + 1] && !(GK_LV[i + 1] in r) ? GK_LV[i + 1] : ''; if (n <= 2) return i && !(GK_LV[i - 1] in r) ? GK_LV[i - 1] : ''; return ''; }
/* Önerilen çalışma seviyesi: geçilen en üst seviyenin bir üstü; geçilen yoksa sorulan en alt seviye */
function tsSeviye(r) { const g = GK_LV.filter(l => r[l] >= 4).pop(); return g ? GK_LV[Math.min(GK_LV.indexOf(g) + 1, GK_LV.length - 1)] : GK_LV.find(l => l in r) || 'A1'; }
function tsBasla(lv) {
  if (!sbHazir()) { sbYukle().then(() => tsBasla(lv), () => toast('Sorular yüklenemedi. İnternet bağlantını kontrol et.')); return; }
  ts = { lv, r: {}, q: tsSec(lv), i: 0, v: [] }; tsHazir(); tab = 'tespit'; render(); $('#main').scrollTop = 0;
}
function tsHazir() { const q = soruMap()[ts.q[ts.i]]; ts.o = q ? shuffle(q.o.slice()) : []; }
function tsCevap(i) { // i < 0: bilmiyorum
  const id = ts.q[ts.i], q = soruMap()[id]; ts.v.push([id, i >= 0 && ts.o[i] === q.a[0] ? 1 : 0, i >= 0 ? ts.o[i] : '']); ts.i++;
  if (ts.i % TS_N === 0) { ts.r[ts.lv] = ts.v.slice(-TS_N).reduce((a, x) => a + x[1], 0); const s = tsSonra(ts.r, ts.lv);
    if (s) { ts.lv = s; ts.q.push(...tsSec(s)); } else { ts.son = 1; markAct(); S.tespit = { t: Date.now(), lv: tsSeviye(ts.r), r: ts.r, v: ts.v }; save(); render(); $('#main').scrollTop = 0; return; } }
  tsHazir(); render(); $('#main').scrollTop = 0;
}
const TS_NOT = 'Bu kısa test resmî bir CEFR/GER seviye sınavı değildir; yalnız nereden başlayacağını önerir. Dinleme, okuma, yazma ve konuşmayı ölçmez.';
function viewTespit() {
  if (!ts || ts.son) return viewHedef();
  const q = sbIste() ? soruMap()[ts.q[ts.i]] : null; if (!q) return `<section class="sheet">${sbBekle()}</section>`;
  return `<div class="sbar"><button class="iconbtn" data-act="tscik" aria-label="Testi bırak">${ICON.close}</button><span class="cnt">Soru ${ts.i + 1} · en çok ${GK_LV.length * TS_N}</span></div>
    <section class="sheet stack"><div class="lang">Doğru olanı seç</div><div class="prompt" lang="de">${esc(q.q)}</div><div class="qopts">${ts.o.map((o, i) => `<button class="qopt" data-tsopt="${i}" lang="de">${esc(o)}</button>`).join('')}</div>
    <button class="btn wide" data-tsopt="-1">Bilmiyorum</button><p class="muted small" style="margin:0">Tahmin etmek yerine Bilmiyorum'u seçersen öneri daha isabetli olur.</p></section>`;
}
function ksSonucHtml() {
  const s = S.tespit; if (!s) return ''; const y = s.v.filter(x => !x[1]), hz = !y.length || sbIste(), m = soruMap(), ayni = bgPlan().lvl === s.lv;
  return `<section class="sheet stack"><h2 style="margin:0">Önerilen çalışma seviyesi: ${esc(s.lv)}</h2><p class="muted small" style="margin:0">${new Date(s.t).toLocaleDateString('tr-TR')} · ${GK_LV.filter(l => l in s.r).map(l => `${l}: ${+s.r[l]}/${TS_N}`).join(' · ')}</p>
    ${ayni ? `<p style="margin:0">Hedef seviyen zaten ${esc(s.lv)}.</p>` : `<button class="btn primary wide" data-act="tslv" data-v="${esc(s.lv)}">Hedef seviyemi ${esc(s.lv)} yap</button>`}
    ${y.length ? `<h3 style="margin:0">Bakman gereken konular</h3>${!hz ? sbBekle() : y.map(([id, , v]) => { const q = m[id], t = GK_BY[hdGk(id)]; return q && t ? `<div class="hdk"><p class="de" lang="de">${esc(soruDolu(q))}</p><p class="small">${v ? `<b>Senin cevabın:</b> <span lang="de">${esc(v)}</span>. ` : ''}${esc(q.n)}</p><button class="gk-pre" data-gk="${t.id}"><small>${t.id}</small> <span lang="de">${esc(t.de)}</span></button></div>` : ''; }).join('')}` : '<p style="margin:0">Bütün soruları doğru cevapladın.</p>'}
    <p class="muted small" style="margin:0">${TS_NOT}</p></section>`;
}
function viewHedef() {
  const h = ksHedefler(), lv = bgPlan().lvl;
  return exHead('🎯', 'var(--accent-bg)', 'Hedef ve seviye testi', `Hedef seviyen ${lv}`) + ksSonucHtml()
    + `<section class="sheet stack"><h2 style="margin:0">Neden öğreniyorsun?</h2><p class="muted small" style="margin:0">Birden fazla seçebilirsin. Haftalık öneri buna göre kurulur.</p><div class="kshd">${KS_HEDEF.map(([k, ic, ad]) => `<button class="hk-chip${h.includes(k) ? ' on' : ''}" data-act="kshedef" data-v="${k}" aria-pressed="${h.includes(k)}">${h.includes(k) ? '✓' : ic} ${ad}</button>`).join('')}</div>
      <button class="btn wide" data-go="haftam">Bu haftanın önerisini gör</button></section>
    <section class="sheet stack"><h2 style="margin:0">${S.tespit ? 'Testi yeniden çöz' : 'Seviye ve eksik konu testi'}</h2><p style="margin:0">5 ile 25 arası soru. Cevaplarına göre bir üst ya da alt seviyeye geçer.</p><p class="muted small" style="margin:0">Nereden başlayalım?</p>${GK_LV.length ? `<div class="lpills">${GK_LV.map(l => `<button data-act="tsbasla" data-v="${l}">${l === 'A1' ? 'A1 · yeni başlıyorum' : l}</button>`).join('')}</div>` : ''}<p class="muted small" style="margin:0">${S.tespit ? '' : TS_NOT}</p></section>`;
}
/* Ana ekrandaki isteğe bağlı davet: test çözülünce ya da "Şimdi değil" denince kaybolur */
const ksDavet = () => S.tespit || S.settings.tsGec ? '' : `<section class="sheet stack ksdv"><b>Nereden başlayacağından emin değil misin?</b><p class="small" style="margin:0">Kısa bir testle seviye ve eksik konu önerisi alabilirsin. İsteğe bağlıdır.</p><div class="row"><button class="btn primary" data-go="hedef">Teste bak</button><button class="btn" data-act="tsgec">Şimdi değil</button></div></section>`;
/* ---------- Rozetler: hepsi gerçek kayıtlardan; kazanılan rozet geri alınmaz ---------- */
function ksUzunSeri() { const ks = [...new Set([...Object.keys(lsJSON('satzheft.act', {})), ...Object.keys(S.days || {}).filter(k => S.days[k].n)])].map(k => gunNo(new Date(k + 'T12:00:00').getTime())).sort((a, b) => a - b); let en = 0, n = 0, o = -9; for (const g of ks) { n = g === o + 1 ? n + 1 : 1; o = g; if (n > en) en = n; } return en; }
const KS_ROZET = [
  ['seri3', '🔥', '3 gün üst üste', 'Ara vermeden 3 gün çalış', 3, d => d.seri], ['seri7', '🔥', 'Bir hafta', 'Ara vermeden 7 gün çalış', 7, d => d.seri], ['seri30', '🔥', 'Bir ay', 'Ara vermeden 30 gün çalış', 30, d => d.seri],
  ['ders1', '📘', 'İlk ders', 'Bir gramer dersini bitir', 1, d => d.ders], ['ders25', '📘', '25 ders', '25 gramer dersini bitir', 25, d => d.ders],
  ['pek5', '💪', '5 konu pekişti', '5 gramer konusunu pekiştir', 5, d => d.pek], ['pek28', '💪', '28 konu pekişti', '28 gramer konusunu pekiştir', 28, d => d.pek],
  ['dogru100', '✅', '100 doğru', '100 farklı gramer sorusunu doğru çöz', 100, d => d.dogru], ['dogru500', '✅', '500 doğru', '500 farklı gramer sorusunu doğru çöz', 500, d => d.dogru],
  ['duz10', '🔧', '10 yanlış düzeldi', 'Yanlış yaptığın 10 soruyu sonra doğru çöz', 10, d => d.duz], ['kel100', '🖼️', '100 kelime', '100 kelime çalış', 100, d => d.kel], ['hik5', '📖', '5 hikâye', '5 hikâye oku', 5, d => d.hik]];
function ksRozetler() {
  const K = Object.values(ksKonular()), kay = [...Object.values(S.soru || {}), ...Object.values(S.gkt || {})];
  const d = { seri: ksUzunSeri(), ders: GK.topics.filter(t => gkDone(t) && ksDurum(t) !== 'zay').length, // yanlışla biten ders rozet sayılmaz
    pek: ksPek(GK.topics), dogru: K.reduce((a, o) => a + o.ok, 0), duz: kay.filter(x => x.w && x.s).length, kel: sectionStats().kelime.n, hik: STORIES.filter(s => (storyStat(s.id) || {}).read).length };
  const R = S.rozet || {}; let yeni = false;
  const l = KS_ROZET.map(([id, ic, ad, alt, h, f]) => { const n = Math.min(h, f(d)); if (n >= h && !R[id]) { R[id] = 1; yeni = true; } return { ic, ad, alt, n: R[id] ? h : n, h, ok: !!R[id] }; });
  if (yeni) { S.rozet = R; save(); }
  return l;
}
function viewRozet() {
  const l = ksRozetler();
  return exHead('🏅', 'var(--amber-bg)', 'Başarı rozetleri', `${l.filter(x => x.ok).length} / ${l.length} rozet`) + `<div class="ksrz">${l.map(x => `<section class="sheet${x.ok ? ' on' : ''}"><i aria-hidden="true">${x.ok ? x.ic : '🔒'}</i><b>${x.ad}</b><small>${x.alt}</small><span>${x.ok ? 'Kazandın' : `${x.n} / ${x.h}`}</span></section>`).join('')}</div><p class="exnote">Rozetler çalışma kayıtlarından hesaplanır. Dil seviyeni belgelemez.</p>`;
}
/* ---------- Günün sorusu: gün ve seviyeye göre bankadan bir soru; soru paylaşılabilir ---------- */
const KS_GS = 'satzheft.gsoru';
function gsSoru() {
  const d = dayKey(), lv = bgPlan().lvl, p = lsJSON(KS_GS, null); if (p && p.d === d && SORU_TUM.has(p.id)) return p;
  const l = Object.keys(SORU_BANKASI).filter(id => { const e = SORU_BANKASI[id]; return e.lv === lv && e.tip === 'mc' && e.zor < 3; }).sort(), n = { d, id: l[parseInt(hash(d + lv), 36) % l.length] };
  try { localStorage.setItem(KS_GS, JSON.stringify(n)); } catch (e) {} return n;
}
const gsSik = q => q.o.slice().sort((a, b) => hash(q.id + a) < hash(q.id + b) ? -1 : 1);
const gsMetin = q => `Günün Almanca sorusu (${q.k.lvl})\n\n${q.q}\n\n${gsSik(q).map((o, i) => 'abcdef'[i] + ') ' + o).join('\n')}\n\nSatzheft: ${KS_LINK}`;
function viewGunSoru() {
  if (!sbIste()) return exHead('❔', 'var(--accent-bg)', 'Günün sorusu', '') + `<section class="sheet">${sbBekle()}</section>`;
  const p = gsSoru(), q = soruMap()[p.id], t = GK_BY[q.gk], done = p.v != null;
  return exHead('❔', 'var(--accent-bg)', 'Günün sorusu', `${q.k.lvl} · her gün yeni bir soru`) + `<section class="sheet stack"><div class="prompt" lang="de">${esc(q.q)}</div><div class="qopts">${gsSik(q).map(o => `<button class="qopt${done ? o === q.a[0] ? ' good' : o === p.v ? ' bad' : '' : ''}" data-gsopt="${esc(o)}" ${done ? 'disabled' : ''} lang="de">${done && o === q.a[0] ? '✓ ' : done && o === p.v ? '✗ ' : ''}${esc(o)}</button>`).join('')}</div>
    ${done ? `<div class="qfb ${p.v === q.a[0] ? 'good' : 'bad'}"><b>${p.v === q.a[0] ? 'Doğru!' : 'Doğrusu:'}</b> <span lang="de">${esc(soruDolu(q))}</span></div><p style="margin:0"><b>Neden?</b> ${esc(q.n)}</p>${t ? `<button class="gk-pre" data-gk="${t.id}" style="align-self:flex-start"><small>${t.id}</small> <span lang="de">${esc(t.de)}</span></button>` : ''}` : ''}
    <button class="btn wide" data-act="gspay">Soruyu paylaş</button><p class="muted small" style="margin:0">Paylaşılan metinde cevap ve senin bilgilerin yer almaz.</p></section>`;
}
function ksHandle(t, a) {
  if (t.dataset.tsopt !== undefined) { if (ts && !ts.son) tsCevap(+t.dataset.tsopt); return true; }
  if (t.dataset.gsopt !== undefined) { const p = gsSoru(); if (p.v != null) return true; const q = soruMap()[p.id], ok = t.dataset.gsopt === q.a[0]; p.v = t.dataset.gsopt; try { localStorage.setItem(KS_GS, JSON.stringify(p)); } catch (e) {} soruKaydet(p.id, ok, 0, { v: p.v, tip: q.t }); goalAdd('g'); save(); render(); return true; }
  if (a === 'gspay') { const m = gsMetin(soruMap()[gsSoru().id]); if (navigator.share) navigator.share({ text: m }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(m).then(() => toast('Soru kopyalandı'), () => toast('Kopyalanamadı')); else toast('Bu cihazda paylaşma desteklenmiyor'); return true; }
  if (a === 'kshedef') { const h = ksHedefler(), k = t.dataset.v; S.settings.hedef = h.includes(k) ? h.filter(x => x !== k) : [...h, k]; save(); render(); return true; }
  if (a === 'tsbasla') { tsBasla(t.dataset.v); return true; }
  if (a === 'tscik') { ts = null; tab = 'hedef'; render(); $('#main').scrollTop = 0; return true; }
  if (a === 'tsgec') { S.settings.tsGec = 1; save(); render(); return true; }
  if (a === 'tslv') { const p = bgPlan(); p.lvl = t.dataset.v; hedefDegisti(); bgAyar(); S.settings.plan = p; save(); render(); toast('Hedef seviyen ' + p.lvl); return true; }
  return false;
}
