package com.ethemguenes.sprechtheater.core

/**
 * Kalıbın boşluklarını dil kurallarıyla doldurur: artikel ve hâl, kişiye göre çekim, ayrılan fiil,
 * yan cümlede ve "zu"lu yapıda fiilin yeri. Serbest metin üretmez; yalnız listedeki parçaları birleştirir.
 *
 * Şablon işaretleri: {nom} {akk} {dat} (sonuna :p kişi, :o yer, :u bilinmeyen yer "eine Apotheke", :g cihaz) · {subj:können} "ich kann" · {frage:können} "kann ich" ·
 * {inf} "das Formular ausfüllen" · {nichtinf} "das Formular nicht ausfüllen" · {zu} "das Formular auszufüllen" · {part} "das Formular ausgefüllt" ·
 * {satz} "ich fülle das Formular aus" · {vsatz} "fülle ich das Formular aus" · {neben} "ich das Formular ausfülle" ·
 * {perfekt} "ich habe das Formular ausgefüllt" · {nebenperfekt} "ich das Formular ausgefüllt habe" · {zeit} · {adj}
 */
enum class Gender { M, F, N, PL }
enum class Case { NOM, AKK, DAT }

data class Noun(val sg: String, val gender: Gender, val tr: String, val kind: Char, val oblique: String = sg)

enum class Article(val titleTr: String) { DEF("der/die/das"), INDEF("ein/eine"), NEG("kein/keine"), MY("mein/meine"), YOUR("Ihr/Ihre");
    fun form(g: Gender, c: Case): String {
        val end = when (c) { // ein-kelimelerinin ekleri
            Case.NOM -> when (g) { Gender.M, Gender.N -> ""; else -> "e" }
            Case.AKK -> when (g) { Gender.M -> "en"; Gender.N -> ""; else -> "e" }
            Case.DAT -> when (g) { Gender.M, Gender.N -> "em"; Gender.F -> "er"; Gender.PL -> "en" }
        }
        return when (this) {
            DEF -> when (c) {
                Case.NOM -> when (g) { Gender.M -> "der"; Gender.N -> "das"; else -> "die" }
                Case.AKK -> when (g) { Gender.M -> "den"; Gender.N -> "das"; else -> "die" }
                Case.DAT -> when (g) { Gender.M, Gender.N -> "dem"; Gender.F -> "der"; Gender.PL -> "den" }
            }
            INDEF -> if (g == Gender.PL) "" else "ein$end"
            NEG -> "kein$end"; MY -> "mein$end"; YOUR -> "Ihr$end"
        }
    }
}

enum class Person(val de: String, val tr: String, val slot: Int, val reflexive: String) {
    ICH("ich", "ben", 0, "mich"), DU("du", "sen", 1, "dich"), ER("er", "o (eril)", 2, "sich"), SIE("sie", "o (dişil)", 2, "sich"),
    WIR("wir", "biz", 3, "uns"), IHR("ihr", "siz (samimi)", 4, "euch"), SIE_F("Sie", "siz (resmî)", 5, "sich"),
}

/** Fiil öbeği. [pre]: nesne ve belirteçler; "~" dönüşlü zamirin yeri. [forms]: ich, du, er, ihr (wir/Sie = mastar). */
data class VerbPhrase(val pre: String, val prefix: String, val base: String, val forms: List<String>, val participle: String, val sein: Boolean, val tr: String) {
    fun finite(p: Person) = when (p.slot) { 0 -> forms[0]; 1 -> forms[1]; 2 -> forms[2]; 4 -> forms[3]; else -> base }
    fun pre(p: Person) = pre.replace("~", p.reflexive)
    val infinitive get() = prefix + base
}

