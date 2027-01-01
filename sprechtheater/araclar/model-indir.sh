#!/bin/sh
# Cihazda çalışan Almanca konuşma tanıma modelini indirir (Vosk small-de 0.15, Apache 2.0, 46 MB).
set -eu
cd "$(dirname "$0")/.."
DEST=feature/src/main/assets/vosk-de
SHA=b7e53c90b1f0a38456f4cd62b366ecd58803cd97cd42b06438e2c131713d5e43
[ -f "$DEST/am/final.mdl" ] && { echo "Model zaten var: $DEST"; exit 0; }
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
for U in https://alphacephei.com/vosk/models/vosk-model-small-de-0.15.zip \
         https://huggingface.co/rhasspy/vosk-models/resolve/main/de/vosk-model-small-de-0.15.zip; do
  curl -fL --retry 3 -o "$TMP/m.zip" "$U" && break
done
echo "$SHA  $TMP/m.zip" | sha256sum -c -
unzip -q "$TMP/m.zip" -d "$TMP"
mkdir -p "$(dirname "$DEST")"; mv "$TMP/vosk-model-small-de-0.15" "$DEST"
echo "Hazır: $DEST"
