// Mesleki Almanca ve hafıza kartları (Faz 5). Çalıştırma: node tests/meslek.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const html = rd('index.html'), cut = (a, b) => { const i = html.indexOf(a); assert.ok(i >= 0, a); return html.slice(i, html.indexOf(b, i)); };
const LS = {}, c = { S: { settings: {} }, document: { addEventListener() {} }, console, localStorage: { getItem: k => LS[k] || null, setItem: (k, v) => { LS[k] = String(v); } }, lsJSON: (k, d) => LS[k] ? JSON.parse(LS[k]) : d,
  toast() {}, render() {}, markAct() {}, save() {}, goalAdd() {}, speak() {}, $: () => ({}), tab: '' };
c.window = c; vm.createContext(c);
vm.runInContext([rd('rehber/woerter.js'), rd('ileri.js'), rd('kelimeek.js'), rd('tekrar.js'), rd('gramerkatalog.js'), rd('kilavuz.js'), cut('function hash(s)', '\n'), cut('function shuffle(a)', '\n'), cut('function normTok', '\n}') + '\n}', cut('const KEL = (', '\n/* Kelime destelerinin'), cut('const KIL = (', '\nconst KIL_ALL'), rd('bugun.js'),
  rd('meslekveri.js'), rd('meslek.js'), rd('hafizaveri.js'), rd('hafiza.js'), 'const MESLEK = mesKur(), HAFIZA = hafKur(); Object.assign(this, { MESLEK, HAFIZA, KEL, KILT, mesKelMap, mesOk, mesBul, hafKontrol, hafSec, hafDue, hafBasla, hafCevap, hafHik, T: () => hafT, ip: () => { hafT.ip = true; } });'].join('\n;\n'), c);
const { MESLEK: M, HAFIZA: H } = c, GK = new Set(c.GRAMER_KATALOG.topics.map(t => t.id)), LV = ['A1', 'A2', 'B1', 'B2'];
// Mesleki modüller
ok(M.map(m => m.ad).join() === 'Kargo ve posta,Lojistik,Restoran,Market,İnşaat,Sağlık,İş görüşmesi,Resmî kurumlar', 'istenen sekiz modül');
const kd = new Set(), de = new Map();
for (const m of M) { ok(m.gram.length >= 5 && m.gram.every(t => GK.has(t)), m.id + ': gramer konuları var'); ok(m.kil.length && m.kil.every(k => c.KILT[k]), m.id + ': cep kılavuzu durumu var');
  ok(m.k.length === 20 && m.s.length === 16 && m.d.length === 4, m.id + ': 20 kelime, 16 kalıp, 4 diyalog');
  ok(new Set(m.k.map(x => x.de)).size === m.k.length, m.id + ': kelime tekrarı yok');
  for (const lv of LV) { ok(m.d.filter(x => x.lv === lv).length === 1 && m.s.filter(x => x.lv === lv).length === 4 && m.k.filter(x => x.lv === lv).length === 5, `${m.id} ${lv}: içerik tam`); ok(m.gram.some(t => t.startsWith(lv)) , `${m.id} ${lv}: ilgili gramer`); }
  for (const x of [...m.k, ...m.s]) { ok(x.de && x.tr && !kd.has(x.k), x.k + ' dolu ve tekil'); kd.add(x.k); }
  for (const x of m.k) ok(!/^(der|die|das) /.test(x.de) || / .* /.test(x.de) || x.tip || /^die Annahme/.test(x.de), x.de + ': çoğul bilgisi');
  for (const x of m.s) { ok(/[.!?]$/.test(x.de) && /[.!?]$/.test(x.tr), x.k + ' noktalama'); ok(!de.has(x.de), 'aynı kalıp iki yerde: ' + x.de); de.set(x.de, 1); }
  for (const d of m.d) { ok(d.l.length >= 6 && d.rol.A && d.rol.B && 'AB'.includes(d.ben) && /^(CK|KC)$/.test(d.ses), d.id + ' tam'); d.l.forEach((l, i) => ok(l.de && l.tr && (!i || l.k !== d.l[i - 1].k), d.id + ':' + i + ' sıra değişiyor')); } }
