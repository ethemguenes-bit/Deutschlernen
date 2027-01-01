package com.ethemguenes.satzheft;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.DialogInterface;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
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
    private SesIndirici sesIndirici;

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
        web.addJavascriptInterface(new App(), "SatzheftApp");
        if (server.isLight()) { sesIndirici = new SesIndirici(this, server); web.addJavascriptInterface(sesIndirici, "SatzheftSes"); }
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
                if (url.startsWith("http://127.0.0.1:")) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception ignored) {}
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(final PermissionRequest r) {
                runOnUiThread(new Runnable() { public void run() { mikrofonIstegi(r); } });
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest r) { if (mikrofon == r) mikrofon = null; }
        });
        if (b != null) web.restoreState(b);
        else web.loadUrl("http://127.0.0.1:" + server.port() + "/index.html");
        checkUpdate(false);
    }

    /* Mikrofon: sayfadaki kayıt düğmesi istediğinde. Yalnız uygulamanın kendi sayfasına ve yalnız ses için verilir (kamera vb. reddedilir).
       Android izni ilk kayıtta sorar; kayıt sayfanın belleğinde kalır, hiçbir yere gönderilmez. */
    static final int IZIN_MIKROFON = 1;
    private PermissionRequest mikrofon;

    private void mikrofonIstegi(PermissionRequest r) {
        Uri o = r.getOrigin();
        boolean bizim = o != null && "127.0.0.1".equals(o.getHost()) && server != null && o.getPort() == server.port();
        boolean ses = r.getResources().length == 1 && PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r.getResources()[0]);
        if (!bizim || !ses) { r.deny(); return; }
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) { r.grant(new String[] { PermissionRequest.RESOURCE_AUDIO_CAPTURE }); return; }
        if (mikrofon != null) { r.deny(); return; }
        mikrofon = r;
        requestPermissions(new String[] { Manifest.permission.RECORD_AUDIO }, IZIN_MIKROFON);
    }

    @Override public void onRequestPermissionsResult(int kod, String[] izinler, int[] sonuc) {
        if (kod != IZIN_MIKROFON) { super.onRequestPermissionsResult(kod, izinler, sonuc); return; }
        PermissionRequest r = mikrofon; mikrofon = null;
        boolean verildi = sonuc.length > 0 && sonuc[0] == PackageManager.PERMISSION_GRANTED;
        if (r != null) { if (verildi) r.grant(new String[] { PermissionRequest.RESOURCE_AUDIO_CAPTURE }); else r.deny(); }
        // "Bir daha sorma" seçildiyse Android pencere açmaz: yolu söyle
        if (!verildi && sonuc.length > 0 && !shouldShowRequestPermissionRationale(Manifest.permission.RECORD_AUDIO))
            say("Kayıt için: Ayarlar → Uygulamalar → Satzheft → İzinler → Mikrofon");
    }

    /* Güncelleme uyarısı: en çok 12 saatte bir GitHub'daki son "satzheft-apk-vNNN" sürümüne bakar.
       Daha yeni bir sürüm varsa sorar; "İndir" bu APK türünün (hafif/tam) dosyasını tarayıcıda açar.
       İnternet yoksa ya da bir hata olursa sessizce geçer. Hiçbir şey kendiliğinden indirilmez veya kurulmaz.
       manual=true (Ayarlar → "Güncellemeleri denetle"): 12 saat sınırına ve "Bu sürümü atla"ya bakmaz, sonucu kısa bir mesajla söyler. */
    static final String RELEASES = "https://api.github.com/repos/ethemguenes-bit/Deutschlernen/releases?per_page=30";
    static final String TAG = "satzheft-apk-v";

    private volatile boolean checking = false;

    private void say(final String msg) {
        runOnUiThread(new Runnable() { public void run() { if (!isFinishing()) Toast.makeText(MainActivity.this, msg, Toast.LENGTH_LONG).show(); } });
    }

    private void checkUpdate(final boolean manual) {
        final SharedPreferences pref = getSharedPreferences("guncelleme", MODE_PRIVATE);
        final long now = System.currentTimeMillis();
        if (!manual && now - pref.getLong("son", 0) < 12L * 3600 * 1000) return;
        if (checking) return;
        final int mine = mineVersion();
        if (mine == 0) return;
        checking = true;
        final String kind = server.isLight() ? "-hafif.apk" : "-tam.apk";
        new Thread(new Runnable() { public void run() {
            try {
                java.net.HttpURLConnection c = (java.net.HttpURLConnection) new java.net.URL(RELEASES).openConnection();
                c.setConnectTimeout(8000); c.setReadTimeout(8000);
                c.setRequestProperty("Accept", "application/vnd.github+json");
                c.setRequestProperty("User-Agent", "Satzheft-Android");
                if (c.getResponseCode() != 200) { c.disconnect(); if (manual) say("Şu an denetlenemedi; biraz sonra tekrar dene."); return; }
                java.io.InputStream in = c.getInputStream();
                java.io.ByteArrayOutputStream buf = new java.io.ByteArrayOutputStream();
                byte[] bb = new byte[16384]; int r; while ((r = in.read(bb)) != -1) buf.write(bb, 0, r);
                in.close(); c.disconnect();
                pref.edit().putLong("son", now).apply();
                org.json.JSONArray list = new org.json.JSONArray(buf.toString("UTF-8"));
                int best = 0; String url = null, page = null;
                for (int i = 0; i < list.length(); i++) {
                    org.json.JSONObject rel = list.getJSONObject(i);
                    String tag = rel.optString("tag_name");
                    if (rel.optBoolean("draft") || rel.optBoolean("prerelease") || !tag.startsWith(TAG)) continue;
                    int v; try { v = Integer.parseInt(tag.substring(TAG.length())); } catch (NumberFormatException e) { continue; }
                    if (v <= best) continue;
                    String u = null;
                    org.json.JSONArray as = rel.optJSONArray("assets");
                    for (int k = 0; as != null && k < as.length(); k++) {
                        String n = as.getJSONObject(k).optString("name");
                        if (n.endsWith(kind)) u = as.getJSONObject(k).optString("browser_download_url");
                    }
                    best = v; url = u; page = rel.optString("html_url");
                }
                if (best <= mine) { if (manual) say("Güncelsin: Satzheft v" + mine + " en son sürüm."); return; }
                if (!manual && best == pref.getInt("atla", 0)) return;
                final int nv = best; final String link = url != null ? url : page;
                runOnUiThread(new Runnable() { public void run() { askUpdate(pref, nv, link); } });
            } catch (Exception e) { if (manual) say("Denetlenemedi: internet bağlantını kontrol et."); }
            finally { checking = false; }
        } }).start();
    }

    private void askUpdate(final SharedPreferences pref, final int v, final String link) {
        if (isFinishing()) return;
        new AlertDialog.Builder(this)
            .setTitle("Yeni sürüm var")
            .setMessage("Satzheft v" + v + " hazır (sende v" + mineVersion() + " var).\n\n"
                + "İndir'e dokun, dosya inince aç ve \"Güncelle\" de. Eski uygulamayı silme: ilerlemen korunur.")
            .setPositiveButton("İndir", new DialogInterface.OnClickListener() { public void onClick(DialogInterface d, int w) {
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(link))); } catch (Exception ignored) {}
            } })
            .setNegativeButton("Sonra", null)
            .setNeutralButton("Bu sürümü atla", new DialogInterface.OnClickListener() { public void onClick(DialogInterface d, int w) {
                pref.edit().putInt("atla", v).apply();
            } })
            .show();
    }

    private int mineVersion() {
        try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; } catch (Exception e) { return 0; }
    }

    private void ev(final String id, final String type) {
        if (web == null) return;
        web.post(new Runnable() { public void run() {
            web.evaluateJavascript("window.__satzTtsEv&&window.__satzTtsEv(" + org.json.JSONObject.quote(id) + ",'" + type + "')", null);
        } });
    }

    /** Sayfanın uygulamayı tanıması ve "Güncellemeleri denetle" düğmesi için. */
    class App {
        @JavascriptInterface public int version() { return mineVersion(); }
        @JavascriptInterface public String kind() { return server.isLight() ? "hafif" : "tam"; }
        @JavascriptInterface public void checkUpdate() {
            runOnUiThread(new Runnable() { public void run() { MainActivity.this.checkUpdate(true); } });
        }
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
        if (sesIndirici != null) sesIndirici.cancel();
        if (server != null) server.close();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
