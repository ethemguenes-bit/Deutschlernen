package com.ethemguenes.sprechtheater.ui

import android.graphics.BitmapFactory
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListScope
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.BiasAlignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.core.Category
import com.ethemguenes.sprechtheater.core.LessonInfo
import com.ethemguenes.sprechtheater.core.Stage
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

@Composable
fun Page(title: String, onBack: (() -> Unit)?, actions: @Composable RowScope.() -> Unit = {}, content: @Composable ColumnScope.() -> Unit) {
    Column(Modifier.fillMaxSize().background(LocalInk.current.paper).safeDrawingPadding()) {
        PageTitle(title, onBack, actions)
        Column(Modifier.weight(1f).fillMaxWidth().verticalScroll(rememberScrollState()).padding(start = 16.dp, end = 16.dp, bottom = 32.dp), content = content)
    }
}

@Composable
fun IconAction(icon: ImageVector, label: String, tint: Color = LocalInk.current.ink, onClick: () -> Unit) =
    IconButton(onClick, Modifier.size(48.dp)) { Icon(icon, label, tint = tint) }

@Composable
fun BackButton(onBack: () -> Unit, label: String = "Geri") = IconAction(Ic.Back, label, onClick = onBack)

/** Çalışılan metnin durduğu kart. */
@Composable
fun TextCard(modifier: Modifier = Modifier, content: @Composable ColumnScope.() -> Unit) =
    Column(modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(LocalInk.current.sheet).border(1.dp, LocalInk.current.line, RoundedCornerShape(20.dp)).padding(20.dp), content = content)

@Composable
fun DeText(text: AnnotatedString, style: TextStyle, modifier: Modifier = Modifier, color: Color = Color.Unspecified) = Text(text, modifier.fillMaxWidth(), color, style = style)
@Composable
fun DeText(text: String, style: TextStyle, modifier: Modifier = Modifier, color: Color = Color.Unspecified) = DeText(AnnotatedString(text), style, modifier, color)

/** Uzun listeler için: yalnız görünen satırlar çizilir. */
@Composable
fun ListPage(title: String, onBack: (() -> Unit)?, actions: @Composable RowScope.() -> Unit = {}, head: @Composable ColumnScope.() -> Unit = {}, content: LazyListScope.() -> Unit) {
    Column(Modifier.fillMaxSize().background(LocalInk.current.paper).safeDrawingPadding()) {
        PageTitle(title, onBack, actions)
        head()
        LazyColumn(Modifier.weight(1f).fillMaxWidth(), contentPadding = PaddingValues(start = 16.dp, end = 16.dp, bottom = 32.dp), content = content)
    }
}

@Composable
private fun PageTitle(title: String, onBack: (() -> Unit)?, actions: @Composable RowScope.() -> Unit) =
    Row(Modifier.fillMaxWidth().heightIn(min = 60.dp).padding(horizontal = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        if (onBack != null) BackButton(onBack) else Spacer(Modifier.width(8.dp))
        Text(title, Modifier.weight(1f).padding(start = 4.dp).semantics { heading() }, style = if (onBack == null) MaterialTheme.typography.headlineSmall else MaterialTheme.typography.titleLarge)
        actions()
    }

@Composable
fun IconTile(icon: ImageVector, size: Int = 44, modifier: Modifier = Modifier) =
    Box(modifier.size(size.dp).clip(RoundedCornerShape((size / 4).dp)).background(LocalInk.current.accentBg), Alignment.Center) { Icon(icon, null, Modifier.size((size / 2).dp), tint = LocalInk.current.accent) }

/** Simge, başlık, açıklama: dokununca bir yere giden satır. */
@Composable
fun GoRow(icon: ImageVector, title: String, sub: String, enabled: Boolean = true, trailing: String? = null, onClick: () -> Unit) =
    Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).clickable(enabled, role = Role.Button, onClick = onClick).alpha(if (enabled) 1f else .5f).heightIn(min = 64.dp).padding(vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        IconTile(icon)
        Column(Modifier.weight(1f).padding(horizontal = 14.dp)) { Text(title, style = MaterialTheme.typography.titleSmall); if (sub.isNotBlank()) Soft(sub) }
        if (trailing != null) Text(trailing, style = MaterialTheme.typography.labelMedium, color = LocalInk.current.soft)
        else Icon(Ic.Right, null, tint = LocalInk.current.soft)
    }

