#!/usr/bin/env python3
"""uygulama.json dosyasını üretir: uygulamanın tamamının makinece okunur tanımı.
Sürüm, ayar, veritabanı, renk, kalıp ve dersler kaynak koddan okunur; davranış açıklamaları bu dosyadadır.
Kullanım: python3 araclar/uygulama-json.py            (yazar)
          python3 araclar/uygulama-json.py --denetle  (dosya güncel değilse hata verir)"""
import json, pathlib, re, sys

R = pathlib.Path(__file__).resolve().parent.parent
CORE = R / "core/src/main/kotlin/com/ethemguenes/sprechtheater/core"
FEAT = R / "feature/src/main/kotlin/com/ethemguenes/sprechtheater"
PROV = R / "providers/src/main/kotlin/com/ethemguenes/sprechtheater/providers"
VARLIK = R / "feature/src/main/assets"
DERS = VARLIK / "dersler"
SAHNE = VARLIK / "sahneler"
read = lambda p: p.read_text(encoding="utf-8")
load = lambda p: json.loads(read(p))

def one(pattern, text):
    m = re.search(pattern, text, re.S)
    if not m: sys.exit(f"Kaynakta bulunamadı: {pattern}")
    return m[1]

def must(items, n, what):
    if len(items) != n: sys.exit(f"{what}: {n} bekleniyordu, {len(items)} bulundu. Betiği güncelle.")
    return items

gradle, settings, db = read(R / "app/build.gradle.kts"), read(FEAT / "data/Settings.kt"), read(FEAT / "data/Database.kt")
week, mem, theme, prov = read(CORE / "WeekPlan.kt"), read(CORE / "Memorize.kt"), read(FEAT / "ui/Theme.kt"), read(PROV / "Providers.kt")
practice, app, studio = read(FEAT / "Practice.kt"), read(FEAT / "ui/App.kt"), read(FEAT / "ui/StudioScreen.kt")
lesson_kt, mistakes, program = read(CORE / "Lesson.kt"), read(CORE / "Mistakes.kt"), read(CORE / "Program.kt")
ver = dict(re.findall(r'^(\w+) = "([^"]+)"', one(r"\[versions\](.*?)\[libraries\]", read(R / "gradle/libs.versions.toml")), re.M))

NE_ISE_YARAR = {
    "level": "Kullanıcının seviyesi", "minutes": "Günlük çalışma süresi (dakika); yalnız öneridir, dolunca hiçbir şey kesilmez",
    "theme": "Açık, koyu ya da telefon ayarı", "textScale": "Yazı boyutu çarpanı: 0.9 küçük, 1 normal, 1.15 büyük, 1.3 çok büyük", "checker": "Söylenenin nasıl kontrol edileceği",
    "partnerSpeaks": "Rol oyununda partner sorusunu sesli söyler", "keepRecordings": "Kayıtlar telefonda saklanır; kapalıysa çalışmadan çıkınca silinir",
    "activeLesson": "Haftanın seçili metni", "aiRoleplay": "Rol oyununda yapay zekâ partneri", "chatKind": "Yapay zekâ sağlayıcısı",
    "chatModel": "Boşsa sağlayıcının varsayılan modeli", "chatUrl": "Boşsa sağlayıcının varsayılan adresi",
    "speechModel": "Boşsa varsayılan transkripsiyon modeli", "speechUrl": "Boşsa varsayılan adres", "azureRegion": "Azure Speech bölgesi",
    "audioConsent": "Sesin haricî servise gönderilmesine onay", "textConsent": "Metinlerin yapay zekâya gönderilmesine onay",
    "pack": "Meslek paketi; yalnız sahne sırasını değiştirir", "topics": "İlgilenilen konular; yalnız sahne sırasını değiştirir", "profileSet": "Program soruları bir kez yanıtlandı",
    "studioLesson": "Stüdyoda çalışılan sahne; boşsa haftanın sahnesi", "aiLimit": "Ücretli servislere bir ayda en çok kaç istek gidebilir", "aiMonth": "İstek sayacının ait olduğu ay", "aiCalls": "O ay gönderilen istek sayısı",
}
def ayarlar():
    out = []
    for name, typ, default in re.findall(r"^    val (\w+): ([\w?<>]+) = ([^,\n]+),", one(r"data class Settings\((.*?)\n\)", settings), re.M):
        v = default.strip()
        v = {"null": None, "true": True, "false": False, '""': "", "emptySet()": []}.get(v, v)
        if isinstance(v, str) and re.fullmatch(r"[\d.]+f?", v): v = float(v[:-1]) if v.endswith("f") else int(v)
        elif isinstance(v, str) and "." in v: v = v.split(".")[1]
        out.append({"ad": name, "tip": typ, "varsayilan": v, "aciklama": NE_ISE_YARAR[name]})
    return must(out, len(NE_ISE_YARAR), "Ayar")

