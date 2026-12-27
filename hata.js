/* Hata defteri (v153). Açık yanlışlar mevcut kayıtlardan okunur (S.soru ve S.gkd: son cevabı yanlış olanlar); burada yalnız verilen cevap saklanır:
   S.hata[soruId] = { v: verilen cevap, t: zaman, n: kaç kez, k: kategori, u?: 1 "cevabım da doğru olabilir", ok?: düzeltildiği zaman }. En çok 300 kayıt.
   Kategori tek yerde belirlenir: yazım hatası → Yazım; sıralama soruları → Cümle sırası; diğerleri konunun kategorisi (HD_KONU, 144 konunun hepsi). */
const HD_MAX = 300, HD_SAYFA = 20;
const HD_KAT = [['hal', '⚖️', 'Dativ ve Akkusativ', 'Hâller: Nominativ, Akkusativ, Dativ, Genitiv'], ['artikel', '🏷️', 'Artikel', 'der, die, das; çoğul, iyelik ve sıfat ekleri'], ['fiil', '🏃', 'Fiil çekimi', 'Kişi, zaman, kip ve edilgen'],
  ['sira', '↔️', 'Cümle sırası', 'Fiilin ve diğer öğelerin yeri'], ['baglac', '🔗', 'Bağlaçlar', 'Yan cümleler ve ilgi cümleleri'], ['edat', '📍', 'Edatlar', 'Yer, zaman ve fiile bağlı edatlar'], ['kelime', '💬', 'Kelime seçimi', 'Anlam, zamir ve kalıp seçimi'], ['yazim', '✏️', 'Yazım', 'Büyük harf, ä ö ü ß, noktalama']];
const HD_KONU = {
  hal: 'A1-11 A1-12 A1-13 A1-23 A2-06 A2-07 A2-08 A2-11 B1-04 B1-07 B1-29',
  artikel: 'A1-08 A1-09 A1-10 A1-14 A1-15 A2-15 A2-16 A2-19 A2-20 B1-06 B1-33 B2-14 B2-15 B2-16 C1-02 C1-03 C1-04',
  fiil: 'A1-02 A1-03 A1-04 A1-19 A1-20 A1-22 A1-28 A2-01 A2-02 A2-03 A2-04 A2-05 A2-13 A2-25 A2-28 B1-01 B1-02 B1-03 B1-12 B1-16 B1-17 B1-18 B1-19 B1-20 B2-01 B2-02 B2-03 B2-04 B2-06 B2-07 B2-08 B2-09 B2-10 B2-11 B2-26 C1-05 C1-06 C1-07 C1-08 C1-09 C1-10',
  sira: 'A1-05 A1-07 A1-16 A1-21 A2-27 B1-30 B1-31 B2-27 C1-12 C1-17 C1-19 C1-20 C1-21 C1-22',
  baglac: 'A1-26 A2-21 A2-22 A2-23 A2-24 A2-26 B1-08 B1-09 B1-10 B1-11 B1-13 B1-14 B1-15 B1-21 B1-22 B1-23 B1-24 B1-25 B1-26 B2-05 B2-17 B2-18 B2-19 B2-20 B2-21 B2-22 B2-23 B2-25 B2-28 C1-14 C1-15 C1-16',
  edat: 'A1-24 A1-25 A2-09 A2-10 A2-12 A2-14 B1-05 B1-27 B1-28',
  kelime: 'A1-01 A1-06 A1-17 A1-18 A1-27 A2-17 A2-18 B1-32 B2-12 B2-13 B2-24 B2-29 C1-01 C1-11 C1-13 C1-18 C1-23 C1-24 C1-25',
  yazim: 'B1-34' };
