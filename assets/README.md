# Assets

Central asset library for `telesstyle` videos. **Before drawing any procedural primitive, check [`manifest.json`](manifest.json) and `custom/` for a real asset that fits.**

> **MANDATORY LOGO RULE:** Every TELES ADS video MUST display the official agency logo (`assets/custom/brand/telesads-official-logo.png`) on the final end-card / outro beat. Never invent, draw, or substitute a random or placeholder logo.

## Structure

```text
assets/
├── README.md                 # This index
├── manifest.json             # Machine-readable index of every asset (path, size, background, tags)
├── reference-videos/         # The 5 original TELES ADS style reference videos
└── custom/
    ├── backgrounds/          # Gradients, grain, grids, neon plates, animated GIF
    ├── 3d-packs/             # 3D icon sheets and 3D props
    ├── brand/                # telesads-official-logo.png + telesads-logo-transparent.png (official logo)
    ├── stickers-and-cutouts/ # Paper/collage, pixel art, halftone cutouts, stickers
    └── icons-and-ui/         # Icons, cursors, stick figures, UI elements
```

Custom assets: **67 unique** (from 75 uploads; 8 exact duplicates removed).

| Folder | Count | Contents |
|---|---|---|
| `custom/backgrounds/` | 13 | Full-frame gradient, grain, grid, neon and geometric plates (plus one animated GIF) to use behind scenes. |
| `custom/3d-packs/` | 17 | Glossy 3D icon sheets and standalone 3D props (folders, magnifying glass, glass cursors). |
| `custom/brand/` | 1 | Official TELES ADS brand assets. |
| `custom/stickers-and-cutouts/` | 22 | Collage/paper elements, pixel art, halftone cutouts, stickers and props. |
| `custom/icons-and-ui/` | 14 | Minimal icons, cursors, stick figures, notification/download/search UI elements. |

## Official Logo

![TELES ADS official logo](custom/brand/telesads-official-logo.png)

- File: `assets/custom/brand/telesads-official-logo.png` (1024×1024 PNG) — glossy black rounded-square 3D tile reading **TELESADS / ADVISORY / EXPLICIT CONTENT** on a light grey studio background.
- In `manifest.json` it is flagged `"official_logo": true` and `"required_outro_asset": true`.
- It must appear on the final end-card / outro of every TELES ADS video. The light grey backdrop can be dropped with `multiply` on light end-cards, or crop/mask to the tile; on dark end-cards, present the tile as a card or key out the grey backdrop.
- Ready-to-use cutout: `assets/custom/brand/telesads-logo-transparent.png` (548×543 PNG with real alpha). Draw it directly and add a soft grounded drop shadow; do not place it inside a white box.
- Never invent, draw, or substitute a random or placeholder logo.

## Backgrounds (`custom/backgrounds/`)

| File | Size | Background | Description |
|---|---|---|---|
| `bg-abstract-blue-purple-gradient.jpg` | 674×1200 | gradient | Abstract soft gradient with periwinkle/blue glow blobs fading into dark charcoal at the bottom. |
| `bg-animated-hourglass-halftone-purple.gif` | 1080×1920 (44 frames, 5.01s) | gradient | Animated GIF (1080x1920, 44 frames, ~5.0s, loops): split composition with a halftone hourglass, clock, star and halftone dots on grey left, purple gradient with light streaks on right. |
| `bg-blue-gradient-diagonal.jpg` | 736×1308 | gradient | Smooth blue gradient from pale steel blue at the top to deep royal blue at the bottom. |
| `bg-dark-purple-vertical-gradient.jpg` | 736×1308 | gradient | Near-black background with a vertical magenta-purple light streak on the right. |
| `bg-light-grain-paper-texture.jpg` | 640×1136 | light | Light grey/white subtle grainy paper texture. |
| `bg-light-grid-dots-hashtag-barcode.jpg` | 445×787 | light | Light grey background with dotted grid, window-like shadows, bold black hashtag symbols in corners and a small barcode at bottom right. |
| `bg-light-grid-pastel-blobs.jpg` | 736×1308 | light | Off-white background with a faint grid and soft pink and blue pastel gradient blobs. |
| `bg-light-grid-soft-shadow.jpg` | 736×1308 | light | White background with a faint grey grid and soft blurred diagonal shadow shapes. |
| `bg-lime-neon-grid-blobs.jpg` | 736×1308 | dark | Black background with a faint grid and soft lime/neon-yellow blurred organic blobs. |
| `bg-purple-glow-arc.jpg` | 736×1472 | gradient | Deep purple gradient with a glowing lavender curved arc sweeping from the lower left. |
| `bg-purple-grid-fade.jpg` | 736×1308 | gradient | Purple perspective grid fading from dark at the top into bright violet at the bottom. |
| `bg-purple-neon-waves.jpg` | 736×1308 | dark | Dark navy background with glowing purple neon wavy ribbon lines. |
| `bg-purple-stars-grid.jpg` | 736×1308 | gradient | Purple gradient with white sparkle stars, starbursts and a small grid patch. |

