# TELES ADS Style Bible (`telesstyle`)

For illustrated Hindi mysteries, use the separate [ink character and lighting guide](analysis/ink/visuals/README.md) and [redrawn code](examples/two-lights-ink/film.js). The campaign directions below apply to agency reels.

Reverse-engineered from 5 benchmark vertical (9:16) motion-graphics reels. Every visual, camera, typography, UI, and audio rule below is designed to be executed **100% in code** (HTML5 Canvas 2D / Three.js r170 via `skills/director/`) paired with **free local realistic TTS** (`kokoro-onnx`) and **48 kHz procedural SFX** (`skills/director/lib/sound.js`).

---

> **MANDATORY LOGO RULE:** Every TELES ADS video MUST display the official agency logo (`assets/custom/brand/telesads-official-logo.png`) on the final end-card / outro beat. Never invent, draw, or substitute a random or placeholder logo.

---

## 1. Visual Identity & The 4 Core Sub-Styles

The TELES ADS visual language blends four distinct yet cohesive sub-styles across a vertical retention arc. Timings in this section describe the short 15-second promo; client case studies default to the 30-second format in Section 10:

| Sub-Style | Primary Canvas | Signature Elements | Role in a 15s Reel |
|---|---|---|---|
| **A. Editorial Architectural Grid** (Videos 1, 3, 4) | Off-white `#F7F7F5` with thin `1px` `#E2E2DC` 64px architectural grid + subtle dark geometric/botanical corner anchors | Bold sans + serif italic contrast, soft bottom-right overhead drop shadows, ticking glowing counters, animated 2D bar/line charts, dashed callout pills | **Hook (0–2.5s) & Data Proof (2.5–6.0s)** |
| **B. SaaS / Fintech Bento UI** (Video 5) | Clean `#F8FAFC` / `#FFFFFF` or vivid accent wipe (`#16A34A`, `#2563EB`) | Rounded bento cards (`24–28px` radius), animated macOS/iOS cursor hover & click, green `LIVE` / `Received` sparkle badges, slot-machine rolling KPI counters, self-drawing sparklines | **Product / ROI Proof (6.0–10.5s)** |
| **C. High-Contrast Red/Black Kinetic** (Video 2) | Stark `#0B0B0D` dark canvas with faint `rgba(255,255,255,0.06)` perspective/3D grid | Aggressive word-by-word illumination, white-to-red (`#EF4444`) emphasis shifts with soft bloom, rapid scale punch, hard cuts & glitch swipes | **Climax / Pattern Interrupt (10.5–13.0s)** |
| **D. Minimalist 3D Monochrome / Dark Lockup** (Videos 1, 3) | Deep `#0A0D12` textured liquid/gradient or crisp monochrome studio | High-contrast geometric brand mark, clean white wordmark + URL + handle, final low-end sonic thud | **Brand Outro (13.0–15.0s)** |

---

## 2. Color System (Exact Hex Tokens)

### Light / Editorial Mode
- **Canvas Off-White**: `#F7F7F5` (never raw `#FFFFFF` for full backgrounds — prevents Director `BURNT OUT` and preserves shadow depth)
- **Architectural Grid Line**: `#E2E2DC` (`1px` stroke, `64px` spacing; major crosshairs every `256px` in `#D0D0C8`)
- **Primary Ink (Headlines)**: `#111318`
- **Secondary Ink (Body / Sub-labels)**: `#4B5563`
- **Deep Navy Accent (Hook Pills / Key Words)**: `#14213D`
- **Soft Studio Drop Shadow**: `rgba(15, 23, 42, 0.14)` offset `(10px, 16px)`, blur `28px`

### Accent & Data Visualization Tokens
- **Signal Red (Climax / Emphasis)**: `#EF4444` (glow `rgba(239, 68, 68, 0.45)`)
- **Telegram / SaaS Blue**: `#229ED9` and `#2563EB`
- **Fintech / Live Green**: `#16A34A` (pill bg `#DCFCE7`, text `#15803D`)
- **Glowing Counter Orange**: `#F97316` (glow `rgba(249, 115, 22, 0.38)`)
- **Editorial Purple**: `#7C3AED`
- **Lime Highlight**: `#84CC16`

