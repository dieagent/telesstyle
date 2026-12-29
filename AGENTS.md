# AGENTS.md — Instructions for AI Agents Working in `telesstyle`

## Choose the project first

**Illustrated story, Hindi mystery or the four new references (0885–0888)** — start with [AGENT_HANDOFF.md](AGENT_HANDOFF.md), then [Director](skills/director/SKILL.md) and the [shot prompts](analysis/ink/SHOT_PROMPTS.md). Use the [redrawn character gallery](analysis/ink/visuals/README.md), [Two Lights ink source](examples/two-lights-ink/film.js), Hindi voice and CPU production path. The first cut is archived for comparison. Use the right column of the comparison sheet for new work. Default to an original 15-second short with a visual reveal. For an unbranded story, end on the story. Use the following campaign rules only for TELES ADS work.

## TELES ADS promos and client case studies

Welcome to **`telesstyle`**, the reverse-engineered pure-code vertical motion-graphics & realistic voiceover production system for **TELES ADS** (`telesads.com`, `@TelesAdsx`).

## Golden Rules (Non-Negotiable)

> **MANDATORY LOGO RULE:** Every TELES ADS video MUST display the official agency logo (`assets/custom/brand/telesads-official-logo.png`) on the final end-card / outro beat. Never invent, draw, or substitute a random or placeholder logo.
1. **100% Pure Code Video**: Render all frames deterministically in JavaScript via `skills/director/scripts/direct.mjs` (HTML5 Canvas 2D / Three.js r170 + headless Chrome + FFmpeg). Do **not** use paid AI video generators.
2. **100% Free Realistic Voice**: Generate narration with `voice/generate_voice.py` using `--engine kokoro` (local CPU Kokoro-82M ONNX, Apache 2.0) or `--engine edge` (zero-download Edge-TTS fallback). Do **not** require paid TTS API keys.
3. **100% Procedural SFX**: Synthesize 48 kHz stereo foley & transitions with `skills/director/lib/sound.js`.
4. **Match the Style Bible**: Read `STYLE_BIBLE.md` and `skills/teles-video-director/SKILL.md` before writing any `film.js`.

## Default Client Case-Study Format & Dynamic Backgrounds

**Default 30-Second 6-Act Storytelling Breakdown ("Mini-Lecture"):** Client case-study videos default to **~30 seconds (29–32s)** and teach *why* and *how* the campaign worked, rather than just flashing stats. Start from the flagship example `examples/trading-signals-30s/`.

1. **Hook / Problem** — dark contrast opener → wipe to result teaser.
2. **Starting Point & Scaling Challenge** — real **Before** proof screenshot + why scaling was hard.
3. **The Playbook / Strategy Breakdown** — four-pillar mini-lecture with animated flow cards, real tactics, and illustrated ad/UI previews.
4. **The Proof / After Reveal** — real **After** screenshot + Before vs. After comparison & animated growth curve.
5. **The Math / Unit-Economics Climax** — dark obsidian bento breakdown + closing takeaway.
6. **Mandatory Official TELES ADS Agency Logo Outro** — transparent cutout of `telesads-official-logo.png` (`assets/custom/brand/telesads-logo-transparent.png`), soft grounded drop shadow, zero white box, CTA pill & handles.

**Mandatory Dynamic Backgrounds:** Videos MUST change backgrounds purposefully between acts and key beats, e.g. dark neon-waves opener → crisp wipe to light editorial grid/gradient → subtle pastel/grid shifts for strategy & proof → high-contrast dark obsidian climax → clean studio grey-white outro. Use `assets/custom/backgrounds/` plus clean Canvas gradients and wipes. **Never leave one static flat background across the whole video.** See `STYLE_BIBLE.md` Sections 10–11.

## Where Everything Lives
- `STYLE_BIBLE.md` — Reverse-engineered visual, color, typography, camera, transition, UI, dynamic background, and pacing system (default 30s case studies and 15s short promos).
- `analysis/scene-by-scene-prompts.md` — Shot-by-shot analysis & AI video prompts for all 5 benchmark reference videos.
- `skills/director/` — Complete zero-dependency Director rendering engine (`direct.mjs`, `motion.js`, `stage.js`, `sound.js`, `three.js`).
- `skills/teles-video-director/SKILL.md` — Master workflow uniting Director + Style Bible + Free Voice.
- `skills/postiz-publisher/SKILL.md` + `scripts/postiz_publish.mjs` — Optional Postiz Public API publisher.
- `voice/` — `generate_voice.py`, `VOICE_MODELS.md`, `requirements.txt`.
- `examples/trading-signals-30s/` — **Flagship 30-second (30.6s) six-act client case study** with real telesads.com screenshots and dynamic backgrounds.
- `examples/teles-ads-15s/` — Complete working 15-second (1080×1920, 30fps) TELES ADS promo video + build script.
- `RESEARCH_REPOS.md` — Curated reference repos for code-only motion graphics and free realistic voices.
- `assets/manifest.json` + `assets/custom/` — 67 indexed custom assets (backgrounds, 3D packs, stickers/cutouts, icons/UI) and the official logo `assets/custom/brand/telesads-official-logo.png`. **Check these first before drawing procedural primitives.**
- `assets/README.md` — Asset directory breakdown, tables, and blend-mode usage tips.

## Fast-Start: Make a New Video
1. Verify tools: `node skills/director/scripts/direct.mjs doctor`
2. Set up voice venv once: `uv venv .venv-voice && uv pip install --python .venv-voice/bin/python -r voice/requirements.txt`
3. For a client case study, copy `examples/trading-signals-30s/` to `examples/<new-slug>/` and replace the client screenshots, facts, and script. For a short 10–15s promo, copy `examples/teles-ads-15s/` instead.
4. Edit `script.json` and run `voice/generate_voice.py` to get `audio/vo.wav` + `audio/timing.json`.
5. Update `film.js` scenes & timestamps to match `audio/timing.json`. Look up `assets/manifest.json` and reuse assets from `assets/custom/` before drawing procedural primitives, and change backgrounds between acts and key beats, and place `assets/custom/brand/telesads-logo-transparent.png` (the transparent cutout of the official logo) on the final end-card / outro beat.
6. Run `examples/<new-slug>/build.sh` (checks, renders 1080×1920 @ 30fps, mixes VO + procedural SFX, outputs final MP4).
