#!/bin/sh
# Hafif ve tam APK'yı derler ve GitHub'da "satzheft-apk-vNNN" sürümü (release) olarak yayınlar.
# Kurulu uygulamalar en çok 12 saatte bir bu sürümlere bakar; daha yenisini görünce "Yeni sürüm var" diye sorar.
# Gerekenler: build.sh'nin araçları + gh (GitHub girişi yapılmış). Aynı sürüm numarası ikinci kez yayınlanmaz.
# Normalde bunu GitHub Actions çalıştırır (.github/workflows/apk.yml): sürüm yükseltip main'e birleştirmek yeter.
# Elle çalıştırırken imza şifresini ver: SATZ_IMZA_SIFRE=… sh yayinla.sh
set -e
cd "$(dirname "$0")"
REPO=${SATZ_REPO:-ethemguenes-bit/Deutschlernen}
V=$(sed -n "s/.*VERSION = '[^']*-v\([0-9]*\)'.*/\1/p" ../sw.js | head -1)
TAG="satzheft-apk-v$V"
if gh api "repos/$REPO/releases/tags/$TAG" >/dev/null 2>&1; then echo "$TAG zaten yayınlanmış; önce sürümü yükselt (tools/surum_yukselt.js)"; exit 1; fi
sh ./build.sh ikisi
NOTE="Satzheft Android v$V.

- Satzheft-v$V-hafif.apk: küçük dosya; kelime ve cümle sesleri ilk dinlemede indirilir.
- Satzheft-v$V-tam.apk: bütün sesler içinde, internetsiz.

Kurulu uygulamanın üzerine kurulur; ilerleme korunur. Telefon bilinmeyen kaynaktan yükleme izni ister."
ID=$(gh api "repos/$REPO/releases" -f tag_name="$TAG" -f target_commitish=main -f name="Satzheft APK v$V" -f body="$NOTE" --jq .id) || {
  echo "Sürüm GitHub'da oluşturulamadı. Elle yayınla: https://github.com/$REPO/releases/new"
  echo "  Etiket (tag): $TAG   Başlık: Satzheft APK v$V"
  echo "  Dosyalar: satzheft-android/Satzheft-v$V-hafif.apk ve satzheft-android/Satzheft-v$V-tam.apk"
  exit 1; }
for f in "Satzheft-v$V-hafif.apk" "Satzheft-v$V-tam.apk"; do
  gh api "https://uploads.github.com/repos/$REPO/releases/$ID/assets?name=$f" -H "Content-Type: application/vnd.android.package-archive" --input "$f" --jq '.name + " " + (.size|tostring)'
done
gh api "repos/$REPO/releases/$ID" --jq .html_url
