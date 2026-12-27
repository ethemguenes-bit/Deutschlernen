// Yapay zekâ konuşma öğretmeni (Faz 6): sunucu çekirdeği, sınırlar, gizlilik, uygulamanın kapalı durumu. Ağ ve anahtar gerekmez.
// Çalıştırma: node tests/ogretmen.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert'), { createHash } = require('crypto'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), SU = path.join(ROOT, 'sunucu/ogretmen/src/');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
(async () => {
  const C = await import(SU + 'cekirdek.js'), Y = await import(SU + 'sayac.js'), I = await import(SU + 'istem.js'), { KONULAR } = await import(SU + 'konular.js');
  const w = {}; w.window = w; vm.runInNewContext(rd('gramerkatalog.js'), w);
  ok(KONULAR === w.GRAMER_KATALOG.topics.map(t => `${t.id} ${t.de}`).join('\n'), 'sunucudaki konu listesi katalogla aynı (npm run konular)');
  // Depoda anahtar yok
  const dosya = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '*.js', '*.mjs', '*.json', '*.jsonc', '*.html', '*.md', '*.yml'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(f => f && fs.existsSync(path.join(ROOT, f)));
  ok(dosya.includes('ogretmen.js') && dosya.includes('sunucu/ogretmen/src/index.js'), 'dosyalar tarandı'); for (const f of dosya) ok(!/sk-ant-[a-z0-9]/i.test(rd(f)), f + ': anahtar yok');
  ok(!/api\.anthropic\.com|x-api-key/i.test(rd('ogretmen.js') + rd('index.html')), 'uygulama modele doğrudan bağlanmıyor');
  // Ortam
  const KOD = '0a1b2c3d-0a1b2c3d-0a1b2c3d-0a1b2c3d', env = { ANTHROPIC_API_KEY: 'deneme', MODEL: 'deneme-modeli', FIYAT_GIRDI: '4', FIYAT_CIKTI: '20', GUNLUK_MESAJ: '3', AYLIK_BUTCE_USD: '5', IZINLI_KAYNAK: 'https://ornek.de', KODLAR: JSON.stringify({ ayse: createHash('sha256').update(KOD).digest('hex') }) };
  const iyi = { degerlendirme: 'hata', duzeltilmis_de: 'Ich habe einen Hund.', aciklama_tr: 'Akkusativ.', konu: 'A1-12', cevap_de: 'Schön! Wie heißt er? Wie alt ist er?', cevap_tr: 'Güzel! Adı ne? Kaç yaşında?' };
  const kur = (o = {}) => { const m = {}, depo = { get: async k => m[k] && JSON.parse(JSON.stringify(m[k])), put: async (k, v) => { m[k] = v; } }, say = { p: [] }; return { m, say, dis: { sayac: { ayir: x => Y.ayir(depo, x), kapat: x => Y.kapat(depo, x), kalan: x => Y.kalan(depo, x) }, cagir: async p => { say.p.push(p); if (o.at) throw o.at; return { stop_reason: 'end_turn', usage: { input_tokens: 1000, output_tokens: 300 }, content: [{ type: 'thinking', thinking: '' }, { type: 'text', text: JSON.stringify(iyi) }], ...o.c }; } } }; };
  const git = async (k, g, x = {}) => { const r = await C.isle(new Request('https://s' + (x.yol || '/konus'), { method: x.m || 'POST', headers: { origin: x.o || 'https://ornek.de', ...(x.kod === null ? {} : { authorization: 'Bearer ' + (x.kod || KOD) }) }, ...((x.m || 'POST') === 'POST' ? { body: JSON.stringify(g) } : {}) }), x.env || env, k.dis); return { s: r.status, o: r.status === 204 ? null : await r.json(), h: r.headers }; };
  const G = (...t) => ({ seviye: 'A1', senaryo: 'tanis', gecmis: t.map((x, i) => ({ r: i % 2 ? 'b' : 'o', t: x })) });
  // Erişim
  let k = kur(); ok((await git(k, G(), { o: 'https://kotu.de' })).s === 403, 'başka site reddedilir'); ok((await git(k, G(), { kod: null })).s === 401 && (await git(k, G(), { kod: KOD.replace('0a', '0b') })).s === 401, 'kodsuz ve yanlış kod reddedilir');
  ok((await git(k, null, { m: 'OPTIONS', kod: null })).s === 204, 'ön istek'); ok((await git(k, G(), { o: 'http://127.0.0.1:43211' })).s === 200, 'Android uygulaması'); ok((await git(k, G(), { o: 'http://127.0.0.1.kotu.de' })).s === 403, 'benzer adres reddedilir');
  for (const a of ['ANTHROPIC_API_KEY', 'MODEL', 'FIYAT_GIRDI', 'KODLAR', 'AYLIK_BUTCE_USD']) ok((await git(k, G(), { env: { ...env, [a]: '' } })).o.hata === 'kurulum', a + ' yoksa çalışmaz');
  // Girdi denetimi: model çağrılmaz
  k = kur(); for (const g of [null, {}, { ...G(), seviye: 'C2' }, { ...G(), senaryo: 'x' }, { ...G(), senaryo: 'hata' }, G('Hallo'), G('Hallo', 'a'.repeat(501)), G('Hallo', ' '), { ...G(), gecmis: Array.from({ length: 26 }, (_, i) => ({ r: i % 2 ? 'b' : 'o', t: 'x' })) }, { ...G(), gecmis: [{ r: 'system', t: 'x' }, { r: 'b', t: 'y' }] }]) ok((await git(k, g)).s === 400, 'geçersiz istek: ' + JSON.stringify(g).slice(0, 60)); ok(!k.say.p.length && !k.m.ay, 'geçersiz istek ücret doğurmaz');
  // Normal akış
  k = kur(); let r = await git(k, G()); ok(r.o.durum === 'ilk' && !r.o.duzelt && r.o.kalan === 2, 'ilk yanıtta düzeltme yok'); ok(r.o.de === 'Schön! Wie heißt er?' && r.o.tr === 'Güzel! Adı ne?', 'bir seferde bir soru');
  r = await git(k, { ...G('Hallo! Hast du ein Haustier?', 'Ich habe ein Hund.'), senaryo: 'hata', zayif: ['A1-12', 'X', 'A1-12'] }); ok(r.o.durum === 'hata' && r.o.konu === 'A1-12' && r.o.neden && r.h.get('cache-control') === 'no-store', 'düzeltme, neden ve konu'); { const p = k.say.p[1]; ok(p.messages.map(x => x.role).join() === 'user,assistant,user' && /A1-12$/.test(p.system[1].text) && p.model === 'deneme-modeli', 'istek kuruldu'); ok(!JSON.stringify(p).includes('ayse'), 'takma ad modele gitmez'); ok(p.system[0].text === k.say.p[0].system[0].text, 'sabit bölüm değişmiyor'); }
  ok(k.m.ay.mikro === 2 * (1000 * 4 + 300 * 20), 'gerçek ücret yazıldı: ' + k.m.ay.mikro); ok(!/Hund|Hallo/.test(JSON.stringify(k.m)), 'konuşma metni saklanmaz');
  await git(k, G()); ok((await git(k, G())).o.hata === 'gunluk' && k.say.p.length === 3, 'günlük sınır'); ok((await git(k, null, { yol: '/durum', m: 'GET' })).o.kalan === 0, 'durum: kalan 0');
  // Bütçe: olabilecek en yüksek ücret sığmıyorsa çağrı yapılmaz
  k = kur(); ok((await git(k, G(), { env: { ...env, AYLIK_BUTCE_USD: '0.1' } })).o.hata === 'butce' && !k.say.p.length, 'bütçe tavanı çağrıdan önce'); { const p = C.istemKur(C.denetle(G()), C.ayarOku(env)); for (const yedek of ['', 'default']) { const a = { ...C.ayarOku(env), yedek }, b = Buffer.byteLength(JSON.stringify(p)); const it = { cache_creation_input_tokens: b, output_tokens: p.max_tokens }; ok(C.enCokUcret(p, a) >= C.gercekUcret(yedek ? { iterations: [{ type: 'message', ...it }, { type: 'fallback_message', ...it }] } : it, a), 'ayrılan tutar her durumda yeter ' + yedek); } }
  { const k2 = kur(), e2 = { ...env, GUNLUK_MESAJ: '1000', AYLIK_BUTCE_USD: '1' }; let red = 0; for (let i = 0; i < 200; i++) if ((await git(k2, G(), { env: e2 })).o.hata === 'butce') red++; ok(red > 0 && k2.m.ay.mikro <= 1e6, 'tavan aşılmadı'); }
  // Hatalar
  k = kur({ at: new C.ModelHatasi('mesgul', true) }); ok((await git(k, G())).o.hata === 'mesgul' && k.m.ay.mikro === 0 && k.m.gun.n.ayse === 0, 'ücretsiz hata: hak ve bütçe geri');
  k = kur({ at: new Error('zaman aşımı') }); ok((await git(k, G())).o.hata === 'baglanti' && k.m.ay.mikro > 0, 'belirsiz hata: ayrılan tutar harcanmış sayılır');
  for (const [c, h] of [[{ stop_reason: 'refusal', content: [] }, 'ret'], [{ stop_reason: 'max_tokens' }, 'bicim'], [{ stop_reason: 'schema_enforcement_failed' }, 'bicim'], [{ content: [{ type: 'text', text: '{"cevap_de":1}' }] }, 'bicim'], [{ content: [{ type: 'text', text: '{"a' }] }, 'bicim']]) ok((await git(kur({ c }), G())).o.hata === h, h);
  ok(C.yanitOku(JSON.stringify({ ...iyi, konu: 'Z9-99' })).konu === '' && C.yanitOku(JSON.stringify({ ...iyi, degerlendirme: 'dogru' })).duzelt === '' && C.yanitOku(JSON.stringify({ ...iyi, duzeltilmis_de: '' })).durum === 'dogru', 'uydurma konu ve gerekçesiz yanlış gösterilmez');
  // Gün ve ay değişimi
  { const m = {}, d = { get: async x => m[x], put: async (x, v) => { m[x] = v; } }, o = { ad: 'a', mikro: 10, gunlukMesaj: 1, butceMikro: 10 }, T = Date.UTC(2027, 0, 31, 12); ok(!(await Y.ayir(d, { ...o, t: T })).hata && (await Y.ayir(d, { ...o, t: T })).hata === 'gunluk' && !(await Y.ayir(d, { ...o, t: T + 864e5 })).hata, 'yeni gün ve ay sıfırlar'); }
  // Uygulama: sunucu adresi yokken görünmez; varsa https
  const adres = rd('ogretmen.js').match(/^const OGR_SUNUCU = '(.*)';$/m)[1]; ok(adres === '' || /^https:\/\//.test(adres), 'sunucu adresi boş ya da https');
  const menu = ac => vm.runInNewContext((ac === undefined ? '' : `const OGR_ACIK=${ac};`) + rd('menu.js') + ';MENU.flatMap(m=>m.items).some(x=>x[0]==="ogretmen")', { tab: '', learnSub: '' }); ok(!menu(false) && !menu() && menu(true), 'menüde yalnız sunucu varken');
  ok(/headers\.has\('authorization'\)\) return;/.test(rd('sw.js')), 'sunucu yanıtı önbelleğe girmez'); ok(!/ogretmen/.test(rd('index.html').match(/const EXTRA_KEY = .*/)[0]), 'erişim kodu yedeğe girmez'); ok(I.SENARYO.length === 10 && new Set(I.SENARYO.map(s => s[0])).size === 10, 'on durum');
  console.log(n, 'kontrol · Bütün testler geçti');
})().catch(e => { console.error(e); process.exit(1); });