### Dark / Kinetic Mode
- **Void Black**: `#0B0B0D`
- **Elevated Card Dark**: `#16181F` (border `1px solid rgba(255,255,255,0.10)`)
- **Dark Grid Line**: `rgba(255,255,255,0.06)`
- **Crisp White Type**: `#F8FAFC`

---

## 3. Typography System

- **Primary Display Sans**: `Inter`, `SF Pro Display`, `system-ui`, `-apple-system`, `Helvetica Neue`, `sans-serif`
  - **Weight Contrast Rule**: Alternate `800–900` (Black/ExtraBold) for punch words with `400–500` (Regular/Medium) for setup words. Tight tracking (`-0.03em` on headlines).
- **Editorial Accent Serif Italic**: `Georgia`, `Playfair Display`, `Times New Roman`, `serif` (`italic 600`)
  - Paired directly beside heavy sans-serif (`"Telegram Ads" [900 sans] + "That Actually Scale" [italic serif]`) — signature of Reference Video 4.
- **Tabular Numerals**: Always use monospace or tabular spacing for ticking counters and slot-machine ROI cards (`950M+`, `3.8x`, `$0.02`) so digits never jitter horizontally.
- **Vertical Safe Zones (1080×1920)**:
  - Top safe margin: `180px` (avoids status bar / platform chrome)
  - Bottom safe margin: `280px` (avoids TikTok/Reels/Shorts captions & buttons)
  - Left/Right safe margin: `84px`

---

## 4. Motion, Easing & Spring Physics

Never use linear motion (except real mechanical ticks/clocks). Every move obeys anticipation -> impulse -> settle:

| Motion Type | Director `ease` / Formula | Duration | Notes |
|---|---|---|---|
| **Text Slam / Kinetic Reveal** | `pull: 0.10, ease: 'launch'` or cubic-bezier `(0.16, 1, 0.3, 1)` | `0.24–0.38s` | Pair with vertical motion blur or opacity ramp + `thud`/`pop` SFX on landing |
| **Bento Card Pop-In** | Spring overshoot `1 - e^(-7t) * cos(11t)` (subtle 4–6% overshoot) | `0.35–0.45s` | Stagger stacked cards by `0.08–0.12s` |
| **Whip-Pan Transition** | `ease: 'io'` across `1920px` Y or `1080px` X | `0.28–0.42s` | Add directional streak/motion blur at peak velocity + `whoosh` SFX at peak |
| **Cursor Click & Badge Sparkle** | Move `0.35s (io)` -> press scale `0.92` (`0.08s`) -> release `1.0` + 6 radial sparkle lines | `0.55s total` | Sync `click` SFX at press frame, `chime`/`pop` at badge reveal |
| **Slot-Machine / Ticking Counter** | Power ease-out `1 - (1 - p)^3` over `1.1–1.4s` | `1.2s` | Emit `tick` SFX every 0.12s during climb, `pop` on lock |
| **Self-Drawing Chart / Arrow** | `ease: 'out'` stroke-dashoffset / polyline progress `0 -> 1` | `0.7–1.0s` | Bars grow staggered `0.07s` apart before arrow draws across peaks |

---

## 5. Signature Transitions

1. **Vertical Whip-Pan Down** (Editorial Grid -> Data Proof): Continuous architectural grid scrolls rapidly upward (`-1920px`) with vertical blur lines, giving the illusion of one infinite architectural poster.
2. **Diagonal / Zoom Bento Wipe** (Data Proof -> SaaS UI): Card scales up and wipes diagonally into a crisp bento workspace.
3. **Hard Cut to Dark Mode** (SaaS UI -> High-Contrast Red/Black): Instant 1-frame cut from `#F7F7F5` to `#0B0B0D` on a strong vocal downbeat + heavy `hit`/`thud` SFX.
4. **Radial Iris / Smooth Push Lockup** (Dark Mode -> Outro): Clean radial scale-in to brand mark + URL + X handle.

