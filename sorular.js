// "Soru bankası" ekranı. Sorular merkezî bankadan gelir (soru-bankasi/kaynak/*.json → node tools/soru_bankasi_build.js):
//   sorudizin.js   hemen yüklenir: konu listesi, kurallar, her konunun soru kimlikleri (SB-00000)
//   sorubankasi.js ilk ihtiyaçta yüklenir: soru metinleri. Kısa dersler, hikâyeler ve Wegweiser mini testleri de buradan okur.
window.SORU_GRUP = SORU_DIZIN.gruplar;
window.SORU_KONU = SORU_DIZIN.konular.map(k => ({ id: k.id, lvl: k.lv, ad: k.ad, tr: k.tr, ders: k.ders, g: k.g, kural: k.kural, gk: k.gk, ids: k.q }));
const SORU_TUM = new Set(); for (const k of SORU_KONU) for (const id of k.ids) SORU_TUM.add(id); for (const g in SORU_DIZIN.gk) for (const id of SORU_DIZIN.gk[g].sb) SORU_TUM.add(id);
/* Banka dosyası (sorubankasi.js): ilk ihtiyaçta yüklenir; service worker önbelleğinde durur, internetsiz de açılır */
let SB_P = null, sbHata = false;
function sbYukle() {
  if (window.SORU_BANKASI) return Promise.resolve();
  if (!SB_P) SB_P = new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'sorubankasi.js?v=' + APP_VER.slice(1);
    s.onload = () => { SORU_MAP = null; res(); }; s.onerror = () => { SB_P = null; s.remove(); rej(new Error('sorubankasi.js')); }; document.head.appendChild(s); });
  return SB_P;
}
const sbHazir = () => !!window.SORU_BANKASI;
/* Ekran çizilirken: banka hazırsa true; değilse yüklemeyi başlatır, bitince yeniden çizer */
function sbIste() { if (sbHazir()) return true; if (!sbHata) sbYukle().then(() => render(), () => { sbHata = true; render(); }); return false; }
const sbBekle = () => sbHata ? `<div class="stack" style="gap:8px"><p style="margin:0">Sorular yüklenemedi. İnternet bağlantını kontrol edip yeniden dene.</p><button class="btn" data-act="sbretry">Yeniden dene</button></div>` : '<p class="muted" style="margin:0">Sorular yükleniyor…</p>';
const sbSoru = id => (window.SORU_BANKASI || {})[id];
/* Eski Soru bankası kimlikleri (g…) kalıcı banka kimliklerine (SB-00000) taşınır; yedekten yüklenen eski veri de taşınır */
function soruTasi(o) {
  const s = o && o.soru; if (!s) return;
  for (const k of Object.keys(s)) { const n = SORU_DIZIN.eski[k]; if (!n) continue; const a = s[k], b = s[n]; s[n] = b ? { k: (a.k || 0) + (b.k || 0), w: (a.w || 0) + (b.w || 0), s: b.s } : a; delete s[k]; }
}
let SORU_MAP = null;
const SB_T = { mc: 'sec', gap: 'yaz', order: 'kur', fix: 'duz', don: 'don' }; // serbest çeviri (tr_de) otomatik teste girmez; duz = hata düzeltme, don = dönüştürme (ikisi de tam cümle yazılır)
function soruMap() {
  if (!SORU_MAP && sbHazir()) {
    SORU_MAP = {}; const KB = Object.fromEntries(SORU_KONU.map(k => [k.id, k]));
    for (const [id, e] of Object.entries(SORU_BANKASI)) { if (!SB_T[e.tip]) continue; const g = typeof GK_BY !== 'undefined' && GK_BY[e.gk];
      SORU_MAP[id] = { id, t: SB_T[e.tip], q: e.q, y: e.y, a: e.a, o: e.o, n: e.acik, gk: e.gk, k: KB[e.alt] || { id: 'gk:' + e.gk, lvl: e.lv, ad: g ? g.de : e.gk, kural: g ? g.sub : '' } }; }
  }
  return SORU_MAP || {};
}
/* S.soru[id] = { k: doğru, w: yanlış, s: son cevap (1/0) } */
const soruSt = id => (S.soru || {})[id];
function soruStat(list) { let n = 0, ok = 0, seen = 0; for (const k of list) for (const id of k.ids) { n++; const s = soruSt(id); if (s) { seen++; if (s.s) ok++; } } return { n, ok, seen }; }
const soruYanlis = () => Object.keys(S.soru || {}).filter(id => SORU_TUM.has(id) && !S.soru[id].s);
/* Müfredat konusundaki banka soruları (Gramer konu sayfasındaki "Bu konuda test") */
const soruGk = gk => (SORU_DIZIN.gk[gk] || { sb: [] }).sb;
const SB_GK = {}; for (const g in SORU_DIZIN.gk) for (const id of SORU_DIZIN.gk[g].sb) SB_GK[id] = g; // soru → müfredat konusu (banka yüklenmeden)

