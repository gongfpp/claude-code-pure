#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
WEB_DIST="$PROJECT_ROOT/web/dist"
ASSETS_WWW="$SCRIPT_DIR/app/src/main/assets/www"
KEYSTORE_PATH="$SCRIPT_DIR/release-local.keystore"
RELEASES_DIR="$PROJECT_ROOT/releases"
OUTPUT_APK="$RELEASES_DIR/Claude-Code-Pure-Android.apk"

# 1. Toolchain setup
if [[ -d "/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home" ]]; then
  export JAVA_HOME="/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home"
fi
export PATH="${JAVA_HOME:+$JAVA_HOME/bin:}/opt/homebrew/bin:$PATH"
export ANDROID_HOME="${ANDROID_HOME:-/Users/mass/Library/Android/sdk}"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export GRADLE_USER_HOME="${GRADLE_USER_HOME:-$HOME/.gradle}"

AAPT2="$ANDROID_HOME/build-tools/35.0.0/aapt2"
APKSIGNER="$ANDROID_HOME/build-tools/35.0.0/apksigner"

echo "==> [1/5] Syncing web/dist -> android/app/src/main/assets/www"
if [[ ! -f "$WEB_DIST/index.html" ]]; then
  echo "ERROR: $WEB_DIST/index.html not found. Build web/ first." >&2
  exit 1
fi
rm -rf "$ASSETS_WWW"
mkdir -p "$ASSETS_WWW"
cp -R "$WEB_DIST/"* "$ASSETS_WWW/"

echo "==> [2/5] Ensuring local release keystore exists"
if [[ ! -f "$KEYSTORE_PATH" ]]; then
  keytool -genkeypair -v \
    -keystore "$KEYSTORE_PATH" \
    -storetype PKCS12 \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -alias claude-telemetry \
    -storepass claude-code-pure-local \
    -keypass claude-code-pure-local \
    -dname "CN=Claude Code Pure Local, OU=Claude Code Pure, O=Zero Bytes Uploaded, L=Localhost, S=Offline, C=XX"
fi

echo "==> [3/5] Writing android/local.properties"
printf 'sdk.dir=%s\n' "$ANDROID_HOME" > "$SCRIPT_DIR/local.properties"

echo "==> [4/5] Building signed Release APK with Gradle"
cd "$SCRIPT_DIR"
gradle assembleRelease --no-daemon -Dorg.gradle.native=false

BUILT_APK="$SCRIPT_DIR/app/build/outputs/apk/release/app-release.apk"
if [[ ! -f "$BUILT_APK" ]]; then
  echo "ERROR: Release APK not found at $BUILT_APK" >&2
  exit 1
fi

mkdir -p "$RELEASES_DIR"
cp "$BUILT_APK" "$OUTPUT_APK"
echo "    Copied to: $OUTPUT_APK ($(du -h "$OUTPUT_APK" | awk '{print $1}'))"

echo "==> [5/5] Verifying APK signature & zero-INTERNET permission"
if [[ -x "$APKSIGNER" ]]; then
  "$APKSIGNER" verify --verbose "$OUTPUT_APK"
else
  echo "WARNING: apksigner not found at $APKSIGNER" >&2
fi

if [[ -x "$AAPT2" ]]; then
  PERMS_OUTPUT="$("$AAPT2" dump permissions "$OUTPUT_APK")"
  echo "$PERMS_OUTPUT"
  if echo "$PERMS_OUTPUT" | grep -q "android.permission.INTERNET"; then
    echo "FATAL: android.permission.INTERNET detected in APK! Failing build." >&2
    exit 1
  fi
  echo "PASS: Verified zero android.permission.INTERNET in $OUTPUT_APK"
else
  echo "ERROR: aapt2 not found at $AAPT2" >&2
  exit 1
fi
