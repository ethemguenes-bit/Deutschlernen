#!/bin/bash
# Bütün Almanca içeriği LanguageTool 6.6 ile denetler. Kitaplıkları ilk seferde Maven ile indirir (yaklaşık 200 MB, depoya girmez).
set -e
cd "$(dirname "$0")/.."; LT=${LT_DIR:-$HOME/.cache/sprechtheater-lt}; mkdir -p "$LT"
if [ ! -d "$LT/lib" ]; then
  cat > "$LT/pom.xml" <<'X'
<project xmlns="http://maven.apache.org/POM/4.0.0"><modelVersion>4.0.0</modelVersion><groupId>x</groupId><artifactId>x</artifactId><version>1</version>
<dependencies><dependency><groupId>org.languagetool</groupId><artifactId>language-de</artifactId><version>6.6</version></dependency>
<dependency><groupId>org.slf4j</groupId><artifactId>slf4j-nop</artifactId><version>2.0.16</version></dependency></dependencies></project>
X
  (cd "$LT" && mvn -q dependency:copy-dependencies -DoutputDirectory=lib)
fi
python3 - "$1" > "$LT/girdi.tsv" <<'P'
import json, glob, sys, os
seen = set(); only = sys.argv[1] if len(sys.argv) > 1 else ""
def put(y, t):
    if t not in seen: seen.add(t); print(y, t, sep="\t")
for f in sorted(glob.glob("feature/src/main/assets/sahneler/*.json")):
    d = json.load(open(f)); i = os.path.basename(f)[:-5]
    if i == "katalog" or only not in d.get("category", "") + " " + i: continue
    def line(l): put(i, l["de"]); [put(i, a) for a in l.get("alternatives", []) + l.get("ideas", [])]
    for l in d["dialogue"] + d.get("rolePlay", {}).get("turns", []): line(l)
    for b in d.get("branches", []): line(b); [line(l) for l in b.get("lines", [])]
    for s in d.get("sentences", []):
        for t in s["transforms"]: [put(i, x) for x in [t["de"]] + t.get("accept", [])]
if not only or only == "kalip":
    for k in json.load(open("feature/src/main/assets/kaliplar/kaliplar.json")): [put(k["id"], e["de"]) for e in k["examples"]]
P
javac -cp "$LT/lib/*" -d "$LT" araclar/DilDenetle.java 2>/dev/null
java -Dstdout.encoding=UTF-8 -Dfile.encoding=UTF-8 -cp "$LT:$LT/lib/*" DilDenetle "$LT/girdi.tsv" araclar/dil-denetle-istisna.txt "$LT/temiz.txt" 2>/dev/null
