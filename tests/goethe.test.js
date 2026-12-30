// Goethe B1 Lesen ve Hören setleri (goetheveri.js) ve ekranları (sinav2.js). Çalıştırma: node tests/goethe.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const c = { S: { settings: {} }, tab: '', esc: x => String(x), save() {}, render() {}, toast() {}, markAct() {}, canSpeak: () => true, speech: {}, setInterval() {}, setTimeout: () => 0, clearTimeout() {}, scrollTo() {}, CHEV: '', exHead: (a, b, t, s) => t + s, $: () => ({}), document: { addEventListener() {} } };
c.window = c; vm.createContext(c);
vm.runInContext([rd('sinav2veri.js'), rd('dtzveri.js'), rd('denemeveri.js'), rd('goetheveri.js'), rd('sinav2.js'), 'Object.assign(this,{s2Start,s2Handle,viewS2Task,viewS2List,goethePuan,s2Parts,s2Data,s2:()=>S2,sil:()=>{S2=null}});'].join('\n'), c);
// Biçim: Goethe model sınavındaki bölüm, soru ve süre sayıları
const BIC = { gl: [6, 6, 7, 7, 4], gh: [10, 5, 7, 8] }, soru = t => t.items.flatMap(i => i.qs);
const gor = new Set();
for (const k of ['gl', 'gh']) { ok(c.s2Data(k).length === 3, k + ' üç set');
  c.s2Data(k).forEach((D, si) => { ok(D.teile.map(t => soru(t).length).join() === BIC[k].join(), `${k} set ${si + 1} soru sayıları`);
    if (k === 'gl') ok(D.teile.reduce((a, t) => a + t.dk, 0) === 65, 'Lesen 65 dk'); else ok(D.teile.map(t => t.mal).join() === '2,1,1,2', 'dinleme sayıları');
    D.teile.forEach(t => t.items.forEach(it => { const X = Array.isArray(it.x) ? it.x.map(l => l[1]) : [it.x || ''];
      it.qs.forEach(q => { const o = q.rf ? ['R', 'F'] : q.o || t.m, ad = `${k}${si} Teil ${t.n}: ${q.q}`;
        ok(!gor.has(q.q) , 'tekrar yok: ' + ad); gor.add(q.q); ok(o[q.a] != null && new Set(o).size === o.length && q.tip, ad);
        for (const f of ['h', 's']) if (q[f]) ok(X.some(x => x.includes(q[f])), `${ad}: "${q[f]}" metinde geçiyor`);
        if (t.typ !== 'anz') ok(q.h, ad + ': kanıt parçası var');
        if (!q.rf && !t.m && t.typ !== 'yn') ok(o.length === 3 && q.a === 0 && !/(^|[\s(„])[a-c]( |:|\)|,|\.|$)/.test(q.tip), ad + ': 3 seçenek, açıklama harf söylemez'); }); }));
    if (k === 'gl') { const A = D.teile[2], a = soru(A).map(q => q.a); ok(A.m.length === 11 && new Set(a).size === 7 && a.filter(x => x === 10).length === 1, '10 ilan, her ilan en çok bir kez, bir durum ilansız');
      const jn = soru(D.teile[3]).filter(q => !q.a).length; ok(jn >= 3 && jn <= 4, 'Evet/Hayır dengeli'); }
    else { const w = soru(D.teile[3]).map(q => q.a); ok([0, 1, 2].every(x => w.filter(y => y === x).length >= 2), 'tartışmada herkesin sözü var'); }
    const rf = D.teile.flatMap(soru).filter(q => q.rf).map(q => q.a), r = rf.filter(x => !x).length / rf.length; ok(r > 0.3 && r < 0.7, 'Richtig/Falsch dengeli'); }); }
// Puan: resmî çevirme tablosu (Durchführungsbestimmungen B1)
ok([30, 29, 25, 20, 18, 17, 15, 10, 5, 0].map(c.goethePuan).join() === '100,97,83,67,60,57,50,33,17,0', 'puan tablosu');
// Akış: sınav gibi, tam test, hepsi doğru
for (const [k, N, tb] of [['gl', 30, 'goethelq'], ['gh', 30, 'goethehq']]) {
  for (const set of [0, 1, 2]) { c.s2Start(k, set, 'e', c.s2Data(k)[set].teile.map((_, i) => i)); ok(c.tab === tb, 'ekran'); let g = 0;
    ok(!!c.s2().end === (k === 'gl') && (k === 'gh' || Math.round((c.s2().end - Date.now()) / 60000) === 65), 'süre');
    while (!c.s2().done && g++ < 60) { const st = c.s2().steps[c.s2().i], t = c.s2Data(k)[set].teile[st.ti], it = t.items[st.ii], h = c.viewS2Task(); assert.ok(!/undefined|class="a2tip"/.test(h), 'sınavda açıklama yok');
      if (g === 3) { const once = c.s2(); c.sil(); c.viewS2List(k); ok(c.s2() === once, 'yarım kalan sınav kayıttan döner'); }
      it.qs.forEach((q, qi) => c.s2Handle({ dataset: { s2a: `${st.ti}.${st.ii}.${qi}:${q.a}` } }, '')); c.s2Handle({ dataset: {} }, 's2next'); }
    const h = c.viewS2Task(); ok(h.includes(`${N} / ${N}`) && h.includes('100 / 100 puan'), 'sonuç'); ok(c.S.s2.best[`${k}${set}-all`] === 30 && !c.S.s2.cur, 'kayıt'); } }
// Alıştırma: açıklama ve metin cevaptan sonra
c.s2Start('gh', 0, 'p', [3]); { const t = c.GOETHE_H[0].teile[3]; ok(!c.viewS2Task().includes('Grundschule. Bei mir'), 'metin baştan görünmez'); t.items[0].qs.forEach((q, i) => c.s2Handle({ dataset: { s2a: `3.0.${i}:${q.a}` } }, '')); const h = c.viewS2Task(); ok(h.includes('Frau Held') && h.includes('<mark>'), 'konuşan adıyla metin'); }
{ const p = c.s2Parts(c.GOETHE_H[0].teile[3], c.GOETHE_H[0].teile[3].items[0], 0); ok(new Set(p.map(x => x.v + '-' + x.p)).size === 3, 'tartışmada üç ayrı ses'); }
const L = c.viewS2List('gl') + c.viewS2List('gh'); ok(L.includes('resmî sınav sorusu değildir') && L.includes('uzman incelemesinden geçmedi') && !L.includes('undefined'), 'liste dürüst');
ok(c.viewS2List('h').includes('20 soru') && c.viewS2List('l').includes('25 soru'), 'DTZ listeleri değişmedi');
console.log(`goethe: ${n} kontrol geçti`);
