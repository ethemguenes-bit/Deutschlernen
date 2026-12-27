// İstek denetimi ve akış. Dış dünya parametreyle gelir (cagir: model çağrısı, sayac: sınırlar); böylece ağ ve anahtar olmadan test edilir.
import { SEVIYE, SENARYO, YONERGE, BICIM } from './istem.js';
import { KONULAR } from './konular.js';
export const EN_COK_TUR = 12, EN_COK_HARF = 500, EN_COK_CIKTI = 4000;
const KONU = new Set(KONULAR.split('\n').map(l => l.split(' ')[0])), bayt = s => new TextEncoder().encode(s).length;
export class ModelHatasi extends Error { constructor(kod, ucretsiz) { super(kod); this.kod = kod; this.ucretsiz = ucretsiz; } }

export function ayarOku(env) {
  const say = (v, en) => { const n = Number(v); return Number.isFinite(n) && n > 0 && n <= en ? n : 0; };
  const a = { model: env.MODEL, girdi: say(env.FIYAT_GIRDI, 1000), cikti: say(env.FIYAT_CIKTI, 1000), gunlukMesaj: Math.floor(say(env.GUNLUK_MESAJ, 1000)), butceMikro: say(env.AYLIK_BUTCE_USD, 1000) * 1e6, yedek: env.YEDEK_MODEL || '' };
  try { a.kodlar = JSON.parse(env.KODLAR || ''); } catch (e) { a.kodlar = null; }
  a.tamam = !!(env.ANTHROPIC_API_KEY && a.model && a.girdi && a.cikti && a.gunlukMesaj && a.butceMikro && a.kodlar && Object.keys(a.kodlar).length);
  return a;
}
export async function kimlik(istek, kodlar) {
  const m = /^Bearer ([0-9a-f-]{35})$/.exec(istek.headers.get('authorization') || ''); if (!m) return null;
  const oz = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(m[1])))].map(b => b.toString(16).padStart(2, '0')).join('');
  let ad = null; for (const [k, h] of Object.entries(kodlar)) { let f = String(h).length ^ oz.length; for (let i = 0; i < oz.length; i++) f |= oz.charCodeAt(i) ^ String(h).charCodeAt(i); if (!f) ad = k; }
  return ad;
}
/* Gövde: { seviye, senaryo, zayif: [konu], gecmis: [{ r: 'o' (öğretmen) | 'b' (öğrenci), t }] } · geçmiş boşsa konuşmayı öğretmen başlatır */
export function denetle(g) {
  if (!g || typeof g !== 'object' || !SEVIYE.includes(g.seviye)) return null;
  const s = SENARYO.find(x => x[0] === g.senaryo), H = g.gecmis; if (!s || !Array.isArray(H) || H.length > 2 * EN_COK_TUR) return null;
  if (H.length % 2 || !H.every((x, i) => x && x.r === (i % 2 ? 'b' : 'o') && typeof x.t === 'string' && x.t.trim() && x.t.length <= (x.r === 'b' ? EN_COK_HARF : 1500))) return null;
  const zayif = Array.isArray(g.zayif) ? [...new Set(g.zayif)].filter(k => KONU.has(k)).slice(0, 5) : [];
  if (s[0] === 'hata' && !zayif.length) return null;
  return { seviye: g.seviye, s, zayif, gecmis: H };
}
export function istemKur(d, ayar) {
  const oturum = `Session block\nLearner level: ${d.seviye}\nRole and situation: ${d.s[3]}${d.zayif.length ? `\nWeak grammar topics of the learner: ${d.zayif.join(', ')}` : ''}`;
  return {
    model: ayar.model, max_tokens: EN_COK_CIKTI, output_config: { effort: 'low', format: BICIM },
    system: [{ type: 'text', text: YONERGE, cache_control: { type: 'ephemeral' } }, { type: 'text', text: oturum }],
    messages: [{ role: 'user', content: 'Start the dialogue with your first line.' }, ...d.gecmis.map(x => ({ role: x.r === 'o' ? 'assistant' : 'user', content: x.t }))],
  };
}
/* Mikro dolar. Fiyatlar: milyon token başına dolar = token başına mikro dolar. Bir token en az bir bayttır; önbelleğe yazma 1,25 kat; yedek model de çalışabileceği için 3 kat pay. */
export const enCokUcret = (p, a) => Math.ceil(((bayt(JSON.stringify(p)) + 2000) * 1.25 * a.girdi + p.max_tokens * a.cikti) * (a.yedek ? 3 : 1));
export function gercekUcret(u, a) {
  const L = u && Array.isArray(u.iterations) && u.iterations.length ? u.iterations : [u || {}], y = L.some(x => x.type === 'fallback_message') ? 1.5 : 1;
  return Math.ceil(y * L.reduce((t, x) => t + ((x.input_tokens || 0) + 1.25 * (x.cache_creation_input_tokens || 0) + 0.1 * (x.cache_read_input_tokens || 0)) * a.girdi + (x.output_tokens || 0) * a.cikti, 0));
}
const tekSoru = s => { const i = s.indexOf('?'); return i >= 0 && s.indexOf('?', i + 1) > 0 ? s.slice(0, i + 1) : s; };
/* Model çıktısı sıkı denetlenir; biçimi bozuk yanıt kullanıcıya gösterilmez */
export function yanitOku(metin, ilk) {
  let o; try { o = JSON.parse(metin); } catch (e) { return null; }
  const S = ['degerlendirme', 'duzeltilmis_de', 'aciklama_tr', 'konu', 'cevap_de', 'cevap_tr'];
  if (!o || S.some(k => typeof o[k] !== 'string') || !BICIM.schema.properties.degerlendirme.enum.includes(o.degerlendirme) || !o.cevap_de.trim() || o.cevap_de.length > 1500) return null;
  const hata = !ilk && /hata$/.test(o.degerlendirme) && o.duzeltilmis_de.trim();
  return { durum: ilk ? 'ilk' : hata ? o.degerlendirme : 'dogru', duzelt: hata ? o.duzeltilmis_de.slice(0, 1000) : '', neden: hata ? o.aciklama_tr.slice(0, 1000) : '', konu: hata && KONU.has(o.konu) ? o.konu : '', de: tekSoru(o.cevap_de.trim()), tr: tekSoru(o.cevap_tr.trim()) };
}
const KAYNAK = (k, izinli) => (izinli || '').split(',').map(s => s.trim()).includes(k) || /^http:\/\/127\.0\.0\.1:\d+$/.test(k); // ikincisi: Android uygulamasının içindeki yerel sunucu

