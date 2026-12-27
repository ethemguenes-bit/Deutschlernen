// Gramer dersleri bağımsız denetim dosyası: uygulamadaki bütün gramer anlatımlarını eksiksiz JSON'a çıkarır.
// Çalıştırma: node tools/gramer_denetim_olustur.js  →  denetim/Satzheft_Gramer_Denetim_Dosyasi.json (+ seviye dosyaları)
//
// Kaynaklar (içerik DEĞİŞTİRİLMEZ, yalnız okunur):
//   1. Tam dersler   : gramer-katalog/dersler/<ID>.json (144 konu, A1–C1)
//   2. Kısa dersler  : index.html içindeki const LESSONS = [...] dizisi
//   3. Wegweiser     : rehber/*.js içindeki LESSONS.<id> = [...] blokları (rehber.html anlatımları)
// Kural: her kaynak kayıt aynen korunur. Denetim için eklenen bütün alanlar "_" ile başlar
// (_denetim_kimligi, _kaynak_yolu, _tekrar, _ornekler, _quiz_sorulari). "_" ile başlayan alanlar silinince kayıt kaynağın aynısıdır
// (tests/gramer-denetim.test.js bunu denetler).
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'denetim');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const surum = ((rd('sw.js').match(/VERSION = '([^']+)'/) || [])[1] || '?').replace('satzheft-', '');
const pad = n => String(n + 1).padStart(2, '0');

// ---------- yükleme ----------
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
vm.runInContext(rd('gramerkatalog.js'), ctx); vm.runInContext(rd('sorubankasi.js'), ctx);
const KAT = ctx.window.GRAMER_KATALOG, SB = ctx.window.SORU_BANKASI;
const KAT_BY = Object.fromEntries(KAT.topics.map(t => [t.id, t]));

// 1. Tam dersler
const DERS_DIR = 'gramer-katalog/dersler';
// Giriş ve cümle şeması derlenmiş ders dosyalarından (kaynak: gramer-katalog/giris_sema.txt)
const gsW = { window: {} }; for (const l of ['a1', 'a2', 'b1', 'b2', 'c1']) require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, `gramerdersler_${l}.js`), 'utf8'), gsW);
const GS = gsW.window.GRAMER_DERSLER;
const tamDosyalar = fs.readdirSync(path.join(ROOT, DERS_DIR)).filter(f => /^[A-C][12]-\d+\.json$/.test(f)).sort();

// 2. Kısa dersler (index.html): dizi metni olduğu gibi değerlendirilir
const html = rd('index.html'), kdBas = html.indexOf('const LESSONS = ['), kdSon = html.indexOf('\n];', kdBas) + 3;
const kdSatir = html.slice(0, kdBas).split('\n').length;
const KISA = vm.runInNewContext('(' + html.slice(kdBas + 'const LESSONS = '.length, kdSon - 1) + ')');
const kdKayitSatiri = id => kdSatir + html.slice(kdBas, html.indexOf(`id: '${id}'`, kdBas)).split('\n').length - 1;

