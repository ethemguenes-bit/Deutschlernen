package com.ethemguenes.sprechtheater.core

/** Partner her seferinde yalnız bir soru sorar; model ikinciyi eklerse burada kesilir. */
object OneQuestion {
    fun enforce(text: String): String {
        val t = text.trim()
        val end = t.indexOf('?')
        if (end < 0) return t
        return t.substring(0, end + 1).trim()
    }
    fun count(text: String) = text.count { it == '?' }
}
