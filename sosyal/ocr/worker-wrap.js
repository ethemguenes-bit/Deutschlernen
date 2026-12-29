// Yazı okuyucu (Tesseract): dil verisini dosyadan verir, ağa hiç çıkmaz. Barkod'un ocr klasörünün yeri ? sonrasında gelir.
const B = self.location.search.slice(1);
importScripts(B + 'eng-data.js', 'tur-data.js');
self.fetch = url => {
  const m = /(eng|tur)\.traineddata(\.gz)?$/.exec(String(url));
  if (!m) return Promise.reject(new Error('Ağ kapalı'));
  const s = atob(m[1] === 'eng' ? self.ENG_TRAINEDDATA_B64 : self.TUR_TRAINEDDATA_B64), a = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
  return Promise.resolve(new Response(a));
};
importScripts(B + 'worker.min.js');
