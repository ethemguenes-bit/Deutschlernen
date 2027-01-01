#!/usr/bin/env python3
"""icerik/ altındaki kısa yazımı uygulamanın okuduğu JSON dosyalarına çevirir ve denetler.

Sahne yazımı (icerik/sahneler/*.txt):
  == kimlik SEVİYE kategori [paket,paket]
  Almanca başlık | Türkçe başlık | amaç | ortam | partner rolü | kullanıcı rolü
  P söz | Türkçesi                      partnerin sözü
  S söz | Türkçesi | alternatif / alt.  kullanıcının sözü
  * söz | Türkçesi | alternatif / alt.  kullanıcının sözü, aynı zamanda ezber cümlesi; _vurgulu kelime_
  > görev = yeni cümle = başka doğru    son ezber cümlesi için dönüştürme
  w de=tr; de=tr                        son ezber cümlesinin kelimeleri
  + ipucu                               isteğe bağlı
  ~ Kaya; Lindenstraße 8                isteğe bağlı: kişiye göre değişen bölüm, yerine ne denirse kabul
  / ana seçenek | dal seçeneği | söz | Türkçesi | alternatifler   son kullanıcı sözünde ayrılan dal
  /P, /S                                dalın devamı
  /> n                                  daldan sonra ana diyalogda n söz atlayıp sür; yazılmazsa konuşma dalda biter
  ! soru | Türkçesi | örnek cevap / ..  beklenmedik soru
  F görev                               serbest konuşma
  I prompt                              görsel için İngilizce betimleme
Başlığı "== +kimlik" olan blok, dersler/ içindeki eski bir derse yalnız yeni alanları ekler; eski cümleler değişmez.

Kullanım: python3 araclar/icerik-uret.py [--denetle]"""
import json, pathlib, re, sys, collections

R = pathlib.Path(__file__).resolve().parent.parent
SRC, KAL = R / "icerik/sahneler", R / "icerik/kaliplar"
OUT, ESKI = R / "feature/src/main/assets/sahneler", R / "feature/src/main/assets/dersler"
KATEGORI = ["alltag", "arbeit", "einkaufen", "gesundheit", "behoerde", "telefon", "wohnen", "verkehr", "soziales", "probleme"]
KONU = dict(zip(KATEGORI, ["Günlük yaşam", "İş hayatı", "Alışveriş", "Sağlık", "Resmî kurumlar", "Telefon", "Ev ve komşuluk", "Ulaşım ve araç", "Sosyal ilişkiler", "Sorun çözme"]))
PAKET = {"logistik", "paket", "pflege", "handel", "gastro", "produktion"}
ISLEV = ["rica", "soru", "aciklama", "sorun", "ozur", "gorus", "gecmis", "plan", "surdurme"]
SOHBET = """Create {n} separate images, one per scene in the numbered list below. Make only image 1 now. When I write "devam", make the next one.

Rules for every image:
- One image shows one scene. Never combine scenes, no collage, no split screen, no panels.
- Landscape 4:3, high resolution. The scene fills the whole frame up to the edges, no empty border, no platform or podium under it.
- Style: polished soft 3D cartoon, rounded friendly shapes, expressive faces, warm soft daylight, slightly blurred background. Main colors deep petrol green, off-white and sage with one warm accent (yellow or orange).
- Show people from about the knees up, faces clearly visible, heads not touching the top edge.
- If the scene does not say who the main person is, use the same man every time: about 35, wavy dark brown hair, short dark beard, dark green sweater or jacket. Everyone else must look clearly different from him in age, hair and clothing.
- No words, letters, numbers, logos or flags. Signs and papers show simple symbols or blank lines.
- Same style in all images.

Scenes:"""
STIL = ("Soft 3D illustration, rounded friendly clay-like shapes, small isometric diorama, deep petrol green, off-white and soft sage palette with one warm accent, "
        "soft studio light, clean off-white background, no text, no letters, no logos, 4:3.")
