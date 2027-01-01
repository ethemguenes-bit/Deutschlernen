package com.ethemguenes.sprechtheater.ui

import android.Manifest
import android.app.Activity
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.provider.Settings
import android.view.WindowManager
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.repeatOnLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.ethemguenes.sprechtheater.*
import com.ethemguenes.sprechtheater.audio.VoiceState
import com.ethemguenes.sprechtheater.core.*
import kotlinx.coroutines.delay

/** Ekran açıkken çalışma süresini sayar. Süre dolunca hiçbir şey kesilmez. */
@Composable
fun StudyClock(graph: Graph) {
    val owner = LocalLifecycleOwner.current
    LaunchedEffect(Unit) { owner.repeatOnLifecycle(Lifecycle.State.RESUMED) { while (true) { delay(10_000); graph.dao.addStudyTime(graph.today(), 10) } } }
}

@Composable
fun PracticeScreen(graph: Graph, mode: Mode, lessonId: String?, back: () -> Unit) {
    val vm = viewModel(key = "$mode/$lessonId") { PracticeViewModel(graph, mode, lessonId) }
    val ui by vm.ui.collectAsStateWithLifecycle()
    val activity = LocalContext.current as? Activity
    StudyClock(graph)
    LifecycleEventEffect(Lifecycle.Event.ON_STOP) { if (activity?.isChangingConfigurations != true) vm.background() }

    val m = ui.machine
    // Uzun düşünürken ekran kapanıp kaydı duraklatmasın.
    DisposableEffect(m.micOpen) {
        if (m.micOpen) activity?.window?.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        onDispose { activity?.window?.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON) }
    }
    var leaving by remember { mutableStateOf(false) }
    val close = { if (m.hasAudio) leaving = true else back() }
    BackHandler(onBack = close)

    when {
        ui.loading -> Page(mode.titleTr, back) {}
        ui.items.isEmpty() -> Page(mode.titleTr, back) { Gap(); Text(if (mode == Mode.REVIEW) "Bugün tekrar edilecek cümle yok." else "Bu metinde çalışılacak cümle yok.") }
        m.finished -> Summary(ui, back)
        else -> Stage(graph, vm, ui, close)
    }
    if (leaving) Confirm("Çıkılsın mı?", "Henüz kontrol edilmemiş kaydın silinir.", "Çık", { leaving = false; back() }, "Kal") { leaving = false }
    ui.consent?.let { c ->
        Confirm(
            if (c == Consent.AUDIO) "Sesin gönderilsin mi?" else "Metnin gönderilsin mi?",
            if (c == Consent.AUDIO) "Bu kontrol için ses kaydın, ayarlarda seçtiğin haricî transkripsiyon servisine gönderilir. Onayını Ayarlar → Gizlilik bölümünden geri alabilirsin."
            else "Söylediğin cümlelerin yazılı hâli, seçtiğin yapay zekâ servisine gönderilir. Onayını Ayarlar → Gizlilik bölümünden geri alabilirsin.",
            "Onaylıyorum", { vm.answerConsent(true) }, "Gönderme",
        ) { vm.answerConsent(false) }
    }
}

