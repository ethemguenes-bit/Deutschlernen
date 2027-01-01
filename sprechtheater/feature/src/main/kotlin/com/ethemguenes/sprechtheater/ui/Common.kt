package com.ethemguenes.sprechtheater.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.foundation.border
import androidx.compose.foundation.selection.selectable
import androidx.compose.runtime.*
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.style.TextAlign
import com.ethemguenes.sprechtheater.core.Stage
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp

@Composable
fun Page(title: String, onBack: (() -> Unit)?, actions: @Composable RowScope.() -> Unit = {}, content: @Composable ColumnScope.() -> Unit) {
    Column(Modifier.fillMaxSize().background(LocalInk.current.paper).safeDrawingPadding()) {
        Row(Modifier.fillMaxWidth().heightIn(min = 56.dp).padding(horizontal = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            if (onBack != null) BackButton(onBack) else Spacer(Modifier.width(12.dp))
            Text(title, Modifier.weight(1f).padding(start = 4.dp).semantics { heading() }, style = MaterialTheme.typography.titleLarge)
            actions()
        }
        Column(Modifier.weight(1f).fillMaxWidth().verticalScroll(rememberScrollState()).padding(start = 16.dp, end = 16.dp, bottom = 32.dp), content = content)
    }
}

@Composable
fun BackButton(onBack: () -> Unit, label: String = "Geri") = IconButton(onBack, Modifier.semantics { contentDescription = label }) {
    val c = LocalInk.current.ink
    Canvas(Modifier.size(20.dp)) {
        val p = Path().apply { moveTo(size.width * .65f, size.height * .15f); lineTo(size.width * .3f, size.height * .5f); lineTo(size.width * .65f, size.height * .85f) }
        drawPath(p, c, style = Stroke(2.2.dp.toPx(), cap = StrokeCap.Round))
    }
}

/** Defter sayfası: solda kırmızı kenar çizgisi. Satır çizgilerini [Written] her yazı satırının tam altına çizer. */
@Composable
fun NotebookSheet(modifier: Modifier = Modifier, content: @Composable ColumnScope.() -> Unit) {
    val ink = LocalInk.current
    Column(
        modifier.fillMaxWidth().clip(RoundedCornerShape(6.dp)).background(ink.sheet).drawBehind {
            drawLine(ink.margin, Offset(28.dp.toPx(), 0f), Offset(28.dp.toPx(), size.height), 1.2.dp.toPx())
        }.padding(start = 42.dp, end = 18.dp, top = 20.dp, bottom = 22.dp),
        content = content,
    )
}

/** Deftere yazılmış Almanca: çizgi, yazı boyu ne olursa olsun satırın altına oturur ve sayfanın iki kenarına uzanır. */
@Composable
fun Written(text: AnnotatedString, style: TextStyle, modifier: Modifier = Modifier, color: Color = Color.Unspecified) {
    val rule = LocalInk.current.rule
    var layout by remember { mutableStateOf<TextLayoutResult?>(null) }
    Text(text, modifier.fillMaxWidth().drawBehind {
        val l = layout ?: return@drawBehind
        repeat(l.lineCount) { i -> val y = l.getLineBaseline(i) + 7.dp.toPx(); drawLine(rule, Offset(-42.dp.toPx(), y), Offset(size.width + 18.dp.toPx(), y), 1.dp.toPx()) }
    }, color, style = style, onTextLayout = { layout = it })
}
@Composable
fun Written(text: String, style: TextStyle, modifier: Modifier = Modifier, color: Color = Color.Unspecified) = Written(AnnotatedString(text), style, modifier, color)

/** Dört ezber aşaması tek satırda; büyük yazıda ikişer ikişer. Ekran okuyucu seçili olanı söyler. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun StagePicker(selected: Stage, onSelect: (Stage) -> Unit) {
  val ink = LocalInk.current
  val perRow = if (LocalDensity.current.fontScale > 1.15f) 2 else 4
  FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp), maxItemsInEachRow = perRow) {
    Stage.entries.forEach { s ->
        val on = s == selected
        Column(
            Modifier.weight(1f).clip(RoundedCornerShape(10.dp)).background(if (on) ink.accentBg else ink.sheet)
                .border(1.dp, if (on) ink.accent else ink.line, RoundedCornerShape(10.dp))
                .selectable(on, role = Role.Tab) { onSelect(s) }.heightIn(min = 56.dp).padding(vertical = 8.dp, horizontal = 2.dp),
            Arrangement.Center, Alignment.CenterHorizontally,
        ) {
            Text("${s.number}", style = MaterialTheme.typography.labelMedium, color = if (on) ink.accent else ink.soft)
            Text(s.titleTr, style = MaterialTheme.typography.labelMedium, textAlign = TextAlign.Center)
        }
    }
  }
}

@Composable
fun Sheet(modifier: Modifier = Modifier, onClick: (() -> Unit)? = null, color: Color = LocalInk.current.sheet, content: @Composable ColumnScope.() -> Unit) {
    val shape = RoundedCornerShape(12.dp)
    Surface(modifier.fillMaxWidth(), shape, color, border = BorderStroke(1.dp, LocalInk.current.line)) {
        Column((if (onClick != null) Modifier.clickable(role = Role.Button, onClick = onClick) else Modifier).padding(16.dp), content = content)
    }
}

@Composable
fun Gap(h: Int = 12) = Spacer(Modifier.height(h.dp))

/** Haftanın yedi günü, yedi parça. Sayısı yanındaki yazıda da var; ekran okuyucu onu okur. */
@Composable
fun SevenDays(done: Int) = Row(Modifier.fillMaxWidth().semantics { contentDescription = "7 günün $done tanesi tamam" }, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
    repeat(7) { Box(Modifier.weight(1f).height(6.dp).clip(RoundedCornerShape(3.dp)).background(if (it < done) LocalInk.current.green else LocalInk.current.soft.copy(alpha = .3f))) }
}

@Composable
fun SectionTitle(text: String) = Text(text, Modifier.padding(top = 24.dp, bottom = 8.dp).semantics { heading() }, style = MaterialTheme.typography.titleMedium)

@Composable
fun Soft(text: String, modifier: Modifier = Modifier) = Text(text, modifier, color = LocalInk.current.soft, style = MaterialTheme.typography.bodyMedium)

@Composable
fun BigButton(text: String, modifier: Modifier = Modifier, enabled: Boolean = true, onClick: () -> Unit) =
    Button(onClick, modifier.fillMaxWidth().heightIn(min = 56.dp), enabled, RoundedCornerShape(12.dp)) { Text(text, style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold) }

@Composable
fun SideButton(text: String, modifier: Modifier = Modifier, enabled: Boolean = true, onClick: () -> Unit) =
    OutlinedButton(onClick, modifier.heightIn(min = 48.dp), enabled, RoundedCornerShape(12.dp), contentPadding = PaddingValues(horizontal = 14.dp, vertical = 8.dp)) { Text(text, style = MaterialTheme.typography.labelLarge) }

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun <T> Choices(options: List<T>, selected: T, label: (T) -> String, onSelect: (T) -> Unit) =
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
        options.forEach { o -> FilterChip(o == selected, { onSelect(o) }, { Text(label(o)) }, Modifier.heightIn(min = 48.dp)) }
    }

@Composable
fun Confirm(title: String, text: String, yes: String, onYes: () -> Unit, no: String = "Vazgeç", onNo: () -> Unit) = AlertDialog(
    onDismissRequest = onNo, title = { Text(title) }, text = { Text(text) },
    confirmButton = { TextButton(onYes) { Text(yes) } }, dismissButton = { TextButton(onNo) { Text(no) } },
)
