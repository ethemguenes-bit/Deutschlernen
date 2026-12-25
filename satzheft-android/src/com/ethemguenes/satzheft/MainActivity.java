package com.ethemguenes.satzheft;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;
import android.widget.Toast;
import java.io.IOException;
import java.util.Locale;

/** Satzheft: uygulama içindeki sayfaları yerel sunucudan açar; seslendirme Android TextToSpeech ile. */
public class MainActivity extends Activity {
    private WebView web;
    private AssetServer server;
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        try {
            server = new AssetServer(getAssets(), new java.io.File(getFilesDir(), "sescache"));
            server.start();
        } catch (IOException e) {
            Toast.makeText(this, "Uygulama başlatılamadı", Toast.LENGTH_LONG).show();
            finish();
            return;
        }
        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            public void onInit(int status) {
                if (status != TextToSpeech.SUCCESS) return;
                int r = tts.setLanguage(Locale.GERMANY);
                ttsReady = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
            }
        });
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { ev(id, "start"); }
            @Override public void onDone(String id) { ev(id, "end"); }
            @Override public void onError(String id) { ev(id, "error"); }
            @Override public void onStop(String id, boolean interrupted) { ev(id, "end"); }
        });
        web = new WebView(this);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Tts(), "SatzheftTTS");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
                if (url.startsWith("http://127.0.0.1:")) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception ignored) {}
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient());
        if (b != null) web.restoreState(b);
        else web.loadUrl("http://127.0.0.1:" + server.port() + "/index.html");
    }

    private void ev(final String id, final String type) {
        if (web == null) return;
        web.post(new Runnable() { public void run() {
            web.evaluateJavascript("window.__satzTtsEv&&window.__satzTtsEv(" + org.json.JSONObject.quote(id) + ",'" + type + "')", null);
        } });
    }

    class Tts {
        @JavascriptInterface public boolean ready() { return ttsReady; }
        @JavascriptInterface public void speak(String id, String text, float rate, float pitch) {
            if (!ttsReady) { ev(id, "error"); return; }
            tts.setSpeechRate(rate > 0 ? rate : 1f);
            tts.setPitch(pitch > 0 ? pitch : 1f);
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id);
        }
        @JavascriptInterface public void stop() { if (tts != null) tts.stop(); }
    }

    @Override public void onBackPressed() {
        if (web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("(function(){var b=document.querySelector('.hback');if(b&&!b.hidden&&b.offsetParent){b.click();return 'ui';}return /rehber\\.html/.test(location.pathname)?'hist':'exit';})()",
            new ValueCallback<String>() { public void onReceiveValue(String r) {
                if (r != null && r.contains("ui")) return;
                if (r != null && r.contains("hist") && web.canGoBack()) { web.goBack(); return; }
                if (web.canGoBack() && r != null && r.contains("hist")) { web.goBack(); return; }
                finish();
            } });
    }

    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); if (web != null) web.saveState(out); }
    @Override protected void onPause() { super.onPause(); if (tts != null) tts.stop(); }
    @Override protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (server != null) server.close();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
