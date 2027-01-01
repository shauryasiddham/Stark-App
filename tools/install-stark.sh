#!/bin/bash
# Installs Stark from a Mac over USB, using Google's own adb tool.
# Use:  bash install-stark.sh [path to the APK]
# It leaves Play Protect and every other phone security setting as it is.
set -u
PKG=app.stark
say() { printf '\n%s\n' "$*"; }
adb_() { "$ADB" "$@" </dev/null; } # or adb would swallow the answer typed below
die() { printf '\nStopped: %s\n' "$*" >&2; exit 1; }

APK="${1:-}"
[ -n "$APK" ] || APK="$(ls -t "$HOME"/Downloads/Stark*.apk 2>/dev/null | head -1)"
[ -f "$APK" ] || die "I can't find the Stark APK. Put it in Downloads, or run: bash install-stark.sh /path/to/Stark.apk"

ADB="${ADB:-$(command -v adb || true)}"
if [ -z "$ADB" ]; then
  DIR="$HOME/.stark-installer"; ADB="$DIR/platform-tools/adb"
  if [ ! -x "$ADB" ]; then
    say "Downloading Google's adb tool (17 MB) into $DIR"
    mkdir -p "$DIR" && curl -fL# -o "$DIR/tools.zip" https://dl.google.com/android/repository/platform-tools-latest-darwin.zip \
      && unzip -qo "$DIR/tools.zip" -d "$DIR" && rm "$DIR/tools.zip" || die "The download failed. Check your internet and try again."
  fi
fi

say "Plug in your phone, unlock it, and tap Allow if it asks about USB debugging."
adb_ start-server >/dev/null 2>&1
n=0
while :; do
  ready="$(adb_ devices | awk 'NR>1 && $2=="device"' | wc -l | tr -d ' ')"
  [ "$ready" -gt 1 ] && die "More than one Android device is connected. Unplug the others."
  [ "$ready" = 1 ] && break
  n=$((n + 1)); [ "$n" -ge 60 ] && die "No phone found. Check USB debugging is on, the cable carries data, and you tapped Allow."
  sleep 2
done
echo "Found: $(adb_ shell getprop ro.product.model | tr -d '\r')"

say "Installing $(basename "$APK"). Watch your phone in case it asks you to confirm."
out="$(adb_ install -r "$APK" 2>&1)"
case "$out" in
  *Success*)
    echo "Installed. Preparing it to run faster (up to a minute)."
    adb_ shell cmd package compile -m speed -f $PKG >/dev/null 2>&1 ;;
  *UPDATE_INCOMPATIBLE*) die "A Stark signed with a different key is already installed. Removing it deletes your streak, so save a copy in Settings first." ;;
  *) printf '%s\n' "$out"; die "the phone refused the install. Send Claude the message above." ;;
esac

printf '\nLet Stark send reminders, and keep them on time when the phone is idle? [y/N] '
read -r yes
case "$yes" in
  y | Y | yes)
    adb_ shell pm grant $PKG android.permission.POST_NOTIFICATIONS >/dev/null 2>&1 && echo "  on: notifications" || echo "  Turn on notifications inside Stark."
    adb_ shell dumpsys deviceidle whitelist +$PKG >/dev/null 2>&1 && echo "  on: runs without battery limits" || echo "  Set Stark's battery use to unrestricted in your phone's settings."
    ;;
  *) echo "Skipped. Stark asks about notifications when you start." ;;
esac

adb_ shell am start -n $PKG/.MainActivity >/dev/null 2>&1
say "Done. Stark is open on your phone. You can turn USB debugging off again now."