---

## 6. 15-Second Vertical Retention Pacing Formula (Short Promos Only)

| Segment | Time | Frames (@30fps) | Visual Goal | Audio / VO Goal |
|---|---|---|---|---|
| **1. Hook** | `0.0–2.5s` | `0–75` | Immediate visual anchor on frame 0 (never black). Bold pill + high-contrast sans/serif headline slam. | Punchy pattern-interrupt opening line + `whoosh` + `thud` |
| **2. Data Proof** | `2.5–6.0s` | `75–180` | Vertical whip-pan into ticking counter + animated bar/line chart + 3 staggered dashed badges. | Credibility stat + rapid `tick` SFX + ascending `pop`s |
| **3. SaaS Bento UI** | `6.0–10.5s` | `180–315` | Interactive Telegram Ad card, animated cursor click -> green `LIVE` sparkle badge -> rolling ROAS/CPC cards. | Product mechanism + `click` + `chime` + `pop` |
| **4. High-Contrast Climax** | `10.5–13.0s` | `315–390` | Hard cut to `#0B0B0D` dark 3D grid, word-by-word illumination, glowing red hero word. | Emotional punchline + `hit` + `riser` |
| **5. Brand Outro** | `13.0–15.0s` | `390–450` | Clean `TELES ADS` geometric mark, `telesads.com`, `@TelesAdsx`, hold cleanly to final frame. | Crisp CTA + resolving `chime` + clean fade |

---

## 7. Audio & Voiceover Rules

1. **Voiceover First**: Generate realistic VO with `voice/generate_voice.py --engine kokoro --voice am_michael` (or `--engine edge`) and inspect `timing.json` so every scene cut lands on a natural phrase boundary.
2. **Procedural SFX**: Synthesize 48 kHz stereo SFX with `skills/director/lib/sound.js` (`whoosh`, `thud`, `tick`, `click`, `pop`, `chime`, `hit`, `riser`).
3. **Final Mix Levels (FFmpeg)**:
   - Voiceover: foreground, clear, high-pass at `80 Hz`, gentle compression, `-14 LUFS` target.
   - Procedural SFX + subtle bed: ducked `-9 to -12 dB` under voice so every word is effortlessly intelligible on phone speakers.
   - Output codec: H.264 (`libx264`, `yuv420p`, `crf 18`), AAC stereo `48 kHz` `192 kbps`, `-movflags +faststart`.


---

## 8. Studio-Grade 3D & UI Asset Standard (No Flat Primitives)

**NEVER ship flat 2D Canvas circles, flat rainbow rectangles, or untextured vector icons as hero assets.** Every TELES ADS reel must match agency-grade studio motion design by combining **real Three.js r170 PBR WebGL 3D** with **Apple/Wise-grade layered UI** and **real optical post-effects**:

