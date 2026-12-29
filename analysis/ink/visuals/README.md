# Character references for Hindi motion comics

[Agent brief](../../../AGENT_HANDOFF.md) · [Animation source](../../../examples/two-lights-ink/film.js) · [Watch the redraw](../../../examples/two-lights-ink/out/two-lights-ink.mp4) · [110 shot directions](../SHOT_PROMPTS.md)

Use the **right column** as the working example for the next story. The left column shows the source material. The center shows the first pass, with oversize eyes, even lighting and a rounded muzzle. The new version uses slimmer eyes, light falling across three-dimensional facial features, and textured ink strokes.

![The source stills, original cut and redrawn pilot at comparable moments](character-comparison.png)

## What to borrow from each reference

Click a still to inspect it at its source resolution. The five stills come from four clips. They are visual references only. All artwork in the short is drawn from code, with no photographic inputs.

| Reference | Action and light | Apply it in code |
|---|---|---|
| [![Woman behind the curtains](references/0885-woman.jpg)](references/0885-woman.jpg) | **0885 · 31.625 s**. Blue cloth crops the face. One narrow light crosses the brow, nose and chin. | Use the soft-edged shadow in [woman](../../../examples/two-lights-ink/film.js#L417). Keep the far eye legible. Give the brows different heights. |
| [![Witness lit from below](references/0886-witness.jpg)](references/0886-witness.jpg) | **0886 · 17.000 s**. Low warm light picks out the lower lids, stubble and cheek folds. A cool rim separates the head from the room. | Layer washes, broken contours and stipple as in [faceBase](../../../examples/two-lights-ink/film.js#L251). Shade before adding tiny hairs. |
| [![Leopard in the ravine](references/0886-leopard.jpg)](references/0886-leopard.jpg) | **0886 · 78.875 s**. A dark head fills the frame. A coal catches the underside of the muzzle. | Use [furHues](../../../examples/two-lights-ink/film.js#L494) for the form, [furLines](../../../examples/two-lights-ink/film.js#L560) for hair directions and [leopardEye](../../../examples/two-lights-ink/film.js#L651) for the moving lid. |
| [![Rider at sunset](references/0887-rider.jpg)](references/0887-rider.jpg) | **0887 · 17.708 s**. A thin moustache, an angular jaw and the tilt of a brow carry the emotion. Warm sky outlines the fabric. | Give each character their own proportions. Use a distinct silhouette and subtle changes of gaze. Vary the width and length of individual strokes. |
| [![Surprised night visitor](references/0888-visitor.jpg)](references/0888-visitor.jpg) | **0888 · 5.917 s**. A raised gaze, sweat, cool face paint and warm neck light sell the surprise. | Animate [the eyelids and gaze](../../../examples/two-lights-ink/film.js#L359) independently. Keep texture fixed to the moving skin. |

## Eight frames from the revised film

| Flame · 0.90 s | Village · 3.70 s | Wick · 7.00 s | Glance · 7.63 s |
|---|---|---|---|
| [![Flame](redrawn/01-flame.jpg)](redrawn/01-flame.jpg) | [![Village](redrawn/02-village.jpg)](redrawn/02-village.jpg) | [![Wick](redrawn/03-wick.jpg)](redrawn/03-wick.jpg) | [![Glance](redrawn/04-glance.jpg)](redrawn/04-glance.jpg) |
| **Reflections · 9.60 s** | **Eyes · 10.90 s** | **Leopard · 13.80 s** | **Blink · 14.40 s** |
| [![Reflections](redrawn/05-reflections.jpg)](redrawn/05-reflections.jpg) | [![Eyes](redrawn/06-eyes.jpg)](redrawn/06-eyes.jpg) | [![Leopard](redrawn/07-leopard.jpg)](redrawn/07-leopard.jpg) | [![Blink](redrawn/08-blink.jpg)](redrawn/08-blink.jpg) |

### Review a new shot

1. At phone size, cover the captions. The direction of the eyes and the cause of the reaction should still be clear.
2. At full size, look for broken line weights at the brow and eyelashes, forelock strands, shaded nostrils, seams and fur direction. Let the largest shadows stay quiet.
3. Scrub from a glance into a blink. The upper lid travels over the iris. Skin grain, dots and hair roots stay attached. Separate the timing of the pupils, brows and mouth.
4. Watch the final MP4, including the darkest shot. Check that a sharp edge survives compression and that a warm reflection stays local to the light source.

### Find the matching code and frame numbers

The [frame index](index.json) records the file, exact zero-based frame and source rate. The source clips run at 24 fps. The pilot runs at 30 fps. The reference stills are exported from their original clips. The revised stills come from the high-bitrate master. The comparison uses close crops.

```sh
python3 analysis/ink/prompts.py 0885 --frame 759
python3 analysis/ink/prompts.py 0886 --frame 1893
python3 analysis/ink/visuals/stills.py --output /tmp/pilot-stills
```

The last command uses FFmpeg and the included preview. To export from the master, first run the default render. To regenerate the five source frames and index as well, pass `--originals /path/to/local-clips`. The source MP4s remain outside the repository.
