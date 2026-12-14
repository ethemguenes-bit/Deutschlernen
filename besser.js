// "Daha iyi söyle": basit kelimenin (A1/A2) daha iyi karşılığı (B1/B2).
// Konu: "#kimlik|emoji|ad"
// Satır: "basit|karşılık(lar)|Türkçesi|dikkat notu|cümle 1 basit|cümle 1 iyi|Türkçesi|cümle 2 basit|cümle 2 iyi|Türkçesi"
//   Karşılıklar "/" ile ayrılır; ilki gösterilir, yazarken hepsi kabul edilir.
//   *…* değişen yeri işaretler. İyi cümlede tek işaret olur; içinde de "/" ile seçenek yazılabilir.
window.BESSER_RAW = `
#zaman|⏰|Zaman
jeden Tag|täglich|her gün|Tek kelimeyle aynı anlam. Sayıyla da kullanılır: dreimal täglich (günde üç kez).|Ich lerne *jeden Tag* Deutsch.|Ich lerne *täglich* Deutsch.|Her gün Almanca çalışıyorum.|Das Geschäft ist *jeden Tag* geöffnet.|Das Geschäft ist *täglich* geöffnet.|Mağaza her gün açık.
immer|ständig/stets|her zaman, sürekli|ständig çoğu zaman şikâyet havası taşır. stets resmî ve olumludur, mektupta iyi durur.|Mein Nachbar hört *immer* laute Musik.|Mein Nachbar hört *ständig* laute Musik.|Komşum sürekli yüksek sesle müzik dinliyor.|Unser Team ist *immer* für Sie da.|Unser Team ist *stets* für Sie da.|Ekibimiz her zaman hizmetinizdedir.
jetzt|derzeit/momentan|şu anda, şu sıralar|“Şu sıralar” demektir. “Hemen şimdi” anlamındaki jetzt değişmez: Komm jetzt!|Ich arbeite *jetzt* in Berlin.|Ich arbeite *derzeit/momentan* in Berlin.|Şu sıralar Berlin'de çalışıyorum.|*Jetzt* habe ich wenig Zeit.|*Momentan/Derzeit* habe ich wenig Zeit.|Şu sıralar az zamanım var.
bald|demnächst/in Kürze|yakında|in Kürze daha resmîdir. Vedalaşırken bald kalır: Bis bald!|Wir ziehen *bald* um.|Wir ziehen *demnächst/in Kürze* um.|Yakında taşınıyoruz.|Sie bekommen *bald* eine Antwort.|Sie bekommen *in Kürze/demnächst* eine Antwort.|Yakında bir cevap alacaksınız.
oft|häufig|sık sık|Yazıda çok kullanılır. Sıfat da olur: ein häufiger Fehler (sık yapılan bir hata).|Ich gehe *oft* ins Kino.|Ich gehe *häufig* ins Kino.|Sık sık sinemaya giderim.|Dieser Fehler kommt *oft* vor.|Dieser Fehler kommt *häufig* vor.|Bu hata sık görülür.
sofort|umgehend/unverzüglich|hemen, derhal|Resmî yazışma dilidir. Günlük konuşmada sofort daha doğaldır.|Bitte antworten Sie mir *sofort*.|Bitte antworten Sie mir *umgehend/unverzüglich*.|Lütfen bana hemen cevap verin.|Bitte melden Sie den Schaden *sofort*.|Bitte melden Sie den Schaden *unverzüglich/umgehend*.|Lütfen hasarı derhal bildirin.
manchmal|gelegentlich/hin und wieder|bazen, ara sıra|gelegentlich yazıda, hin und wieder konuşmada güzel durur.|Ich esse *manchmal* Fleisch.|Ich esse *gelegentlich/hin und wieder* Fleisch.|Ara sıra et yerim.|Wir treffen uns *manchmal* nach der Arbeit.|Wir treffen uns *hin und wieder/gelegentlich* nach der Arbeit.|İşten sonra ara sıra buluşuruz.
zuerst|zunächst|önce, ilk olarak|Sunumda işe yarar: zunächst → anschließend → abschließend.|*Zuerst* möchte ich mich vorstellen.|*Zunächst* möchte ich mich vorstellen.|Önce kendimi tanıtmak istiyorum.|Wir müssen *zuerst* die Kosten prüfen.|Wir müssen *zunächst* die Kosten prüfen.|Önce masrafları incelememiz gerekiyor.
dann|anschließend|sonra, ardından|Yalnız sıralamada kullanılır. wenn …, dann … kalıbındaki dann değişmez.|Wir essen zusammen, *dann* gehen wir spazieren.|Wir essen zusammen, *anschließend* gehen wir spazieren.|Birlikte yemek yiyoruz, ardından yürüyüşe çıkıyoruz.|Ich mache den Kurs und *dann* die Prüfung.|Ich mache den Kurs und *anschließend* die Prüfung.|Kursu, ardından sınavı yapacağım.
vor Kurzem|kürzlich/neulich|geçenlerde|neulich daha çok konuşmada, kürzlich yazıda da kullanılır.|Ich war *vor Kurzem* beim Arzt.|Ich war *kürzlich/neulich* beim Arzt.|Geçenlerde doktordaydım.|Wir haben *vor Kurzem* eine neue Wohnung gefunden.|Wir haben *kürzlich/neulich* eine neue Wohnung gefunden.|Geçenlerde yeni bir daire bulduk.
#derece|📏|Derece ve miktar
ganz|völlig/vollkommen|tamamen|“Tamamen” anlamında kullanılır. ganz gut (fena değil) değişmez.|Das habe ich *ganz* vergessen.|Das habe ich *völlig/vollkommen* vergessen.|Onu tamamen unuttum.|Du hast *ganz* recht.|Du hast *vollkommen/völlig* recht.|Tamamen haklısın.
genau|exakt/präzise|tam, kesin|Onay için söylenen Genau! (aynen) değişmez. Sıfat olunca ek alır: die exakten Zahlen.|Der Koffer wiegt *genau* 20 Kilo.|Der Koffer wiegt *exakt* 20 Kilo.|Bavul tam 20 kilo.|Wir brauchen die *genauen* Zahlen.|Wir brauchen die *exakten/präzisen* Zahlen.|Kesin rakamlara ihtiyacımız var.
sehr|äußerst/besonders|çok, son derece|Sıfatın önünde kullanılır. Fiille sehr kalır: Ich freue mich sehr.|Das Thema ist *sehr* wichtig.|Das Thema ist *äußerst/besonders* wichtig.|Bu konu son derece önemli.|Der Film war *sehr* spannend.|Der Film war *besonders/äußerst* spannend.|Film çok sürükleyiciydi.
nur|lediglich|yalnızca|Yazıda ve resmî konuşmada iyi durur. Arkadaş arasında nur daha doğaldır.|Ich habe *nur* eine Frage.|Ich habe *lediglich* eine Frage.|Yalnızca bir sorum var.|Das kostet *nur* zehn Euro.|Das kostet *lediglich* zehn Euro.|Bu yalnızca on avro.
ungefähr|etwa/rund|yaklaşık|rund yuvarlak sayılarla kullanılır: rund 200.|Die Fahrt dauert *ungefähr* eine Stunde.|Die Fahrt dauert *etwa/rund* eine Stunde.|Yolculuk yaklaşık bir saat sürüyor.|In der Firma arbeiten *ungefähr* 200 Menschen.|In der Firma arbeiten *rund/etwa* 200 Menschen.|Şirkette yaklaşık 200 kişi çalışıyor.
vielleicht|möglicherweise/eventuell|belki, olabilir|möglicherweise yazıda çok kullanılır. Ricada vielleicht kalır: Können Sie mir vielleicht helfen?|*Vielleicht* komme ich später.|*Möglicherweise/Eventuell* komme ich später.|Belki daha geç gelirim.|Der Zug hat *vielleicht* Verspätung.|Der Zug hat *möglicherweise/eventuell* Verspätung.|Trenin gecikmesi olabilir.
fast|nahezu/beinahe|neredeyse|nahezu daha çok yazıda geçer. Ucuz atlatılan olayda beinahe uygundur: Ich wäre beinahe gefallen.|*Fast* alle Plätze sind besetzt.|*Nahezu/Beinahe* alle Plätze sind besetzt.|Neredeyse bütün yerler dolu.|Die Arbeit ist *fast* fertig.|Die Arbeit ist *nahezu/beinahe* fertig.|İş neredeyse bitti.
viele|zahlreiche|çok sayıda|Yalnız sayılabilen çoğul isimlerle kullanılır. viel Zeit, viel Geld değişmez.|*Viele* Menschen lernen online.|*Zahlreiche* Menschen lernen online.|Çok sayıda insan internetten öğreniyor.|Es gibt *viele* Möglichkeiten.|Es gibt *zahlreiche* Möglichkeiten.|Çok sayıda olanak var.
genug|ausreichend|yeterince, yeterli|Yeri değişir: groß genug → ausreichend groß (sıfatın önüne geçer).|Wir haben *genug* Zeit.|Wir haben *ausreichend* Zeit.|Yeterince zamanımız var.|Ist das Zimmer *groß genug*?|Ist das Zimmer *ausreichend groß*?|Oda yeterince büyük mü?
sehr gut|hervorragend/ausgezeichnet|çok iyi, mükemmel|İsmin önünde ek alır: eine hervorragende Idee (mükemmel bir fikir).|Das Essen war *sehr gut*.|Das Essen war *hervorragend/ausgezeichnet*.|Yemek mükemmeldi.|Sie spricht *sehr gut* Deutsch.|Sie spricht *ausgezeichnet/hervorragend* Deutsch.|Çok iyi Almanca konuşuyor.
#fiil|🔧|Fiiller
machen|erledigen|yapmak, halletmek|İş, görev ve alışveriş için kullanılır. Sport machen, Pause machen, Fehler machen değişmez.|Ich muss noch die Hausaufgaben *machen*.|Ich muss noch die Hausaufgaben *erledigen*.|Daha ödevleri yapmam gerekiyor.|Hast du den Einkauf schon *gemacht*?|Hast du den Einkauf schon *erledigt*?|Alışverişi hallettin mi?
bekommen|erhalten|almak (eline geçmek)|Yazı dilidir. Çekimi: du erhältst, er erhält, hat erhalten.|Ich habe Ihren Brief *bekommen*.|Ich habe Ihren Brief *erhalten*.|Mektubunuzu aldım.|Sie *bekommt* heute eine E-Mail.|Sie *erhält* heute eine E-Mail.|Bugün bir e-posta alacak.
brauchen|benötigen|ihtiyaç duymak|nicht brauchen zu kalıbı değişmez: Du brauchst nicht zu kommen (gelmene gerek yok).|Wir *brauchen* Ihre Unterschrift.|Wir *benötigen* Ihre Unterschrift.|İmzanıza ihtiyacımız var.|*Brauchen* Sie Hilfe?|*Benötigen* Sie Hilfe?|Yardıma ihtiyacınız var mı?
sagen|mitteilen|söylemek, bildirmek|Ayrılabilir fiildir: Ich teile Ihnen mit, dass … Kişi Dativ olur.|Können Sie mir den Termin *sagen*?|Können Sie mir den Termin *mitteilen*?|Bana randevu tarihini söyleyebilir misiniz?|Er hat uns seine neue Adresse *gesagt*.|Er hat uns seine neue Adresse *mitgeteilt*.|Bize yeni adresini bildirdi.
fragen|sich erkundigen|sormak, bilgi almak|sich unutulmaz: Ich erkundige mich. Konu nach + Dativ, kişi bei + Dativ olur.|Ich habe nach dem Preis *gefragt*.|Ich habe mich nach dem Preis *erkundigt*.|Fiyatı sordum.|Wir möchten nach den Öffnungszeiten *fragen*.|Wir möchten uns nach den Öffnungszeiten *erkundigen*.|Açılış saatlerini sormak istiyoruz.
helfen|unterstützen|yardım etmek, desteklemek|helfen Dativ ister (mir), unterstützen Akkusativ ister (mich).|Meine Kollegin *hilft mir*.|Meine Kollegin *unterstützt mich*.|İş arkadaşım bana yardım ediyor.|Der Verein *hilft jungen Familien*.|Der Verein *unterstützt junge Familien*.|Dernek genç ailelere yardım ediyor.
sprechen über|besprechen|görüşmek, ele almak|über düşer, konu doğrudan Akkusativ olur: den Vertrag besprechen.|Wir müssen *über* das Problem *sprechen*.|Wir müssen das Problem *besprechen*.|Sorunu konuşmamız gerekiyor.|Ich möchte mit Ihnen *über* den Vertrag *sprechen*.|Ich möchte mit Ihnen den Vertrag *besprechen*.|Sizinle sözleşmeyi görüşmek istiyorum.
besser machen|verbessern|iyileştirmek, geliştirmek|Kendini geliştirmek: sich verbessern. Ich habe mich verbessert.|Ich möchte mein Deutsch *besser machen*.|Ich möchte mein Deutsch *verbessern*.|Almancamı geliştirmek istiyorum.|Die App *macht* meine Aussprache *besser*.|Die App *verbessert* meine Aussprache.|Uygulama telaffuzumu geliştiriyor.
schaffen|bewältigen|başarmak, üstesinden gelmek|Zor iş ve sorunlar için kullanılır. Konuşmada Ich schaffe das! kalır. Sınavı geçmek: die Prüfung bestehen.|Wir können diese Aufgabe *schaffen*.|Wir können diese Aufgabe *bewältigen*.|Bu görevin üstesinden gelebiliriz.|Sie hat die viele Arbeit allein *geschafft*.|Sie hat die viele Arbeit allein *bewältigt*.|O kadar işin üstesinden tek başına geldi.
glauben|der Meinung sein/der Ansicht sein|düşünmek, görüşünde olmak|Fikir belirtirken kullanılır; ardından dass gelir, fiil sona gider.|Ich *glaube*, dass Sport wichtig ist.|Ich *bin der Meinung/bin der Ansicht*, dass Sport wichtig ist.|Sporun önemli olduğunu düşünüyorum.|Viele Eltern *glauben*, dass Kinder mehr lesen sollten.|Viele Eltern *sind der Ansicht/sind der Meinung*, dass Kinder mehr lesen sollten.|Birçok ebeveyn çocukların daha çok okuması gerektiğini düşünüyor.
`;

