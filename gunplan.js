/* Günlük plan ve "Bugün" ekranı (v151).
   Plan dört adımdır: g gramer · h hata tekrarı · k kelime ve cümle · s konuşma. Dakikalar seviye, süre, öncelik ve bekleyen tekrarlara göre dağıtılır.
   Dağılım günde bir kez hesaplanır (satzheft.gun) ve gün içinde sabit kalır; ayar değişince yeniden kurulur. Yapılan iş satzheft.goal sayaçlarından
   ve kart oturumlarından okunur. Seri (o gün herhangi bir çalışma) ile günlük hedef (plan adımları) ayrı hesaplanır. */
const GP_KEY = 'satzheft.gun', GP_AGIRLIK = { g: 5, h: 3, k: 4, s: 3 };
const GP_ON = [['', 'Dengeli'], ['g', 'Gramer'], ['k', 'Kelime'], ['s', 'Konuşma']];
/* Saf işlev. d: { soru: bekleyen gramer sorusu, zayif: zayıf konu var mı, kart: bekleyen kart, on: öncelik } → { g, h, k, s } dakika, toplamı min */
function gpDagit(min, d) {
  const w = { ...GP_AGIRLIK };
  if (d.soru > 10) w.h *= 1.5; else if (!d.soru && !d.zayif) delete w.h; // tekrar yoksa süre diğer adımlara kalır
  if (d.kart > 30) w.k *= 1.3;
  if (w[d.on]) w[d.on] *= 1.6;
  const ks = Object.keys(w), top = ks.reduce((a, k) => a + w[k], 0), ham = {}, m = {};
  for (const k of ks) { ham[k] = min * w[k] / top; m[k] = Math.max(1, Math.floor(ham[k])); }
  const sum = () => ks.reduce((a, k) => a + m[k], 0), sec = f => ks.slice().sort((a, b) => f(b) - f(a))[0];
  while (sum() < min) m[sec(k => ham[k] - m[k])]++;
  while (sum() > min) m[sec(k => m[k] > 1 ? m[k] - ham[k] : -99)]--;
  return m;
}
const gpSoruN = () => soruTekrar().length + gkTekrarIds().length;
function gpPlan() {
  const P = bgPlan(), p = lsJSON(GP_KEY, null);
  if (p && p.d === dayKey() && p.lvl === P.lvl && p.min === P.min && p.on === P.on && p.m && (!p.t || GK_BY[p.t])) return p;
  const t = gkYarim() || gkSiradaki(P.lvl), soru = gpSoruN(), z = zayifKonular().find(o => GK_BY[o.gk] && soruGk(o.gk).length);
  const m = gpDagit(P.min, { soru, zayif: !!z, kart: bgDue().length, on: P.on });
  const n = { d: dayKey(), ...P, m, t: t ? t.id : '', yarim: !!(t && gkCevap(t.id)), hn: !m.h ? 0 : soru ? Math.min(soru, m.h * 2) : Math.min(m.h * 2, soruGk(z.gk).length), z: m.h && !soru ? z.gk : '' };
  try { localStorage.setItem(GP_KEY, JSON.stringify(n)); } catch (e) {}
  return n;
}
/* Adımlar: { k, e, ad, alt, dk, at, n, hedef, ok } */
function gpAdimlar() {
  const p = gpPlan(), G = goalRead(), t = GK_BY[p.t], out = [];
  const kart = tur => { const s = bgLoad(tur); return { n: s ? Math.min(s.i, s.q.length) : 0, hedef: s ? s.q.length : 0, ok: !!s && s.i >= s.q.length }; };
  if (p.m.g) { const h = Math.max(3, p.m.g), n = G.g || 0;
    out.push({ k: 'g', e: '📚', ad: t ? t.de : 'Gramer soruları', de: !!t, alt: t ? `${p.yarim ? 'Kaldığın ders' : 'Yeni ders'} · ${t.id}` : 'Seviyendeki dersler bitti; karışık test çöz', dk: p.m.g, at: t ? `data-gk="${t.id}"` : 'data-act="gpmix"', n: Math.min(n, h), hedef: h, ok: n >= h }); }
  if (p.m.h) { const n = G.h || 0, bek = gpSoruN(), z = p.z && GK_BY[p.z], bank = soruTekrar().length, dk = gkTekrarKonular()[0];
    out.push({ k: 'h', e: '🔁', ad: z ? 'Zayıf konunu güçlendir' : 'Hata tekrarı', alt: z ? `${z.id} · ${z.tr}` : bek ? `${bek} soru bekliyor` : 'Bekleyen soru kalmadı', dk: p.m.h,
      at: z ? `data-sorugo="gk:${p.z}"` : bank ? 'data-sorugo="tekrar"' : dk ? `data-act="gkpdue" data-v="${dk}"` : 'data-go="tekrarm"', n: Math.min(n, p.hn), hedef: p.hn, ok: n >= p.hn || (!z && !bek) }); }
  out.push({ k: 'k', e: '🖼️', ad: 'Kelime ve cümle', alt: 'Kart tekrarı ve yeni kelimeler', dk: p.m.k, at: 'data-act="bgstart"', ...kart('k') });
  out.push({ k: 's', e: '🗣️', ad: 'Konuşma', alt: 'Türkçesini gör, Almancasını sesli söyle', dk: p.m.s, at: 'data-act="bgkonus"', ...kart('s') });
  return out;
}
const gpSatir = a => `<li><button class="gpst${a.ok ? ' ok' : ''}" ${a.at}><i aria-hidden="true">${a.ok ? '✓' : a.e}</i><span class="tx"><b${a.de ? ' lang="de"' : ''}>${esc(a.ad)}</b><small>${esc(a.alt)}</small></span><span class="dk"><b>${a.dk} dk</b><small>${a.ok ? 'tamam' : a.hedef ? `${a.n}/${a.hedef}` : ''}</small></span></button></li>`;
const gpListe = L => `<ol class="gplist">${L.map(gpSatir).join('')}</ol>`;
const gpZayif = o => `<button class="exrow" data-gk="${o.gk}"><span class="e" aria-hidden="true">🎯</span><span class="l"><span lang="de">${esc(GK_BY[o.gk] ? GK_BY[o.gk].de : o.gk)}</span><br><span class="muted small">${o.gk} · ${o.ok}/${o.n} doğru</span></span><small>%${Math.round(100 * o.p)}</small>${CHEV}</button>`;
/* Bitmemiş ilk adımın düğmesi (kart oturumunun sonunda ve ana kartta) */
function gpDevam(L = gpAdimlar()) {
  const a = L.find(x => !x.ok); if (!a) return '';
  return `<button class="bggo" ${a.at}>▶ ${L.some(x => x.ok || x.n) ? 'Devam et' : 'Başla'}: ${{ g: 'Gramer', h: a.ad, k: 'Kelime ve cümle', s: 'Konuşma' }[a.k]}</button>`;
}
/* Son 7 gün ile önceki 7 gün: çalışılan gün sayısı */
function gpHafta() {
  const act = lsJSON('satzheft.act', {}), dn = ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'], g = [];
  for (let i = 13; i >= 0; i--) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - i); const k = dayKey(d.getTime()); g.push({ on: !!(act[k] || (S.days[k] && S.days[k].n)), ad: dn[d.getDay()], bugun: !i }); }
  const bu = g.slice(7), n = bu.filter(x => x.on).length, once = g.slice(0, 7).filter(x => x.on).length;
  return { bu, n, once };
}
function viewHome() {
  const ON = ksOneriler().filter(x => !x.oz);
  const P = bgPlan(), L = gpAdimlar(), ok = L.filter(a => a.ok).length, hep = ok === L.length && (ksGun({ t: 1 }), true), first = !S.settings.plan, last = lastRehber(), nx = hkNextStory(), W = gpHafta(), zk = zayifKonular().slice(0, 3), bek = gpSoruN();
  const T = GK.topics.filter(t => t.lv === P.lvl), td = T.filter(gkDone).length, tum = GK.topics.filter(gkDone).length;
  const edit = first || bgEdit ? `<div class="bgset"><span>Hedef seviyen</span>${pills('data-bglvl', BG_LVL.map(l => [l, l]), P.lvl)}<span>Günde kaç dakika?</span>${pills('data-bgmin', BG_MIN.map(m => [String(m), m + ' dk']), String(P.min))}<span>Neye öncelik verelim?</span>${pills('data-bgon', GP_ON, P.on)}</div>` : '';
  return `<section class="hhero"><img src="rehber/img/ui/brandenburger-tor.jpg" alt="" decoding="async"><div><b>Hedefin <u>${esc(P.lvl)}</u></b><span>Günde ${P.min} dakika</span></div></section>
    ${viewSe()}
    <section class="bgcard gpcard" aria-label="Bugünkü plan"><div class="bgtop"><div><h2>${hep ? 'Bugünkü hedef tamam' : 'Bugünkü planın'}</h2><p>${ok} / ${L.length} adım · ${P.min} dakika</p></div>${first ? '' : `<button class="bgedit" data-act="bgedit" aria-expanded="${bgEdit}">Ayarla ▾</button>`}</div>
      ${edit}${gpListe(L)}${hep ? '<button class="btn wide" data-act="bgmore">5 dakika daha kart çalış</button>' : gpDevam(L)}</section>
    ${ksDavet()}
    <div class="gptiles"><div class="tile"><strong>${streak()}</strong><span>gün seri</span></div><button class="tile" data-go="tekrarm"><strong>${bek}</strong><span>soru tekrar bekliyor</span></button><button class="tile" data-go="yol"><strong>${td} / ${T.length}</strong><span>${P.lvl} gramer konusu</span></button></div>
    <section class="sheet gpweek"><h2>Haftalık gelişim</h2><ol class="bgweek" aria-label="Son 7 gün">${W.bu.map(x => `<li class="${x.on ? 'on' : ''}${x.bugun ? ' now' : ''}"><i>${x.on ? '✓' : ''}</i>${x.ad}</li>`).join('')}</ol>
      <p class="small">Son 7 günde <b>${W.n} gün</b> çalıştın${W.once ? `, önceki 7 günde ${W.once} gün` : ''}. Toplam ${tum} / ${GK.topics.length} gramer konusu çalışıldı, ${ksPek(GK.topics)} konu pekişti.</p>
      ${exRow('🗓️', 'Bu haftanın önerisi', 'go:haftam', ON.length ? `${ON.filter(x => x.ok).length} / ${ON.length}` : '')}</section>
    ${zk.length ? `<div class="exlh">Geliştirilmesi gereken konular</div>${zk.map(gpZayif).join('')}` : ''}
    <div class="exlh">Devam et</div>
    ${exRow('🗺️', 'Öğrenme yolu', 'go:yol', P.lvl)}
    ${exRow('❔', 'Günün sorusu', 'go:gunsoru')}
    ${nx ? `<button class="exrow" data-act="hknext"><span class="e" aria-hidden="true">📖</span><span class="l"><span lang="de">${esc(nx.title)}</span><br><span class="muted small">Sıradaki hikâye · ${esc(nx.level)}</span></span>${CHEV}</button>` : ''}
    ${last ? `<a class="exrow" href="rehber.html?devam${esc(last.h)}"><span class="e" aria-hidden="true">🔖</span><span class="l">${esc(last.t)}<br><span class="muted small">Rehber'de kaldığın yer</span></span>${CHEV}</a>` : ''}
    <details class="how"><summary>Nasıl çalışmalıyım?</summary>
      <ol class="method">
        <li><span>Plandaki adımları sırayla yap. Süreleri <b>Ayarla</b> ile değiştirebilirsin.</span></li>
        <li><span>Almancayı <b>önce sesli söyle</b>, sonra cevabı aç ve dinleyip tekrar et.</span></li>
        <li><span>Bilmediğin kart az sonra yine gelir, bildiğin seyrekleşir.</span></li>
        <li><span><b>Seri</b> çalıştığın günleri, <b>plan</b> o günkü adımları sayar. Planın yarım kalsa da çalıştığın gün seriye eklenir.</span></li>
      </ol></details>`;
}