def tablolar():
    out = []
    for head, body in re.findall(r'@Entity\((.*?)\)\ndata class \w+\((.*?)\n?\)(?: \{|\n)', db, re.S):
        keys = re.search(r"primaryKeys = \[([^\]]+)\]", head)
        cols = [{"ad": n, "tip": t} for n, t in re.findall(r"val (\w+): (\w+)", body)]
        pk = re.findall(r'"(\w+)"', keys[1]) if keys else re.findall(r"@PrimaryKey(?:\([^)]*\))? val (\w+)", body)
        out.append({"ad": one(r'tableName = "(\w+)"', head), "anahtar": pk, "sutunlar": cols})
    return must(out, 7, "Tablo")

def renkler(name):
    adlar = re.findall(r"val (\w+): Color", theme)
    hexes = re.findall(r"Color\(0x([0-9A-F]{8})\)", one(rf"private val {name} = Ink\((.*?)\n\)", theme))
    must(hexes, len(adlar), "Renk")
    return {a: f"#{h[2:]}" + ("" if h[:2] == "FF" else h[:2]) for a, h in zip(adlar, hexes)}

gunler = must([{"gun": int(n), "kod": k, "ad": a, "gorev": g} for k, n, a, g in re.findall(r'(\w+)\((\d), "([^"]+)", "([^"]+)"\)', week)], 7, "Gün")
GUN_EK = {
    1: "Almanca cümle, Türkçesi, kelimeler, kalıp, alternatif söyleyişler ve ipucu; üç hızda dinleme. Konuşma zorunlu değil.",
    2: "Cümle görünür. Dinle, söyle, kaydını dinle, istediğin kadar tekrarla.",
    3: "Dört ezber aşaması; her an önceki aşamaya dönülebilir.",
    4: "Cümle sahne yönergesi, vurgulu kelimeler ve telaffuz ipucuyla söylenir.",
    5: "Aynı kalıp yeni kelime, kişi ya da zamanla kurulur; eski cümle kabul edilmez.",
    6: "Almanca gizlidir ve kullanıcı istemeden seslendirilmez. Doğru alternatifler kabul edilir. Gün bitince haftanın cümleleri tekrar takvimine girer.",
    7: "Partner her seferinde tek soru sorar, araya sürpriz sorular girer. Hazır sorularla ücretsiz, istenirse yapay zekâyla çalışır.",
}
for g in gunler: g["ayrinti"] = GUN_EK[g["gun"]]
beceri = {k: a for k, a in re.findall(r'^    (\w+)\("([^"]+)", "[^"]+"\),', one(r"enum class Skill(.*?)\n\}", mistakes), re.M)}
modlar = must([{"kod": k, "ad": a, "aciklama": b, "gun": next((g["gun"] for g in gunler if g["kod"] == d), None), "beceri": beceri[sk]}
               for k, a, b, d, sk in re.findall(r'^    (\w+)\("([^"]+)", "([^"]+)", (?:Day\.)?(\w+), Skill\.(\w+)\)', one(r"enum class Mode(.*?)\n\}", practice), re.M)], 19, "Mod")
