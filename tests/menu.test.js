// Ana menü yapısı: Bugün · Gramer · Pratik · Sınav · Profil. Her menü öğesinin bir ekranı olmalı;
// eski bölümler (Ön ekli fiiller, Poliglot yolu, Kalıp blokları, eski "Gramer ve fiiller") kaybolmamalı.
// Çalıştırma: node tests/menu.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const idx = rd('index.html'), reh = rd('rehber.html');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
// v151: menü tek listeden (menu.js); alt çubuk, merkez sayfaları ve sol menü bunu okur
const mj = rd('menu.js');
const M = (tab, learnSub) => new Function('tab', 'learnSub', 'TAB_PARENT', 'lsJSON', mj + ';return { MENU, menuOn, navKok, ustTab };')(tab, learnSub, TP, () => ({}));
const TP = new Function(idx.slice(idx.indexOf('const TAB_PARENT = {'), idx.indexOf('function renderHeader()')) + ';return TAB_PARENT;')();
const MENU = M('study', 'grammar').MENU, SIDE = MENU.flatMap(m => m.items);
const want = {
  'Bugün': ['Günlük plan', 'Öğrenme yolu', 'Akıllı tekrar'],
  'Gramer': ['Dersler A1–C1', 'A1 Tekrarı', 'A2 Tekrarı', 'B1 Tekrarı', 'Soru bankası', 'Ek gramer pratikleri'],
  'Pratik': ['Kelimeler', 'Fiiller', 'Ön ekli fiiller', 'Hikâyeler', 'Konuşma pratiği', 'Cümleler', 'Kalıp blokları', 'Poliglot yolu', 'Mesleki Almanca', 'Hafıza teknikleri'],
  'Sınav': ['DTZ A2–B1', 'Goethe', 'telc', 'B1 Denemeleri', 'Mektup yazma', 'Sınav performansım'],
  'Profil': ['Öğrenme ilerlemesi', 'Hata defterim', 'Haftalık rapor ve öneri', 'Hedef ve seviye testi', 'Başarı rozetleri', 'Kartlarım', 'Favorilerim', 'İstatistikler', 'Ayarlar'],
};
ok(JSON.stringify(MENU.map(m => m.ad)) === JSON.stringify(Object.keys(want)), 'beş ana bölüm');
for (const m of MENU) ok(JSON.stringify(m.items.map(x => x[2])) === JSON.stringify(want[m.ad]), m.ad + ': ' + m.items.map(x => x[2]).join(', '));
ok(new Set(SIDE.map(x => x[0])).size === SIDE.length, 'menü kimlikleri tekil');
ok(idx.includes('data-tab="search" aria-label="Ara"') && idx.includes('data-go="kilavuz" aria-label="Cep kılavuzu"'), 'Ara ve Cep kılavuzu üst çubukta');
// Her öğenin ekranı var, doğru ana bölümde görünür ve menüde yalnız kendisi seçili olur
for (const m of MENU) for (const x of m.items) {
  if (x[3] === 'href') continue;
  if (x[3] === 'act') { ok(idx.includes(`a === '${x[0]}'`), `${x[2]}: "${x[0]}" eylemi işleniyor`); }
  else ok(idx.includes(`tab === '${x[0]}'`), `${x[2]}: "${x[0]}" ekranı render içinde`);
  const [t, ls] = x[0] === 'sgram' ? ['read', 'grammar'] : x[0] === 'shikaye' ? ['read', 'stories'] : [x[0], 'grammar'], o = M(t, ls);
  ok(o.navKok() === m.k, `${x[2]} → ${m.ad}`);
  ok(SIDE.filter(y => o.menuOn(MENU.flatMap(q => q.items).find(z => z[0] === y[0]) && o.MENU.flatMap(q => q.items).find(z => z[0] === y[0]))).map(y => y[0]).join() === x[0], `${x[2]}: menüde yalnız o seçili`);
}
// render içindeki her ekran geri tuşuyla bir ana bölüme ulaşır
{ const T = [...new Set([...idx.slice(idx.indexOf('function render() {'), idx.indexOf('function afterRender()')).matchAll(/tab === '([a-z0-9]+)'/g)].map(x => x[1]))].filter(t => !['rehber', 'sinav', 'gramer'].includes(t));
  ok(T.length > 70, 'ekran listesi okundu: ' + T.length);
  for (const t of T) { let x = t, k = 0; while (x && !MENU.some(m => m.k === x) && x !== 'read' && k++ < 9) x = TP[x]; ok(x, `${t}: geri tuşu ana bölüme ulaşıyor`); } }
