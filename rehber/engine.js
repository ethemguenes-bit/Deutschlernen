// Fiil çekim motoru: IRR listesindeki güçlü fiillerden ve zayıf fiil kurallarından tüm zamanları üretir.
(function (W) {
  const IRRMAP = new Map();
  for (const raw of W.IRR.split('\n')) {
    const p = raw.trim().split('|'); if (p.length < 6) continue;
    IRRMAP.set(p[0], { inf: p[0], er: p[1], praet: p[2], pp: p[3], aux: p[4], tr: p[5], star: p[6] === '*' });
  }
  const INSEP = ['miss', 'emp', 'ent', 'zer', 'ver', 'über', 'unter', 'hinter', 'wieder', 'wider', 'be', 'er', 'ge'];
  const NOT_PREFIX = new Set(['beten', 'bellen', 'betteln', 'erben', 'ernten', 'gerben']);
  const NOT_DERIVED = new Set(['bereiten']); // be + reiten değil
  const PRON = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
  const REFL = { A: ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'], D: ['mir', 'dir', 'sich', 'uns', 'euch', 'sich'] };
  const PRAES_OVR = {
    sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
    werden: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'], wissen: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'],
    können: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], möchten: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'], dürfen: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'],
    müssen: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'], sollen: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'],
    wollen: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'], mögen: ['mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'],
  };
  const DU_OVR = { laden: 'lädst' };
  const KONJ2 = { sein: 'wäre', haben: 'hätte', werden: 'würde', können: 'könnte', dürfen: 'dürfte', müssen: 'müsste', sollen: 'sollte', wollen: 'wollte', mögen: 'möchte', möchten: 'möchte', wissen: 'wüsste', kommen: 'käme', gehen: 'ginge', geben: 'gäbe', finden: 'fände', bleiben: 'bliebe', tun: 'täte', lassen: 'ließe', brauchen: 'bräuchte' };
  const IMP_OVR = { sein: ['sei', 'seid', 'seien Sie'], haben: ['hab(e)', 'habt', 'haben Sie'], werden: ['werde', 'werdet', 'werden Sie'], wissen: ['wisse', 'wisst', 'wissen Sie'] };
  const MODALS = new Set(['können', 'dürfen', 'müssen', 'sollen', 'wollen', 'mögen', 'möchten']);
  // Fiil türü: modal / karma (ünlü değişir + -te / -t) / düzensiz / güçlü. Karma: bringen, denken, kennen, nennen, brennen, rennen, wissen …
  const IRREG = new Set(['sein', 'haben', 'werden', 'tun']);
  // Sadece "es" ile kullanılan hava fiilleri.
  const IMPERS = new Set(['regnen', 'schneien', 'hageln', 'donnern', 'blitzen', 'nieseln', 'dämmern']);
  // Anlama göre haben ya da sein alan fiiller: örnek cümleler fiil sayfasında gösterilir.
  const AUX_NOTE = {
    fahren: ['Wir sind nach Berlin gefahren. (yer değiştirme → sein)', 'Ich habe das Auto gefahren. (nesne → haben)'],
    fliegen: ['Wir sind nach Izmir geflogen. (sein)', 'Die Pilotin hat das Flugzeug geflogen. (nesne → haben)'],
    ziehen: ['Wir sind nach Köln gezogen. (taşınmak → sein)', 'Er hat den Wagen gezogen. (çekmek → haben)'],
    schwimmen: ['Er ist ans Ufer geschwommen. (bir yere → sein)', 'Ich habe / bin eine Stunde geschwommen. (süre: kuzeyde çoğunlukla haben, güneyde sein)'],
    brechen: ['Das Glas ist gebrochen. (kırıldı → sein)', 'Er hat sein Versprechen gebrochen. (nesne → haben)'],
    biegen: ['Das Auto ist um die Ecke gebogen. (dönmek → sein)', 'Er hat den Draht gebogen. (bükmek → haben)'],
    frieren: ['Ich habe heute sehr gefroren. (üşümek → haben)', 'Das Wasser ist gefroren. (donmak → sein)'],
    ausziehen: ['Wir sind letzten Monat ausgezogen. (evden taşınmak → sein)', 'Ich habe die Jacke ausgezogen. (giysi çıkarmak → haben)', 'Ich habe mich ausgezogen. (soyunmak → haben)'],
    umziehen: ['Wir sind nach Hamburg umgezogen. (taşınmak → sein)', 'Ich habe mich umgezogen. (üstünü değiştirmek → haben)'],
    reiten: ['Wir sind durch den Wald geritten. (sein)', 'Sie hat das Pferd geritten. (nesne → haben)'],
  };
  const DEFECT = {
    // möchten mögen'in istek kipidir; kendi geçmiş ya da gelecek zamanı yoktur.
    möchten: { tenses: ['Präsens'], stamm: ['möchte', '→ wollte (wollen)', '→ hat … gewollt (wollen)'],
      note: 'möchten yalnız bu çekimli biçimlerde kullanılır. Geçmişte istek için wollen: Ich wollte einen Kaffee. Gelecek için Präsens + zaman ifadesi: Morgen möchte ich ausschlafen. "ich werde möchten" denmez.' },
  };

  function parseSpec(spec) {
    let s = spec.trim(), refl = null, aux = null, sep = '';
    // "Fußball ·spielen", "spazieren ·gehen": iki sözcüklü fiil kalıbı (ön ek değil).
    if (s.startsWith('sich(D) ')) { refl = 'D'; s = s.slice(8); } else if (s.startsWith('sich ')) { refl = 'A'; s = s.slice(5); }
    const m = /\[(s|h)\]$/.exec(s); if (m) { aux = m[1]; s = s.slice(0, -3); }
    if (s.includes('·')) { const i = s.indexOf('·'); sep = s.slice(0, i); s = s.slice(i + 1); }
    const phrase = /\s$/.test(sep);
    return { refl, aux, sep, base: s, inf: sep + s, label: (refl ? 'sich ' : '') + sep + s, phrase };
  }
  function stemOf(b) { if (/e[lr]n$/.test(b) || !b.endsWith('en')) return b.endsWith('n') ? b.slice(0, -1) : b; return b.slice(0, -2); }
  function needE(st) { return /[td]$/.test(st) || (/[^aeiouäöüylrmn][mn]$/.test(st) && !/[aeiouäöü]h[mn]$/.test(st)); }
  const sib = st => /[sßzx]$/.test(st);

  function baseForms(base) {
    if (base === 'möchten') return { er: 'möchte', praet: 'möchte', pp: '', aux: 'h', strong: true, root: 'möchten' };
    if (IRRMAP.has(base)) { const e = IRRMAP.get(base); return { er: e.er, praet: e.praet, pp: e.pp, aux: e.aux, strong: true, root: base, du: DU_OVR[base] }; }
    for (const p of INSEP) {
      const rest = base.slice(p.length);
      if (base.startsWith(p) && rest.length > 2 && IRRMAP.has(rest) && !NOT_DERIVED.has(base)) {
        const e = IRRMAP.get(rest);
        return { er: p + e.er, praet: p + e.praet, pp: p + (e.pp.startsWith('ge') ? e.pp.slice(2) : e.pp), aux: 'h', strong: true, root: rest, prefix: p, du: DU_OVR[rest] ? p + DU_OVR[rest] : undefined };
      }
    }
    const st = stemOf(base), e = needE(st);
    const insep = base.endsWith('ieren') || (!NOT_PREFIX.has(base) && INSEP.some(p => base.startsWith(p) && base.length > p.length + 3));
    return { er: st + (e ? 'et' : 't'), praet: st + (e ? 'ete' : 'te'), pp: (insep ? '' : 'ge') + st + (e ? 'et' : 't'), aux: 'h', strong: false, root: base };
  }

  function praesens(base, f) {
    if (PRAES_OVR[base]) return PRAES_OVR[base].slice();
    const st = stemOf(base), e = needE(st), regEr = st + (e ? 'et' : 't');
    const ich = base.endsWith('eln') ? base.slice(0, -3) + 'le' : st + 'e';
    let du;
    if (f.du) du = f.du;
    else if (f.er === regEr) du = e ? st + 'est' : sib(st) ? st + 't' : st + 'st';
    else if (/[td]$/.test(st)) du = f.er + 'st';
    else { const b = f.er.slice(0, -1); du = sib(b) ? f.er : b + 'st'; }
    return [ich, du, f.er, base, st + (e ? 'et' : 't'), base];
  }
  function praeteritum(P) {
    if (P.endsWith('e')) return [P, P + 'st', P, P + 'n', P + 't', P + 'n'];
    return [P, P + (/[tdsßz]$/.test(P) ? 'est' : 'st'), P, P + 'en', P + (/[td]$/.test(P) ? 'et' : 't'), P + 'en'];
  }
  function imperativ(base, f, ps) {
    if (IMP_OVR[base]) return IMP_OVR[base].slice();
    if (MODALS.has(base)) return null;
    const st = stemOf(base);
    let du;
    if (!f.strong || f.er === st + (needE(st) ? 'et' : 't')) du = needE(st) || (!f.strong && base.endsWith('ieren')) || base.endsWith('eln') || base.endsWith('ern') ? (base.endsWith('eln') ? base.slice(0, -3) + 'le' : st + 'e') : st;
    else if (/[äöü]/.test(f.er) && !/[äöü]/.test(st)) du = /[td]$/.test(st) ? st + 'e' : st; // a → ä: fahr!, halte!
    else if (/[td]$/.test(st)) du = f.er; // tritt!, gilt!
    else du = f.er.slice(0, -1); // nimm, gib, lies, sieh
    return [du, ps[4], base + ' Sie'];
  }

  function kindOf(f) {
    const r = f.root;
    if (MODALS.has(r)) return 'modal';
    if (!f.strong) return 'zayıf';
    const e = IRRMAP.get(r) || {};
    if (IRREG.has(r)) return 'düzensiz';
    if (/te$/.test(e.praet || '') && /t$/.test(e.pp || '')) return 'karma';
    if (/te$/.test(e.praet || '')) return 'düzensiz';
    return 'güçlü';
  }
  function conjugate(spec) {
    const v = parseSpec(spec), f = baseForms(v.base);
    let aux = v.aux || (f.aux === 'hs' ? 's' : f.aux);
    if (v.refl) aux = v.aux || 'h';
    const R = v.refl ? REFL[v.refl] : null, sepT = v.sep ? ' ' + v.sep.trim() : '';
    const pp = v.sep + f.pp;
    const P = praesens(v.base, f), T = praeteritum(f.praet);
    const line = (i, verb, rest) => `${verb}${R ? ' ' + R[i] : ''}${rest}`;
    const HAB = PRAES_OVR.haben, SEI = PRAES_OVR.sein, WER = PRAES_OVR.werden;
    const auxP = aux === 's' ? SEI : HAB, auxT = aux === 's' ? praeteritum('war') : praeteritum('hatte');
    const k2 = KONJ2[v.base] || (f.prefix && KONJ2[f.root] ? f.prefix + KONJ2[f.root] : null);
    const tenses = {
      'Präsens': P.map((x, i) => line(i, x, sepT)),
      'Präteritum': T.map((x, i) => line(i, x, sepT)),
      'Perfekt': auxP.map((x, i) => line(i, x, ' ' + pp)),
      'Plusquamperfekt': auxT.map((x, i) => line(i, x, ' ' + pp)),
      'Futur I': WER.map((x, i) => line(i, x, ' ' + v.inf)),
      'Futur II': WER.map((x, i) => line(i, x, ' ' + pp + (aux === 's' ? ' sein' : ' haben'))),
      'Konjunktiv II': k2 ? [k2, k2 + 'st', k2, k2 + 'n', k2 + 't', k2 + 'n'].map((x, i) => line(i, x, sepT)) : praeteritum('würde').map((x, i) => line(i, x, ' ' + v.inf)),
    };
    const imp = imperativ(v.base, f, P);
    if (imp) {
      const r = v.refl ? [' ' + REFL[v.refl][1], ' ' + REFL[v.refl][4], ' sich'] : ['', '', ''];
      tenses['Imperativ'] = imp.map((x, i) => x + r[i] + sepT + '!');
    }
    const auxWord = aux === 's' ? 'ist' : 'hat', r3 = R ? ' ' + R[2] : '';
    // Özet: er/sie/es biçimi; dönüşlü fiilde zamirle: freut sich · freute sich · hat sich gefreut
    let stamm = [P[2] + r3 + sepT, f.praet + r3 + sepT, auxWord + r3 + ' ' + pp], pron = PRON, note = '';
    const auxEx = (!f.prefix && AUX_NOTE[v.inf]) || null;
    if (DEFECT[v.inf]) { const d = DEFECT[v.inf]; for (const k of Object.keys(tenses)) if (!d.tenses.includes(k)) delete tenses[k]; stamm = d.stamm.slice(); note = d.note; }
    if (IMPERS.has(v.inf)) {
      for (const k of Object.keys(tenses)) { if (k === 'Imperativ') delete tenses[k]; else tenses[k] = [tenses[k][2]]; }
      pron = ['es']; stamm = stamm.map(x => 'es ' + x); note = 'Hava durumu fiili: yalnız "es" ile kullanılır (Es regnet. Es hat geregnet.).';
    }
    return {
      ...v, forms: f, aux, both: !!auxEx || (!v.aux && f.aux === 'hs' && !v.refl), auxEx, kind: kindOf(f), note, impers: IMPERS.has(v.inf), defect: !!DEFECT[v.inf],
      stamm, pp, tenses, pron,
    };
  }
  W.VERB_ENGINE = { conjugate, parseSpec, IRRMAP, PRON, MODALS };
})(typeof window !== 'undefined' ? window : globalThis);
