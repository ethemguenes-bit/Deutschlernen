// Okuma kütüphanesi: okuma/*.json → okumaveri.js tutarlılığı, lisans kuralları, cevap anahtarı ve uygulama bağlantısı
const fs = require('fs'), path = require('path'), vm = require('vm'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { n++; if (!c) { console.error('✗ ' + m); process.exit(1); } };

const gen = ['okuma/A1.json', 'okuma/A2.json', 'okuma/B1.json', 'okumaveri.js', 'okuma/sources.json', 'okuma/licenses.json', 'okuma/validation-report.json', 'okuma/ATTRIBUTION.md'];
const before = gen.map(rd);
execFileSync('node', [path.join(ROOT, 'tools', 'okuma_yaz.js')], { stdio: 'pipe' });
execFileSync('node', [path.join(ROOT, 'tools', 'okuma_build.js')], { stdio: 'pipe' });
gen.forEach((f, i) => ok(rd(f) === before[i], f + ' güncel değil: node tools/okuma_yaz.js && node tools/okuma_build.js'));

try { execFileSync('python3', ['-I', path.join(ROOT, 'okuma', 'validate.py')], { stdio: 'pipe' }); ok(true, ''); }
catch (e) { if (e.code === 'ENOENT' || /No module named/.test(String(e.stderr))) console.log('(JSON Schema denetimi atlandı: python3/jsonschema yok)'); else ok(false, 'JSON Schema: ' + e.stdout); }

const ctx = { window: {} }; vm.runInNewContext(rd('okumaveri.js'), ctx); const T = ctx.window.OKUMA_TEXTS;
ok(Array.isArray(T) && T.length >= 15, 'en az 15 metin');
for (const lv of ['A1', 'A2', 'B1']) ok(T.filter(t => t.lv === lv).length >= 5, lv + ': en az 5 metin');
const kaynak = fs.readdirSync(path.join(ROOT, 'okuma', 'kaynak')).filter(f => /^OK-.*\.txt$/.test(f));
for (const f of kaynak) ok(T.some(t => t.id + '.txt' === f), f + ': okumaveri.js içinde');
const P = (() => { const c = { window: {} }; vm.runInNewContext(rd('hikayepilot.js'), c); return c.window.PILOT_STORIES; })();
const ids = new Set(P.map(p => p.id)); for (const t of T) ok(!ids.has(t.id), t.id + ': pilot hikâye kimliğiyle çakışıyor');

for (const t of T) {
  const id = t.id;
  ok(t.ct === 'okuma' && t.ty && t.cat && t.note, id + ': tür/kategori/not');
  ok(['acik-lisans-uyarlama', 'kamu-mali-uyarlama', 'ozgun-ai'].includes(t.og), id + ': köken');
  ok(t.s.every(x => x.length === 3 && x.every(Boolean)), id + ': cümle + çeviri + analiz');
  ok(t.v.length >= 8 && t.v.every(x => x[0] && x[2] && x[3]), id + ': kelime + örnek cümle');
  ok(t.m.length >= 3 && t.m.every(x => x[1] && x[3] && x[4]), id + ': çağrışım + okunuş + ses benzerliği');
  ok(t.p.length === 3, id + ': 3 konuşma sorusu');
  const g = { oku: 0, kelime: 0, gramer: 0 };
  for (const e of t.x) {
    g[e.grp]++;
    ok(!e.sb, id + ' ' + e.id + ': okuma soruları soru bankasına bağlı değil');
    ok(e.why, id + ' ' + e.id + ': Türkçe açıklama');
    if (e.ty === 'multiple_choice') ok(e.o.includes(e.a) && new Set(e.o).size === e.o.length, id + ' ' + e.id + ': cevap seçeneklerde');
    else if (e.ty === 'true_false') ok(typeof e.b === 'boolean', id + ' ' + e.id + ': doğru/yanlış');
    else if (e.ty === 'gap_fill') ok(e.q.split('___').length === 2 && e.acc.includes(e.a), id + ' ' + e.id + ': boşluk + kabul edilen cevap');
    else ok(false, id + ' ' + e.id + ': bilinmeyen tür');
    for (const i of e.ev || []) ok(i >= 0 && i < t.s.length, id + ' ' + e.id + ': kanıt cümlesi');
    if (e.grp === 'oku') ok((e.ev || []).length > 0, id + ' ' + e.id + ': okuma sorusunda kanıt');
  }
  ok(g.oku === 5 && g.kelime === 5 && g.gramer === 5, id + ': 5 + 5 + 5 alıştırma');
  const L = t.lic;
  if (t.og === 'ozgun-ai') ok(!L.url && !L.author && L.mods.length === 0, id + ': özgün metinde uydurma kaynak yok');
  else {
    ok(L.url && L.author && L.license && L.licUrl && /^\d{4}-\d\d-\d\d$/.test(L.on) && L.mods.length, id + ': kaynak, yazar, lisans, tarih, değişiklikler');
    ok(!/NC|ND/.test(L.license), id + ': NC/ND lisans yok');
    ok(!/goethe|telc|hueber|klett|deutsche welle/i.test(L.pub + L.url), id + ': yasaklı yayıncı yok');
    if (L.license === 'CC BY-SA 4.0') ok(L.lic === 'CC BY-SA 4.0', id + ': CC BY-SA uyarlaması aynı lisansla');
  }
}
const rep = JSON.parse(rd('okuma/validation-report.json'));
ok(rep.errors.length === 0 && rep.totals.questions === T.length * 15, 'doğrulama raporu: hata yok, metin başına 15 soru');
const att = rd('okuma/ATTRIBUTION.md'); for (const t of T) ok(att.includes(t.id), t.id + ': ATTRIBUTION kaydı');

// Uygulama bağlantısı
const html = rd('index.html'), sw = rd('sw.js'), ver = (html.match(/APP_VER\s*=\s*'v?(\d+)/) || [])[1];
ok(new RegExp(`<script src="hikayedizin\\.js\\?v=${ver}"></script>`).test(html) && !/<script src="(okumaveri|hikayepilot)\.js/.test(html) && /\['hikayepilot\.js', 'okumaveri\.js'\]\[st\.dosya\]/.test(html), 'açılışta yalnız dizin; metin dosyası hikâye açılınca yükleniyor');
{ const c = { window: {} }; vm.runInNewContext(rd('hikayedizin.js'), c); const D = c.window.HIKAYE_DIZIN, H = [...P.map(p => [p, 0]), ...T.map(p => [p, 1])]; ok(D.length === H.length, 'dizin uzunluğu'); H.forEach(([p, i], k) => ok(D[k][0] === p.id && D[k][1] === p.lv && D[k][2] === p.t && D[k][4] === p.cat && D[k][7] === p.v.length && D[k][8] === i, p.id + ': dizin metinle aynı')); }
ok(/window\.OKUMA_TEXTS/.test(html) && /function hkLicHtml/.test(html), 'hikâye listesi ve lisans kutusu bağlı');
ok(/id="hksel-\$\{k\}"/.test(html) && /hksel-cat/.test(html) && /hksel-ty/.test(html), 'kategori ve metin türü filtreleri');
ok(sw.includes("'./okumaveri.js'"), 'sw.js çevrimdışı listesinde okumaveri.js');
console.log('okuma:', n, 'denetim geçti');