object Lexicon {
    /** artikel isim | Türkçesi | tür (d nesne, g cihaz, p kişi, o yer) | çekimli biçim */
    val nouns: List<Noun> = """
        der Termin|randevu|d;der Schlüssel|anahtar|d;der Ausweis|kimlik|d;der Vertrag|sözleşme|d;der Brief|mektup|d;der Karton|karton|d;der Kassenbon|kasa fişi|d;der Parkplatz|park yeri|d
        der Drucker|yazıcı|g;der Antrag|başvuru|d;der Kaffee|kahve|d;der Koffer|bavul|d
        die Rechnung|fatura|d;die Adresse|adres|d;die Unterschrift|imza|d;die Nummer|numara|d;die Fahrkarte|bilet|d;die Tasche|çanta|d;die Wohnung|daire|d;die Lieferung|teslimat|d
        die Heizung|kalorifer|g;die Bestätigung|teyit|d;die Quittung|makbuz|d;die Kopie|kopya|d
        das Paket|paket|d;das Formular|form|d;das Handy|cep telefonu|g;das Auto|araba|g;das Rezept|reçete|d;das Ticket|bilet|d;das Fahrrad|bisiklet|g;das Zimmer|oda|d;das Gerät|cihaz|g;das Werkzeug|alet|d;das Medikament|ilaç|d
        pl Unterlagen|belgeler|d;pl Handschuhe|eldivenler|d;pl Tabletten|tabletler|d
        der Chef|şef|p;der Kollege|iş arkadaşı (erkek)|p|Kollegen;der Nachbar|komşu (erkek)|p|Nachbarn;der Kunde|müşteri (erkek)|p|Kunden;der Arzt|doktor (erkek)|p;der Vermieter|ev sahibi|p;der Fahrer|sürücü|p
        die Chefin|şef (kadın)|p;die Kollegin|iş arkadaşı (kadın)|p;die Nachbarin|komşu (kadın)|p;die Kundin|müşteri (kadın)|p;die Ärztin|doktor (kadın)|p;die Lehrerin|öğretmen (kadın)|p;pl Eltern|anne baba|p
        der Bahnhof|istasyon|o;der Supermarkt|süpermarket|o;der Eingang|giriş|o;der Aufzug|asansör|o;die Apotheke|eczane|o;die Haltestelle|durak|o;die Post|postane|o;die Praxis|muayenehane|o;die Toilette|tuvalet|o
        das Rathaus|belediye|o;das Büro|büro|o;das Lager|depo|o;das Krankenhaus|hastane|o
    """.trimIndent().split("\n", ";").map { it.trim() }.filter { it.isNotEmpty() }.map { row ->
        val p = row.split("|"); val (art, sg) = p[0].split(" ", limit = 2)
        Noun(sg, when (art) { "der" -> Gender.M; "die" -> Gender.F; "das" -> Gender.N; else -> Gender.PL }, p[1], p[2][0], p.getOrElse(3) { sg })
    }

