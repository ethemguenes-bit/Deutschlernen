/* telc Deutsch B2 · Sprachbausteine alıştırması (v135).
   Biçim: telc Deutsch B2 "Tipps zur Prüfungsvorbereitung" (telc.net):
   Teil 1 = e-posta, 10 boşluk, her boşlukta 3 seçenek (çekim, tanımlık, edat, zamir, bağlaç, Pronominaladverb, fiil, parçacık), ≈15 dk, boşluk başına 1,5 puan.
   Teil 2 = dergi metni, 10 boşluk, 15 kelime (5'i artar; çekim değil kelime bilgisi), ≈20 dk, boşluk başına 1,5 puan.
   Metinler ve sorular bu uygulama için yazıldı; resmî telc sorusu değildir. İnsan uzman incelemesi yapılmadı.
   Teil 1 soru: [seçenekler, doğru indeks, Türkçe açıklama]. Teil 2: bank = 15 kelime, a = her boşluğun bank indeksi. */
(() => {
window.TELC_SB = [
{ ad: 'Set 1', t1: { ad: 'E-Mail an eine frühere Kollegin', x: `Liebe Frau Albers,
[1] Ihre Einladung zur Jubiläumsfeier Ihrer Firma habe ich mich sehr gefreut. Leider kann ich an dem Abend nicht kommen, [2] ich zu dieser Zeit an einer Fortbildung in Hamburg teilnehme. [3] wäre ich sehr gern dabei gewesen, denn ich habe die Zusammenarbeit mit Ihrem Team immer sehr geschätzt. Ich denke noch oft [4] unsere gemeinsamen Projekte zurück. Könnten Sie mir vielleicht sagen, [5] die Fotos von der Feier später online zu sehen sind? Es wäre schön, [6] bald einmal wiederzusehen, vielleicht bei einem Mittagessen im nächsten Monat. [7] Sie Lust und Zeit haben, schreiben Sie mir einfach. Bitte grüßen Sie auch Herrn Becker, [8] ich übrigens noch ein Buch zurückgeben muss. Ich hoffe, er ist mir nicht böse, dass ich es so lange [9] habe. Ich wünsche Ihnen und dem ganzen Team schon jetzt einen [10] Abend!
Herzliche Grüße
Jana Roth`,
  q: [
    [['Über', 'Auf', 'Von'], 0, 'sich freuen über + Akkusativ: gelmiş/olmuş bir şeye sevinmek. „sich freuen auf“ ileride olacak şey için kullanılır.'],
    [['denn', 'weil', 'deshalb'], 1, 'Fiil sonda („teilnehme“) → yan cümle bağlacı: weil. denn ve deshalb ile fiil ikinci sırada olur.'],
    [['Eigentlich', 'Obwohl', 'Damit'], 0, '„Eigentlich wäre ich gern dabei gewesen“ = aslında gelmeyi çok isterdim. Obwohl ve damit (bağlaç) yan cümle açar, fiil sona gider.'],
    [['an', 'auf', 'über'], 0, 'zurückdenken an + Akkusativ: bir şeyi hatırlamak, geçmişe dönüp düşünmek.'],
    [['dass', 'ob', 'was'], 1, 'Evet/hayır cevaplı dolaylı soru → ob: „Könnten Sie mir sagen, ob …?“'],
    [['Ihnen', 'Ihr', 'Sie'], 2, 'jemanden wiedersehen → Akkusativ: Sie.'],
    [['Wenn', 'Als', 'Ob'], 0, 'Koşul ya da gelecekteki durum: wenn. „als“ geçmişte tek seferlik olay için kullanılır.'],
    [['den', 'dem', 'der'], 1, 'jemandem etwas zurückgeben → Dativ; Herr Becker eril → dem.'],
    [['behielt', 'behält', 'behalten'], 2, 'Perfekt: haben + Partizip II → behalten habe.'],
    [['schöner', 'schönen', 'schönes'], 1, 'einen … Abend: eril, Akkusativ, belirsiz tanımlıktan sonra → schönen.'],
  ] },
  t2: { ad: 'Reparieren statt wegwerfen', x: `In immer mehr Städten gibt es sogenannte Repair-Cafés. Dort treffen sich Menschen, um gemeinsam kaputte Geräte zu [1]. Die Idee stammt aus den Niederlanden und hat sich in den letzten Jahren [2] verbreitet. Wer einen defekten Toaster, eine Lampe oder ein Fahrrad mitbringt, bekommt Hilfe von Expertinnen und Experten. Diese arbeiten [3], also ohne Bezahlung. Die Besucherinnen und Besucher sollen jedoch nicht nur zuschauen, sondern selbst [4] anpacken. So lernen sie, wie ihre Geräte funktionieren. Für viele ist das ein wichtiger [5]: Sie sparen Geld und schonen gleichzeitig die Umwelt. Denn jedes Gerät, das länger genutzt wird, [6] Rohstoffe und Energie. Natürlich lässt sich nicht alles retten. Manchmal fehlen [7] Ersatzteile, manchmal ist der Schaden einfach zu groß. Trotzdem liegt die [8] bei vielen Cafés bei über 60 Prozent. Kritik kommt vor allem von Herstellern, die [9] haben, dass Laien die Sicherheit der Geräte gefährden könnten. Die Organisatoren halten dagegen, dass alle Reparaturen unter [10] von Fachleuten stattfinden.`,
  bank: ['Aufsicht', 'gestern', 'rasch', 'Vorteil', 'obwohl', 'reparieren', 'Bedenken', 'teuer', 'passende', 'ehrenamtlich', 'Zukunft', 'spart', 'verloren', 'Erfolgsquote', 'mit'],
  a: [5, 2, 9, 14, 3, 11, 8, 13, 6, 0],
  tip: ['um … zu + mastar: zu reparieren (onarmak).', 'rasch = hızla; sich verbreiten = yayılmak.', 'ehrenamtlich = gönüllü, ücretsiz; „also ohne Bezahlung“ bunu açıklıyor.', 'mit anpacken = işe el atmak, birlikte çalışmak.', 'ein wichtiger … → eril isim: der Vorteil (avantaj). İki nokta sonrası avantajlar sayılıyor.', 'Rohstoffe und Energie sparen = hammadde ve enerji tasarrufu sağlamak; özne „jedes Gerät“ tekil → spart.', 'passende Ersatzteile = uygun yedek parçalar.', 'die … liegt bei 60 Prozent → dişil isim: die Erfolgsquote (başarı oranı).', 'Bedenken haben = kaygısı, çekincesi olmak.', 'unter Aufsicht von = … gözetiminde.'] } },
{ ad: 'Set 2', t1: { ad: 'E-Mail an den Vermieter', x: `Sehr geehrter Herr Krüger,
ich wende mich [1] Sie, weil ich eine Frage zu meinem Mietvertrag habe. Seit einem Monat arbeite ich bei einer neuen Firma, [2] Büro leider sehr weit von meiner Wohnung entfernt ist. Deshalb überlege ich, in eine Wohnung in der Nähe [3] Arbeitsplatzes zu ziehen. In meinem Vertrag steht, dass ich drei Monate vorher kündigen muss. Wäre es möglich, den Vertrag schon früher zu beenden, [4] ich selbst einen Nachmieter finde? Eine Kollegin von mir interessiert sich sehr [5] die Wohnung und könnte sie sofort übernehmen. Sie hat mich gebeten, Ihnen [6] Kontaktdaten weiterzugeben. Selbstverständlich würde ich die Wohnung vorher gründlich [7] und alle kleinen Schäden reparieren lassen. Ich wäre Ihnen sehr dankbar, [8] Sie mir bis Ende der Woche Bescheid geben könnten. Da ich bis 17:30 Uhr arbeite, erreichen Sie mich telefonisch am besten [9] 18 Uhr. Für Ihre Mühe bedanke ich mich schon im [10].
Mit freundlichen Grüßen
Murat Aksoy`,
  q: [
    [['an', 'für', 'auf'], 0, 'sich wenden an + Akkusativ: birine başvurmak.'],
    [['dessen', 'deren', 'die'], 1, 'eine Firma (dişil) → ilgi zamiri ilgi hâli (Genitiv): deren Büro = bürosu.'],
    [['meinem', 'meinen', 'meines'], 2, 'in der Nähe + Genitiv; der Arbeitsplatz → meines Arbeitsplatzes.'],
    [['wenn', 'als', 'ob'], 0, 'Koşul: wenn (eğer … bulursam).'],
    [['nach', 'an', 'für'], 2, 'sich interessieren für + Akkusativ.'],
    [['seine', 'eure', 'ihre'], 2, 'Kollegin (dişil) → onun bilgileri: ihre. Küçük harfle yazıldığı için „Ihre“ (sizin) değil.'],
    [['gereinigt', 'reinigen', 'reinige'], 1, 'würde + mastar cümle sonunda: reinigen.'],
    [['weil', 'damit', 'wenn'], 2, 'Kalıp: Ich wäre Ihnen dankbar, wenn Sie … könnten.'],
    [['seit', 'bis', 'ab'], 2, 'ab 18 Uhr = saat 18\'den itibaren. 17:30\'a kadar çalıştığı için „bis“ olmaz; „seit“ gelecek için kullanılmaz.'],
    [['Voraus', 'Vorher', 'Vordergrund'], 0, 'Kalıp: im Voraus = şimdiden, önceden.'],
  ] },
  t2: { ad: 'Kurz schlafen, besser arbeiten', x: `Ein kurzer Schlaf am Mittag gilt in vielen Ländern als ganz [1]. In Deutschland dagegen hatte das sogenannte Nickerchen lange einen schlechten [2]: Wer tagsüber schläft, so die verbreitete Meinung, sei faul. Inzwischen [3] sich jedoch ein Wandel ab. Zahlreiche Studien zeigen, dass ein Schlaf von zehn bis zwanzig Minuten die Konzentration deutlich [4]. Wichtig ist allerdings, nicht zu lange zu schlafen. Wer länger als eine halbe Stunde ruht, fällt in den Tiefschlaf und fühlt sich danach oft [5] als vorher. Einige Unternehmen haben auf die Ergebnisse bereits [6] und bieten ihren Beschäftigten spezielle Ruheräume an. Dort können sie sich in der Mittagspause für einige Minuten [7]. Gewerkschaften [8] diese Entwicklung, warnen aber zugleich: Ein Ruheraum dürfe kein [9] dafür sein, dass Beschäftigte zu viele Überstunden machen. Entscheidend sei vielmehr, dass die Arbeitszeiten insgesamt [10] bleiben.`,
  bank: ['Ursache', 'reagiert', 'selbstverständlich', 'erklärt', 'zurückziehen', 'Ruf', 'schneller', 'angemessen', 'zeichnet', 'Gewohnheit', 'begrüßen', 'müder', 'deswegen', 'Ersatz', 'verbessert'],
  a: [2, 5, 8, 14, 11, 1, 4, 10, 13, 7],
  tip: ['als selbstverständlich gelten = olağan, doğal sayılmak.', 'einen schlechten Ruf haben = kötü bir üne sahip olmak (der Ruf, eril).', 'sich abzeichnen = belirmek, ortaya çıkmak: Es zeichnet sich ein Wandel ab.', 'die Konzentration verbessern = konsantrasyonu artırmak.', 'Karşılaştırma: müder als vorher = öncekinden daha yorgun. Derin uyku sonrası insan yorgun hisseder.', 'auf etwas reagieren = bir şeye tepki vermek; Perfekt: haben … reagiert.', 'sich zurückziehen = (dinlenmek için) çekilmek.', 'eine Entwicklung begrüßen = bir gelişmeyi olumlu karşılamak; özne çoğul → begrüßen.', 'kein Ersatz für etwas sein = bir şeyin yerini tutmamak (der Ersatz, eril → kein).', 'angemessen = makul, uygun ölçüde.'] } },
];
})();