## 3D Packs & Props (`custom/3d-packs/`)

| File | Size | Background | Description |
|---|---|---|---|
| `3d-folder-graffiti-silver.jpg` | 600×600 | light | Silver 3D folder covered in black marker graffiti/tags, slightly open. |
| `3d-folder-graphic-design-silver.jpg` | 736×736 | light | Silver metallic 3D folder labelled "GRAPHIC DESIGN" on light grey. |
| `3d-folder-macos-blue.jpg` | 736×736 | light | Blue macOS-style 3D folder on white. |
| `3d-icon-pack-blue-glass-cursors-heart.jpg` | 736×484 | light | Six blue glass 3D icons: cursor arrows, heart chat bubble, star, lightning bolt, battery, pixel heart. |
| `3d-icon-pack-blue-glass-grid-a.jpg` | 736×1104 | light | Grid of ~16 translucent blue glass 3D icons (folders, documents, charts) on pale blue. |
| `3d-icon-pack-blue-glass-grid-b.jpg` | 736×1104 | light | Grid of ~15 translucent blue glass 3D icons (arrows, documents, folders, charts) on pale blue. |
| `3d-icon-pack-blue-glass-grid-c.jpg` | 736×1104 | light | Grid of ~12 translucent blue glass 3D icons (folders, charts, documents) on pale blue. |
| `3d-icon-pack-blue-glass-grid-d.jpg` | 736×1104 | light | Grid of ~12 translucent blue glass 3D icons (lock, rocket, butterfly, charts) on pale blue. |
| `3d-icon-pack-blue-objects-row.jpg` | 736×414 | light | Blue glossy 3D objects: rocket, folder, laptop, infinity, document, truck, globe, airplane on pale blue. |
| `3d-icon-pack-colorful-light.jpg` | 735×820 | light | Sheet of ~25 colorful 3D icons (folders, charts, envelopes, documents) on off-white. |
| `3d-icon-pack-dark-business.jpg` | 736×920 | dark | Sheet of ~20 glossy 3D business icons (folders, envelopes, charts, locks) on dark navy. |
| `3d-icon-pack-dark-devices.jpg` | 736×920 | dark | Sheet of ~20 glossy 3D icons (folders, devices, locks, documents) in blue/purple on dark navy. |
| `3d-icon-pack-dark-purple-blue.jpg` | 736×920 | dark | Sheet of ~20 glossy 3D icons (folders, charts, rockets, envelopes, globes) in purple/blue on dark navy. |
| `3d-icon-pack-neon-communication.jpg` | 736×736 | dark | Four neon-blue outlined 3D icons on dark: headphones, chat bubbles, megaphone, robot assistant. |
| `3d-icon-pack-purple-finance-black.jpg` | 736×1104 | dark | Six purple glossy 3D finance icons on black: piggy bank, bank building, cash, gold pyramid, flame, telephone. |
| `3d-icon-pack-purple-productivity.jpg` | 736×736 | light | Grid of 9 purple 3D icons: bar chart, checkmark, joystick, lock, folder, document, card, link, battery on white. |
| `3d-magnifying-glass.jpg` | 736×736 | light | 3D magnifying glass with black handle and silver rim on white. |

## Brand (`custom/brand/`)

| File | Size | Background | Description |
|---|---|---|---|
| `telesads-official-logo.png` | 1024×1024 | light | OFFICIAL TELES ADS AGENCY LOGO: glossy black rounded-square 3D tile with white condensed text "TELESADS / ADVISORY / EXPLICIT CONTENT" on a light grey studio background. Mandatory on every video outro/end-card. |
| `telesads-logo-transparent.png` | 548×543 | transparent | Derived transparent cutout of the official logo, ready for outros. |