    /** öncesi | ön ek | mastar | ich,du,er,ihr | ortaç | s: sein | Türkçesi */
    val phrases: List<VerbPhrase> = """
        das Formular|aus|füllen|fülle,füllst,füllt,füllt|ausgefüllt||formu doldurmak
        den Termin|ab|sagen|sage,sagst,sagt,sagt|abgesagt||randevuyu iptal etmek
        das Paket|ab|holen|hole,holst,holt,holt|abgeholt||paketi teslim almak
        das Auto||reparieren|repariere,reparierst,repariert,repariert|repariert||arabayı tamir etmek
        die Rechnung||bezahlen|bezahle,bezahlst,bezahlt,bezahlt|bezahlt||faturayı ödemek
        den Chef|an|rufen|rufe,rufst,ruft,ruft|angerufen||şefi aramak
        früher||kommen|komme,kommst,kommt,kommt|gekommen|s|daha erken gelmek
        heute länger||arbeiten|arbeite,arbeitest,arbeitet,arbeitet|gearbeitet||bugün daha uzun çalışmak
        zum Arzt||gehen|gehe,gehst,geht,geht|gegangen|s|doktora gitmek
        mit dem Bus||fahren|fahre,fährst,fährt,fahrt|gefahren|s|otobüsle gitmek
        die Tür|zu|machen|mache,machst,macht,macht|zugemacht||kapıyı kapatmak
        das Fenster|auf|machen|mache,machst,macht,macht|aufgemacht||pencereyi açmak
        die Kinder|ab|holen|hole,holst,holt,holt|abgeholt||çocukları almak
        einen Brief||schreiben|schreibe,schreibst,schreibt,schreibt|geschrieben||mektup yazmak
        Deutsch||lernen|lerne,lernst,lernt,lernt|gelernt||Almanca öğrenmek
        pünktlich|an|kommen|komme,kommst,kommt,kommt|angekommen|s|zamanında varmak
        die Wohnung|auf|räumen|räume,räumst,räumt,räumt|aufgeräumt||evi toplamak
        mit dem Nachbarn||sprechen|spreche,sprichst,spricht,sprecht|gesprochen||komşuyla konuşmak
        der Kollegin||helfen|helfe,hilfst,hilft,helft|geholfen||iş arkadaşına yardım etmek
        den Vertrag||unterschreiben|unterschreibe,unterschreibst,unterschreibt,unterschreibt|unterschrieben||sözleşmeyi imzalamak
        eine Pause||machen|mache,machst,macht,macht|gemacht||mola vermek
        die Unterlagen|mit|bringen|bringe,bringst,bringt,bringt|mitgebracht||belgeleri getirmek
        im Supermarkt|ein|kaufen|kaufe,kaufst,kauft,kauft|eingekauft||markette alışveriş yapmak
        ~|an|melden|melde,meldest,meldet,meldet|angemeldet||kaydolmak
        ~ kurz|aus|ruhen|ruhe,ruhst,ruht,ruht|ausgeruht||biraz dinlenmek
        nach Hause||gehen|gehe,gehst,geht,geht|gegangen|s|eve gitmek
        die Adresse||finden|finde,findest,findet,findet|gefunden||adresi bulmak
        den Schlüssel||suchen|suche,suchst,sucht,sucht|gesucht||anahtarı aramak
        am Wochenende||schlafen|schlafe,schläfst,schläft,schlaft|geschlafen||hafta sonu uyumak
        noch etwas||essen|esse,isst,isst,esst|gegessen||biraz daha yemek
    """.trimIndent().lines().filter { it.isNotBlank() }.map { row ->
        val p = row.trim().split("|"); VerbPhrase(p[0], p[1], p[2], p[3].split(","), p[4], p[5] == "s", p[6])
    }

    /** ich, du, er, wir, ihr, Sie */
    private val verbs: Map<String, List<String>> = """
        haben habe hast hat haben habt haben
        sein bin bist ist sind seid sind
        können kann kannst kann können könnt können
        müssen muss musst muss müssen müsst müssen
        möchten möchte möchtest möchte möchten möchtet möchten
        dürfen darf darfst darf dürfen dürft dürfen
        wollen will willst will wollen wollt wollen
        sollen soll sollst soll sollen sollt sollen
        brauchen brauche brauchst braucht brauchen braucht brauchen
        suchen suche suchst sucht suchen sucht suchen
        finden finde findest findet finden findet finden
        warten warte wartest wartet warten wartet warten
        konnten konnte konntest konnte konnten konntet konnten
        mussten musste musstest musste mussten musstet mussten
        wollten wollte wolltest wollte wollten wolltet wollten
        könnten könnte könntest könnte könnten könntet könnten
        würden würde würdest würde würden würdet würden
        hätten hätte hättest hätte hätten hättet hätten
        werden werde wirst wird werden werdet werden
        sprechen spreche sprichst spricht sprechen sprecht sprechen
        nehmen nehme nimmst nimmt nehmen nehmt nehmen
        kommen komme kommst kommt kommen kommt kommen
        bekommen bekomme bekommst bekommt bekommen bekommt bekommen
        helfen helfe hilfst hilft helfen helft helfen
        kennen kenne kennst kennt kennen kennt kennen
        glauben glaube glaubst glaubt glauben glaubt glauben
        hoffen hoffe hoffst hofft hoffen hofft hoffen
        vergessen vergesse vergisst vergisst vergessen vergesst vergessen
        versuchen versuche versuchst versucht versuchen versucht versuchen
    """.trimIndent().lines().associate { l -> l.trim().split(" ").let { it[0] to it.drop(1) } }
    fun verb(name: String, p: Person): String = (verbs[name] ?: error("Fiil yok: $name"))[p.slot]
    fun hasVerb(name: String) = name in verbs