hatalar, uyarilar = [], []
def hata(yer, m): hatalar.append(f"{yer}: {m}")
def uyari(yer, m): uyarilar.append(f"{yer}: {m}")

def bol(s, sep="|"): return [x.strip() for x in s.split(sep)]
def alts(s): return [x for x in bol(s, " / ") if x] if s else []

# --- Gramer etiketleri: yüzey işaretlerinden bulunur, listede yalnız güvenle tanınanlar vardır ---
AUX = r"(?:habe|hast|hat|haben|habt|bin|bist|ist|sind|seid)"
PART = r"(?:ge\w{2,}(?:t|en)|\w{2,7}ge\w{2,}(?:t|en)|(?:be|ver|er|ent|zer|über|unter)\w{2,}(?:t|en)|\w+iert)"
GRAMER = [
    ("Perfekt", rf"\b{AUX}\b[^.!?;]*\b{PART}(?=[.,!?]|$| und| weil| dass)"),
    ("Präteritum", r"\b(?i:war|waren|warst|hatte|hatten|wurde|wurden|musste|mussten|konnte|konnten|wollte|wollten|gab|kam|sollte)\b"),
    ("Konjunktiv II", r"\b(?i:wäre|wären|hätte|hätten|würde|würden|würdest|könnte|könnten|könntest|dürfte|müsste|bräuchte|sollte|sollten|käme|ginge)\b"),
    ("Modalverb", r"\b(?i:kann|kannst|können|könnt|muss|musst|müssen|darf|dürfen|soll|sollen|will|willst|wollen|möchte|möchten|möchtest)\b"),
    ("weil-Satz", r"\bweil\b"), ("dass-Satz", r"\bdass\b"), ("wenn-Satz", r"\bwenn\b"), ("ob-Satz", r",\s*ob\b"), ("obwohl-Satz", r"\bobwohl\b"), ("damit-Satz", r",\s*damit\b"),
    ("Infinitiv mit zu", r"\bzu (?!Ihnen\b|ihnen\b|trocken\b|klein\b|euren?\b|meinen\b|unseren\b)[a-zäöü]\w+e?n\b(?! )|\bzu (?!Ihnen\b|ihnen\b|trocken\b|klein\b)[a-zäöü]\w+e?n(?=[.,!?])|\b(?:weg|an|zurück|zu)zu\w+en\b(?=[.,!?])|\bum\b[^.,!?]*\bzu \w+en\b"),
    ("Passiv", r"\b(wird|werden|wurde|wurden|worden)\b[^.!?]*\b" + PART),
    ("Futur", r"\b(werde|wird|werden|wirst)\b[^.!?]*\b\w+en(?=[.!?])"),
    ("Dativ", r"\b(mit|bei|nach|von|aus|seit|zu|beim|zum|zur|vom) (?:dem|der|den|einem|einer|meinem|meiner|Ihrem|Ihrer|ihm|ihr|mir|Ihnen)?\b"),
    ("Akkusativ", r"\b(den|einen|keinen|meinen|Ihren|diesen|jeden)\b"),
    ("Komparativ", r"\b(besser|lieber|schneller|später|früher|günstiger|größer|kleiner|länger|einfacher|leiser|billiger|mehr als)\b"),
    ("W-Frage", r"(?:^|, |[.!] )(?:Wo|Was|Wer|Wie|Wann|Warum|Woher|Wohin|Welche\w*|Womit|Worum)\b[^.!]*\?"),
    ("Reflexivverb", r"\bsich\b|\b[Ii]ch\b[^,.!?]*\bmich\b|\b[Dd]u\b[^,.!?]*\bdich\b|\b[Ww]ir\b[^,.!?]*\buns\b|\bfreue mich\b"),
]
# Yüzeyden ayırt edilemeyenler elle işaretlenir: „Ja, das ist …“ ilgi cümlesi, „ist beschädigt“ Perfekt değildir.
ELLE = {"Relativsatz": """al-geld-sparen ar-gewerkschaft ar-zeugnis be-auskunft-datenschutz c1-widerspruch ge-betriebsarzt ge-psychologe ge-rezept-bestellen ge-zweite-meinung
    pr-computer pr-falsche-rechnung so-entschuldigung so-heimweh so-smalltalk-zug so-tabu ve-stadt-verkehrswende wo-hausordnung""".split()}