/* ---------- Akıllı tekrar (Aşama 3) ----------
   Ortak kayıt: Soru bankası, kısa ders testleri, hikâye mini alıştırmaları, pilot boşluk soruları ve Wegweiser mini testleri (kuyruk: sbKuyrukIsle) aynı soruyu
   aynı kimlikle S.soru'ya yazar: { k: doğru, w: yanlış, s: son cevap 1/0, t: son gün, b: kutu, d: tekrar günü }.
   Aralıklı tekrar: yanlış cevaplanan soru ertesi gün tekrara gelir; zamanı gelen tekrarda doğru cevaplandıkça
   aralık 3 → 7 → 14 → 30 güne uzar, sonra öğrenildi sayılıp takvimden çıkar. Yeniden yanlış yapılırsa baştan başlar. */
// SR_GUN, gunNo ve srAdim tekrar.js'te (Wegweiser sayfası da aynı kuralı kullanır)
function soruKaydet(id, ok, t, o) { // o: { v: verilen cevap, tip, y } hata defteri için
  if (typeof hdYaz === 'function') { hdYaz(id, ok, o); ksCevap(ok, t || undefined); }
  if (!S.soru) S.soru = {}; return srAdim(S.soru[id] || (S.soru[id] = { k: 0, w: 0, s: 0 }), ok, t ? gunNo(t) : gunNo());
}
/* Wegweiser mini test kuyruğunu ortak kayda işle (cevap gününe göre); işlenen soru sayısını döndürür */
function sbKuyrukIsle() {
  let q; try { q = JSON.parse(localStorage.getItem(SB_KUYRUK) || '[]'); } catch (e) { q = []; }
  if (!Array.isArray(q) || !q.length) return 0;
  let n = 0; for (const [id, ok, t] of q) if (SORU_TUM.has(id)) { soruKaydet(id, !!ok, t); n++; }
  try { localStorage.removeItem(SB_KUYRUK); } catch (e) {}
  return n;
}
/* Tekrar zamanı gelen sorular: önce en çok gecikenler */
const soruTekrar = () => Object.keys(S.soru || {}).filter(id => SORU_TUM.has(id) && S.soru[id].d && S.soru[id].d <= gunNo()).sort((a, b) => S.soru[a].d - S.soru[b].d);
const soruTakvim = () => Object.keys(S.soru || {}).filter(id => SORU_TUM.has(id) && S.soru[id].d).length;
/* Konu durumu: banka cevapları + tam gramer dersi alıştırmaları (S.gkd) birlikte; son cevaba göre */
function konuDurum() {
  const m = {}, at = g => m[g] || (m[g] = { gk: g, n: 0, ok: 0, bw: 0, dw: 0 });
  for (const [id, x] of Object.entries(S.soru || {})) { const g = SB_GK[id]; if (!g) continue; const o = at(g); o.n++; if (x.s) o.ok++; else o.bw++; }
  for (const [g, d] of Object.entries(S.gkd || {})) for (const v of Object.values(d.r || {})) { if (v === 2) continue; const o = at(g); o.n++; if (v === 1) o.ok++; else o.dw++; }
  return Object.values(m).map(o => ({ ...o, p: o.ok / o.n }));
}
/* Zayıf konu: en az 4 cevap ve başarı %70'in altında; en zayıf önce */
const zayifKonular = () => konuDurum().filter(o => o.n >= 4 && o.p < 0.7).sort((a, b) => a.p - b.p || b.n - a.n);
let soruZor = 0; // karışık testte zorluk: 0 hepsi, 1 kolay, 2 orta, 3 zor
let soruLvl = '', soruT = null;
const soruKonular = () => SORU_KONU.filter(k => k.lvl === soruLvl);
/* Alt konusu olmayan sorular (Aşama 4'te eklenenlerin bir kısmı) müfredat konusu üzerinden çıkar */
const SORU_ALTLI = new Set(SORU_KONU.flatMap(k => k.ids));
const soruGkKonu = lv => new Set(SORU_DIZIN.konular.filter(k => k.lv === lv).flatMap(k => [k.gk, ...k.gk2])); // o seviyedeki alt konuların kapsadığı müfredat konuları
const soruGkSerbest = lv => Object.keys(SORU_DIZIN.gk).filter(g => g.startsWith(lv + '-')).map(g => ({ g, ids: soruGk(g).filter(id => !SORU_ALTLI.has(id)) })).filter(x => x.ids.length);
const soruSeviye = lv => [...(lv ? SORU_KONU.filter(k => k.lvl === lv) : SORU_KONU).flatMap(k => k.ids), ...(lv ? soruGkSerbest(lv) : ['A1', 'A2', 'B1', 'B2', 'C1'].flatMap(soruGkSerbest)).flatMap(x => x.ids)];