/** Sahnenin görseli; assets/gorseller altında yoksa konunun simgesi. */
@Composable
fun ScenePicture(graph: Graph, id: String, category: String, modifier: Modifier = Modifier, icon: Int = 22) {
    val context = LocalContext.current
    val file = remember(id) { graph.picture(id, category) }
    val bitmap by produceState<ImageBitmap?>(null, file) {
        value = file?.let { f -> withContext(Dispatchers.IO) { runCatching { context.assets.open(f).use { BitmapFactory.decodeStream(it, null, BitmapFactory.Options().apply { inSampleSize = if (icon < 30) 6 else 1 }) }?.asImageBitmap() }.getOrNull() } }
    }
    Box(modifier.background(LocalInk.current.accentBg), Alignment.Center) {
        val b = bitmap
        if (b != null) Image(b, null, Modifier.fillMaxSize(), BiasAlignment(0f, -0.7f), ContentScale.Crop)
        else Icon(Ic.of(Category.of(category)), null, Modifier.size(icon.dp), tint = LocalInk.current.accent)
    }
}

@Composable
fun SceneRow(graph: Graph, l: LessonInfo, days: Int, open: () -> Unit) =
    Row(Modifier.fillMaxWidth().padding(vertical = 4.dp).clip(RoundedCornerShape(16.dp)).background(LocalInk.current.sheet).border(1.dp, LocalInk.current.line, RoundedCornerShape(16.dp))
        .clickable(role = Role.Button, onClick = open).padding(12.dp), verticalAlignment = Alignment.CenterVertically) {
        ScenePicture(graph, l.id, l.category, Modifier.size(56.dp).clip(RoundedCornerShape(14.dp)))
        Column(Modifier.weight(1f).padding(start = 14.dp)) {
            Text(l.titleDe, style = deSmall, fontWeight = FontWeight.SemiBold)
            Soft(l.titleTr)
            Text(listOfNotNull(l.level.name, Category.of(l.category)?.titleTr ?: l.topic, if (days > 0) "$days / 7 gün" else null).joinToString(" · "), style = MaterialTheme.typography.labelMedium, color = LocalInk.current.accent)
        }
    }

/** Yana kaydırılan seçenekler: küçük ekranda yer kaplamaz. */
@Composable
fun <T> ChipRow(options: List<T>, selected: T, label: (T) -> String, icon: (T) -> ImageVector? = { null }, onSelect: (T) -> Unit) =
    Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 16.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        options.forEach { o -> FilterChip(o == selected, { onSelect(o) }, { Text(label(o)) }, Modifier.heightIn(min = 48.dp), leadingIcon = icon(o)?.let { i -> { Icon(i, null, Modifier.size(18.dp)) } }) }
    }

@Composable
fun SearchField(value: String, label: String, set: (String) -> Unit) = OutlinedTextField(
    value, set, Modifier.fillMaxWidth().padding(horizontal = 16.dp), placeholder = { Text(label) }, singleLine = true, shape = RoundedCornerShape(16.dp),
    leadingIcon = { Icon(Ic.Search, null) }, trailingIcon = if (value.isBlank()) null else ({ IconAction(Ic.Close, "Aramayı temizle") { set("") } }),
)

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
    val shape = RoundedCornerShape(18.dp)
    Surface(modifier.fillMaxWidth(), shape, color, LocalInk.current.ink, border = BorderStroke(1.dp, LocalInk.current.line)) {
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
fun BigButton(text: String, modifier: Modifier = Modifier, enabled: Boolean = true, icon: ImageVector? = null, onClick: () -> Unit) =
    Button(onClick, modifier.fillMaxWidth().heightIn(min = 60.dp), enabled, RoundedCornerShape(18.dp)) { if (icon != null) { Icon(icon, null, Modifier.size(24.dp)); Spacer(Modifier.width(10.dp)) }; Text(text, style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold) }

@Composable
fun SideButton(text: String, modifier: Modifier = Modifier, enabled: Boolean = true, icon: ImageVector? = null, onClick: () -> Unit) =
    OutlinedButton(onClick, modifier.heightIn(min = 48.dp), enabled, RoundedCornerShape(16.dp), ButtonDefaults.outlinedButtonColors(contentColor = LocalInk.current.accent), contentPadding = PaddingValues(horizontal = 14.dp, vertical = 8.dp)) { if (icon != null) { Icon(icon, null, Modifier.size(20.dp)); Spacer(Modifier.width(8.dp)) }; Text(text, style = MaterialTheme.typography.labelLarge) }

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
