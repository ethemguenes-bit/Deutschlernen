// Satzheft service worker: works offline after the first visit.
// Bump VERSION whenever app files change so phones pick up the new version.
const VERSION = 'satzheft-v66';
const SHELL = ['./', './index.html', './blocks.js', './kilavuz.js', './insa.js', './poliglot.js', './onek.js', './tekrar.js', './kelimeek.js', './ileri.js', './bugun.js', './rehber.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './rehber/pruefung.js', './rehber/sinavveri.js', './rehber/sinav.js', './rehber/verben.js', './rehber/engine.js', './rehber/alltag.js', './rehber/bild.js', './rehber/bilder.js', './rehber/bild2.js', './rehber/bild3.js', './rehber/bildwort.js', './rehber/planen.js', './rehber/briefe.js', './rehber/briefe2.js', './rehber/briefe3.js',
  './rehber/grammatik.js', './rehber/b2.js', './rehber/b2briefe.js', './rehber/b2sprechen.js', './rehber/b2extra.js', './rehber/c1.js', './rehber/c1texte.js', './rehber/c1extra.js', './rehber/c1wort2.js', './rehber/c1wort3.js', './rehber/c1nominal.js', './rehber/woerter.js', './rehber/kelimebild.js'];

// Resimler sürümden bağımsız ayrı önbellekte durur; yeni sürüm onları silmez. Yeni resim eklenince bu listeye de ekle.
const IMG_CACHE = 'satzheft-img-v1';
const IS_IMG = u => /\/img\/.+\.(jpg|webp)$/.test(new URL(u).pathname);
const IMAGES = [
  ...`agree.jpg angry.jpg fate.jpg happy.jpg luck.jpg mistake.jpg ok.jpg relief.jpg sad.jpg sound.jpg stop.jpg success.jpg support.jpg surprise.jpg talk.jpg think.jpg time.jpg worry.jpg`.split(' ').map(f => './img/ifade/' + f),
  ...`abendessen.jpg apotheke.jpg arzt.jpg bahnhof.jpg bau.jpg buero.jpg bus.jpg cafe.jpg ehrenamt.jpg eltern.jpg fahrrad.jpg fitness.jpg flughafen.jpg friseur.jpg garten.jpg geburtstag.jpg hausarbeit.jpg hochzeit.jpg homeoffice.jpg hund.jpg kasse.jpg kita.jpg kochen.jpg kurs.jpg markt.jpg medien.jpg meer.jpg muell.jpg park.jpg pflege.jpg picknick.jpg restaurant.jpg schule.jpg umzug.jpg weihnachtsmarkt.jpg wohnung.jpg`.split(' ').map(f => './rehber/img/bild/' + f),
  ...`001_buch.webp 002_tisch.webp 003_stuhl.webp 004_tuer.webp 005_fenster.webp 006_haus.webp 007_bett.webp 008_schrank.webp 009_sofa.webp 010_lampe.webp 011_kuehlschrank.webp 012_herd.webp 013_fernseher.webp 014_uhr.webp 015_handy.webp 016_computer.webp 017_dusche.webp 018_kueche.webp 019_wasser.webp 020_brot.webp 021_kaffee.webp 022_tee.webp 023_milch.webp 024_apfel.webp 025_ei.webp 026_kaese.webp 027_fisch.webp 028_kartoffel.webp 029_tomate.webp 030_banane.webp 031_orange.webp 032_suppe.webp 033_kuchen.webp 034_schokolade.webp 035_flasche.webp 036_glas.webp 037_tasse.webp 038_teller.webp 039_gabel.webp 040_loeffel.webp 041_mann.webp 042_frau.webp 043_kind.webp 044_baby.webp 045_familie.webp 046_junge.webp 047_maedchen.webp 048_grossmutter.webp 049_grossvater.webp 050_lehrer.webp 051_kopf.webp 052_auge.webp 053_ohr.webp 054_nase.webp 055_mund.webp 056_zahn.webp 057_hand.webp 058_fuss.webp 059_bein.webp 060_haar.webp 061_auto.webp 062_bus.webp 063_zug.webp 064_fahrrad.webp 065_flugzeug.webp 066_taxi.webp 067_strassenbahn.webp 068_ampel.webp 069_haltestelle.webp 070_bahnhof.webp 071_koffer.webp 072_tasche.webp 073_schule.webp 074_krankenhaus.webp 075_supermarkt.webp 076_baeckerei.webp 077_sonne.webp 078_wolke.webp 079_baum.webp 080_blume.webp 081_hund.webp 082_katze.webp 083_berg.webp 084_meer.webp 085_strand.webp 086_wald.webp 087_hose.webp 088_hemd.webp 089_tshirt.webp 090_pullover.webp 091_jacke.webp 092_mantel.webp 093_kleid.webp 094_schuhe.webp 095_brille.webp 096_heft.webp 097_bleistift.webp 098_zeitung.webp 099_fussball.webp 100_geld.webp`.split(' ').map(f => './rehber/img/kelime/' + f),
];
let imgJob = null;
async function cacheImages() {
  const c = await caches.open(IMG_CACHE);
  for (const u of IMAGES) {
    if (await c.match(u)) continue;
    try { const res = await fetch(u); if (res.ok) await c.put(u, res); } catch (e) { return; } // bağlantı yok: sonraki açılışta kaldığı yerden
  }
}
self.addEventListener('message', e => {
  if (e.data !== 'cache-images') return;
  if (!imgJob) imgJob = cacheImages().finally(() => { imgJob = null; });
  e.waitUntil(imgJob);
});
self.addEventListener('install', e => {
  // cache: 'reload' skips the phone's HTTP cache so a new version never stores an old copy of the page.
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('satzheft-') && k !== VERSION && k !== IMG_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // DHL Almancası ayrı bir uygulamadır (dhl/ klasörü, kendi service worker'ı); ona karışma.
  if (/\/dhl(\/|\.html$)/.test(new URL(req.url).pathname)) return;
  // Zikirmatik ayrı bir uygulamadır (zikirmatik/ yalnızca yönlendirir); Satzheft önbelleğine karışmasın.
  if (/\/zikirmatik(\/|$)/.test(new URL(req.url).pathname)) return;
  // The page itself: ask the server every time (no-cache revalidates instead of trusting GitHub Pages' 10-minute cache),
  // fall back to the cached copy offline.
  if (req.mode === 'navigate') {
    // Each page (index.html, rehber.html) is cached under its own address.
    const path = new URL(req.url).pathname;
    const page = /rehber\.html$/.test(path) ? './rehber.html' : './index.html';
    e.respondWith(fetch(req.url, { cache: 'no-cache' }).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(page, copy)); return res; })
      .catch(() => caches.match(page)));
    return;
  }
  // Rehber data files: network first (no-cache revalidates), cached copy offline.
  if (/\/rehber\/[^/]+\.js$/.test(new URL(req.url).pathname)) {
    e.respondWith(fetch(req.url, { cache: 'no-cache' }).then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req, { ignoreSearch: true })));
    return;
  }
  // Everything else (icons, fonts): cache first, then network, keeping a copy.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(IS_IMG(req.url) ? IMG_CACHE : VERSION).then(c => c.put(req, copy)); }
    return res;
  })));
});