DEGIL = {"Perfekt": """ar-kommissionieren ar-sanitaeter-team ar-wareneingang be-auskunft-datenschutz be-buchstabieren ge-betriebsarzt pr-computer pr-karte-gesperrt pr-reklamation-hotel
    te-auskunft-oeffnung te-bewerbung-nachfragen wo-mietvertrag""".split(), "Futur": ["be-einspruch", "c1-miete"]}
def gramer(kid, cumleler):
    t = " ".join(cumleler)
    return ([ad for ad, idler in ELLE.items() if kid in idler] + [ad for ad, r in GRAMER if re.search(r, t) and kid not in DEGIL.get(ad, [])])[:8]

def tonlama(de):
    """Cümle türünden çıkan tonlama kuralı; sahneye özel ipucu '+' ile yazılır."""
    son = re.split(r"(?<=[.!?…])\s+", de)[-1]
    if son.endswith("?"):
        if re.match(r"(?:\w+, )?(Wo|Was|Wer|Wem|Wen|Wie|Wann|Warum|Wieso|Woher|Wohin|Welche|Womit|Worum|Wofür|An wen|Ab wann|Bis wann|Für wann|Um wie)", son): return "Soru kelimesiyle başlayan soruda ses sonda hafifçe iner."
        return "Evet/hayır sorusunda ses cümlenin sonunda yükselir."
    if re.search(r", (weil|dass|wenn|ob|damit|obwohl|sobald|bevor|nachdem)\b", son): return "Virgülde ses havada kalır, cümle sonunda iner."
    if son.endswith("!"): return "Kısa ve canlı söyle; güç vurgulu kelimede."
    return ""

def kaliplar():
    out, gorulen = [], set()
    for f in sorted(KAL.glob("*.txt")):
        k = None
        for no, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
            line = line.strip(); yer = f"{f.name}:{no}"
            if not line or line.startswith("#"): continue
            if line.startswith("== "):
                p = bol(line[3:], " | ")
                if len(p) < 6: hata(yer, "kalıp başlığı 6 alan olmalı"); k = None; continue
                kid, islev, level, de, tr, rx = p[:6]
                if islev not in ISLEV: hata(yer, f"işlev: {islev}")
                if kid in gorulen: hata(yer, f"yinelenen kalıp {kid}")
                gorulen.add(kid)
                k = {"id": kid, "function": islev, "level": level, "de": de, "tr": tr, "regex": rx, "template": p[6] if len(p) > 6 else "", "examples": []}
                out.append(k)
            elif k:
                p = bol(line, " = ")
                if len(p) != 2: hata(yer, "örnek 'Almanca = Türkçe' olmalı"); continue
                k["examples"].append({"de": p[0], "tr": p[1]})
    tum = collections.Counter(e["de"] for k in out for e in k["examples"])
    for k in out:
        if len(k["examples"]) != 10: hata(k["id"], f"{len(k['examples'])} örnek (10 olmalı)")
        r = re.compile(k["regex"], re.I)
        for e in k["examples"]:
            if not r.search(e["de"]): hata(k["id"], f"örnek kalıba uymuyor: {e['de']}")
            if tum[e["de"]] > 1: hata(k["id"], f"yinelenen örnek: {e['de']}")
    return out

