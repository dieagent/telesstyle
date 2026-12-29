# telesstyle

## Start here for a 15–20 second Hindi motion comic

**[Character references and code](analysis/ink/visuals/README.md)** · **[Give your agent this handoff](AGENT_HANDOFF.md)** · [Watch the 15-second pilot](examples/two-lights-ink/out/two-lights-ink.mp4) · [Browse the 110 shot and action prompts](analysis/ink/SHOT_PROMPTS.md) · [Download 7,498 frame prompts](analysis/ink/frame-prompts.jsonl.gz)

The redrawn **Two Lights** is the default for illustrated stories. It uses the bundled Director engine, code-drawn scenery and characters, Hindi Kokoro narration, Roman Hindi captions and procedural sound. The checked-in MP4 plays immediately. A fresh render works on CPU. For the restore launcher and manual GitHub runs, see the [handoff](AGENT_HANDOFF.md).

![Eight frames from Two Lights, from the lamp to the final blink](examples/two-lights-ink/storyboard.jpg)

[Compare the reference frames, first pass and redraw](analysis/ink/visuals/character-comparison.png) · [Open the character animation code](examples/two-lights-ink/film.js) · [See the original version](examples/two-lights-15s/)

## TELES ADS campaigns and client case studies

**Pure-code vertical motion-graphics & free realistic voiceover system for [TELES ADS](https://telesads.com) (`@TelesAdsx`).**

Clone this repository and hand it directly to any coding agent (Claude Code, Cursor, Codex, Grok Bot) to generate **~30-second six-act client case studies (the default for case studies) and 10–15 second 1080×1920 (30fps) high-retention agency promos** using **100% code**, **100% free local realistic voice (Kokoro-82M ONNX / Edge-TTS)**, and **48 kHz procedural SFX** — zero paid AI video or voice APIs required.

---

## What's Inside

```text
telesstyle/
├── README.md                          # Overview & quickstart
├── AGENTS.md / CLAUDE.md              # Turnkey instructions for AI coding agents
├── STYLE_BIBLE.md                     # Reverse-engineered TELES ADS visual, motion, UI & audio system
├── RESEARCH_REPOS.md                  # User reference repos + best OSS voice & motion repos
├── assets/
│   ├── README.md                      # Asset library index
│   ├── manifest.json                  # Machine-readable index of all custom assets + official logo
│   ├── reference-videos/              # All 5 original TELES style reference MP4s
│   └── custom/                        # 67 custom assets: backgrounds/, 3d-packs/, brand/ (official logo), stickers-and-cutouts/, icons-and-ui/
├── analysis/
│   └── scene-by-scene-prompts.md      # Shot-by-shot breakdown & prompts for all 5 reference videos
├── skills/
│   ├── director/                      # Bundled Director pure-code film engine (Canvas/Three.js + Chrome + FFmpeg)
│   ├── teles-video-director/SKILL.md  # Master TELES ADS agent skill
│   └── postiz-publisher/SKILL.md      # Postiz Public API social publishing skill
├── voice/
│   ├── generate_voice.py              # Free realistic TTS CLI (Kokoro-ONNX primary, Edge-TTS fallback) + timing JSON
│   ├── VOICE_MODELS.md                # Guide to Kokoro, Edge-TTS, Chatterbox, F5-TTS, Dia, Orpheus, Piper, Sherpa
│   └── requirements.txt
├── scripts/
│   └── postiz_publish.mjs             # Upload & schedule MP4s via Postiz Public API
└── examples/
    ├── trading-signals-30s/           # FLAGSHIP 30.6s six-act case study with real screenshots & dynamic backgrounds
    │   ├── README.md                  # Six acts, source screenshots, backgrounds & rebuild steps
    │   ├── film.js / script.json      # Pure-code Director animation & narration
    │   ├── build.sh                   # One-command voice + render + mix pipeline
    │   └── out/trading-signals-30s.mp4 # Approved rendered video
    └── teles-ads-15s/                 # Working 15-second 1080×1920 TELES ADS promo video
        ├── DIRECTION.md               # 4-track direction sheet
        ├── script.json                # Narration script
        ├── film.js                    # Pure-code Director animation (5 acts, 450 frames)
        ├── build.sh                   # One-command voice + render + mix pipeline
        └── out/teles-ads-15s.mp4      # Rendered 15s sample video
```

---

## Flagship 30-Second Case Study

**[`examples/trading-signals-30s/`](examples/trading-signals-30s/README.md)** — [watch the 30.6-second video](examples/trading-signals-30s/out/trading-signals-30s.mp4). Based on the real [Trading Signals case study](https://telesads.com/work-trading-signals/) (**+7,800 subscribers in 12 days**, **~$0.72 per member**), with the original Before and After screenshots from telesads.com.

This is the **default format for client case-study videos**: a ~30-second (29–32s) six-act mini-lecture — Hook / Problem → Starting Point & Scaling Challenge → Playbook / Strategy Breakdown → Proof / After Reveal → Math / Unit-Economics Climax → Official TELES ADS Agency Logo Outro. It teaches why and how the campaign worked.

**Backgrounds must change purposefully between acts and key beats** in every video: dark neon-waves opener → light editorial grid/gradient → subtle pastel/grid shifts → dark obsidian climax → clean studio grey-white outro, using `assets/custom/backgrounds/` and Canvas gradients and wipes. Never use one static flat background throughout. See [`STYLE_BIBLE.md`](STYLE_BIBLE.md) Sections 10–11.

```bash
bash examples/trading-signals-30s/build.sh
```

---

## Quickstart

### 1. Check Rendering Prerequisites (Node 20+, Chrome, FFmpeg)
```bash
node skills/director/scripts/direct.mjs doctor
```

### 2. Install Free Realistic Voice Environment
```bash
uv venv .venv-voice
uv pip install --python .venv-voice/bin/python -r voice/requirements.txt
```

### 3. Build the 15-Second Sample Video
```bash
bash examples/teles-ads-15s/build.sh
```
Output: `examples/teles-ads-15s/out/teles-ads-15s.mp4` (1080×1920, 30fps, H.264, AAC 48kHz stereo, 15.0s).

---

## Reverse-Engineered TELES Style in 15 Seconds (Short Promo Format)
1. **0.0–2.5s — Editorial Grid Hook**: Architectural off-white grid (`#F7F7F5`), navy pill `STOP GUESSING`, bold sans + serif italic headline slam (`Telegram Ads That Actually Scale`).
2. **2.5–6.0s — Data Proof**: Vertical whip-pan down with motion blur -> glowing ticking counter (`0 -> 950M+`) + animated bar chart + self-drawing upward trend arrow + dashed badges (`Targeted`, `Trackable`, `Instant`).
3. **6.0–10.5s — SaaS Bento UI**: Interactive Telegram Ad Campaign card + animated cursor click -> green `LIVE` sparkle badge -> stacked KPI cards with slot-machine rolling metrics (`3.8x ROAS`, `$0.02 CPC`).
4. **10.5–13.0s — High-Contrast Red/Black Climax**: Hard cut to `#0B0B0D` 3D grid, word-by-word kinetic illumination: `Zero Wasted Spend. Pure STRATEGY.` (glowing `#EF4444`).
5. **13.0–15.0s — Clean Brand Outro**: Crisp lockup `TELES ADS` + `telesads.com` + `@TelesAdsx`.

---

## Assets

All visual references and reusable media live in [`assets/`](assets/README.md):
- **`assets/reference-videos/`** — All 5 original TELES ADS style reference videos (`01`–`05`) mapped to [`analysis/scene-by-scene-prompts.md`](analysis/scene-by-scene-prompts.md).
- **`assets/custom/`** — 67 custom assets uploaded for code-driven video compositions, organized into `backgrounds/`, `3d-packs/`, `brand/`, `stickers-and-cutouts/`, and `icons-and-ui/`.
- **`assets/manifest.json`** — Machine-readable index (path, category, dimensions, format, background type, description, tags) of every custom asset and the 5 reference videos.

**Agents: check [`assets/manifest.json`](assets/manifest.json) and `assets/custom/` first, and reuse a matching real asset before drawing procedural primitives.** See [`assets/README.md`](assets/README.md) for blend-mode tips (`screen`/`lighten` for black backgrounds, `multiply` for white backgrounds).

> **MANDATORY LOGO RULE:** Every TELES ADS video MUST display the official agency logo (`assets/custom/brand/telesads-official-logo.png`) on the final end-card / outro beat. Never invent, draw, or substitute a random or placeholder logo. For a ready-to-use transparent cutout, use `assets/custom/brand/telesads-logo-transparent.png` with a soft grounded drop shadow and no white box.
