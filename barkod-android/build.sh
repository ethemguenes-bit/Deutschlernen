#!/bin/sh
# Barkod Android uygulamasını derler: barkod-android/Barkod.apk
# Gerekenler (Ubuntu): android-sdk-platform-23 aapt apksigner dalvik-exchange zipalign, JDK
set -e
cd "$(dirname "$0")"
SDK=/usr/lib/android-sdk
JAR=$SDK/platforms/android-23/android.jar
BT=$SDK/build-tools/debian
rm -rf build && mkdir -p build/classes build/assets/web build/gen
# sayfa: ../barkod klasörü (service worker ve tarayıcı dosyaları hariç)
cp -R ../barkod/. build/assets/web/
rm -f build/assets/web/sw.js build/assets/web/manifest.webmanifest
aapt package -f -M AndroidManifest.xml -S res -A build/assets -I "$JAR" -J build/gen -F build/unsigned.apk
javac -source 8 -target 8 -nowarn -encoding UTF-8 -bootclasspath "$JAR" -cp "$JAR" -d build/classes $(find build/gen -name R.java) src/com/ethemguenes/barkod/*.java
java -jar $BT/lib/dx.jar --dex --min-sdk-version=24 --output=build/classes.dex build/classes
(cd build && zip -q unsigned.apk classes.dex)
zipalign -f -p 4 build/unsigned.apk build/aligned.apk
KS=${BARKOD_KEYSTORE:-$HOME/.barkod-release.jks}
[ -f "$KS" ] || keytool -genkeypair -keystore "$KS" -storepass barkod-key -keypass barkod-key -alias barkod -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Barkod" >/dev/null 2>&1
apksigner sign --ks "$KS" --ks-pass pass:barkod-key --key-pass pass:barkod-key --ks-key-alias barkod --out Barkod.apk build/aligned.apk
apksigner verify --print-certs Barkod.apk | head -2
ls -la Barkod.apk