    val times = listOf("heute" to "bugün", "morgen" to "yarın", "morgen früh" to "yarın sabah", "am Montag" to "pazartesi günü", "nächste Woche" to "gelecek hafta", "um acht Uhr" to "saat sekizde", "am Wochenende" to "hafta sonu", "in zehn Minuten" to "on dakika sonra")
    val adjectives = listOf("gut" to "iyi", "wichtig" to "önemli", "schwierig" to "zor", "teuer" to "pahalı", "praktisch" to "kullanışlı", "richtig" to "doğru", "möglich" to "mümkün", "zu spät" to "çok geç")
}

data class Option(val de: String, val tr: String)
/** Kullanıcının seçebileceği bir parça; [id] şablondaki yeri gösterir. */
data class Slot(val id: String, val titleTr: String, val options: List<Option>)

class SentenceBuilder(private val template: String) {
    private val token = Regex("\\{([a-z]+)(?::([\\p{L}]+))?\\}")
    private val tokens = token.findAll(template).map { it.groupValues[1] to it.groupValues[2] }.toList()

    // Özne yerindeki kalıplar tekil fiille kurulur; çoğul isimler orada sunulmaz.
    private fun nouns(t: String, arg: String) = Lexicon.nouns.filter { n ->
        (t != "nom" || n.gender != Gender.PL) && when (arg) { "" -> n.kind == 'd' || n.kind == 'g'; "u" -> n.kind == 'o'; else -> n.kind == arg[0] }
    }
    // "mit keinem Paket", "kein Paket nicht finden", "Geben Sie mir bitte kein Paket": dil bilgisi doğru olsa da kimse böyle konuşmaz.
    private val noNegation = Regex("\\b(nicht|bitte|könnten|hätte|bräuchte|geben)\\b|\\b(mit|um|über|an|auf|für|bei) \\{", RegexOption.IGNORE_CASE).containsMatchIn(template)
    private fun articles(arg: String) = when (arg) {
        "o" -> listOf(Article.DEF)
        "u" -> listOf(Article.INDEF, Article.NEG)
        else -> if (noNegation) Article.entries - Article.NEG else Article.entries
    }
    /** Kişi sorulmayan kalıpta dönüşlü zamir ana cümlenin öznesine uyar: "Ich habe vergessen, mich anzumelden". */
    private val subject = when {
        Regex("Ich schlage vor|\\bwir\\b").containsMatchIn(template) -> Person.WIR
        Regex("\\bSie\\b").containsMatchIn(template) -> Person.SIE_F
        Regex("\\bdu\\b", RegexOption.IGNORE_CASE).containsMatchIn(template) -> Person.DU
        Regex("\\bich\\b", RegexOption.IGNORE_CASE).containsMatchIn(template) -> Person.ICH
        else -> Person.SIE_F
    }
    private val verbTokens = setOf("satz", "vsatz", "neben", "perfekt", "nebenperfekt", "inf", "nichtinf", "zu", "part")
    private val phrases = Lexicon.phrases.filter { ("uns {" !in template || "~" !in it.pre) && ("{nichtinf}" !in template || !Regex("^(eine|einen|noch|Deutsch)\\b").containsMatchIn(it.pre)) }

    /** Seçilecek parçalar; aynı özne ya da fiil öbeği cümlede bir kez sorulur. */
    val slots: List<Slot> = buildList {
        val person = Slot("kişi", "Kişi", Person.entries.map { Option(it.de, it.tr) })
        tokens.forEachIndexed { i, (t, arg) ->
            when (t) {
                "nom", "akk", "dat" -> {
                    if (articles(arg).size > 1) add(Slot("art$i", "Artikel", articles(arg).map { Option(it.titleTr, "") }))
                    add(Slot("isim$i", when (arg) { "p" -> "Kim"; "o", "u" -> "Yer"; else -> "Nesne" }, nouns(t, arg).map { Option(Article.DEF.form(it.gender, Case.NOM) + " " + it.sg, it.tr) }))
                }
                "subj", "frage" -> if (none { it.id == "kişi" }) add(person)
                "satz", "vsatz", "neben", "perfekt", "nebenperfekt" -> { if (none { it.id == "kişi" }) add(person); add(Slot("eylem$i", "Ne yapıyor", phrases.map { Option(it.pre.replace("~", "sich") + " " + it.infinitive, it.tr) })) }
                "inf", "nichtinf", "zu", "part" -> add(Slot("eylem$i", "Eylem", phrases.map { Option(it.pre.replace("~", "sich") + " " + it.infinitive, it.tr) }))
                "zeit" -> add(Slot("zaman$i", "Zaman", Lexicon.times.map { Option(it.first, it.second) }))
                "adj" -> add(Slot("sıfat$i", "Nasıl", Lexicon.adjectives.map { Option(it.first, it.second) }))
                else -> error("Bilinmeyen şablon işareti: $t")
            }
        }
    }