/** Konuşma ekranı: bir cümle, ses düğmeleri, mikrofon. Başka menü yok. */
@Composable
private fun Stage(graph: Graph, vm: PracticeViewModel, ui: PracticeUi, close: () -> Unit) {
    val ink = LocalInk.current
    val m = ui.machine; val item = ui.item ?: return
    Column(Modifier.fillMaxSize().background(ink.paper).safeDrawingPadding()) {
        Row(Modifier.fillMaxWidth().heightIn(min = 56.dp).padding(horizontal = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            BackButton(close, "Çalışmadan çık")
            Text(ui.mode.titleTr, Modifier.weight(1f).padding(start = 4.dp), style = MaterialTheme.typography.titleSmall, color = ink.soft)
            Text(if (ui.usesAi) "${m.index + 1}" else "${m.index + 1} / ${m.size}", Modifier.padding(end = 12.dp).testTag("sira"), style = MaterialTheme.typography.titleSmall)
        }
        Column(Modifier.weight(1f).fillMaxWidth().verticalScroll(rememberScrollState()).padding(horizontal = 16.dp)) {
            if (ui.mode == Mode.MEMORIZE || ui.mode == Mode.REVIEW && item.given.isBlank()) {
                StagePicker(ui.stage) { if (!m.micOpen) vm.setStage(it) }
                Gap(10)
            }
            NotebookSheet { Script(vm, ui, item) }
            if (m.phase == Phase.FEEDBACK) m.evaluation?.let { Gap(); Feedback(vm, ui, it) }
            m.error?.let { Gap(); Sheet(Modifier.semantics { liveRegion = LiveRegionMode.Polite }, color = ink.amberBg) { Text(it) } }
            VoiceNotice(graph)
            Gap(16)
        }
        Dock(vm, ui)
    }
}

@Composable
private fun Script(vm: PracticeViewModel, ui: PracticeUi, item: PracticeItem) {
    val ink = LocalInk.current; val m = ui.machine
    val shown = ui.revealed
    val title = MaterialTheme.typography.titleMedium
    when {
        ui.mode == Mode.ROLEPLAY -> {
            Text(ui.lesson?.rolePlay?.partnerRole.orEmpty(), style = MaterialTheme.typography.labelMedium, color = ink.soft)
            Written(item.given, style = deLarge)
            if (shown) Text(item.givenTr, color = ink.soft)
            if (m.index == 0) { Gap(8); Soft("${ui.lesson?.rolePlay?.introTr} Rolün: ${ui.lesson?.rolePlay?.userRole}.") }
            if (!m.micOpen) TextButton({ vm.reveal(!shown) }, contentPadding = PaddingValues(0.dp)) { Text(if (shown) "Türkçesini gizle" else "Türkçesini göster") }
        }
        ui.mode == Mode.FREETALK -> { Text(item.task, style = MaterialTheme.typography.titleLarge); Gap(8); Soft("Cümlelerin kısa olabilir. Durup düşünmek serbest.") }
        item.given.isNotBlank() -> {
            Written(item.given, style = deMedium); Text(item.givenTr, color = ink.soft); Gap(14)
            Text(item.task, style = title)
            if (shown && item.de.isNotBlank()) { Gap(8); Written(item.de, style = deMedium, color = ink.accent) }
            if (m.phase != Phase.FEEDBACK && item.de.isNotBlank()) RevealButton(vm, ui, "Takıldım, göster")
        }
        ui.mode == Mode.FREE -> {
            Text(item.tr.ifBlank { item.situation }, style = MaterialTheme.typography.titleLarge)
            if (item.tr.isNotBlank() && item.situation.isNotBlank()) { Gap(8); Soft(item.situation) }
            if (shown) { Gap(10); Written(item.de, style = deMedium, color = ink.accent) }
            if (m.phase != Phase.FEEDBACK) RevealButton(vm, ui, "Takıldım, Almancasını göster")
        }
        ui.mode == Mode.MEMORIZE || ui.mode == Mode.REVIEW -> {
            val stage = if (shown) Stage.FULL else ui.stage
            when (stage) {
                Stage.FULL -> Written(item.de, style = deLarge)
                Stage.GAPS -> {
                    val masked = remember(item.de, ui.maskRound) { Masker.mask(item.de, ui.maskRound) }
                    Written(gaps(masked), modifier = Modifier.semantics { contentDescription = masked.joinToString(" ") { if (it.hidden) "boşluk" else it.text } }, style = deLarge)
                }
                else -> Unit
            }
            if (stage != Stage.SCENE && item.tr.isNotBlank()) Text(item.tr, style = if (stage == Stage.MEANING) MaterialTheme.typography.titleLarge else MaterialTheme.typography.bodyLarge, color = if (stage == Stage.MEANING) ink.ink else ink.soft)
            if (stage == Stage.SCENE || item.tr.isBlank() && stage == Stage.MEANING) Text(item.situation, style = MaterialTheme.typography.titleLarge)
            @OptIn(ExperimentalLayoutApi::class)
            if (!m.micOpen && m.phase != Phase.FEEDBACK) FlowRow {
                if (ui.stage == Stage.GAPS && !shown) TextButton({ vm.otherGaps() }, contentPadding = PaddingValues(end = 16.dp)) { Text("Başka kelimeleri gizle") }
                if (ui.stage != Stage.FULL) RevealButton(vm, ui, "Göster")
            }
        }
        ui.mode == Mode.REHEARSE -> {
            Written(stressed(item.de, item.stress), style = deLarge)
            Text(item.tr, color = ink.soft); Gap(8)
            Soft(item.situation)
            if (item.stress.isNotEmpty()) Soft("Altı çizili kelimeyi daha güçlü söyle.")
            if (item.tip.isNotBlank()) { Gap(4); Text(item.tip) }
        }
        else -> { Written(item.de, style = deLarge); Text(item.tr, color = ink.soft) }
    }
}

@Composable
private fun RevealButton(vm: PracticeViewModel, ui: PracticeUi, show: String) =
    TextButton({ vm.reveal(!ui.revealed) }, contentPadding = PaddingValues(0.dp)) { Text(if (ui.revealed) "Gizle" else show) }

private fun gaps(words: List<MaskedWord>): AnnotatedString = buildAnnotatedString {
    words.forEachIndexed { i, w ->
        if (i > 0) append(" ")
        if (w.hidden) append("_".repeat(w.text.count(Char::isLetterOrDigit).coerceIn(3, 9)) + w.text.takeLastWhile { !it.isLetterOrDigit() }) else append(w.text)
    }
}

private fun stressed(text: String, stress: List<String>): AnnotatedString = buildAnnotatedString {
    append(text)
    for (s in stress) { val at = text.indexOf(s, ignoreCase = true); if (at >= 0) addStyle(SpanStyle(fontWeight = FontWeight.SemiBold, textDecoration = TextDecoration.Underline), at, at + s.length) }
}

@Composable
private fun Feedback(vm: PracticeViewModel, ui: PracticeUi, e: Evaluation) {
    val ink = LocalInk.current
    val good = ui.judged == Recall.GOOD || e.verdict == Verdict.CORRECT || e.verdict == Verdict.CORRECT_OTHER_WORDS
    val (title, bg) = when {
        good -> "Doğru" to ink.greenBg
        ui.judged != null -> "Tekrar edilecek" to ink.amberBg
        e.verdict == Verdict.NEEDS_WORK -> "Bir daha dene" to ink.redBg
        e.verdict == Verdict.UNSURE -> "Kararı sen ver" to ink.amberBg
        e.verdict == Verdict.NOTHING_HEARD -> "Ses algılanamadı" to ink.amberBg
        else -> "Nasıl gitti?" to ink.accentBg
    }
    Sheet(Modifier.testTag("geri-bildirim").semantics { liveRegion = LiveRegionMode.Polite }, color = bg) {
        Text(title, style = MaterialTheme.typography.titleLarge)
        if (e.noteTr.isNotBlank()) { Gap(4); Text(e.noteTr) }
        if (e.heard.isNotBlank()) {
            Gap(10); Soft("Duyulan")
            Text(buildAnnotatedString {
                if (e.heardMarked.isEmpty()) append(e.heard) else e.heardMarked.forEachIndexed { i, w ->
                    if (i > 0) append(" ")
                    if (w.wrong && !good) withStyle(SpanStyle(color = ink.red, textDecoration = TextDecoration.Underline)) { append(w.text) } else append(w.text)
                }
            }, style = deSmall)
        }
        if (!good) e.issues.forEach { Gap(8); Text(it.explanationTr, style = MaterialTheme.typography.bodyLarge, fontWeight = FontWeight.Medium) }
        if (!good && e.moreIssues > 0) { Gap(6); Soft("Şimdilik bu ikisi yeter.") }
        if (e.reference.isNotBlank() && e.verdict != Verdict.CORRECT) { Gap(10); Soft(if (ui.mode == Mode.ROLEPLAY) "Şöyle diyebilirdin" else "Örnek"); Text(e.reference, style = deSmall) }
        val decide = ui.judged == null && ui.mode != Mode.ROLEPLAY && e.verdict in setOf(Verdict.UNSURE, Verdict.SELF_CHECK)
        if (decide) {
            Gap()
            @OptIn(ExperimentalLayoutApi::class)
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                SideButton("Doğruydu") { vm.judge(Recall.GOOD) }; SideButton("Zorlandım") { vm.judge(Recall.HARD) }; SideButton("Hatalıydı") { vm.judge(Recall.WRONG) }
            }
        }
        if (e.verdict == Verdict.NEEDS_WORK && ui.judged == null && ui.mode != Mode.ROLEPLAY)
            TextButton({ vm.wasCorrect() }, contentPadding = PaddingValues(0.dp)) { Text("Ses tanıma yanıldı, doğru söyledim") }
        if (ui.canAssessPronunciation && e.verdict != Verdict.NOTHING_HEARD) {
            val p = ui.pronunciation
            if (p != null) { Gap(8); Text(p) } else TextButton({ vm.assessPronunciation() }, contentPadding = PaddingValues(0.dp)) { Text("Telaffuzumu değerlendir (Azure, ücretli)") }
        }
    }
}

