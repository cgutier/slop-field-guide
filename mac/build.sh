#!/bin/zsh
# Builds "Slop Field Guide.app" and installs it, plus the `slop` command for agents.
#
#   mac/build.sh            build and install to ~/Applications, link `slop` into ~/.local/bin
#   mac/build.sh --no-install   build into build/ only
#
# Re-run after changing the web app, the illustrations or the data.
set -euo pipefail

ROOT=${0:A:h:h}
NAME="Slop Field Guide"
BUILD="$ROOT/build"
APP="$BUILD/$NAME.app"
INSTALL_DIR="$HOME/Applications"
BIN_DIR="$HOME/.local/bin"

echo "• Regenerating data.js and LEXICON.md"
python3 "$ROOT/tools/build.py"

echo "• Compiling"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/web"
ARCH=$(uname -m)
swiftc -O -swift-version 5 -target "${ARCH}-apple-macos13" \
  -framework Cocoa -framework WebKit \
  "$ROOT/mac/main.swift" -o "$APP/Contents/MacOS/SlopFieldGuide"

echo "• Icon"
ICONSET="$BUILD/AppIcon.iconset"
rm -rf "$ICONSET"; mkdir -p "$ICONSET"
swift "$ROOT/mac/icon.swift" "$BUILD/icon-1024.png" >/dev/null
for s in 16 32 128 256 512; do
  sips -z $s $s "$BUILD/icon-1024.png" --out "$ICONSET/icon_${s}x${s}.png" >/dev/null
  d=$((s * 2))
  sips -z $d $d "$BUILD/icon-1024.png" --out "$ICONSET/icon_${s}x${s}@2x.png" >/dev/null
done
iconutil -c icns "$ICONSET" -o "$APP/Contents/Resources/AppIcon.icns"

echo "• Web resources"
W="$APP/Contents/Resources/web"
cp "$ROOT"/{index.html,app.js,styles.css,data.js,LEXICON.md} "$W/"
cp -R "$ROOT"/{specimens,fonts} "$W/"

cat > "$APP/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key><string>$NAME</string>
  <key>CFBundleDisplayName</key><string>$NAME</string>
  <key>CFBundleIdentifier</key><string>com.cgutier.slop-field-guide</string>
  <key>CFBundleExecutable</key><string>SlopFieldGuide</string>
  <key>CFBundleIconFile</key><string>AppIcon</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleShortVersionString</key><string>1.0</string>
  <key>CFBundleVersion</key><string>$(date +%Y%m%d%H%M)</string>
  <key>LSMinimumSystemVersion</key><string>13.0</string>
  <key>LSApplicationCategoryType</key><string>public.app-category.graphics-design</string>
  <key>NSHighResolutionCapable</key><true/>
  <key>NSSupportsAutomaticGraphicsSwitching</key><true/>
  <key>CFBundleURLTypes</key>
  <array>
    <dict>
      <key>CFBundleURLName</key><string>Slop Field Guide pattern</string>
      <key>CFBundleURLSchemes</key><array><string>slopguide</string></array>
    </dict>
  </array>
</dict>
</plist>
PLIST

codesign --force --deep --sign - "$APP" 2>/dev/null
echo "  built $APP"

[[ "${1:-}" == "--no-install" ]] && exit 0

echo "• Installing"
mkdir -p "$INSTALL_DIR" "$BIN_DIR"
rm -rf "$INSTALL_DIR/$NAME.app"
cp -R "$APP" "$INSTALL_DIR/"
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$INSTALL_DIR/$NAME.app"
ln -sf "$ROOT/bin/slop" "$BIN_DIR/slop"
echo "  app:  $INSTALL_DIR/$NAME.app"
echo "  cli:  $BIN_DIR/slop -> $ROOT/bin/slop"