/* Görünüm ve durum */
let SB = null; // { set, teil (1|2), mode 'p'|'e', ans: [], cur, checked, end }
const sbSt = () => { const s = S.s4 || (S.s4 = {}); s.best = s.best || {}; s.mode = s.mode || 'p'; return s; };
const SB_MIN = { 1: 15, 2: 20 };
function sbStart(set, teil) {
  SB = { set, teil, mode: sbSt().mode, ans: Array(10).fill(null), cur: 0, checked: false, end: sbSt().mode === 'e' ? Date.now() + SB_MIN[teil] * 60000 : 0 };
  tab = 'telcsbq'; render(); $('#main').scrollTop = 0;
}
function sbScore() {
  const T = TELC_SB[SB.set], ok = SB.teil === 1 ? T.t1.q.filter((q, i) => SB.ans[i] === q[1]).length : T.t2.a.filter((a, i) => SB.ans[i] === a).length;
  return ok;
}
function viewTelcSb() {
  const st = sbSt(), m = st.mode;
  return exHead('🧩', 'var(--accent-bg)', 'telc B2 · Sprachbausteine', 'Teil 1 Grammatik · Teil 2 Lexik · 2 set')
    + `<p class="exnote">Biçim telc'in resmî B2 hazırlık kılavuzuna göre: <b>Teil 1</b> bir e-postada 10 boşluk, her boşlukta 3 seçenek (≈15 dk). <b>Teil 2</b> bir dergi metninde 10 boşluk ve 15 kelime, 5 kelime artar (≈20 dk). Her doğru 1,5 puan, iki bölüm toplam 30 puan. Metinler bu uygulama için yazıldı; resmî telc sorusu değildir.</p>`
    + `<div class="chips" role="group" aria-label="Mod" style="margin:8px 0"><button class="chip" data-sbmode="p" aria-pressed="${m === 'p'}">🎯 Alıştırma</button><button class="chip" data-sbmode="e" aria-pressed="${m === 'e'}">⏱️ Sınav gibi (süreli)</button></div>`
    + TELC_SB.map((T, si) => `<div class="exlh">${T.ad}</div>`
      + [1, 2].map(k => { const b = st.best[si + '-' + k], tt = k === 1 ? T.t1 : T.t2;
        return `<button class="exrow" data-sbstart="${si}:${k}"><span class="e" aria-hidden="true">${k === 1 ? '📝' : '📖'}</span><span class="l">Teil ${k} · ${k === 1 ? 'Grammatik' : 'Lexik'} · <span lang="de">${esc(tt.ad)}</span></span><small>${b != null ? 'en iyi ' + b + '/10' : SB_MIN[k] + ' dk'}</small>${CHEV}</button>`; }).join('')).join('')
    + `<p class="exnote">Yapay zekâ tarafından hazırlandı; öğretmen incelemesi yapılmadı. Bir hata görürsen bildir.</p>`;
}
function viewTelcSbQ() {
  if (!SB) return viewTelcSb();
  const T = TELC_SB[SB.set], C = SB.checked, one = SB.teil === 1, tt = one ? T.t1 : T.t2;
  const right = i => one ? tt.q[i][1] : tt.a[i], word = (i, v) => one ? tt.q[i][0][v] : tt.bank[v];
  const filled = SB.ans.filter(x => x != null).length;
  const top = `<div class="a2top"><span lang="de">telc B2 · Sprachbausteine · ${T.ad} · Teil ${SB.teil}</span><span>${SB.mode === 'p' ? '🎯 Alıştırma' : '⏱️ Sınav gibi'}${SB.end && !C ? ` · <b data-s2timer data-end="${SB.end}">${s2TT(SB.end)}</b>` : ''}</span></div><div class="a2bar"><i style="width:${filled * 10}%"></i></div>`;
  const txt = esc(tt.x).replace(/\[(\d+)\]/g, (_, d) => { const i = +d - 1, a = SB.ans[i], cls = C ? (a === right(i) ? ' ok' : ' bad') : a == null ? '' : ' sel';
    const lab = a == null ? d : esc(word(i, a));
    return one ? `<span class="a2gap${cls}">${lab}</span>` : `<button class="a2gap${cls}${!C && SB.cur === i ? ' cur' : ''}" data-sbgap="${i}" ${C ? 'disabled' : ''} aria-label="Boşluk ${d}">${d}${a == null ? '' : ' · ' + lab}</button>`; }).replace(/\n/g, '<br>');
  let body = `<p class="a2intro">${one ? 'Her boşluk için doğru seçeneği seç.' : 'Bir boşluğa dokun, sonra aşağıdan kelimeyi seç. Her kelime bir kez kullanılır; 5 kelime artar.'}</p><div class="a2let" lang="de"><b>${esc(tt.ad)}</b><br>${txt}</div>`;
  if (one) body += tt.q.map((q, i) => `<div class="a2gq"><b>Boşluk ${i + 1}</b><div class="a2gopt">${q[0].map((o, oi) => `<button class="${C ? (oi === q[1] ? 'ok' : oi === SB.ans[i] ? 'bad' : '') : oi === SB.ans[i] ? 'sel' : ''}" data-sbans="${i}:${oi}" lang="de" ${C ? 'disabled' : ''}>${'abc'[oi]}) ${esc(o)}</button>`).join('')}</div>${C ? `<p class="a2tip sm">${SB.ans[i] === q[1] ? '✅' : '❌'} ${esc(q[2])}</p>` : ''}</div>`).join('');
  else {
    const used = new Set(SB.ans.filter(x => x != null));
    if (!C) body += `<div class="exlh">Kelimeler · boşluk ${SB.cur + 1} seçili</div><div class="a2gopt sbbank">${tt.bank.map((w, bi) => `<button data-sbword="${bi}" lang="de" ${used.has(bi) && SB.ans[SB.cur] !== bi ? 'disabled' : ''} class="${SB.ans[SB.cur] === bi ? 'sel' : ''}">${'abcdefghijklmno'[bi]}) ${esc(w)}</button>`).join('')}</div>${SB.ans[SB.cur] != null ? `<button class="btn" data-act="sbclear">Boşluk ${SB.cur + 1}'i temizle</button>` : ''}`;
    else body += tt.a.map((a, i) => `<div class="a2gq"><b>Boşluk ${i + 1}</b> <span lang="de">${SB.ans[i] === a ? '✅ ' + esc(tt.bank[a]) : `❌ ${SB.ans[i] == null ? '— boş' : esc(tt.bank[SB.ans[i]])} → <b>${esc(tt.bank[a])}</b>`}</span><p class="a2tip sm">💡 ${esc(tt.tip[i])}</p></div>`).join('')
      + `<p class="exnote">Artan kelimeler: <span lang="de">${tt.bank.filter((w, bi) => !tt.a.includes(bi)).map(esc).join(' · ')}</span></p>`;
  }
  if (C) { const ok = sbScore(); body = `<div class="a2res"><span class="big">${ok} / 10</span><b>${ok >= 8 ? 'Çok iyi! 🎉' : ok >= 6 ? 'İyi gidiyorsun 👍' : 'Biraz daha alıştırma 💪'}</b><small>${String(ok * 1.5).replace('.', ',')} / 15 puan (uygulama içi alıştırma puanı)</small></div>` + body
    + `<button class="a2big" data-act="sbagain">↻ Yeniden dene</button><button class="btn wide" data-act="sblist">Listeye dön</button>`; }
  else body += `<button class="a2big" data-act="sbcheck" ${filled ? '' : 'disabled'}>Kontrol et${filled < 10 ? ` (${10 - filled} boş)` : ''}</button>`;
  return `<div class="a2wrap">${top}${body}</div>`;
}
function sbHandle(t, a) {
  const d = t.dataset;
  if (d.sbmode) { sbSt().mode = d.sbmode; save(); render(); return true; }
  if (d.sbstart) { const [s, k] = d.sbstart.split(':').map(Number); sbStart(s, k); return true; }
  if (!SB) return false;
  if (d.sbans != null) { const [i, oi] = d.sbans.split(':').map(Number); SB.ans[i] = oi; markAct(); render(); return true; }
  if (d.sbgap != null) { SB.cur = +d.sbgap; render(); return true; }
  if (d.sbword != null) { const bi = +d.sbword; SB.ans[SB.cur] = SB.ans[SB.cur] === bi ? null : bi; markAct();
    if (SB.ans[SB.cur] != null) { const nx = [...Array(10).keys()].map(k => (SB.cur + 1 + k) % 10).find(k => SB.ans[k] == null); if (nx != null) SB.cur = nx; }
    render(); return true; }
  if (a === 'sbclear') { SB.ans[SB.cur] = null; render(); return true; }
  if (a === 'sbcheck') { SB.checked = true; const k = SB.set + '-' + SB.teil, ok = sbScore(), s = sbSt(); if (s.best[k] == null || ok > s.best[k]) s.best[k] = ok; save(); render(); $('#main').scrollTop = 0; return true; }
  if (a === 'sbagain') { sbStart(SB.set, SB.teil); return true; }
  if (a === 'sblist') { SB = null; tab = 'telcsb'; render(); return true; }
  return false;
}
