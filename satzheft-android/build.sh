#!/bin/sh
# Satzheft Android uygulamasını derler. İki sürüm:
#   ./build.sh tam    → Satzheft-vNNN-tam.apk    (bütün sesler içinde, internetsiz; varsayılan)
#   ./build.sh hafif  → Satzheft-vNNN-hafif.apk  (kayıtlı sesler içinde değil: ilk dinlemede siteden indirilir ve telefonda saklanır;
#                                                 internet yoksa telefonun Almanca sesi okur)
#   ./build.sh ikisi  → ikisini birden
# İki sürüm aynı paket adını ve anahtarı kullanır: biri diğerinin üzerine kurulabilir, ilerleme korunur.
# Gerekenler (Ubuntu): android-sdk-platform-23 aapt apksigner dalvik-exchange zipalign, JDK, python3, openssl
# İmza anahtarı: imza.jks.enc (bu klasörde, şifreli). Şifresi SATZ_IMZA_SIFRE ortam değişkeninde verilir;
# GitHub'da Actions secret'ı olarak durur ve yayınlamayı .github/workflows/apk.yml yapar.
# Bütün sürümler bu tek anahtarla imzalanmalı: başka anahtarla imzalanan APK kurulu uygulamanın üzerine kurulamaz.
# Yalnız deneme için: SATZ_KEYSTORE=dosya (yoksa oluşturulur). Böyle imzalanan APK'yı yayınlama.
set -e
cd "$(dirname "$0")"
VAR=${1:-tam}
if [ "$VAR" = ikisi ]; then sh ./build.sh tam && sh ./build.sh hafif; exit; fi
case "$VAR" in tam|hafif) ;; *) echo "kullanım: build.sh [tam|hafif|ikisi]"; exit 1 ;; esac
REMOTE=${SATZ_REMOTE:-https://ethemguenes-bit.github.io/Deutschlernen/}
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
# hafif: kayıtlı sesler (ses/…/*.mp3) APK'ya girmez; yerel sunucu onları REMOTE adresinden indirip saklar
if [ "$VAR" = hafif ]; then find build/assets/web/ses -name '*.mp3' -delete; printf '%s' "$REMOTE" > build/assets/remote.txt; fi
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
if [ -n "$SATZ_KEYSTORE" ]; then KS=$SATZ_KEYSTORE
elif [ -n "$SATZ_IMZA_SIFRE" ]; then KS=build/imza.jks; openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -in imza.jks.enc -out "$KS" -pass env:SATZ_IMZA_SIFRE
else echo "İmza şifresi yok: SATZ_IMZA_SIFRE ortam değişkenini ver (deneme için SATZ_KEYSTORE=dosya)."; exit 1; fi
[ -f "$KS" ] || keytool -genkeypair -keystore "$KS" -storepass satzheft-key -keypass satzheft-key -alias satzheft -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Satzheft" >/dev/null 2>&1
apksigner sign --ks "$KS" --ks-pass pass:satzheft-key --key-pass pass:satzheft-key --ks-key-alias satzheft --out "Satzheft-v$V-$VAR.apk" build/aligned.apk
rm -f build/imza.jks
apksigner verify --print-certs "Satzheft-v$V-$VAR.apk" | head -2
ls -la "Satzheft-v$V-$VAR.apk"
