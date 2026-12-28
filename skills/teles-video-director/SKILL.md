---
name: teles-video-director
description: Master TELES ADS pure-code vertical video skill. Combines skills/director/ (Canvas/Three.js + Chrome + FFmpeg + 48 kHz procedural SFX), STYLE_BIBLE.md, and voice/generate_voice.py (free Kokoro-82M / Edge-TTS) to build 30s six-act client case-study videos and 10-15s high-retention vertical agency promos using 100% code.
---

# TELES Video Director Skill

You produce **vertical (1080×1920, 30fps) motion-graphics videos** — defaulting to **~30 seconds (29–32s) for client case studies** and **10–15 seconds for short agency promos** — in the reverse-engineered TELES ADS style using **100% pure code** and **100% free open-source realistic voices**.

## Hard Constraints

- **MANDATORY LOGO RULE:** Every TELES ADS video MUST display the official agency logo (`assets/custom/brand/telesads-official-logo.png`) on the final end-card / outro beat. Never invent, draw, or substitute a random or placeholder logo.
1. **Zero AI video generators / zero paid APIs**: Every frame is rendered deterministically in code via `skills/director/scripts/direct.mjs` (HTML5 Canvas 2D / Three.js r170 + headless Chrome + FFmpeg).
2. **Free Realistic Voice Only**: Use `voice/generate_voice.py` (`--engine kokoro` primary, `--engine edge` fallback). Never require ElevenLabs or paid TTS.
3. **Voice-Synced Pacing**: Generate the voiceover and `timing.json` **first**, then lock every scene transition, counter, and kinetic word reveal to the exact timestamps in `timing.json`.
4. **Visual QA Before Delivery**: Always run `direct.mjs check` and `direct.mjs stills` and inspect keyframes before finalizing the MP4.

## Default Format: 30-Second Client Case Study (6-Act Mini-Lecture)

For client case-study videos, default to **~30 seconds (29–32s)** and start from the flagship example [examples/trading-signals-30s/](../../examples/trading-signals-30s/README.md). Write a story that teaches *why* and *how* the campaign worked, not just a sequence of stats. Use verified facts and real Before/After screenshots from the case study.

| Act | Time | Story & Visuals | Background |
|---|---|---|---|
| **1. Hook / Problem** | `0.0–6.6s` | Open on the client's common problem, then wipe to a teaser of the verified result. | Dark contrast opener (obsidian + neon waves) → crisp wipe to a light editorial grid/gradient. |
| **2. Starting Point & Scaling Challenge** | `6.6–12.0s` | Show the real **Before** proof screenshot (framed in a phone mockup with a zoomed callout) and explain why scaling was hard. | Light editorial grid with a subtle accent wash. |
| **3. The Playbook / Strategy Breakdown** | `12.0–19.0s` | Four-pillar mini-lecture: numbered animated flow cards reveal the real tactics in sequence, with illustrated ad/UI previews. Explain why each step mattered. | Subtle shift to a different pastel or cool editorial grid. |
| **4. The Proof / After Reveal** | `19.0–23.2s` | Reveal the real **After** screenshot, then a Before vs. After comparison and an animated growth curve. | Another distinct pastel/grid treatment, such as a soft green growth glow. |
| **5. The Math / Unit-Economics Climax** | `23.2–26.2s` | Dark bento breakdown of unit economics (e.g. spend ÷ new members = cost per member), ending with one memorable takeaway. | High-contrast dark obsidian climax. |
| **6. Official TELES ADS Agency Logo Outro** | `26.2–30.6s` | Mandatory transparent cutout of the official logo, `assets/custom/brand/telesads-logo-transparent.png` (derived from `telesads-official-logo.png`), with a soft grounded drop shadow and **zero white box**, plus a CTA pill and handles. | Clean studio grey-white outro. |

## Mandatory Dynamic Backgrounds

**Videos MUST change backgrounds purposefully between acts and key beats.** Default progression: dark neon-waves opener → crisp wipe to light editorial grid/gradient → subtle pastel/grid shifts for strategy & proof → high-contrast dark obsidian climax → clean studio grey-white outro. Use `assets/custom/backgrounds/` plus clean Canvas gradients and wipes. **Never leave one static flat background across the whole video.** Record the background and transition for every act in `DIRECTION.md`. See `STYLE_BIBLE.md` Sections 10–11.

## Standard 5-Step Production Workflow

