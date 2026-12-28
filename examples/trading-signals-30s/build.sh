#!/usr/bin/env bash
set -euo pipefail

PROJ="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$PROJ/../.." && pwd)"
cd "$PROJ"

if [[ -n "${TELES_PYTHON:-}" ]]; then
  PYTHON="$TELES_PYTHON"
elif [[ -x "$ROOT/.venv-voice/bin/python" ]]; then
  PYTHON="$ROOT/.venv-voice/bin/python"
elif [[ -x /workspace/.venv-voice/bin/python ]]; then
  PYTHON=/workspace/.venv-voice/bin/python
else
  PYTHON=python3
fi
ENGINE="${TELES_VOICE_ENGINE:-kokoro}"
if [[ "$ENGINE" == "edge" ]]; then
  VOICE="${TELES_VOICE_ID:-en-US-AndrewNeural}"
else
  VOICE="${TELES_VOICE_ID:-am_michael}"
fi

MODEL_ARGS=()
if [[ -z "${TELES_VOICE_MODELS:-}" && ! -f /workspace/voice-models/kokoro-v1.0.onnx ]]; then
  MODEL_ARGS=(--model-dir "$ROOT/voice/models")
fi

mkdir -p "$PROJ/audio" "$PROJ/out"

echo "=== 1. Generating realistic free voiceover ($ENGINE / $VOICE) ==="
"$PYTHON" "$ROOT/voice/generate_voice.py" \
  --engine "$ENGINE" \
  --voice "$VOICE" \
  --speed 1.37 \
  --script "$PROJ/script.json" \
  --out "$PROJ/audio/vo.wav" \
  --timing "$PROJ/audio/timing.json" \
  "${MODEL_ARGS[@]}"

echo "=== 2. Director check (regenerates film.html) ==="
node "$ROOT/skills/director/scripts/direct.mjs" check "$PROJ/film.js" || true

echo "=== 3. Director render (1080x1920 30fps + procedural SFX) ==="
node "$ROOT/skills/director/scripts/direct.mjs" render "$PROJ/film.js" --blur 4 --out "$PROJ/out/video_sfx.mp4"

echo "=== 4. Mix voiceover + subtle procedural SFX ==="
ffmpeg -y \
  -i "$PROJ/out/video_sfx.mp4" \
  -i "$PROJ/audio/vo.wav" \
  -filter_complex "[0:a]volume=0.34,alimiter=limit=0.90[sfx];[1:a]volume=1.35,alimiter=limit=0.94[vo];[sfx][vo]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[a]" \
  -map 0:v:0 -map "[a]" \
  -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart \
  "$PROJ/out/trading-signals-30s.mp4"

rm -f "$PROJ/out/video_sfx.mp4"
echo "=== DONE: $PROJ/out/trading-signals-30s.mp4 ==="
ls -lh "$PROJ/out/trading-signals-30s.mp4"
