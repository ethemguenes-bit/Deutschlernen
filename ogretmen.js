// Yapay zekâ konuşma öğretmeni (isteğe bağlı). Model anahtarı burada YOKTUR; istekler sunucu/ogretmen içindeki küçük sunucuya gider.
// OGR_SUNUCU boşken bölüm uygulamada hiç görünmez. Sunucu kurulunca adresi buraya yazılır (sunucu/ogretmen/README.md).
const OGR_SUNUCU = '';
const OGR_ACIK = /^(https:\/\/|http:\/\/localhost:)/.test(OGR_SUNUCU);
const OGR_KEY = 'satzheft.ogretmen'; // { kod, onay }: yalnız bu cihazda, yedeğe girmez
const OGR_HATA = { kod: 'Erişim kodu tanınmadı.', gunluk: 'Bugünkü mesaj hakkın bitti. Yarın devam edebilirsin.', butce: 'Bu ayki kullanım bütçesi doldu. Öğretmen gelecek ay yeniden açılır.', kurulum: 'Sunucu şu an kullanılamıyor.', mesgul: 'Öğretmen şu an yoğun. Biraz sonra yeniden dene.', baglanti: 'Öğretmenden yanıt gelmedi. Yeniden dene.', bicim: 'Yanıt okunamadı. Yeniden dene.', ret: 'Öğretmen bu mesaja yanıt vermedi. Başka bir cümle dene.', ag: 'Sunucuya ulaşılamadı. Bu bölüm için internet gerekir.' };
const ogrMsg = k => OGR_HATA[k] || 'Bir sorun oldu. Yeniden dene.';
let ogrD = null, ogrC = null, ogrLv = null, ogrYuk = false, ogrErr = '', ogrTr = true;
const ogrAyar = () => lsJSON(OGR_KEY, {});
const ogrSeviye = () => ogrLv || bgPlan().lvl;
/* Zayıf konular: hata defterindeki açık yanlışlar ve öğretmenin son 30 günde düzelttikleri; en çok 5 */
function ogrZayif() {
  const n = {}, sin = Date.now() - 30 * 864e5; for (const x of hdAcik()) if (x.gk) n[x.gk] = (n[x.gk] || 0) + 1;
  for (const [k, t] of (S.ogr && Array.isArray(S.ogr.h) ? S.ogr.h : [])) if (t > sin) n[k] = (n[k] || 0) + 1;
  return Object.entries(n).filter(([k]) => GK_BY[k]).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, 5).map(x => x[0]);
}
async function ogrIstek(yol, govde, kod = ogrAyar().kod) {
  let r; try { r = await fetch(OGR_SUNUCU.replace(/\/$/, '') + yol, { method: govde ? 'POST' : 'GET', headers: { authorization: 'Bearer ' + kod, ...(govde ? { 'content-type': 'application/json' } : {}) }, ...(govde ? { body: JSON.stringify(govde) } : {}), ...(AbortSignal.timeout ? { signal: AbortSignal.timeout(75000) } : {}), referrerPolicy: 'no-referrer', credentials: 'omit' }); } catch (e) { return { hata: 'ag' }; }
  try { const o = await r.json(); return r.ok || o.hata ? o : { hata: 'sunucu' }; } catch (e) { return { hata: 'sunucu' }; }
}
async function ogrDurum(kod) {
  if (ogrYuk) return; ogrYuk = true; ogrErr = ''; const o = await ogrIstek('/durum', null, kod); ogrYuk = false;
  if (o.hata) { ogrErr = o.hata; if (o.hata === 'kod' && !kod) { localStorage.removeItem(OGR_KEY); ogrD = null; } } else { ogrD = o; if (kod) localStorage.setItem(OGR_KEY, JSON.stringify({ kod, onay: Date.now() })); }
  if (tab === 'ogretmen') render();
}
const ogrHead = (t, s) => exHead('🧑‍🏫', 'var(--accent-bg)', t, s);
const ogrUyari = () => ogrErr ? `<p class="ogre" role="alert">${esc(ogrMsg(ogrErr))}</p>` : '';
function viewOgretmen() {
  if (!OGR_ACIK) return ogrHead('Konuşma öğretmeni', 'Kurulu değil') + '<p class="exnote">Bu bölüm henüz açık değil.</p>';
  if (ogrC) return viewOgrKonus();
  const a = ogrAyar();
  if (!a.kod) return ogrHead('Konuşma öğretmeni', 'Yapay zekâ ile yazılı ve sesli pratik') + `<form id="ogrform" class="sheet stack"><h3>Başlamadan önce</h3>
      <ul class="ogrl"><li>Karşındaki bir insan değil, yapay zekâdır. Düzeltmeleri yanlış olabilir.</li><li>Yazdıkların yanıt üretmek için uygulamanın sunucusundan geçip Anthropic'e gider. Bizim sunucumuz konuşmayı saklamaz; Anthropic kendi kurallarına göre bir süre saklayabilir.</li><li>Seviyen, seçtiğin senaryo ve zayıf gramer konuların da gönderilir. İlerleme kaydın gönderilmez.</li><li>Gerçek adını, adresini, telefonunu, sağlık ya da belge bilgini yazma.</li></ul>
      <label class="stack" style="gap:6px">Erişim kodu<input id="ogrkod" class="ogri" autocomplete="off" autocapitalize="off" spellcheck="false" required></label>
      <label class="ogrok"><input type="checkbox" id="ogronay" required> <span>Okudum, mesajlarımın gönderilmesini kabul ediyorum.</span></label>
      ${ogrUyari()}<button class="btn primary wide"${ogrYuk ? ' disabled' : ''}>${ogrYuk ? 'Kontrol ediliyor…' : 'Başla'}</button></form>`;
  if (!ogrD) { if (!ogrYuk && !ogrErr) ogrDurum(); return ogrHead('Konuşma öğretmeni', ogrYuk ? 'Bağlanıyor…' : '') + (ogrErr ? ogrUyari() + '<button class="btn wide" data-act="ogryenile">Yeniden dene</button>' : ''); }
  const lv = ogrSeviye(), z = ogrZayif();
  return ogrHead('Konuşma öğretmeni', `Bugün ${ogrD.kalan} / ${ogrD.gunluk} mesaj hakkın var`) + pills('data-ogrlv', ['A1', 'A2', 'B1', 'B2', 'C1'].map(l => [l, l]), lv) + ogrUyari() + '<div class="exlh">Bir durum seç</div>'
    + ogrD.senaryo.map(([k, e, ad]) => { const h = k === 'hata'; return `<button class="exrow" data-act="ogrbasla" data-v="${esc(k)}"${h && !z.length ? ' disabled' : ''}><span class="e" aria-hidden="true">${esc(e)}</span><span class="l">${esc(ad)}${h ? `<br><span class="muted small">${z.length ? z.map(t => esc(GK_BY[t].tr)).join(' · ') : 'Hata defterinde kayıt olunca açılır'}</span>` : ''}</span>${CHEV}</button>`; }).join('')
    + `<p class="exnote">Bir konuşma en çok ${ogrD.tur} mesaj sürer. Yanıtlar yapay zekânındır ve yanlış olabilir.</p><button class="linkbtn" data-act="ogrcik">Erişim kodunu bu cihazdan sil</button>`;
}
function ogrBalon(x, i) {
  const g = x.y;
  return `<div class="mesb"><small>Öğretmen</small><p lang="de">${esc(g.de)}</p>${ogrTr ? `<span>${esc(g.tr)}</span>` : ''}${canSpeak() ? `<button class="iconbtn" data-say="${esc(g.de)}" aria-label="Dinle">${ICON.play}</button>` : ''}</div>`;
}
/* Öğrencinin cümlesi ve öğretmenin düzeltmesi (sonraki yanıtla gelir) */
function ogrBen(t, g) {
  const k = g && g.konu && GK_BY[g.konu];
  return `<div class="mesb ben"><small>Sen</small><p lang="de">${esc(t)}</p></div>${!g ? '' : g.durum === 'dogru' ? '<p class="ogrd ok">✓ Anlaşılır ve doğru görünüyor</p>' : `<div class="ogrd"><b>${g.durum === 'kucuk_hata' ? 'Küçük yazım düzeltmesi' : 'Düzeltme önerisi'}</b><p lang="de">${esc(g.duzelt)}</p><p>${esc(g.neden)}</p>${k ? `<button class="gk-pre" data-gk="${k.id}"><small>${k.id}</small> <span lang="de">${esc(k.de)}</span></button>` : ''}</div>`}`;
}
function viewOgrKonus() {
  const c = ogrC, L = c.l, n = L.filter(x => x.b).length, bitti = c.son || n >= ogrD.tur, D = L.filter(x => x.b && x.g && x.g.duzelt);
  const kim = ogrD.senaryo.find(s => s[0] === c.s), akis = L.map(x => (x.b ? ogrBen(x.b, x.g) : '') + (x.y ? ogrBalon(x) : '')).join('');
  return ogrHead(esc(kim ? kim[2] : ''), `${c.lv} · ${n} / ${ogrD.tur} mesaj`) + `<div class="row"><button class="btn" data-act="ogrtr" aria-pressed="${ogrTr}">Türkçe: ${ogrTr ? 'açık' : 'kapalı'}</button>${n && !bitti && !ogrYuk ? '<button class="btn" data-act="ogrbitir">Bitir</button>' : ''}</div>
    <div class="mesl" role="log" aria-live="polite">${akis}${c.bek ? ogrBen(c.bek) : ''}${ogrYuk ? '<p class="muted ogrw">Öğretmen yazıyor…</p>' : ''}</div>${ogrUyari()}`
    + (ogrYuk ? '' : bitti ? `<section class="sheet stack"><h3>Konuşma bitti</h3><p style="margin:0">${n} mesaj yazdın, ${D.length ? `${D.length} tanesine düzeltme önerildi.` : 'düzeltme önerilmedi.'}</p>${[...new Set(D.map(x => x.g.konu).filter(k => GK_BY[k]))].map(k => gkRow(k)).join('')}<p class="muted small" style="margin:0">Bu bir seviye ölçümü değildir. Konuşma saklanmaz; ekrandan çıkınca silinir.</p><button class="btn primary wide" data-act="ogrcikis">Yeni konuşma</button></section>`
      : !L.length ? '<div class="row"><button class="btn primary" data-act="ogrtekrar">Yeniden dene</button><button class="btn" data-act="ogrcikis">Geri</button></div>'
      : `<form id="ogrsend" class="sheet stack"><label class="muted small" for="ogrin">Almanca cevabın</label><textarea id="ogrin" class="ogri" rows="2" lang="de" maxlength="${ogrD.harf}" autocapitalize="sentences" spellcheck="false">${esc(c.yaz || '')}</textarea><div class="row">${SR ? `<button type="button" class="btn" data-act="ogrmic" aria-pressed="${!!bgMic}">${bgMic ? '● Dinliyorum…' : '🎤 Söyle'}</button>` : ''}<button class="btn primary" style="flex:1">Gönder</button></div></form>`);
}
const ogrGecmis = c => c.l.flatMap(x => [...(x.b ? [{ r: 'b', t: x.b }] : []), ...(x.y ? [{ r: 'o', t: x.y.de }] : [])]);
async function ogrGonder(metin) {
  const c = ogrC; if (!c || ogrYuk) return; ogrYuk = true; ogrErr = ''; c.bek = metin || ''; c.yaz = ''; render(); ogrAlt();
  const o = await ogrIstek('/konus', { seviye: c.lv, senaryo: c.s, zayif: c.s === 'hata' ? c.z : [], gecmis: [...ogrGecmis(c), ...(metin ? [{ r: 'b', t: metin }] : [])] });
  ogrYuk = false; if (ogrC !== c) return; c.bek = '';
  if (o.hata) { ogrErr = o.hata; c.yaz = metin || ''; } // yazdığı kutuya geri döner
  else {
    if (typeof o.kalan === 'number') ogrD.kalan = o.kalan; c.l.push({ b: metin || '', g: metin ? o : null, y: o });
    if (metin) { markAct(); if (o.durum === 'hata' && GK_BY[o.konu]) { S.ogr = { h: [...((S.ogr && Array.isArray(S.ogr.h) && S.ogr.h) || []), [o.konu, Date.now()]].slice(-60) }; save(); } }
    if (S.settings.autoSpeak && tab === 'ogretmen') speak(o.de);
  }
  if (tab === 'ogretmen') { render(); ogrAlt(); }
}
function ogrAlt() { const e = document.querySelector('#ogrsend') || document.querySelector('.mesl > :last-child'); if (e) e.scrollIntoView({ block: 'end' }); }
function ogrDuy() {
  if (bgMic) { bgMicStop(); render(); return; }
  const c = ogrC, r = new SR(); c.yaz = $('#ogrin').value; r.lang = 'de-DE'; r.interimResults = false; bgMic = r;
  r.onresult = e => { if (bgMic !== r || ogrC !== c) return; c.yaz = ((c.yaz ? c.yaz + ' ' : '') + e.results[0][0].transcript).slice(0, ogrD.harf); bgMic = null; render(); ogrAlt(); }; // göndermeden önce kendisi okur
  r.onerror = e => { if (bgMic !== r) return; bgMic = null; toast(e.error === 'not-allowed' ? 'Mikrofon izni verilmedi. Cevabını yazabilirsin.' : 'Duyamadım, tekrar dene.'); render(); };
  r.onend = () => { if (bgMic === r) { bgMic = null; render(); } };
  try { r.start(); } catch (e) { bgMic = null; } render(); ogrAlt();
}
document.addEventListener('submit', e => {
  if (e.target.id === 'ogrform') { e.preventDefault(); const k = $('#ogrkod').value.trim().toLowerCase(); if (k && $('#ogronay').checked) ogrDurum(k); }
  if (e.target.id === 'ogrsend') { e.preventDefault(); const v = $('#ogrin').value.trim(); if (!v) { toast('Önce cevabını yaz'); return; } bgMicStop(); ogrGonder(v); }
});
function ogrHandle(t, a) {
  if (t.dataset.ogrlv) { ogrLv = t.dataset.ogrlv; render(); return true; }
  if (!a || !a.startsWith('ogr') || !OGR_ACIK) return false;
  if (a === 'ogrbasla') { ogrC = { s: t.dataset.v, lv: ogrSeviye(), z: ogrZayif(), l: [], bek: '', yaz: '', son: false }; ogrGonder(''); }
  else if (a === 'ogrtekrar') ogrGonder('');
  else if (a === 'ogryenile') { ogrErr = ''; render(); }
  else if (a === 'ogrtr') { if ($('#ogrin')) ogrC.yaz = $('#ogrin').value; ogrTr = !ogrTr; render(); }
  else if (a === 'ogrmic') ogrDuy();
  else if (a === 'ogrbitir') { bgMicStop(); ogrC.son = true; ogrErr = ''; render(); }
  else if (a === 'ogrcikis') { bgMicStop(); ogrC = null; ogrErr = ''; render(); $('#main').scrollTop = 0; }
  else if (a === 'ogrcik') { localStorage.removeItem(OGR_KEY); ogrD = ogrC = null; ogrErr = ''; render(); }
  else return false;
  return true;
}