asamalar = must([{"no": int(n), "kod": k, "ad": a, "gorunen": h} for k, n, a, h in re.findall(r'(\w+)\((\d), "([^"]+)", "([^"]+)"\)', mem)], 4, "Aşama")
kontrol = must([{"kod": k, "ad": a, "aciklama": b} for k, a, b in re.findall(r'^    (\w+)\("([^"]+)", "([^"]+)"\),', one(r"enum class Checker(.*?)\n\}", settings), re.M)], 3, "Kontrol yöntemi")
bolumler = must([{"rota": r, "ad": a} for r, a in re.findall(r'\w+\("(\w+)", "([^"]+)", Ic\.\w+\)', one(r"enum class Tab(.*?)\n\}", app))], 5, "Alt menü")
BOLUM = {"bugun": "Haftanın sahnesi, sıradaki gün ve seçilen süreye göre günün programı", "sahneler": "251 sahne ve kendi sahneleri; arama, konu, seviye ve meslek filtresi", "studyo": "Seçilen sahneyle bütün çalışma biçimleri",
         "tekrar": "Günü gelen cümleler, hata türlerine göre mini dersler", "gelisim": "Ezber, serbest konuşma ve dinleme ayrı ayrı; süre ve hafta ilerlemesi"}
for b in bolumler: b["icerik"] = BOLUM[b["rota"]]
studyo = [{"bolum": t, "calismalar": re.findall(r"Mode\.(\w+)", m)} for t, m in re.findall(r'group\("([^"]+)", (.*?)\)', studio)]
must(studyo, 4, "Stüdyo bölümü")
rotalar = re.findall(r'composable\("([^"]+)"\)', app)
EKRAN = {
    "lesson/{id}": ("Sahne", "Amaç, ortam, diyalog, haftanın sahnesi yapma, yedi gün ve bütün çalışmalar"), "understand/{id}": ("1. gün: Anlama", "Cümle cümle kelime, kalıp, vurgu ve alternatifler"),
    "sec": ("Sahne seç", "Stüdyo için sahne seçtirir"), "practice/{mode}/{id}": ("Konuşma ekranı", "Bütün sesli çalışmalar; yalnız gerekli düğmeler"), "review": ("Tekrar", "Günü gelen cümlelerle konuşma"),
    "dinle/{id}": ("Dinlediğini anlama", "Duyulan sözün anlamını seçme; mikrofon kullanılmaz"), "karsilastir/{id}": ("Kayıtlarımı karşılaştır", "İlk kayıt, örnek ses ve son kayıt yan yana"),
    "kaliplar": ("Kalıp kütüphanesi", "250 kalıp; işleve ve seviyeye göre"), "kalip/{id}": ("Kalıp", "On örnek, cümle kurucu ve sesli çalışma"),
    "mistakes": ("Hata defterim", "Yanlış söylenen cümleler ve sonraki tekrar; aralık değiştirilebilir"), "hatalar/{kind}": ("Mini ders", "Tek hata türü: kısa kural, kendi hataların, sesli alıştırma"),
    "due": ("Tekrar takvimi", "Günü gelenler ve sıradakiler"), "kendi": ("Kendi sahnelerim", "Yaz, içe aktar, dışa aktar"), "yaz/{id}": ("Sahne düzenle", "Diyaloğu satır satır yazma"),
    "add": ("Metin ekle", "Yapıştır, cümlelere ayır, düzenle, programa dönüştür"), "profil": ("Programım", "Seviye, süre, meslek ve konular"),
    "settings": ("Ayarlar", "Görünüm, kontrol yöntemi, servisler, gizlilik"), "recordings": ("Ses kayıtlarım", "Dinle, tek tek ya da topluca sil"),
}
if set(rotalar) != set(EKRAN): sys.exit(f"Ekran listesi kodla uyuşmuyor: {set(rotalar) ^ set(EKRAN)}")

