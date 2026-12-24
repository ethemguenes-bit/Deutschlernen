"""Validate the proposed Satzheft pilot package. Python 3.10+ and jsonschema required."""
from pathlib import Path
import collections, hashlib, json, re, sys, unicodedata
from jsonschema import Draft202012Validator, FormatChecker
ROOT=Path(__file__).resolve().parent
def load(name):
    with (ROOT/name).open(encoding="utf-8") as f: return json.load(f)
def norm(s):return " ".join(unicodedata.normalize("NFC",s).strip().split())
def word_count(text):
    return len(re.findall(r"[^\W\d_]+(?:[-’'][^\W\d_]+)*|\d+(?:[.,]\d+)?",text,flags=re.UNICODE))
def check(condition,message):
    if not condition:raise ValueError(message)
def main():
    schema=load("story_level.schema.json")
    Draft202012Validator.check_schema(schema)
    validator=Draft202012Validator(schema,format_checker=FormatChecker())
    m=load("manifest.json")
    levels=["A1","A2","B1","B2","C1"]
    check([f["level"] for f in m["level_files"]]==levels,"manifest levels")
    check(m["schema_version"]=="1.0.0","manifest version")
    ids=set(); actual=[]; stats=collections.Counter(); positions=collections.Counter()
    for entry in m["level_files"]:
        lv=entry["level"];name=entry["file"];check(name==f"stories_{lv}.json","level filename")
        check(hashlib.sha256((ROOT/name).read_bytes()).hexdigest()==entry["sha256"],f"{name}: hash mismatch")
        data=load(name);validator.validate(data)
        check(data["level"]==lv,f"{name}: wrong level")
        check(len(data["stories"])==entry["count"]==5,f"{lv}: not five stories")
        for idx,s in enumerate(data["stories"],1):
            sid=s["id"];check(sid==f"{lv}-{idx:02d}" and s["level"]==lv,f"{sid}: incorrect story id/level")
            check(sid not in ids,f"Duplicate {sid}");ids.add(sid)
            stats["stories"]+=1
            wc=word_count(" ".join(x["de"] for x in s["sentences"]))
            check(wc==s["word_count_de"],f"{sid}: word count")
            stats["words_de"]+=wc
            for field,suffix in (("sentences","s"),("vocabulary","v"),("mnemonics","m"),("grammar","g"),("exercises","q"),("speaking","p")):
                stats[field]+=len(s[field])
                for n,item in enumerate(s[field],1):
                    iid=item["id"];check(iid==f"{sid}-{suffix}{n:02d}",f"{iid}: incorrect item id")
                    check(iid not in ids,f"Duplicate item {iid}");ids.add(iid)
            sent={x["id"] for x in s["sentences"]}
            check(len({x["de"] for x in s["sentences"]})==len(sent),f"{sid}: duplicate German sentence")
            check(len({norm(x["headword_de"]) for x in s["vocabulary"]})==len(s["vocabulary"]),f"{sid}: duplicate vocabulary")
            check(collections.Counter(x["type"] for x in s["exercises"])=={"multiple_choice":2,"true_false":1,"gap_fill":1,"translation":1},f"{sid}: exercise mix")
            for q,a in zip(s["exercises"],s["answer_key"]):
                check(q["id"]==a["exercise_id"],f"{q['id']}: incorrect answer link")
                t=q["type"]
                if t=="multiple_choice":
                    opts={o["id"]:o["text_de"] for o in q["options"]}
                    check(set(opts)=={"a","b","c"} and len(set(opts.values()))==3,f"{q['id']}: options")
                    check(opts.get(a["correct_option_id"])==a["answer_de"],f"{q['id']}: answer mismatch")
                    positions[a["correct_option_id"]]+=1
                elif t=="true_false":
                    check(type(a["correct_boolean"]) is bool,f"{q['id']}: invalid boolean")
                elif t=="gap_fill":
                    check(q["prompt_de"].count("___")==1 and a["grading"]=="normalized_exact",f"{q['id']}: gap fill")
                elif t=="translation":
                    check(a["grading"]=="review_not_exact_match",f"{q['id']}: translation grading")
                if t in ("multiple_choice","true_false"):
                    check(set(a["evidence_sentence_ids"])<=sent,f"{q['id']}: dangling evidence")
            for fc in s["fact_checks"]:
                check(set(fc["sentence_ids"])<=sent,f"{sid}: dangling source link")
            stats["fact_checks"]+=len(s["fact_checks"])
            actual.append({k:s[k] for k in ("id","level","title_de","title_tr","word_count_de","content_type")})
        print(f"{lv}: 5 stories | JSON Schema, IDs, answers, source references, manifest hash OK")
    check(dict(stats)==m["statistics"],"manifest statistics")
    check(actual==m["stories"],"manifest story list")
    print("Statistics:",json.dumps(dict(stats),ensure_ascii=False,sort_keys=True))
    print("Correct option positions:",dict(sorted(positions.items())))
    print("PASS: 25 stories. Structural checks only; editorial language review and external source review are separate.")
if __name__=="__main__":
    try:main()
    except Exception as e:
        print(f"FAIL: {e}",file=sys.stderr);sys.exit(1)