const HD_GK = {}; for (const [k, l] of Object.entries(HD_KONU)) for (const id of l.split(' ')) HD_GK[id] = k;
const HD_SIRA = new Set(['kur', 'word_order', 'verb_position']);
const hdKatBul = (gk, tip, yazim) => yazim ? 'yazim' : HD_SIRA.has(tip) ? 'sira' : HD_GK[gk] || 'kelime';
const hdBanka = id => id.startsWith('SB-');
const hdGk = id => hdBanka(id) ? SB_GK[id] || '' : id.slice(0, 5);
/* Cevap kaydı. o: { v: verilen cevap, tip: soru tipi, y: yalnız yazım hatası } */
function hdYaz(id, ok, o = {}) {
  const H = S.hata = S.hata || {}, e = H[id];
  if (ok) { if (e) { e.ok = Date.now(); delete e.u; } return; }
  delete H[id]; // yeniden eklenince en yeni sırada durur
  H[id] = { v: String(o.v || '').slice(0, 200), t: Date.now(), n: ((e && e.n) || 0) + 1, k: hdKatBul(hdGk(id), o.tip, o.y) };
  const ks = Object.keys(H); if (ks.length > HD_MAX) { const at = [...ks.filter(k => H[k].ok), ...ks.filter(k => !H[k].ok)]; for (const k of at.slice(0, ks.length - HD_MAX)) delete H[k]; } // önce düzeltilenler silinir
}
const hdItiraz = () => Object.keys(S.hata || {}).filter(id => S.hata[id].u);
/* Açık yanlışlar: { id, gk, k, t }; en yeni önce */
function hdAcik() {
  const H = S.hata || {}, l = soruYanlis();
  for (const d of Object.values(S.gkd || {})) for (const [q, v] of Object.entries(d.r || {})) if (v === 0) l.push(q);
  return l.filter(id => !(H[id] && H[id].u)).map(id => { const e = H[id], gk = hdGk(id); return { id, gk, k: e && !e.ok ? e.k : hdKatBul(gk, /-V\d+$/.test(id) ? 'verb_position' : ''), t: e ? e.t : 0 }; }).sort((a, b) => b.t - a.t);
}
const hdSay = l => { const m = {}; for (const x of l) m[x.k] = (m[x.k] || 0) + 1; return m; };
/* Sorunun metni, doğrusu ve nedeni. null: dosyası henüz yüklenmedi; false: soru artık yok */
function hdBilgi(id) {
  if (hdBanka(id)) { if (!sbHazir()) return null; const q = soruMap()[id]; return q ? { q: q.y && q.t === 'don' ? q.y + ' ' + q.q : q.q, a: soruDolu(q), n: q.n, d: q.t === 'sec' || q.t === 'yaz' ? q.a[0] : '' } : false; }
  const L = gkLes(hdGk(id)); if (!L) return null; const q = gkSoru(L, id); if (!q) return false;
  return { p: q.promptTr, q: q.sourceDe || q.stemDe || q.sourceTr || '', a: q.type === 'multiple_choice' ? q.options.filter(o => q.correctOptionIds.includes(o.id)).map(o => o.text).join(' / ') : q.type === 'rewrite' ? q.sampleAnswers[0] : gkFull(q, q.acceptedAnswers[0]), n: q.explanationTr };
}
/* Listedeki kayıtlar için gereken dosyaları iste */
function hdIste(l) { if (l.some(hdBanka)) sbIste(); for (const lv of new Set(l.filter(id => !hdBanka(id)).map(id => id.slice(0, 2)))) gkNeedL(lv); }
function hdKart(id, itiraz) {
  const e = (S.hata || {})[id], b = hdBilgi(id), t = GK_BY[hdGk(id)], yok = !b && (hdBanka(id) ? sbHata : gkLoadErr[id.slice(0, 2)]);
  if (b === false) return '';
  const v = e && !e.ok ? e.v : '';
  return `<article class="sheet hdk">${b ? `${b.p ? `<p class="muted small">${esc(b.p)}</p>` : ''}${b.q ? `<p class="de" lang="de">${esc(b.q)}</p>` : ''}
    ${v ? `<p class="${itiraz ? '' : 'hdy'}"><b>${itiraz ? 'Senin cevabın:' : '✗ Senin cevabın:'}</b> <span lang="de">${esc(v)}</span></p>` : ''}<p class="hdd"><b>${itiraz ? 'Kayıtlı cevap:' : '✓ Doğrusu:'}</b> <span lang="de">${esc(b.a)}</span></p>
    <p class="small"><b>Neden?</b> ${esc(b.n)}</p>` : yok ? '<p class="muted">Soru yüklenemedi. İnternet bağlantını kontrol et.</p>' : '<p class="muted">Yükleniyor…</p>'}
    <div class="row">${t ? `<button class="gk-pre" data-gk="${t.id}"><small>${t.id}</small> <span lang="de">${esc(t.de)}</span></button>` : ''}${e && e.n > 1 ? `<span class="muted small">${e.n} kez yanlış</span>` : ''}</div>
    ${itiraz && b ? `<div class="row"><button class="btn" data-act="hdsil" data-v="${id}">Listeden çıkar</button>${hataBtn('cevap', id, `${b.q} | verilen cevap: ${v} | kayıtlı cevap: ${b.a}`)}</div>` : ''}</article>`;
}
let hdK = '', hdN = HD_SAYFA; // açık kategori ve gösterilen kayıt sayısı
function viewHata() {
  const l = hdAcik(), say = hdSay(l), it = hdItiraz(), H = t => `<div class="exlh">${t}</div>`, zk = zayifKonular().slice(0, 5), zc = weakCards().length, duz = Object.values(S.hata || {}).filter(e => e.ok).length, bank = l.filter(x => hdBanka(x.id)).length;
  return exHead('📕', 'var(--red-bg)', 'Hata defterim', l.length ? `${l.length} açık yanlış${duz ? ` · ${duz} düzeltilmiş` : ''}` : 'Açık yanlışın yok')
    + `<p class="exnote">Son cevabı yanlış olan sorular burada durur. Doğru çözünce listeden çıkar.</p>`
    + (bank ? `<button class="btn primary wide" data-sorugo="wrong">Soru bankası yanlışlarını çöz (${Math.min(20, bank)})</button>` : '')
    + H('Gramer kategorileri') + HD_KAT.map(([k, ic, ad, alt]) => `<button class="exrow" ${say[k] ? `data-act="hdkat" data-v="${k}"` : 'disabled'}><span class="e" aria-hidden="true">${ic}</span><span class="l">${ad}<br><span class="muted small">${alt}</span></span><small>${say[k] ? say[k] + ' yanlış' : 'yok'}</small>${say[k] ? CHEV : ''}</button>`).join('')
    + (it.length ? H('Emin olmadığın cevaplar') + `<button class="exrow" data-act="hdkat" data-v="itiraz"><span class="e" aria-hidden="true">🤔</span><span class="l">Cevabım da doğru olabilir<br><span class="muted small">Yanlış sayılmadı</span></span><small>${it.length} cevap</small>${CHEV}</button>` : '')
    + H('Zayıf konular') + (zk.map(gpZayif).join('') || '<p class="exnote">Zayıf konu görünmüyor. Bir konu, en az 4 cevap verip %70\'in altında kalınca burada listelenir.</p>')
    + H('Cümleler') + exRow('💬', 'Zayıf cümleler', zc ? 'act:weak' : '', zc ? zc + ' cümle' : 'zayıf cümle yok');
}
function viewHataK() {
  const itz = hdK === 'itiraz', kat = HD_KAT.find(x => x[0] === hdK); if (!itz && !kat) { tab = 'hata'; return viewHata(); }
  const l = itz ? hdItiraz().reverse() : hdAcik().filter(x => x.k === hdK).map(x => x.id), g = l.slice(0, hdN); hdIste(g);
  const bank = l.filter(hdBanka).length, ders = {}; if (!itz) for (const id of l) if (!hdBanka(id)) ders[hdGk(id)] = (ders[hdGk(id)] || 0) + 1;
  return exHead(itz ? '🤔' : kat[1], 'var(--red-bg)', itz ? 'Emin olmadığın cevaplar' : kat[2], l.length ? `${l.length} ${itz ? 'cevap' : 'açık yanlış'}` : 'Burada kayıt kalmadı')
    + (itz ? '<p class="exnote">Uygulama yalnız kayıtlı cevapları tanır; başka doğru cevaplar da olabilir. Bu cevaplar yanlış sayılmadı. Bildirirsen soruya eklenebilir.</p>'
      : `${bank ? `<button class="btn primary wide" data-sorugo="kat:${hdK}">Bu kategoriyi çöz (${Math.min(20, bank)} soru)</button>` : ''}${Object.entries(ders).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([gk, n]) => `<button class="exrow" data-act="hdders" data-v="${gk}"><span class="e" aria-hidden="true">📘</span><span class="l" lang="de">${esc(GK_BY[gk] ? GK_BY[gk].de : gk)}</span><small>${n} alıştırmayı çöz</small>${CHEV}</button>`).join('')}`)
    + g.map(id => hdKart(id, itz)).join('') + (l.length > g.length ? `<button class="btn wide" data-act="hddaha">Daha fazla göster (${l.length - g.length})</button>` : '')
    + (g.some(id => hdBanka(id) ? sbHata : gkLoadErr[id.slice(0, 2)]) ? '<button class="btn wide" data-act="hdretry">Yeniden dene</button>' : '');
}
function hdHandle(t, a) {
  if (a === 'hdkat') { hdK = t.dataset.v; hdN = HD_SAYFA; tab = 'hatak'; render(); $('#main').scrollTop = 0; return true; }
  if (a === 'hddaha') { hdN += HD_SAYFA; render(); return true; }
  if (a === 'hdsil') { delete S.hata[t.dataset.v]; save(); render(); return true; }
  if (a === 'hdretry') { sbHata = false; for (const k in gkLoadErr) delete gkLoadErr[k]; render(); return true; }
  if (a === 'hdders') { const id = t.dataset.v; if (!gkLes(id)) { gkNeedL(id.slice(0, 2)); toast('Ders yükleniyor, birazdan yeniden dokun.'); return true; }
    gkFromT = 'hata'; tab = 'read'; learnSub = 'grammar'; lesson = null; gkTopic = id; gkPrStart(id, 'yanlis'); return true; }
  if (a === 'hdkonu') { gkFromT = 'sorut'; tab = 'read'; learnSub = 'grammar'; lesson = null; gkPr = null; gkTopic = t.dataset.v; render(); $('#main').scrollTop = 0; return true; } // geri tuşu teste döner
  return false;
}
