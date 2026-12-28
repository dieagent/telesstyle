# Assets

Central asset library for `telesstyle` videos. Agents should pull reference motion/lighting cues from `reference-videos/` and reuse brand/3D/UI files placed in `custom/`.

## Structure

- `reference-videos/` — The 5 original TELES ADS style reference videos analyzed in [`analysis/scene-by-scene-prompts.md`](../analysis/scene-by-scene-prompts.md):
  - `01-monochrome-3d-agency-grid.mp4` (33.5s, 9:16 — Monochrome 3D architectural grid)
  - `02-reference-17s-a.mp4` (17.9s, 9:16 — Reference video 2)
  - `03-3d-money-lantern-whip-pan.mp4` (5.0s, 9:16 — 3D money & glowing lantern whip-pan)
  - `04-reference-17s-b.mp4` (17.9s, 9:16 — Reference video 4)
  - `05-saas-fintech-bento-ui.mp4` (21.8s, 9:16 — SaaS/Fintech bento UI & rolling counters)
- `custom/` — Uploaded brand logos, 3D props, PNG cutouts, icons, fonts, and custom media assets used directly by code-rendered scenes.