def sahneler():
    out, s, son, dal = [], None, None, None
    for f in sorted(SRC.glob("*.txt")):
        for no, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
            line = line.strip(); yer = f"{f.name}:{no}"
            if not line or line.startswith("#"): continue
            try:
                if line.startswith("== "):
                    m = re.fullmatch(r"== (\+?)([a-z0-9-]+) (A1|A2|B1|B2|C1) (\w+)(?: \[([\w,]+)\])?", line)
                    if not m: hata(yer, "başlık okunamadı"); s = None; continue
                    s = dict(yer=yer, ek=bool(m[1]), id=m[2], level=m[3], category=m[4], packs=m[5].split(",") if m[5] else [], bas=None, lines=[], sents=[], branches=[], surprises=[], free=[], image="")
                    son = dal = None; out.append(s); continue
                if s is None: continue
                if s["bas"] is None:
                    s["bas"] = bol(line)
                    if s["ek"]: s["bas"] = ["", "", s["bas"][0], "", "", ""]  # eski metinde yalnız amaç eklenir
                    if len(s["bas"]) != 6: hata(yer, "ikinci satır 6 alan olmalı")
                    continue
                tur, _, govde = line.partition(" ")
                p = bol(govde)
                if tur in ("P", "S", "*"):
                    dal = None; de = p[0]; stress = re.findall(r"_([^_]+)_", de); de = de.replace("_", "")
                    l = {"who": "P" if tur == "P" else "S", "de": de, "tr": p[1], "alternatives": alts(p[2]) if len(p) > 2 else []}
                    if tur == "*":
                        if s["ek"]: hata(yer, "ek blokta ezber cümlesi olmaz")
                        son = {"de": de, "tr": p[1], "alternatives": l["alternatives"], "stress": stress, "words": [], "transforms": [], "tip": tonlama(de)}
                        l["sentence"] = len(s["sents"]); s["sents"].append(son)
                    s["lines"].append(l)
                elif tur == ">":
                    a = bol(govde, " = "); son["transforms"].append({"askTr": a[0], "de": a[1], **({"accept": a[2:]} if a[2:] else {})})
                elif tur == "w": son["words"] = [dict(zip(("de", "tr"), bol(x, "="))) for x in bol(govde, ";") if x]
                elif tur == "+": son["tip"] = govde
                elif tur == "~": son["slots"] = bol(govde, ";")
                elif tur == "/":
                    i = len(s["lines"]) - 1
                    if s["lines"][i]["who"] != "S": hata(yer, "dal kullanıcı sözünden sonra gelmeli")
                    s["lines"][i]["choiceTr"] = p[0]
                    dal = {"at": i, "choiceTr": p[1], "de": p[2], "tr": p[3], "alternatives": alts(p[4]) if len(p) > 4 else [], "lines": []}
                    s["branches"].append(dal)
                elif tur in ("/P", "/S"): dal["lines"].append({"who": tur[1], "de": p[0], "tr": p[1], "alternatives": alts(p[2]) if len(p) > 2 else []})
                elif tur == "/>": dal["back"] = dal["at"] + 1 + int(govde)
                elif tur == "!": s["surprises"].append({"de": p[0], "tr": p[1], "ideas": alts(p[2]) if len(p) > 2 else [], "surprise": True})
                elif tur == "F": s["free"].append(govde)
                elif tur == "I": s["image"] = govde
                else: hata(yer, f"bilinmeyen satır: {tur}")
            except (IndexError, TypeError, KeyError, ValueError) as e: hata(yer, f"satır okunamadı ({type(e).__name__}): {line[:60]}")
    return out

def temiz(o):
    if isinstance(o, dict): return {k: temiz(v) for k, v in o.items() if v not in ("", [], None)}
    return [temiz(x) for x in o] if isinstance(o, list) else o