KATALOG = load(SAHNE / "katalog.json")
# Eski 19 ders, yeni diyalog ve dal ekleriyle birleştirilir; uygulama da açarken böyle yapar.
def sahne(k):
    d = load(DERS / f"{k['id']}.json") if (DERS / f"{k['id']}.json").exists() else load(SAHNE / f"{k['id']}.json")
    ek = SAHNE / f"{k['id']}.ek.json"
    return {**d, **(load(ek) if ek.exists() else {})}
sahneler = must([sahne(k) for k in KATALOG], 251, "Sahne")
kaliplar = must(load(VARLIK / "kaliplar/kaliplar.json"), 250, "Kalıp")
say = lambda anahtar: {k: sum(d.get(anahtar) == k for d in sahneler) for k in dict.fromkeys(d.get(anahtar) for d in sahneler)}
seviye = {k: n for k, n in sorted(say("level").items())}
cumle = [s for d in sahneler for s in d["sentences"]]
konular = must([{"kod": i, "ad": a, "sahne": say("category").get(i, 0)} for i, a in re.findall(r'[A-Z]+\("(\w+)", "([^"]+)"\)', one(r"enum class Category(.*?)\n\}", lesson_kt))], 10, "Konu")
paketler = must([{"kod": i, "ad": a, "sahne": sum(i in d.get("packs", []) for d in sahneler)} for i, a in re.findall(r'[A-Z]+\("(\w+)", "([^"]+)"\)', one(r"enum class Pack(.*?)\n\}", lesson_kt))], 6, "Meslek paketi")
chat = {k: {"ad": a, "varsayilanModel": m, "varsayilanAdres": u} for k, a, m, u in re.findall(r'^    (\w+)\("([^"]+)", "([^"]+)", "([^"]+)"\),', prov, re.M)}
must(chat, 2, "Yapay zekâ sağlayıcısı")
izinler = re.findall(r'uses-permission android:name="([^"]+)"', read(R / "feature/src/main/AndroidManifest.xml"))

