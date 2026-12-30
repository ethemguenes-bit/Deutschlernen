// DTZ Hören ve Lesen setleri (sinav2veri.js + dtzveri.js). Çalıştırma: node tests/dtz.test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const c = { S: { settings: {} }, tab: '', esc: x => String(x), save() {}, render() {}, toast() {}, markAct() {}, canSpeak: () => true, speech: {}, setInterval() {}, setTimeout: () => 0, clearTimeout() {}, CHEV: '', scrollTo() {}, exHead: (a, b, t, s) => t + s, $: () => ({}), document: { addEventListener() {} } };
c.window = c; vm.createContext(c);
vm.runInContext([rd('sinav2veri.js'), rd('dtzveri.js'), rd('denemeveri.js'), rd('sinav2.js'), 'Object.assign(this,{s2Start,s2Handle,viewS2Task,viewS2List,s2Data,s2:()=>S2});'].join('\n'), c);
const soru = t => t.items.flatMap(i => i.qs), BIC = { h: [4, 5, 8, 3], l: [5, 5, 6, 3, 6] }, gor = new Set(), metin = new Set();
for (const k of ['h', 'l']) { ok(c.s2Data(k).length === 5, k + ': beş set');
  c.s2Data(k).forEach((D, si) => { ok(D.ad === `Set ${si + 1}` && D.teile.map(t => soru(t).length).join() === BIC[k].join(), `${k} set ${si + 1} soru sayıları`);
    const yeni = si > 1;
    D.teile.forEach(t => t.items.forEach(it => { const X = Array.isArray(it.x) ? it.x.map(l => l[1]) : [it.x || ''];
      if (it.x) { const m = X.join(' '); ok(!metin.has(m), 'metin tekrarı yok'); metin.add(m); }
      it.qs.forEach(q => { const o = q.rf ? ['R', 'F'] : q.o || t.m, ad = `${k}${si} Teil ${t.n}: ${q.q}`;
        ok(o[q.a] != null && new Set(o).size === o.length && q.tip, ad); for (const f of ['h', 's']) if (q[f]) ok(X.some(x => x.includes(q[f])), `${ad}: "${q[f]}" metinde geçiyor`);
        if (!yeni && !t.rev) return; if (!['board', 'anz', 'gap'].includes(t.typ)) ok(q.h, ad + ': kanıt parçası');
        if (q.q && q.q !== 'Welcher Satz passt?') { ok(!gor.has(q.q) || /^Was soll/.test(q.q), 'soru tekrarı yok: ' + ad); gor.add(q.q); }
        if (!q.rf && !t.m) ok(o.length === 3 && !/(^|[\s(„])[a-h]( |:|\)|,|\.|$)/.test(q.tip), ad + ': 3 seçenek, açıklama harf söylemez'); }); }));
    if (k === 'l') { const [T1, T2, , T4, T5] = D.teile, a = soru(T2).map(q => q.a), yer = T1.board.r.map(r => r[0]);
      ok(T2.typ === 'anz' && T2.m.length === 9 && T2.nix === 'X' && new Set(a).size === 5 && a.filter(x => x === 8).length === 1, 'Teil 2: 8 ilan, her ilan en çok bir kez, bir durum X');
      ok(soru(T1).every(q => yer.includes(q.o[0]) && yer.includes(q.o[1]) && q.o[2].startsWith('ander')) && soru(T1).filter(q => q.a === 2).length === 1, 'Teil 1: satırlar tabelada, bir soru tabelada yok');
      ok(T4.items.length === 1 && soru(T4).every(q => q.rf), 'Teil 4: bilgi metni, 3 Richtig/Falsch'); ok([1, 2, 3, 4, 5, 6].every(i => T5.items[0].x.includes(`[${i}]`)), 'Teil 5: altı boşluk'); }
    else { ok(D.teile[3].m.length === 6 && new Set(soru(D.teile[3]).map(q => q.a)).size === 3, 'Hören Teil 4: 6 cümle, 3 farklı cevap'); ok(D.teile[2].items.every(i => i.qs.length === 2 && i.qs[0].rf && !i.qs[1].rf), 'Hören Teil 3: R/F ve seçenekli'); }
  }); }
{ const rf = ['h', 'l'].flatMap(k => c.s2Data(k).slice(2).flatMap(D => D.teile.flatMap(soru))).filter(q => q.rf), r = rf.filter(q => !q.a).length / rf.length; ok(r > 0.35 && r < 0.65, 'Richtig/Falsch dengeli: ' + r); }
// Akış: sınav gibi, tam test, hepsi doğru
for (const [k, N] of [['h', 20], ['l', 25]]) for (const set of [0, 1, 2, 3, 4]) { c.s2Start(k, set, 'e', BIC[k].map((_, i) => i)); let g = 0;
  while (!c.s2().done && g++ < 60) { const st = c.s2().steps[c.s2().i], t = c.s2Data(k)[set].teile[st.ti], it = t.items[st.ii], h = c.viewS2Task(); assert.ok(!/undefined|class="a2tip"/.test(h)); if (t.typ === 'anz') assert.ok(h.includes('<span class="l">X</span>') && h.includes('<span class="l">h</span>'));
    it.qs.forEach((q, qi) => c.s2Handle({ dataset: { s2a: `${st.ti}.${st.ii}.${qi}:${q.a}` } }, '')); c.s2Handle({ dataset: {} }, 's2next'); }
  ok(c.viewS2Task().includes(`${N} / ${N}`) && c.S.s2.best[`${k}${set}-all`] === N, `${k} set ${set + 1} tam test`); }
ok(!/typ: '(ads|yn)'/.test(rd('sinav2veri.js')), 'eski biçim kalmadı'); c.S.s2.set.l = 0; c.S.s2.best['l0-1r'] = null; c.S.s2.best['l0-1'] = 4; ok(!c.viewS2List('l').includes('sınavdakinden farklı') && c.viewS2List('l').includes('0 / 5') && c.viewS2List('l').includes('uzman incelemesinden geçmedi'), 'not kalktı, eski sonuç yeni sorulara sayılmıyor, dürüst açıklama');
console.log(`dtz: ${n} kontrol geçti`);
