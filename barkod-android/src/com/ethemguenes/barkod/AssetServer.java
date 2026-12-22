package com.ethemguenes.barkod;

import android.content.res.AssetManager;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URLDecoder;

/** Uygulamanın içindeki sayfayı yalnız bu telefondan (127.0.0.1) erişilen küçük bir sunucuyla verir. */
class AssetServer extends Thread {
    private final AssetManager assets;
    private final java.io.File records;
    private final ServerSocket server;
    /** Sabit adres: sayfanın tarayıcı verileri (yazı okuyucunun önbelleği) her açılışta aynı yerde kalsın. */
    static final int PORT = 47813;

    AssetServer(AssetManager assets, java.io.File records) throws IOException {
        this.assets = assets;
        this.records = records;
        ServerSocket s;
        try { s = new ServerSocket(PORT, 50, InetAddress.getByName("127.0.0.1")); }
        catch (IOException busy) { s = new ServerSocket(0, 50, InetAddress.getByName("127.0.0.1")); }
        this.server = s;
        setDaemon(true);
    }

    int port() { return server.getLocalPort(); }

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
                    InputStream a;
                    String[] seg = path.split("/");
                    if (seg.length == 3 && seg[0].equals("rec")) {
                        if (!Records.safe(seg[1]) || !Records.safe(seg[2]) || seg[2].equals("record.json")) throw new IOException("no");
                        a = new java.io.FileInputStream(new java.io.File(new java.io.File(records, seg[1]), seg[2]));
                    } else {
                        a = assets.open("web/" + path);
                    }
                    ByteArrayOutputStream buf = new ByteArrayOutputStream();
                    byte[] b = new byte[65536]; int r;
                    while ((r = a.read(b)) != -1) buf.write(b, 0, r);
                    a.close();
                    body = buf.toByteArray();
                } catch (IOException notFound) { body = null; }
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