belge = {
    "bicimSurumu": 2,
    "aciklama": "SprechTheater uygulamasının tamamının tanımı. araclar/uygulama-json.py üretir; elle değiştirme.",
    "uygulama": {
        "ad": "SprechTheater", "paket": one(r'applicationId = "([^"]+)"', gradle), "surum": one(r'versionName = "([^"]+)"', gradle), "surumKodu": int(one(r"versionCode = (\d+)", gradle)),
        "amac": "Almanca cümleleri tiyatro repliği gibi ezberletip günlük konuşmada kullanılır hâle getirmek",
        "arayuzDili": "tr", "hedefDil": "de", "seviyeler": list(seviye), "platform": "Android",
        "enDusukAndroid": {"sdk": int(one(r"minSdk = (\d+)", gradle)), "surum": "8.0"}, "hedefSdk": int(one(r"targetSdk = (\d+)", gradle)),
        "islemciler": ["arm64-v8a", "armeabi-v7a", "x86_64"], "izinler": izinler,
        "hesapGerekir": False, "temelKullanimInternetIster": False, "temelKullanimUcretli": False,
    },
    "konusmaKurallari": {
        "temelIlke": "Kullanıcı \"Bitirdim, kontrol et\" demeden uygulama kendiliğinden konuşmaz, değerlendirmez ve ilerlemez.",
        "kurallar": [
            "Duraksama, düşünme ve kelime arama konuşmanın bittiği anlamına gelmez; sessizliğin hiçbir etkisi yoktur.",
            "Sonraki cümleye yalnız kullanıcı geçer.", "Sınırsız tekrar; art arda tekrar tek deneme sayılır.",
            "Bir değerlendirmede en çok iki hata, kısa Türkçe açıklamayla gösterilir.", "Ses çalmadan önce mikrofon kapanır ve kendiliğinden yeniden açılmaz.",
            "Duraklatıp devam edince aynı kayda eklenir.", "Arka plana geçince kayıt duraklatılır, silinmez.",
            "Kontrol başarısız olursa kayıt durur ve yeniden denenebilir.", "Söyleyiş farklı ama doğruysa yanlış denmez; emin olunamazsa kararı kullanıcı verir.",
        ],
        "enCokHata": int(one(r"MAX_ISSUES = (\d+)", read(CORE / "Evaluation.kt"))), "dinlemeHizlari": [0.5, 0.75, 1.0],
        "durumlar": {"READY": "Hazır", "RECORDING": "Kayıt sürüyor", "PAUSED": "Duraklatıldı", "EVALUATING": "Kontrol ediliyor", "FEEDBACK": "Sonuç gösteriliyor"},
        "gecisler": [
            {"durum": ["READY", "PAUSED", "FEEDBACK"], "olay": "Konuşmaya başla / Devam et", "kaynak": "kullanici", "yeniDurum": "RECORDING"},
            {"durum": ["RECORDING"], "olay": "Duraklat", "kaynak": "kullanici", "yeniDurum": "PAUSED"},
            {"durum": ["RECORDING"], "olay": "Dinle", "kaynak": "kullanici", "yeniDurum": "PAUSED", "not": "Önce mikrofon kapanır"},
            {"durum": ["RECORDING", "PAUSED"], "olay": "Bitirdim, kontrol et", "kaynak": "kullanici", "yeniDurum": "EVALUATING"},
            {"durum": ["PAUSED", "EVALUATING", "FEEDBACK"], "olay": "Baştan / İptal / Tekrar söyle", "kaynak": "kullanici", "yeniDurum": "READY"},
            {"durum": ["READY", "PAUSED", "FEEDBACK"], "olay": "Sonraki cümle / Bu cümleyi atla", "kaynak": "kullanici", "yeniDurum": "READY", "not": "Sıradaki cümle; kayıt ve kontrol sürerken çalışmaz"},
            {"durum": ["RECORDING"], "olay": "Sessizlik", "kaynak": "sistem", "yeniDurum": "RECORDING", "not": "Hiçbir etkisi yok"},
            {"durum": ["RECORDING"], "olay": "Arka plana geçme ya da mikrofon hatası", "kaynak": "sistem", "yeniDurum": "PAUSED"},
            {"durum": ["EVALUATING"], "olay": "Sonuç geldi", "kaynak": "sistem", "yeniDurum": "FEEDBACK"},
            {"durum": ["EVALUATING"], "olay": "Kontrol yapılamadı", "kaynak": "sistem", "yeniDurum": "PAUSED"},
        ],
    },
    "altMenu": bolumler,
    "studyo": studyo,
    "ekranlar": [{"rota": r, "ad": EKRAN[r][0], "icerik": EKRAN[r][1]} for r in rotalar],
    "yediGun": gunler,
    "calismaModlari": modlar,
    "ezberAsamalari": asamalar,
    "degerlendirme": {
        "yontemler": kontrol,
        "sonuclar": {"CORRECT": "Doğru", "CORRECT_OTHER_WORDS": "Farklı kelimelerle ama doğru", "NEEDS_WORK": "Bir daha dene", "UNSURE": "Kararı kullanıcı verir", "SELF_CHECK": "Kullanıcı kendisi değerlendirir", "NOTHING_HEARD": "Ses algılanamadı"},
        "hataTurleri": {"UNFINISHED": "Yarım kalan cümle", "WORD_ORDER": "Söz dizimi", "WRONG_WORD": "Yanlış kelime", "ARTICLE": "Artikel", "VERB_FORM": "Fiil çekimi", "ENDING": "Ek", "MISSING": "Eksik kelime", "EXTRA": "Fazla kelime", "AI": "Yapay zekânın açıklaması"},
        "telaffuzPuani": "Ses tanımadan telaffuz puanı üretilmez; telaffuz ayrı ve isteğe bağlı Azure özelliğidir.",
        "cihazdaTanima": {"motor": "Vosk", "model": "vosk-model-small-de-0.15", "lisans": "Apache 2.0", "internet": False, "canliDinleme": False, "uzunSessizlik": "3 saniyeden uzun, konuşmaya göre çok sessiz bölümün ortası çözülmez; kayıt dosyası değişmez"},
        "kayit": {"bicim": "WAV", "ornekleme": int(one(r"RATE = ([\d_]+)", read(CORE / "Wav.kt")).replace("_", "")), "kanal": 1, "bit": 16},
    },
    "aralikliTekrar": {
        "araliklarGun": [int(x) for x in re.findall(r"(\d+)L", one(r"intervals = listOf\((.*?)\)", read(CORE / "Spacing.kt")))], "elleDegistirilebilir": True,
        "kurallar": {"dogru": "Günü geldiyse bir sonraki aralığa geçer; 30 günlük tekrar da doğruysa öğrenildi sayılır", "zor": "Aynı aralık tekrarlanır", "yanlis": "İlk aralığa (1 gün) döner"},
        "hataDersleri": [{"kod": k, "ad": a, "ipucu": t} for k, a, t in re.findall(r'^    (\w+)\("([^"]+)", "[^"]+", "([^"]+)"\)', mistakes, re.M)],
        "hataDefteri": "Yanlış söylenen cümle kendiliğinden eklenir; \"Ses tanıma yanıldı, doğru söyledim\" denince geri alınır",
    },
    "gunlukPlan": {"sureSecenekleri": [int(x) for x in re.findall(r"\d+", one(r"options = listOf\((.*?)\)", week))], "onceYapilacakTekrar": {"10": 3, "15": 5, "20": 7, "30": 12}, "sureDolunca": "Hiçbir şey kesilmez"},
    "kendiMetnim": {
        "internetsizUcretsiz": ["Cümlelere ayırma", "Kaba seviye tahmini", "Sık konuşma kalıplarını bulma", "Seslendirme", "Yedi günlük programa dönüştürme"],
        "ucretsizModelIndirmeIster": ["Türkçe çeviri (Google ML Kit, telefonda)"], "ucretliApiIster": ["Daha iyi çeviri, kelime çözümlemesi, alternatifler ve rol oyunu"],
        "haftaBasinaCumle": "5–8; uzun metin birkaç haftaya bölünür", "kaliplar": load(R / "core/src/main/resources/kaliplar.json"),
    },
    "ayarlar": ayarlar(),
    "servisler": {
        "hepsiIstegeBagli": True,
        "anahtarlar": {"kaynakKoddaVarMi": False, "saklama": "Telefonda, Android Keystore ile AES-GCM şifreli", "adlar": re.findall(r"\w+", one(r"enum class SecretName \{(.*?)\}", settings))},
        "yapayZeka": {"arayuz": "ChatProvider", "ucretli": True, "gereken": ["CHAT anahtarı", "textConsent onayı"], "saglayicilar": chat},
        "transkripsiyon": {"arayuz": "TranscriptionProvider", "ucretli": True, "gereken": ["SPEECH anahtarı", "audioConsent onayı"], "varsayilanModel": one(r'DEFAULT_MODEL = "([^"]+)"', read(PROV / "Speech.kt")), "varsayilanAdres": "https://api.openai.com/v1"},
        "telaffuz": {"arayuz": "PronunciationProvider", "ucretli": True, "gereken": ["AZURE anahtarı", "azureRegion", "audioConsent onayı"], "saglayici": "Azure Speech", "enUzunSaniye": 30},
    },
    "gizlilik": {"kayitYeri": "Uygulamanın özel klasörü; başka uygulama okuyamaz, yedeğe girmez", "silinebilir": True, "onaysizGonderim": False, "sesVeMetinOnayiAyri": True},
    "veritabani": {"ad": one(r'"(\w+\.db)"', db), "surum": int(one(r"version = (\d+)", db)), "tablolar": tablolar(), "gunBirimi": "1970-01-01'den beri gün sayısı"},
    "gorunum": {"tarz": "Material 3; koyu petrol yeşili, kırık beyaz, yumuşak yeşil", "yaziTipleri": {"almanca": "Literata", "arayuz": "Schibsted Grotesk"}, "renkler": {"acik": renkler("light"), "koyu": renkler("dark")}},
    "teknik": {
        "dil": "Kotlin", "arayuz": "Jetpack Compose", "surumler": ver,
        "moduller": [
            {"ad": "core", "gorev": "Saf Kotlin kuralları: konuşma durumu, kontrol, tekrar takvimi, metin işleme", "bagimli": []},
            {"ad": "providers", "gorev": "Haricî servisler", "bagimli": ["core"]},
            {"ad": "feature", "gorev": "Ekranlar, veritabanı, ses; başka uygulamaya eklenebilir", "bagimli": ["core", "providers"]},
            {"ad": "app", "gorev": "İnce kabuk", "bagimli": ["feature"]},
        ],
        "disaridanAcma": {"etkinlik": "com.ethemguenes.sprechtheater.app.MainActivity", "ekBilgi": {"lesson": "Doğrudan açılacak dersin kimliği, ör. a2-paket"}},
        "satzheftDurumu": "Bağlama yolları KURULUM.md içinde; Satzheft'te değişiklik yapılmadı",
    },
    "testDurumu": {
        "tarih": "2027-01-01", "ayrinti": "TEST_SONUCLARI.md",
        "kumeler": [
            {"ad": ":core:test", "gecen": 74, "atlanan": 0}, {"ad": ":providers:test", "gecen": 11, "atlanan": 4, "not": "Canlı API testleri çalıştırılamadı; kalanlar sahte sunucuyla"},
            {"ad": ":app:testDebugUnitTest", "gecen": 43, "atlanan": 0}, {"ad": "androidTest", "gecen": 5, "atlanan": 0, "ortam": "Android 11 emülatörü"},
        ],
        "denenmeyen": ["Gerçek telefon", "Gerçek Almanca seslendirme sesi", "Aksanlı konuşmada tanıma isabeti", "Canlı yapay zekâ, haricî transkripsiyon ve telaffuz servisi", "ML Kit çevirisi", "Android 8–10 ve 12 üstü"],
    },
    "icerik": {
        "ozet": {"sahne": len(sahneler), "cumle": len(cumle), "diyalogSatiri": sum(len(d["dialogue"]) for d in sahneler), "dal": sum(len(d["branches"]) for d in sahneler), "donusturme": sum(len(s.get("transforms", [])) for s in cumle),
                 "beklenmedikSoru": sum(len(d["rolePlay"]["turns"]) for d in sahneler), "kalip": len(kaliplar), "kalipOrnegi": sum(len(k["examples"]) for k in kaliplar), "seviyeyeGoreSahne": seviye},
        "konular": konular, "meslekPaketleri": paketler, "sahneSemasi": 2, "kaynak": "Yapay zekâyla yazıldı, öğretmen incelemesinden geçmedi", "bicimBelgesi": "feature/src/main/assets/dersler/README.md", "sahneler": sahneler, "kaliplar": kaliplar,
    },
}

metin = json.dumps(belge, ensure_ascii=False, indent=2) + "\n"
hedef = R / "uygulama.json"
if "--denetle" in sys.argv:
    sys.exit(0 if hedef.exists() and read(hedef) == metin else "uygulama.json güncel değil: python3 araclar/uygulama-json.py çalıştır")
hedef.write_text(metin, encoding="utf-8")
print(hedef, len(metin.encode()) // 1024, "KB", json.dumps(belge["icerik"]["ozet"], ensure_ascii=False))
