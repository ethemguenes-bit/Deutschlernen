// Gramer denetim dosyası: içerik eksiksiz ve değiştirilmeden aktarıldı mı? Çalıştırma: node tests/gramer-denetim.test.js
// Önce: node tools/gramer_denetim_olustur.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), D = f => JSON.parse(rd('denetim/' + f));
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const sade = o => Array.isArray(o) ? o.map(sade) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).filter(([k]) => !k.startsWith('_')).map(([k, v]) => [k, sade(v)])) : o;
const F = D('Satzheft_Gramer_Denetim_Dosyasi.json'), LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
ok(Buffer.from(rd('denetim/Satzheft_Gramer_Denetim_Dosyasi.json'), 'utf8').toString('utf8').includes('Präsens'), 'UTF-8 (ä, ğ korunuyor)');
// 1. tam dersler: kaynak dosyayla birebir
const dosyalar = fs.readdirSync(path.join(ROOT, 'gramer-katalog/dersler')).filter(f => f.endsWith('.json'));
const tam = LV.flatMap(l => F.seviyeler[l].tam_dersler);
ok(tam.length === dosyalar.length && tam.length === 144, '144 tam ders, her kaynak dosya var');
for (const t of tam) { const src = JSON.parse(rd(t._kaynak_dosya)); assert.deepStrictEqual(sade(t), src, t._denetim_kimligi + ' kaynakla aynı değil'); n++; ok(t.level === t._denetim_kimligi.slice(0, 2) && F.seviyeler[t.level].tam_dersler.includes(t), t._denetim_kimligi + ' doğru seviyede'); }
ok(F.seviyeler.C2 && F.seviyeler.C2.tam_dersler.length === 0, 'C2: konu yok, not var');
// 2. kısa dersler: index.html dizisiyle birebir (link düzenli ifadesi metin olarak)
const h = rd('index.html'), b = h.indexOf('const LESSONS = ['), e = h.indexOf('\n];', b) + 3;
const KISA = vm.runInNewContext('(' + h.slice(b + 16, e - 1) + ')').map(k => ({ ...k, ...(k.link ? { link: String(k.link) } : {}) }));
const kisa = LV.flatMap(l => F.seviyeler[l].kisa_dersler);
ok(kisa.length === KISA.length, 'bütün kısa dersler (' + KISA.length + ')');
for (const k of KISA) { const x = kisa.find(y => y._kayit_kimligi === k.id); assert.deepStrictEqual(sade(x), JSON.parse(JSON.stringify(k)), k.id + ' kısa ders kaynakla aynı değil'); n++; }
// 3. Wegweiser: rehber/*.js bloklarıyla birebir
const c = { window: {} }; c.window.window = c.window; vm.createContext(c);
for (const f of ['rehber/grammatik.js', 'rehber/b2.js', 'rehber/b2extra.js', 'rehber/c1.js', 'rehber/c1extra.js']) vm.runInContext(rd(f).replace(/^LESSONS\./gm, 'window.LESSONS.'), c);
const RH = c.window.LESSONS;
ok(F.wegweiser_anlatimlari.length === Object.keys(RH).length, 'bütün Wegweiser anlatımları (' + Object.keys(RH).length + ')');
for (const w of F.wegweiser_anlatimlari) { assert.deepStrictEqual(sade(w.bloklar), JSON.parse(JSON.stringify(RH[w._kayit_kimligi])), w._kayit_kimligi + ' Wegweiser kaynakla aynı değil'); n++; }
// kimlikler benzersiz
const ids = []; const topla = o => { if (Array.isArray(o)) o.forEach(topla); else if (o && typeof o === 'object') { if (o._denetim_kimligi) ids.push(o._denetim_kimligi); Object.values(o).forEach(topla); } };
topla(F.seviyeler); topla(F.wegweiser_anlatimlari);
ok(new Set(ids).size === ids.length, 'denetim kimlikleri benzersiz (' + ids.length + ')');
for (const t of tam) for (const x of t.examples) ok(x._denetim_kimligi && x.de && x.tr, x._denetim_kimligi + ' örnek: kimlik, Almanca, Türkçe');
// tekrarlar: her kimlik gerçekten var, her grupta aynı cümle en az iki kez
const idset = new Set(ids); for (const t of F.tekrarlar) { ok(t.adet >= 2 && t.adet === t.kimlikler.length, 'tekrar grubu ≥2'); for (const k of t.kimlikler) ok(idset.has(k.replace(/:(yanlis|dogru)$/, '')), k + ' tekrar kimliği var'); }
// seviye dosyaları: ana dosyadaki içeriğin aynısı
for (const l of LV) { const S = D(`Satzheft_Gramer_Denetim_${l}.json`); assert.deepStrictEqual(S.tam_dersler, F.seviyeler[l].tam_dersler, l + ' dosyası'); assert.deepStrictEqual(S.kisa_dersler, F.seviyeler[l].kisa_dersler, l + ' kısa'); ok(S.denetim_talimati.kriterler.length === 10, l + ' dosyasında 10 kriter'); }
assert.deepStrictEqual(D('Satzheft_Gramer_Denetim_Wegweiser.json').wegweiser_anlatimlari, F.wegweiser_anlatimlari); n++;
// sayılar raporu tutarlı
const s = F.meta.sayilar; ok(s.tam_dersler_toplam.konu === 144 && s.tam_dersler_toplam.ornek_cumle === tam.reduce((a, t) => a + t.examples.length, 0), 'sayılar raporu tutarlı');
ok(F.denetim_talimati.kriterler.length === 10 && /insan uzman tarafından incelenmemiştir/.test(F.denetim_talimati.baglam), 'talimat: 10 kriter, inceleme yapılmadığı yazıyor');
console.log(n + ' kontrol · Bütün testler geçti');
