# Two Lights · Character study

This self-contained revision of the Hindi pilot keeps the original six lines and 15-second edit. The characters were redrawn in JavaScript. All textures, highlights and movement are generated in code. The renderer uses the supplied Director timeline and procedural sound. The four reference clips stay outside this package.

### What to look for

- **7.50–10.20 s** — A woman looks down, blinks, then looks up. Her brows lift at slightly different heights. The irises stay brown as two tiny lights appear in each eye. The hard edge of a window shadow, the under-eye folds and the marks on her skin describe the form.
- **10.20–15.00 s** — Two lights resolve into an animal. A long nasal bridge, small reflective eyes, broken rosettes and directional fur give the leopard its shape. The burned wick in the foreground connects the last shot to the first. Watch the eyelids at 14.42 s.
- **Texture and finish** — Fine contour strokes sit above soft painted shadows. Stipple follows the character rather than sliding across the screen. The encoder retains more detail in the dark fur and skin than the first cut.

[Watch the web preview](out/two-lights-ink.mp4) · [Open the gallery](../../analysis/ink/visuals/README.md) · [Animation code](film.js) · [Direction sheet](DIRECTION.md)

![Eight frames of the ink edition](storyboard.jpg)

The checked-in MP4 is a smaller 1080p encode. The default render creates the master at up to 8.5 Mbps. To generate the smaller version directly from the intermediate picture, use `TELES_ENCODE=web bash build.sh mix` after rendering. Both versions have 450 frames at 30 fps, use the same animation, and share the original Hindi track.

### Build on CPU

Use Bash, Node.js 22 with npm, Python 3.11, FFmpeg with libx264 and ffprobe, and DejaVu Sans Bold. A Hindi WAV, timing file and captions are bundled. No API key is needed.

```sh
cd examples/two-lights-ink
npm install --no-save --no-audit --package-lock=false @napi-rs/canvas@0.1.100
node preview.cjs 0.9,3.6,7,8.15,9.8,10.9,12.3,13.85,14.42,14.93
bash build.sh cpu
python3 verify.py
```

Inspect `check/cpu.jpg` before a final render. The verifier checks the frame count, audio stream, duration, speech cue boundaries and a complete decode. Use the CPU Canvas build for the look in the submitted film.

### Edit a shot

Use `DIRECTION.md` for the timing plan and `film.js` for the drawing. The portrait uses `faceBase`, `humanEye` and `woman`. The leopard uses `furHues`, `furLines`, `catBase`, `leopardEye` and `leopard`. Give hair and fur stable seeds, preserve the silhouette in shadow, and key the gaze before the head settles.

### Optional voice regeneration

For a new script, edit the six time slots in `script.json`. Speak in Devanagari and write the screen copy in Roman Hindi. The browser is unnecessary. Install espeak-ng and FFmpeg before running these commands in the example folder. The first synthesis downloads the Kokoro model.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install torch --index-url https://download.pytorch.org/whl/cpu
python -m pip install 'kokoro==0.9.4' 'transformers<5' 'numpy<2.3'
python voice.py --voice hm_omega --speed 1.04
python captions.py
bash build.sh cpu
```

The film already contains its subtitles. Use `subtitles.srt` only if the edit calls for a separate track.
