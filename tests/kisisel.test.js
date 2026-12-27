// Hata defteri, konu durumu, seviye testi, haftalık öneri, rozetler (Faz 4). Çalıştırma: node tests/kisisel.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; }, J = x => JSON.stringify(x);
let now = new Date(2027, 0, 13, 12).getTime(); // çarşamba
class FD extends Date { constructor(...a) { super(...(a.length ? a : [now])); } static now() { return now; } }
const html = rd('index.html'), cut = (a, b) => { const i = html.indexOf(a); assert.ok(i >= 0, a); return html.slice(i, html.indexOf(b, i)); };
const LS = {}, c = { S: { settings: {}, days: {}, updatedAt: 0 }, Date: FD, localStorage: { getItem: k => k in LS ? LS[k] : null, setItem: (k, v) => { LS[k] = String(v); }, removeItem: k => { delete LS[k]; } }, document: { addEventListener() {} }, esc: x => x,
  lsJSON: (k, d) => LS[k] ? JSON.parse(LS[k]) : d, dayKey: (t = now) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; },
  bgPlan: () => ({ lvl: 'A1', min: 15, on: '' }), STORIES: [], storyStat: () => null, sectionStats: () => ({ kelime: { n: 0 } }), render() {}, save() { c.S.updatedAt++; }, goalAdd() {}, $: s => s === '#main' ? {} : null, tab: '', sess: null, quiz: null, toast() {}, gkFromT: null, gpPlan: () => ({ z: '' }), lessonStat: id => (c.S.lessons || {})[id] || null, markAct() {}, APP_VER: 'v0' };
c.window = c; vm.createContext(c);
const js = [cut('function hash(s)', '\n'), (html.match(/^.*qWords = .*$|^function qWords.*$/m) || [''])[0], cut('function shuffle(a)', '\n'), rd('tekrar.js'), rd('gramerkatalog.js'), "const GK = GRAMER_KATALOG, GK_BY = Object.fromEntries(GK.topics.map(t => [t.id, t])), GK_LV = ['A1','A2','B1','B2','C1'];", rd('sorudizin.js'), rd('sorubankasi.js'), rd('sorular.js'),
  cut('const gkCevap = id', '\nconst gkBadge'), 'const gkTekrarIds = () => [], gpSoruN = () => soruTekrar().length;', cut('const gkFiil = L =>', '\nconst gkZset'), 'const gkLes = id => (window.GRAMER_DERSLER || {})[id] || null;', rd('hata.js'), rd('kisisel.js'),
  'Object.assign(this,{HD_KAT,HD_GK,GK,hdYaz,hdAcik,hdSay,hdItiraz,hdKatBul,hdBilgi,soruBasla,soruCevap,soruIleri,soruItiraz,soruMap,soruGk,soruKaydet,soruYanlis,ksDurum,ksKalan,ksHaftaOzet,ksOneriKur,ksOneri,ksOneriler,ksHedefIs,KS_HEDEF,tsSec,tsSonra,tsSeviye,tsBasla,tsCevap,ksRozetler,ksUzunSeri,gsSoru,gsMetin,konuDurum,T:()=>soruT,TS:()=>ts});'].join('\n;');
