# Free & Open-Source Realistic Voice Models for `telesstyle`

`telesstyle` strictly forbids paid voice APIs by default. Every voiceover is generated through free, open-source or zero-cost realistic neural TTS with word/line timing JSON for frame-accurate kinetic typography sync.

## 1. Recommended Stack (Ranked by Realism vs. Hardware)

| Engine / Repo | License | Hardware | Model Size | Realism & Strengths | Best Use |
|---|---|---|---|---|---|
| **[`thewh1teagle/kokoro-onnx`](https://github.com/thewh1teagle/kokoro-onnx)** ([`hexgrad/Kokoro-82M`](https://huggingface.co/hexgrad/Kokoro-82M)) | Apache 2.0 / MIT | **CPU-only** (>2x realtime on Xeon/Apple Silicon) | ~337 MB (`kokoro-v1.0.onnx` + `voices-v1.0.bin`) | Studio-grade natural prosody at 82M params; 50+ voices (`am_michael`, `am_adam`, `af_heart`, `bm_george`, `af_bella`) | **PRIMARY LOCAL ENGINE** — 100% offline, deterministic, zero API keys |
| **[`rany2/edge-tts`](https://github.com/rany2/edge-tts)** | LGPL-3.0 | **CPU-only** (online free endpoint) | 0 MB local | Ultra-realistic Microsoft Neural voices (`en-US-AndrewNeural`, `en-US-GuyNeural`, `en-US-AriaNeural`) + **native word-level timestamps** | **INSTANT ZERO-WEIGHT FALLBACK** & fast word-timing extraction |
| **[`resemble-ai/chatterbox`](https://github.com/resemble-ai/chatterbox)** | MIT | GPU recommended (4–8 GB VRAM) | ~1.5 GB | Expressive emotion control + zero-shot voice cloning (rivals ElevenLabs in blind tests) | GPU workstations needing custom brand voice cloning |
| **[`SWivid/F5-TTS`](https://github.com/SWivid/F5-TTS)** | MIT | GPU recommended (6+ GB VRAM) | ~1.2 GB | High-fidelity zero-shot voice cloning from a 5–10s reference clip | GPU brand-founder voice cloning |
| **[`nari-labs/dia`](https://github.com/nari-labs/dia)** | Apache 2.0 | GPU (10+ GB VRAM) | ~3.2 GB | Multi-speaker dialogue with laughs, sighs, and non-verbal cues | Two-speaker conversational ad scripts |
| **[`canopyai/Orpheus-TTS`](https://github.com/canopyai/Orpheus-TTS)** | Apache 2.0 | GPU (8–16 GB VRAM) | 3B LLM | Human-level prosody and inline emotion tags | High-end long-form narration on GPU |
| **[`OHF-Voice/piper1-gpl`](https://github.com/OHF-Voice/piper1-gpl)** (formerly `rhasspy/piper`) | GPL-3.0 / MIT | **CPU-only** (Raspberry Pi / low RAM) | ~60 MB | Ultra-fast lightweight ONNX synthesis | Low-RAM CI/CD or ultra-fast draft loops |
| **[`k2-fsa/sherpa-onnx`](https://github.com/k2-fsa/sherpa-onnx)** | Apache 2.0 | **CPU-only** | ~150–400 MB | Local forced alignment & ASR (NeMo Parakeet int8) + bundles Kokoro/Piper | Offline exact word-level timestamp alignment (`words.json`) |

## 2. Best Kokoro-82M Voices for TELES ADS Style

| Voice ID | Gender / Accent | Tone | TELES Style Match |
|---|---|---|---|
| `am_michael` | Male, US | Deep, authoritative, crisp | Minimalist 3D monochrome & Editorial Grid explainers |
| `am_adam` | Male, US | Confident, punchy, modern | High-contrast Red/Black kinetic hooks & SaaS promos |
| `bm_george` | Male, UK | Calm, analytical, prestigious | Strategy / agency positioning reels |
| `af_heart` | Female, US | Warm, articulate, energetic | SaaS Bento UI product walkthroughs |
| `af_bella` | Female, US | Clear, fast, contemporary | Retention-paced 15s social ads |

## 3. Quick Usage

```bash
# Install into a clean venv
uv venv .venv-voice && uv pip install --python .venv-voice/bin/python -r voice/requirements.txt

# Generate realistic voiceover + timing JSON with Kokoro (auto-downloads ONNX weights once)
.venv-voice/bin/python voice/generate_voice.py \
  --engine kokoro \
  --voice am_michael \
  --speed 1.08 \
  --script examples/teles-ads-15s/script.json \
  --out examples/teles-ads-15s/audio/vo.wav \
  --timing examples/teles-ads-15s/audio/timing.json

# Or zero-download fallback with Edge-TTS (includes exact per-word timestamps)
.venv-voice/bin/python voice/generate_voice.py \
  --engine edge \
  --voice en-US-AndrewNeural \
  --script examples/teles-ads-15s/script.json \
  --out examples/teles-ads-15s/audio/vo.wav \
  --timing examples/teles-ads-15s/audio/timing.json
```