/* ---------- veri ---------- */
const BES = (() => { const out = []; let g = null;
  for (const raw of window.BESSER_RAW.split('\n')) { const l = raw.trim(); if (!l) continue;
    if (l[0] === '#') { const [id, e, n] = l.slice(1).split('|'); out.push(g = { id, e, n, v: [] }); continue; }
    const [a, b, tr, note, a1, b1, t1, a2, b2, t2] = l.split('|');
    g.v.push({ id: g.id + ':' + a, a, b: b.split('/'), tr, note, ex: [{ a: a1, b: b1, tr: t1 }, { a: a2, b: b2, tr: t2 }] }); }
  return out; })();
const BES_ALL = BES.flatMap(g => g.v), BES_T = Object.fromEntries(BES_ALL.map(x => [x.id, x]));
const BES_ARROW = '<svg class="dis-ar" viewBox="0 0 40 20" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h32M27 3l8 7-8 7"/></svg>';
/* Kayıt (S.besser): { box, due } — kurallar tekrar.js'te */
const besS = () => (S.besser = S.besser || {});
const besKnown = x => ((besS()[x.id] || {}).box || 0) > 0;
const besDue = () => { const now = Date.now(); return BES_ALL.filter(x => { const r = besS()[x.id]; return r && (r.due || 0) <= now; }); };
function besGrade(id, ok) { const s = besS(); TEKRAR.next(s[id] || (s[id] = { box: 0, due: 0 }), ok); save(); markAct(); }
const besOpts = s => (/\*([^*]+)\*/.exec(s) || ['', ''])[1].split('/');
const besPlain = s => s.replace(/\*([^*]+)\*/g, (_, m) => m.split('/')[0]);
const besMark = (s, cls) => s.split(/(\*[^*]+\*)/).map(p => p[0] === '*' && p.length > 1 ? `<span class="${cls}">${esc(p.slice(1, -1).split('/')[0])}</span>` : esc(p)).join('');
const besNorm = s => s.trim().split(/\s+/).map(w => normTok(w, 'de')).filter(Boolean).join(' ').replace(/^sich /, '');
const besOk = (opts, typed) => { const t = besNorm(typed || ''); return !!t && opts.some(o => besNorm(o) === t); };
const besPlay = de => canSpeak() ? `<button class="iconbtn" data-say="${esc(de)}" aria-label="Dinle">${ICON.play}</button>` : '';