# Regex'i cümledeki kullanımı şaşmadan gösteren kalıplar. Öbürleri yalnız çerçevesi aynen geçerse bağlanır: yanlış etiket, etiketsizlikten kötüdür.
GUVENLI = set("""r-kann-ich q-muss-ich q-soll-ich r-moechte r-darf-ich q-haben-sie q-wie-viel r-brauche o-tut-leid v-vor-zeit s-moment q-welche s-in-ordnung r-ich-nehme
r-koennten-mir o-naechstes-mal r-koennen-sie o-leider o-entschuldigung s-klar s-aber s-vorstellen p-seit-tagen p-tut-weh v-bevor r-haette-gern q-gibt-es g-lieber n-naechste-woche
g-vielleicht n-wuerde-gern-tun q-wissen-sie q-bis-wann v-musste q-wie-waere g-hoffe n-falls n-wenn p-wegen e-es-gibt r-sagen-bescheid q-wie-heisst r-kannst-du r-koenntest-du n-sobald
p-kaputt q-wie-lange q-ab-wann q-wo-finde q-wie-komme r-am-apparat r-nachricht e-obwohl e-weil e-damit e-trotzdem o-wollte-nicht o-haette-sollen n-lass-uns e-ich-komme-aus e-wohne
p-schmerzen g-vorschlag s-zusammenfassen n-verschieben n-treffen v-ploetzlich n-bis q-was-bedeutet o-haette-gedacht s-auf-wiederhoeren v-war r-koennten e-man-muss p-noch-nicht-da
g-ich-finde-dass q-und-wenn o-sicher""".split())
def cerceve(de):
    """„Könnten Sie mir …?“ → bu sözler, bu sırayla, tek cümlenin içinde."""
    out = []
    for dal in de.split(" / "):
        dal = re.sub(r"\([^)]*\)", "", dal).strip()
        par = [x.strip(" ,.!?:") for x in dal.split("…")]; dolu = [x for x in par if x]
        if not dolu: continue
        soz = [" ".join("(?:" + "|".join(map(re.escape, w.split("/"))) + ")" if "/" in w else re.escape(w) for w in re.sub(r"[,.!?]", "", x).split()).replace(" ", r",? ") for x in dolu]
        out.append((r"\b" + r"\b[^.!?]*?\b".join(soz) + r"\b", sum(map(len, dolu))))
    return [(re.compile(r, re.I), n) for r, n in out]
# Sözler aynı ama kullanım başka: bu cümlelere etiket konmaz.
ELE = {"s-stimmt": r"stimmt (?:so|nicht|etwas)|(?:der|die) stimmt", "n-wenn": r"wie wäre|ohne wenn", "g-ich-finde": r"(?:wo|den|das|ihn) finde ich|formular", "v-habe": r"$^", "e-wohne": r"zur Miete",
    "e-damit": r"^(?!.*, damit )", "q-oder": r"^(?!.*, oder\?)", "s-doch": r"^(?!doch\b)", "s-wirklich": r"^(?!.*wirklich\?)", "s-moment": r"\bim Mom", "s-und-selbst": r"^(?!.*und (?:sie|du|dir|ihnen)\?)",
    "p-zu": r"zu Hause", "o-schon-gut": r"auch kein", "r-am-apparat": r"^(?!.*könnte ich)", "o-entschuldigung": r"keine entsch", "p-kaputt": r"nicht kaputt", "p-schmerzen": r"haben sie",
    "g-ich-denke": r"denke daran", "q-haben-sie": r"das haben sie", "o-haette-gedacht": r"dachte an", "r-kann-ich": r"(?:andererseits|das) kann ich", "q-muss-ich": r"staub muss"}
CER = {}
def kalip_bul(de, kal):
    en = None
    for k, r in kal:
        n = max([n for c, n in CER.setdefault(k["id"], None) or CER.__setitem__(k["id"], cerceve(k["de"])) or CER[k["id"]] if c.search(de)] + ([len(re.sub(r"[ …,.!?/]", "", k["de"].split(" / ")[0]))] if k["id"] in GUVENLI and r.search(de) else []), default=0)
        if n and not (k["id"] in ELE and re.search(ELE[k["id"]], de, re.I)) and (en is None or n > en[0]): en = (n, k)
    return en and en[1]

