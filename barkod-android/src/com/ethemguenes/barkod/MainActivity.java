package com.ethemguenes.barkod;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.File;
import java.io.IOException;
import java.io.OutputStream;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

public class MainActivity extends Activity {
    private static final int REQ_CAMERA = 1, REQ_GALLERY = 2, REQ_SAVE = 3;
    private WebView web;
    private AssetServer server;
    private ValueCallback<Uri[]> pending;
    private String captureName;
    private byte[] pendingPng;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        getWindow().setStatusBarColor(0xFF0B1F4B);
        if (b != null) captureName = b.getString("captureName");
        // eski geçici kamera dosyalarını ve 60 günü geçen kayıtları temizle
        new Thread(new Runnable() { public void run() {
            File[] fs = getCacheDir().listFiles();
            long now = System.currentTimeMillis();
            if (fs != null) for (File f : fs) if (f.getName().startsWith("cap-") && now - f.lastModified() > 6 * 3600 * 1000L) f.delete();
            Records.purge(MainActivity.this);
        } }).start();
        try {
            server = new AssetServer(getAssets(), Records.root(this));
            server.start();
        } catch (IOException e) {
            Toast.makeText(this, "Uygulama başlatılamadı", Toast.LENGTH_LONG).show();
            finish();
            return;
        }
        web = new WebView(this);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        web.addJavascriptInterface(new Bridge(), "BarkodApp");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
                if (url.startsWith("http://127.0.0.1:")) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception ignored) {}
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (pending != null) pending.onReceiveValue(null);
                pending = cb;
                if (p.isCaptureEnabled() && openCamera()) return true;
                return openGallery(p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
            }
        });
        web.loadUrl("http://127.0.0.1:" + server.port() + "/index.html");
    }

    @Override protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (captureName != null) out.putString("captureName", captureName);
    }

    private boolean openCamera() {
        captureName = "cap-" + System.currentTimeMillis() + ".jpg";
        Uri u = PhotoProvider.capture(captureName);
        Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
        i.putExtra(MediaStore.EXTRA_OUTPUT, u);
        i.setClipData(ClipData.newRawUri("", u));
        i.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
        try { startActivityForResult(i, REQ_CAMERA); return true; } catch (ActivityNotFoundException e) { return false; }
    }

    private boolean openGallery(boolean multiple) {
        Intent i = new Intent(Intent.ACTION_GET_CONTENT);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        i.setType("image/*");
        if (multiple) i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
        try { startActivityForResult(i, REQ_GALLERY); return true; }
        catch (ActivityNotFoundException e) { pending.onReceiveValue(null); pending = null; return false; }
    }

    @Override protected void onActivityResult(int req, int res, Intent data) {
        if (req == REQ_SAVE) {
            if (res == RESULT_OK && data != null && data.getData() != null && pendingPng != null) {
                try (OutputStream o = getContentResolver().openOutputStream(data.getData())) {
                    o.write(pendingPng);
                    Toast.makeText(this, "Barkod kaydedildi", Toast.LENGTH_SHORT).show();
                } catch (Exception e) {
                    Toast.makeText(this, "Kaydedilemedi", Toast.LENGTH_SHORT).show();
                }
            }
            pendingPng = null;
            return;
        }
        if (pending == null) return;
        Uri[] result = null;
        if (res == RESULT_OK) {
            if (req == REQ_CAMERA) {
                if (captureName != null && PhotoProvider.capFile(this, captureName).length() > 0)
                    result = new Uri[] { PhotoProvider.capture(captureName) };
            } else if (req == REQ_GALLERY && data != null) {
                ClipData cd = data.getClipData();
                if (cd != null && cd.getItemCount() > 0) {
                    result = new Uri[cd.getItemCount()];
                    for (int i = 0; i < result.length; i++) result[i] = cd.getItemAt(i).getUri();
                } else if (data.getData() != null) {
                    result = new Uri[] { data.getData() };
                }
            }
        }
        pending.onReceiveValue(result);
        pending = null;
    }

    private void savePng(final byte[] png, final String name) {
        if (Build.VERSION.SDK_INT >= 29) {
            try {
                ContentValues v = new ContentValues();
                v.put("_display_name", name);
                v.put("mime_type", "image/png");
                v.put("relative_path", "Pictures/Barkod");
                Uri u = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
                try (OutputStream o = getContentResolver().openOutputStream(u)) { o.write(png); }
                Toast.makeText(this, "Galeriye kaydedildi (Pictures/Barkod)", Toast.LENGTH_SHORT).show();
            } catch (Exception e) {
                Toast.makeText(this, "Kaydedilemedi", Toast.LENGTH_SHORT).show();
            }
        } else {
            pendingPng = png;
            Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
            i.addCategory(Intent.CATEGORY_OPENABLE);
            i.setType("image/png");
            i.putExtra(Intent.EXTRA_TITLE, name);
            try { startActivityForResult(i, REQ_SAVE); } catch (ActivityNotFoundException e) { pendingPng = null; }
        }
    }

    private void share(String id) {
        JSONObject r = Records.get(this, id);
        if (r == null) return;
        try {
            String when = new SimpleDateFormat("dd.MM.yyyy HH:mm", Locale.GERMANY).format(new Date(r.getLong("created")));
            JSONArray pk = r.getJSONArray("packages"), ph = r.getJSONArray("photos");
            StringBuilder t = new StringBuilder("Teslim kaydı").append(r.optString("title").length() > 0 ? ": " + r.optString("title") : "")
                .append(r.has("titleEditedAt") ? " (kayıt adı " + new SimpleDateFormat("dd.MM.yyyy HH:mm", Locale.GERMANY).format(new Date(r.optLong("titleEditedAt"))) + " tarihinde değiştirildi)" : "").append("\nTeslim: ").append(when)
                .append("elle".equals(r.optString("dateSource")) ? " (tarih elle girildi)" : "foto".equals(r.optString("dateSource")) ? " (tarih fotoğraftan alındı)" : "")
                .append("\nPaket: ");
            JSONArray lc = r.optJSONArray("leit");
            for (int i = 0; i < pk.length(); i++) {
                t.append(i > 0 ? "\nPaket: " : "").append(pk.getString(i));
                String l = lc != null ? lc.optString(i, "") : "";
                if (l.length() > 0) t.append(" (Leitcode: ").append(l).append(")");
            }
            t.append("\nTeslim alan: ").append(r.optString("who"));
            if (r.optString("name").length() > 0) t.append(" – ").append(r.optString("name"));
            if (r.optString("note").length() > 0) t.append("\nNot: ").append(r.optString("note"));
            ArrayList<Uri> uris = new ArrayList<>();
            for (int i = 0; i < ph.length(); i++) uris.add(PhotoProvider.record(id, ph.getString(i)));
            Intent i = new Intent(uris.size() == 1 ? Intent.ACTION_SEND : Intent.ACTION_SEND_MULTIPLE);
            i.setType("image/jpeg");
            if (uris.size() == 1) i.putExtra(Intent.EXTRA_STREAM, uris.get(0));
            else i.putParcelableArrayListExtra(Intent.EXTRA_STREAM, uris);
            i.putExtra(Intent.EXTRA_TEXT, t.toString());
            i.putExtra(Intent.EXTRA_SUBJECT, "Teslim kaydı " + (r.optString("title").length() > 0 ? r.optString("title") + " " : "") + when);
            ClipData cd = ClipData.newRawUri("", uris.get(0));
            for (int k = 1; k < uris.size(); k++) cd.addItem(new ClipData.Item(uris.get(k)));
            i.setClipData(cd);
            i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            startActivity(Intent.createChooser(i, "Teslim kaydını paylaş"));
        } catch (Exception e) {
            Toast.makeText(this, "Paylaşılamadı", Toast.LENGTH_SHORT).show();
        }
    }

    class Bridge {
        @JavascriptInterface public void savePng(final String base64, final String name) {
            final byte[] png;
            try { png = Base64.decode(base64, Base64.DEFAULT); } catch (IllegalArgumentException e) { return; }
            final String safe = name.replaceAll("[^A-Za-z0-9_.-]", "_");
            runOnUiThread(new Runnable() { public void run() { MainActivity.this.savePng(png, safe); } });
        }
        @JavascriptInterface public String recSave(String json) {
            try { return Records.save(MainActivity.this, json); } catch (Exception e) { return "ERR " + e.getClass().getSimpleName(); }
        }
        @JavascriptInterface public String recList() { return Records.list(MainActivity.this); }
        @JavascriptInterface public boolean recSetTitle(String id, String title) { return Records.setTitle(MainActivity.this, id, title); }
        @JavascriptInterface public void recDelete(String id) { Records.delete(MainActivity.this, id); }
        @JavascriptInterface public void recShare(final String id) {
            runOnUiThread(new Runnable() { public void run() { share(id); } });
        }
    }

    @Override public void onBackPressed() {
        if (web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("window.barkodBack?window.barkodBack():false", new ValueCallback<String>() {
            public void onReceiveValue(String v) {
                if (!"true".equals(v)) MainActivity.super.onBackPressed();
            }
        });
    }

    @Override protected void onDestroy() {
        if (server != null) server.close();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
