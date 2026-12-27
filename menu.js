/* Menü: alt çubuk (telefon), merkez sayfaları ve sol menü (masaüstü) bu tek listeden üretilir (v151).
   öğe: [kimlik, ikon, ad, tür ('tab' | 'go' | 'act' | 'href'), etkin mi (RegExp ya da fonksiyon), açıklama] */
const MENU = [
  { k: 'study', ad: 'Bugün', ic: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>', items: [
    ['study', '📅', 'Günlük plan', 'tab', /^(study|bugun)$/],
    ['yol', '🗺️', 'Öğrenme yolu', 'go', /^yol$/],
    ['tekrarm', '🔁', 'Akıllı tekrar', 'go', /^tekrarm$/],
  ] },
  { k: 'gram', ad: 'Gramer', ic: '<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M9 8h7M9 12h5"/>', items: [
    ['sgram', '📚', 'Dersler A1–C1', 'act', () => tab === 'read' && learnSub === 'grammar'],
    ['soru', '❓', 'Soru bankası', 'tab', /^soru/],
    ['gek', '➕', 'Ek gramer pratikleri', 'tab', /^gek/],
  ] },
  { k: 'pratik', ad: 'Pratik', ic: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>', alt: 'Kelime, fiil, okuma ve konuşma', items: [
    ['kelime', '🖼️', 'Kelimeler', 'go', /^(kelime|game|besser)/, 'Kartlar, artikel ve kelime oyunu'],
    ['fiil', '🏃', 'Fiiller', 'go', /^fiil$/, 'Türler ve çekim'],
    ['onek', '🧩', 'Ön ekli fiiller', 'go', /^onek/, 'Bir kök, birçok anlam'],
    ['shikaye', '📖', 'Hikâyeler', 'act', () => tab === 'read' && learnSub === 'stories', 'Oku, dinle, soruları çöz'],
    ['konus', '🗣️', 'Konuşma pratiği', 'go', /^konus$/, 'Günlük konuşma, sunum, rol yapma'],
    ['cumle', '💬', 'Cümleler', 'go', /^(cumle|list|film|quiz)$/, 'Cümle ezberi ve alıştırmalar'],
    ['blok', '🧱', 'Kalıp blokları', 'go', /^(blok|blokdetay|insa|kutuphane)$/, 'Hazır kalıplarla cümle kur'],
    ['pol', '🌍', 'Poliglot yolu', 'go', /^pol/, 'Temel cümleleri dinle ve söyle'],
  ] },
  { k: 'sinavm', ad: 'Sınav', ic: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M9 12l2 2 4-4"/>', alt: 'Her sınavın görevleri kendi sayfasında', items: [
    ['dtz', '🇩🇪', 'DTZ A2–B1', 'go', /^dtz/],
    ['goetheh', '🎓', 'Goethe', 'go', /^(goethe|sinavb2|sinavc1|b2schmod|c1schmod)/, 'B1 · B2 · C1'],
    ['telc', '📘', 'telc', 'go', /^telc/, 'A2·B1 · B2 · C1'],
    ['b1d', '📝', 'B1 Denemeleri', 'go', /^b1d/, 'Satzheft, özgün karma'],
    ['mektup', '✉️', 'Mektup yazma', 'go', /^mektup$/, 'Örnekler, kalıplar, süreli yazma'],
    ['sinavperf', '📊', 'Sınav performansım', 'go', /^sinavperf$/],
  ] },
  { k: 'profil', ad: 'Profil', ic: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>', alt: 'İlerlemen, hataların ve ayarların', items: [
    ['ilerleme', '📈', 'Öğrenme ilerlemesi', 'go', /^ilerleme$/, 'Bölümler ve seviyeler'],
    ['hata', '📕', 'Hata defterim', 'go', /^hata$/, 'Yanlışların ve zayıf konuların'],
    ['kartlar', '⭐', 'Kartlarım', 'href', /^$/, 'Kaydettiğin kelimeler'],
    ['favori', '❤️', 'Favorilerim', 'go', /^favori$/, 'Gramer konuları ve hikâyeler'],
    ['stats', '📊', 'İstatistikler', 'tab', /^stats$/, 'Son 30 gün ve tekrar tahmini'],
    ['settings', '⚙️', 'Ayarlar', 'tab', /^settings$/, 'Süre, ses, hatırlatma, yedek'],
  ] },
];
const menuOn = x => typeof x[4] === 'function' ? x[4]() : x[4].test(tab);
const menuHref = id => id === 'kartlar' ? 'rehber.html#/karten/' + (Object.keys(lsJSON('wg.cards', {})).length ? 'start/mine' : '') : '';
const menuAt = x => x[3] === 'href' ? `data-href="${menuHref(x[0])}"` : `data-${x[3]}="${x[0]}"`;
/* Bir ekranın üst ekranı (geri tuşu). Gramer ve Hikâyeler aynı 'read' ekranını kullanır. */
function ustTab(t = tab) {
  if (t === 'read') return learnSub === 'stories' ? 'pratik' : null;
  return TAB_PARENT[t] || null;
}
/* Ekranın ait olduğu ana bölüm */
function navKok() {
  let t = tab; const g = new Set();
  while (t && !g.has(t)) { if (MENU.some(m => m.k === t)) return t; g.add(t); if (t === 'read') return learnSub === 'stories' ? 'pratik' : 'gram'; t = ustTab(t); }
  return 'study';
}
function navGit(k) {
  bgMicStop(); hideWord(); stopStory(); gkFrom = gkFromT = null;
  if (k === 'gram') { tab = 'read'; learnSub = 'grammar'; reader = null; lesson = null; gkPr = null; gkTopic = null; } else tab = k;
  render(); $('#main').scrollTop = 0;
}
const tabsHtml = () => MENU.map(m => `<button data-nav="${m.k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${m.ic}</svg>${m.ad}</button>`).join('');
/* Merkez sayfası: Pratik, Sınav, Profil */
function viewMerkez(k) {
  const m = MENU.find(x => x.k === k), P = secPct(), st = P.st, H = t => `<div class="exlh">${t}</div>`;
  const rows = m.items.map(x => { const p = x[0] === 'kartlar' ? (st.kelime.cards ? st.kelime.cards + ' kart' : '') : P[x[0]] != null ? '%' + P[x[0]] : '';
    return `<button class="exrow" ${menuAt(x)}><span class="e" aria-hidden="true">${x[1]}</span><span class="l">${x[2]}${x[5] ? `<br><span class="muted small">${x[5]}</span>` : ''}</span><small>${p}</small>${CHEV}</button>`; }).join('');
  let bas = '', son = '';
  if (k === 'pratik') son = H('Hazırlanıyor') + exRow('💡', 'Hafıza teknikleri', '', 'hazırlanıyor') + exRow('💼', 'Mesleki Almanca', '', 'hazırlanıyor');
  if (k === 'sinavm') son = H('Deneme sınavları') + exRow('🇩🇪', 'DTZ deneme sınavı · 4 bölüm', 'go:dtzdeneme') + exRow('🎓', 'Goethe B1 · yalnız Schreiben modülü', 'go:goetheschmod', '60 dk') + exRow('📘', 'Goethe B2 · yalnız Schreiben modülü', 'go:b2schmod', '75 dk') + exRow('📕', 'Goethe C1 · yalnız Schreiben modülü', 'go:c1schmod', '75 dk')
    + `<p class="exnote">Bu uygulamadaki görevler ve denemeler resmî sınav sorusu değildir. telc için deneme sınavı henüz yok.</p>`;
  if (k === 'profil') bas = `<div class="tiles"><div class="tile"><strong>${streak()}</strong><span>gün seri</span></div><div class="tile"><strong>${GK.topics.filter(gkDone).length}</strong><span>/ ${GK.topics.length} gramer konusu</span></div><div class="tile"><strong>${st.kelime.n}</strong><span>kelime çalışıldı</span></div><div class="tile"><strong>${st.cumle.n}</strong><span>cümle öğrenildi</span></div></div>`;
  return exHead(k === 'pratik' ? '💬' : k === 'sinavm' ? '🎓' : '👤', 'var(--accent-bg)', k === 'sinavm' ? 'Sınav hazırlığı' : k === 'profil' ? 'Profilim' : m.ad, m.alt) + bas + rows + son;
}
/* Favoriler: gramer konuları ve hikâyeler, bütün seviyeler */
function viewFavori() {
  const g = GK.topics.filter(t => gkFav(t.id)), h = STORIES.filter(s => (storyStat(s.id) || {}).fav), H = t => `<div class="exlh">${t}</div>`;
  return exHead('❤️', 'var(--red-bg)', 'Favorilerim', `${g.length} gramer konusu · ${h.length} hikâye`)
    + H('Gramer konuları') + (g.map(t => gkRow(t.id)).join('') || '<p class="exnote">Favori konun yok. Bir dersin üstündeki ♡ düğmesiyle ekleyebilirsin.</p>')
    + H('Hikâyeler') + (h.map(s => `<button class="exrow" data-act="favhik" data-v="${esc(s.id)}"><span class="e" aria-hidden="true">📖</span><span class="l" lang="de">${esc(s.title)}</span><small>${esc(s.level)}</small>${CHEV}</button>`).join('') || '<p class="exnote">Favori hikâyen yok. Hikâyedeki 🤍 işaretine dokunarak ekleyebilirsin.</p>');
}
/* Hata defteri: mevcut kayıtlardan okur, ayrı kayıt tutmaz */
function viewHata() {
  const yan = soruYanlis().length, H = t => `<div class="exlh">${t}</div>`, zk = zayifKonular().slice(0, 5), zc = weakCards().length;
  const d = Object.entries(S.gkd || {}).map(([id, x]) => [id, Object.values(x.r || {}).filter(v => v === 0).length]).filter(([id, n]) => n && GK_BY[id]).sort((a, b) => b[1] - a[1]);
  return exHead('📕', 'var(--red-bg)', 'Hata defterim', 'Son cevabı yanlış olanlar; doğru çözünce listeden çıkar')
    + H('Gramer soruları') + exRow('❓', 'Yanlış cevapladığın sorular', yan ? 'act:soruwrong' : '', yan ? yan + ' soru' : 'yanlış yok')
    + H('Ders alıştırmaları') + (d.map(([id, n]) => `<button class="exrow" data-gk="${id}"><span class="e" aria-hidden="true">📘</span><span class="l" lang="de">${esc(GK_BY[id].de)}</span><small>${n} yanlış</small>${CHEV}</button>`).join('') || '<p class="exnote">Ders alıştırmalarında bekleyen yanlışın yok.</p>')
    + H('Zayıf konular') + (zk.map(gpZayif).join('') || '<p class="exnote">Zayıf konu görünmüyor. Bir konu, en az 4 cevap verip %70\'in altında kalınca burada listelenir.</p>')
    + H('Cümleler') + exRow('💬', 'Zayıf cümleler', zc ? 'act:weak' : '', zc ? zc + ' cümle' : 'zayıf cümle yok');
}
