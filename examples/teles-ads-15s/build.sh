#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
PROJ="$(cd "$(dirname "$0")" && pwd)"
PYTHON="${TELES_PYTHON:-/workspace/.venv-voice/bin/python}"
ENGINE="${TELES_VOICE_ENGINE:-kokoro}"
VOICE="${TELES_VOICE_ID:-am_michael}"

mkdir -p "$PROJ/audio" "$PROJ/out"

echo "=== 1. Generating realistic free voiceover ($ENGINE / $VOICE) ==="
"$PYTHON" "$ROOT/voice/generate_voice.py" \
  --engine "$ENGINE" \
  --voice "$VOICE" \
  --speed 1.18 \
  --script "$PROJ/script.json" \
  --out "$PROJ/audio/vo.wav" \
  --timing "$PROJ/audio/timing.json" \
  --target-duration 15.0

echo "=== 2. Running Director check & rendering 1080x1920 @ 30fps video + procedural SFX ==="
node "$ROOT/skills/director/scripts/direct.mjs" check "$PROJ/film.js" || true
node "$ROOT/skills/director/scripts/direct.mjs" render "$PROJ/film.js" --blur 4 --out "$PROJ/out/video_sfx.mp4"

echo "=== 3. Mixing voiceover + procedural SFX into final 15s MP4 ==="
ffmpeg -y \
  -i "$PROJ/out/video_sfx.mp4" \
  -i "$PROJ/audio/vo.wav" \
  -filter_complex "[0:a]volume=0.42[sfx];[1:a]aresample=48000,highpass=f=80,acompressor=threshold=-18dB:ratio=3:attack=5:release=60,volume=1.35[vo];[sfx][vo]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=-14:TP=-1.5:LRA=9[aout]" \
  -map 0:v -map "[aout]" \
  -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 15.0 -movflags +faststart \
  "$PROJ/out/teles-ads-15s.mp4"

rm -f "$PROJ/out/video_sfx.mp4"
echo "=== DONE: $PROJ/out/teles-ads-15s.mp4 ==="
