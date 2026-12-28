#!/usr/bin/env python3
"""
telesstyle Voiceover Generator — 100% Free Realistic TTS + Word/Line Timing JSON.
Supports:
  --engine kokoro  (default: local CPU Kokoro-82M ONNX, Apache 2.0, zero API keys)
  --engine edge    (fallback: zero-weight Edge-TTS neural voices with native word timestamps)

Input script JSON format (either list of strings OR list of {"text": "...", "gap": 0.12, "at": optional_sec}):
  ["Stop guessing with Telegram ads.", "Reach 950 million active users."]
"""
import argparse
import asyncio
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

import numpy as np
import soundfile as sf

KOKORO_MODEL_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx"
KOKORO_VOICES_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin"


def ensure_kokoro_models(model_dir: Path) -> tuple[Path, Path]:
    model_dir.mkdir(parents=True, exist_ok=True)
    model_path = model_dir / "kokoro-v1.0.onnx"
    voices_path = model_dir / "voices-v1.0.bin"
    for url, dest in [(KOKORO_MODEL_URL, model_path), (KOKORO_VOICES_URL, voices_path)]:
        if not dest.exists() or dest.stat().st_size < 1_000_000:
            print(f"[kokoro] Downloading {dest.name}...", file=sys.stderr)
            tmp = dest.with_suffix(dest.suffix + ".part")
            urllib.request.urlretrieve(url, tmp)
            tmp.replace(dest)
    return model_path, voices_path


def load_script(script_path: Path) -> list[dict]:
    raw = json.loads(script_path.read_text(encoding="utf-8"))
    items = []
    for entry in raw:
        if isinstance(entry, str):
            items.append({"text": entry})
        elif isinstance(entry, dict) and "text" in entry:
            items.append(entry)
    return items


def estimate_word_timings(text: str, start: float, dur: float) -> list[dict]:
    words = [w for w in re.split(r"\s+", text.strip()) if w]
    if not words:
        return []
    weights = [max(2, len(re.sub(r"[^A-Za-z0-9]", "", w))) for w in words]
    total_w = sum(weights)
    out, cur = [], start
    for w, wt in zip(words, weights):
        wdur = dur * (wt / total_w)
        out.append({"word": w, "start": round(cur, 3), "end": round(cur + wdur, 3)})
        cur += wdur
    return out


def synth_kokoro(items: list[dict], voice: str, speed: float, model_dir: Path, out_wav: Path, timing_json: Path, target_dur: float | None):
    from kokoro_onnx import Kokoro, EspeakConfig
    import espeakng_loader

    data = espeakng_loader.get_data_path()
    if len(data) > 100:
        short = os.path.join(tempfile.gettempdir(), "kokoro-espeak-ng-data")
        if not os.path.exists(os.path.join(short, "phontab")):
            shutil.rmtree(short, ignore_errors=True)
            shutil.copytree(data, short)
        data = short

    espeak = EspeakConfig(lib_path=espeakng_loader.get_library_path(), data_path=data)
    model_path, voices_path = ensure_kokoro_models(model_dir)
    kokoro = Kokoro(str(model_path), str(voices_path), espeak_config=espeak)

    sr_out = 24000
    clips = []
    for item in items:
        samples, sr = kokoro.create(item["text"], voice=voice, speed=speed, lang="en-us")
        sr_out = sr
        a = np.abs(samples)
        idx = np.where(a > 0.008)[0]
        if len(idx) > 0:
            s0 = max(0, idx[0] - int(0.02 * sr))
            s1 = min(len(samples), idx[-1] + int(0.04 * sr))
            samples = samples[s0:s1]
        clips.append((item, samples.astype(np.float32)))

    # Assemble timeline (supports explicit "at" timestamps OR sequential near-gapless placement)
    default_gap = 0.14
    placed = []
    cursor = 0.12
    for i, (item, samples) in enumerate(clips):
        t0 = float(item["at"]) if "at" in item and item["at"] is not None else cursor
        if t0 < cursor:
            t0 = cursor
        dur = len(samples) / sr_out
        placed.append((t0, dur, item["text"], samples))
        gap = float(item.get("gap", default_gap + (0.10 if i == 0 or item["text"].rstrip().endswith(("?", "!")) else 0.0)))
        cursor = t0 + dur + gap

    total_sec = max(cursor + 0.1, target_dur or 0.0)
    buf = np.zeros(int(np.ceil(total_sec * sr_out)), dtype=np.float32)
    lines_meta, words_meta = [], []
    for i, (t0, dur, text, samples) in enumerate(placed):
        s0 = int(round(t0 * sr_out))
        s1 = min(len(buf), s0 + len(samples))
        buf[s0:s1] += samples[: s1 - s0]
        w_list = estimate_word_timings(text, t0, dur)
        words_meta.extend(w_list)
        lines_meta.append({"index": i, "text": text, "start": round(t0, 3), "end": round(t0 + dur, 3), "dur": round(dur, 3)})

    # Normalize gently to -1 dBFS peak
    peak = float(np.max(np.abs(buf))) if len(buf) else 0.0
    if peak > 0:
        buf = buf * (0.89 / peak)

    out_wav.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(out_wav), buf, sr_out, subtype="PCM_16")
    timing_json.parent.mkdir(parents=True, exist_ok=True)
    timing_json.write_text(
        json.dumps({"engine": "kokoro-onnx", "voice": voice, "speed": speed, "sample_rate": sr_out, "duration": round(len(buf) / sr_out, 3), "lines": lines_meta, "words": words_meta}, indent=2),
        encoding="utf-8",
    )
    print(f"[kokoro] Wrote {out_wav} ({len(buf)/sr_out:.2f}s, {len(lines_meta)} lines, {len(words_meta)} words)")


