// Sınırlar ve bütçe. Saklananlar: ay başına harcanan tutar, gün başına takma ad → mesaj sayısı. Konuşma metni saklanmaz.
// "ayir" model çağrısından ÖNCE olabilecek en yüksek ücreti bütçeden düşer; "kapat" gerçek ücretle değiştirir.
// Çağrı yarıda kalırsa ayrılan tutar harcanmış sayılır: tavan hiçbir durumda aşılmaz.
export const gunAy = (t = Date.now()) => { const s = new Date(t).toISOString(); return { gun: s.slice(0, 10), ay: s.slice(0, 7) }; };
export async function ayir(depo, { ad, mikro, gunlukMesaj, butceMikro, t }) {
  const { gun, ay } = gunAy(t), G = (await depo.get('gun')) || {}, A = (await depo.get('ay')) || {};
  const g = G.gun === gun ? G : { gun, n: {} }, a = A.ay === ay ? A : { ay, mikro: 0 }, n = g.n[ad] || 0;
  if (n >= gunlukMesaj) return { hata: 'gunluk' };
  if (a.mikro + mikro > butceMikro) return { hata: 'butce' };
  g.n[ad] = n + 1; a.mikro += mikro;
  await depo.put('gun', g); await depo.put('ay', a);
  return { ay, gun, kalan: gunlukMesaj - n - 1 };
}
/* gercek: 0 → ücretsiz başarısız çağrı, mesaj hakkı da geri verilir */
export async function kapat(depo, { ad, ay, gun, ayrilan, gercek }) {
  const A = await depo.get('ay'); if (A && A.ay === ay) { A.mikro = Math.max(0, A.mikro - ayrilan + gercek); await depo.put('ay', A); }
  if (!gercek) { const G = await depo.get('gun'); if (G && G.gun === gun && G.n[ad]) { G.n[ad]--; await depo.put('gun', G); } }
}
export async function kalan(depo, { ad, gunlukMesaj, t }) { const { gun } = gunAy(t), G = await depo.get('gun'); return gunlukMesaj - ((G && G.gun === gun && G.n[ad]) || 0); }
