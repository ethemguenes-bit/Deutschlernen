// B1 denemeleri: veri bütünlüğü, aday görünümü / cevap anahtarı ayrımı, puanlama ve eşleştirme kuralları.
// Çalıştırma: node tests/b1deneme.test.js (önce: node tools/b1deneme_build.js)
const fs = require('fs'), path = require('path'), assert = require('assert'), cp = require('child_process'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

// Üretilen dosyalar kaynakla aynı olmalı
const before = [rd('b1denemeveri.js'), rd('b1denemeanahtar.js')];
cp.execFileSync('node', [path.join(ROOT, 'tools', 'b1deneme_build.js')]);
ok(rd('b1denemeveri.js') === before[0] && rd('b1denemeanahtar.js') === before[1], 'b1denemeveri.js / b1denemeanahtar.js güncel: node tools/b1deneme_build.js');

const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(rd('b1denemeveri.js'), ctx); vm.runInContext(rd('b1denemeanahtar.js'), ctx);
const E = ctx.window.B1D_EXAMS[0], K = ctx.window.B1D_KEY[E.id], SRC = JSON.parse(rd('b1deneme/kaynak/Satzheft_B1_Deneme_01.json'));
const B = require(path.join(ROOT, 'b1deneme.js'));

// Kimlikler ve sayılar
ok(E.id === 'satzheft-b1-mock-001' && E.id === SRC.exam_id, 'sabit exam_id');
ok(E.sections.map(s => s.id).join() === 'lesen,sprachbausteine,hoeren,schreiben,sprechen', 'sınav sırası: Lesen, Sprachbausteine, Hören, Schreiben, Sprechen');
ok(E.sections.map(s => s.min).join() === '65,30,40,60,15', 'önerilen süreler 65+30+40+60+15');
const Q = E.sections.flatMap(s => B.b1dQs(s).map(x => x.q)), T = E.sections.flatMap(s => s.parts.flatMap(p => p.tasks || [])), TR = E.sections.flatMap(s => s.parts.flatMap(p => p.tracks || []));
ok(Q.length === 80 && T.length === 7 && Q.length + T.length === 87, '80 nesnel soru + 7 görev = 87');
ok(TR.length === 8, '8 dinleme parçası');
const srcIds = []; SRC.sections.forEach(s => { srcIds.push(s.id); s.parts.forEach(p => { srcIds.push(p.id); (p.stimuli || []).forEach(x => srcIds.push(x.id)); (p.tracks || []).forEach(x => srcIds.push(x.id)); (p.questions || []).forEach(x => srcIds.push(x.id)); (p.tasks || []).forEach(x => srcIds.push(x.id)); }); });
const appIds = []; E.sections.forEach(s => { appIds.push(s.id); s.parts.forEach(p => { appIds.push(p.id); (p.stimuli || []).forEach(x => appIds.push(x.id)); (p.tracks || []).forEach(x => appIds.push(x.id)); (p.questions || []).forEach(x => appIds.push(x.id)); (p.tasks || []).forEach(x => appIds.push(x.id)); }); });
ok(JSON.stringify(srcIds) === JSON.stringify(appIds), 'bölüm, parça, metin, ses, soru ve görev kimlikleri kaynakla aynı sırada');
ok(new Set(appIds).size === appIds.length, 'kimlikler benzersiz');
// Cevaplar kaynakla aynı; ek kabul yalnız duzeltmeler.json'dan
const srcQ = SRC.sections.flatMap(s => s.parts.flatMap(p => p.questions || []));
ok(srcQ.every(q => K.answers[q.id] === q.answer_id && K.expl[q.id] === q.explanation_tr), 'cevap anahtarı ve açıklamalar kaynakla aynı');
ok(JSON.stringify(K.also) === JSON.stringify({ G11: ['l'] }), 'ek doğru cevap yalnız G11 (seit)');
ok(Q.every(q => q.options.some(o => o.id === K.answers[q.id])), 'her doğru cevap seçeneklerde var');
// Dinleme ayarları korunuyor
const srcTr = SRC.sections.flatMap(s => s.parts.flatMap(p => p.tracks || []));
for (const t of srcTr) {
  const a = TR.find(x => x.id === t.id);
  ok(['max_plays', 'preview_seconds', 'repeat_pause_seconds', 'post_seconds'].every(k => a[k] === t[k]), t.id + ' çalma ayarları korunuyor');
  ok(JSON.stringify(K.tracks[t.id]) === JSON.stringify(t.speech_segments.map(g => ({ speaker: g.speaker, text_de: g.text_de }))), t.id + ' konuşmacı ve metin sırası korunuyor');
}
// Aday görünümünde cevap, açıklama, senaryo ve örnek cevap yok
const veri = rd('b1denemeveri.js');
ok(!/answer_id|explanation_tr|model_de|speech_segments/.test(veri), 'aday dosyasında cevap/açıklama/örnek alanı yok');
ok(srcTr.every(t => t.speech_segments.every(g => !veri.includes(g.text_de.slice(0, 60)))), 'aday dosyasında dinleme metni yok');
ok(T.every(t => !veri.includes(K.models[t.id].model_de.slice(0, 50))), 'aday dosyasında örnek cevap yok');
// Görsel
const P02 = T.find(t => t.id === 'P02');
ok(P02.image_ref === 'sprechbild_reparatur.png' && fs.existsSync(path.join(ROOT, P02.image)) && /werkstatt/i.test(P02.image_alt_de), 'P02 görseli yerelde, image_ref ve alternatif metin korunuyor');
ok(fs.statSync(path.join(ROOT, P02.image)).size < 200 * 1024, 'P02 görseli optimize (<200 KB)');
ok(rd('sw.js').includes("'./img/sinav/b1d01-sprechbild-reparatur.webp'"), 'P02 görseli çevrimdışı önbellekte');

// Puanlama
const allRight = Object.fromEntries(Q.map(q => [q.id, K.answers[q.id]]));
let r = B.b1dResult(E, K, { ans: allRight, rate: {} });
ok(r.L.pts === 30 && r.G.pts === 20 && r.H.pts === 30, 'hepsi doğru → L 30/30, G 20/20, H 30/30');
ok(r.L.pct === 100 && r.G.pct === 100 && r.H.pct === 100, 'hepsi doğru → %100');
ok(r.overall === null && r.W.pts === null && r.P.pts === null, 'W/P puanı girilmeden genel yüzde yok');
r = B.b1dResult(E, K, { ans: {}, rate: {} });
ok(r.L.pts === 0 && r.G.pts === 0 && r.H.pts === 0 && r.L.blank === 30 && r.G.blank === 20 && r.H.blank === 30, 'hepsi boş → 0/30, 0/20, 0/30 ve boş olarak sayılıyor');
// Yanlış ve boş ayrı
const mix = { L01: 'r', L02: 'r' }; r = B.b1dResult(E, K, { ans: mix });
ok(r.L.ok === 1 && r.L.bad === 1 && r.L.blank === 28, 'yanlış ve boş ayrı sayılıyor');
// Aynı cevabı tekrar seçmek (aynı nesne iki kez yazılır) puanı artırmaz; seçenek değiştirmek son seçimi sayar
const a2 = {}; a2.L02 = 'r'; a2.L02 = 'r'; ok(B.b1dResult(E, K, { ans: a2 }).L.pts === 1, 'aynı cevap iki kez → 1 puan');
const a3 = { L02: 'r' }; a3.L02 = 'f'; ok(B.b1dResult(E, K, { ans: a3 }).L.pts === 0, 'cevap değişince son seçim sayılıyor');
// Ek kabul: G11 seit
ok(B.b1dIsOk(K, 'G11', 'a') && B.b1dIsOk(K, 'G11', 'l') && !B.b1dIsOk(K, 'G11', 'b'), 'G11: obwohl ve seit kabul, diğerleri değil');
ok(!B.b1dIsOk(K, 'L01', null), 'boş cevap doğru sayılmıyor');
// Eşleştirme kuralı: seçenek parçada bir kez, X birden çok
const L3 = E.sections[0].parts[2], G2 = E.sections[1].parts[1];
ok(L3.matching && G2.matching, 'L3 ve G2 eşleştirme parçası');
ok(!B.b1dMatchFree(L3, { L13: 'd' }, 'L14', 'd'), 'L3: aynı ilan ikinci kez seçilemez');
ok(B.b1dMatchFree(L3, { L13: 'd' }, 'L13', 'd'), 'L3: kendi seçimini yeniden seçmek serbest');
ok(B.b1dMatchFree(L3, { L13: 'x', L17: 'x' }, 'L14', 'x'), 'L3: X birden çok kez seçilebilir');
ok(!B.b1dMatchFree(G2, { G11: 'a' }, 'G12', 'a'), 'G2: aynı kelime ikinci kez seçilemez');
ok(G2.questions[0].options.length === 15 && !G2.questions[0].options.some(o => o.id === 'x'), 'G2: 15 kelime, X yok (5 kelime artar)');
ok(G2.instructions_de.includes('Am Satzanfang ist die Großschreibung zu beachten.'), 'G2 büyük harf açıklaması korunuyor');
// Dinlenemeyen parça puanı düşürmez; dinlenmeyen (hata yok) parça boş sayılır
const H = E.sections[2], h1q = H.parts[0].questions.filter(q => q.stimulus_id === 'H1a');
r = B.b1dResult(E, K, { ans: allRight, aud: { H1a: { fail: 1 } }, plays: {} });
ok(r.H.lost === h1q.length && r.H.pct === null && r.overall === null, 'ses hatası olan ve hiç dinlenemeyen parça puanlanmıyor, yüzde hesaplanmıyor');
r = B.b1dResult(E, K, { ans: allRight, aud: { H1a: { fail: 1 } }, plays: { H1a: 1 } });
ok(r.H.lost === 0 && r.H.pts === 30, 'hatadan sonra başarıyla dinlenen parça normal puanlanıyor');
r = B.b1dResult(E, K, { ans: allRight, aud: { H1a: { fail: 2, teach: 1 } } });
ok(r.H.lost === 0 && r.H.pts === 30, 'okuyucu okuduysa normal puanlanıyor');
r = B.b1dResult(E, K, { ans: {}, plays: {} });
ok(r.H.lost === 0 && r.H.blank === 30, 'hiç dinlenmeyen (hata yok) parça boş sayılıyor, 0 puan');
// Schreiben 40+40+20, Sprechen 15+25+30+30, ağırlıklar
const W = E.sections[3].parts[0], P = E.sections[4].parts[0];
ok(W.tasks.map(t => t.max).join() === '40,40,20' && P.tasks.map(t => t.max).join() === '15,25,30,30', 'W 40+40+20, P 15+25+30+30');
ok(Math.abs(P.rubric.reduce((a, c) => a + c.weight, 0) - 1) < 1e-9 && P.rubric.map(c => c.weight).join() === '0.4,0.2,0.25,0.15', 'P ağırlıkları 0,40 + 0,20 + 0,25 + 0,15 = 1');
const full = (part) => Object.fromEntries(part.tasks.map(t => [t.id, Object.fromEntries(part.rubric.map(c => [c.id, 'full']))]));
const half = (part) => Object.fromEntries(part.tasks.map(t => [t.id, Object.fromEntries(part.rubric.map(c => [c.id, 'partial']))]));
ok(B.b1dWScore(W, full(W)).pts === 100 && B.b1dPScore(P, full(P)).pts === 100, 'W ve P tam puan = 100');
ok(B.b1dWScore(W, half(W)).pts === 50 && B.b1dPScore(P, half(P)).pts === 50, 'W ve P hep "kısmen" = 50');
const oneMissing = full(W); delete oneMissing.W02.accuracy;
ok(B.b1dWScore(W, oneMissing).pts === null, 'bir kriter eksikse W toplamı yok');
const p1 = { P01: { task: 'full', interaction: 'poor', language: 'partial', pronunciation: 'full' } };
ok(B.b1dPScore(P, p1).tasks[0].pts === 15 * (0.4 + 0 + 0.125 + 0.15), 'P görev puanı = azami × Σ ağırlık × bant');
r = B.b1dResult(E, K, { ans: allRight, rate: Object.assign(full(W), full(P)) });
ok(r.overall === 100 && r.goal === true, 'her şey tam → genel %100, hedef');
const someWrong = Object.assign({}, allRight); Q.filter(q => q.id[0] === 'L').slice(0, 13).forEach(q => { someWrong[q.id] = q.options.find(o => o.id !== K.answers[q.id] && !(K.also[q.id] || []).includes(o.id)).id; });
r = B.b1dResult(E, K, { ans: someWrong, rate: Object.assign(full(W), full(P)) });
ok(r.L.pts === 17 && Math.abs(r.overall - (100 * 17 / 30 + 400) / 5) < 1e-9 && r.goal === false, 'bir bölüm %60 altı → hedef yok, ortalama eşit ağırlıklı');

// Uygulama bağlantıları
const idx = rd('index.html'), sw = rd('sw.js');
ok(require('fs').readFileSync(require('path').join(__dirname, '..', 'menu.js'), 'utf8').includes("['b1d', '📝', 'B1 Denemeleri', 'go', /^b1d/"), 'Sınav hazırlığı menüsünde B1 Denemeleri');
ok(rd('b1denemeveri.js').includes('Satzheft B1 · Deneme 01 (özgün karma)'), 'deneme adı');
for (const t of ['b1d', 'b1dq', 'b1dres']) ok(idx.includes(`tab === '${t}'`), t + ' ekranı render içinde');
ok(idx.includes('if (b1dHandle(t, t.dataset.act)) return;'), 'tıklama işleyicisi bağlı');
for (const f of ['b1denemeveri.js', 'b1deneme.js', 'b1denemeanahtar.js']) ok(sw.includes(`'./${f}'`), f + ' çevrimdışı önbellekte');
ok(!idx.includes('<script src="b1denemeanahtar.js'), 'cevap anahtarı sayfa açılışında yüklenmiyor');
ok(!/goethe[^"']*logo|telc[^"']*logo/i.test(rd('b1deneme.js')), 'resmî kurum logosu kullanılmıyor');
console.log(n + ' kontrol · Bütün testler geçti');
