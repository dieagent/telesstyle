# Make the next illustrated mystery

[Play Two Lights](examples/two-lights-ink/out/two-lights-ink.mp4) · [Read the shot guide](analysis/ink/SHOT_PROMPTS.md) · [Open the film code](examples/two-lights-ink/film.js) · [See the research](RESEARCH_REPOS.md)

**Use the redrawn version for new stories.** Start with the [character reference gallery and source links](analysis/ink/visuals/README.md). The right column below shows the target treatment. The [first pass](examples/two-lights-15s/) is retained for comparison.

![Reference, original pilot and redrawn pilot](analysis/ink/visuals/character-comparison.png)

## Copy this brief to your coding agent

> Read AGENT_HANDOFF.md, skills/director/SKILL.md, analysis/ink/SHOT_PROMPTS.md, analysis/ink/visuals/README.md and examples/two-lights-ink/DIRECTION.md. Use the ink portrait and leopard in examples/two-lights-ink/film.js as your baseline. Keep the eyes proportionate, the contours varied and the fine texture attached to the subject. Make a new, original 15-second Hindi motion comic in a separate examples folder. If I supply a topic, use it. Otherwise tell a mystery about a railway platform where a shadow arrives before its owner. Lead with the clue in frame one. Give it an ordinary explanation, let a witness see something impossible and change the meaning of the clue in the last two seconds. Leave the final image alive long enough to understand.
>
> Use only code for the images and animation. Draw characters, expressions, props, scenery, textures and lights yourself in Canvas with the bundled Director engine. Animate the action inside each composition. Use depth parallax and deliberate cuts. No image or video generation service, stock footage, copied source frames or still-image slideshow. Write new lines, synthesize them with free local Kokoro Hindi and time the animation to the actual takes. Add restrained procedural foley and readable Roman Hindi captions. Keep this a story unless I request an ad.
>
> Deliver the completed 1080 × 1920, 30 fps H.264 MP4 with stereo AAC, the source, direction sheet, recorded dialogue, timing JSON and SRT. Run the render, review the pictures twice, listen to the mix and verify the decoded file. Do not stop at a storyboard. Keep publishing separate.

## How the four shorts work

