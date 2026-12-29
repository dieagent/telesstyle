#!/usr/bin/env bash
# bash examples/two-lights-15s/build.sh [chrome|cpu|mix|check]
set -euo pipefail
cd "$(dirname "$0")"
D=../../skills/director/scripts/direct.mjs
mkdir -p check out
case "${1:-cpu}" in
  cpu) node preview.cjs video ;;
  chrome|check)
    node "$D" doctor
    node "$D" check film.js
    node "$D" stills film.js 0.8,3.8,6.9,9.6,10.9,13.8,14.4
    test -s check/sheet.jpg || { echo "Chrome is required for the browser check."; exit 1; }
    if [ "${1:-cpu}" = check ]; then exit 0; fi
    node "$D" render film.js --blur 1 --out check/picture.mp4 ;;
  mix) test -s check/picture.mp4 ;;
  *) echo "Use chrome, check, cpu or mix." >&2; exit 2 ;;
esac
# The cached Hindi speech is bundled. Re-record only after a script change.
test -s audio/vo.wav
bash finish.sh