export async function isle(istek, env, { cagir, sayac }) {
  const kaynak = istek.headers.get('origin') || '', izin = KAYNAK(kaynak, env.IZINLI_KAYNAK);
  const H = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', vary: 'Origin', ...(izin ? { 'access-control-allow-origin': kaynak, 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST', 'access-control-max-age': '86400' } : {}) };
  const ver = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: H }), yol = new URL(istek.url).pathname;
  if (!izin) return ver({ hata: 'kaynak' }, 403);
  if (istek.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
  const ayar = ayarOku(env); if (!ayar.tamam) return ver({ hata: 'kurulum' }, 503);
  const ad = await kimlik(istek, ayar.kodlar); if (!ad) return ver({ hata: 'kod' }, 401);
  if (yol === '/durum' && istek.method === 'GET') return ver({ kalan: await sayac.kalan({ ad, gunlukMesaj: ayar.gunlukMesaj }), gunluk: ayar.gunlukMesaj, tur: EN_COK_TUR, harf: EN_COK_HARF, senaryo: SENARYO.map(s => s.slice(0, 3)) });
  if (yol !== '/konus' || istek.method !== 'POST') return ver({ hata: 'yol' }, 404);
  const ham = await istek.text(); let g; try { g = ham.length <= 60000 ? JSON.parse(ham) : null; } catch (e) { g = null; }
  const d = denetle(g); if (!d) return ver({ hata: 'istek' }, 400);
  const p = istemKur(d, ayar), ayrilan = enCokUcret(p, ayar), r = await sayac.ayir({ ad, mikro: ayrilan, gunlukMesaj: ayar.gunlukMesaj, butceMikro: ayar.butceMikro });
  if (r.hata) return ver({ hata: r.hata }, 429);
  const son = gercek => sayac.kapat({ ad, ay: r.ay, gun: r.gun, ayrilan, gercek });
  let c; try { c = await cagir(p, ayar); } catch (e) { const m = e instanceof ModelHatasi ? e : new ModelHatasi('baglanti', false); if (m.ucretsiz) await son(0); return ver({ hata: m.kod }, 502); }
  await son(Math.max(1, gercekUcret(c.usage, ayar)));
  if (c.stop_reason === 'refusal') return ver({ hata: 'ret' }, 422);
  const y = c.stop_reason === 'end_turn' && yanitOku(c.content.filter(b => b.type === 'text').map(b => b.text).join(''), !d.gecmis.length);
  return y ? ver({ ...y, kalan: r.kalan }) : ver({ hata: 'bicim' }, 502);
}