| Reference | Best place to study | Direction to carry into a new story |
|---|---|---|
| [0885 · identity](analysis/ink/SHOT_PROMPTS.md#1000090885mp4--the-disputed-identity) | The opening tableau and the storm | Repeat a shape or prop across a change of identity. Let the hand or the eyes answer a question. |
| [0886 · leopard](analysis/ink/SHOT_PROMPTS.md#1000090886mp4--the-leopard-and-the-ember) | The ember in darkness | Hide information in the lighting. A warm point against blue can become evidence without a caption explaining it. |
| [0887 · ring](analysis/ink/SHOT_PROMPTS.md#1000090887mp4--the-ring-and-the-false-funeral) | The hand, ring and reaction | Keep the hand on the same side of frame through a cut. Use a tiny object to motivate the move into close-up. |
| [0888 · visitor](analysis/ink/SHOT_PROMPTS.md#1000090888mp4--the-night-visitor) | Doorway and sight lines | Stage the threshold, hold on the listener, then reveal what is just outside the frame. |

The [110 entries](analysis/ink/SHOT_PROMPTS.md) cover camera angles and movement, subject action, expression, composition, setting, light, sound and transitions. They include changes within continuous shots. Camera and staging are reconstruction directions. The repository includes five selected reference stills and the analysis of all four uploads. You can use every prompt without downloading the original footage.

### Look up any of the 7,498 frames

Run from the repository root with Python 3. No third-party package is needed to use the index.

```sh
python3 analysis/ink/prompts.py 0886 --frame 1854
python3 analysis/ink/prompts.py 0888 --time 32.1 --json
python3 analysis/ink/prompts.py 0887 --all > /tmp/ring.jsonl
python3 analysis/ink/prompts.py --all > /tmp/frames.jsonl
```

An agent can also decompress [the full prompt set](analysis/ink/frame-prompts.jsonl.gz) with gzip. Each line is a JSON object with the shot instructions, frame number, timestamp, position within the action, three color bands, luma and an interframe change measurement. The shot direction is shared across a beat. Frame-specific values describe that moment. They do not track every joint or identify a physical lens. Source frames start at zero at 24 fps. Use seconds to transfer timings into a 30 fps composition. Colors are scene averages, so preserve contrast with separately chosen highlight and shadow colors.

[shots.psv](analysis/ink/shots.psv) is the editable shot list. If changing the notes alone, use `python3 analysis/ink/prompts.py --guide` and regenerate the compressed export with `python3 analysis/ink/prompts.py --all | gzip -n -9 > analysis/ink/frame-prompts.jsonl.gz`. If boundaries change, the four measurement CSVs also need rebuilding with `python3 analysis/ink/measure.py /path/to/private-clips`, NumPy and FFmpeg. Keep private inputs outside the checkout.

## Direct the next 15 seconds

| Time | Picture and movement | Voice and edit |
|---|---|---|
| 0–2.2 s | Show one lit object close enough to name. Start motion on frame one. | Put the odd fact in the first breath. Cut on the object. |
| 2.2–5.4 s | Open to its surroundings. Shift foreground faster than roofs and mountains. Keep the object legible in the wide shot. | Give one rule of the world. One short line. |
| 5.4–7.5 s | Return to the object. A physical cause changes it. Let smoke, cloth, hair or dust follow through. | Time a small sound to contact. Leave space after it. |
| 7.5–10.2 s | Hold on the witness. Move the gaze first, widen the upper lids, then raise the brows. Let the light change on the face. | The witness notices a contradiction. Cut along their gaze. |
| 10.2–13 s | Match the earlier shape into a second composition. Reveal the contour before the whole answer. | Withdraw the ambience for a moment. Leave the question open. |
| 13–15 s | Let the answer move once, then hold. Keep its silhouette and eyes clear. | Give the shortest line to the reversal. Finish the sound tail inside the cut. |

In the pilot the eye follows the same amber shape from a clay lamp to a window, to reflections in a woman's eyes, to two pupils in the brush. [DIRECTION.md](examples/two-lights-ink/DIRECTION.md) has the specific camera and lighting plan. Build an equivalent visual connection with a different prop.

**Drawing.** Plan the foreground, subject, atmosphere and far landscape as separate planes. Draw the eyelids, pupils, highlights and brows independently. Shade with ink edges, broken hatching and seeded paper grain. Keep each practical light linked to the glow on the skin, ground and adjacent props. A camera move should reveal something.

**Captions.** Put one short phrase on screen at a time. Start near 69% height and move it when it obscures evidence. Use a dark outline, warm white and a single gold clue or red contradiction. Render text after the camera transform. Review on a phone at normal speed.

**Sound.** Use short Devanagari sentences for the model and Roman Hindi for the picture. Listen for the last vowel of each take. Rewrite cramped lines. Keep foley under speech and let the room go quiet before the answer. The sample contains no music.

## Render the supplied film

### GitHub

Open [Render Two Lights](https://github.com/dieagent/telesstyle/actions/workflows/ink-render.yml) and select **Run workflow** on main. Download **two-lights-film** and **director-checks** from the completed run. The first step checks the composition in the browser. The production pass renders the same drawing functions on CPU with Director's motion and sound. It works without a discrete GPU.

For a new recording, [run the Hindi voice workflow](https://github.com/dieagent/telesstyle/actions/workflows/two-lights.yml) and download **two-lights-hindi**. Replace the audio files in the example and commit them with the edited script before running the picture job. The two workflows are manual, have read-only repository permissions and upload artifacts. They never update main, send a social post or require a paid voice API. On your own fork, use its Actions tab.

### Linux or a Bash shell

Use Node 22 with npm, Python 3.11, FFmpeg and ffprobe with libx264, and DejaVu Sans Bold. On Ubuntu, the system packages are `ffmpeg fonts-dejavu-core`. The voice WAV is bundled. Re-render it only after changing the script or voice.

```sh
cd examples/two-lights-ink
npm install --no-audit --no-fund --no-save --package-lock=false @napi-rs/canvas@0.1.100
node preview.cjs
bash build.sh cpu
python3 verify.py
```

The repository includes a 1080p web preview. A normal build writes the full-bitrate master. To generate the smaller copy from an existing picture render, use `TELES_ENCODE=web bash build.sh mix`.

Open `check/cpu.jpg` for stills and `out/two-lights-ink.mp4` for the finished short. The build also verifies the MP4. For the optional browser picture check, run `node skills/director/scripts/direct.mjs check examples/two-lights-ink/film.js` from the repo root on a machine with Chrome. Use the CPU path for the production encode. Full-size WebGL stills can fail on a headless machine.

### Regenerate the voice

Run inside the example folder with espeak-ng and FFmpeg installed. The first use downloads the model and packages. No model weights or access keys are stored in this repository.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install torch --index-url https://download.pytorch.org/whl/cpu
python -m pip install 'kokoro==0.9.4' 'transformers<5' 'numpy<2.3'
python voice.py --voice hm_omega --speed 1.04
python captions.py
bash build.sh cpu
```

The [six dialogue cues](examples/two-lights-ink/script.json) contain the speech, caption, start and deadline. In a caption use `/` for a line break, `*word*` for gold and `!word!` for red. [voice.py](examples/two-lights-ink/voice.py) writes a 24 kHz mono stem and actual end times. [captions.py](examples/two-lights-ink/captions.py) updates the inline captions and [plain SRT](examples/two-lights-ink/subtitles.srt). The final MP4 already has captions burned in. Do not overlay the SRT a second time.

### Fork a new episode

Copy the tracked example into a sibling directory before editing. Keep shared Director libraries in place. Replace the drawing functions, scene timing, sound cues and script. Rename output paths in the mixer and verifier. The included pilot is locked to 15 seconds and six lines. For an 18–20 second commission, update the duration in film.js, voice.py, preview.cjs, finish.sh and verify.py together. Move the final fade and update the expected line count and frame count. At 20 s and 30 fps expect 600 decoded frames. Update workflow paths for the new episode if you want to run it on GitHub.

**Review pass one** — Read the picture without sound. Confirm the clue, reaction and twist can be followed, with no stray frames, missing props, cropped eyes or obstructive subtitles. Check both sides of every cut.

**Review pass two** — Listen to the final encode on a small speaker. Recheck eye movement, syllable ends, captions, the reveal and the last frame. Run the verifier. For the supplied film it checks 450 decoded frames, 15 seconds, 1080 × 1920, H.264 yuv420p, 48 kHz stereo AAC, matching voice cues and a clean decode.

## Restore a downloaded backup

Unzip the snapshot first. Use Git 2.28 or newer and Python 3.9 or newer. Sign in to your Git host with its normal credential manager or SSH. Create an **empty** repository without an initial README, license or branch. On Windows open `PUSH.cmd`. On macOS open `PUSH.command`. Paste the empty remote URL when prompted. You can also run the following command from the extracted folder.

```sh
python3 PUSH.py
```

The launcher checks the files against BACKUP.sha256, copies only the snapshot into a temporary Git checkout, pushes one new main commit and verifies its ID. It refuses a destination with existing refs. Use the untouched ZIP for restoration. After editing, use normal Git commits. The ZIP preserves tracked files and executable flags. History, repository settings, secrets, installed packages and model caches stay outside the snapshot.
