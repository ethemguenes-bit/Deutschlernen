package com.ethemguenes.sprechtheater.app;

import android.media.AudioFormat;
import android.speech.tts.SynthesisCallback;
import android.speech.tts.SynthesisRequest;
import android.speech.tts.TextToSpeech;
import android.speech.tts.TextToSpeechService;
import android.util.Log;

/**
 * Emülatörde Almanca ses yok. Bu motor konuşmaz: yarım saniye sessizlik üretir ve kendisinden isteneni log'a yazar; sistemin TTS yolu gerçektir.
 * Java, çünkü motor ayrı süreçte çalışır ve test APK'sında Kotlin kitaplığı bulunmaz.
 */
public class TestTts extends TextToSpeechService {
    @Override protected int onIsLanguageAvailable(String lang, String country, String variant) {
        return "deu".equals(lang) ? TextToSpeech.LANG_COUNTRY_AVAILABLE : TextToSpeech.LANG_NOT_SUPPORTED;
    }
    @Override protected String[] onGetLanguage() { return new String[] {"deu", "DEU", ""}; }
    @Override protected int onLoadLanguage(String lang, String country, String variant) { return onIsLanguageAvailable(lang, country, variant); }
    @Override protected void onStop() {}
    @Override protected void onSynthesizeText(SynthesisRequest r, SynthesisCallback cb) {
        Log.i("TestTts", "hız=" + r.getSpeechRate() + " metin=" + r.getCharSequenceText());
        cb.start(16_000, AudioFormat.ENCODING_PCM_16BIT, 1);
        for (int i = 0; i < 4; i++) cb.audioAvailable(new byte[4_000], 0, 4_000);
        cb.done();
    }
}