/* ---------- ekranlar ---------- */
let besCur = null, besTest = null, besSent = null; // besCur: { g, shown:Set, open, just }
const besG = () => BES.find(g => g.id === (besCur && besCur.g)) || BES[0];
function besGo(t) { tab = t; render(); $('#main').scrollTop = 0; }
function viewBesser() {
  const n = BES_ALL.filter(besKnown).length, due = besDue().length, nx = BES.find(g => g.v.some(x => !besKnown(x)));
  return secHead('Daha iyi söyle', 'Basit kelimeden B1/B2 kelimesine')
    + `<div class="sheet dis-hero"><div class="dis-demo" lang="de"><b>oft</b>${BES_ARROW}<span class="dis-ln"><i class="dis-pen">häufig</i></span></div>
      <p>Bildiğin basit kelimenin daha iyi karşılığını öğren. Mektupta ve sınav konuşmasında fark eder.</p>
      <div class="pbar2" role="progressbar" aria-valuemin="0" aria-valuemax="${BES_ALL.length}" aria-valuenow="${n}" aria-label="İlerleme"><i style="width:${100 * n / BES_ALL.length}%;background:var(--rose)"></i></div>
      <span class="muted small">${n} / ${BES_ALL.length} kelime öğrenildi</span></div>
    ${due ? `<button class="btn primary wide obtn dis-go" data-act="besdue">🔁 Tekrar · ${Math.min(due, 10)} kelime</button>` : ''}
    <div class="lrows">${BES.map(g => { const k = g.v.filter(besKnown).length;
      return `<button class="lrow" data-besg="${g.id}"><span><span aria-hidden="true">${g.e}</span> <b>${esc(g.n)}</b>${g === nx ? ' <em class="dis-nx">sıradaki</em>' : ''}<br><span class="muted small" lang="de">${g.v.slice(0, 4).map(x => esc(x.a)).join(' · ')} …</span></span><span class="muted small">${k === g.v.length ? '✓ ' : ''}${k}/${g.v.length} ${CHEV}</span></button>`; }).join('')}</div>
    <div class="tip">💡 Bu kelimeler her cümlede birbirinin yerine geçmez. Her kelimenin altındaki <b>Dikkat</b> notunu oku.</div>`;
}
const besSteps = i => `<div class="dis-steps">${['1 · Gör', '2 · Yaz', '3 · Cümlede kullan'].map((l, k) => `<button data-besstep="${k}" aria-pressed="${k === i}">${l}</button>`).join('')}</div>`;
const besLeft = (x, i) => `<span class="dis-a"><em>${i + 1}.</em><span><b lang="de">${esc(x.a)}</b><small>${esc(x.tr)}</small></span></span>${BES_ARROW}`;
function viewBesserK() {
  const g = besG(), c = besCur || (besCur = { g: g.id, shown: new Set(), open: null }), all = c.shown.size >= g.v.length, just = c.just; c.just = null;
  return secHead(`${g.e} ${esc(g.n)}`, 'Önce tahmin et, sonra satıra dokun') + besSteps(0)
    + `<section class="sheet dis-sheet"><div class="dis-top" lang="de">A1/A2 <em>vs</em> B1/B2</div><ol class="dis-list">${g.v.map((x, i) => { const sh = c.shown.has(x.id), op = c.open === x.id;
      return `<li><button class="dis-row" data-besrow="${esc(x.id)}" aria-expanded="${op}">${besLeft(x, i)}<span class="dis-ln" lang="de">${sh ? `<i class="dis-pen${just === x.id ? ' anim' : ''}">${esc(x.b[0])}</i>` : ''}</span></button>
        ${op ? `<div class="dis-det">${x.b.length > 1 ? `<p>Bir seçenek daha: <b lang="de">${x.b.slice(1).map(esc).join(', ')}</b></p>` : ''}
          <p class="dis-note"><b>Dikkat:</b> ${esc(x.note)}</p>
          ${x.ex.map(e => `<div class="dis-ex">${besPlay(besPlain(e.b))}<div><s lang="de">${esc(besPlain(e.a))}</s><p lang="de">${besMark(e.b, 'dis-hl')}</p><small>${esc(e.tr)}</small></div></div>`).join('')}</div>` : ''}</li>`; }).join('')}</ol></section>
    ${all ? '' : `<button class="btn wide" data-act="besall">Hepsini göster</button>`}
    <button class="btn primary wide obtn dis-go" data-besstep="1">✍️ Şimdi sen yaz →</button>`;
}
/* 2 · Yaz */
function besFocus() { const i = $('.dis-in'); if (i && matchMedia('(hover:hover)').matches) i.focus(); } // telefonda klavye kendiliğinden açılmasın
function besStartTest(ids, due) {
  if (!ids.length) { toast('Şu an tekrar bekleyen kelime yok'); return; }
  besTest = { due, ids, val: {}, res: null, n: ids.length, ok: 0, round: 1 }; besGo('bessert'); besFocus();
}
function viewBesserT() {
  const T = besTest; if (!T) return viewBesser();
  const bad = T.res ? T.ids.filter(id => !T.res[id]).length : 0;
  const foot = !T.res ? `<button class="btn primary wide obtn dis-go" data-act="bescheck">Kontrol et</button>`
    : bad ? `<button class="btn primary wide obtn dis-go" data-act="besretry">↺ Yanlışları tekrar yaz · ${bad}</button>`
      : `<div class="ofb ok"><b>${T.round === 1 ? 'Harika, hepsi ilk denemede doğru!' : `Tamam! ${T.n} kelimeden ${T.ok} tanesini ilk denemede bildin.`}</b>Kelimeler unutmadan hemen önce “Bugün çalış”ta yeniden karşına çıkacak.</div>
        ${T.due ? `<button class="btn primary wide obtn dis-go" data-act="beshome">Tamam</button>` : `<button class="btn primary wide obtn dis-go" data-besstep="2">💬 Cümlede kullan →</button>`}`;
  return secHead(T.due ? '🔁 Tekrar' : `${besG().e} ${esc(besG().n)}`, T.round > 1 ? 'Yanlışları bir daha yaz' : 'Daha iyi karşılığını çizginin üstüne yaz') + (T.due ? '' : besSteps(1))
    + `<section class="sheet dis-sheet"><ol class="dis-list">${T.ids.map((id, i) => { const x = BES_T[id], v = T.val[id] || '';
      const right = !T.res ? `<input class="dis-in dis-pen" data-besin="${esc(id)}" value="${esc(v)}" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="${i + 1 < T.ids.length ? 'next' : 'done'}" aria-label="${esc(x.a)} için daha iyi karşılık">`
        : `<span class="dis-ln" lang="de">${T.res[id] ? `<i class="dis-pen">${esc(v)}</i><u class="ok" aria-label="doğru">✓</u>` : `${v.trim() ? `<s class="dis-pen">${esc(v)}</s>` : ''}<i class="dis-pen red">${esc(x.b[0])}</i>`}</span>`;
      return `<li><div class="dis-row">${besLeft(x, i)}${right}</div></li>`; }).join('')}</ol></section>${foot}`;
}
function besCheck() {
  const T = besTest; if (!T || T.res) return;
  if (!T.ids.some(id => (T.val[id] || '').trim())) { toast('Önce en az bir kelime yaz'); return; }
  T.res = {}; for (const id of T.ids) { const ok = T.res[id] = besOk(BES_T[id].b, T.val[id]); if (ok && T.round === 1) T.ok++; besGrade(id, ok); }
  render(); $('#main').scrollTop = 0;
}
/* 3 · Cümlede kullan */
function besStartSent() {
  const items = shuffle(besG().v.slice()).map(x => ({ id: x.id, k: Math.floor(Math.random() * x.ex.length) }));
  besSent = { items, n: items.length, i: 0, ok: 0, val: '', res: null, hint: false }; besGo('bessers'); besFocus();
}
function viewBesserS() {
  const Q = besSent; if (!Q) return viewBesser();
  const g = besG(), head = secHead(`${g.e} ${esc(g.n)}`, 'Cümleyi daha iyi kelimeyle söyle') + besSteps(2);
  if (Q.i >= Q.items.length) { const nx = BES[BES.indexOf(g) + 1];
    return head + `<div class="sheet ofin"><p class="big">🎉</p><b>${Q.n} cümleden ${Q.ok} tanesini ilk denemede bildin</b><p class="muted small">${Q.ok === Q.n ? 'Harika, hepsi doğru!' : 'Yanlışlar “Bugün çalış”ta yeniden gelecek.'}</p></div>
      ${nx ? `<button class="btn primary wide obtn dis-go" data-besg="${nx.id}">Sıradaki konu: ${esc(nx.n)} →</button>` : ''}<button class="btn wide" data-besstep="2">↺ Bir daha</button><button class="btn wide" data-act="beshome">Konulara dön</button>`; }
  const it = Q.items[Q.i], x = BES_T[it.id], e = x.ex[it.k], opts = besOpts(e.b), done = Q.res !== null, [pre, , post] = e.b.split('*');
  const gap = done ? `<span class="dis-pen${Q.res ? '' : ' red'}">${esc(Q.res ? Q.val.trim() : opts[0])}</span>`
    : `<input class="dis-in dis-gap dis-pen" data-besgap style="width:${Math.max(5, Math.max(...opts.map(o => o.length)) * 0.5).toFixed(1)}em" value="${esc(Q.val)}" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Boşluk">`;
  return head + `<div class="oscore"><span>Cümle ${Q.i + 1} / ${Q.items.length}</span><span>✓ ${Q.ok}</span></div>
    <section class="sheet dis-q"><p class="dis-from" lang="de">${besMark(e.a, 'dis-old')}</p><span class="dis-down" aria-hidden="true">↓</span><p class="dis-to" lang="de">${esc(pre)}${gap}${esc(post)}</p><small class="muted">${esc(e.tr)}</small>
      ${!done && Q.hint ? `<small class="dis-hint">İpucu: ${esc(x.a)} → <b lang="de">${esc(x.b.find(b => besNorm(b)[0] === besNorm(opts[0])[0]) || x.b[0])}</b></small>` : ''}</section>
    ${done ? `<div class="ofb ${Q.res ? 'ok' : 'no'}"><b>${Q.res ? 'Doğru!' : `Doğru cevap: <span lang="de">${esc(opts.join(' / '))}</span>`}</b>${Q.res ? '' : `Sen: <s lang="de">${esc(Q.val.trim())}</s>. `}${esc(x.note)}${Q.res ? '' : ' Bu cümle sonra tekrar gelecek.'}</div>
      <div class="oex-line">${besPlay(besPlain(e.b))}<span lang="de">${besMark(e.b, 'dis-hl')}</span></div>
      <button class="btn primary wide obtn dis-go" data-act="besnext">${Q.i + 1 < Q.items.length ? 'Sonraki cümle →' : 'Sonucu gör →'}</button>`
      : `<button class="btn primary wide obtn dis-go" data-act="bescheck2">Kontrol et</button>${Q.hint ? '' : `<button class="btn wide" data-act="beshint">İpucu</button>`}`}`;
}
function besCheckSent() {
  const Q = besSent, it = Q && Q.items[Q.i]; if (!it || Q.res !== null) return;
  if (!Q.val.trim()) { toast('Önce boşluğa yaz'); return; }
  const e = BES_T[it.id].ex[it.k]; Q.res = besOk(besOpts(e.b), Q.val);
  if (Q.res && !it.re) Q.ok++;
  if (!Q.res) Q.items.push({ ...it, re: 1 });
  besGrade(it.id, Q.res); render(); if (Q.res && speech.synth) speak(besPlain(e.b));
}
/* ---------- olaylar ---------- */
function besHandle(t, a) {
  const d = t.dataset;
  if (d.besg) { besCur = { g: d.besg, shown: new Set(), open: null }; besGo('besserk'); return true; }
  if (d.besstep) { if (d.besstep === '0') besGo('besserk'); else if (d.besstep === '1') besStartTest(besG().v.map(x => x.id), false); else besStartSent(); return true; }
  if (d.besrow && besCur) { const id = d.besrow;
    if (!besCur.shown.has(id)) { besCur.shown.add(id); besCur.open = besCur.just = id; markAct(); if (canSpeak()) speak(BES_T[id].b[0]); } else besCur.open = besCur.open === id ? null : id;
    render(); const r = [...document.querySelectorAll('[data-besrow]')].find(x => x.dataset.besrow === id); if (r) r.parentNode.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return true; }
  if (a === 'hback' && tab === 'bessert' && besTest && besTest.due) { besGo('besser'); return true; }
  if (!a || !/^bes/.test(a)) return false;
  if (a === 'besall') { for (const x of besG().v) besCur.shown.add(x.id); render(); }
  else if (a === 'besdue') besStartTest(besDue().slice(0, 10).map(x => x.id), true);
  else if (a === 'bescheck') besCheck();
  else if (a === 'besretry') { const T = besTest; T.ids = T.ids.filter(id => !T.res[id]); T.res = null; T.val = {}; T.round++; render(); $('#main').scrollTop = 0; besFocus(); }
  else if (a === 'bescheck2') besCheckSent();
  else if (a === 'beshint') { besSent.hint = true; render(); besFocus(); }
  else if (a === 'besnext') { Object.assign(besSent, { i: besSent.i + 1, val: '', res: null, hint: false }); render(); $('#main').scrollTop = 0; besFocus(); }
  else if (a === 'beshome') besGo('besser');
  return true;
}
document.addEventListener('input', e => { const d = e.target.dataset || {}; if (d.besin && besTest) besTest.val[d.besin] = e.target.value; else if (d.besgap !== undefined && besSent) besSent.val = e.target.value; });
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !e.target.classList || !e.target.classList.contains('dis-in')) return;
  e.preventDefault();
  if (e.target.dataset.besgap !== undefined) { besCheckSent(); return; }
  const all = [...document.querySelectorAll('.dis-in')], nx = all[all.indexOf(e.target) + 1];
  if (nx) nx.focus(); else { e.target.blur(); besCheck(); }
});