## Stickers & Cutouts (`custom/stickers-and-cutouts/`)

| File | Size | Background | Description |
|---|---|---|---|
| `barcode-limited-edition-sticker.jpg` | 736×736 | dark | White barcode sticker with torn corner labelled "LIMITED EDITION" on black. |
| `chains-neon-purple-corners.jpg` | 736×736 | dark | Glowing purple/pink neon chain links in the top-right and bottom-left corners on black. Small TikTok watermark "@sim_designer" bottom right. |
| `clapperboard-film.jpg` | 736×1104 | light | Black-and-white film clapperboard on white. |
| `exclamation-mark-paper-cutout.jpg` | 736×736 | light | Grey paper-cutout style exclamation mark with white border on white. |
| `flying-paper-pages.jpg` | 736×1063 | dark | Two flying/falling printed paper pages on black. |
| `halftone-businessman-question-mark.jpg` | 735×742 | light | Black-and-white halftone businessman in a suit with a question mark for a head, on white. Has a faint Adobe Stock watermark. |
| `halftone-laptop-typing-hands-sticker.jpg` | 736×736 | checkerboard | Black-and-white halftone sticker of hands typing on a laptop with white sticker border, on a baked-in dark checkerboard. |
| `heart-sticker-pink-paper.jpg` | 736×736 | dark | Pink paper heart sticker with white border on black. |
| `megaphone-white-yellow-bolts.jpg` | 736×1308 | light | White megaphone with yellow lightning bolts on white. |
| `meme-muscular-wojak-flexing.jpg` | 736×736 | dark | Black-and-white line-art muscular meme character (wojak) flexing both arms on black. |
| `paper-airplane-notebook-page.jpg` | 736×736 | dark | Paper airplane folded from a lined notebook page with handwriting, on black. |
| `peeking-hand-fingers-over-edge.jpg` | 736×491 | checkerboard | Photographic hand with fingers curled over an edge (peeking/holding) on a baked-in white/grey checkerboard. |
| `phone-handset-coiled-cord.jpg` | 626×936 | light | Black vintage telephone handset hanging from a coiled cord on white. |
| `pixel-cursor-arrow-3d-white.jpg` | 736×584 | light | Large 3D pixel-art cursor arrow, white/grey with shadow, on white. |
| `pixel-dinosaur-black.jpg` | 600×600 | light | Black pixel-art dinosaur (Chrome offline dino style) on light grey. |
| `pixel-ghost-blue-straw-hat.jpg` | 736×736 | dark | Pixel-art blue ghost wearing a straw hat on black. |
| `pixel-invader-purple-speech-bubbles.jpg` | 735×450 | dark | Purple pixel-art space-invader character in front of two white speech bubbles on black. |
| `pixel-orange-blob-laptop-coffee.jpg` | 736×736 | light | Cute orange pixel blob character with a laptop and coffee mug on white. |
| `pixel-star-3d-yellow-magenta.jpg` | 736×736 | light | 3D voxel yellow pixel star character on solid magenta background (chroma-key the magenta). |
| `starburst-yellow-paper.jpg` | 736×736 | dark | Pale yellow paper starburst / 12-point star shape on black. |
| `sticky-notes-yellow-red-pin.jpg` | 736×736 | light | Two stacked yellow sticky notes pinned with a red push pin on white. |
| `tape-new-post-yellow-crossed.jpg` | 736×736 | light | Two crossed yellow strips of tape printed "NEW POST" (one blurred) on white. |

## Icons & UI (`custom/icons-and-ui/`)