function viewSoru() {
  if (!soruLvl) soruLvl = bgPlan().lvl; // hedef seviye
  const all = soruStat(SORU_KONU), ks = soruKonular(), st = soruStat([{ ids: soruSeviye(soruLvl) }]), yan = soruYanlis().length, tk = soruTekrar().length;
  return secHead('Soru bankası', `Gramer · ${SORU_KONU.length} konu, ${SORU_TUM.size} soru · ${all.ok} doğru`)
    + pills('data-sorulvl', ['A1', 'A2', 'B1', 'B2', 'C1'].map(x => [x, x]), soruLvl)
    + `<section class="sheet stack" style="gap:10px"><div class="row" style="justify-content:space-between"><b>${soruLvl}</b><span class="muted small">${st.ok} / ${st.n} doğru</span></div><div class="meter" aria-hidden="true"><i style="width:${Math.round(100 * st.ok / (st.n || 1))}%"></i></div>
      <div class="muted small">Karışık testte zorluk (seçili seviyeye göre: C1 kolay, A1 kolaydan zordur)</div>${pills('data-soruzor', ['Hepsi', 'Kolay', 'Orta', 'Zor'].map((z, i) => [i, z]), soruZor)}
      <button class="btn primary wide" data-sorugo="mix">🎲 ${soruLvl} karışık test · 20 soru</button>
      <button class="btn wide" data-sorugo="mixall">🌐 Bütün seviyelerden karışık · 20 soru</button>
      ${tk ? `<button class="btn wide" data-sorugo="tekrar">🔁 Tekrar zamanı gelenler · ${tk} soru</button>` : ''}
      ${yan ? `<button class="btn wide" data-sorugo="wrong">↺ Yanlışlarım · ${yan} soru</button>` : ''}
      <p class="muted small" style="margin:0">Zorluk her müfredat konusunun içinde soru tipine ve cümle uzunluğuna göre dağıtılır: yaklaşık %30 kolay, %45 orta, %25 zor. Her soru, bağlı olduğu müfredat konusunun seviyesinde listelenir.</p></section>`
    + (s => s.length ? `<div class="ssec">Diğer müfredat konuları</div><div class="lrows">${s.map(({ g }) => { const ids = soruGk(g); let ok = 0; for (const id of ids) if ((soruSt(id) || {}).s) ok++; const t = typeof GK_BY !== 'undefined' && GK_BY[g]; return `<button class="lrow" data-sorugo="gk:${g}"><span><b lang="de">${esc(t ? t.de : g)}</b><br><span class="muted small">${g}${t ? ' · ' + esc(t.tr) : ''}</span></span><span class="muted small" style="white-space:nowrap">${ok} / ${ids.length} ${CHEV}</span></button>`; }).join('')}</div>` : '')((c => soruGkSerbest(soruLvl).filter(x => !c.has(x.g)))(soruGkKonu(soruLvl)))
    + SORU_GRUP.map(g => { const l = ks.filter(k => k.g === g); return l.length ? `<div class="ssec">${esc(g)}</div><div class="lrows">${l.map(k => { const s = soruStat([k]); return `<button class="lrow" data-sorugo="${k.id}"><span><b lang="de">${esc(k.ad)}</b><br><span class="muted small">${esc(k.tr)}</span></span><span class="muted small" style="white-space:nowrap">${s.ok === s.n ? '✅' : `${s.ok} / ${s.n}`} ${CHEV}</span></button>`; }).join('')}</div>` : ''; }).join('');
}
function soruBasla(w) {
  if (!sbHazir()) { sbYukle().then(() => soruBasla(w), () => toast('Sorular yüklenemedi. İnternet bağlantını kontrol et.')); return; }
  let ids, ad, kural = '', ders = '';
  if (w === 'mix' || w === 'mixall') {
    // Az görülen ve yanlış yapılan sorular önce
    const p = id => { const s = soruSt(id); return !s ? 1 : s.s ? 2 : 0; };
    const zf = id => !soruZor || (SORU_BANKASI[id] || {}).zor === soruZor, ZA = ['', ' · kolay', ' · orta', ' · zor'][soruZor];
    const l = soruSeviye(w === 'mixall' ? '' : soruLvl).filter(zf); ids = shuffle(l).sort((a, b) => p(a) - p(b)).slice(0, 20); shuffle(ids); ad = (w === 'mixall' ? 'Bütün seviyeler' : soruLvl) + ' karışık test' + ZA;
  } else if (w === 'wrong') { ids = shuffle(soruYanlis()).slice(0, 20); ad = 'Yanlışlarım'; }
  else if (w.startsWith('kat:')) { const c = w.slice(4); ids = hdAcik().filter(x => x.k === c && hdBanka(x.id)).map(x => x.id).slice(0, 20); ad = (HD_KAT.find(x => x[0] === c) || [])[2] + ' yanlışların'; }
  else if (w === 'tekrar') { ids = soruTekrar().slice(0, 20); ad = 'Tekrar zamanı gelenler'; }
  else if (w.startsWith('gk:')) { const g = GK_BY[w.slice(3)]; if (!g) return; ids = shuffle(soruGk(g.id).slice()).slice(0, 20); ad = g.id + ' · ' + g.de; kural = g.sub; }
  else { const k = SORU_KONU.find(x => x.id === w); if (!k) return; ids = shuffle(k.ids.slice()); ad = k.ad; kural = k.kural; ders = k.ders; }
  if (!ids.length) { toast(w === 'tekrar' ? 'Bugün tekrar zamanı gelen soru yok.' : w === 'wrong' || w.startsWith('kat:') ? 'Yanlış sorun kalmadı, tebrikler!' : 'Bu seçimde soru yok.'); if (tab !== 'tekrarm') tab = w.startsWith('kat:') ? 'hata' : 'soru'; render(); return; }
  sess = null; quiz = null;
  soruT = { w, ad, kural, ders, ids, i: 0, ok: 0, wrong: [], ben: [], benOk: 0, itz: 0 };
  soruHazir(); tab = 'sorut'; render(); $('#main').scrollTop = 0;
}
function soruHazir() {
  const T = soruT, q = soruMap()[T.ids[T.i]]; T.done = false; T.not = ''; T.it = false; T.sel = null; T.built = []; T.txt = ''; T.opts = [];
  if (!q) return;
  if (q.t === 'sec') T.opts = shuffle(q.o.slice());
  if (q.t === 'duz') T.txt = q.q; // hatalı cümle kutuya gelir, öğrenci üzerinde düzeltir
  if (q.t === 'kur') { const w = qWords(q.a[0]); let n = 0; do { T.opts = shuffle(w.slice()); } while (T.opts.join(' ') === q.a[0] && ++n < 8); T.built = [T.opts.indexOf(w[0])]; } // ilk kelime verilir: tek doğru dizilim kalsın
}
const soruNorm = x => x.normalize('NFC').replace(/[.,!?;:„“"…]/g, ' ').replace(/\s+/g, ' ').trim();
const soruDuz = x => x.toLocaleLowerCase('de').replace(/ae|ä/g, 'a').replace(/oe|ö/g, 'o').replace(/ue|ü/g, 'u').replace(/ß/g, 'ss');
/* Yazılan cevap. Gramer ile yazım ayrı değerlendirilir:
   - İsimler büyük harfle yazılır (viele Äpfel): küçük yazılırsa yanlış sayılır ve "yazım" notu verilir.
   - Sie/sie gibi anlamı değiştiren büyük-küçük harf farkı yanlış sayılır.
   - Almanca klavyesi olmayanlar için ae/oe/ue/ss kabul edilir ama doğru yazım gösterilir; eski yazım (wieviel) de kabul edilip düzeltilir. */
const SORU_ESKI_YAZIM = { wieviel: 'wie viel' };
function soruYazKontrol(q, v) {
  const n = soruNorm(v), ac = x => x.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue').replace(/ß/g, 'ss');
  const bas = /^\s*___/.test(q.q), sert = (/^(Sie|sie|Ihr|ihr|Ihnen|ihnen)$/.test(q.a[0]) || /büyük harf/.test(q.n)) && !bas;
  const eski = SORU_ESKI_YAZIM[n.toLowerCase()], y0 = eski || n;
  for (const a of q.a) {
    if (soruNorm(a) === y0) return { ok: true, not: eski ? `Eski yazım: güncel biçim „${eski}“.` : '' };
    const x = ac(soruNorm(a)), y = ac(y0);
    if (x === y) return { ok: true, not: `ae/oe/ue/ss kabul edildi; doğru yazım: „${a}“.` };
    if (x.toLowerCase() !== y.toLowerCase()) continue;
    if (sert) return { ok: false, not: 'Büyük/küçük harf burada anlamı değiştirir (Sie = siz, sie = o/onlar).' };
    // İsim büyük harf kuralı: cevaptaki büyük harfli sözcük (cümle başı değilse) küçük yazılmışsa
    const aw = soruNorm(a).split(' '), yw = y0.split(' ');
    const isim = aw.some((w, i) => /^[A-ZÄÖÜ]/.test(w) && !(bas && i === 0) && yw[i] && /^[a-zäöü]/.test(yw[i]));
    if (isim) return { ok: false, not: 'Gramer doğru, ama yazım yanlış: Almancada isimler büyük harfle başlar.' };
    return { ok: true, not: '' };
  }
  return { ok: false, not: '' };
}
/* Tam cümle (hata düzeltme, dönüştürme): cümle başı büyük harf ve sondaki noktalama gramer sayılmaz; gerisi soruYazKontrol ile */
function soruCumleKontrol(q, v) {
  const t = v.trim().replace(/^./, c => c.toLocaleUpperCase('de'));
  if (q.t === 'duz' && soruNorm(t) === soruNorm(q.q)) return { ok: false, not: 'Cümleyi değiştirmedin: hata hâlâ duruyor.' };
  return soruYazKontrol(q, t);
}
function soruDolu(q) {
  if (q.t === 'kur' || !q.q.includes('___')) return q.a[0];
  const par = q.a[0].split(' … '); let i = 0;
  if ((q.q.match(/___/g) || []).length !== par.length) return q.q.replace('___', q.a[0]).replace(/ ([.,!?])/g, '$1');
  return q.q.replace(/___/g, () => par[i++]).replace(/ ([.,!?])/g, '$1');
}
/* Seslendirme için: dolu cümle, parantez içi Türkçe ipuçları olmadan */
const soruSes = q => /→|=/.test(q.q) ? q.a[0] : soruDolu(q).replace(/\s*\([^)]*\)/g, '').replace(/\s*–\s*/g, ' ').replace(/ ([.,!?])/g, '$1').trim();
/* Yanlıştan sonra aynı yapıdan farklı bir cümle sorulur: sıradaki sorularda aynı alt konu varsa öne alınır, yoksa bankadan eklenir (T.ben: eklenenler, puana girmez; en çok 5) */
function soruBenzer(T, q) {
  const m = soruMap(), puan = id => { const x = m[id]; return !x || id === q.id || x.gk !== q.gk ? 0 : 1 + (x.k.id === q.k.id ? 2 : 0) + (x.t === q.t ? 1 : 0); };
  const j = T.ids.findIndex((id, i) => i > T.i && puan(id) > 2);
  if (j > 0) { T.ids.splice(T.i + 1, 0, ...T.ids.splice(j, 1)); return true; }
  if (T.ben.length >= 5 || T.ben.includes(q.id)) return false;
  const y = shuffle(soruGk(q.gk).filter(id => !T.ids.includes(id) && puan(id))).sort((a, b) => puan(b) - puan(a))[0]; if (!y) return false;
  T.ids.splice(T.i + 1, 0, y); T.ben.push(y); return true;
}
/* "Cevabım da doğru olabilir": yazılan cevap listede yok ama hata da gösterilemiyor. Kayıt geri alınır, cevap hata defterinde ayrı listelenir. */
const soruItirazOlur = (T, q) => T.done && !T.dogru && !T.it && !T.not && (q.t === 'don' || q.t === 'yaz' || q.t === 'kur' || q.t === 'duz');
function soruItiraz() {
  const T = soruT, q = T && soruMap()[T.ids[T.i]]; if (!q || !soruItirazOlur(T, q)) return;
  if (T.geri) S.soru[q.id] = T.geri; else delete S.soru[q.id];
  S.hata[q.id].u = 1; T.it = true; T.wrong = T.wrong.filter(x => x !== q.id);
  if (T.ben.includes(q.id)) T.ben = T.ben.filter(x => x !== q.id); T.itz++;
  if (T.ekli) { const e = T.ids[T.i + 1]; if (T.ben.includes(e)) { T.ids.splice(T.i + 1, 1); T.ben = T.ben.filter(x => x !== e); } }
  save(); render();
}
function soruCevap(v) {
  const T = soruT; if (!T || T.done) return;
  const q = soruMap()[T.ids[T.i]]; let ok;
  if (q.t === 'sec') { T.sel = v; ok = T.opts[v] === q.a[0]; }
  else if (q.t === 'yaz') { if (!v.trim()) return; T.txt = v; const r = soruYazKontrol(q, v); ok = r.ok; T.not = r.not; }
  else if (q.t === 'duz' || q.t === 'don') { if (!v.trim()) return; T.txt = v; const r = soruCumleKontrol(q, v); ok = r.ok; T.not = r.not; }
  else { if (T.built.length < T.opts.length) return; const u = soruNorm(T.built.map(i => T.opts[i]).join(' ')).toLowerCase(); ok = q.a.some(a => soruNorm(a).toLowerCase() === u); }
  T.done = true; T.dogru = ok; const ben = T.ben.includes(q.id); if (ok) { if (ben) T.benOk++; else T.ok++; } else T.wrong.push(q.id);
  T.geri = soruSt(q.id) ? { ...soruSt(q.id) } : null; T.ekli = !ok && soruBenzer(T, q);
  const verilen = q.t === 'sec' ? T.opts[v] : q.t === 'kur' ? T.built.map(i => T.opts[i]).join(' ') : T.txt.trim();
  soruKaydet(q.id, ok, 0, { v: verilen, tip: q.t, y: !ok && ((T.not && !/değiştirmedin/.test(T.not)) || (q.t !== 'sec' && q.t !== 'kur' && q.a.some(a => soruDuz(a) === soruDuz(soruNorm(T.txt))))) });
  goalAdd(T.w === 'tekrar' || T.w === 'wrong' || T.w.startsWith('kat:') || T.w === 'gk:' + gpPlan().z ? 'h' : 'g'); save(); render(); // günlük plan sayacı
  const b = $('#soruNext'); if (b) { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); }
}
function soruIleri() { const T = soruT; if (!T || !T.done) return; T.i++; if (T.i < T.ids.length) soruHazir(); render(); $('#main').scrollTop = 0; const i = $('#soruIn'); if (i) i.focus({ preventScroll: true }); }
function viewSoruT() {
  const T = soruT; if (!T) { tab = 'soru'; return viewSoru(); }
  const n = T.ids.length, puan = n - T.ben.length - T.itz, m = soruMap(), gk = T.w.startsWith('gk:') ? T.w.slice(3) : '';
  const geri = gk ? `data-gk="${gk}"` : T.w.startsWith('kat:') || T.w === 'wrong' ? 'data-go="hata"' : 'data-tab="soru"'; // müfredat konusundan açılan test oraya döner
  const top = `<div class="sbar"><button class="iconbtn" ${geri} aria-label="Testi bitir">${ICON.close}</button><div class="meter" aria-hidden="true"><i style="width:${Math.round(100 * Math.min(T.i, n) / n)}%"></i></div><span class="cnt">${Math.min(T.i + 1, n)} / ${n}</span></div>`;
  const dersBtn = T.ders ? `<button class="btn wide" data-soruders="${T.ders}">Konu anlatımını aç</button>` : '';
  if (T.i >= n) {
    const ki = SORU_KONU.findIndex(k => k.id === T.w), nx = ki < 0 ? null : SORU_KONU[ki + 1];
    return top + `<section class="sheet stack"><h3>${esc(T.ad)} · bitti</h3>
      <div class="today"><div class="${T.ok === puan ? 'n-rev' : ''}"><strong>${T.ok} / ${puan}</strong><span>doğru</span></div><div class="n-rev"><strong>%${Math.round(100 * T.ok / (puan || 1))}</strong><span>başarı</span></div><div class="${T.wrong.length ? 'n-learn' : ''}"><strong>${T.wrong.length}</strong><span>yanlış</span></div></div>
      ${T.ben.length ? `<p class="small" style="margin:0">Yanlıştan sonra sorulan benzer sorular: <b>${T.benOk} / ${T.ben.length}</b> doğru. Puana katılmadı.</p>` : ''}${T.itz ? `<p class="small" style="margin:0">${T.itz} cevabın "doğru olabilir" diye ayrıldı; yanlış sayılmadı.</p>` : ''}
      ${T.wrong.length ? `<p class="muted small" style="margin:0">🔁 Yanlış yaptığın ${T.wrong.length} soru tekrar takvimine girdi: yarın yeniden sorulacak, doğru cevapladıkça aralık uzayacak (3, 7, 14, 30 gün).</p>` : ''}
      ${T.wrong.length ? `<div class="qwrong"><div class="lang">Tekrar bak</div>${T.wrong.map(id => `<div class="qwr"><b lang="de">${esc(soruDolu(m[id]))}</b><span>${esc(m[id].n)}</span></div>`).join('')}</div>` : '<p class="muted" style="margin:0">Hepsi doğru, tebrikler!</p>'}
      ${T.wrong.length ? '<button class="btn primary wide" data-sorugo="wrong">Yanlışlarımı çöz</button><button class="btn wide" data-go="hata">Hata defterini aç</button>' : nx ? `<button class="btn primary wide" data-sorugo="${nx.id}">Sıradaki: ${esc(nx.ad)}</button>` : ''}
      <button class="btn wide" data-sorugo="${T.w}">Yeniden çöz</button>${dersBtn}<button class="btn wide" ${geri}>${gk ? 'Konuya dön' : geri.includes('hata') ? 'Hata defterine dön' : 'Konulara dön'}</button></section>`;
  }
  const q = m[T.ids[T.i]], tek = T.w === q.k.id;
  let body;
  if (q.t === 'sec') {
    body = `<div class="lang">Doğru olanı seç</div><div class="prompt" lang="de">${esc(q.q)}</div><div class="qopts">${T.opts.map((o, i) => `<button class="qopt${T.done ? (o === q.a[0] ? ' good' : i === T.sel ? ' bad' : '') : ''}" data-soruopt="${i}" ${T.done ? 'disabled' : ''} lang="de">${esc(o)}</button>`).join('')}</div>`;
  } else if (q.t === 'yaz') {
    body = `<div class="lang">Boşluğu doldur</div><div class="prompt" lang="de">${esc(q.q)}</div>
      <form id="soruForm" class="stack" style="gap:10px"><input id="soruIn" type="text" lang="de" aria-label="Cevabın" placeholder="Cevabın" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(T.txt)}" ${T.done ? 'disabled' : ''} class="soruin${T.done ? (T.dogru ? ' good' : ' bad') : ''}">
      ${T.done ? '' : `<button class="btn primary wide">Kontrol et</button>`}</form>`;
  } else if (q.t === 'duz' || q.t === 'don') {
    body = `${q.t === 'duz' ? '<div class="lang">Hatayı bul ve cümleyi düzelt</div>' : `<p style="margin:0"><b>${esc(q.y)}</b></p>`}<div class="prompt${q.t === 'duz' ? ' qhata' : ''}" lang="de">${esc(q.q)}</div>
      <form id="soruForm" class="stack" style="gap:10px"><textarea id="soruIn" rows="2" lang="de" aria-label="${q.t === 'duz' ? 'Düzeltilmiş cümle' : 'Dönüştürülmüş cümle'}" placeholder="${q.t === 'duz' ? 'Doğru Almanca cümle' : 'Yeni Almanca cümle'}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${T.done ? 'disabled' : ''} class="soruin${T.done ? (T.dogru ? ' good' : ' bad') : ''}">${esc(T.txt)}</textarea>
      <p class="muted small" style="margin:0">${q.t === 'duz' ? 'Hatalı Almanca cümle kutuda; düzeltip gönder.' : T.done ? 'Cevap Almanca yazılır.' : 'Türkçeye çevirme. İstenen değişikliği yap, cümlenin tamamını Almanca yaz.'} Büyük/küçük harf ve ä ö ü ß dikkate alınır.</p>${q.t === 'don' && !T.done ? `
      <p class="muted small" style="margin:0">Örnek: Özneyi "wir" yap. <span lang="de">Ich lerne.</span> → <span lang="de">Wir lernen.</span></p>` : ''}
      ${T.done ? '' : `<button class="btn primary wide">Kontrol et</button>`}</form>`;
  } else {
    const used = new Set(T.built);
    body = `<div class="lang">Cümleyi kur · ilk sözcük verildi</div><div class="prompt">${esc(q.q)}</div>
      <div class="qline${T.done ? (T.dogru ? ' good' : ' bad') : ''}" aria-label="Senin cümlen">${T.built.map((k, j) => `<button class="qchip in" data-sorurm="${j}" ${T.done || !j ? 'disabled' : ''} lang="de">${esc(T.opts[k])}</button>`).join('')}</div>
      <div class="qbank">${T.opts.map((w, k) => `<button class="qchip" data-soruadd="${k}" ${used.has(k) || T.done ? 'disabled' : ''} lang="de">${esc(w)}</button>`).join('')}</div>
      ${T.done ? '' : `<button class="btn primary wide" data-sorukur="1" ${T.built.length < T.opts.length ? 'disabled' : ''}>Kontrol et</button>`}`;
  }
  const umlaut = T.done && !T.dogru && !T.not && (q.t === 'yaz' || q.t === 'duz' || q.t === 'don') && q.a.some(a => soruDuz(a) === soruDuz(soruNorm(T.txt)));
  const fb = T.done ? `<div class="qfb ${T.dogru ? 'good' : T.it ? '' : 'bad'}"><b>${T.dogru ? 'Doğru!' : T.it ? 'Kayıtlı cevap:' : 'Doğrusu:'}</b> <span lang="de">${esc(T.dogru && q.t === 'sec' ? '' : soruDolu(q))}</span></div>
      <p style="margin:0"><b>Neden?</b> ${esc(q.n)}${umlaut ? ' <b>Harfler doğru; büyük/küçük harfe ve ä, ö, ü, ß işaretlerine dikkat.</b>' : ''}${T.not ? ` <b>${esc(T.not)}</b>` : ''}</p>
      ${T.dogru ? '' : T.it ? '<p class="small" style="margin:0">Cevabın yanlış sayılmadı. Hata defterinde "Emin olmadığın cevaplar" altında duruyor.</p>' : `<div class="row" style="gap:8px">${GK_BY[q.gk] ? `<button class="gk-pre" data-act="hdkonu" data-v="${q.gk}"><small>${q.gk}</small> <span lang="de">${esc(GK_BY[q.gk].de)}</span></button>` : ''}${soruItirazOlur(T, q) ? '<button class="linkbtn" data-act="soruitz">Cevabım da doğru olabilir</button>' : ''}</div>${T.ekli ? '<p class="muted small" style="margin:0">Sırada aynı yapıdan farklı bir cümle var.</p>' : ''}`}
      <div class="row" style="gap:8px">${canSpeak() ? `<button class="btn" data-say="${esc(soruSes(q))}">${ICON.play} Dinle</button>` : ''}<button class="btn primary" id="soruNext" data-sorunext="1" style="flex:1">${T.i + 1 < n ? 'Sonraki' : 'Sonuç'}</button></div>${typeof hataBtn === 'function' ? hataBtn('soru', q.id, q.k.id + ' · ' + q.q + ' → ' + q.a[0]) : ''}` : '';
  return top + `<section class="sheet stack"><span class="chip" style="align-self:flex-start" lang="de">${esc(q.k.lvl)} · ${esc(q.k.ad)}</span>${T.ben.includes(q.id) ? '<span class="muted small">Aynı yapı, farklı cümle</span>' : ''}${body}${fb}</section>
    <details class="how"${tek && !T.i && !T.done ? ' open' : ''}><summary>Kural</summary><p style="margin:8px 0 0">${esc(q.k.kural)}</p></details>`;
}
/* index.html'deki tıklama yöneticisi çağırır; işlediyse true döner */
function soruClick(t) {
  const d = t.dataset, T = soruT;
  if (d.sorulvl) { soruLvl = d.sorulvl; render(); return true; }
  if (d.soruzor !== undefined) { soruZor = +d.soruzor; render(); return true; }
  if (d.sorugo) { soruBasla(d.sorugo); return true; }
  if (d.soruopt !== undefined) { soruCevap(+d.soruopt); return true; }
  if (d.soruadd !== undefined) { if (T && !T.done && !T.built.includes(+d.soruadd)) { T.built.push(+d.soruadd); render(); } return true; }
  if (d.sorurm !== undefined) { if (T && !T.done) { if (+d.sorurm) T.built.splice(+d.sorurm, 1); render(); } return true; }
  if (d.soruders) { lesson = { id: d.soruders, ans: {}, checked: false }; learnSub = 'grammar'; reader = null; tab = 'read'; render(); $('#main').scrollTop = 0; return true; }
  if (d.act === 'soruitz') { soruItiraz(); return true; }
  if (d.sorukur) { soruCevap(); return true; }
  if (d.sorunext) { soruIleri(); return true; }
  return false;
}
document.addEventListener('submit', e => { if (e.target.id !== 'soruForm') return; e.preventDefault(); const i = $('#soruIn'); if (i) soruCevap(i.value); });
// Tam cümle kutusu (textarea): Enter gönderir, Shift+Enter yeni satır
document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && e.target.id === 'soruIn' && e.target.tagName === 'TEXTAREA') { e.preventDefault(); soruCevap(e.target.value); } });