### 1. Real Three.js PBR 3D Composited with Alpha Transparency
- In a `stage: '2d'` Director film, instantiate a dedicated offscreen `THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })` at `1080×1920` inside `setup(D)`, enable `ACESFilmicToneMapping` and `PCFSoftShadowMap` (`2048×2048`), and composite `g.drawImage(webglRenderer.domElement, 0, 0, 1080, 1920)` directly onto the architectural 2D canvas.
- **Procedural Studio Softbox Environment (`PMREMGenerator`)**: Bake an overhead main softbox, warm left key panel, cool right rim strip, thin top-front specular highlight bar, and subtle floor bounce into `scene.environment`. This gives obsidian-chrome, brushed aluminum, and sapphire glass objects razor-sharp, high-contrast studio reflections.
- **Physical Materials (`MeshPhysicalMaterial`)**: Use `metalness: 0.85–0.96`, `roughness: 0.08–0.16`, `clearcoat: 1.0` for obsidian-chrome & brushed metal, and `transmission: 0.62`, `ior: 1.48`, `thickness: 0.85` for frosted sapphire glass tiles.
- **Real Grounded Shadows**: Place an invisible `THREE.ShadowMaterial({ opacity: 0.22–0.24 })` floor plane beneath 3D hero sculptures (flying jets, beveled 3D monolith bar charts, floating spheres) so every 3D object casts a real soft directional shadow onto the architectural drafting grid.
- **One Hero 3D Sculpture Per Act**:
  - Hook: Sculpted obsidian-chrome & brushed-metal 3D emblem/jet + orbital chrome ring + glossy chrome & sapphire orbs.
  - Data Proof: Extruded beveled 3D monolith bars (`ExtrudeGeometry` with `bevelSegments: 5`) in progressive luxury finishes (obsidian → slate → cobalt → sapphire → amber-orange) + 3D `TubeGeometry` trend curve + gleaming chrome sphere.
  - SaaS UI: Subtle 3D frosted-glass accent tiles floating in background depth behind the UI cards.
  - Dark Climax: 3D perspective glowing obsidian grid + tilted 3D metallic-obsidian cards with gold EMV chips & crimson rim lighting + 3D metallic 4-point sparkles.
  - Outro: Sculpted 3D brushed-chrome & obsidian-glass brand emblem rotating heroically under sapphire rim lights.

### 2. Apple / Wise-Grade Fintech Bento UI
- **Multi-Layer Elevation Shadows**: Combine a wide soft ambient shadow (`rgba(15,23,42,0.085)`, blur `52px`, offsetY `24px`) with a tight contact shadow (`rgba(15,23,42,0.05)`, blur `10px`, offsetY `3px`), a `1.5px` hairline border (`rgba(15,23,42,0.08)`), and a subtle top inner glass specular sheen.
- **Interactive Micro-Physics**: Smooth macOS cursor easing onto a primary CTA pill -> physical button press (`scale 0.955`) -> emerald `✓ Campaign Live` state swap + `● LIVE` status pill + 12-ray radial sparkle burst.
- **Balanced Stacked KPI Cards**: Pair left-aligned rolling odometer KPIs (`3.8x`, `$0.02`) and tinted delta pills with right-aligned anti-aliased glowing gradient-fill area sparklines + glowing endpoint dots.

### 3. True Masked Vertical Rolling Odometer Digit Reels
- Never simply increment a static text string (`Math.round(n)`). Clip each KPI counter inside a tight vertical window and roll individual digit columns vertically with staggered revolutions and subtle velocity blur while spinning fast, snapping sharply onto the final value (`950M+`, `3.8x`, `$0.02`).

### 4. Editorial Typography, Velocity Motion Blur & Depth-of-Field Framing
- **Typography**: Pair heavy tight-tracked sans (`Inter` 900 with metallic obsidian vertical gradient fills) against refined editorial serif italics (`Playfair Display` italic). Maintain generous negative space and verify zero overlap with 3D assets.
- **Studio Lighting & Foreground DoF**: Light architectural canvases use a warm radial studio spotlight (`#FFFFFF → #F2F2EC → #D5D6CE`), fine dashed drafting lines, sweeping translucent ribbon arcs, and large soft-blurred (`ctx.filter = 'blur(6.5px)'`) dark botanical silhouettes in opposite corners for real foreground parallax depth.
- **Velocity-Driven Whip-Pan Motion Blur**: Render directional vertical optical streaks and translucent velocity wash proportional to `panVel` during whip-pans, alongside Director's `--blur 4` multi-sample shutter averaging.

---

## 9. Custom Asset Library & Official Logo

- Consult `assets/manifest.json` and browse `assets/custom/` (`backgrounds/`, `3d-packs/`, `brand/`, `stickers-and-cutouts/`, `icons-and-ui/`) **before** drawing procedural primitives; prefer the supplied real assets for backgrounds, props, stickers, and UI.
- Composite by the manifest `background` field: `screen`/`lighten` for black-background assets, `multiply`/`darken` or luminance keying for white-background assets (see `assets/README.md`).
- **Brand Outro (final 2–4 seconds):** the end-card must show the official agency logo `assets/custom/brand/telesads-official-logo.png` (glossy black rounded-square 3D tile, "TELESADS / ADVISORY / EXPLICIT CONTENT"), optionally with `telesads.com` and `@TelesAdsx`. Prefer the ready-made transparent cutout `assets/custom/brand/telesads-logo-transparent.png`, drawn with a soft grounded drop shadow and no white box. Never invent, draw, or substitute a random or placeholder logo.

