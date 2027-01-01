package com.ethemguenes.sprechtheater

import android.content.Context
import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import com.ethemguenes.sprechtheater.ui.SprechTheaterApp

/** Hazır ekran. Compose kullanan bir uygulama doğrudan [SprechTheaterApp]'i de gösterebilir. */
open class SprechTheaterActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)
        val graph = Graph.get(this)
        setContent { SprechTheaterApp(graph, startLesson = intent.getStringExtra(EXTRA_LESSON)) }
    }

    companion object {
        private const val EXTRA_LESSON = "lesson"
        fun intent(context: Context, lessonId: String? = null): Intent =
            Intent(context, SprechTheaterActivity::class.java).putExtra(EXTRA_LESSON, lessonId)
    }
}
