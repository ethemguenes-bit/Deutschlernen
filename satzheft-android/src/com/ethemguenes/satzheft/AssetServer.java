package com.ethemguenes.satzheft;

import android.content.res.AssetManager;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URLDecoder;

/** Satzheft sayfalarını yalnız bu telefondan (127.0.0.1) erişilen küçük bir sunucuyla verir. */
class AssetServer extends Thread {
    private final AssetManager assets;
    /** Hafif sürüm: APK'da olmayan ses dosyaları bu adresten bir kez indirilir ve cache klasöründe saklanır. Tam sürümde null. */
    private final String remote;
    private final java.io.File cache;
    private final ServerSocket server;
    /** Sabit adres: ilerleme (localStorage) her açılışta aynı yerde kalsın. */
    static final int PORT = 47835;

    AssetServer(AssetManager assets, java.io.File cache) throws IOException {
        this.assets = assets;
        this.cache = cache;
        String r = null;
        try { InputStream in = assets.open("remote.txt"); r = new String(readAll(in), "UTF-8").trim(); in.close(); } catch (IOException none) { r = null; }
        this.remote = r == null || r.isEmpty() ? null : r;
        ServerSocket s;
        try { s = new ServerSocket(PORT, 50, InetAddress.getByName("127.0.0.1")); }
        catch (IOException busy) { s = new ServerSocket(0, 50, InetAddress.getByName("127.0.0.1")); }
        this.server = s;
        setDaemon(true);
    }

    int port() { return server.getLocalPort(); }

    /** Hafif sürüm mü (sesler APK'da değil)? */
    boolean isLight() { return remote != null; }

    private static byte[] readAll(InputStream a) throws IOException {
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        byte[] b = new byte[65536]; int r;
        while ((r = a.read(b)) != -1) buf.write(b, 0, r);
        return buf.toByteArray();
    }

    /** Ses dosyasının telefondaki kopyası; geçerli bir ses yolu değilse null. */
    java.io.File audioFile(String path) {
        if (path == null || !path.startsWith("ses/") || !path.endsWith(".mp3") || path.contains("..") || !path.matches("[A-Za-z0-9_./-]+")) return null;
        return new java.io.File(cache, path);
    }

    /** Ses dosyası telefonda var mı (hafif sürümde indirilmiş kopya)? */
    boolean hasAudio(String path) { java.io.File f = audioFile(path); return f != null && f.isFile() && f.length() > 0; }

    /** "Bütün sesleri indir" için: dosya telefonda yoksa siteden indirip kaydeder. Telefonda varsa ya da indirildiyse true. */
    boolean fetchAudio(String path) { return hasAudio(path) || remoteAudio(path) != null; }

    /** Hafif sürüm: ses/… dosyasını önce telefondaki kopyadan, yoksa siteden alır (8 sn zaman aşımı). Bulunamazsa null; sayfa telefonun sesine geçer. */
    private byte[] remoteAudio(String path) {
        java.io.File f = remote == null ? null : audioFile(path);
        if (f == null) return null;
        try {
            if (f.isFile() && f.length() > 0) { InputStream in = new java.io.FileInputStream(f); byte[] b = readAll(in); in.close(); return b; }
            java.net.HttpURLConnection c = (java.net.HttpURLConnection) new java.net.URL(remote + path).openConnection();
            c.setConnectTimeout(8000); c.setReadTimeout(8000);
            if (c.getResponseCode() != 200) { c.disconnect(); return null; }
            InputStream in = c.getInputStream(); byte[] b = readAll(in); in.close(); c.disconnect();
            if (b.length == 0) return null;
            f.getParentFile().mkdirs();
            java.io.File tmp = new java.io.File(f.getPath() + ".part");
            java.io.FileOutputStream o = new java.io.FileOutputStream(tmp); o.write(b); o.close();
            tmp.renameTo(f);
            return b;
        } catch (Exception e) { return null; }
    }

    @Override public void run() {
        while (!server.isClosed()) {
            try {
                final Socket s = server.accept();
                Thread t = new Thread(new Runnable() { public void run() { handle(s); } });
                t.setDaemon(true);
                t.start();
            } catch (IOException e) {
                return;
            }
        }
    }

    void close() { try { server.close(); } catch (IOException ignored) {} }

    private static String type(String p) {
        if (p.endsWith(".html")) return "text/html; charset=utf-8";
        if (p.endsWith(".js")) return "application/javascript; charset=utf-8";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".jpg")) return "image/jpeg";
        if (p.endsWith(".json") || p.endsWith(".webmanifest")) return "application/json";
        if (p.endsWith(".txt")) return "text/plain; charset=utf-8";
        if (p.endsWith(".wasm")) return "application/wasm";
        if (p.endsWith(".mp3")) return "audio/mpeg";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".webp")) return "image/webp";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".css")) return "text/css; charset=utf-8";
        return "application/octet-stream";
    }

    private void handle(Socket s) {
        try {
            InputStream in = new java.io.BufferedInputStream(s.getInputStream());
            // istek satırı ve başlıklar: boş satıra kadar oku (en çok 16 KB)
            StringBuilder req = new StringBuilder();
            int c;
            while ((c = in.read()) != -1 && req.length() < 16384) {
                req.append((char) c);
                int n = req.length();
                if (n >= 4 && req.substring(n - 4).equals("\r\n\r\n")) break;
                if (n >= 2 && req.substring(n - 2).equals("\n\n")) break;
            }
            int eol = req.indexOf("\n");
            String line = eol >= 0 ? req.substring(0, eol) : req.toString();
            String[] parts = line.trim().split(" ");
            OutputStream out = s.getOutputStream();
            if (parts.length < 2 || !(parts[0].equals("GET") || parts[0].equals("HEAD"))) {
                out.write("HTTP/1.1 405 Method Not Allowed\r\nContent-Length: 0\r\nConnection: close\r\n\r\n".getBytes("UTF-8"));
                out.flush(); s.close(); return;
            }
            String path = parts[1];
            int q = path.indexOf('?'); if (q >= 0) path = path.substring(0, q);
            int h = path.indexOf('#'); if (h >= 0) path = path.substring(0, h);
            path = URLDecoder.decode(path, "UTF-8");
            if (path.endsWith("/")) path += "index.html";
            while (path.startsWith("/")) path = path.substring(1);
            byte[] body = null;
            if (!path.contains("..")) {
                try {
                    InputStream a = assets.open("web/" + path);
                    body = readAll(a);
                    a.close();
                } catch (IOException notFound) { body = remoteAudio(path); }
            }
            if (body == null) {
                out.write("HTTP/1.1 404 Not Found\r\nContent-Length: 0\r\nConnection: close\r\n\r\n".getBytes("UTF-8"));
            } else {
                String head = "HTTP/1.1 200 OK\r\nContent-Type: " + type(path) + "\r\nContent-Length: " + body.length
                        + "\r\nCache-Control: no-cache\r\nConnection: close\r\n\r\n";
                out.write(head.getBytes("UTF-8"));
                if (parts[0].equals("GET")) out.write(body);
            }
            out.flush();
            s.close();
        } catch (IOException e) {
            try { s.close(); } catch (IOException ignored) {}
        }
    }
}
