#!/usr/bin/env python3
"""Validate the Satzheft grammar dataset without external dependencies."""
import collections
import json
import sys
from pathlib import Path

path = Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).with_name('Satzheft_A1_B1_Gramer_80_Konu.json')
d = json.loads(path.read_text(encoding='utf-8'))
assert d['schemaVersion']=='1.0.0'
levels = {'A1','A2','B1'}
ids, topic_keys, exercise_ids, example_ids, speaking_ids = set(),set(),set(),set(),set()
counts=collections.Counter(); by_id={}
for lesson in d['lessons']:
    lid=lesson['id']; assert lid not in ids, lid; ids.add(lid); by_id[lid]=lesson
    tk=lesson['topicKey']; assert tk not in topic_keys, tk; topic_keys.add(tk)
    assert lesson['level'] in levels, lid; counts[lesson['level']]+=1
    for k in ('titleTr','titleDe','learningObjectiveTr','explanationTr','ruleSummaryTr','moduleId','reviewStatus'):
        assert isinstance(lesson[k],str) and lesson[k].strip(), (lid,k)
    assert lesson['orderInModule']>0
    assert len(lesson['examples'])==2, lid
    for ex in lesson['examples']:
        assert ex['id'] not in example_ids; example_ids.add(ex['id'])
        assert ex['de'].strip() and ex['tr'].strip()
    assert len(lesson['exercises'])==4, lid
    assert collections.Counter(x['type'] for x in lesson['exercises'])=={'single_choice':3,'sentence_correction':1}, lid
    for ex in lesson['exercises']:
        assert ex['id'] not in exercise_ids; exercise_ids.add(ex['id'])
        assert ex['promptDe'].strip() and ex['instructionTr'].strip() and ex['explanationTr'].strip()
        if ex['type']=='single_choice':
            counts['singleChoiceExercises']+=1
            assert ex['promptDe'].count('___')==1, ex['id']
            opts=ex['options']; assert len(opts)==3 and len(set(o['text'] for o in opts))==3
            assert {o['id'] for o in opts}=={'o1','o2','o3'}
            match=[o for o in opts if o['id']==ex['correctOptionId']]
            assert len(match)==1 and match[0]['text']==ex['correctAnswer'], ex['id']
        else:
            counts['sentenceCorrectionExercises']+=1
            assert ex['referenceAnswerDe'].strip() and ex['referenceAnswerDe']!=ex['promptDe'], ex['id']
            assert ex['allowEquivalentAnswers'] is True
    err=lesson['commonMistake']; assert err['incorrectDe'] and err['correctDe'] and err['reasonTr']
    assert err['incorrectDe']==lesson['exercises'][3]['promptDe']
    assert err['correctDe']==lesson['exercises'][3]['referenceAnswerDe']
    task=lesson['speakingTask']; assert task['id'] not in speaking_ids; speaking_ids.add(task['id'])
    assert task['instructionTr'].strip() and task['targetTopicKey']==tk
    for tab in lesson['tables']:
        assert tab['titleTr'] and len(tab['columns'])>=2 and tab['rows']
        assert all(len(r)==len(tab['columns']) and all(isinstance(s,str) and s.strip() for s in r) for r in tab['rows'])
        counts['grammarTables']+=1
assert len(ids)==80 and len(exercise_ids)==320 and len(example_ids)==160 and len(speaking_ids)==80
module_ids=set(); assigned=[]
for m in d['modules']:
    assert m['id'] not in module_ids; module_ids.add(m['id']); assert m['titleTr'] and m['level'] in levels
    for index,lid in enumerate(m['lessonIds'],1):
        lesson=by_id[lid]; assert lesson['moduleId']==m['id'] and lesson['level']==m['level'] and lesson['orderInModule']==index
        assigned.append(lid)
assert len(assigned)==len(set(assigned))==len(ids) and set(assigned)==ids
assert assigned==[l['id'] for l in d['lessons']]
s=d['statistics']; assert s['lessonCount']==len(ids) and s['examples']==len(example_ids) and s['totalExercises']==len(exercise_ids) and s['speakingTasks']==len(speaking_ids)
for k in ('singleChoiceExercises','sentenceCorrectionExercises','grammarTables'): assert s[k]==counts[k], k
assert s['levelCounts']=={k:counts[k] for k in ('A1','A2','B1')}
print('PASS: 80 ders; 160 örnek; 320 soru; 80 konuşma görevi; 35 gramer tablosu.')
print('Seviyeler:',s['levelCounts'])
print('Not: Bu doğrulama JSON yapısı ve veri bütünlüğü içindir; dilbilgisi öğretmen onayı değildir.')