vm.runInContext(js, c);
const reset = () => { c.S = { settings: {}, days: {}, updatedAt: c.S.updatedAt + 1 }; for (const k in LS) delete LS[k]; };
// Kategoriler
ok(J(c.HD_KAT.map(x => x[2])) === J(['Dativ ve Akkusativ', 'Artikel', 'Fiil çekimi', 'Cümle sırası', 'Bağlaçlar', 'Edatlar', 'Kelime seçimi', 'Yazım']), 'sekiz kategori');
for (const t of c.GK.topics) ok(c.HD_GK[t.id], t.id + ' kategorisi var'); ok(Object.keys(c.HD_GK).length === 144 && rd('hata.js').match(/[A-C][12]-\d\d/g).length === 144, 'her konu bir kez');
ok(c.hdKatBul('A2-21', 'kur') === 'sira' && c.hdKatBul('A2-21', 'sec') === 'baglac' && c.hdKatBul('A2-21', 'yaz', true) === 'yazim', 'sıralama ve yazım konudan önce gelir');
// Bankada yanlış cevap: kayıt, benzer soru, düzeltme
const Q = id => c.soruMap()[id], coz = d => { const T = c.T(), q = Q(T.ids[T.i]); if (q.t === 'sec') c.soruCevap(T.opts.findIndex(o => (o === q.a[0]) === d)); else if (q.t === 'kur') { const w = q.a[0].replace(/[.,!?]/g, ' ').split(/\s+/).filter(Boolean); T.built = d ? [] : T.opts.map((_, i) => T.opts.length - 1 - i); /* karışık sıra arada bir doğru cümleyi verir: o zaman son iki kelime yer değiştirir */ const tm = x => x.replace(/[.,!?]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase(); if (!d && q.a.some(a => tm(a) === tm(T.built.map(i => T.opts[i]).join(' ')))) T.built.push(T.built.splice(-2, 1)[0]); if (d) for (const x of w) T.built.push(T.opts.findIndex((o, i) => !T.built.includes(i) && o.replace(/[.,!?]/g, '') === x)); c.soruCevap(); } else c.soruCevap(d ? q.a[0] : 'Xyz falsch'); return q; };
c.soruBasla('gk:A1-12'); { const T = c.T(), n0 = T.ids.length, q = coz(false), e = c.S.hata[q.id];
  ok(e && e.v && e.k && c.S.soru[q.id].s === 0 && c.S.soru[q.id].d, 'yanlış cevap metniyle kaydedildi ve takvime girdi');
  ok(c.hdAcik().length === 1 && c.hdAcik()[0].gk === 'A1-12', 'açık yanlış listesinde');
  const b = c.hdBilgi(q.id); ok(b.a && b.n && b.q, 'doğrusu, nedeni ve soru metni');
  ok(T.ids[1] !== q.id && Q(T.ids[1]).gk === 'A1-12' && new Set(T.ids).size === T.ids.length && T.ids.length <= n0 + 1, 'sırada aynı konudan farklı soru');
  c.soruKaydet(q.id, true); ok(!c.hdAcik().length && c.S.hata[q.id].ok, 'doğru çözünce listeden çıkar, düzeltildi sayılır'); }
// Test sonuna kadar yanlış: ek soru sayısı sınırlı, puan yalnız asıl sorulardan
reset(); c.soruBasla('gk:A1-12'); { const T = c.T(), n0 = T.ids.length; let g = 0; while (T.i < T.ids.length && g++ < 99) { coz(false); c.soruIleri(); } ok(T.ids.length <= n0 + 5 && T.ben.length <= 5 && T.ids.length - T.ben.length === n0, 'en çok 5 ek soru'); ok(T.ok === 0 && T.wrong.length === T.ids.length, 'hepsi yanlış sayıldı'); }
reset(); for (const w of ['mix']) { c.soruBasla('gk:A1-05'); const T = c.T(); while (T.i < T.ids.length) { coz(true); assert.ok(T.dogru, T.ids[T.i]); c.soruIleri(); } ok(T.ok === T.ids.length && !T.ben.length && !Object.keys(c.S.hata || {}).length, 'hepsi doğru: ek soru ve hata kaydı yok'); }
// İtiraz: kayıt eski hâline döner
{ reset(); const id = c.soruGk('A1-12').concat(c.soruGk('A2-21')).find(x => Q(x) && (Q(x).t === 'yaz' || Q(x).t === 'don')); c.S.soru = { [id]: { k: 3, w: 0, s: 1, t: 5 } }; const eski = J(c.S.soru[id]);
  c.soruBasla('gk:' + Q(id).gk); const T = c.T(); T.ids = [id]; T.i = 0; T.done = false; T.not = ''; c.soruCevap('ganz anders'); ok(c.S.soru[id].s === 0 && T.ids.length === 2, 'önce yanlış');
  c.soruItiraz(); ok(J(c.S.soru[id]) === eski && c.hdItiraz()[0] === id && !c.hdAcik().length && !T.wrong.length && T.ids.length === 1, 'itiraz: kayıt geri alındı, açık yanlış değil, ek soru kaldırıldı'); c.soruKaydet(id, true); ok(!c.hdItiraz().length, 'sonra doğru çözülünce itiraz kalkar'); }
// En çok 300 kayıt; önce düzeltilenler silinir
{ reset(); const ids = c.GK.topics.flatMap(t => c.soruGk(t.id)).slice(0, 310); c.hdYaz(ids[0], false, { v: 'a' }); for (const x of ids.slice(1, 11)) { c.hdYaz(x, false, { v: 'b' }); c.hdYaz(x, true); } for (const x of ids.slice(11)) c.hdYaz(x, false, { v: 'c' }); const H = c.S.hata; ok(Object.keys(H).length === 300 && H[ids[0]] && !H[ids[1]], 'en çok 300 kayıt'); }
// Konu durumu
{ reset(); const t = c.GK.topics.find(x => x.id === 'A1-12'), t2 = c.GK.topics.find(x => x.ders.length), g = c.soruGk('A1-12'); ok(c.ksDurum(t) === 'yok', 'yeni');
  c.S.lessons = { [t2.ders[0]]: { score: 4 } }; c.save(); ok(c.ksDurum(t2) === 'cal', 'eski "tamam" kaydı çalışıldı olarak kalır'); c.S.lessons = {};
  c.S.gkd = { 'A1-12': { r: Object.fromEntries(Array.from({ length: 12 }, (_, i) => ['A1-12-Q' + (10 + i), 0])), done: true } }; c.save(); ok(c.ksDurum(t) === 'zay', 'hepsi yanlışsa ders bitse de "tekrar et"');
  for (const k in c.S.gkd['A1-12'].r) c.S.gkd['A1-12'].r[k] = 1; c.save(); ok(c.ksDurum(t) === 'pek' && /pekişti/.test(c.ksKalan(t)), 'bitti, 12 cevap, hepsi doğru: pekişti');
  c.S.gkd['A1-12'].r = { a: 1, b: 1, c: 1, d: 2 }; c.save(); ok(c.ksDurum(t) === 'cal' && c.konuDurum()[0].n === 3 && /7 farklı soru/.test(c.ksKalan(t)), 'az cevap: çalışıldı; itiraz edilen cevap sayılmaz'); ok(g.length >= 10, 'pekiştirmeye yetecek soru'); }
for (const t of c.GK.topics) ok(c.soruGk(t.id).length >= 10, t.id + ' pekişme ölçüsüne ulaşılabilir');
// Seviye testi
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) for (let i = 0; i < 20; i++) { const s = c.tsSec(lv); assert.ok(s.length === 5 && new Set(s.map(x => c.SB_GK ? x : Q(x).gk)).size === 5 && s.every(x => Q(x).k && c.SORU_BANKASI[x].lv === lv && c.SORU_BANKASI[x].tip === 'mc'), lv); n++; }
ok(c.tsSonra({ A1: 5 }, 'A1') === 'A2' && c.tsSonra({ A1: 3 }, 'A1') === '' && c.tsSonra({ B1: 1 }, 'B1') === 'A2' && c.tsSonra({ B1: 1, A2: 5 }, 'A2') === '' && c.tsSonra({ C1: 5 }, 'C1') === '' && c.tsSonra({ A1: 0 }, 'A1') === '', 'seviye geçişleri');
ok(c.tsSeviye({ B1: 1, A2: 5 }) === 'B1' && c.tsSeviye({ A1: 5, A2: 3 }) === 'A2' && c.tsSeviye({ A1: 1 }) === 'A1' && c.tsSeviye({ B2: 5, C1: 5 }) === 'C1' && c.tsSeviye({ B1: 2, A2: 3 }) === 'A2', 'önerilen seviye');
{ reset(); c.tsBasla('A1'); let g = 0; while (!c.TS().son && g++ < 60) c.tsCevap(c.TS().o.indexOf(Q(c.TS().q[c.TS().i]).a[0])); ok(g === 25 && c.S.tespit.lv === 'C1' && !c.S.soru && !c.S.hata, 'hep doğru: 25 soru, C1; tekrar ve hata kaydı değişmez');
  c.tsBasla('B1'); g = 0; while (!c.TS().son && g++ < 60) c.tsCevap(-1); ok(g === 15 && c.S.tespit.lv === 'A1' && c.S.tespit.v.every(x => !x[1]), 'hep bilmiyorum: A1\'e iner'); }