| File | Size | Background | Description |
|---|---|---|---|
| `cursor-arrow-pixel-white.jpg` | 736×736 | dark | Small white pixel mouse cursor arrow on black. |
| `icon-app-thinking-person-question.jpg` | 735×415 | dark | Dark rounded-square app icon with a white thinking person and question mark, on black. |
| `icon-play-button-white-triangle.jpg` | 736×736 | dark | White rounded play triangle on black. |
| `icon-sparkle-starburst-white.jpg` | 736×736 | dark | White four-point sparkle / starburst shape on black. |
| `icon-typing-indicator-bubble.jpg` | 736×736 | dark | Small grey speech bubble with three dots (typing indicator) on black. |
| `icon-verified-badge-blue-check.jpg` | 736×736 | dark | Blue verified badge (scalloped seal) with white checkmark on black. |
| `stick-figure-confused-scribble-head.jpg` | 736×736 | dark | White stick figure in tie scratching head with a scribble cloud above (confused), glow, on black. |
| `stick-figure-decision-check-cross.jpg` | 736×736 | dark | White stick figure shrugging with a check mark on the left and an X on the right, soft glow, on black. |
| `stick-figure-thinking-question-marks.jpg` | 400×400 | dark | White thinking stick figure (hand on chin) with three question marks, on black. |
| `stick-figure-working-laptop-desk.jpg` | 504×360 | dark | White stick figure sitting at a desk working on a laptop, on black. |
| `ui-download-pill-48kb.jpg` | 735×644 | light | Grey pill button with download icon and "48 kB" text on white. |
| `ui-ios-messages-notification-banner.jpg` | 736×736 | dark | iOS-style "MESSAGES / now" notification banner with green Messages icon, on black. |
| `ui-search-bar-rounded.jpg` | 736×736 | light | Rounded outline search bar with magnifier icon on white. |
| `ui-selection-box-handles.jpg` | 736×736 | light | Thin purple rectangular selection box with resize handles (design-tool selection) on white. |

## Reference Videos (`reference-videos/`)

The 5 original TELES ADS style reference videos analyzed in [`analysis/scene-by-scene-prompts.md`](../analysis/scene-by-scene-prompts.md):

| File | Size | Duration | Description |
|---|---|---|---|
| `01-monochrome-3d-agency-grid.mp4` | 640×1136 | 33.5s | Monochrome 3D architectural grid |
| `02-reference-17s-a.mp4` | 720×1280 | 17.9s | Reference video 2 (high-contrast red/black kinetic) |
| `03-3d-money-lantern-whip-pan.mp4` | 720×1280 | 5.0s | 3D money & glowing lantern whip-pan |
| `04-reference-17s-b.mp4` | 720×1280 | 17.9s | Reference video 4 (bold sans + serif italic editorial) |
| `05-saas-fintech-bento-ui.mp4` | 720×1280 | 21.8s | SaaS/Fintech bento UI & rolling counters |

## Usage Tips for AI Agents

1. **Look up assets first.** Load `assets/manifest.json`, filter `assets[]` by `category`, `tags`, or `background`, and use the `path` (relative to the repo root).
2. **None of the custom files have real alpha transparency** (they are JPEG/GIF, and the logo PNG is RGB). The `background` field tells you how to composite them:
   - `dark` (subject on black): in Canvas set `ctx.globalCompositeOperation = 'screen'` (or `'lighten'`) so black disappears and only the bright subject shows on the scene beneath. Reset to `'source-over'` afterwards.
   - `light` (subject on white/light grey): use `ctx.globalCompositeOperation = 'multiply'` (or `'darken'`) on light scenes so white disappears. On dark scenes, luminance-key the light background to alpha in an offscreen canvas (alpha = 255 − luminance, with a threshold) or crop tightly.
   - `checkerboard` (peeking hand, halftone laptop sticker): the checkerboard is baked into the JPEG, not transparency. Mask it out (e.g. segment by colour/edges into an offscreen canvas) or crop before compositing.
   - `gradient` / full-bleed plates: draw cover-scaled (`Math.max(W/w, H/h)`) as the scene background.
   - Magenta plate (`pixel-star-3d-yellow-magenta.jpg`): chroma-key the magenta to alpha.
3. **Animated GIF** (`backgrounds/bg-animated-hourglass-halftone-purple.gif`, 1080×1920, ~5s): decode frames ahead of time (e.g. with FFmpeg to a PNG sequence) and pick the frame by timestamp, since Canvas `drawImage` only paints a GIF's first frame.
4. **3D icon sheets** contain many icons in one image; crop the icon you need with `drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh)`.
5. **Watermarks:** `halftone-businessman-question-mark.jpg` has a faint Adobe Stock watermark and `chains-neon-purple-corners.jpg` has a small TikTok handle in the bottom-right; crop or avoid those areas.
6. **Outro:** always finish with `assets/custom/brand/telesads-official-logo.png` on the end-card.
