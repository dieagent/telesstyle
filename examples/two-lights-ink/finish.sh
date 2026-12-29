#!/usr/bin/env bash
# Run after either the browser pass or the CPU preview.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
# Keep the high-bitrate render as the normal output. Use the web profile for the checked-in preview.
case "${TELES_ENCODE:-master}" in
  master) settings=(-preset fast -crf 17 -maxrate 8500k -bufsize 17000k) ;;
  web)    settings=(-preset medium -crf 17 -maxrate 5700k -bufsize 7600k) ;;
  *) echo "Choose TELES_ENCODE=master or TELES_ENCODE=web" >&2; exit 2 ;;
esac
ffmpeg -v error -y -i check/picture.mp4 -i audio/vo.wav \
  -f lavfi -t 15 -i "anoisesrc=color=pink:seed=420:duration=15:sample_rate=48000" \
  -filter_complex '[0:a]volume=0.205[fx];[1:a]aresample=48000,highpass=f=74,acompressor=threshold=-16dB:ratio=2.2:attack=7:release=80,volume=1.25[vo];[2:a]highpass=f=140,lowpass=f=1450,volume=0.024,tremolo=f=0.4:d=0.38,afade=t=out:st=5.96:d=0.58[wind];[vo][fx][wind]amix=inputs=3:duration=first:normalize=0,loudnorm=I=-15:TP=-1.6:LRA=9,aresample=48000,afade=t=out:st=14.87:d=0.13[mix]' \
  -map 0:v:0 -map '[mix]' -vf "unsharp=5:5:0.34:3:3:0.0" -c:v libx264 "${settings[@]}" -pix_fmt yuv420p \
  -colorspace bt709 -color_trc bt709 -color_primaries bt709 -c:a aac -b:a 160k -ac 2 -ar 48000 -t 15 -movflags +faststart \
  -metadata title='Two Lights | Do Roshniyaan' out/two-lights-ink.mp4
python3 verify.py
