// Klavye ve ekran okuyucu: render() ekranı yeniden çizince odak kaybolmasın, ekran değişince başlık okunsun, pencere odağı içeride tutsun.
let erDerin = 0, erEkranSon = null, erDonus = null;
const erOdakli = 'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),summary,[tabindex]:not([tabindex="-1"])';
/* Öğenin yeniden çizimden sonra bulunabileceği imza: kimliği ya da data-* özellikleri */
function erImza(e) {
  if (!e || e === document.body || !e.closest || !e.closest('#view')) return null;
  if (e.id && !/^er-/.test(e.id)) return '#' + CSS.escape(e.id);
  const d = [...e.attributes].filter(a => a.name.startsWith('data-')).map(a => `[${a.name}="${CSS.escape(a.value)}"]`).join('');
  return d ? e.tagName.toLowerCase() + d : null;
}
const erOdak = e => { if (!e) return; if (!e.matches(erOdakli)) e.setAttribute('tabindex', '-1'); e.focus({ preventScroll: true }); };
const erEkran = () => [tab, tab === 'read' ? learnSub : '', gkTopic, !!gkPr, reader && reader.id, tab === 'study' && !!sess].join('|');
function erCiz(ciz) {
  if (erDerin) return ciz();
  const once = document.activeElement, im = erImza(once), icerde = !!im || (once && once.id === 'view'); erDerin++;
  try { ciz(); } finally { erDerin--; }
  const v = $('#view'), h = v.querySelector('h1,h2,h3'), yeni = erEkran(), degisti = erEkranSon !== null && yeni !== erEkranSon, ilk = erEkranSon === null; erEkranSon = yeni;
  const ad = tab === 'study' && !sess ? '' : h ? h.textContent.trim().replace(/\s+/g, ' ').slice(0, 60) : ''; document.title = (ad ? ad + ' · ' : '') + 'Satzheft';
  // Kaydırılan alanda odaklanacak öğe yoksa alanın kendisi ok tuşlarıyla kaydırılabilsin
  const m = $('#main'); if (v.querySelector(erOdakli)) m.removeAttribute('tabindex'); else m.tabIndex = 0;
  const a = document.activeElement; if (ilk || !$('#overlay').hidden || (a && a !== document.body && a.isConnected)) return; // ekran kendi odağını verdiyse dokunma
  if (degisti) { erOdak(h || v); return; }
  if (!icerde) return;
  const ayni = im && v.querySelector(im); if (ayni && !ayni.disabled) { ayni.focus({ preventScroll: true }); return; }
  erOdak(v.querySelector('.gk-fb,.hk-fb,.hk-mfb,.qfb,.hafr,.a2tip,[role="alert"],[role="status"]:not([hidden])') || h || v); // cevap verildi: sonuç okunsun, Tab sonraki düğmeye geçsin
}
/* Pencere açılırken çağrılır; kapanınca odak eski yerine döner */
function erPencere(acik) {
  const app = $('.app'), side = $('#side');
  if (acik) { if (!app.inert) erDonus = document.activeElement; const h = $('#modal').querySelector('h2,h3'); if (h) { h.id = 'er-baslik'; $('#modal').setAttribute('aria-labelledby', 'er-baslik'); } else $('#modal').removeAttribute('aria-labelledby'); }
  app.inert = side.inert = acik;
  if (!acik) { const d = erDonus; erDonus = null; if (d && d.isConnected && d !== document.body) d.focus({ preventScroll: true }); }
}
document.addEventListener('keydown', e => { // inert desteği olmayan tarayıcılarda da Tab pencerede kalsın
  if (e.key !== 'Tab' || $('#overlay').hidden) return;
  const L = [...$('#modal').querySelectorAll(erOdakli)].filter(x => x.offsetParent), a = document.activeElement; if (!L.length) return;
  if (!$('#modal').contains(a) || (e.shiftKey ? a === L[0] : a === L[L.length - 1])) { e.preventDefault(); L[e.shiftKey ? L.length - 1 : 0].focus(); }
});
document.addEventListener('click', e => { if (e.target.id === 'erAtla') erOdak($('#view').querySelector('h1,h2,h3') || $('#view')); });
/* Cümle sonlarından böler. Geriye bakan ifade (lookbehind) eski Safari'de bütün dosyayı bozduğu için kullanılmaz. */
const cumleBol = t => t.replace(/([.!?])\s+/g, '$1\u0000').split('\u0000');