@Composable
private fun Dock(vm: PracticeViewModel, ui: PracticeUi) {
    val ink = LocalInk.current; val m = ui.machine; val item = ui.item ?: return
    val context = LocalContext.current; val activity = context as? Activity
    val voice by vm.voice.collectAsStateWithLifecycle()
    var denied by rememberSaveable { mutableStateOf(false) }
    val ask = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { ok -> denied = !ok; if (ok) vm.act(UserAction.Record) }
    val record = {
        if (ContextCompat.checkSelfPermission(context, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) { denied = false; vm.act(UserAction.Record) }
        else ask.launch(Manifest.permission.RECORD_AUDIO)
    }
    Column(Modifier.fillMaxWidth().background(ink.sheet).padding(16.dp), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(10.dp)) {
        val canHear = voice == VoiceState.READY && m.phase != Phase.EVALUATING && !m.micOpen && (item.given.isNotBlank() || item.de.isNotBlank()) &&
            // Serbest anlatımda Almanca, kullanıcı istemeden duyulmaz.
            (ui.mode != Mode.FREE || ui.revealed || m.phase == Phase.FEEDBACK)
        if (m.sounding) SideButton("Sustur") { vm.act(UserAction.StopListening) }
        else if (canHear) SpeedButtons(false, { vm.act(UserAction.Listen(it)) }) {}

        when (m.phase) {
            Phase.READY -> {
                if (denied) {
                    Text("Konuşmanı kaydetmek için mikrofon izni gerekli. Kayıt telefonunda kalır.")
                    if (activity != null && !activity.shouldShowRequestPermissionRationale(Manifest.permission.RECORD_AUDIO))
                        SideButton("Uygulama ayarlarını aç") { context.startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", context.packageName, null))) }
                }
                BigButton("Konuşmaya başla", onClick = record)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    if (m.index > 0 && !ui.usesAi) TextButton({ vm.act(UserAction.Previous) }) { Text("Önceki") }
                    if (!ui.usesAi) TextButton({ vm.act(UserAction.Next) }) { Text(if (m.isLast) "Bitir" else "Bu cümleyi atla") }
                    else if (m.index > 0) TextButton({ vm.finishSession() }) { Text("Konuşmayı bitir") }
                }
            }
            Phase.RECORDING -> {
                LevelBar(vm)
                Text("Kayıt ${time(ui.recordedMillis)}", Modifier.testTag("kayit"), style = MaterialTheme.typography.titleMedium, color = ink.red)
                Soft(if (ui.quietSeconds >= 3) "Acele yok, düşün. Kayıt sürüyor." else "Sen bitirene kadar dinliyorum.")
                BigButton("Bitirdim, kontrol et") { vm.act(UserAction.Finish) }
                SideButton("Duraklat") { vm.act(UserAction.Pause) }
            }
            Phase.PAUSED -> {
                Text("Duraklatıldı · ${time(ui.recordedMillis)}", style = MaterialTheme.typography.titleMedium)
                BigButton("Bitirdim, kontrol et") { vm.act(UserAction.Finish) }
                @OptIn(ExperimentalLayoutApi::class)
                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.CenterHorizontally), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    SideButton("Devam et", onClick = record); if (!m.sounding) SideButton("Kendimi dinle") { vm.act(UserAction.ListenToMyself) }; SideButton("Baştan") { vm.act(UserAction.Retry) }
                }
            }
            Phase.EVALUATING -> {
                CircularProgressIndicator(Modifier.size(32.dp)); Text("Kontrol ediliyor…")
                SideButton("İptal") { vm.act(UserAction.Retry) }
            }
            Phase.FEEDBACK -> {
                if (!m.sounding) TextButton({ vm.act(UserAction.ListenToMyself) }) { Text("Kendimi dinle") }
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    SideButton("Tekrar söyle", Modifier.weight(1f).heightIn(min = 56.dp)) { vm.act(UserAction.Retry) }
                    Button({ vm.act(UserAction.Next) }, Modifier.weight(1f).heightIn(min = 56.dp), shape = RoundedCornerShape(12.dp), contentPadding = PaddingValues(horizontal = 8.dp)) {
                        Text(if (m.isLast) "Bitir" else if (ui.mode == Mode.ROLEPLAY) "Devam et" else "Sonraki cümle", textAlign = TextAlign.Center, fontWeight = FontWeight.Bold)
                    }
                }
                if (ui.usesAi && !m.isLast) TextButton({ vm.finishSession() }) { Text("Konuşmayı bitir") }
            }
        }
    }
}

