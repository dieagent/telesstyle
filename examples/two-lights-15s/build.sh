#!/usr/bin/env bash
# bash examples/two-lights-15s/build.sh [chrome|cpu|mix|check]
set -euo pipefail
cd "$(dirname "$0")"
D=../../skills/director/scripts/direct.mjs
mkdir -p check out
case "${1:-chrome}" in
  cpu) node preview.cjs video ;;
  chrome|check)
    node "$D" doctor
    node "$D" check film.js
    node "$D" stills film.js 0.8,3.8,6.9,9.6,10.9,13.8,14.4
    test -s check/sheet.jpg || { echo "Chrome is required for the browser check."; exit 1; }
    if [ "${1:-chrome}" = check ]; then exit 0; fi
    node "$D" render film.js --blur 1 --out check/picture.mp4 ;;
  mix) test -s check/picture.mp4 ;;
  *) echo "Use chrome, check, cpu or mix." >&2; exit 2 ;;
esac
# The cached Hindi speech is bundled. Re-record only after a script change.
test -s audio/vo.wav
ffmpeg -v error -y -i check/picture.mp4 -i audio/vo.wav \
  -filter_complex '[0:a]volume=0.31[fx];[1:a]aresample=48000,highpass=f=74,acompressor=threshold=-16dB:ratio=2.2:attack=7:release=80,volume=1.25[vo];[vo][fx]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-15:TP=-1.6:LRA=9,aresample=48000,afade=t=out:st=14.87:d=0.13[mix]' \
  -map 0:v:0 -map '[mix]' -c:v copy -c:a aac -b:a 192k -ac 2 -ar 48000 -t 15 -movflags +faststart \
  -metadata title='Two Lights | Do Roshniyaan' out/two-lights-15s.mp4
python3 verify.py