### Step 1 — Write Script & Direction Sheet
Create a project folder (e.g. `examples/my-reel/`) with:
- `script.json` for a **client case study**: write a connected six-act narration covering all acts above, aiming for about 60–80 words within 29–32 seconds. Use `examples/trading-signals-30s/script.json` as a reference.
- `script.json` for a **short 15-second promo**: 5 punchy lines totaling ~30–38 words (~13–14.5s spoken at 1.08x speed) following the 5-act retention arc in `STYLE_BIBLE.md`:
  1. **Hook (0.0–2.5s)** — Editorial Grid + Bold Sans/Serif Italic slam
  2. **Data Proof (2.5–6.0s)** — Vertical whip-pan + Ticking counter + Bar/Line chart + Dashed badges
  3. **SaaS Bento UI (6.0–10.5s)** — Interactive card + Cursor click -> green `LIVE` badge + Rolling ROI cards
  4. **Dark Kinetic Climax (10.5–13.0s)** — Hard cut to `#0B0B0D` + Word-by-word illumination + Glowing Red emphasis
  5. **Brand Outro (13.0–15.0s)** — Crisp `TELES ADS` lockup + `telesads.com` + `@TelesAdsx`
- `DIRECTION.md`: Four-track table (`Movement | Light | Camera | Sound`) per `skills/director/SKILL.md`, with the background and transition specified for every act.

### Step 2 — Generate Realistic Free Voiceover + Timing JSON
```bash
/workspace/.venv-voice/bin/python voice/generate_voice.py \
  --engine kokoro --voice am_michael --speed 1.08 \
  --script examples/my-reel/script.json \
  --out examples/my-reel/audio/vo.wav \
  --timing examples/my-reel/audio/timing.json \
  --target-duration 15.0
```

The command above is for a short promo. For a client case study, set `--target-duration 30.0` (within 29–32s) and choose a natural speaking speed. The approved flagship example uses `--speed 1.37`; trim words before pushing the voice faster.

### Step 3 — Code `film.js` Using `skills/director/`

Before coding visuals, check `assets/manifest.json` and `assets/custom/` and reuse matching custom assets (backgrounds, 3D packs, stickers/cutouts, icons/UI) instead of drawing procedural primitives. The final outro beat must display the official logo `assets/custom/brand/telesads-official-logo.png`, preferably its ready-made transparent cutout `assets/custom/brand/telesads-logo-transparent.png`, with a soft grounded drop shadow and no white box.
- Set `size: [1080, 1920]`, `seconds: 30` (29–32) for client case studies or `seconds: 15` for short promos, and `stage: '2d'` (or `'3d'`).
- Implement the planned background changes between acts and key beats.
- Keep `draw(t, m, D)` 100% deterministic from `t` (no `Math.random`; use `D.rnd`).
- Declare all key moves in `moves` with proper `ease` / `pull` and procedural `sound` cues (`whoosh`, `thud`, `tick`, `click`, `pop`, `chime`, `hit`, `riser`).
- Follow exact color tokens, typography rules, safe zones, and transitions in `STYLE_BIBLE.md`.

### Step 4 — Check, Inspect Stills & Render Video + Procedural SFX
```bash
node skills/director/scripts/direct.mjs check examples/my-reel/film.js
node skills/director/scripts/direct.mjs stills examples/my-reel/film.js 1.0,4.2,8.2,11.8,14.2
# 30s case study: sample every act
node skills/director/scripts/direct.mjs stills examples/my-reel/film.js 1.5,4.8,9,15,20,22,24.8,29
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

Before delivering any rendered reel, enforce every item below (reference implementations: `examples/trading-signals-30s/film.js` for client case studies, `examples/teles-ads-15s/film.js` for short promos):

1. **No Flat Primitives**: Never use flat 2D circles, flat rainbow bars, or generic icons as hero visuals. Every Act must feature real **Three.js r170 PBR 3D** (`WebGLRenderer({ alpha: true })` + `PMREMGenerator` studio softbox environment + `PCFSoftShadowMap` grounded shadows on `ShadowMaterial` + `MeshPhysicalMaterial` obsidian-chrome/brushed-metal/frosted-glass).
2. **Real Rolling Odometer Reels**: All hero metrics (`950M+`, `3.8x`, `$0.02`) must use vertically clipped slot-machine rolling digit reels with velocity blur on spin.
3. **Apple/Wise-Grade Fintech UI**: SaaS cards must use multi-layer shadows (ambient + contact), hairline borders, inner top sheen, physical cursor press + state transition + radial sparkle burst, and glowing gradient-fill area sparklines.
4. **Depth-of-Field & Studio Lighting**: Architectural scenes must include warm radial studio vignette, fine dashed drafting grids, sweeping ribbon arcs, and soft-blurred (`blur(6.5px)`) foreground corner botanical silhouettes for parallax depth.
5. **Story & Background Check**: Client case studies follow the 30-second six-act breakdown with real Before/After proof. Every video changes backgrounds purposefully across acts and key beats; no single static flat background.
6. **Visual Self-Critique Before Delivery**: Always extract a 6-to-8 frame contact sheet (`ffmpeg`) across all Acts and inspect every frame visually to verify 3D framing, margins, shadow placement, typography kerning, and zero element overlap before finalizing.