// Eski bölümler yerinde
for (const [t, w] of [['onek', 'Ön ekli fiiller'], ['pol', 'Poliglot yolu'], ['blok', 'Kalıp blokları'], ['tanit', 'Kendimi tanıtıyorum'], ['sinavb2', 'B2'], ['sinavc1', 'C1']])
  ok(SIDE.some(x => x[0] === t) || idx.includes(`go:${t}'`) || idx.includes(`data-go="${t}"`), `${w} yeni menüden açılıyor`);
ok(idx.includes("else if (tab === 'gramer') { tab = 'read'; learnSub = 'grammar';"), 'eski "Gramer ve fiiller" adresi Gramer\'e yönleniyor');
ok(idx.includes('rehber.html#/s/wortschatz'), 'B1 Wortschatz bağlantısı Kelimeler\'de');
ok(idx.includes('Wegweiser gramer anlatımları'), 'Wegweiser gramer anlatımları Gramer\'de');
// Fiiller alt kategorileri
const fiil = idx.slice(idx.indexOf('function viewFiil()'), idx.indexOf('function viewKonus()'));
for (const h of ['Önemli fiiller', 'Düzenli fiiller', 'Düzensiz fiiller', 'Ayrılabilen fiiller', 'Ayrılmayan fiiller', 'Dönüşlü fiiller', 'Edatlı fiiller', 'Modal fiiller', 'Fiil çekim rehberi'])
  ok(fiil.includes(`H('${h}')`), 'Fiiller → ' + h);
for (const id of ['regel', 'reflex', 'trenn', 'untrenn']) {
  ok(reh.includes(`{ id: '${id}', lvl: 'a'`) && reh.includes(`  ${id}(s) {`), `rehber: ${id} bölümü`);
  ok(fiil.includes(`'${id}')`), `Fiiller → rehber ${id}`);
}
// Geri dönüş: yeni sayfalar Wegweiser'den dönüşte hatırlanıyor
for (const t of ['yol', 'fiil', 'konus', 'tekrarm', 'goetheh', 'telc', 'mektup']) ok(new RegExp(`RET_TABS = \\[[^\\]]*'${t}'`).test(idx), `RET_TABS: ${t}`);
// v130: menüde ayrı girişler, Mektuplar sayfası, B2/C1 Wegweiser bağlantıları
const act = id => SIDE.find(x => x[0] === id)[4];
ok(act('yol').test('yol') && !act('yol').test('pol') && act('pol').test('polst'), 'Poliglot alt ekranında yalnız Poliglot yolu seçili');
ok(act('fiil').test('fiil') && !act('fiil').test('onek') && act('onek').test('onekr'), 'Ön ekli fiiller alt ekranında yalnız Ön ekli fiiller seçili');
ok(!act('cumle').test('blok') && act('blok').test('kutuphane') && act('cumle').test('film'), 'Cümleler ve Kalıp blokları ayrı seçili');
const mk = idx.slice(idx.indexOf('function viewMektup()'), idx.indexOf('function viewDtz()'));
for (const id of ['briefe', 'briefe/kalip', 'b2briefe', 'beruf', 'c1briefe', 'grafik']) ok(mk.includes(`'${id}')`) || mk.includes(`'${id}', '`), 'Mektuplar → rehber ' + id);
for (const id of ['briefe', 'b2briefe', 'beruf', 'c1briefe', 'grafik']) ok(reh.includes(`{ id: '${id}', lvl:`), 'rehber bölümü var: ' + id);
ok(reh.includes('#/s/briefe/kalip'), 'rehber: B1 mektup kalıpları adresi');
ok(mk.includes("'href:rehber.html#/sinav'") && mk.includes("'go:dtzschreib'") && mk.includes("'go:goetheschreib'"), 'Mektuplar → süreli yazma ve sınav Schreiben sayfaları');
ok(TP.mektup === 'sinavm' && idx.includes("else if (tab === 'mektup') v.innerHTML = viewMektup();"), 'Mektuplar: ekran ve geri tuşu');
const kon = idx.slice(idx.indexOf('function viewKonus()'), idx.indexOf('function viewTekrarM()'));
for (const id of ['b2praes', 'b2problem', 'b2disk', 'b2red', 'c1praes', 'c1zitate', 'c1themen', 'c1red']) ok(kon.includes(`'${id}')`), 'Konuşma → rehber ' + id);
for (const id of ['b2nvv', 'b2konn', 'c1nvv', 'idiom', 'partikeln', 'redew', 'sprich']) ok(idx.includes(`['${id}', `) && reh.includes(`{ id: '${id}', lvl:`), 'Kelimeler → rehber ' + id);
ok(!idx.includes('const QUICK = {'), 'kullanılmayan QUICK listesi kaldırıldı');
// v132: sınav sayfaları tek düzen; telc Goethe'den ayrı; Sınav performansım
const secs = ['rehber', 'lesen', 'horen', 'schreiben', 'sprechen', 'deneme', 'perf'];
ok(secs.every(s => idx.includes(`['${s}', `)), 'sınav iskeleti 7 bölüm');
for (const f of ['viewDtz', 'viewGoethe', 'viewSinavFix']) { const b = idx.slice(idx.indexOf(`function ${f}(`), idx.indexOf('\n}\n', idx.indexOf(`function ${f}(`)));
  ok(b.includes('exPlan({') && secs.every(s => new RegExp(`\\b${s}: `).test(b)), `${f}: 7 bölümün hepsi tanımlı`); }
