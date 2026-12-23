package com.ethemguenes.barkod;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import java.io.File;
import java.io.FileNotFoundException;
import java.util.List;

/**
 * Uygulamanın dosyalarını başka uygulamalara verir:
 * /cap/NAME.jpg   kamera uygulamasının çektiği fotoğrafı yazdığı geçici dosya (galeriye düşmez)
 * /rec/ID/FILE    teslim kaydı fotoğrafı (paylaşırken; yalnız okunur)
 */
public class PhotoProvider extends ContentProvider {
    static final String AUTH = "com.ethemguenes.barkod.photo";

    static Uri capture(String name) { return Uri.parse("content://" + AUTH + "/cap/" + name); }
    static Uri record(String id, String file) { return Uri.parse("content://" + AUTH + "/rec/" + id + "/" + file); }

    static File capFile(Context c, String name) { return new File(c.getCacheDir(), name); }

    private File resolve(Uri uri) throws FileNotFoundException {
        List<String> p = uri.getPathSegments();
        if (p.size() == 2 && p.get(0).equals("cap") && Records.safe(p.get(1))) return capFile(getContext(), p.get(1));
        if (p.size() == 3 && p.get(0).equals("rec") && Records.safe(p.get(1)) && Records.safe(p.get(2)) && p.get(2).endsWith(".jpg"))
            return new File(Records.dir(getContext(), p.get(1)), p.get(2));
        throw new FileNotFoundException(uri.toString());
    }

    @Override public boolean onCreate() { return true; }

    @Override public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        File f = resolve(uri);
        boolean rec = uri.getPathSegments().get(0).equals("rec");
        int m = rec ? ParcelFileDescriptor.MODE_READ_ONLY : ParcelFileDescriptor.parseMode(mode);
        return ParcelFileDescriptor.open(f, m);
    }

    @Override public String getType(Uri uri) { return "image/jpeg"; }

    @Override public Cursor query(Uri uri, String[] projection, String sel, String[] args, String sort) {
        File f;
        try { f = resolve(uri); } catch (FileNotFoundException e) { return null; }
        MatrixCursor m = new MatrixCursor(new String[] { "_display_name", "_size" });
        m.addRow(new Object[] { f.getName(), f.length() });
        return m;
    }

    @Override public Uri insert(Uri uri, ContentValues v) { return null; }
    @Override public int delete(Uri uri, String s, String[] a) { return 0; }
    @Override public int update(Uri uri, ContentValues v, String s, String[] a) { return 0; }
}