def derle(s, kal):
    t_de, t_tr, amac, ortam, partner, ben = s["bas"]
    d = {"id": s["id"], "schema": 2, "topic": KONU.get(s["category"], "?"), "category": s["category"], "packs": s["packs"], "level": s["level"],
         "titleDe": t_de, "titleTr": t_tr, "goalTr": amac, "scenarioTr": ortam}
    for c in s["sents"]:
        i = next(i for i, l in enumerate(s["lines"]) if l.get("sentence") is not None and s["sents"][l["sentence"]] is c)
        once = next((l for l in reversed(s["lines"][:i]) if l["who"] == "P"), None) if i and s["lines"][i - 1]["who"] == "P" else None
        c["situation"] = f"{partner}: „{once['de']}“ ({once['tr']}) Cevabını ver." if once else (ortam if i == 0 else "Sözünü sürdür.")
        k = kalip_bul(c["de"], kal)
        if k: c["pattern"] = {"de": k["de"], "tr": k["tr"]}; c["patternId"] = k["id"]
    hepsi = [l["de"] for l in s["lines"]] + [l["de"] for b in s["branches"] for l in b["lines"]]
    d.update(grammar=gramer(s["id"], hepsi), sentences=s["sents"], dialogue=s["lines"], branches=s["branches"],
             rolePlay={"partnerRole": partner, "userRole": ben, "introTr": ortam, "turns": s["surprises"]}, freeTasks=s["free"], imagePrompt=f"{s['image']} {STIL}")
    return temiz(d)

KISALTMA = re.compile(r"\b(z\. ?B|Dr|Nr|Str|ca|Uhr \d+)\.")
def sorular(t): return t.count("?")
def kelime(t): return re.findall(r"[\wäöüÄÖÜß'-]+", t)
SINIR = {"A1": 11, "A2": 14, "B1": 18, "B2": 23, "C1": 30}

def denetle(s, ek):
    y = f"{s['id']}"
    if s["category"] not in KATEGORI: hata(y, "kategori yok: " + s["category"])
    for p in s["packs"]:
        if p not in PAKET: hata(y, "paket yok: " + p)
    if not 8 <= len(s["lines"]) <= 16: hata(y, f"diyalog {len(s['lines'])} söz (8–16)")
    if not ek:
        if not 5 <= len(s["sents"]) <= 8: hata(y, f"{len(s['sents'])} ezber cümlesi (5–8)")
        if not s["free"]: hata(y, "serbest görev yok")
        for c in s["sents"]:
            if not c["transforms"]: hata(y, "dönüştürme yok: " + c["de"])
            if not c["stress"]: hata(y, "vurgu yok: " + c["de"])
            if not c["words"]: hata(y, "kelime yok: " + c["de"])
            if not c["alternatives"]: hata(y, "alternatif yok: " + c["de"])
            for w in c["words"]:
                if not w.get("tr"): hata(y, f"kelime çevirisi yok: {w}")
            for t in c["transforms"]:
                if t["de"] == c["de"]: hata(y, "dönüştürme aynı: " + c["de"])
    if not s["branches"]: hata(y, "dal yok")
    if not s["surprises"] and not ek: hata(y, "beklenmedik soru yok")
    if not s["image"]: hata(y, "görsel promptu yok")
    for a in s["surprises"]:
        if sorular(a["de"]) != 1: hata(y, "sürprizde tek soru olmalı: " + a["de"])
        if not a["ideas"]: hata(y, "sürprizin örnek cevabı yok: " + a["de"])
    for l in s["lines"]:
        if l["who"] == "P" and sorular(l["de"]) > 1: hata(y, "partner iki soru soruyor: " + l["de"])
    for b in s["branches"]:
        if b.get("back") is not None and b["back"] >= len(s["lines"]): hata(y, "dal dönüşü diyalogun dışında")
        if not b["lines"] and b.get("back") is None: hata(y, "dal boş")
        ana = [s["lines"][b["at"]]["de"]] + s["lines"][b["at"]]["alternatives"]
        if b["de"] in ana: hata(y, "dal ana yolla aynı")
    for l in s["lines"] + [x for b in s["branches"] for x in b["lines"] + [b]] + s["surprises"]:
        de, tr = l["de"], l["tr"]
        if not tr: hata(y, "çeviri yok: " + de); continue
        if not re.search(r"[.!?…]$", de): hata(y, "noktalama: " + de)
        if re.search(r"[ğışİĞŞçÇ]", de): hata(y, "Almancada Türkçe harf: " + de)
        if de.endswith("?") != tr.endswith("?"): uyari(y, f"soru işareti uyuşmuyor: {de} | {tr}")
        n, m = len(de), len(tr)
        if n > 20 and not 0.45 < m / n < 1.7: uyari(y, f"çeviri uzunluğu: {de} | {tr}")
        for c in re.split(r"(?<=[.!?])\s+", KISALTMA.sub("x", de)):
            if len(kelime(c)) > SINIR[s["level"]]: uyari(y, f"{s['level']} için uzun ({len(kelime(c))}): {c}")
        sayi = lambda x: sorted(re.findall(r"\d+", x))
        if sayi(de) != sayi(tr): uyari(y, f"sayılar farklı: {de} | {tr}")

