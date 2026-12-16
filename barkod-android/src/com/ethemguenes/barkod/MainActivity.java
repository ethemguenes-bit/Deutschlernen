package com.ethemguenes.barkod;

import android.app.Activity;
import android.content.ActivityNotFoundException;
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
import java.io.IOException;
import java.io.OutputStream;

public class MainActivity extends Activity {
    private static final int REQ_CAMERA = 1, REQ_GALLERY = 2, REQ_SAVE = 3;
    private WebView web;
    private AssetServer server;
    private ValueCallback<Uri[]> pending;
    private byte[] pendingPng;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        getWindow().setStatusBarColor(0xFF0B1F4B);
        try {
            server = new AssetServer(getAssets());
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
                return openGallery();
            }
        });
        web.loadUrl("http://127.0.0.1:" + server.port() + "/index.html");
    }

    private boolean openCamera() {
        Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
        i.putExtra(MediaStore.EXTRA_OUTPUT, PhotoProvider.CAPTURE);
        i.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
        PhotoProvider.file(this).delete();
        try { startActivityForResult(i, REQ_CAMERA); return true; } catch (ActivityNotFoundException e) { return false; }
    }

    private boolean openGallery() {
        Intent i = new Intent(Intent.ACTION_GET_CONTENT);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        i.setType("image/*");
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
            if (req == REQ_CAMERA && PhotoProvider.file(this).length() > 0) result = new Uri[] { PhotoProvider.CAPTURE };
            else if (req == REQ_GALLERY && data != null && data.getData() != null) result = new Uri[] { data.getData() };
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

    class Bridge {
        @JavascriptInterface public void savePng(final String base64, final String name) {
            final byte[] png;
            try { png = Base64.decode(base64, Base64.DEFAULT); } catch (IllegalArgumentException e) { return; }
            final String safe = name.replaceAll("[^A-Za-z0-9_.-]", "_");
            runOnUiThread(new Runnable() { public void run() { MainActivity.this.savePng(png, safe); } });
        }
    }

    @Override public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack(); else super.onBackPressed();
    }

    @Override protected void onDestroy() {
        if (server != null) server.close();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
