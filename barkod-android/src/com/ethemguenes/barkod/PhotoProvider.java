package com.ethemguenes.barkod;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import java.io.File;
import java.io.FileNotFoundException;

/** Kamera uygulamasının çektiği fotoğrafı yazdığı geçici dosya (galeriye düşmez). */
public class PhotoProvider extends ContentProvider {
    static final Uri CAPTURE = Uri.parse("content://com.ethemguenes.barkod.photo/capture.jpg");

    static File file(android.content.Context c) { return new File(c.getCacheDir(), "capture.jpg"); }

    @Override public boolean onCreate() { return true; }

    @Override public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        return ParcelFileDescriptor.open(file(getContext()), ParcelFileDescriptor.parseMode(mode));
    }

    @Override public String getType(Uri uri) { return "image/jpeg"; }

    @Override public Cursor query(Uri uri, String[] projection, String sel, String[] args, String sort) {
        MatrixCursor m = new MatrixCursor(new String[] { "_display_name", "_size" });
        m.addRow(new Object[] { "barkod.jpg", file(getContext()).length() });
        return m;
    }

    @Override public Uri insert(Uri uri, ContentValues v) { return null; }
    @Override public int delete(Uri uri, String s, String[] a) { return 0; }
    @Override public int update(Uri uri, ContentValues v, String s, String[] a) { return 0; }
}