const KILDE = new Set(rd('kilavuz.js').split('\n').map(l => l.split('|')[1])); for (const x of de.keys()) ok(!KILDE.has(x), 'cep kılavuzunda zaten var: ' + x);
for (const l of rd('meslekveri.js').split('\n')) { const p = l.split('|'); if (/^[AB][12]\|(der|die|das) \S+\|/.test(l)) ok(!c.mesKelMap.has(p[1]), p[1] + ' kelime listesinde var; yeniden yazılmamalı'); }
c.S.kil = { 'mes:kargo:k0': 1 }; c.S.mes = { d: { 'kargo:d0': 1 } }; ok(c.mesOk(M[0]).n === 2 && c.mesOk(M[0], 'A1').n === 2 && c.mesOk(M[0], 'A2').n === 0, 'ilerleme gerçek kayıtlardan');
// Hafıza kartları
const sat = rd('hafizaveri.js').match(/`([\s\S]*)`/)[1].trim().split('\n'); ok(H.length === sat.length && H.length >= 50, 'her kart kelime listesine bağlı: ' + H.length); ok(new Set(H.map(x => x.id)).size === H.length, 'kart tekrarı yok');
for (const x of H) { ok(x.pr && x.cag && x.em && x.hik && x.tr, x.de + ' dolu'); ok(/\*.+?\*/.test(x.hik) || x.de === 'teuer', x.de + ': çağrışım işaretli'); ok(/_.+?_/.test(x.hik), x.de + ': anlam işaretli'); ok(x.ex && x.ex[0] && x.ex[1], x.de + ': örnek cümle ve çeviri'); ok(!/[*_]/.test(x.hik.replace(/\*(.+?)\*/g, '').replace(/_(.+?)_/g, '')), x.de + ': işaretler kapalı'); }
ok(c.hafKontrol('die Tür', 'Die Tuer') === 'ok' && c.hafKontrol('die Tür', 'Tür') === 'art' && c.hafKontrol('die Tür', 'der Tür') === 'art' && c.hafKontrol('die Tür', 'die Tur') === 'no' && c.hafKontrol('kaufen', 'kaufen ') === 'ok' && c.hafKontrol('die Tür', 'die') === 'no', 'cevap denetimi');
ok(!c.hafSec().length, 'görülmemiş kart sorulmaz'); c.S.haf = Object.fromEntries(H.slice(0, 3).map(x => [x.id, 1])); c.hafBasla();
{ const T = c.T(), srs = () => c.lsJSON('wg.srs', {}), [a, b, d] = T.q; ok(T.n === 3, 'üç kart soruldu');
  c.hafCevap(a.de); ok(T.ok === 1 && srs()[a.id].box === 1, 'doğru cevap ortak takvimi ilerletti'); T.i++; T.r = null;
  c.ip(); c.hafCevap(b.de); ok(T.ok === 1 && !srs()[b.id] && T.q[3] === b, 'ipucuyla bilinen takvime yazılmaz, yeniden sorulur'); T.i++; T.r = null; T.ip = false;
  c.hafCevap(null); ok(srs()[d.id].box === 0 && T.q.length === 5, 'bilinmeyen sona eklendi'); T.i += 2; T.r = null; c.hafCevap(null); ok(T.q.length === 5, 'yeniden sorulan bir daha eklenmez'); ok(c.hafDue().some(x => x.id === d.id), 'yanlış kelime tekrar bekliyor'); }
// Bağlantılar ve dürüst etiketler
ok(!rd('menu.js').includes('hazırlanıyor') && !rd('kisisel.js').includes('hazırlanıyor'), 'hazırlanıyor notu kalmadı');
ok(/öğretmen/.test(rd('meslek.js').match(/MES_NOT = '(.+)'/)[1]) && /öğretmen/.test(rd('hafiza.js').match(/HAF_NOT = '(.+)'/)[1]), 'inceleme durumu yazıyor');
console.log('TAMAM', n, 'kontrol');
