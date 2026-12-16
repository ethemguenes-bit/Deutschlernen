// Dil verisini .gz dosyası yerine eng-data.js içinden verir (Claude sayfaları .gz sunamaz), sonra Tesseract worker'ını yükler.
importScripts('eng-data.js');
const realFetch = self.fetch.bind(self);
self.fetch = (url, ...rest) => {
  if (/eng\.traineddata(\.gz)?$/.test(String(url))) {
    const s = atob(self.ENG_TRAINEDDATA_B64), a = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
    return Promise.resolve(new Response(a));
  }
  return realFetch(url, ...rest);
};
importScripts('worker.min.js');
