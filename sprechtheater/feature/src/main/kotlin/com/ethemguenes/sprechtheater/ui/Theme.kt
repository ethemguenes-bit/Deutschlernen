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
    val paper: Color, val sheet: Color, val ink: Color, val soft: Color, val line: Color, val rule: Color, val margin: Color,
    val accent: Color, val onAccent: Color, val accentBg: Color, val red: Color, val redBg: Color, val green: Color, val greenBg: Color, val amber: Color, val amberBg: Color,
)
private val light = Ink(
    Color(0xFFF4F6FB), Color(0xFFFFFFFF), Color(0xFF1B2350), Color(0xFF5B6385), Color(0xFFDDE2EF), Color(0x1F2F4FD8), Color(0x66C02F26),
    Color(0xFF2F4FD8), Color(0xFFFFFFFF), Color(0xFFE8ECFD), Color(0xFFC02F26), Color(0xFFFBE8E6), Color(0xFF167049), Color(0xFFE2F3EA), Color(0xFF905C0D), Color(0xFFFBEFD8),
)
private val dark = Ink(
    Color(0xFF10131C), Color(0xFF181C28), Color(0xFFE6E9F6), Color(0xFF99A1C0), Color(0xFF2A3044), Color(0x298EA2FF), Color(0x66FF8C80),
    Color(0xFF8EA2FF), Color(0xFF0E1330), Color(0xFF232B4D), Color(0xFFFF8C80), Color(0xFF3A1F1D), Color(0xFF62D3A1), Color(0xFF173129), Color(0xFFF0C068), Color(0xFF352B15),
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