const tl = idx.slice(idx.indexOf('function viewTelc()'), idx.indexOf('function viewSinavFix('));
ok(!/go:sinavb2|go:sinavc1|go:goethe|go:dtz/.test(tl), 'telc sayfası Goethe/DTZ görevlerine yönlendirmiyor');
ok(tl.includes("'go:telcb2'") && tl.includes("'go:telcc1'"), 'telc B2/C1 kendi sayfaları');
const fx = idx.slice(idx.indexOf('function viewSinavFix('), idx.indexOf('function wgGet('));
ok(/deneme: G \? exRow\([^\n]*schmod/.test(fx), 'Goethe Schreiben modül denemesi yalnız Goethe sayfasında');
ok(idx.includes("else if (tab === 'telcb2') v.innerHTML = viewSinavFix('b2', 'telc');") && idx.includes("else if (tab === 'sinavperf') v.innerHTML = viewSinavPerf();"), 'telc ve performans ekranları render içinde');
ok(idx.includes("telcb2: 'telc', telcc1: 'telc', telca2b1: 'telc',") && TP.sinavperf === 'sinavm', 'geri tuşu: telc B2/C1 → telc, performans → Sınav');
const pf = idx.slice(idx.indexOf('function viewSinavPerf()'), idx.indexOf('\n}\n', idx.indexOf('function viewSinavPerf()')));
for (const k of ['s3.hist', 's2.best', 's3.gs', 's3.adv', "wgGet('denemeler'", "wgGet('yazilar'", 'soruYanlis()', 'zayifKonular()']) ok(pf.includes(k), 'performans: ' + k);
ok(!/localStorage\.setItem|save\(\)/.test(pf), 'performans sayfası veri yazmıyor');
// v133: telc yapı tabloları (telc.net) ve A2·B1 adı
ok(!idx.includes("'telc Deutsch B1'"), 'telc: var olmayan "telc Deutsch B1" adı kaldırıldı');
ok(idx.includes("'go:telca2b1'") && idx.includes("else if (tab === 'telca2b1') v.innerHTML = viewTelcA2B1();") && idx.includes("telca2b1: 'telc'"), 'telc A2·B1 sayfası, render ve geri tuşu');
ok(idx.includes(": TELC_TAB[k],") && /G \? exNone\(`\$\{ad\} sınav yapısı/.test(idx), 'tablo yalnız telc sayfasında; Goethe B2/C1 hâlâ henüz yok');
ok(idx.includes('toplam 300') && idx.includes('doğrulanmadı') && idx.includes('kontrol 25.12.2026'), 'telc B2 puanları, kaynak ve doğrulanmamış geçme kuralı notu');
// v134: mektup sınav etiketleri
{ const vm = require('vm'), w = {}; vm.createContext(w); w.window = w;
  for (const f of ['briefe', 'briefe2', 'briefe3', 'c1texte', 'pruefung', 'briefetiket']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'rehber', f + '.js'), 'utf8'), w);
  const heads = w.BRIEFE.split('\n').map(x => x.trim()).filter(x => x[0] === '=').map(x => x.slice(1).split('|'));
  const titles = heads.map(p => p[0]), meta = Object.fromEntries(heads.map(p => [p[0], p[2]]));
  ok(titles.length === 97, 'B1 mektup sayısı 97');
  for (const k of ['dtz', 'g1', 'g3']) { ok(w.BRIEF_TAGS[k].length > 0 && w.BRIEF_TAGS[k].every(x => titles.includes(x)), `etiket ${k}: bütün başlıklar mevcut mektuplarda`); ok(new Set(w.BRIEF_TAGS[k]).size === w.BRIEF_TAGS[k].length, `etiket ${k}: tekrar yok`); }
  ok(w.BRIEF_TAGS.g1.every(x => meta[x] === 'informell'), 'Goethe B1 Teil 1 etiketlileri samimi');
  ok(w.BRIEF_TAGS.g3.every(x => meta[x] === 'formell'), 'Goethe B1 Teil 3 etiketlileri resmî');
  ok(w.BRIEF_TAGS.dtz.length === 94 && w.BRIEF_TAGS.g1.length === 6 && w.BRIEF_TAGS.g3.length === 13, 'etiket sayıları 94 / 6 / 13');
  const rh = fs.readFileSync(path.join(__dirname, '..', 'rehber.html'), 'utf8');
  ok(rh.includes('<script src="rehber/briefetiket.js"></script>') && fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8').includes("'./rehber/briefetiket.js'"), 'etiket dosyası yükleniyor ve önbellekte');
  ok(idx.includes("'href:rehber.html#/s/briefe/f-dtz'") && idx.includes("'href:rehber.html#/s/briefe/f-g1'") && idx.includes("'href:rehber.html#/s/briefe/f-g3'"), 'DTZ/Goethe sayfaları süzülmüş mektup listesine gidiyor'); }
// v135: telc B2 Sprachbausteine
{ const vm = require('vm'), w = {}; vm.createContext(w); w.window = w;
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'telcsb.js'), 'utf8').split('/* Görünüm ve durum */')[0], w);
  const SB = w.TELC_SB; ok(Array.isArray(SB) && SB.length === 2, 'telc SB: 2 set');
  SB.forEach((T, si) => {
    const g1 = (T.t1.x.match(/\[(\d+)\]/g) || []).map(x => +x.slice(1, -1)), g2 = (T.t2.x.match(/\[(\d+)\]/g) || []).map(x => +x.slice(1, -1));
    ok(g1.join() === '1,2,3,4,5,6,7,8,9,10' && g2.join() === '1,2,3,4,5,6,7,8,9,10', `set ${si + 1}: iki metinde de 1–10 boşluk sırayla`);
    ok(T.t1.q.length === 10 && T.t1.q.every(q => q[0].length === 3 && new Set(q[0]).size === 3 && q[1] >= 0 && q[1] < 3 && q[2].length > 10), `set ${si + 1} Teil 1: 10 soru, 3 farklı seçenek, doğru indeks, açıklama`);
    ok(T.t2.bank.length === 15 && new Set(T.t2.bank).size === 15, `set ${si + 1} Teil 2: 15 farklı kelime`);
    ok(T.t2.a.length === 10 && new Set(T.t2.a).size === 10 && T.t2.a.every(a => a >= 0 && a < 15), `set ${si + 1} Teil 2: 10 farklı cevap, 5 kelime artıyor`);
    ok(T.t2.tip.length === 10, `set ${si + 1} Teil 2: her boşluğa açıklama`);
    ok(new Set(T.t1.q.map(q => q[1])).size === 3, `set ${si + 1} Teil 1: doğru cevap hep aynı harfte değil`); });
  ok(idx.includes('<script src="telcsb.js?v=') && fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8').includes("'./telcsb.js'"), 'telcsb.js yükleniyor ve önbellekte');
  ok(idx.includes("if (sbHandle(t, t.dataset.act)) return;") && idx.includes("else if (tab === 'telcsbq') v.innerHTML = viewTelcSbQ();") && idx.includes("telcsb: 'telcb2', telcsbq: 'telcsb'"), 'telc SB: tıklama, ekran ve geri tuşu');
  ok(/!G && k === 'b2' \? exRow\('🧩', 'Sprachbausteine/.test(idx), 'Sprachbausteine yalnız telc B2 sayfasında (Goethe\'de yok)'); }
// APK derleme betiği (satzheft-android)
{ const A = f => fs.readFileSync(path.join(__dirname, '..', 'satzheft-android', f), 'utf8');
  const sh = A('build.sh'), mf = A('AndroidManifest.xml'), tts = A('android-tts.js'), gi = A('.gitignore');
  ok(/VERSION = '\[\^'\]\*-v/.test(sh) && sh.includes('--version-code "$V"'), 'APK sürümü sw.js VERSION\'dan okunuyor');
  ok(!/versionCode=/.test(mf) && mf.includes('package="com.ethemguenes.satzheft.offline"'), 'manifestte sabit sürüm yok; ayrı paket adı');
  ok(sh.includes('sw.js) ;;') && sh.includes('android-tts.js'), 'service worker paketlenmiyor; seslendirme köprüsü ekleniyor');
  for (const d of ['rehber', 'ses', 'img', 'fonts', 'icons']) ok(new RegExp(`for d in [^\n]*\\b${d}\\b`).test(sh), 'APK klasörü: ' + d);
  ok(/\*\.apk/.test(gi) && /build\//.test(gi), 'APK ve build klasörü depoya girmiyor');
  ok(tts.includes('SatzheftTTS') && tts.includes('SpeechSynthesisUtterance') && tts.includes('__satzTtsEv'), 'seslendirme köprüsü speechSynthesis yerine geçiyor');
  const as = A('src/com/ethemguenes/satzheft/AssetServer.java');
  ok(/case "\$VAR" in tam\|hafif\)/.test(sh) && sh.includes('"Satzheft-v$V-$VAR.apk"') && sh.includes('ikisi'), 'iki sürüm: tam ve hafif');
  ok(/if \[ "\$VAR" = hafif \]; then find build\/assets\/web\/ses -name '\*\.mp3' -delete; printf '%s' "\$REMOTE" > build\/assets\/remote.txt; fi/.test(sh), 'hafif: mp3 yok, site adresi remote.txt');
  ok(as.includes('catch (IOException notFound) { body = remoteAudio(path); }') && as.includes('!path.startsWith("ses/")') && as.includes('.part'), 'hafif: yalnız ses/ mp3 siteden indirilip saklanıyor');
  const ma = A('src/com/ethemguenes/satzheft/MainActivity.java'), ya = A('yayinla.sh');
  ok(ma.includes('checkUpdate(false);') && ma.includes('static final String TAG = "satzheft-apk-v";') && ma.includes('12L * 3600 * 1000') && ma.includes('Bu sürümü atla'), 'güncelleme uyarısı: 12 saatte bir, satzheft-apk-v sürümleri');
  ok(ma.includes('"SatzheftApp"') && ma.includes('checkUpdate(true)') && ma.includes('if (!manual && best == pref.getInt("atla", 0)) return;') && ma.includes('Güncelsin'), 'Ayarlar → Güncellemeleri denetle: 12 saat sınırı ve atla tercihi olmadan');
  ok(ma.includes('rel.optBoolean("draft") || rel.optBoolean("prerelease")') && ma.includes('server.isLight() ? "-hafif.apk" : "-tam.apk"'), 'taslak sürüm atlanıyor; APK türüne göre dosya');
  ok(ya.includes('TAG="satzheft-apk-v$V"') && ya.includes('zaten yayınlanmış') && ya.includes('uploads.github.com'), 'yayınlama betiği aynı sürümü iki kez yayınlamıyor');
  ok(mf.includes('android.permission.RECORD_AUDIO') && mf.includes('android.permission.MODIFY_AUDIO_SETTINGS') && /microphone" android:required="false"/.test(mf) && !/CAMERA|LOCATION|CONTACTS|STORAGE/.test(mf), 'yalnız mikrofon izni eklendi; mikrofonsuz cihaza da kurulur');
  ok(ma.includes('onPermissionRequest(final PermissionRequest r)') && ma.includes('"127.0.0.1".equals(o.getHost())') && ma.includes('o.getPort() == server.port()') && ma.includes('if (!bizim || !ses) { r.deny(); return; }') && ma.includes('onRequestPermissionsResult'), 'mikrofon yalnız uygulamanın kendi sayfasına ve yalnız ses için'); }
console.log(n + ' kontrol · Bütün testler geçti');
