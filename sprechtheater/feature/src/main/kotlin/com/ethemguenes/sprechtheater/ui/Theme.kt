package com.ethemguenes.sprechtheater.ui

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.sp
import com.ethemguenes.sprechtheater.R

/** Satzheft'in defter paleti; iki uygulama yan yana dururken akraba görünsün. */
@Immutable
data class Ink(
    val paper: Color, val sheet: Color, val ink: Color, val soft: Color, val line: Color,
    val accent: Color, val onAccent: Color, val accentBg: Color, val red: Color, val redBg: Color, val green: Color, val greenBg: Color, val amber: Color, val amberBg: Color,
)
private val light = Ink(
    Color(0xFFF6F7F2), Color(0xFFFFFFFF), Color(0xFF12302E), Color(0xFF51666A), Color(0xFFDBE4DD),
    Color(0xFF0F5257), Color(0xFFFFFFFF), Color(0xFFDFECE2), Color(0xFFB3382C), Color(0xFFFAE9E5), Color(0xFF21704C), Color(0xFFDDF0E3), Color(0xFF85590F), Color(0xFFFAF0DA),
)
private val dark = Ink(
    Color(0xFF0B1C1E), Color(0xFF14292B), Color(0xFFE7F0EB), Color(0xFF9FB5B2), Color(0xFF2A4344),
    Color(0xFF93D2C0), Color(0xFF06302E), Color(0xFF1C3F3F), Color(0xFFFF9C8F), Color(0xFF41241F), Color(0xFF7ED6A7), Color(0xFF18382B), Color(0xFFEEC374), Color(0xFF382E17),
)
val LocalInk = staticCompositionLocalOf { light }

val German = FontFamily(Font(R.font.literata_regular), Font(R.font.literata_semibold, FontWeight.SemiBold))
private val Ui = FontFamily(Font(R.font.schibsted_regular), Font(R.font.schibsted_medium, FontWeight.Medium), Font(R.font.schibsted_bold, FontWeight.Bold))

/** Almanca metinler bu biçimle, Türkçe açıklamalar arayüz yazısıyla gösterilir. */
val deLarge = TextStyle(fontFamily = German, fontSize = 28.sp, lineHeight = 42.sp)
val deMedium = TextStyle(fontFamily = German, fontSize = 20.sp, lineHeight = 30.sp)
val deSmall = TextStyle(fontFamily = German, fontSize = 17.sp, lineHeight = 25.sp)

@Composable
fun NotebookTheme(darkMode: Boolean = isSystemInDarkTheme(), textScale: Float = 1f, content: @Composable () -> Unit) {
    val c = if (darkMode) dark else light
    val scheme = (if (darkMode) darkColorScheme() else lightColorScheme()).copy(
        primary = c.accent, onPrimary = c.onAccent, primaryContainer = c.accentBg, onPrimaryContainer = c.ink, secondaryContainer = c.accentBg, onSecondaryContainer = c.ink,
        background = c.paper, onBackground = c.ink, surface = c.paper, onSurface = c.ink, surfaceVariant = c.sheet, onSurfaceVariant = c.soft,
        surfaceContainer = c.sheet, surfaceContainerHigh = c.sheet, surfaceContainerHighest = c.sheet, surfaceContainerLow = c.sheet,
        outline = c.soft, outlineVariant = c.line, error = c.red,
    )
    fun t(size: Int, line: Int, w: FontWeight = FontWeight.Normal) = TextStyle(fontFamily = Ui, fontSize = size.sp, lineHeight = line.sp, fontWeight = w)
    val type = Typography(
        headlineSmall = t(24, 30, FontWeight.Bold), titleLarge = t(20, 26, FontWeight.Bold), titleMedium = t(17, 23, FontWeight.Bold), titleSmall = t(15, 21, FontWeight.Medium),
        bodyLarge = t(16, 24), bodyMedium = t(15, 22), bodySmall = t(13, 19), labelLarge = t(16, 20, FontWeight.Medium), labelMedium = t(13, 18, FontWeight.Medium), labelSmall = t(12, 16, FontWeight.Medium),
    )
    val d = LocalDensity.current
    CompositionLocalProvider(LocalInk provides c, LocalDensity provides Density(d.density, d.fontScale * textScale)) {
        // Kökte Surface yok: renk verilmeyen yazı bunu kullanır. Olmazsa koyu temada siyah kalır.
        MaterialTheme(colorScheme = scheme, typography = type) { CompositionLocalProvider(LocalContentColor provides c.ink, content = content) }
    }
}
