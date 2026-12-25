"""v129 hikâye elle inceleme turu: pilot hikâyelerde çeviri, çözümleme ve çağrışım düzeltmeleri (bir kez çalıştırılır). Kimlikler değişmez."""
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
# A2-02 anlamsız çağrışım
S('A2-02-m01', association_tr="der Herd: 'Her dem' yemek pişen yorgun bir ocak, üstünde kaynayan tencereyle terliyor.", image_prompt_en='A tired, sweating kitchen stove with a bubbling pot on top, humorous, no text, funny visual mnemonic, vivid educational illustration, vertical 9:16, no words, no logo, no watermark')
# B1-03 Almancada olmayan "her zaman"
S('B1-03-s06', tr="Cihazı incelemeden önce Leon'a elektrik sorunlarında kendi başına uğraşmaktansa bir uzmana sorması gerektiğini anlattı.")
# B1-04 belirsiz çözümleme
S('B1-04-s11', analysis_tr='trotzdem başta, sollte ikinci öğe (fiil ikinci sırada); würde + bieten: geçmişten bakılan gelecek.')
# B2-02 doğal olmayan örnek cevap
S('B2-02-p01', sample_answer_de='Mehrwegverpackungen sind für mehrere Nutzungen vorgesehen, Einwegverpackungen nur für eine.')
# C1 çeviri ve çözümleme
S('C1-01-s10', analysis_tr='wie schwer … vorzunehmen war: sein + zu (yapılabilirlik/gereklilik); sobald yan cümle; etwas mit etwas verbinden.')
S('C1-02-s01', tr='Bir şehir kütüphanesi için özel olarak geliştirilmiş bir tavsiye sistemini devreye alan yönetim, önce bununla ziyaretçilerin dikkatini geleneksel bir aramada gözlerinden kaçacak eserlere çekebilmeyi umuyordu.')
S('C1-03-s03', analysis_tr='zutage treten kalıbı; in der Beschreibung; zugleich aynı anda; kaum wahrnehmbaren: -bar sıfatı (fark edilebilir).')
S('C1-04-s03', analysis_tr='betraut sein mit; ohne Weiteres; auf etwas schließen; derjenigen, die: Genitiv işaret zamiri + ilgi cümlesi.')
S('C1-05-s06', tr='Hannah buna karşı, bir cümlenin sırf tekrarlanmasının onun kime yöneltildiği hakkında hiçbir şey söylemediğini, neden hiç gönderilmediği hakkında ise hiç söylemediğini öne sürdü.')
S('C1-05-s11', tr='O anda Martin\'e gizli bir niyetin işareti gibi görünen şey, Hannah için yorumuna hatıralarından kesin bir dayanak çıkmayan bir alışkanlıktı.')
S('C1-05-s13', tr="Teyzesinin eskiden kahvaltıda içtiği yıpranmış bir fincanı eline aldı ve Hannah'ya, bunun için ayrıca bir gerekçe gerekmeden, bu parçayı saklamak isteyip istemediğini sordu.")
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
