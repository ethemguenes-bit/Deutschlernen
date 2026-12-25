#!/bin/sh
# Satzheft Android uygulamasını (internetsiz paket) derler: satzheft-android/Satzheft-vNNN.apk
# Gerekenler (Ubuntu): android-sdk-platform-23 aapt apksigner dalvik-exchange zipalign, JDK, python3
# İmza anahtarı: SATZ_KEYSTORE (varsayılan ~/.satzheft-release.jks; yoksa oluşturulur).
# Aynı anahtarla imzalanmayan yeni sürüm eskisinin üzerine kurulamaz; anahtarı sakla, depoya koyma.
set -e
cd "$(dirname "$0")"
SRC=$(cd .. && pwd)
V=$(sed -n "s/.*VERSION = '[^']*-v\([0-9]*\)'.*/\1/p" "$SRC/sw.js" | head -1)
[ -n "$V" ] || { echo "sw.js içinde sürüm bulunamadı"; exit 1; }
SDK=/usr/lib/android-sdk
JAR=$SDK/platforms/android-23/android.jar
BT=$SDK/build-tools/debian
rm -rf build && mkdir -p build/classes build/assets/web build/gen
# sayfalar: uygulamanın çalışırken kullandığı dosyalar (service worker hariç)
cp "$SRC"/index.html "$SRC"/rehber.html "$SRC"/manifest.webmanifest build/assets/web/
for f in "$SRC"/*.js; do case "$(basename "$f")" in sw.js) ;; *) cp "$f" build/assets/web/ ;; esac; done
for d in rehber ses img fonts icons hikaye-pilot; do cp -R "$SRC/$d" build/assets/web/; done
cp android-tts.js build/assets/web/
# köprüyü her sayfanın ilk betiği yap
for p in index.html rehber.html; do
  python3 - "build/assets/web/$p" <<'PY'
import sys,re
p=sys.argv[1]; t=open(p,encoding='utf-8').read()
t,n=re.subn(r'(<head[^>]*>)', r'\1\n<script src="android-tts.js"></script>', t, count=1)
assert n==1, p
open(p,'w',encoding='utf-8').write(t)
PY
done
aapt package -f --version-code "$V" --version-name "$V" -M AndroidManifest.xml -S res -A build/assets -I "$JAR" -J build/gen -F build/unsigned.apk
javac -source 8 -target 8 -nowarn -encoding UTF-8 -bootclasspath "$JAR" -cp "$JAR" -d build/classes $(find build/gen -name R.java) src/com/ethemguenes/satzheft/*.java
java -jar $BT/lib/dx.jar --dex --min-sdk-version=24 --output=build/classes.dex build/classes
(cd build && zip -q unsigned.apk classes.dex)
zipalign -f -p 4 build/unsigned.apk build/aligned.apk
KS=${SATZ_KEYSTORE:-$HOME/.satzheft-release.jks}
[ -f "$KS" ] || keytool -genkeypair -keystore "$KS" -storepass satzheft-key -keypass satzheft-key -alias satzheft -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Satzheft" >/dev/null 2>&1
apksigner sign --ks "$KS" --ks-pass pass:satzheft-key --key-pass pass:satzheft-key --ks-key-alias satzheft --out "Satzheft-v$V.apk" build/aligned.apk
apksigner verify --print-certs "Satzheft-v$V.apk" | head -2
ls -la "Satzheft-v$V.apk"
