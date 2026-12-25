package com.ethemguenes.satzheft;

import android.content.Context;
import android.net.ConnectivityManager;
import android.webkit.JavascriptInterface;
import java.util.concurrent.atomic.AtomicInteger;
import org.json.JSONObject;

/**
 * Hafif sürüm: Ayarlar → "Bütün sesleri indir". Sayfa (index.html) ses dosyalarının listesini verir (setList);
 * indirme 4 iş parçacığıyla arka planda yürür, dosyalar AssetServer'ın telefondaki ses klasörüne kaydedilir.
 * Telefonda olan dosyalar atlanır, böylece yarıda kalan indirme kaldığı yerden sürer. Arka arkaya 20 dosya
 * inemezse (internet yok) durur. Sayfa ilerlemeyi status() ile okur.
 */
class SesIndirici {
    private static final int WORKERS = 4, MAX_STREAK = 20;
    private final Context ctx;
    private final AssetServer server;
    private volatile String[] list = new String[0];
    private volatile boolean running, stop, offline;
    private final AtomicInteger have = new AtomicInteger(), failed = new AtomicInteger();

    SesIndirici(Context ctx, AssetServer server) { this.ctx = ctx.getApplicationContext(); this.server = server; }

    private void recount() {
        int n = 0;
        for (String p : list) if (server.hasAudio(p)) n++;
        have.set(n);
    }

    @JavascriptInterface public boolean light() { return server.isLight(); }

    /** Ses yolları, satır başına bir tane (ses/conrad/0001.mp3 …). İndirme sürerken değiştirilmez. */
    @JavascriptInterface public synchronized void setList(String paths) {
        if (running || paths == null) return;
        java.util.ArrayList<String> a = new java.util.ArrayList<String>();
        for (String p : paths.split("\n")) { p = p.trim(); if (server.audioFile(p) != null) a.add(p); }
        list = a.toArray(new String[0]);
        recount();
    }

    @JavascriptInterface public String status() {
        if (!running) recount();
        try {
            JSONObject o = new JSONObject();
            o.put("total", list.length);
            o.put("have", have.get());
            o.put("failed", failed.get());
            o.put("running", running);
            o.put("offline", offline);
            o.put("metered", metered());
            return o.toString();
        } catch (Exception e) { return "{}"; }
    }

    @JavascriptInterface public boolean metered() {
        try {
            ConnectivityManager cm = (ConnectivityManager) ctx.getSystemService(Context.CONNECTIVITY_SERVICE);
            return cm != null && cm.isActiveNetworkMetered();
        } catch (Exception e) { return false; }
    }

    @JavascriptInterface public synchronized void start() {
        if (running || !server.isLight()) return;
        final String[] l = list;
        running = true; stop = false; offline = false; failed.set(0);
        recount();
        final AtomicInteger next = new AtomicInteger(), alive = new AtomicInteger(WORKERS), streak = new AtomicInteger();
        for (int t = 0; t < WORKERS; t++) {
            Thread th = new Thread(new Runnable() { public void run() {
                try {
                    while (!stop) {
                        int i = next.getAndIncrement();
                        if (i >= l.length) break;
                        String p = l[i];
                        if (server.hasAudio(p)) continue;
                        if (server.fetchAudio(p)) { have.incrementAndGet(); streak.set(0); }
                        else {
                            failed.incrementAndGet();
                            if (streak.incrementAndGet() >= MAX_STREAK) { offline = true; stop = true; }
                        }
                    }
                } finally {
                    if (alive.decrementAndGet() == 0) running = false;
                }
            } });
            th.setDaemon(true);
            th.start();
        }
    }

    @JavascriptInterface public void cancel() { stop = true; }
}
