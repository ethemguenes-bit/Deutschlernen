package com.ethemguenes.barkod;

import android.content.Context;
import android.util.Base64;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.Random;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Teslim kayıtları: files/records/ID/record.json ve p1.jpg, p2.jpg … 60 gün sonra silinir. */
final class Records {
    static final long KEEP_MS = 60L * 24 * 60 * 60 * 1000;
    private static final Random RND = new Random();

    private Records() {}

    static boolean safe(String s) { return s != null && s.matches("[A-Za-z0-9_.-]{1,80}") && !s.contains(".."); }

    static File root(Context c) { File d = new File(c.getFilesDir(), "records"); d.mkdirs(); return d; }

    static File dir(Context c, String id) { return new File(root(c), id); }

    static synchronized String save(Context c, String json) throws JSONException, IOException {
        JSONObject in = new JSONObject(json);
        JSONArray pk = in.getJSONArray("packages"), ph = in.getJSONArray("photos");
        if (pk.length() < 1 || pk.length() > 5 || ph.length() < 1 || ph.length() > 10) throw new JSONException("limits");
        long created = in.optLong("created", System.currentTimeMillis());
        String id = new SimpleDateFormat("yyyyMMdd-HHmmss", Locale.US).format(new Date(created))
                + "-" + Integer.toString(1000 + RND.nextInt(9000));
        File d = dir(c, id);
        if (!d.mkdirs()) throw new IOException("mkdir");
        try {
            JSONArray names = new JSONArray(), srcs = new JSONArray();
            for (int i = 0; i < ph.length(); i++) {
                JSONObject p = ph.getJSONObject(i);
                byte[] jpg = Base64.decode(p.getString("b64"), Base64.DEFAULT);
                String name = "p" + (i + 1) + ".jpg";
                FileOutputStream o = new FileOutputStream(new File(d, name));
                try { o.write(jpg); } finally { o.close(); }
                names.put(name);
                srcs.put(p.optString("src", ""));
            }
            JSONObject rec = new JSONObject();
            rec.put("created", created);
            rec.put("title", in.optString("title", ""));
            rec.put("savedAt", System.currentTimeMillis());
            String ds = in.optString("dateSource", "otomatik");
            rec.put("dateSource", ds.equals("elle") || ds.equals("foto") ? ds : "otomatik");
            rec.put("packages", pk);
            JSONArray leit = in.optJSONArray("leit"), lo = new JSONArray();
            for (int i = 0; i < pk.length(); i++) lo.put(leit != null ? leit.optString(i, "") : "");
            rec.put("leit", lo);
            rec.put("who", in.optString("who", ""));
            rec.put("name", in.optString("name", ""));
            rec.put("note", in.optString("note", ""));
            rec.put("photos", names);
            rec.put("sources", srcs);
            FileOutputStream o = new FileOutputStream(new File(d, "record.json"));
            try { o.write(rec.toString().getBytes("UTF-8")); } finally { o.close(); }
        } catch (IOException | JSONException | IllegalArgumentException e) {
            deleteDir(d);
            throw e instanceof IOException ? (IOException) e : new IOException(e.toString());
        }
        return id;
    }

    static synchronized String list(Context c) {
        purge(c);
        List<JSONObject> out = new ArrayList<>();
        File[] ds = root(c).listFiles();
        if (ds != null) for (File d : ds) {
            try {
                JSONObject r = new JSONObject(read(new File(d, "record.json")));
                r.put("id", d.getName());
                out.add(r);
            } catch (Exception ignored) {}
        }
        Collections.sort(out, new Comparator<JSONObject>() {
            public int compare(JSONObject a, JSONObject b) { return Long.compare(b.optLong("created"), a.optLong("created")); }
        });
        JSONArray arr = new JSONArray();
        for (JSONObject r : out) arr.put(r);
        return arr.toString();
    }

    static JSONObject get(Context c, String id) {
        if (!safe(id)) return null;
        try { return new JSONObject(read(new File(dir(c, id), "record.json"))); } catch (Exception e) { return null; }
    }

    // Yalnız kayıt adı değişir; fotoğraflar ve şeritleri olduğu gibi kalır. Değiştirme anı kayda yazılır.
    static synchronized boolean setTitle(Context c, String id, String title) {
        if (!safe(id) || title == null) return false;
        File j = new File(dir(c, id), "record.json");
        if (!j.isFile()) return false;
        try {
            JSONObject r = new JSONObject(read(j));
            String t = title.trim().replaceAll("\\s+", " ");
            if (t.length() > 120) t = t.substring(0, 120);
            if (t.equals(r.optString("title", ""))) return true;
            r.put("title", t);
            r.put("titleEditedAt", System.currentTimeMillis());
            File tmp = new File(dir(c, id), "record.json.tmp");
            FileOutputStream o = new FileOutputStream(tmp);
            try { o.write(r.toString().getBytes("UTF-8")); o.getFD().sync(); } finally { o.close(); }
            return tmp.renameTo(j);
        } catch (Exception e) { return false; }
    }

    static synchronized void delete(Context c, String id) { if (safe(id)) deleteDir(dir(c, id)); }

    /** 60 günden eski kayıtları ve yarım kalmış klasörleri siler. */
    static synchronized void purge(Context c) {
        long now = System.currentTimeMillis();
        File[] ds = root(c).listFiles();
        if (ds == null) return;
        for (File d : ds) {
            File j = new File(d, "record.json");
            long created;
            try { JSONObject o = new JSONObject(read(j)); created = o.optLong("savedAt", o.optLong("created", d.lastModified())); }
            catch (Exception e) { created = d.lastModified(); if (now - created < 60 * 60 * 1000) continue; created = 0; }
            if (now - created > KEEP_MS) deleteDir(d);
        }
    }

    private static String read(File f) throws IOException {
        FileInputStream in = new FileInputStream(f);
        try {
            byte[] b = new byte[(int) f.length()];
            int off = 0, r;
            while (off < b.length && (r = in.read(b, off, b.length - off)) > 0) off += r;
            return new String(b, 0, off, "UTF-8");
        } finally { in.close(); }
    }

    static void deleteDir(File d) {
        File[] fs = d.listFiles();
        if (fs != null) for (File f : fs) { if (f.isDirectory()) deleteDir(f); else f.delete(); }
        d.delete();
    }
}