async def synth_edge_async(items: list[dict], voice: str, rate: str, out_wav: Path, timing_json: Path, target_dur: float | None):
    import edge_tts

    full_text = " ".join(it["text"].strip() for it in items)
    comm = edge_tts.Communicate(full_text, voice=voice, rate=rate)
    mp3_tmp = out_wav.with_suffix(".tmp.mp3")
    words_meta = []
    with open(mp3_tmp, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start = chunk["offset"] / 1e7
                dur = chunk["duration"] / 1e7
                words_meta.append({"word": chunk["text"], "start": round(start, 3), "end": round(start + dur, 3)})

    out_wav.parent.mkdir(parents=True, exist_ok=True)
    cmd = ["ffmpeg", "-y", "-i", str(mp3_tmp), "-ar", "48000", "-ac", "1", str(out_wav)]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    mp3_tmp.unlink(missing_ok=True)

    data, sr = sf.read(str(out_wav), dtype="float32")
    dur = len(data) / sr
    if target_dur and dur < target_dur:
        pad = np.zeros(int(round((target_dur - dur) * sr)), dtype=np.float32)
        data = np.concatenate([data, pad])
        sf.write(str(out_wav), data, sr, subtype="PCM_16")
        dur = len(data) / sr

    timing_json.parent.mkdir(parents=True, exist_ok=True)
    timing_json.write_text(
        json.dumps({"engine": "edge-tts", "voice": voice, "rate": rate, "sample_rate": sr, "duration": round(dur, 3), "words": words_meta}, indent=2),
        encoding="utf-8",
    )
    print(f"[edge-tts] Wrote {out_wav} ({dur:.2f}s, {len(words_meta)} word timings)")


def main():
    p = argparse.ArgumentParser(description="Generate free realistic voiceover + word timing JSON for telesstyle.")
    p.add_argument("--engine", choices=["kokoro", "edge"], default="kokoro")
    p.add_argument("--voice", default=None, help="Voice ID (default: am_michael for kokoro, en-US-AndrewNeural for edge)")
    p.add_argument("--speed", type=float, default=1.08, help="Kokoro speaking speed (default 1.08)")
    p.add_argument("--rate", default="+6%", help="Edge-TTS rate string (default +6%%)")
    p.add_argument("--model-dir", default=os.environ.get("TELES_VOICE_MODELS", "/workspace/voice-models"))
    p.add_argument("--script", required=True, help="Path to script JSON")
    p.add_argument("--out", required=True, help="Output WAV path")
    p.add_argument("--timing", required=True, help="Output timing JSON path")
    p.add_argument("--target-duration", type=float, default=None, help="Pad output WAV to at least this many seconds")
    args = p.parse_args()

    items = load_script(Path(args.script))
    if args.engine == "kokoro":
        voice = args.voice or "am_michael"
        synth_kokoro(items, voice, args.speed, Path(args.model_dir), Path(args.out), Path(args.timing), args.target_duration)
    else:
        voice = args.voice or "en-US-AndrewNeural"
        asyncio.run(synth_edge_async(items, voice, args.rate, Path(args.out), Path(args.timing), args.target_duration))


if __name__ == "__main__":
    main()
