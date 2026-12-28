# Reference & Researched Open-Source Repositories

All video rendering in `telesstyle` is **100% pure code** (HTML5 Canvas / Three.js + headless Chrome + FFmpeg) with **100% free realistic open-source voiceovers** and **procedural 48 kHz SFX**.

## 1. User-Provided Reference Repositories

| Repository | Status | License / Type | What `telesstyle` Adopts |
|---|---|---|---|
| **Uploaded `director` Skill** (integrated in `skills/director/`) | Integrated in full | Zero-dependency Node + Chrome + FFmpeg | Core pure-code rendering engine: `motion.js`, `stage.js`, `sound.js` (48 kHz procedural WAV SFX), `direct.mjs` (`check`, `stills`, `pack`, `all`) |
| [`lemomo-ai/lemo-opuscar`](https://github.com/lemomo-ai/lemo-opuscar) | Public, inspected | Open-source agent film styles (99 styles) | Modular per-style folder layout (`style.json`, `timeline.json`, `voices/words.json`, `mux.sh`) |
| [`gitroomhq/postiz-app`](https://github.com/gitroomhq/postiz-app) ([Public API](https://docs.postiz.com/public-api)) | Public, docs inspected | AGPL-3.0 / Cloud + Self-hosted | Automated social publishing via `skills/postiz-publisher/SKILL.md` and `scripts/postiz_publish.mjs` |
| [`arclab-studio/series-skill`](https://github.com/arclab-studio/series-skill) | Private / commercial ([setup docs](https://arclabstudios.com/start.html)) | Commercial Claude skill | Validated zero-GPU local architecture: local ~350 MB neural TTS + procedural SFX + pure-code rendering |
| [`artemnovitckii/claude-animation-skills`](https://github.com/artemnovitckii/claude-animation-skills) | Public, inspected | Open-source (16 vertical code styles) | `kokoro-onnx` + `espeakng_loader` short-path fix, near-gapless VO pacing, and word-timing JSON sync |
| [`doorlessai/explainer-video`](https://github.com/doorlessai/explainer-video) | Public, inspected | Open-source pure-code explainer skill | 4-phase explainer workflow (script -> VO -> scenes -> mux), typography hierarchy, and QA checklist |

## 2. Best Free & Open-Source Voice / TTS Repositories

| Repository | License | Hardware | Why It Matters |
|---|---|---|---|
| [`thewh1teagle/kokoro-onnx`](https://github.com/thewh1teagle/kokoro-onnx) / [`hexgrad/Kokoro-82M`](https://huggingface.co/hexgrad/Kokoro-82M) | Apache 2.0 / MIT | **CPU-only** (>2x realtime) | **Primary engine in `telesstyle`** — natural human prosody, 50+ voices, 100% local & free |
| [`rany2/edge-tts`](https://github.com/rany2/edge-tts) | LGPL-3.0 | **CPU-only** (0 MB weights) | **Zero-download fallback** with native per-word timestamps |
| [`resemble-ai/chatterbox`](https://github.com/resemble-ai/chatterbox) | MIT | GPU | Expressive emotion control + zero-shot voice cloning |
| [`SWivid/F5-TTS`](https://github.com/SWivid/F5-TTS) | MIT | GPU | High-fidelity 5–10s zero-shot voice cloning |
| [`nari-labs/dia`](https://github.com/nari-labs/dia) | Apache 2.0 | GPU (10GB+) | Multi-speaker dialogue with laughs & sighs |
| [`canopyai/Orpheus-TTS`](https://github.com/canopyai/Orpheus-TTS) | Apache 2.0 | GPU | 3B LLM-based human prosody & emotion tags |
| [`OHF-Voice/piper1-gpl`](https://github.com/OHF-Voice/piper1-gpl) | GPL-3.0 | **CPU-only** (~60 MB) | Ultra-lightweight ONNX fallback |
| [`k2-fsa/sherpa-onnx`](https://github.com/k2-fsa/sherpa-onnx) | Apache 2.0 | **CPU-only** | Local forced word alignment (NeMo Parakeet int8) |

## 3. Best Code-Only Motion Graphics Repositories

| Repository | Stack | Best Fit |
|---|---|---|
| **`skills/director/`** (bundled) | Pure JS Canvas 2D / Three.js r170 + Chrome + FFmpeg | Primary zero-dependency engine with automated visual/motion QA |
| [`remotion-dev/remotion`](https://github.com/remotion-dev/remotion) + [`remotion-dev/skills`](https://github.com/remotion-dev/skills) | React + TypeScript + Chrome + FFmpeg | Best React component ecosystem for complex SaaS UI reels |
| [`motion-canvas/motion-canvas`](https://github.com/motion-canvas/motion-canvas) | TypeScript generators + Canvas 2D | Ergonomic imperative keyframe animation syntax |
| [`ManimCommunity/manim`](https://github.com/ManimCommunity/manim) | Python + Cairo/OpenGL | Mathematical graphs, charts, and precision vector diagrams |
| [`iart-ai/motion-skills`](https://github.com/iart-ai/motion-skills) & [`Hmzbo/animation-skills`](https://github.com/Hmzbo/animation-skills) | Multi-engine agent skills | Kinetic typography and short-form retention pacing patterns |
