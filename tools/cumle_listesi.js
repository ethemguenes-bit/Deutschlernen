// Seslendirilecek cümlelerin listesi: sayfayı Playwright'ta açar, uygulamanın kendi verisinden cümleleri alır ve JSON yazar.
//   node tools/cumle_listesi.js > liste.json      (tools/cumle_ses_uret.py bunu kendisi çağırır)
// Kapsam: cümle desteleri (BUILTIN), kelime örnek cümleleri (KELIME_EK, ILERI_EK), hikâye cümleleri (STORIES),
// mesleki modüller (MESLEK: kelime, kalıp, diyalog) ve hafıza kartlarının örnekleri (HAFIZA).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/json' };

const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});

server.listen(0, async () => {
  const b = await chromium.launch();
  try {
    const page = await b.newPage();
    await page.addInitScript(() => { navigator.serviceWorker && Object.defineProperty(navigator, 'serviceWorker', { value: undefined }); });
    await page.goto(`http://localhost:${server.address().port}/index.html`);
    await page.waitForFunction(() => typeof BUILTIN !== 'undefined' && BUILTIN.length > 0);
    const out = await page.evaluate(() => {
      const s = x => (typeof x === 'string' ? x.trim() : '');
      return {
        deste: BUILTIN.map(x => s(x.de)),
        ornek: [...Object.values(window.KELIME_EK || {}).map(v => s(v[1])), ...Object.values(window.ILERI_EK || {}).map(v => s(v[0]))],
        // [cümle, ses]: K = Katja (kadın), C = Conrad (erkek)
        meslek: MESLEK.flatMap(m => [...m.k.filter(x => !(window.KELIME_SES || {})[x.de]).map(x => [x.de, 'C']), ...m.s.map(x => [x.de, 'C']), ...m.d.flatMap(d => d.l.map(l => [l.de, d.ses[l.k === 'A' ? 0 : 1]]))]),
        hafiza: HAFIZA.map(x => s(x.ex && x.ex[0])),
        hikaye: STORIES.flatMap(st => (st.sents || []).map(x => s(Array.isArray(x) ? x[0] : x))),
      };
    });
    process.stdout.write(JSON.stringify(out));
  } finally { await b.close(); server.close(); }
});
