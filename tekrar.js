// Kelime kartlarının ortak tekrar kuralı (index.html ve rehber.html birlikte kullanır).
// Kayıt: { box, due }. Aralıklar (gün): 1, 3, 7, 16, 35.
window.TEKRAR = {
  STEPS: [0, 1, 3, 7, 16, 35],
  next(r, ok) {
    const now = Date.now();
    if (ok && r.box > 0 && r.due > now) return; // günü gelmeden bilmek aralığı uzatmaz
    r.box = ok ? Math.min((r.box || 0) + 1, this.STEPS.length - 1) : 0;
    const d = new Date(); d.setHours(4, 0, 0, 0); if (ok) d.setDate(d.getDate() + this.STEPS[r.box]);
    r.due = ok ? d.getTime() : now;
  },
};
/* Kelimenin çoğulu ve örnek cümlesi (kelimeek.js, ileri.js) */
function cogulYaz(de) { const p = ((window.KELIME_EK || {})[de] || [])[0]; return !p ? '' : p === '-' ? 'genelde tekil' : p === '*' ? 'çoğul kelime' : 'çoğulu: die ' + p; }
function ornekCumle(de) { const e = (window.KELIME_EK || {})[de], x = (window.ILERI_EK || {})[de]; return e && e[1] ? [e[1], e[2]] : x || null; }
/* Gramer sorularının ortak aralıklı tekrar kuralı (sorular.js, index.html ve rehber.html birlikte kullanır).
   Yanlış cevaplanan soru ertesi gün tekrara gelir; zamanı gelen tekrarda doğru cevaplandıkça aralık 3 → 7 → 14 → 30 güne uzar,
   sonra öğrenildi sayılıp takvimden çıkar. Yeniden yanlış yapılırsa baştan başlar. g: cevabın verildiği yerel gün numarası. */
const SR_GUN = [1, 3, 7, 14, 30];
const gunNo = (t = Date.now()) => Math.floor((t - new Date(t).getTimezoneOffset() * 60000) / 864e5); // yerel gün numarası
function srAdim(s, ok, g = gunNo()) {
  s[ok ? 'k' : 'w'] = (s[ok ? 'k' : 'w'] || 0) + 1; s.s = ok ? 1 : 0; s.t = g;
  if (!ok) { s.b = 0; s.d = g + SR_GUN[0]; }
  else if (s.d && s.d <= g) { s.b = (s.b || 0) + 1; s.d = s.b < SR_GUN.length ? g + SR_GUN[s.b] : 0; } // zamanı gelmiş tekrar doğru: aralık uzar
  return s;
}
/* Wegweiser (rehber.html) mini testlerinin cevapları: satzheft.sbq kuyruğu [[soruId, 1/0, zaman], …].
   rehber.html uygulamanın ana kaydına (satzheft.v1) doğrudan yazmaz; index.html açılınca ya da geri dönülünce kuyruğu soruKaydet ile işler. */
const SB_KUYRUK = 'satzheft.sbq';
function sbKuyrugaYaz(id, ok) {
  try { const q = JSON.parse(localStorage.getItem(SB_KUYRUK) || '[]'); q.push([id, ok ? 1 : 0, Date.now()]); localStorage.setItem(SB_KUYRUK, JSON.stringify(q.slice(-2000))); } catch (e) {}
}