    fun build(choice: Map<String, Int> = emptyMap()): String {
        fun pick(id: String, n: Int) = (choice[id] ?: 0).coerceIn(0, n - 1)
        val person = Person.entries[pick("kişi", Person.entries.size)]
        var i = -1
        val text = token.replace(template) { m ->
            i++; val (t, arg) = tokens[i]
            val vp = phrases[if (t in verbTokens) pick("eylem$i", phrases.size) else 0]
            fun join(vararg w: String) = w.filter { it.isNotBlank() }.joinToString(" ")
            val aux = Lexicon.verb(if (vp.sein) "sein" else "haben", person)
            val who = if (slots.any { it.id == "kişi" }) person else subject
            when (t) {
                "nom", "akk", "dat" -> {
                    val case = Case.valueOf(t.uppercase()); val list = nouns(t, arg); val n = list[pick("isim$i", list.size)]
                    val art = articles(arg).let { it[pick("art$i", it.size)] }
                    val noun = if (case == Case.NOM) n.sg else n.oblique
                    // Çoğulda Dativ -n alır: den Handschuhen
                    join(art.form(n.gender, case), if (n.gender == Gender.PL && case == Case.DAT && noun.last() !in "ns") noun + "n" else noun)
                }
                "subj" -> join(person.de, Lexicon.verb(arg, person))
                "frage" -> join(Lexicon.verb(arg, person), person.de)
                "inf" -> join(vp.pre(who), vp.infinitive)
                // "nicht" belirli nesneden sonra, edatlı öbekten önce gelir.
                "nichtinf" -> if (Regex("^(der|die|das|den|dem)\\b").containsMatchIn(vp.pre)) join(vp.pre(who), "nicht", vp.infinitive)
                    else if (vp.pre.startsWith("~")) join(who.reflexive, "nicht", vp.pre.drop(1).trim(), vp.infinitive) else join("nicht", vp.pre, vp.infinitive)
                "zu" -> join(vp.pre(who), if (vp.prefix.isEmpty()) "zu ${vp.base}" else "${vp.prefix}zu${vp.base}")
                "part" -> join(vp.pre(who), vp.participle)
                "satz" -> join(person.de, vp.finite(person), vp.pre(person), vp.prefix)
                // Dönüşlü zamir fiil-özne ikilisinden hemen sonra gelir: "melde ich mich an"
                "vsatz" -> join(vp.finite(person), person.de, vp.pre(person), vp.prefix)
                "neben" -> join(person.de, vp.pre(person), vp.prefix + vp.finite(person))
                "perfekt" -> join(person.de, aux, vp.pre(person), vp.participle)
                "nebenperfekt" -> join(person.de, vp.pre(person), vp.participle, aux)
                "zeit" -> Lexicon.times[pick("zaman$i", Lexicon.times.size)].first
                else -> Lexicon.adjectives[pick("sıfat$i", Lexicon.adjectives.size)].first
            }
        }
        return text.replace(Regex(" +"), " ").trim().replaceFirstChar { it.uppercase() }
    }
}

enum class Function(val id: String, val titleTr: String) {
    RICA("rica", "Rica etme"), SORU("soru", "Soru sorma"), ACIKLAMA("aciklama", "Açıklama yapma"), SORUN("sorun", "Sorun bildirme"), OZUR("ozur", "Özür dileme"),
    GORUS("gorus", "Görüş belirtme"), GECMIS("gecmis", "Geçmişi anlatma"), PLAN("plan", "Plan yapma"), SURDURME("surdurme", "Konuşmayı sürdürme");
    companion object { fun of(id: String) = entries.firstOrNull { it.id == id } }
}

@kotlinx.serialization.Serializable
data class SpeechPattern(val id: String, val function: String, val level: Level, val de: String, val tr: String, val regex: String = "", val template: String = "", val examples: List<Word> = emptyList())