@Composable
private fun LevelBar(vm: PracticeViewModel) {
    val level by vm.level.collectAsStateWithLifecycle()
    val ink = LocalInk.current
    Box(Modifier.fillMaxWidth().height(8.dp).clip(RoundedCornerShape(4.dp)).background(ink.line)) { Box(Modifier.fillMaxHeight().fillMaxWidth(level.coerceIn(0.02f, 1f)).background(ink.red)) }
}

private fun time(ms: Long) = "%d:%02d".format(ms / 60_000, ms / 1000 % 60)

@Composable
private fun Summary(ui: PracticeUi, back: () -> Unit) = Page(ui.mode.titleTr, back) {
    Gap()
    NotebookSheet {
        Written("Perde.", style = deLarge)
        ui.mode.day?.let { Text("${it.number}. gün tamam: ${it.titleTr}", style = MaterialTheme.typography.titleMedium) }
        Gap(8)
        Text("Doğru söylenen: ${ui.good}")
        Text("Yeniden çalışılacak: ${ui.toRepeat}")
        if (ui.toRepeat > 0 && ui.mode != Mode.ROLEPLAY && ui.mode != Mode.FREETALK) { Gap(8); Soft("Hata defterine yazıldı. Yarın tekrar karşına çıkacak.") }
        if (ui.mode == Mode.FREE) { Gap(8); Soft("Bu haftanın bütün cümleleri artık aralıklı tekrarda.") }
    }
    Gap(20)
    BigButton("Tamam", onClick = back)
}