def main():
    kal = kaliplar()
    rx = [(k, re.compile(k["regex"], re.I)) for k in sorted(kal, key=lambda k: -len(k["regex"]))]
    ham = sahneler()
    yeni, ekler = [s for s in ham if not s["ek"]], [s for s in ham if s["ek"]]
    eski_id = json.loads((ESKI / "index.json").read_text(encoding="utf-8"))
    for s in ham:
        if s["bas"] is None: hata(s["id"], "boş blok")
        else: denetle(s, s["ek"])
    say = collections.Counter(s["id"] for s in yeni)
    for i, n in say.items():
        if n > 1 or i in eski_id: hata(i, "kimlik yineleniyor")
    gor = {}
    for s in yeni:
        for c in s["sents"]:
            k = re.sub(r"\W+", " ", c["de"].lower())
            if k in gor: uyari(s["id"], f"ezber cümlesi {gor[k]} içinde de var: {c['de']}")
            gor[k] = s["id"]
    bas = collections.Counter(s["bas"][0] for s in yeni if s["bas"])
    for b, n in bas.items():
        if n > 1: hata(b, "başlık yineleniyor")
    for u in uyarilar: print("uyarı", u)
    if hatalar: print("\n".join("HATA " + h for h in hatalar)); sys.exit(1)
    dosya, katalog, prompt = {}, [], []
    for s in yeni: dosya[s["id"] + ".json"] = derle(s, rx)
    for s in ekler:
        d = derle(s, rx); e = json.loads((ESKI / f"{s['id']}.json").read_text(encoding="utf-8")); s["eski"] = e
        for k in ("sentences", "freeTasks", "level", "titleDe", "titleTr", "scenarioTr", "topic", "rolePlay"): d.pop(k, None)
        dosya[s["id"] + ".ek.json"] = d
        # Ezberlenmiş cümle diyalogda geçiyorsa aynı tekrar kartını kullanır.
        sira_ = {c["de"]: i for i, c in enumerate(e["sentences"])}
        for l in d["dialogue"]:
            if l["who"] == "S" and l["de"] in sira_: l["sentence"] = sira_[l["de"]]
        # Yeni beklenmedik sorular eskilerin yanına eklenir; eski metnin geri kalanı değişmez.
        if s["surprises"]: d["rolePlay"] = {**e["rolePlay"], "turns": e["rolePlay"]["turns"] + s["surprises"]}
    sira = {k: i for i, k in enumerate(KATEGORI)}; sv = "A1 A2 B1 B2 C1".split()
    for s in sorted(ham, key=lambda s: (sira[s["category"]], sv.index(s["level"]))):
        e = s.get("eski")
        katalog.append(temiz({"id": s["id"], "titleDe": e["titleDe"] if e else s["bas"][0], "titleTr": e["titleTr"] if e else s["bas"][1], "topic": e["topic"] if e else KONU[s["category"]],
                        "level": s["level"], "category": s["category"], "packs": s["packs"], "sentences": len(e["sentences"] if e else s["sents"]), "lines": len(s["lines"])}))
        prompt.append((s["category"], s["id"], katalog[-1]["titleTr"], f"{s['image']} {STIL}"))
    dosya["katalog.json"] = katalog
    yaz = {OUT / k: json.dumps(v, ensure_ascii=False, separators=(",", ":")) + "\n" for k, v in dosya.items()}
    yaz[OUT.parent / "kaliplar/kaliplar.json"] = json.dumps(kal, ensure_ascii=False, separators=(",", ":")) + "\n"
    var = {f.stem for f in (OUT.parent / "gorseller").glob("*.webp")}
    fazlalik = var - {i for _, i, _, _ in prompt} - set(KATEGORI)
    if fazlalik: sys.exit("Sahnesi olmayan görsel: " + ", ".join(sorted(fazlalik)))
    sira = ["behoerde", "telefon", "wohnen", "einkaufen", "gesundheit", "alltag", "arbeit", "verkehr", "soziales", "probleme"]
    assert set(sira) == set(KATEGORI)
    kalan = [(c, i, t, p[:-len(STIL)].strip()) for k in sira for c, i, t, p in prompt if c == k and i not in var]
    md = ["# Görsel promptları", "", f"Hazır: {len(prompt) - len(kalan)}, kalan: {len(kalan)}. Burada yalnız kalanlar var, onarlı paketler hâlinde.", "",
          "1. ChatGPT'de yeni sohbet aç, bir paketin kutusunu olduğu gibi yapıştır. İlk görseli yapar.", "2. Her görselden sonra `devam` yaz, sıradakini yapar.",
          "3. Birini beğenmezsen `3 numarayı yeniden yap` gibi yaz.", "4. Birkaç sahneyi tek görselde birleştirirse `her sahne ayrı bir görsel olsun` yaz.", "5. Her paket için yeni sohbet aç. Görselleri istediğin sırayla, adlarını değiştirmeden gönderebilirsin.", ""]
    for n in range(0, len(kalan), 10):
        paket = kalan[n:n + 10]
        md += [f"## Paket {n // 10 + 1}: " + ", ".join(dict.fromkeys(KONU[c] for c, *_ in paket)), ""] + [f"{k}. {t} (`{i}`)" for k, (_, i, t, _) in enumerate(paket, 1)]
        md += ["", "```", SOHBET.format(n=len(paket)), ""] + [f"{k}. {p}" for k, (*_, p) in enumerate(paket, 1)] + ["```", ""]
    yaz[R / "GORSEL_PROMPTLARI.md"] = "\n".join(md)
    fazla = {p for p in OUT.glob("*.json")} - set(yaz) if OUT.exists() else set()
    if "--denetle" in sys.argv:
        bozuk = [p.name for p, t in yaz.items() if not p.exists() or p.read_text(encoding="utf-8") != t] + [p.name for p in fazla]
        if bozuk: sys.exit("Güncel değil: " + ", ".join(bozuk[:9]))
    else:
        for p in fazla: p.unlink()
        for p, t in yaz.items(): p.parent.mkdir(parents=True, exist_ok=True); p.write_text(t, encoding="utf-8")
    kats = collections.Counter(s["category"] for s in ham); svs = collections.Counter(s["level"] for s in ham); pk = collections.Counter(p for s in ham for p in s["packs"])
    cum = [c for s in yeni for c in s["sents"]]
    print(f"{len(ham)} sahne ({len(yeni)} yeni, {len(ekler)} eski) {dict(kats)} {dict(svs)} paket {dict(pk)}; {len(cum)} yeni ezber cümlesi, kalıbı bulunan {sum('patternId' in c for c in cum)}; "
          f"{len(kal)} kalıp, {sum(len(k['examples']) for k in kal)} örnek; {len(uyarilar)} uyarı")
main()
