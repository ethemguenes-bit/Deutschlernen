#!/bin/sh
# Sosyal Kasa Android uygulamasını derler: sosyal-android/build/Sosyal-Kasa.apk
# Gerekenler (Ubuntu): android-sdk-platform-23 aapt apksigner dalvik-exchange zipalign, JDK
# İmza: KASA_KEYSTORE=dosya.jks KASA_KEYPASS=şifre. Anahtar bu (herkese açık) depoya KONMAZ.
# Güncellemeler aynı anahtarla imzalanmalı; yoksa kurulu uygulamanın üzerine kurulamaz.
# Yeni sürümde AndroidManifest.xml içindeki versionCode ve versionName yükseltilir.
set -e
cd "$(dirname "$0")"
: "${KASA_KEYSTORE:?KASA_KEYSTORE gerekli}" "${KASA_KEYPASS:?KASA_KEYPASS gerekli}"
SDK=/usr/lib/android-sdk; JAR=$SDK/platforms/android-23/android.jar
rm -rf build && mkdir -p build/classes build/assets/web/ocr build/assets/web/barkod-ocr
cp ../sosyal/index.html ../sosyal/icon-192.png build/assets/web/
# yazı okuyucu (görselden ekle)
cp ../sosyal/ocr/*.js build/assets/web/ocr/
cp ../barkod/ocr/* build/assets/web/barkod-ocr/
aapt package -f -M AndroidManifest.xml -S res -A build/assets -I "$JAR" -F build/unsigned.apk
javac -source 8 -target 8 -nowarn -encoding UTF-8 -bootclasspath "$JAR" -cp "$JAR" -d build/classes -sourcepath stubs src/com/ethemguenes/sosyalkasa/*.java
rm -rf build/classes/android # yalnız derleme için gereken taslak sınıflar
java -jar $SDK/build-tools/debian/lib/dx.jar --dex --min-sdk-version=24 --output=build/classes.dex build/classes
(cd build && zip -q unsigned.apk classes.dex)
zipalign -f -p 4 build/unsigned.apk build/aligned.apk
apksigner sign --ks "$KASA_KEYSTORE" --ks-pass env:KASA_KEYPASS --ks-key-alias kasa --out build/Sosyal-Kasa.apk build/aligned.apk
apksigner verify --print-certs build/Sosyal-Kasa.apk | head -2
ls -la build/Sosyal-Kasa.apk
