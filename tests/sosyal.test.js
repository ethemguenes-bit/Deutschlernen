// Sosyal Kasa uçtan uca test: kasa kurma, kayıt, şifreli saklama, kilit, yedek ve geri yükleme.
// Çalıştırma: node tests/sosyal.test.js   (SHOT=<klasör> verilirse ekran görüntüsü de alır)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert'), os = require('os');
const ROOT = path.join(__dirname, '..', 'sosyal'), PW = 'cok-gizli-ana-sifre', tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kasa-'));
const T = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, '..', path.normalize(q.url.split('?')[0]).replace('sosyal/barkod-ocr', 'barkod/ocr')); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] }); r.end(fs.readFileSync(f)); });
const dump = () => new Promise(ok => { const o = indexedDB.open('sosyal-kasa'); o.onsuccess = async () => { const d = o.result, all = {}; for (const s of ['meta', 'records', 'media']) all[s] = await new Promise(k => { const g = d.transaction(s).objectStore(s).getAll(); g.onsuccess = () => k(g.result); }); d.close(); const dec = u => new TextDecoder('latin1').decode(u); ok({ n: all.records.length, m: all.media.length, text: all.records.map(dec).join('') + all.media.map(dec).join('') + JSON.stringify(all.meta) }); }; });
(async () => {
  await new Promise(k => srv.listen(0, '127.0.0.1', k)); const URL_ = `http://127.0.0.1:${srv.address().port}/sosyal/`;
  const b = await chromium.launch(), errs = [];
  const open = async o => { const c = await b.newContext({ acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'], ...o }), p = await c.newPage(); p.setDefaultTimeout(10000); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); await p.goto(URL_); return p; };
  const shot = (p, n) => process.env.SHOT && p.screenshot({ path: path.join(process.env.SHOT, n + '.png') });
  const act = (p, a) => p.locator(`[data-act=${a}]`).first().click();
  try {
    const p = await open({ viewport: { width: 1100, height: 800 } });
    await p.locator('#pw2').waitFor(); await shot(p, 'kilit');
    await p.fill('#pw1', 'kisa'); await p.click('#lockGo'); assert.match(await p.textContent('#lockErr'), /10 karakter/);
    await p.fill('#pw1', PW); await p.fill('#pw2', PW); await p.check('#ack'); await p.click('#lockGo'); await p.locator('#app').waitFor();
    // Hesaplar (biri HTML içeren adla: işaretleme çalışmamalı)
    for (const [pl, ch, us, n] of [['instagram', '<img src=x onerror=alert(1)>', 'atolye', 1200], ['youtube', 'Atölye Kanalı', 'atolyetv', 540]]) {
      await act(p, 'newAcc'); await p.selectOption('#aP', pl); await p.fill('#aC', ch); await p.fill('#aU', us); await p.fill('#aE', 'ornek@example.com'); await p.fill('#aS', 'AYNI-parola-55'); await p.fill('#aF', String(n)); await p.click('#fGo'); await p.locator('#dlg').waitFor({ state: 'hidden' });
    }
    assert.equal(await p.locator('.acc').count(), 2); assert.equal(await p.locator('.acc img').count(), 0); assert.equal(await p.locator('.warn').count(), 2);
    assert(!(await p.textContent('#main')).includes('AYNI-parola')); await act(p, 'show'); assert((await p.textContent('#main')).includes('AYNI-parola-55'));
    await p.locator('[data-act=copy][data-key=password]').first().click(); await p.waitForTimeout(100); assert.equal(await p.evaluate(() => navigator.clipboard.readText()), 'AYNI-parola-55');
    await act(p, 'editAcc'); await p.fill('#aF', '1350'); await p.click('#fGo'); await p.locator('#dlg').waitFor({ state: 'hidden' }); assert.match(await p.textContent('.acc'), /\+150/); await shot(p, 'hesaplar');
    // Paylaşım: 4 MB'tan büyük (parçalı) görüntü
    const big = Buffer.concat([fs.readFileSync(path.join(ROOT, 'icon-512.png')), Buffer.alloc(9e6, 'GIZLIMEDYA')]), bf = path.join(tmp, 'foto.png'); fs.writeFileSync(bf, big);
    await p.click('[data-tab=posts]'); await act(p, 'newPost'); await p.fill('#pT', 'Yeni tablo'); await p.fill('#pC', 'Gizli açıklama metni'); await p.fill('#pH', '#hat'); await p.locator('[name=acc]').first().check(); await p.setInputFiles('#pFile', bf); await p.locator('#pM img').waitFor();
    await p.selectOption('#pS', 'planned'); await p.click('#fGo'); assert.match(await p.textContent('#fErr'), /zaman seç/); await p.fill('#pD', '2020-01-01T10:00'); await shot(p, 'form'); await p.click('#fGo'); await p.locator('#dlg').waitFor({ state: 'hidden' });
    assert.match(await p.textContent('#main'), /zamanı geçti/); await shot(p, 'paylasimlar');
    await act(p, 'openPost'); await p.locator('.view img').waitFor(); assert(await p.locator('.view img').evaluate(i => i.decode().then(() => i.naturalWidth === 512)));
    let [d] = await Promise.all([p.waitForEvent('download'), p.click('.view a')]); assert(fs.readFileSync(await d.path()).equals(big), 'medya bayt bayt aynı'); await act(p, 'markDone'); await p.locator('.tag.done').first().waitFor(); await act(p, 'close');
    // Diskte açık metin yok
    let x = await p.evaluate(dump); assert.equal(x.n, 3); assert.equal(x.m, 3); for (const w of ['AYNI-parola', 'ornek@example', 'atolye', 'GIZLIMEDYA', 'Yeni tablo', PW]) assert(!x.text.includes(w), 'açık metin: ' + w);
    // Yedek
    await p.click('[data-tab=settings]'); await shot(p, 'ayarlar'); [d] = await Promise.all([p.waitForEvent('download'), p.click('#main [data-act=backup]')]); const bk = path.join(tmp, 'y.kasa'); await d.saveAs(bk); assert(!fs.readFileSync(bk, 'latin1').includes('AYNI-parola'));
    // Ana şifre değişimi, kilit, yanlış ve doğru şifre
    await act(p, 'changePw'); const i = p.locator('#ask input'); await i.nth(0).fill(PW); await i.nth(1).fill(PW + '2'); await i.nth(2).fill(PW + '2'); await p.click('#ask .go'); await p.getByText('Ana şifre değişti').waitFor();
    await p.click('#lockBtn'); assert.equal(await p.textContent('#main'), ''); await p.fill('#pw1', PW); await p.click('#lockGo'); await p.getByText('Ana şifre yanlış').waitFor(); await p.fill('#pw1', PW + '2'); await p.click('#lockGo'); await p.locator('#app').waitFor();
    // Dışarıya bağlantı kapalı
    assert.equal(await p.evaluate(() => fetch('/').then(() => 'açık', () => 'kapalı')), 'kapalı'); errs.splice(0, errs.length, ...errs.filter(e => !/Content Security Policy|Fetch API/.test(e)));
    // Yeni cihaz (telefon): bozuk yedek reddedilir, sağlam yedek eski şifreyle açılır
    const q = await open({ viewport: { width: 390, height: 800 } }), cut = path.join(tmp, 'k.kasa'), flip = path.join(tmp, 'f.kasa'); const raw = fs.readFileSync(bk); fs.writeFileSync(cut, raw.subarray(0, raw.length - 50)); const fl = Buffer.from(raw); fl[fl.length - 100] ^= 1; fs.writeFileSync(flip, fl);
    await q.locator('#pw2').waitFor(); await q.setInputFiles('#restoreFile', cut); await q.getByText('sağlam bir Sosyal Kasa yedeği değil').waitFor();
    const res = async (f, pw) => { await q.setInputFiles('#restoreFile', f); await q.fill('#ask input', pw); await q.click('#ask .go'); };
    await res(bk, 'yanlis-sifre'); await q.getByText('Ana şifre yanlış').waitFor(); await res(flip, PW); await q.getByText('sağlam bir Sosyal Kasa yedeği değil').waitFor(); assert(await q.locator('#lock').isVisible());
    await res(bk, PW); await q.locator('.acc').first().waitFor(); assert.equal(await q.locator('.acc').count(), 2);
    for (const t of ['accounts', 'posts', 'settings']) { await q.click(`[data-tab=${t}]`); assert(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'yatay taşma: ' + t); await q.waitForTimeout(t === 'accounts' ? 3600 : 0); await shot(q, 'tel-' + t); }
    await q.click('[data-tab=posts]'); await act(q, 'openPost'); await q.locator('.view img').waitFor(); await shot(q, 'tel-detay');
    await act(q, 'delPost'); await q.click('#ask .go'); await q.locator('.empty').waitFor(); x = await q.evaluate(dump); assert.equal(x.m, 0);
    // Kaydedilmemiş form uyarısı ve otomatik kilit
    await act(q, 'newPost'); await q.fill('#pT', 'x'); await act(q, 'close'); assert(await q.locator('#ask').isVisible()); await q.click('#askNo'); assert(await q.locator('#pT').isVisible());
    await q.evaluate(() => { lastAct = 0; checkIdle(); }); assert(await q.locator('#lock').isVisible()); assert(!await q.locator('#dlg').isVisible());
    // Android köprüsü (sahte KasaApp): yedek parça parça yazılır, geri tuşu pencereyi kapatır, vazgeçince yedek sayılmaz
    const w = await open({ viewport: { width: 390, height: 800 } });
    await w.addInitScript(() => { const o = []; window.T = { o, yes: true }; window.KasaApp = { create: n => { T.name = n; setTimeout(() => kasaSaveReady(T.yes)); }, append: s => { o.push(atob(s)); return true; }, finish: () => (T.done = true), abort: () => {}, copy: (t, s) => { T.clip = [t, s]; } }; }); await w.reload();
    await w.locator('#pw2').waitFor(); await w.setInputFiles('#restoreFile', bk); await w.fill('#ask input', PW); await w.click('#ask .go'); await w.locator('.acc').first().waitFor();
    await w.locator('[data-act=copy][data-key=password]').first().click(); assert.deepEqual(await w.evaluate(() => T.clip), ['AYNI-parola-55', true]);
    await act(w, 'newAcc'); assert.equal(await w.evaluate(() => kasaBack()), true); await w.locator('#dlg').waitFor({ state: 'hidden' }); assert.equal(await w.evaluate(() => kasaBack()), false);
    await w.click('[data-tab=settings]'); await w.evaluate(() => { T.yes = false; }); await w.click('#main [data-act=backup]'); await w.waitForTimeout(500); assert(!await w.evaluate(() => T.done)); await w.evaluate(() => { T.yes = true; });
    await w.click('#main [data-act=backup]'); await w.getByText('Yedek kaydedildi').waitFor(); const ab = path.join(tmp, 'a.kasa'); fs.writeFileSync(ab, Buffer.from(await w.evaluate(() => btoa(T.o.join(''))), 'base64'));
    await res(ab, PW); await q.locator('#app').waitFor(); await q.click('[data-tab=accounts]'); assert.equal(await q.locator('.acc').count(), 2);
    // Görselden ekle: uydurma adreslerle çizilmiş hesap listesi okunur; aynı görsel ikinci kez seçilince kayıtlılar işaretsiz gelir
    const M = [['Ayşe Günes', 'aysegunes40@example.com'], ['misafir oyun', '66oyunoyun@example.com'], ['Kitap Kulübü', 'kitap.kulubu@example.com']], im = path.join(tmp, 'liste.png'), ip = await b.newPage({ viewport: { width: 1080, height: 700 } });
    await ip.setContent(`<body style="margin:0;font-family:sans-serif;background:#fff">${M.map(([a, m], i) => `<div style="padding:26px 40px 26px 170px;position:relative;border-bottom:6px solid #eef"><i style="position:absolute;left:46px;top:40px;width:80px;height:80px;border-radius:50%;background:#1a62c6"></i><div style="font-size:40px">${a}</div><div style="font-size:34px;color:#555">${m}<span style="position:absolute;right:40px">${i + 11}</span></div></div>`).join('')}`); await ip.screenshot({ path: im }); await ip.close();
    await w.click('[data-tab=accounts]'); await w.setInputFiles('#ocrFile', im); await w.locator('#om2').waitFor({ timeout: 60000 }); await shot(w, 'tel-gorsel'); assert.deepEqual(await w.locator('[id^=om]').evaluateAll(l => l.map(x => x.value)), M.map(m => m[1])); assert.deepEqual(await w.locator('[id^=on]').evaluateAll(l => l.map(x => x.value)), M.map(m => m[0]));
    assert(await w.evaluate(() => document.querySelector('#dlg').scrollWidth <= document.querySelector('#dlg').clientWidth)); await w.click('#fGo'); await w.locator('#dlg').waitFor({ state: 'hidden' }); assert.equal(await w.locator('.acc').count(), 5);
    await w.setInputFiles('#ocrFile', im); await w.locator('#ok2').waitFor({ timeout: 60000 }); assert.equal(await w.locator('#dlg input:checked').count(), 0); await act(w, 'close'); await w.click('#ask .go');
    // Bir e-postaya tek seferde altı hesap (ikisi aynı platformda); e-posta değişince hepsi birlikte taşınır
    assert.equal(await w.locator('.grp').count(), 4); const G = m => w.locator(`.grp[data-mail="${m}"]`), g = G('aysegunes40@example.com'); await g.locator('summary').click(); await g.locator('[data-act=addTo]').click();
    for (const k of ['instagram', 'instagram', 'youtube', 'tiktok', 'facebook', 'x', 'etsy']) await w.click(`[data-p=${k}]`);
    for (let k = 0; k < 6; k++) { await w.fill('#nU' + k, 'ayse' + k); await w.fill('#nS' + k, 'Gizli-Parola-' + k); } await w.locator('.newrow > .row [data-x]').last().click(); await w.locator('.more summary').first().click(); await w.fill('#nF0', '321'); await w.locator('#nX0 [data-k=Biyografi]').click(); await w.fill('#nx0-0v', 'Toplu biyografi'); await w.locator('#nX0 [data-k=Konu]').click(); await w.locator('#nX0 .xrow [data-x]').last().click(); assert.equal(await w.locator('.newrow').count(), 6); await shot(w, 'tel-coklu'); assert.equal(await w.textContent('#fGo'), '6 hesabı kaydet');
    assert(await w.evaluate(() => document.querySelector('#dlg').scrollWidth <= document.querySelector('#dlg').clientWidth)); await w.click('#fGo'); await w.locator('#dlg').waitFor({ state: 'hidden' });
    assert.equal(await g.locator('.acc').count(), 7); assert.match(await g.locator('summary').textContent(), /6 sosyal medya hesabı/); assert(await g.evaluate(d => d.open)); await w.evaluate(() => scrollTo(0, 0)); await w.waitForTimeout(3600); await shot(w, 'tel-gruplar');
    assert(await w.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await w.fill('#q', 'ayse3'); assert.equal(await w.locator('.acc').count(), 1); assert(await w.locator('.acc').isVisible()); await w.fill('#q', '');
    await g.locator('[data-act=editAcc]').first().click(); await w.fill('#aE', 'yeni@example.com'); await w.click('#fGo'); await w.click('#ask .go'); await w.locator('#dlg').waitFor({ state: 'hidden' }); assert.equal(await G('yeni@example.com').locator('.acc').count(), 7); assert.equal(await g.count(), 0);
    // Ek bilgiler: hazır ve kendi adını verdiğin alanlar; gizli olan kartta görünmez, aramada çıkmaz; boş satır kaydedilmez
    const y = G('yeni@example.com'), ig = y.locator('.acc', { hasText: 'ayse0' }); assert.match(await ig.textContent(), /321 takipçi[^]*BiyografiToplu biyografi/);
    await ig.locator('[data-act=editAcc]').click(); await w.locator('#aX [data-k="Ödeme bilgisi"]').click(); await w.fill('#ax1v', 'TR-GIZLI-77'); await w.locator('#aX [data-k=""]').click(); await w.fill('#ax2k', '<b>Reklam</b>'); await w.fill('#ax2v', 'satır 1\nsatır 2'); await w.locator('#aX [data-k=Konu]').click(); await w.locator('#aX').scrollIntoViewIfNeeded(); await shot(w, 'tel-ekbilgi');
    assert(await w.evaluate(() => document.querySelector('#dlg').scrollWidth <= document.querySelector('#dlg').clientWidth)); await w.click('#fGo'); await w.locator('#dlg').waitFor({ state: 'hidden' });
    let tx = await ig.textContent(); assert(tx.includes('<b>Reklam</b>') && tx.includes('satır 1\nsatır 2') && tx.includes('Ödeme bilgisi') && !tx.includes('TR-GIZLI') && !tx.includes('Konu')); await ig.scrollIntoViewIfNeeded(); await shot(w, 'tel-ekkart');
    await ig.locator('[data-act=copy][data-key="x:1"]').click(); assert.deepEqual(await w.evaluate(() => T.clip), ['TR-GIZLI-77', true]); await ig.locator('[data-act=show][data-key="x:1"]').click(); assert((await ig.textContent()).includes('TR-GIZLI-77'));
    await w.fill('#q', 'satır 2'); assert.equal(await w.locator('.acc').count(), 1); await w.fill('#q', 'TR-GIZLI'); assert.equal(await w.locator('.acc').count(), 0); await w.fill('#q', '');
    // Silme
    await p.click('[data-tab=settings]'); await act(p, 'wipe'); await p.fill('#ask input', PW + '2'); await p.click('#ask .go'); await p.locator('#pw2').waitFor(); x = await p.evaluate(dump); assert.equal(x.n + x.m, 0);
    assert.deepEqual(errs.filter(e => !/^Error: (Bu dosya sağlam|Ana şifre yanlış)/.test(e)), []); // beklenen iki hata dışında
    console.log('Sosyal Kasa: tamam');
  } finally { await b.close(); srv.close(); fs.rmSync(tmp, { recursive: true, force: true }); }
})().catch(e => { console.error(e); process.exit(1); });
