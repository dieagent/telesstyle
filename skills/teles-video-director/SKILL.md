---
name: teles-video-director
description: Master TELES ADS pure-code vertical video skill. Combines skills/director/ (Canvas/Three.js + Chrome + FFmpeg + 48 kHz procedural SFX), STYLE_BIBLE.md, and voice/generate_voice.py (free Kokoro-82M / Edge-TTS) to build 10-15s high-retention vertical agency videos using 100% code.
---

# TELES Video Director Skill

You produce **10–15 second vertical (1080×1920, 30fps) motion-graphics videos** in the reverse-engineered TELES ADS style using **100% pure code** and **100% free open-source realistic voices**.

## Hard Constraints

- **MANDATORY LOGO RULE:** Every TELES ADS video MUST display the official agency logo (`assets/custom/brand/telesads-official-logo.png`) on the final end-card / outro beat. Never invent, draw, or substitute a random or placeholder logo.
1. **Zero AI video generators / zero paid APIs**: Every frame is rendered deterministically in code via `skills/director/scripts/direct.mjs` (HTML5 Canvas 2D / Three.js r170 + headless Chrome + FFmpeg).
2. **Free Realistic Voice Only**: Use `voice/generate_voice.py` (`--engine kokoro` primary, `--engine edge` fallback). Never require ElevenLabs or paid TTS.
3. **Voice-Synced Pacing**: Generate the voiceover and `timing.json` **first**, then lock every scene transition, counter, and kinetic word reveal to the exact timestamps in `timing.json`.
4. **Visual QA Before Delivery**: Always run `direct.mjs check` and `direct.mjs stills` and inspect keyframes before finalizing the MP4.

## Standard 5-Step Production Workflow

### Step 1 — Write Script & Direction Sheet
Create a project folder (e.g. `examples/my-reel/`) with:
- `script.json`: 5 punchy lines totaling ~30–38 words (~13–14.5s spoken at 1.08x speed) following the 5-act retention arc in `STYLE_BIBLE.md`:
  1. **Hook (0.0–2.5s)** — Editorial Grid + Bold Sans/Serif Italic slam
  2. **Data Proof (2.5–6.0s)** — Vertical whip-pan + Ticking counter + Bar/Line chart + Dashed badges
  3. **SaaS Bento UI (6.0–10.5s)** — Interactive card + Cursor click -> green `LIVE` badge + Rolling ROI cards
  4. **Dark Kinetic Climax (10.5–13.0s)** — Hard cut to `#0B0B0D` + Word-by-word illumination + Glowing Red emphasis
  5. **Brand Outro (13.0–15.0s)** — Crisp `TELES ADS` lockup + `telesads.com` + `@TelesAdsx`
- `DIRECTION.md`: Four-track table (`Movement | Light | Camera | Sound`) per `skills/director/SKILL.md`.

### Step 2 — Generate Realistic Free Voiceover + Timing JSON
```bash
/workspace/.venv-voice/bin/python voice/generate_voice.py \
  --engine kokoro --voice am_michael --speed 1.08 \
  --script examples/my-reel/script.json \
  --out examples/my-reel/audio/vo.wav \
  --timing examples/my-reel/audio/timing.json \
  --target-duration 15.0
```

### Step 3 — Code `film.js` Using `skills/director/`

Before coding visuals, check `assets/manifest.json` and `assets/custom/` and reuse matching custom assets (backgrounds, 3D packs, stickers/cutouts, icons/UI) instead of drawing procedural primitives. The final outro beat must display `assets/custom/brand/telesads-official-logo.png`.
- Set `size: [1080, 1920]`, `seconds: 15`, `stage: '2d'` (or `'3d'`).
- Keep `draw(t, m, D)` 100% deterministic from `t` (no `Math.random`; use `D.rnd`).
- Declare all key moves in `moves` with proper `ease` / `pull` and procedural `sound` cues (`whoosh`, `thud`, `tick`, `click`, `pop`, `chime`, `hit`, `riser`).
- Follow exact color tokens, typography rules, safe zones, and transitions in `STYLE_BIBLE.md`.

### Step 4 — Check, Inspect Stills & Render Video + Procedural SFX
```bash
node skills/director/scripts/direct.mjs check examples/my-reel/film.js
node skills/director/scripts/direct.mjs stills examples/my-reel/film.js 1.0,4.2,8.2,11.8,14.2
node skills/director/scripts/direct.mjs render examples/my-reel/film.js --blur 4 --out examples/my-reel/out/video_sfx.mp4
```

### Step 5 — Mix Voiceover + Procedural SFX with FFmpeg
```bash
ffmpeg -y \
  -i examples/my-reel/out/video_sfx.mp4 \
  -i examples/my-reel/audio/vo.wav \
  -filter_complex "[0:a]volume=0.42[sfx];[1:a]aresample=48000,highpass=f=80,acompressor=threshold=-18dB:ratio=3:attack=5:release=60,volume=1.35[vo];[sfx][vo]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=-14:TP=-1.5:LRA=9[aout]" \
  -map 0:v -map "[aout]" \
  -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart \
  examples/my-reel/out/final-15s.mp4
```


---

## Mandatory Quality Gate: Studio-Grade 3D & UI Asset Standard (No Flat Primitives)

Before delivering any rendered reel, enforce every item below (reference implementation: `examples/teles-ads-15s/film.js`):

1. **No Flat Primitives**: Never use flat 2D circles, flat rainbow bars, or generic icons as hero visuals. Every Act must feature real **Three.js r170 PBR 3D** (`WebGLRenderer({ alpha: true })` + `PMREMGenerator` studio softbox environment + `PCFSoftShadowMap` grounded shadows on `ShadowMaterial` + `MeshPhysicalMaterial` obsidian-chrome/brushed-metal/frosted-glass).
2. **Real Rolling Odometer Reels**: All hero metrics (`950M+`, `3.8x`, `$0.02`) must use vertically clipped slot-machine rolling digit reels with velocity blur on spin.
3. **Apple/Wise-Grade Fintech UI**: SaaS cards must use multi-layer shadows (ambient + contact), hairline borders, inner top sheen, physical cursor press + state transition + radial sparkle burst, and glowing gradient-fill area sparklines.
4. **Depth-of-Field & Studio Lighting**: Architectural scenes must include warm radial studio vignette, fine dashed drafting grids, sweeping ribbon arcs, and soft-blurred (`blur(6.5px)`) foreground corner botanical silhouettes for parallax depth.
5. **Visual Self-Critique Before Delivery**: Always extract a 6-to-8 frame contact sheet (`ffmpeg`) across all Acts and inspect every frame visually to verify 3D framing, margins, shadow placement, typography kerning, and zero element overlap before finalizing.