// Haftalık öneri
{ const o = c.ksOneriKur({ lv: 'A1', hedef: ['dtz', 'is', 'konus', 'telc'], once: 6, bek: 3, zayif: ['A1-12', 'A1-13', 'A1-14'], ders: ['A1-20', 'A1-21'], kat: ['hal', 7], w: 3 }); ok(o[0].h === 6 && o.filter(x => x.k === 'zayif').length === 2 && o.filter(x => x.k === 'ders').length === 1 && o.find(x => x.k === 'kat').h === 3 && o.filter(x => x.k === 'hedef').length === 3, 'geçmişe göre öneri');
  ok(c.ksOneriKur({ lv: 'A1', hedef: [], once: 0, bek: 0, zayif: [], ders: ['A1-01', 'A1-02'], kat: null, w: 1 }).map(x => x.k).join() === 'gun,ders,ders', 'yeni kullanıcı: 3 gün ve iki ders');
  reset(); const a = J(c.ksOneri()); c.S.gkd = { 'A1-01': { r: {}, done: true } }; ok(J(c.ksOneri()) === a && c.ksOneriler().find(x => x.alt.includes('A1-01')).ok, 'hafta içinde sabit, bitince işaretlenir'); now += 7 * 864e5; ok(J(c.ksOneri()) !== a, 'yeni haftada yenilenir'); now -= 7 * 864e5;
  const ekran = new Set([...html.matchAll(/tab === '([a-z0-9]+)'/g)].map(m => m[1]));
  for (const [k] of c.KS_HEDEF) for (const lv of ['A1', 'B1', 'B2', 'C1']) for (let w = 0; w < 4; w++) { const [ad, yer] = c.ksHedefIs(k, lv, w), [t, x] = yer.split(/:(.+)/); ok(ad && (t === 'go' ? ekran.has(x) : t === 'act' ? html.includes(`a === '${x}'`) : /#\/s\/(alltag|beruf)$/.test(x) && rd('rehber.html').includes(x.split('/').pop())), k + ' ' + lv + ' → ' + yer); } }
// Haftalık rapor ve seri
{ reset(); LS['satzheft.act'] = J({ '2027-01-10': 1, '2027-01-11': 1, '2027-01-12': 1, '2027-01-05': 1 }); c.soruKaydet(c.soruGk('A1-01')[0], true); c.soruKaydet(c.soruGk('A1-01')[1], false); const h = c.ksHaftaOzet(), g = c.ksHaftaOzet(1); ok(h.gun === 2 && h.c === 2 && h.d === 1 && h.t === 0 && g.gun === 2, 'hafta pazartesi başlar: 2 gün, 2 cevap, 1 doğru'); ok(c.ksUzunSeri() === 3, 'en uzun seri 3');
  const r = c.ksRozetler(); ok(r[0].ok && !r[1].ok && c.S.rozet.seri3, '3 gün rozeti'); LS['satzheft.act'] = '{}'; ok(c.ksRozetler()[0].ok, 'kazanılan rozet kaybolmaz'); }
// Günün sorusu
{ reset(); const p = c.gsSoru(), q = Q(p.id), m = c.gsMetin(q); ok(c.gsSoru().id === p.id && c.SORU_BANKASI[p.id].lv === 'A1' && m.includes(q.q) && !/doğru|cevap/i.test(m) && q.o.every(o => m.includes(o)), 'gün boyunca aynı soru; paylaşılan metinde cevap yok'); }
ok(/yedekUygula/.test(html) && /YEDEK = 'satzheft\.yedek'/.test(html) && !/EXTRA_KEY = .*yedek/.test(html), 'içe aktarmadan önce yedek; yedek yuvası dışa aktarılmaz');
console.log(n + ' kontrol · Bütün testler geçti');