// 3. Wegweiser anlatımları (rehber.html yükleme sırasıyla)
const RH_DOSYA = ['rehber/grammatik.js', 'rehber/b2.js', 'rehber/b2extra.js', 'rehber/c1.js', 'rehber/c1extra.js'];
const rctx = { window: {} }; rctx.window.window = rctx.window; vm.createContext(rctx);
const rhKaynak = {};
for (const f of RH_DOSYA) { const s = rd(f); vm.runInContext(s.replace(/^LESSONS\./gm, 'window.LESSONS.'), rctx); for (const m of s.matchAll(/^LESSONS\.(\w+) = \[/gm)) rhKaynak[m[1]] = { dosya: f, satir: s.slice(0, m.index).split('\n').length + 1 }; }
const RH = rctx.window.LESSONS;
const rhHtml = rd('rehber.html'), SEC = {};
for (const m of rhHtml.matchAll(/\{ id: '(\w+)', lvl: '(\w+)', de: '([^']*)', tr: '([^']*)'/g)) SEC[m[1]] = { lvl: m[2], de: m[3], tr: m[4] };
const SEC_LV = { a: 'A1–B1', b2: 'B2', c1: 'C1' };

// ---------- yardımcılar ----------
const kopya = o => JSON.parse(JSON.stringify(o));
const cumleler = []; // tekrar denetimi: { id, de }
const not = (id, de) => { if (typeof de === 'string' && de.trim()) cumleler.push({ id, de }); };
const quizCoz = ids => (ids || []).map(id => { const e = SB[id]; return e ? { kimlik: id, soru: e.q, secenekler: e.o || [], cevap: e.a, aciklama: e.acik || '' } : { kimlik: id, eksik: true }; });

// ---------- 1. tam ders ----------
function tamDers(dosya) {
  const kaynak = JSON.parse(rd(DERS_DIR + '/' + dosya)), L = kopya(kaynak), id = L.id;
  const etiket = (dizi, ek, yol) => (L[dizi] || []).forEach((x, i) => { x._denetim_kimligi = `${id}-${ek}${pad(i)}`; x._kaynak_yolu = `/${yol || dizi}/${i}`; });
  etiket('rules', 'KR'); etiket('tables', 'TB'); etiket('examples', 'EX'); etiket('contrasts', 'CT'); etiket('commonErrors', 'ERR'); etiket('memoryAids', 'MA'); etiket('sourceRefs', 'SRC');
  (L.contrasts || []).forEach((c, i) => (c.items || []).forEach((it, j) => { it._denetim_kimligi = `${id}-CT${pad(i)}-${j + 1}`; it._kaynak_yolu = `/contrasts/${i}/items/${j}`; not(it._denetim_kimligi, it.de); }));
  for (const k of ['practice', 'production', 'review']) (L[k] || []).forEach((x, i) => { x._denetim_kimligi = x.id; x._kaynak_yolu = `/${k}/${i}`; });
  (L.examples || []).forEach(x => not(x._denetim_kimligi, x.de));
  (L.commonErrors || []).forEach(x => { not(x._denetim_kimligi + ':yanlis', x.wrong); not(x._denetim_kimligi + ':dogru', x.correct); });
  (L.production || []).forEach(x => not(x.id, x.sampleDe));
  (L.review || []).forEach(x => not(x.id, x.backDe));
  (L.practice || []).forEach(x => not(x.id, x.stemDe || x.sourceDe));
  return { _denetim_kimligi: id, _tur: 'tam_ders', _giris: GS[id].intro, _cumle_semasi: GS[id].schema, _kaynak_dosya: DERS_DIR + '/' + dosya, _kayit_kimligi: id,
    _katalog: KAT_BY[id] ? { alt_konular: KAT_BY[id].sub, on_kosullar: KAT_BY[id].pre, kisa_dersler: KAT_BY[id].ders, wegweiser: KAT_BY[id].rehber } : null, ...L };
}
// ---------- 2. kısa ders ----------
function kisaDers(K) {
  const L = kopya({ ...K, link: K.link ? String(K.link) : undefined }), id = 'KD:' + K.id;
  if (L.link === undefined) delete L.link; // link: uygulamada cümle eşleştirme düzenli ifadesi (metin olarak korunur)
  L._ornekler = (K.ex || []).map(([de, tr], i) => { const k = `${id}-EX${pad(i)}`; not(k, de); return { _denetim_kimligi: k, _kaynak_yolu: `/ex/${i}`, de, tr }; });
  (L.info || []).forEach((b, i) => { b._denetim_kimligi = `${id}-INFO${pad(i)}`; b._kaynak_yolu = `/info/${i}`; if (b.t === 'pairs') b._ornekler = b.rows.map(([de, tr], j) => { const k = `${id}-INFO${pad(i)}-${j + 1}`; not(k, de); return { _denetim_kimligi: k, _kaynak_yolu: `/info/${i}/rows/${j}`, de, tr }; }); });
  if (K.quiz) L._quiz_sorulari = quizCoz(K.quiz);
  return { _denetim_kimligi: id, _tur: 'kisa_ders', _kaynak_dosya: 'index.html', _kaynak_satiri: kdKayitSatiri(K.id), _kayit_kimligi: K.id,
    _bagli_konular: KAT.topics.filter(t => t.ders.includes(K.id)).map(t => t.id), ...L };
}
// ---------- 3. Wegweiser ----------
function wegweiser(rid) {
  const bloklar = kopya(RH[rid]), id = 'WW:' + rid, s = SEC[rid] || {};
  bloklar.forEach((b, i) => {
    b._denetim_kimligi = `${id}-B${pad(i)}`; b._kaynak_yolu = `/${i}`;
    if (b.ex) b._ornekler = b.ex.map(([de, tr], j) => { const k = `${id}-B${pad(i)}-${j + 1}`; not(k, de); return { _denetim_kimligi: k, _kaynak_yolu: `/${i}/ex/${j}`, de, tr }; });
    if (b.quiz) b._quiz_sorulari = quizCoz(b.quiz);
  });
  return { _denetim_kimligi: id, _tur: 'wegweiser', _kaynak_dosya: rhKaynak[rid].dosya, _kaynak_satiri: rhKaynak[rid].satir, _kayit_kimligi: rid,
    _seviye_grubu: SEC_LV[s.lvl] || s.lvl || '?', _baslik_de: s.de || rid, _baslik_tr: s.tr || '',
    _bagli_konular: KAT.topics.filter(t => t.rehber.includes(rid)).map(t => t.id), bloklar };
}

// ---------- derle ----------
const tam = tamDosyalar.map(tamDers), kisa = KISA.map(kisaDers), ww = Object.keys(RH).map(wegweiser);
// tekrarlar: aynı Almanca cümle birden çok yerde
const norm = s => s.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').replace(/[.!?…]+$/, '').trim();
const grup = new Map(); for (const c of cumleler) { const k = norm(c.de); if (!grup.has(k)) grup.set(k, []); grup.get(k).push(c); }
const tekrarlar = [...grup.values()].filter(g => g.length > 1).map(g => ({ cumle: g[0].de, adet: g.length, kimlikler: g.map(c => c.id) }));
const tekrarOf = new Map(); for (const t of tekrarlar) for (const k of t.kimlikler) tekrarOf.set(k.replace(/:(yanlis|dogru)$/, ''), t.kimlikler);
const isaretle = o => { if (Array.isArray(o)) o.forEach(isaretle); else if (o && typeof o === 'object') { if (o._denetim_kimligi && tekrarOf.has(o._denetim_kimligi)) o._tekrar = tekrarOf.get(o._denetim_kimligi).filter(k => !k.startsWith(o._denetim_kimligi)); for (const v of Object.values(o)) if (v && typeof v === 'object') isaretle(v); } };
isaretle(tam); isaretle(kisa); isaretle(ww);

const say = L => ({ konu: L.length, kural: L.reduce((a, x) => a + (x.rules || []).length, 0), tablo: L.reduce((a, x) => a + (x.tables || []).length, 0), ornek_cumle: L.reduce((a, x) => a + (x.examples || []).length, 0),
  karsitlik_cumlesi: L.reduce((a, x) => a + (x.contrasts || []).reduce((b, c) => b + (c.items || []).length, 0), 0), sik_hata: L.reduce((a, x) => a + (x.commonErrors || []).length, 0),
  alistirma: L.reduce((a, x) => a + (x.practice || []).length, 0), uretim_ornegi: L.reduce((a, x) => a + (x.production || []).length, 0), tekrar_karti: L.reduce((a, x) => a + (x.review || []).length, 0), kaynak_atfi: L.reduce((a, x) => a + (x.sourceRefs || []).length, 0) });
const sayilar = { tam_dersler: Object.fromEntries(LEVELS.map(l => [l, say(tam.filter(x => x.level === l))])),
  tam_dersler_toplam: say(tam), kisa_ders: kisa.length, kisa_ders_ornek_cumle: kisa.reduce((a, x) => a + x._ornekler.length + (x.info || []).reduce((b, i) => b + (i._ornekler || []).length, 0), 0),
  wegweiser: ww.length, wegweiser_ornek_cumle: ww.reduce((a, x) => a + x.bloklar.reduce((b, k) => b + (k._ornekler || []).length, 0), 0),
  tekrar_eden_cumle_grubu: tekrarlar.length, tekrarlarda_gecen_kayit: tekrarlar.reduce((a, t) => a + t.adet, 0) };
sayilar.C2 = 'C2 seviyesi v111 sürümünde uygulamadan kaldırıldı; C2 gramer konusu yok (0).';

const TALIMAT = {
  rol: 'Almanca dil bilgisi uzmanı ve Türkçe konuşanlara Almanca öğreten (DaF) bir öğretmen gibi davran.',
  baglam: 'Satzheft, Türkçe konuşanlar için bir Almanca öğrenme uygulamasıdır. Aşağıdaki içerik yapay zekâ yardımıyla hazırlanmış, yalnız otomatik testlerden geçmiş ve hiçbir insan uzman tarafından incelenmemiştir. Seviyeler (A1–C1) uygulamanın kendi müfredat önerisidir (levelBasis: satzheft_proposed), resmî Goethe/telc listesi değildir.',
  kriterler: ['1. Gramer kurallarının doğruluğu', '2. Eksik veya yanıltıcı açıklamalar', '3. Almanca cümlelerin doğruluğu ve doğallığı', '4. Türkçe çevirilerin doğruluğu', '5. Konuların GER/CEFR seviyelerine uygunluğu', '6. Eksik istisnalar', '7. Konular arasındaki çelişkiler', '8. Yanlış veya eksik çekim tabloları', '9. Önerilen düzeltmeler', '10. Kaynaklarla doğrulanması gereken bilgiler'],
  kurallar: ['Yalnız gerçek sorunları bildir; üslup tercihi ya da "daha iyi olabilir" önerilerini ayrı tut (ciddiyet: oneri).', 'Her bulguyu mevcut kimlikle bağla (_denetim_kimligi; yoksa konu kimliği + _kaynak_yolu). Kimlik uydurma.', 'Alıştırmalarda kabul edilen cevaplar (acceptedAnswers, correctOptionIds) dışında doğru olan başka cevap varsa bildir.', 'İstisnalar için ayrı bir alan yoktur; istisnalar rules[].noteTr, contrasts ve commonErrors içinde anlatılır. Eksik istisnayı kriter 6 ile bildir.', 'sourceRefs içindeki checkedOn: null, kaynağın henüz açılıp kontrol edilmediği anlamına gelir.', '_tekrar alanı aynı Almanca cümlenin başka yerlerde de geçtiğini gösterir; tekrar tek başına hata değildir.', 'Emin olmadığın noktaları "kaynakla_dogrulanmali": true ile işaretle; uydurma kaynak gösterme.'],
  cikti_bicimi: { aciklama: 'Yanıtı yalnız aşağıdaki biçimde bir JSON dizisi olarak ver. Sorun bulamadığın konular için kayıt yazma. Sonda bir özet nesnesi ekle.',
    bulgu: { kimlik: 'A1-04-KR02', kriter: [1, 9], ciddiyet: 'hata | supheli | seviye | oneri', alan: 'explanationTr', mevcut: 'içerikteki metin (aynen)', sorun: 'ne yanlış (Türkçe)', duzeltme: 'önerilen doğru metin', kaynakla_dogrulanmali: false, kaynak_onerisi: 'örn. Duden Grammatik, grammis (IDS), Goethe-Zertifikat Prüfungsziele' },
    ozet: { _ozet: true, incelenen_konu: 0, hata: 0, supheli: 0, seviye: 0, oneri: 0, genel_degerlendirme: '' } } };

const meta = { dosya: 'Satzheft_Gramer_Denetim_Dosyasi.json', uygulama: 'Satzheft', uygulama_surumu: surum, olusturma_tarihi: new Date().toISOString().slice(0, 10), kodlama: 'UTF-8',
  uretici: 'node tools/gramer_denetim_olustur.js', inceleme_durumu: 'İnsan incelemesi yapılmadı (reviewStatus.human: none).',
  kimlik_semasi: { konu: 'A1-04 (mevcut)', kural: 'A1-04-KR01', tablo: 'A1-04-TB01', ornek: 'A1-04-EX01', karsitlik: 'A1-04-CT01, cümlesi A1-04-CT01-1', sik_hata: 'A1-04-ERR01', hafiza: 'A1-04-MA01', kaynak: 'A1-04-SRC01', alistirma_uretim_tekrar: 'mevcut id korunur: alıştırma A1-04-Q01, üretim A1-04-P01, tekrar kartı A1-04-R01', kisa_ders: 'KD:<id>, örnek KD:<id>-EX01', wegweiser: 'WW:<id>, blok WW:<id>-B01, örnek WW:<id>-B01-1' },
  koruma: 'Kaynak kayıtlar değiştirilmeden aktarıldı. "_" ile başlayan alanlar denetim için eklendi; silindiklerinde kayıt kaynak dosyadakiyle birebir aynıdır.',
  kaynaklar: { tam_dersler: DERS_DIR + '/*.json', kisa_dersler: `index.html (satır ${kdSatir}…)`, wegweiser: RH_DOSYA.join(', '), quiz_sorulari: 'sorubankasi.js (kısa ders ve Wegweiser mini testleri; çözülmüş hâli _quiz_sorulari alanında)' },
  sayilar };

fs.mkdirSync(OUT, { recursive: true });
const yaz = (ad, o) => { const s = JSON.stringify(o, null, 1) + '\n'; fs.writeFileSync(path.join(OUT, ad), s, 'utf8'); return s.length; };
const full = { meta, denetim_talimati: TALIMAT,
  seviyeler: Object.fromEntries([...LEVELS.map(l => [l, { tam_dersler: tam.filter(x => x.level === l), kisa_dersler: kisa.filter(x => x.level === l) }]), ['C2', { not: sayilar.C2, tam_dersler: [], kisa_dersler: [] }]]),
  wegweiser_anlatimlari: ww, tekrarlar };
const boyut = { [meta.dosya]: yaz(meta.dosya, full) };
// Seviyelere bölünmüş dosyalar (tek dosya büyük olduğu için; her biri talimatla birlikte bağımsız kullanılabilir)
for (const l of LEVELS) { const ad = `Satzheft_Gramer_Denetim_${l}.json`, ids = new Set([...full.seviyeler[l].tam_dersler, ...full.seviyeler[l].kisa_dersler].map(x => x._denetim_kimligi));
  boyut[ad] = yaz(ad, { meta: { ...meta, dosya: ad, bolum: l + ' (tam dersler + kısa dersler)', ana_dosya: meta.dosya }, denetim_talimati: TALIMAT, seviye: l, ...full.seviyeler[l], tekrarlar: tekrarlar.filter(t => t.kimlikler.some(k => ids.has(k.split('-').slice(0, 2).join('-')) || ids.has(k.replace(/-EX\d+$|-INFO.*$/, '')))) }); }
boyut['Satzheft_Gramer_Denetim_Wegweiser.json'] = yaz('Satzheft_Gramer_Denetim_Wegweiser.json', { meta: { ...meta, dosya: 'Satzheft_Gramer_Denetim_Wegweiser.json', bolum: 'Wegweiser anlatımları', ana_dosya: meta.dosya }, denetim_talimati: TALIMAT, wegweiser_anlatimlari: ww, tekrarlar: tekrarlar.filter(t => t.kimlikler.some(k => k.startsWith('WW:'))) });
fs.writeFileSync(path.join(OUT, 'sayilar.json'), JSON.stringify({ sayilar, dosya_boyutlari_bayt: boyut }, null, 1) + '\n');
console.log(JSON.stringify({ sayilar, boyut }, null, 1));