---

## 10. Default 30-Second Client Case Study — 6-Act Storytelling Breakdown ("Mini-Lecture")

**Every client case-study video defaults to ~30 seconds (29–32s)**, unless the user explicitly requests another length. Write a connected story that teaches *why* and *how* the campaign worked, rather than just flashing stats. The 15-second formula in Section 6 remains available for short agency promos.

Flagship reference: [`examples/trading-signals-30s/`](examples/trading-signals-30s/README.md) (30.6s, user-approved).

| Act | Time | Story & Visuals | Background |
|---|---|---|---|
| **1. Hook / Problem** | `0.0–6.6s` | Open on the client's common problem, then wipe to a teaser of the verified result. | Dark contrast opener (obsidian + neon waves) → crisp wipe to a light editorial grid/gradient. |
| **2. Starting Point & Scaling Challenge** | `6.6–12.0s` | Show the real **Before** proof screenshot (framed in a phone mockup with a zoomed callout) and explain why scaling was hard. | Light editorial grid with a subtle accent wash. |
| **3. The Playbook / Strategy Breakdown** | `12.0–19.0s` | Four-pillar mini-lecture: numbered animated flow cards reveal the real tactics in sequence, with illustrated ad/UI previews. Explain why each step mattered. | Subtle shift to a different pastel or cool editorial grid. |
| **4. The Proof / After Reveal** | `19.0–23.2s` | Reveal the real **After** screenshot, then a Before vs. After comparison and an animated growth curve. | Another distinct pastel/grid treatment, such as a soft green growth glow. |
| **5. The Math / Unit-Economics Climax** | `23.2–26.2s` | Dark bento breakdown of unit economics (e.g. spend ÷ new members = cost per member), ending with one memorable takeaway. | High-contrast dark obsidian climax. |
| **6. Official TELES ADS Agency Logo Outro** | `26.2–30.6s` | Mandatory transparent cutout of the official logo, `assets/custom/brand/telesads-logo-transparent.png` (derived from `telesads-official-logo.png`), with a soft grounded drop shadow and **zero white box**, plus a CTA pill and handles. | Clean studio grey-white outro. |

- Use only verified campaign facts and **real Before/After screenshots** from the client's case study (e.g. `telesads.com`). Never fabricate or alter proof screenshots; clearly treat drawn ad/UI previews as illustrations.
- Connect the acts causally: problem → starting point and challenge → strategy → proof → economics and lesson → call to action.
- Generate the voiceover first and align act changes to `audio/timing.json`. Prefer a shorter, natural script over overly fast narration; leave roughly 3–4 seconds for the outro to land.

---

## 11. Mandatory Dynamic Background Changing Across Acts & Beats

**Every video MUST change backgrounds purposefully between acts and key beats. Never leave one static flat background across the whole video.** The user specifically approved and likes the background changes in `examples/trading-signals-30s/`.

- Default progression: **dark neon-waves opener → crisp wipe to light editorial grid/gradient → subtle pastel/grid shifts for strategy & proof → high-contrast dark obsidian climax → clean studio grey-white outro**.
- Use the curated backgrounds in `assets/custom/backgrounds/` (indexed in `assets/manifest.json`) together with clean Canvas linear/radial gradients, tints, and wipes.
- Tie each change to the story and the voiceover: a strong dark/light contrast marks a major turn; subtler shifts between light acts keep strategy and proof readable.
- Use crisp wipes, whip-pans, or decisive cuts, paired with procedural transition SFX. Avoid random, distracting, or flickering changes.
- Keep text, real screenshots, and the official logo legible against every background. Plan the background for each act in the direction sheet and verify the changes in the final contact sheet.
