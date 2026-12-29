// APK'yı açık bir Android öykünücüsünde (userdebug) uçtan uca dener. Çalıştırma: node sosyal-android/cihaz-testi.js <apk>
const { execFileSync } = require('child_process'), assert = require('assert'), fs = require('fs');
const adb = (...a) => execFileSync('adb', a, { maxBuffer: 1e9, timeout: 60000 }), sh = c => adb('shell', c).toString().trim();
const sleep = ms => new Promise(r => setTimeout(r, ms)), PKG = 'com.ethemguenes.sosyalkasa', PW = 'deneme-sifre-12';
let ws, seq = 0; const wait = new Map();
async function until(f, what, ms = 40000) { const t = Date.now(); let e; while (Date.now() - t < ms) { try { const r = await f(); if (r) return r; } catch (x) { e = x; } await sleep(500); } throw new Error('Olmadı: ' + what + (e ? ' / ' + e.message : '')); }
async function connect() {
  await until(async () => {
    const pid = sh('pidof ' + PKG); adb('forward', 'tcp:9333', 'localabstract:webview_devtools_remote_' + pid);
    const l = await (await fetch('http://127.0.0.1:9333/json')).json(); const w = new WebSocket(l[0].webSocketDebuggerUrl);
    await new Promise((ok, no) => { w.onopen = ok; w.onerror = () => no(new Error('ws')); }); ws = w;
    w.onmessage = m => { const d = JSON.parse(m.data); if (wait.has(d.id)) { wait.get(d.id)(d.result); wait.delete(d.id); } }; return true;
  }, 'sayfaya bağlanma');
}
async function js(expression) {
  const id = ++seq, r = await Promise.race([new Promise(ok => { wait.set(id, ok); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true, userGesture: true } })); }), sleep(30000).then(() => { throw new Error('zaman aşımı: ' + expression.slice(0, 60)); })]);
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value;
}
const shot = n => { const f = `ekran-${n}.png`; fs.writeFileSync(f, adb('exec-out', 'screencap', '-p')); };
const ok = t => console.log('TAMAM', t);
async function tap(re, what) { await until(() => {
  sh('uiautomator dump /sdcard/u.xml'); const x = sh('cat /sdcard/u.xml');
  for (const n of x.match(/<node [^>]*>/g) || []) { const t = (n.match(/ text="([^"]*)"/) || [])[1] || (n.match(/content-desc="([^"]*)"/) || [])[1] || ''; const b = n.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/); if (re.test(t) && b) { sh(`input tap ${(+b[1] + +b[3]) >> 1} ${(+b[2] + +b[4]) >> 1}`); return true; } }
}, what); }
const focus = () => sh('dumpsys window | grep mCurrentFocus');
const unlock = async () => { await until(() => js(`!lock.hidden && !!lockText.textContent && !fresh`), 'kilit ekranı'); await js(`pw1.value='${PW}'; lockGo.click()`); await until(() => js(`!app.hidden && !!S`), 'kilit açma'); };
(async () => {
  if (process.argv[3]) { // güncelleme: eski sürümde girilen kayıtlar, yeni APK üzerine kurulunca duruyor mu?
    const ver = () => sh(`dumpsys package ${PKG} | grep versionName`); adb('install', process.argv[3]); const old = ver(); sh(`am start -W -n ${PKG}/.MainActivity`); await connect(); await until(() => js(`fresh && lockText.textContent.length>40`), 'eski sürüm');
    await js(`pw1.value=pw2.value='${PW}'; ack.checked=true; lockGo.click()`); await until(() => js(`!app.hidden && !!S`), 'eski sürümde kasa'); await js(`document.querySelector('[data-act=newAcc]').click(); aC.value='Eski Kayıt'; aE.value='eski@example.com'; aS.value='Eski-Parola-1'; fGo.click()`); await until(() => js(`S.accounts.length===1 && !dlg.open`), 'eski sürümde hesap'); await sleep(1500);
    adb('install', '-r', process.argv[2]); assert.notEqual(ver(), old); sh(`am start -W -n ${PKG}/.MainActivity`); await connect(); await unlock(); assert.equal(await js(`S.accounts[0].channel+S.accounts[0].password+S.bad`), 'Eski KayıtEski-Parola-10'); assert(await js(`!!document.querySelector('.grp .acc')`)); ok(`üzerine kurunca kayıtlar duruyor (${old} → ${ver()})`); sh('pm clear ' + PKG);
  }
  adb('install', '-r', process.argv[2]); sh('logcat -G 16M'); sh(`am start -W -n ${PKG}/.MainActivity`); await connect();
  await until(() => js(`typeof KasaApp==='object' && isSecureContext && lockText.textContent.length>40`), 'ilk ekran'); await sleep(1500); shot('1-kilit'); ok('internet izni olmadan sayfa açıldı; WebView ' + await js(`navigator.userAgent.match(/Chrome\\/[\\d.]+/)[0]`));
  await js(`pw1.value=pw2.value='${PW}'; ack.checked=true; lockGo.click()`); await until(() => js(`!app.hidden`), 'kasa kurma'); ok('kasa kuruldu');
  await js(`document.querySelector('[data-act=newAcc]').click(); aC.value='Deneme Kanalı'; aU.value='deneme'; aE.value='deneme@example.com'; aS.value='Parola-Deneme-1'; aL.value='example.com/x'; fGo.click()`); await until(() => js(`getComputedStyle(document.body).backgroundColor==='rgb(255, 255, 255)' && !!document.querySelector('.acc') && !dlg.open`), 'hesap'); await sleep(800); shot('2-hesap'); ok('hesap kaydedildi');
  await js(`(async()=>{document.querySelector('[data-tab=posts]').click(); document.querySelector('[data-act=newPost]').click(); pT.value='Deneme'; const c=document.createElement('canvas');c.width=c.height=400;const g=c.getContext('2d');g.fillStyle='#c23a17';g.fillRect(0,0,400,400); const b=await new Promise(r=>c.toBlob(r)); const d=new DataTransfer(); d.items.add(new File([b,new Uint8Array(9e6)],'resim.png',{type:'image/png'})); pFile.files=d.files; pFile.onchange({target:pFile})})()`);
  await until(() => js(`!!document.querySelector('#pM img')`), 'küçük resim'); await js(`fGo.click()`); await until(() => js(`!!document.querySelector('.post img') && !dlg.open`), 'paylaşım'); ok('9 MB dosyalı paylaşım kaydedildi');
  await js(`(async()=>{document.querySelector('[data-tab=accounts]').click(); const c=document.createElement('canvas');c.width=1080;c.height=500;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1080,500);[['Zeynep Deneme','zeynep40@example.com'],['misafir oyun','66oyunoyun@example.com']].forEach(([a,m],i)=>{g.fillStyle='#1a62c6';g.beginPath();g.arc(90,110+i*200,40,0,7);g.fill();g.fillStyle='#222';g.font='40px sans-serif';g.fillText(a,175,100+i*200);g.font='34px sans-serif';g.fillText(m,175,150+i*200)}); const b=await new Promise(r=>c.toBlob(r)); const d=new DataTransfer(); d.items.add(new File([b],'l.png',{type:'image/png'})); ocrFile.files=d.files; ocrFile.dispatchEvent(new Event('change'))})()`);
  await until(() => js(`!!document.getElementById('om1')`), 'görselden okuma: ', 90000).catch(async e => { throw new Error(e.message + await js(`document.getElementById('toast').textContent + dlg.textContent.slice(0,200)`)); }); shot('2b-gorsel'); assert.equal(await js(`om0.value+' '+om1.value+' '+on0.value`), 'zeynep40@example.com 66oyunoyun@example.com Zeynep Deneme'); await js(`document.querySelector('[data-act=close]').click()`); await js(`document.querySelector('#ask .go').click()`); await until(() => js(`!dlg.open`), 'pencere kapanma'); ok('görseldeki adresler internetsiz okundu');
  sh('am force-stop ' + PKG); sh(`am start -W -n ${PKG}/.MainActivity`); await connect(); await unlock(); assert.equal(await js(`S.accounts[0].password+S.posts.length+S.bad`), 'Parola-Deneme-110'); ok('kapatıp açınca kayıtlar duruyor');
  await js(`document.querySelector('[data-tab=posts]').click(); document.querySelector('.post').click()`); await until(() => js(`document.querySelector('.view img')?.naturalWidth===400`), 'medya açma'); await sleep(800); shot('3-paylasim'); ok('medya şifresi çözülüp gösterildi');
  sh('input keyevent 4'); await until(() => js(`!dlg.open`), 'geri tuşu'); ok('geri tuşu pencereyi kapattı');
  await js(`document.querySelector('[data-tab=accounts]').click(); document.querySelector('[data-act=copy][data-key=password]').click()`); await sleep(1000); ok('kopyalama hatasız: ' + await js(`toast.textContent||document.getElementById('toast').textContent`));
  await js(`document.querySelector('[data-tab=settings]').click(); document.querySelector('#main [data-act=backup]').click()`); await until(() => /documentsui/i.test(focus()), 'kayıt yeri seçici'); await sleep(1500); shot('4-kayit-yeri'); await tap(/^(save|kaydet)$/i, 'Kaydet düğmesi');
  await until(() => js(`S.settings.lastBackup>0`), 'yedek'); const f = sh('ls /sdcard/Download/*.kasa /sdcard/*/*.kasa 2>/dev/null').split('\n')[0]; adb('pull', f, 'yedek.kasa'); const raw = fs.readFileSync('yedek.kasa'); assert.equal(raw.subarray(0, 6).toString(), 'KASA1\n'); assert(raw.length > 9e6); assert(!raw.includes('Parola-Deneme')); ok('şifreli yedek yazıldı: ' + raw.length + ' bayt');
  // Kayıt yeri seçilirken Android uygulamayı kapatırsa: kilit ekranıyla açılır, kayıtlar durur, boş dosya kalmaz
  const kasalar = () => sh('ls /sdcard/Download | grep -c kasa || true'), once = kasalar(); await sleep(61000 - Date.now() % 60000);
  await js(`document.querySelector('#main [data-act=backup]').click()`); await until(() => /documentsui/i.test(focus()), 'kayıt yeri seçici 2'); await sleep(1500); sh('su 0 kill -9 $(pidof ' + PKG + ')'); await sleep(1500); await tap(/^(save|kaydet)$/i, 'Kaydet düğmesi 2');
  await until(() => focus().includes(PKG), 'uygulamaya dönüş'); await connect(); await unlock(); assert.equal(await js(`S.accounts.length+S.posts.length+S.bad`), 2); assert.equal(kasalar(), once); shot('6-kapanma'); ok('dosya seçilirken kapatılınca kayıtlar duruyor, boş dosya kalmadı');
  for (let tur = 1; tur <= 3; tur++) {
  sh(`pm clear ${PKG}`); sh(`am start -W -n ${PKG}/.MainActivity`); await connect(); await until(() => js(`fresh && lockText.textContent.length>40`), 'boş kasa'); await js(`lockRestore.click()`); await until(() => /documentsui/i.test(focus()), 'dosya seçici'); await sleep(1500); shot('5-dosya-sec'); 
  for (let k = 0; k < 6 && /documentsui/i.test(focus()); k++) { await tap(/^sosyal-kasa.*\.kasa$/, 'yedek dosyası'); await sleep(3000); } assert(focus().includes(PKG), 'dosya seçilemedi: ' + focus());
  await until(() => js(`ask.id==='ask'?ask.open:document.getElementById('ask').open`), 'yedek şifresi penceresi'); await js(`document.querySelector('#ask input').value='${PW}'; document.querySelector('#ask .go').click()`); await until(() => js(`!!S && S.accounts.length===1 && S.posts.length===1`), 'geri yükleme'); ok('yedek geri yüklendi, tur ' + tur);
  }
  ws.send(JSON.stringify({ id: ++seq, method: 'Page.crash' })); await sleep(3000); assert(focus().includes(PKG), 'sayfa işlemi çökünce uygulama kapandı: ' + focus()); await connect(); await unlock(); assert.equal(await js(`S.accounts.length+S.posts.length+S.bad`), 2); await sleep(500); ok('sayfa işlemi çökünce uygulama açık kaldı, kayıtlar duruyor');
  await js(`document.querySelector('[data-tab=accounts]').click(); document.querySelector('.acc a').click()`); await until(() => !focus().includes(PKG), 'bağlantı'); ok('bağlantı dışarıda açıldı: ' + focus().slice(-60));
  sh(`am start -n ${PKG}/.MainActivity`); await sleep(2000); assert(await js(`!!S`)); sh('input keyevent 4'); await until(() => !focus().includes(PKG), 'geri ile çıkış'); ok('geri tuşu uygulamayı arka plana aldı');
  assert(!/FATAL EXCEPTION/.test(sh(`logcat -d -s AndroidRuntime`))); console.log('BÜTÜN CİHAZ TESTLERİ GEÇTİ'); process.exit(0);
})().catch(e => { console.log('HATA', e.message); try { shot('hata'); console.log(focus()); } catch {} process.exit(1); });
