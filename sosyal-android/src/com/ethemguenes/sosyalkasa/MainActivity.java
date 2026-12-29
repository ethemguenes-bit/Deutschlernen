package com.ethemguenes.sosyalkasa;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipDescription;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.PersistableBundle;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.Collections;

/**
 * sosyal/ sayfasını APK'nın içinden gösterir. İnternet izni yoktur; sayfa sabit bir https adresinden geliyormuş gibi
 * verilir (şifreleme güvenli köken ister, kayıtlar da bu kökene bağlıdır: HOST DEĞİŞİRSE KAYITLAR GÖRÜNMEZ OLUR).
 */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net", START = "https://" + HOST + "/index.html";
    private static final int REQ_PICK = 1, REQ_SAVE = 2;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private WebView web;
    private ValueCallback<Uri[]> pending;
    private OutputStream out;
    private Uri outUri;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        getWindow().setStatusBarColor(0xFF0B4A52);
        // Son uygulamalar ekranında içerik görünmesin (Android 13+).
        if (Build.VERSION.SDK_INT >= 33) try { Activity.class.getMethod("setRecentsScreenshotEnabled", boolean.class).invoke(this, false); } catch (Exception ignored) {}
        openWeb();
        // Android uygulamayı arka planda (ör. dosya seçerken) kapattıysa buraya kayıtlı durumla dönülür
        if (b != null) toast("Android uygulamayı arka planda kapattı. Kasayı açıp son işlemi yeniden yap.");
    }

    private void openWeb() {
        web = new WebView(this);
        web.setBackgroundColor(0xFF0B4A52);
        // Telefonun otomatik doldurma hizmeti (ör. Google) şifreleri kaydetmeyi önermesin: IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS.
        if (Build.VERSION.SDK_INT >= 26) try { View.class.getMethod("setImportantForAutofill", int.class).invoke(web, 8); } catch (Exception ignored) {}
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setSaveFormData(false);
        web.addJavascriptInterface(new Bridge(), "KasaApp");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return serve(r.getUrl()); }
            /**
             * API 26+ (derleme paketinde olmadığı için @Override yok). Android bellek için sayfanın çizim işlemini kapatabilir,
             * en çok da dosya seçici açıkken. Karşılanmazsa bütün uygulama kapanır; burada sayfa yeniden, kilitli açılır.
             */
            public boolean onRenderProcessGone(WebView v, android.webkit.RenderProcessGoneDetail d) {
                android.util.Log.w("SosyalKasa", "sayfa işlemi kapandı, yeniden açılıyor");
                if (v != web) return true;
                pending = null; abortOut();
                ((android.view.ViewGroup) v.getParent()).removeView(v); v.destroy();
                openWeb();
                toast("Telefonun belleği doldu, kasa kilitlendi. Kaydettiklerin duruyor.");
                return true;
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
                // Profil ve paylaşım bağlantıları telefonun tarayıcısında açılır; bu pencerede başka sayfa açılmaz.
                if (url.startsWith("https://") || url.startsWith("http://"))
                    try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { toast("Bağlantıyı açacak uygulama yok"); }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (pending != null) pending.onReceiveValue(null);
                pending = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                boolean media = false;
                for (String t : p.getAcceptTypes()) if (t.startsWith("image/")) media = true;
                if (media) i.putExtra(Intent.EXTRA_MIME_TYPES, new String[] { "image/*", "video/*" });
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                try { startActivityForResult(i, REQ_PICK); }
                catch (Exception e) { pending = null; cb.onReceiveValue(null); toast("Dosya seçici açılamadı"); }
                return true;
            }
        });
        web.loadUrl(START);
    }

    private WebResourceResponse serve(Uri u) {
        // blob: ve data: adreslerini tarayıcı kendi çözer; geri kalan her istek ya paketten gelir ya da boş 404 alır.
        String scheme = u.getScheme();
        if (!"https".equals(scheme) && !"http".equals(scheme)) return null;
        String p = u.getPath();
        if ("https".equals(scheme) && HOST.equals(u.getHost()) && p != null && !p.contains("..")) try {
            InputStream in = getAssets().open("web" + p);
            boolean png = p.endsWith(".png");
            return new WebResourceResponse(png ? "image/png" : p.endsWith(".js") ? "text/javascript" : "text/html", png ? null : "utf-8", in);
        } catch (IOException ignored) {}
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Collections.<String, String>emptyMap(), new ByteArrayInputStream(new byte[0]));
    }

    private void toast(String t) { Toast.makeText(this, t, Toast.LENGTH_LONG).show(); }

    @Override protected void onActivityResult(int req, int res, Intent d) {
        if (req == REQ_SAVE) {
            boolean ok = false;
            if (res == RESULT_OK && d != null && d.getData() != null) synchronized (this) {
                closeOut();
                try { outUri = d.getData(); out = getContentResolver().openOutputStream(outUri); ok = out != null; } catch (Exception ignored) {}
            }
            // Sayfa bu arada yeniden açıldıysa bekleyen kayıt yoktur: boş dosya bırakma
            web.evaluateJavascript("window.kasaSaveReady?(kasaSaveReady(" + ok + "),true):false", new ValueCallback<String>() {
                public void onReceiveValue(String v) { if (!"true".equals(v)) abortOut(); }
            });
            return;
        }
        if (req != REQ_PICK || pending == null) return;
        Uri[] r = null;
        if (res == RESULT_OK && d != null) {
            ClipData c = d.getClipData();
            if (c != null && c.getItemCount() > 0) { r = new Uri[c.getItemCount()]; for (int i = 0; i < r.length; i++) r[i] = c.getItemAt(i).getUri(); }
            else if (d.getData() != null) r = new Uri[] { d.getData() };
        }
        pending.onReceiveValue(r);
        pending = null;
    }

    private synchronized boolean closeOut() {
        if (out == null) return false;
        try { out.close(); return true; } catch (IOException e) { return false; } finally { out = null; }
    }

    private synchronized void abortOut() {
        if (out == null && outUri == null) return;
        closeOut();
        try { android.provider.DocumentsContract.deleteDocument(getContentResolver(), outUri); } catch (Exception ignored) {}
        outUri = null;
    }

    /** Sayfanın kullandığı köprü. WebView blob dosyalarını indiremediği için dosyalar parça parça buradan yazılır. */
    class Bridge {
        /** Kayıt yerini kullanıcı seçer; sonuç kasaSaveReady(true/false) ile döner. */
        @JavascriptInterface public void create(final String name, final String type) {
            ui.post(new Runnable() { public void run() {
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType(type == null || type.isEmpty() ? "application/octet-stream" : type).putExtra(Intent.EXTRA_TITLE, name);
                try { startActivityForResult(i, REQ_SAVE); }
                catch (Exception e) { web.evaluateJavascript("window.kasaSaveReady&&kasaSaveReady(false)", null); }
            } });
        }
        @JavascriptInterface public boolean append(String base64) {
            synchronized (MainActivity.this) {
                if (out == null) return false;
                try { out.write(Base64.decode(base64, Base64.DEFAULT)); return true; } catch (Exception e) { return false; }
            }
        }
        @JavascriptInterface public boolean finish() { boolean ok = closeOut(); if (ok) outUri = null; return ok; }
        /** Yarım kalan dosyayı siler. */
        @JavascriptInterface public void abort() { abortOut(); }
        @JavascriptInterface public void copy(final String text, final boolean secret) {
            ui.post(new Runnable() { public void run() {
                ClipData c = ClipData.newPlainText("Sosyal Kasa", text);
                if (secret && Build.VERSION.SDK_INT >= 24) try { // Android 13+ pano önizlemesinde şifre görünmesin
                    PersistableBundle x = new PersistableBundle(); x.putBoolean("android.content.extra.IS_SENSITIVE", true);
                    ClipDescription.class.getMethod("setExtras", PersistableBundle.class).invoke(c.getDescription(), x);
                } catch (Exception ignored) {}
                final ClipboardManager m = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                m.setPrimaryClip(c);
                ui.removeCallbacks(wipe);
                if (secret) ui.postDelayed(wipe, 45000);
            } });
        }
    }
    private final Runnable wipe = new Runnable() { public void run() {
        try { ((ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("", "")); } catch (Exception ignored) {}
    } };

    @Override public void onBackPressed() {
        web.evaluateJavascript("window.kasaBack?kasaBack():false", new ValueCallback<String>() {
            public void onReceiveValue(String v) { if (!"true".equals(v)) moveTaskToBack(true); }
        });
    }

    @Override protected void onDestroy() {
        closeOut();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
