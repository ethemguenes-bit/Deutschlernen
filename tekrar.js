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
