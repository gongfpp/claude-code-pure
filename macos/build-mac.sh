#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
WEB_DIST="$PROJECT_ROOT/web/dist"
BUILD_DIR="$SCRIPT_DIR/build"
APP_NAME="Claude Telemetry"
APP_DIR="$BUILD_DIR/${APP_NAME}.app"
DMG_STAGE="$BUILD_DIR/dmg-stage"
RELEASES_DIR="$PROJECT_ROOT/releases"
DMG_OUT="$RELEASES_DIR/Claude-Telemetry-macOS.dmg"

if [[ ! -f "$WEB_DIST/index.html" ]]; then
  echo "ERROR: $WEB_DIST/index.html not found. Please build web/dist first." >&2
  exit 1
fi

echo "==> Cleaning previous build artifacts..."
rm -rf "$APP_DIR" "$DMG_STAGE" "$BUILD_DIR/AppIcon.iconset"
mkdir -p "$APP_DIR/Contents/MacOS" "$APP_DIR/Contents/Resources/www" "$RELEASES_DIR"

echo "==> Copying offline frontend bundle (web/dist -> Contents/Resources/www)..."
cp -R "$WEB_DIST/." "$APP_DIR/Contents/Resources/www/"

echo "==> Generating AppIcon.icns..."
swift "$SCRIPT_DIR/generate-icon.swift" "$BUILD_DIR/AppIcon.iconset" "$APP_DIR/Contents/Resources/AppIcon.icns"
iconutil -c icns "$BUILD_DIR/AppIcon.iconset" -o "$APP_DIR/Contents/Resources/AppIcon.icns" 2>/dev/null || echo "    Using direct Swift ICNS container (iconutil unavailable in sandbox)"

echo "==> Writing Info.plist..."
cat > "$APP_DIR/Contents/Info.plist" << 'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleDevelopmentRegion</key>
    <string>en</string>
    <key>CFBundleDisplayName</key>
    <string>Claude Telemetry</string>
    <key>CFBundleExecutable</key>
    <string>ClaudeTelemetry</string>
    <key>CFBundleIconFile</key>
    <string>AppIcon</string>
    <key>CFBundleIdentifier</key>
    <string>com.gongfpp.claudetelemetry</string>
    <key>CFBundleInfoDictionaryVersion</key>
    <string>6.0</string>
    <key>CFBundleName</key>
    <string>Claude Telemetry</string>
    <key>CFBundlePackageType</key>
    <string>APPL</string>
    <key>CFBundleShortVersionString</key>
    <string>2.1.36</string>
    <key>CFBundleVersion</key>
    <string>136</string>
    <key>LSMinimumSystemVersion</key>
    <string>13.0</string>
    <key>NSHighResolutionCapable</key>
    <true/>
    <key>NSPrincipalClass</key>
    <string>NSApplication</string>
    <key>NSRequiresAquaSystemAppearance</key>
    <false/>
</dict>
</plist>
EOF

echo "==> Compiling Swift native client..."
swiftc -O \
  -framework AppKit \
  -framework WebKit \
  -framework Foundation \
  -framework CoreGraphics \
  "$SCRIPT_DIR/Sources/NativeProbe.swift" \
  "$SCRIPT_DIR/Sources/LocalSchemeHandler.swift" \
  "$SCRIPT_DIR/Sources/AppDelegate.swift" \
  "$SCRIPT_DIR/Sources/main.swift" \
  -o "$APP_DIR/Contents/MacOS/ClaudeTelemetry"

chmod +x "$APP_DIR/Contents/MacOS/ClaudeTelemetry"

echo "==> Ad-hoc code signing and verifying..."
codesign --force --deep --sign - "$APP_DIR"
codesign --verify --deep --strict "$APP_DIR"
echo "    codesign verification PASSED."

echo "==> Packaging compressed DMG..."
mkdir -p "$DMG_STAGE"
cp -R "$APP_DIR" "$DMG_STAGE/"
ln -s /Applications "$DMG_STAGE/Applications"
rm -f "$DMG_OUT"

if ! hdiutil create \
  -volname "Claude Telemetry" \
  -srcfolder "$DMG_STAGE" \
  -ov \
  -format UDZO \
  "$DMG_OUT" 2>/dev/null; then
  echo "    hdiutil unavailable in current environment; using pure-Python UDZO DMG packager..."
  python3 "$SCRIPT_DIR/make-dmg.py" "$DMG_STAGE" "$DMG_OUT" "Claude Telemetry"
fi

rm -rf "$DMG_STAGE" "$BUILD_DIR/AppIcon.iconset"

echo "==> Build complete!"
ls -lh "$DMG_OUT"
