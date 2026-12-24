"""Pilot hikâye paketine editoryal düzeltmeleri uygular (bir kez çalıştırılır). Kimlikler değişmez."""
import json, hashlib, re, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent / 'hikaye-pilot'
LV = ['A1', 'A2', 'B1', 'B2', 'C1']
D = {lv: json.loads((R / f'stories_{lv}.json').read_text(encoding='utf-8')) for lv in LV}
idx = {}
for lv in LV:
    for s in D[lv]['stories']:
        idx[s['id']] = s
        for k in ('sentences', 'vocabulary', 'grammar', 'exercises', 'speaking', 'mnemonics'):
            for it in s[k]: idx[it['id']] = it
        for a in s['answer_key']: idx['ans:' + a['exercise_id']] = a
def S(iid, **kw):
    it = idx[iid]
    for k, v in kw.items():
        if isinstance(v, tuple):
            old, new = v; assert old in it[k], (iid, k, old); it[k] = it[k].replace(old, new)
        else: it[k] = v
# 1 B2-01: genel varsayım -> Konjunktiv II şimdiki
S('B2-01-s10', de=('wäre das Verfahren unnötig aufwendig gewesen', 'wäre das Verfahren unnötig aufwendig'), analysis_tr='einen Schluss ziehen; müsse Konjunktiv I; wäre … aufwendig Konjunktiv II: genel varsayım (olurdu).')
S('B2-01-g04', topic_tr='Konjunktiv II varsayım', rule_tr='wäre + sıfat, gerçek olmayan ya da varsayılan bir durumu anlatır (olurdu). Geçmişte gerçekleşmemiş bir durum için wäre … gewesen kullanılır.', example_de='Bei einfachen Fragen wäre das Verfahren unnötig aufwendig.')
S('ans:B2-01-q05', model_answer_de='Bei einfachen Fragen wäre dieses Verfahren unnötig aufwendig.')
# 2 C1-01: çıkarım, dolaylı anlatım değil
S('C1-01-s02', de=('wahrgenommen worden sei', 'wahrgenommen worden war'), analysis_tr='darauf schließen lassen (… olduğunu düşündürmek); wahrgenommen worden war Plusquamperfekt Passiv: aktarılan söz olmadığı için Indikativ; von … die Rede sein.')
S('C1-01-g01', topic_tr='Konjunktiv I ile aktarılan görüş', rule_tr='könne gibi Konjunktiv I biçimleri bir görüşü veya endişeyi başkasına ait olarak aktarır.', example_de='Eine selbstkritische Darstellung könne missverstanden werden.')
# 3 B2-03 soru
S('B2-03-q01', prompt_de='Was verursacht das Geräusch letztlich?')
# 4 A2-02 seçenek
q = idx['A2-02-q02']; q['options'][1]['text_de'] = 'Das Spiel zu Ende spielen.'; S('ans:A2-02-q02', answer_de='Das Spiel zu Ende spielen.')
# 5 je … umso da doğru
for e in ('C1-01-q04', 'C1-03-q04', 'C1-05-q04'): idx['ans:' + e]['accepted_answers_de'] = ['desto', 'umso']
# 6 geschweige denn
S('C1-05-v07', meaning_tr='… şöyle dursun, hele … hiç')
S('C1-05-s06', tr='Hannah ona, bir cümlenin yalnızca tekrarlanmasının kime yöneltildiği hakkında hiçbir şey söylemediğini, neden hiç gönderilmediğini açıklamak ise hiç söz konusu olmadığını belirterek karşı çıktı.', analysis_tr=('geschweige denn (kaldı ki)', 'geschweige denn (… şöyle dursun)'))
S('C1-05-g03', rule_tr='Olumsuz bir ifadeden sonra daha da zor olan ikinci şeyi dışlar: biri bile yoksa öteki hiç yoktur (… şöyle dursun).')
# 7 B2-02 çeviri
S('B2-02-s13', tr='Dükkân sahibi bitmiş metni okuduğunda, dükkânından yalnızca kısaca söz edildiği için başta hayal kırıklığına uğradı.')
# 8 B2-03 çelişki + defter
S('B2-03-s03', de=('ausschließlich zwischen acht und neun Uhr', 'an Werktagen ausschließlich zwischen acht und neun Uhr'), tr='Ancak vurma iş günlerinde yalnızca sekiz ile dokuz arasında gözlenebildiği için bu açıklama ona giderek akla yatkın gelmiyordu.', analysis_tr='an Werktagen (iş günlerinde); ausschließlich yalnızca; vorkommen + Dativ; zunehmend.')
S('B2-03-s04', de=('Dauer des Geräuschs aufzuschreiben', 'Dauer des Geräuschs in einem Notizbuch aufzuschreiben'), tr='Tek tek gözlemleri hemen tahmininin doğrulanması saymak yerine sesin saatini ve süresini bir deftere yazmaya başladı.')
# 9 B1-03 Klara elektrikçi
S('B1-03-s05', de=('von einer Frau namens Klara freundlich begrüßt', 'von Klara, einer gelernten Elektrikerin, freundlich begrüßt'), tr='Cumartesi lambayı oraya götürdü ve meslekten elektrikçi olan Klara tarafından dostça karşılandı.', analysis_tr='dorthin hedef; wurde begrüßt Präteritum Passiv; von Klara, einer gelernten Elektrikerin: Dativ ara açıklama (Apposition).')
S('B1-03-s06', tr='Cihazı incelemeden önce Leon\'a elektrik sorunlarında kendi başına uğraşmak yerine her zaman bir uzmana sorması gerektiğini anlattı.')
# 10 A1-03 kişisel şişe ↔ market Mehrweg şişesi
S('A1-03-s07', de='Auch Mehrwegflaschen aus dem Supermarkt kann man zurückgeben.', tr='Marketteki çok kullanımlık şişeler de geri verilebilir.', analysis_tr='auch (de, da); Mehrwegflaschen nesne başta; kann man + zurückgeben.')
S('A1-03-s08', de='Man reinigt sie und füllt sie wieder.', tr='Bunlar temizlenir ve yeniden doldurulur.', analysis_tr='man genel özne; sie şişelere işaret eder; reinigt … füllt iki fiil.')
# 11 B1-04 başlık
S('B1-04', title_de='Die Bibliothek aus Papier', title_tr='Kâğıttan kütüphane', cover_prompt_en=('tiny buildings', 'a tiny cardboard reading corner'))
# 12 "fiktiv" anlatıdan çıkar
S('B2-04-s01', de=('am Rande eines fiktiven Stadtviertels', 'am Rande eines Stadtviertels'), tr=('Kurgusal bir mahallenin', 'Bir mahallenin'))
S('C1-01-s01', de=('des fiktiven Stadtarchivs', 'des Stadtarchivs'), tr=('Kurgusal şehir arşivinin', 'Şehir arşivinin'))
S('C1-02-s01', de=('für eine fiktive Stadtbibliothek', 'für eine Stadtbibliothek'), tr=('Kurgusal bir şehir kütüphanesi', 'Bir şehir kütüphanesi'))
S('C1-03-s01', de=('Für eine kleine, frei erfundene Ausstellung', 'Für eine kleine Ausstellung'), tr=('küçük, tamamen kurgusal bir sergi', 'küçük bir sergi'))
S('C1-04-s01', de=('eines fiktiven Gemeindetheaters', 'eines Gemeindetheaters'), tr=('Kurgusal bir topluluk tiyatrosunun', 'Bir topluluk tiyatrosunun'))
# Üslup
S('A2-01-s03', de='Als der Zug am Bahnhof ankam, nahm sie schnell einen Koffer.', analysis_tr='als: geçmişte tek olay; ankam yan cümle sonunda; ana cümle fiille başlar (nahm). Yazıda als ile genelde Präteritum kullanılır.')
S('A2-01-g01', rule_tr='Als geçmişteki tek bir olay için kullanılır; çekimli fiil yan cümlenin sonundadır. Yazıda genelde Präteritum gelir.', example_de='Als der Zug ankam, nahm sie einen Koffer.')
S('A2-02-s01', de='Am Dienstag machte Familie Berger gerade Abendessen, als plötzlich das Licht ausging.', analysis_tr='gerade (tam o sırada); machte Präteritum; als + ausging: geçmişte tek olay, fiil sonda.')
S('A2-02-s04', tr=('Annesi', 'Anneleri'))
S('A1-04-s08', tr='Bu anahtar ve Emre gülmeden edemiyor.')
S('B1-02-s01', tr='Amira sıcak bir günde soğuk bir bardağı masaya koyuyor ve birkaç dakika sonra dış yüzeyinde küçük damlalar fark ediyor.')
S('B1-02-s02', tr='Başta bardağın, suyun dışarı çıktığı minicik bir deliği olduğunu düşünüyor.')
S('B1-02-s03', tr='Ancak kardeşi ona havada da su bulunduğunu, fakat bunun çoğunlukla görünmez su buharı hâlinde olduğunu açıklıyor.')
S('B2-05-s07', de=('und ihm daher zunächst schwerfiel', 'und es ihm daher zunächst schwerfiel'), analysis_tr=('ihr Begegnung.', 'ihr Begegnung; es ihm schwerfiel: es, zu-mastar cümlesine işaret eder.'))
S('B2-05-s08', de=('wie häufig er zu Hause Erlebnisse', 'wie häufig er sonst Erlebnisse'), tr=('evde deneyimleri', 'normalde deneyimleri'))
S('B2-05-s12', de='Seine Schwester fragte ihn, wohin er am nächsten Tag gehen wolle.', tr='Kız kardeşi ertesi gün nereye gitmek istediğini sordu.')
S('C1-05-s08', de=('gewinnen möchte', 'gewinnen wolle'), analysis_tr='ob … oder ob; wolle … wolle Konjunktiv I (paralel); was … gewesen sei; für ihn selbst beruhigende Partizip.')
S('A2-04-p01', sample_answer_de='Ja, ich habe einen kleinen Hund. Er heißt Bello und spielt gern mit seinem Ball.')
# Kelime sayısı, manifest
def wc(t): return len(re.findall(r"[^\W\d_]+(?:[-’'][^\W\d_]+)*|\d+(?:[.,]\d+)?", t, flags=re.UNICODE))
for lv in LV:
    for s in D[lv]['stories']: s['word_count_de'] = wc(' '.join(x['de'] for x in s['sentences']))
m = json.loads((R / 'manifest.json').read_text(encoding='utf-8'))
for lv in LV:
    txt = json.dumps(D[lv], ensure_ascii=False, indent=2) + '\n'
    (R / f'stories_{lv}.json').write_text(txt, encoding='utf-8')
    for f in m['level_files']:
        if f['level'] == lv: f['sha256'] = hashlib.sha256(txt.encode('utf-8')).hexdigest()
m['statistics']['words_de'] = sum(s['word_count_de'] for lv in LV for s in D[lv]['stories'])
ms = {s['id']: s for lv in LV for s in D[lv]['stories']}
for e in m['stories']:
    s = ms[e['id']]
    for k in ('title_de', 'title_tr', 'word_count_de'): e[k] = s[k]
(R / 'manifest.json').write_text(json.dumps(m, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print('ok')
