// Yeni soru partisini bankaya ekler: node tools/soru_bankasi_ekle.js soru-bankasi/yeni/A1-parti1.txt
// Satır biçimi (| ile):
//   konu|altkonu|mc|soru|*doğru|yanlış|yanlış…|açıklama
//   konu|altkonu|gap|___ boşluklu soru|cevap/diğer kabul|açıklama
//   konu|altkonu|order|Türkçe cümle|Almanca cümle / diğer dizilim|açıklama
//   konu|altkonu|fix|hatalı Almanca cümle|düzeltilmiş cümle / diğer kabul|açıklama
//   konu|altkonu|don|Türkçe yönerge|kaynak Almanca cümle|dönüştürülmüş cümle / diğer kabul|açıklama
// Seviye müfredat konusundan alınır; kimlikler bankadaki en büyük kimlikten devam eder.
// Aynı dosya ikinci kez eklenmez (kaynak alanında dosya adı tutulur). Sonra: node tools/soru_bankasi_build.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), KD = path.join(ROOT, 'soru-bankasi', 'kaynak');
const file = process.argv[2]; if (!file) { console.error('Kullanım: node tools/soru_bankasi_ekle.js <dosya.txt>'); process.exit(1); }
const parti = path.basename(file, '.txt');
const K = (() => { const w = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'gramerkatalog.js'), 'utf8'))(w); return w.GRAMER_KATALOG; })();
const GK = Object.fromEntries(K.topics.map(t => [t.id, t]));
const ALT = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'soru-bankasi', 'konular.json'), 'utf8')).konular.map(k => k.id));
const banka = {}; let max = 0;
for (const f of fs.readdirSync(KD)) { const lv = f.replace('.json', ''); banka[lv] = JSON.parse(fs.readFileSync(path.join(KD, f), 'utf8')); for (const e of banka[lv]) max = Math.max(max, +e.id.slice(3)); }
max = Math.max(max, 3721); // silinen C2 soruları SB-03302 – SB-03721 idi (v111): bu kimlikler yeniden kullanılmaz, eski ilerleme yeni soruya geçmez
if (Object.values(banka).flat().some(e => e.parti === parti)) { console.error(parti + ' zaten eklenmiş.'); process.exit(1); }
const ORDER = ['id', 'lv', 'gk', 'alt', 'tip', 'zor', 'ithal', 'y', 'q', 'o', 'a', 'tr', 'acik', 'kaynak', 'parti', 'ders', 'rehber', 'hikaye', 'eski', 'ayni'];
const errs = [], yeni = [];
fs.readFileSync(path.resolve(file), 'utf8').split('\n').forEach((l, i) => {
  l = l.trim(); if (!l || l[0] === '#') return;
  const p = l.split('|'), [gk, alt, tip] = p, at = `${parti}:${i + 1}`;
  if (!GK[gk]) return errs.push(at + ' konu yok: ' + gk);
  if (alt && !ALT.has(alt)) return errs.push(at + ' alt konu yok: ' + alt);
  const e = { lv: GK[gk].lv, gk, tip, kaynak: 'yeni', parti };
  if (alt) e.alt = alt;
  if (tip === 'mc') { const o = p.slice(4, -1); if (p.length < 7 || o.filter(x => x[0] === '*').length !== 1) return errs.push(at + ' mc: tam bir doğru şık (*) gerekli');
    e.q = p[3]; e.o = o.map(x => x.replace(/^\*/, '')); e.a = [o.find(x => x[0] === '*').slice(1)]; e.acik = p[p.length - 1]; }
  else if (tip === 'gap') { if (p.length !== 6) return errs.push(at + ' gap: 6 alan gerekli'); e.q = p[3]; e.a = p[4].split('/'); e.acik = p[5]; }
  else if (tip === 'order') { if (p.length !== 6) return errs.push(at + ' order: 6 alan gerekli'); e.q = p[3]; e.a = p[4].split(' / '); e.acik = p[5]; }
  else if (tip === 'fix') { if (p.length !== 6) return errs.push(at + ' fix: 6 alan gerekli'); e.q = p[3]; e.a = p[4].split(' / '); e.acik = p[5];
    if (e.a.some(x => x.trim() === e.q.trim())) return errs.push(at + ' fix: hatalı cümle cevaplarla aynı olamaz'); }
  else if (tip === 'don') { if (p.length !== 7) return errs.push(at + ' don: 7 alan gerekli'); e.y = p[3]; e.q = p[4]; e.a = p[5].split(' / '); e.acik = p[6]; }
  else return errs.push(at + ' tip: ' + tip);
  e.zor = 2; // geçici; aşağıda tools/soru_zorluk.js bütün bankayı konu başına yeniden dengeler
  yeni.push(e);
});
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
for (const e of yeni) { e.id = 'SB-' + String(++max).padStart(5, '0'); (banka[e.lv] = banka[e.lv] || []).push(e); }
for (const [lv, L] of Object.entries(banka)) {
  if (!yeni.some(e => e.lv === lv)) continue;
  fs.writeFileSync(path.join(KD, lv + '.json'), '[\n' + L.map(e => JSON.stringify(Object.fromEntries(ORDER.filter(k => e[k] !== undefined).map(k => [k, e[k]])))).join(',\n') + '\n]\n');
}
require('./soru_zorluk').calistir();
console.log(`${parti}: ${yeni.length} soru eklendi (${yeni[0].id} – ${yeni[yeni.length - 1].id})`);
