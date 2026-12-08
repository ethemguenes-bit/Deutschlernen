// kelimeek.js (çoğul + örnek cümle) ve ileri.js (B2–C1 kartları) dosyalarını üretir. Çalıştırma: node araclar/icerik-uret.js
// Kelime, cümle veya Rehber verisi değişince yeniden çalıştır, sonra sw.js VERSION değerini artır.
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(R, f), 'utf8');
global.window = global; global.LESSONS = new Proxy({}, { get: (t, k) => t[k] || [] });
for (const f of ['rehber/woerter', 'rehber/verben', 'rehber/engine', 'rehber/alltag', 'rehber/briefe', 'rehber/briefe2', 'rehber/briefe3', 'rehber/b2', 'rehber/b2extra', 'rehber/c1', 'rehber/c1extra', 'rehber/c1wort2', 'rehber/c1wort3', 'kilavuz', 'poliglot', 'onek']) (0, eval)(rd(f + '.js'));
const index = rd('index.html'), E = VERB_ENGINE, tl = s => s.split('\n').map(l => l.trim()).filter(Boolean);

/* ---------- Çoğullar ---------- */
const PL = {};
for (const tok of tl(rd('araclar/cogul.txt')).filter(l => l[0] !== '#').join(' ').split(/\s+/)) {
  let m; if ((m = /^(.+)=(.*)$/.exec(tok))) PL[m[1]] = m[2] || m[1]; else if ((m = /^(.+)\+(\p{L}+)$/u.exec(tok))) PL[m[1]] = m[1] + m[2];
  else if (tok.endsWith('*')) PL[tok.slice(0, -1)] = '*'; else if (tok.endsWith('-')) PL[tok.slice(0, -1)] = '-'; else throw Error('cogul.txt: ' + tok);
}
const BANK = { banka: 'Banken', bank: 'Bänke' };
function plural(a, n, tr) {
  if (n === 'Bank') return /bank\b/.test(tr) && !/banka/.test(tr) ? BANK.bank : BANK.banka;
  if (PL[n]) return PL[n];
  if (a === 'die') { if (/(ung|heit|keit|schaft|tät|ion|ik|ur|enz|anz)$/.test(n)) return n + 'en'; if (/in$/.test(n)) return n + 'nen'; if (/e$/.test(n)) return n + 'n'; if (/[aoyi]$/.test(n)) return n + 's'; }
  else { if (/(chen|lein)$/.test(n)) return n; if (a === 'der' && /e$/.test(n)) return n + 'n'; if (/(er|el|en)$/.test(n)) return n; if (/[aoyi]$/.test(n)) return n + 's'; if (a === 'der' && /(ist|ent|ant)$/.test(n)) return n + 'en'; }
  return '';
}
/* ---------- Örnek cümle havuzu: uygulamadaki çevirili cümleler ---------- */
const pool = [], seen = new Set();
const add = (de, tr, w) => { if (!de || !tr) return; de = de.replace(/\*/g, '').replace(/^[AB]:\s*/, '').trim(); tr = tr.replace(/^[AB]:\s*/, '').trim(); const n = de.split(/\s+/).length; if (n < 3 || n > 13 || /[{}…]|\.\.\./.test(de + tr) || seen.has(de) || !/[.!?]$/.test(de)) return; seen.add(de); pool.push({ de, tr, n, w, tok: de.match(/[\p{L}-]+/gu) || [], low: tr.toLocaleLowerCase('tr') }); };
const lit = name => index.match(new RegExp(`const ${name} = \`([\\s\\S]*?)\``))[1];
let dw = 0; // kolay seviyenin cümlesi önce seçilir
for (const l of tl(lit('DATA'))) { const i = l.indexOf(';'); if (l[0] === '#') dw = /^#A1/.test(l) ? 0 : /^#A2/.test(l) ? 1 : 2; else if (i > 0) add(l.slice(i + 1), l.slice(0, i).split(' / ')[0], dw); }
for (const l of tl(POL_RAW)) { const p = l.split('|'); if (l[0] !== '=') add(p[0], p[1], 0); }
for (const l of tl(POL_ALT_RAW)) { const p = l.split('|'); add(p[0], p[1], 0); add(p[2], p[3], 0); }
for (const l of tl(KILAVUZ_RAW)) { const p = l.split('|'); if (!/^[=>]/.test(l)) add(p[1], p[0], 0); }
for (const l of tl(lit('STORY_DATA'))) { const p = l.split('|'); if (!/^[=?~+]/.test(l) && p.length === 2) add(p[0], p[1], 3); }
for (const l of tl(ALLTAG)) if (l[0] !== '#') { const p = l.split('|'); add(p[0], p[1], 1); }
for (const l of tl(WICHTIG)) { const p = l.split('|'); add(p[3], p[4], 0); }
for (const l of tl(ONEK_RAW)) { const p = l.split('|'); add(p[5], p[6], 1); add(p[7], p[8], 1); }
for (const l of tl(BRIEFE)) if (l[0] !== '=') { const p = l.split('|'); add(p[0], p[1], 3); }
for (const s of [B2_PRAEP, B2_NVV, B2_GENITIV, B2_KONN]) for (const l of tl(s)) { const p = l.split('|'); add(p[2], p[3], 2); }
for (const l of tl(C1_WORT)) { const p = l.split('|'); add(p[2], p[3], 4); }

/* ---------- Eşleştirme ---------- */
const specs = new Map(); for (const l of tl(WICHTIG)) { const s = l.split('|')[0], v = E.parseSpec(s); if (!specs.has(v.inf)) specs.set(v.inf, s); }
const SEP = ['zusammen', 'zurück', 'vorbei', 'weiter', 'statt', 'teil', 'fest', 'fern', 'kennen', 'nach', 'weg', 'ab', 'an', 'auf', 'aus', 'bei', 'ein', 'her', 'hin', 'los', 'mit', 'um', 'vor', 'zu'];
const verbs = new Set([...E.IRRMAP.keys(), ...[...specs.values()].map(s => E.parseSpec(s).base), ...tl(WOERTER).map(l => l.split(';')[0])]);
function verbForms(inf) {
  let s = specs.get(inf) || inf, v = E.parseSpec(s);
  if (!specs.has(inf) && !E.IRRMAP.has(inf)) { const p = SEP.find(x => inf.startsWith(x) && verbs.has(inf.slice(x.length))); if (p) { s = p + '·' + inf.slice(p.length); v = E.parseSpec(s); } }
  const c = E.conjugate(s), one = new Set([inf, c.pp]); if (v.sep) one.add(v.sep + 'zu' + v.base);
  const fin = new Set(); for (const t of ['Präsens', 'Präteritum']) for (const x of c.tenses[t]) fin.add(x.split(' ')[0]);
  return { sep: v.sep.trim(), one, fin };
}
const STOP = new Set(['için', 'bir', 'olmak', 'etmek', 'yapmak', 'vermek', 'ile', 'olan', 'gibi', 'daha', 'kadar', 'çok', 'şey']);
function stems(tr) { // Türkçe anlamın kökleri: cümlenin çevirisinde geçmeli
  return tr.toLocaleLowerCase('tr').replace(/\([^)]*\)/g, ' ').split(/[,/;]/).map(g => { const ws = g.match(/[\p{L}]+/gu) || []; const k = ws.filter(w => !STOP.has(w)); return (k.length ? k : ws).map(w => { w = w.replace(/m[ae]k$/, ''); return w.length > 5 ? w.slice(0, Math.max(4, w.length - 2)) : w.length > 3 ? w.slice(0, w.length - 1) : w; }); }).filter(g => g.length);
}
const trHit = (st, low) => st.some(g => g.every(k => new RegExp('(^|[^\\p{L}])' + k, 'u').test(low)));
function find(de, tr) {
  const m = /^(der|die|das) (.+)$/.exec(de), st = stems(tr); let test;
  if (m) { const p = plural(m[1], m[2], tr), f = new Set([m[2]]); if (p && p !== '-' && p !== '*') f.add(p); test = t => t.some(x => f.has(x)); }
  else if (/^(sich )?[a-zäöüß]+(e?n)$/.test(de) && /m[ae]k(\s|$|,|\()/.test(tr)) {
    let v; try { v = verbForms(de.replace(/^sich /, '')); } catch (e) { return null; }
    test = t => { const l = t.map(x => x.toLowerCase()); return l.some(x => v.one.has(x)) || (v.sep ? l.includes(v.sep, 1) && l.some(x => v.fin.has(x)) : l.some(x => v.fin.has(x))); };
  } else if (/^[a-zäöüß]+$/.test(de)) { const f = new Set(['', 'e', 'er', 'en', 'es', 'em'].map(x => de + x)); test = t => t.some((x, i) => f.has(x) || (i === 0 && f.has(x.toLowerCase()))); }
  else test = t => t.join(' ').toLowerCase().includes(de.toLowerCase().replace(/[^\p{L}\s-]/gu, ''));
  let best = null; for (const s of pool) { if (!test(s.tok) || !trHit(st, s.low)) continue; const sc = s.w * 2 + Math.abs(s.n - 6) + (s.used || 0) * 2; if (!best || sc < best.sc) best = { s, sc }; }
  if (best) { best.s.used = (best.s.used || 0) + 1; return best.s; } return null;
}
/* ---------- kelimeek.js ---------- */
const EK = {}, stat = {}; let lvl = '', missPl = [];
for (const l of tl(WOERTER)) {
  if (l[0] === '#') { lvl = l.slice(1, 3); continue; } const i = l.indexOf(';'); if (i < 0) continue;
  const de = l.slice(0, i).trim(), tr = l.slice(i + 1).trim(), m = /^(der|die|das) (.+)$/.exec(de), s = find(de, tr), t = stat[lvl] || (stat[lvl] = { n: 0, ex: 0, isim: 0, pl: 0 });
  let p = m ? plural(m[1], m[2], tr) : ''; if (m) { t.isim++; if (p) t.pl++; else missPl.push(m[2]); } t.n++; if (s) t.ex++;
  if (p || s) EK[de] = s ? [p, s.de, s.tr] : [p];
}
for (const n of Object.keys(PL)) if (!tl(WOERTER).some(l => new RegExp(`^(der|die|das) ${n};`).test(l))) console.log('cogul.txt fazlası:', n);
fs.writeFileSync(path.join(R, 'kelimeek.js'), '// ÜRETİLDİ: araclar/icerik-uret.js — elle düzenleme. "kelime": [çoğul ("-" yalnız tekil, "*" zaten çoğul), örnek cümle, Türkçesi]\nwindow.KELIME_EK = {\n' + Object.entries(EK).map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',\n') + '\n};\n');
/* ---------- ileri.js ---------- */
const used = new Set(tl(lit('DATA')).map(l => l.slice(l.indexOf(';') + 1).trim())), cards = [];
for (const [deck, src] of [['B2 · Edatlı fiiller', B2_PRAEP], ['B2 · İsim + fiil kalıpları', B2_NVV], ['B2 · Genitif edatları', B2_GENITIV], ['B2 · Bağlaçlar', B2_KONN], ['C1 · Deyimleşmiş fiiller', C1_IDIOM], ['C1 · İsim + fiil kalıpları', C1_NVV], ['C1 · Deyimler', C1_REDEWENDUNGEN], ['C1 · Bağlaçlar', C1_KONN]]) {
  cards.push('#' + deck); for (const l of tl(src)) { if (l[0] === '#') continue; const p = l.split('|').map(x => x.trim()); if (!p[2] || !p[3] || /…/.test(p[2]) || used.has(p[2])) continue; used.add(p[2]); cards.push(p[3].replace(/;/g, ',') + ';' + p[2]); }
}
const words = [], wseen = new Set(); const exw = {};
for (const [L, src] of [['B2', B2_WORT], ['C1', C1_WORT]]) for (const l of tl(src)) {
  if (l[0] === '#') { words.push(`#${L} · ${l.slice(1).split('|')[1] || l.slice(1).split('|')[0]}`); continue; }
  const p = l.split('|').map(x => x.trim()); if (p.length < 2 || p[0].includes(';') || wseen.has(p[0])) continue; wseen.add(p[0]); words.push(p[0] + ';' + p[1]); if (p[2] && p[3]) exw[p[0]] = [p[2], p[3]];
}
const safe = s => s.replace(/[`\\]|\$\{/g, '');
fs.writeFileSync(path.join(R, 'ileri.js'), '// ÜRETİLDİ: araclar/icerik-uret.js — elle düzenleme. B2–C1 cümle kartları ve kelimeleri (kaynak: rehber/b2*.js, rehber/c1*.js)\nwindow.ILERI_CUMLE = `' + safe(cards.join('\n')) + '`;\nwindow.ILERI_KELIME = `' + safe(words.join('\n')) + '`;\nwindow.ILERI_EK = ' + JSON.stringify(exw) + ';\n');
console.log('havuz', pool.length, JSON.stringify(stat), 'çoğulsuz:', missPl.join(', '));
console.log('B2 cümle', cards.filter(x => x[0] !== '#').length, 'kelime', words.filter(x => x[0] !== '#').length);
if (process.argv[2] === '-v') { const k = Object.keys(EK).filter(x => EK[x][1]); for (let i = 0; i < k.length; i += Math.ceil(k.length / 110)) console.log(k[i], '|', EK[k[i]].join(' | ')); }
