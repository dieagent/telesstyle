# Four illustrated mysteries

## Shot directions and frame index

The four reference films use a narrated Hindi motion comic. In each one, a repeated object or composition changes meaning. Build a new story around that reversal. The shot notes are production prompts, not a transcript or a claim about the original software, lenses or historical accuracy.

## How to use these directions

Create an original vertical 9:16 ink-and-wash motion comic in code. Layer dark varied line weight, modeled skin and cloth, painted grain, large clear eyes, weather and restrained depth parallax. Use the light motivated by the setting. Reserve a quiet strip for bold Roman Hindi with black outline and one gold clue or red reversal. Draw captions in code after staging. Preserve props, gaze direction and anatomy between poses.

Treat the camera directions as visual reconstructions. The source pictures run at 24 fps, 720 × 1280. Starting frames are inclusive, end times are exclusive. Numbering begins at zero. The 110 entries include camera setups, inserts and changes inside a shot. A flash or change of pose can start a beat without an edit. Hard boundaries follow the picture changes. Gradual reveals have editorial anchor frames.

Each entry supplies the camera, the blocking and expression, the set and light, then a transition or sound instruction. Combine the common direction above with any entry. Use the adjacent CSVs for measured guidance per frame. Run python3 analysis/ink/prompts.py 0886 --frame 1844 from the repo root to print a single prompt. Use --all to stream every frame as JSON Lines.

## What to reuse

1. Make a prop occupy the same screen coordinates twice. On its second appearance, change one clue. A body disappears, the eye opens, a document changes hands or a flame becomes a pair of eyes.
2. Draw foreground, subject, atmosphere and far plane separately. Move the foreground about twice as far as the middle plane and let the distant plane drift a fraction as far. Link a practical light to its reflections. Keep mouths restrained and spend the animation budget on hands, eyes and fabric.
3. Cut on a noun, an eyeline or the instant a hand makes contact. Let reactions breathe. An unbroken hold sells a small movement. Reserve fast zooms for decisive evidence. Use neither a dissolve on every cut nor automatic camera shake.
4. Put Roman Hindi near 69% of picture height, or above the action when hands or faces occupy that space. Start near 5% of frame width for body type. Use a thick dark stroke, white letters and just one colored word. Composite type after camera motion.
5. Keep Hindi VO close and dry. Change the rhythm for dialogue, make a pocket of silence before the answer and attach a restrained physical sound to each contact. Do not copy narration, recordings or melodies.

## Picture coverage

| Source | Story | Frames | Picture length | Beats | Median beat |
|---|---|---:|---:|---:|---:|
| 1000090885.mp4 | The disputed identity | 1910 | 79.583 s | 29 | 2.79 s |
| 1000090886.mp4 | The leopard and the ember | 1920 | 80.000 s | 26 | 3.38 s |
| 1000090887.mp4 | The ring and the false funeral | 1832 | 76.333 s | 30 | 2.25 s |
| 1000090888.mp4 | The night visitor | 1836 | 76.500 s | 25 | 3.21 s |

## 1000090885.mp4 · The disputed identity

Begin on an impossible image. Use the shroud, then the geometry of two pairs of eyes, then the empty chair. Let each object argue for a different explanation. At 39–45 seconds a burst of hard effects and shorter narration clauses marks the storm, then the raised hand changes the story.

### 5-01 · The pyre · 0.000–5.917 s · f0–141

**Camera**  
Open, low diagonal close view. Hold the horizon behind the upper third.

**Action and expression**  
Lay a garlanded white shroud across rough dark logs from lower left to upper right. Keep the covered face still. Four witnesses recede, their expressions unreadable.

**Environment and light**  
Blue Himalayan ridges, dark firs, a ribbon of mist. Light the folds from several shifting orange flames. Lift sparks in staggered arcs.

**Edit and sound**  
Keep the establishing place and gold year above the mourners. Let the fires move before the words. Cut on the paradox.

Midpoint band averages, top to bottom · `#403f4e`  `#7f615b`  `#5a4747`

### 5-02 · A visitor · 5.917–9.083 s · f142–217

**Camera**  
Hard cut to floor height, head-on, centered between tall doors. Creep back slightly as feet advance.

**Action and expression**  
Show only ash-marked feet under a saffron hem. One heel lifts while the opposite foot takes weight. Lag the robe by three frames.

**Environment and light**  
Polished black and ochre stone checks reflect the ankles. Pool of lamplight on the left, cold exterior behind.

**Edit and sound**  
Pin the time jump high. Move the reflection in reverse vertical phase with the foot.

Midpoint band averages, top to bottom · `#301c1f`  `#5b3f3d`  `#543931`

### 5-03 · The likeness · 9.083–12.583 s · f218–301

**Camera**  
Cut to a centered, nearly flat portrait. Push into the frame.

**Action and expression**  
A young royal in red with gold necklaces holds a calm direct gaze, neatly curled moustache. Let his painted eyes stay fixed.

**Environment and light**  
Carved gilt frame, indigo damask wall, tiny candle below left. Move only a stripe of warm light across the varnish.

**Edit and sound**  
Preserve the pupil spacing for the later identity match.

Midpoint band averages, top to bottom · `#311e16`  `#55301b`  `#36231b`

### 5-04 · Widowhood · 12.583–15.417 s · f302–369

**Camera**  
Hard cut to a straight overhead insert. Frame the forearms from the bottom edge.

**Action and expression**  
A red-sleeved hand slides bangles from the opposite wrist and leaves them by folded white cloth. Express reluctance in a small pause before release.

**Environment and light**  
Dark polished wood, powder container and gold lid upper right. Rake amber highlights around the rings.

**Edit and sound**  
Retain the still life for a beat after the moving hand withdraws.

Midpoint band averages, top to bottom · `#5b413a`  `#5b372b`  `#241111`

### 5-05 · At the river · 15.417–19.583 s · f370–469

**Camera**  
Cut wide across the steps. Drive a strong push toward the tiny seated figure until his left-facing profile dominates.

**Action and expression**  
An ascetic with tied hair, ash on his torso and prayer beads sits by a fire. Keep the shoulders bowed. The beads move less than the flame.

**Environment and light**  
Layer stone steps, low boats, blue water and a dotted far bank. Pan nearer steps more than distant spires. Flicker orange along the torso.

**Edit and sound**  
Time the move so the silhouette resolves before cutting to his face.

Midpoint band averages, top to bottom · `#1f314f`  `#4c4858`  `#232a41`

### 5-06 · The eyes open · 19.583–21.708 s · f470–520

**Camera**  
Cut frontal from profile, close portrait. Ease closer with eyes centered.

**Action and expression**  
Hold the bearded ascetic with closed lids. Lift both lids into a pale, arresting stare. Keep his jaw relaxed.

**Environment and light**  
Blue waterfront dissolves into soft lights. Lift exposure across the brow and add a tiny iris catchlight.

**Edit and sound**  
Stop the push before the next insert. Use a quiet breath.

Midpoint band averages, top to bottom · `#1e1e28`  `#4c4043`  `#47393a`

### 5-07 · Memory of the prince · 21.708–22.625 s · f521–542

**Camera**  
Match cut into the painted face, same gaze height and interocular spacing.

**Action and expression**  
Replace ash and beard with smooth cheeks and a thin moustache. Let the eyes stay fixed while the viewer compares them.

**Environment and light**  
Chestnut varnish, warm gold streak and red collar. Keep a dark edge vignette.

**Edit and sound**  
Under a second. Do not animate the portrait as a talking face.

Midpoint band averages, top to bottom · `#41291b`  `#643e27`  `#342019`

### 5-08 · Return of the stare · 22.625–23.083 s · f543–553

**Camera**  
Cut back on the pupils. Hold a little under half a second.

**Action and expression**  
Return to the ascetic with eyes wide, beard and knotted hair locked in place.

**Environment and light**  
Warm pale face against deep blue bokeh. Match the previous catchlight.

**Edit and sound**  
Short visual confirmation, then reverse angle.

Midpoint band averages, top to bottom · `#24222b`  `#564848`  `#4c3d3e`

### 5-09 · Question at night · 23.083–26.000 s · f554–623

**Camera**  
Hard reverse to the veiled woman, eye-level medium close-up. Push in gently.

**Action and expression**  
She grips a small brass lantern low on screen right. Arch inner brows, part her lips and search the viewer's face.

**Environment and light**  
Rain slants against the dark structure. Spill honey light upward onto her lower lid and veil edge.

**Edit and sound**  
Keep the lantern hand visible so the next light source makes sense.

Midpoint band averages, top to bottom · `#302a35`  `#6b514d`  `#8d7460`

### 5-10 · The name · 26.000–28.792 s · f624–690

**Camera**  
Reverse to a face-filling view of the ascetic. Preserve the lantern at the right edge.

**Action and expression**  
Hold an unwavering straight gaze. Animate only a slight mouth opening and a crease above his nose.

**Environment and light**  
Hanging brass lamp warms his right cheek. Cold hair rim and individual dark beard wisps against navy.

**Edit and sound**  
Hold on the name. Gold emphasis belongs to a single word.

Midpoint band averages, top to bottom · `#3d2921`  `#613e2d`  `#372422`

### 5-11 · Recognition · 28.792–30.625 s · f691–734

**Camera**  
Hard reaction close-up, a second push toward the sister.

**Action and expression**  
Raise fingertips to parted lips. Close the eyes and pitch the head very slightly forward, from disbelief to relief.

**Environment and light**  
Warm cheek against cool shadow. Let rain pass behind the foreground fingers.

**Edit and sound**  
Stagger hand and eyelids. Let the response finish before the contrasting cut.

Midpoint band averages, top to bottom · `#332a33`  `#6e4e48`  `#7f6657`

### 5-12 · The dissenting widow · 30.625–34.083 s · f735–817

**Camera**  
Cut to a narrow slit between curtains. Widen it into a centered bust.

**Action and expression**  
Reveal another woman in white. Keep one eye lit and the other obscured. Firm mouth, small brow contraction and level chin signal refusal.

**Environment and light**  
Dark blue cloth wings, a hard shaft of warm light on half the face. Keep the shadow boundary straight.

**Edit and sound**  
Make the cloth the mask, not a crossfade. Mark the denial in red.

Midpoint band averages, top to bottom · `#25283c`  `#3a3544`  `#383950`

### 5-13 · The account begins · 34.083–38.792 s · f818–930

**Camera**  
Hard cut to lateral full-figure tracking at night.

**Action and expression**  
Bearers carry a covered body on a horizontal bier. Flex knees out of phase, bob the poles together and swing lanterns after each footfall. Faces remain silhouettes.

**Environment and light**  
Heavy cloud contours, distant pavilion, dark grass and a broken clay pot in fast foreground parallax.

**Edit and sound**  
Keep the bier near midheight as the ground scrolls. Let the narrator bridge time.

Midpoint band averages, top to bottom · `#1a223b`  `#2c3048`  `#151624`

### 5-14 · Set down · 38.792–39.208 s · f931–940

**Camera**  
Cut wider, side-on, horizon high. Set the bier low and centered.

**Action and expression**  
The four figures are now standing, small and rigid around the shroud. Lanterns glow underneath.

**Environment and light**  
Wet bank with pools, bare branches and stacked dark clouds. Reserve a bank of sky for the flash.

**Edit and sound**  
Short pre-storm hold. Do not count the flash as a new location.

Midpoint band averages, top to bottom · `#131b34`  `#3c3c50`  `#141626`

### 5-15 · Storm break · 39.208–41.792 s · f941–1002

**Camera**  
Flash inside the existing wide shot, anchored camera.

**Action and expression**  
Send the figures running toward opposite edges. Let a large dark runner cross near the lens after the others move.

**Environment and light**  
Brief cold sky flare recovers through falling rain. Ripple the lanterns in puddles. Keep the white bundle fixed.

**Edit and sound**  
Thunder accent and running silhouettes wipe parts of the frame. Cut down to the ground.

Midpoint band averages, top to bottom · `#121931`  `#2f344c`  `#16192a`

### 5-16 · The empty bier · 41.792–43.667 s · f1003–1047

**Camera**  
Hard overhead cut into an extreme detail. Pull rapidly back along the discarded cloth.

**Action and expression**  
Begin on mud and a soggy hem, then reveal an empty bamboo stretcher, crushed flowers and a tipped lantern. No face appears.

**Environment and light**  
Slate wet soil, brown grooves, pale cloth with a red border. Let pooled water kick back sudden warm and cold flashes.

**Edit and sound**  
Accelerate near the middle, decelerate into the full evidence view. Keep the empty center legible.

Midpoint band averages, top to bottom · `#56495a`  `#694244`  `#241d29`

### 5-17 · After the flash · 43.667–44.583 s · f1048–1069

**Camera**  
Second exposure hit within the top view. Lock the wider composition.

**Action and expression**  
The shroud lies diagonally off the empty frame. Freeze the evidence while the last sparks die.

**Environment and light**  
Brief pale lightning isolates the bamboo against dark mud, then the shadows close again.

**Edit and sound**  
Short red verdict and a low impact, followed by a clean cut.

Midpoint band averages, top to bottom · `#1d1a1d`  `#2f2b32`  `#1c1a25`

### 5-18 · A pulse · 44.583–46.583 s · f1070–1117

**Camera**  
Cut tight to a vertical wrist against sky. Keep the rescue grip central.

**Action and expression**  
Hands with rudraksha bracelets secure a rising forearm at two heights. The loose fingers curl one after another, the only sign of life.

**Environment and light**  
Fine rain, blue-black night above and soft fire below. Orange rim traces wet knuckles.

**Edit and sound**  
Separate the rescuers' grip and the rescued person's response by several frames.

Midpoint band averages, top to bottom · `#191f34`  `#4e4048`  `#493537`

### 5-19 · Lost years · 46.583–50.500 s · f1118–1211

**Camera**  
Hard cut to distant profile silhouettes. Track alongside the walkers.

**Action and expression**  
Four robed men stride to the right with staffs. One falls behind and reaches after the rest. Pose the torsos forward. Faces stay in shadow.

**Environment and light**  
Transition the same hill from rain-dark blue to stars and a pale dawn disc, then orange horizon.

**Edit and sound**  
Travel through palette and sky movement. Preserve the baseline of their feet.

Midpoint band averages, top to bottom · `#576584`  `#626d83`  `#101321`

### 5-20 · The accusation · 50.500–53.417 s · f1212–1281

**Camera**  
Smash cut to the widow's eyes, level and symmetrical. Push close enough to crop the chin.

**Action and expression**  
Start wide-eyed, unblinking. Kindle matching funeral flames inside her pupils while the central shadow bisects the face.

**Environment and light**  
Warm skin on the left, blue-black on the right. Clip the reflection to each iris.

**Edit and sound**  
Deliver the accusation in a single red beat. Match the burning clue back to the opening.

Midpoint band averages, top to bottom · `#2f272c`  `#6e534c`  `#362c37`

### 5-21 · The long hearing · 53.417–57.708 s · f1282–1384

**Camera**  
Cut to a wide courtroom over the ascetic's shoulder, with the bench above center.

**Action and expression**  
Show the coiled hair and saffron shoulder on the left, an empty seat draped in white on the right. Case bundles stack until they obscure the judge.

**Environment and light**  
Brown shelves, arched window slats, dusty sunbeam and tiny floating motes. Thin gold rim on hair.

**Edit and sound**  
Keep the hearing length above the stacks. Stagger files at uneven intervals.

Midpoint band averages, top to bottom · `#191923`  `#433433`  `#362628`

### 5-22 · Judgment · 57.708–59.417 s · f1385–1425

**Camera**  
Hard close insert across the table with a slightly elevated lens.

**Action and expression**  
A cuffed hand enters from the right, holds the mallet above the block, then swings down. Keep the thumb fixed on the handle.

**Environment and light**  
Warm polished wood, scattered stamped papers, tied case file and soft blue window behind.

**Edit and sound**  
Land the knock on contact. Keep the head down through the next boundary.

Midpoint band averages, top to bottom · `#282330`  `#58362a`  `#2f2323`

### 5-23 · Contact hold · 59.417–60.417 s · f1426–1449

**Camera**  
Stay in the close insert. Arrest all downward movement.

**Action and expression**  
Compress the grip over the grounded mallet. Papers frame the stroke, with no faces shown.

**Environment and light**  
A gold band and warm edge light separate the dark head from its base. Dust hangs above the desk.

**Edit and sound**  
One second of consequence before moving overseas.

Midpoint band averages, top to bottom · `#222231`  `#5e4036`  `#332625`

### 5-24 · The appeal · 60.417–61.792 s · f1450–1482

**Camera**  
Hard cut wide to a black steamship broadside. Maintain a calm horizon.

**Action and expression**  
Slide the ship against a large moon, drift the smoke opposite its travel. Keep people off screen.

**Environment and light**  
Midnight water, stars and dark cloud. Break moonlight and one cabin light into rippling vertical fragments.

**Edit and sound**  
Use a slow exterior as a bridge to the document.

Midpoint band averages, top to bottom · `#161c2e`  `#222c43`  `#0e111e`

### 5-25 · Final paper · 61.792–64.167 s · f1483–1539

**Camera**  
Hard cut to both hands at chest level, then tilt up from the parchment.

**Action and expression**  
A reader in robes holds the judgment upright. Unfold the sheet and slide the document lower so the older face can enter.

**Environment and light**  
Warm wood, cream sleeves, central paper crease and a thin gold year overhead.

**Edit and sound**  
Use restrained ink lines for text too small to read. Lead from the letter into the verdict.

Midpoint band averages, top to bottom · `#664533`  `#8f6549`  `#62473f`

### 5-26 · Older claimant · 64.167–67.000 s · f1540–1607

**Camera**  
Continue the upward reveal into a centered chair portrait.

**Action and expression**  
Gray beard, cropped gray hair, weary eyes. Lift the lids toward the viewer with a reserved, almost disbelieving look.

**Environment and light**  
Carved chair stiles create a second frame. Amber left key and narrow cold contour on the right.

**Edit and sound**  
Hold through the verdict. Keep the chair perfectly registered.

Midpoint band averages, top to bottom · `#2a2123`  `#573426`  `#482e27`

### 5-27 · Four days later · 67.000–72.083 s · f1608–1729

**Camera**  
Removal cut to the same chair without the man. Pull out to include the clock.

**Action and expression**  
Leave the folded judgment on a red cushion and a scarf over the right arm. The pendulum supplies the only repetitive action.

**Environment and light**  
Dark blue wall, timber floor, warm grazing light from left. Gold time marker high above the chair.

**Edit and sound**  
Move the pendulum independently of the camera. Leave space for a last red word.

Midpoint band averages, top to bottom · `#1e1c22`  `#35231d`  `#2a1712`

### 5-28 · Return to the fire · 72.083–79.083 s · f1730–1897

**Camera**  
Hard match back to the opening. Push into the cloth over the face.

**Action and expression**  
The shroud stays still as fire climbs the logs. A charred spot opens over the covered face and eats outward with an irregular glowing edge.

**Environment and light**  
Recover exactly the cold peaks and garland colors. Replace white folds with near-black ember-lined negative space.

**Edit and sound**  
Repeat the opener's staging, then change one detail. Stop with an unanswered question.

Midpoint band averages, top to bottom · `#64463f`  `#79615b`  `#735546`

### 5-29 · Black tail · 79.083–79.583 s · f1898–1909

**Camera**  
Cut cleanly to black. No camera move.

**Action and expression**  
Remove all figures, captions and particles.

**Environment and light**  
Full black, no vignette or watermark.

**Edit and sound**  
Twelve picture frames of rest. Separate any remaining audio padding from the picture timeline.

Midpoint band averages, top to bottom · `#000000`  `#000000`  `#000000`

## 1000090886.mp4 · The leopard and the ember

The coal is a light source, a cut point and the final explanation. Begin with ordinary conversation, a metallic fall and a conspicuous pause. Alternate coal-height views with far landscapes. Let a glint of light reveal the animal twice before showing the full head.

### 6-01 · Pass the hookah · 0.000–3.542 s · f0–84

**Camera**  
Open at rug height, slightly down on a brass hookah moving in from frame left. Keep the upper cup clear of the title.

**Action and expression**  
A hand offers the pipe to empty space. Loosen the fingers one joint at a time. The unattended stem tips and hot coals tumble out.

**Environment and light**  
Rough black bricks, striped wool and an amber fan of firelight on the fingers. Cool shadow swallows the right side.

**Edit and sound**  
Add the bold white headline above. Pause before the fall and let the flexible hose lag.

Midpoint band averages, top to bottom · `#3a231f`  `#4e2d23`  `#150f17`

### 6-02 · Impact · 3.542–4.333 s · f85–103

**Camera**  
Follow the falling vessel down in the same setup. Briefly hold its diagonal silhouette.

**Action and expression**  
The base lands sideways. Scatter the brazier, lid and red coals at different speeds. Throw the palm back and suspend it.

**Environment and light**  
Red-orange patches light rug fibers and the wooden stem from below.

**Edit and sound**  
Treat this as an impact phase. Match a metal clink and small crackles to successive contacts.

Midpoint band averages, top to bottom · `#1b141a`  `#693927`  `#4d251f`

### 6-03 · No reply · 4.333–8.333 s · f104–199

**Camera**  
Cut to straight overhead on the scatter. Keep the lid at upper right.

**Action and expression**  
The left hand reaches out reflexively, waits for help, then retreats slowly to the lower-left corner. No answering hand enters.

**Environment and light**  
Thin smoke over a brown and purple woven surface. Fade diffuse orange patches until only coal seams are hot.

**Edit and sound**  
Put the brief call high above the hand. Leave an audible gap after the unanswered call.

Midpoint band averages, top to bottom · `#21141b`  `#62362f`  `#3f2021`

### 6-04 · Focus beyond the ember · 8.333–12.750 s · f200–305

**Camera**  
Cut to rug level along the floor. Start on a single glowing coal. Rack focus past it.

**Action and expression**  
Suspend a hand at screen left, then let it soften into a foreground shape. The open doorway sharpens behind it.

**Environment and light**  
Vertical wooden jambs, warm plank edges, blue mountain skyline, stars. Keep red heat in the lower third.

**Edit and sound**  
Change the focal plane before revealing the animal. The door stays in the same place.

Midpoint band averages, top to bottom · `#231b23`  `#563534`  `#27181f`

### 6-05 · The threshold · 12.750–16.583 s · f306–397

**Camera**  
Cut to a wider sharp view through the same door, slightly low.

**Action and expression**  
A leopard stands across the opening, head turned back with two glints, a dark limp figure at its jaws. Let the tail trail to screen right.

**Environment and light**  
The open door frames a starry pass. Dark rosettes barely separate from the flank. Live embers remain in foreground.

**Edit and sound**  
Hold the tableau. Keep the eye glints brighter than the surrounding outline.

Midpoint band averages, top to bottom · `#1d1a22`  `#271e1f`  `#331e1d`

### 6-06 · Witness · 16.583–18.292 s · f398–438

**Camera**  
Hard reaction close-up square to a moustached man's face.

**Action and expression**  
Keep his mouth almost shut, lower jaw slack and eyes fixed forward. Raise one brow and tighten the creases under both eyes.

**Environment and light**  
Strong orange underlight, fine beard stubble, blue side rim and dark bricks out of focus.

**Edit and sound**  
Cut off the reaction early so the reaching hand completes it.

Midpoint band averages, top to bottom · `#4f2d25`  `#8b4733`  `#6c3929`

### 6-07 · Almost within reach · 18.292–22.042 s · f439–528

**Camera**  
Return overhead. Drift inward along the wrist.

**Action and expression**  
Spread bony fingers toward the round lid. Curl them against the edge without lifting it. Make the hesitation more important than the distance.

**Environment and light**  
Muted striped rug and a dying coal on the right. Cool the hand as it moves away from the fire.

**Edit and sound**  
Keep the line of text above the fingertips. Hold after contact in silence.

Midpoint band averages, top to bottom · `#191422`  `#3d282c`  `#23161e`

### 6-08 · Valley at night · 22.042–25.542 s · f529–612

**Camera**  
Hard wide establishing view. Hold the far snow range and drift through layered grass.

**Action and expression**  
Set pinprick village lights descending across the slope. A dark rounded mass in the close reeds slowly resolves into ears and a forehead.

**Environment and light**  
Indigo sky, thin crescent and steel-blue ridges. Dim the amber windows in groups.

**Edit and sound**  
Use the disappearing lights as a counting device. Leave the foreground black long enough to conceal the cat.

Midpoint band averages, top to bottom · `#141836`  `#11101a`  `#0b0c13`

### 6-09 · Hidden count · 25.542–27.333 s · f613–655

**Camera**  
Stay on the hill. Reveal by contrast in the foreground, with the horizon unchanged.

**Action and expression**  
A pair of yellow eyes opens over the barely modeled muzzle in dark stems. The cat watches without lunging.

**Environment and light**  
Gold headline numeral over the mountain band, dim villages behind. Keep the eye pair lower than the statistic.

**Edit and sound**  
Two scales of threat in one frame. Treat the number as a quotation from the reference, not verified reporting.

Midpoint band averages, top to bottom · `#1c213a`  `#0b0d1a`  `#0c0d13`

### 6-10 · Shut street · 27.333–29.458 s · f656–706

**Camera**  
Cut to a one-point view down an empty stone passage.

**Action and expression**  
Repeat heavy timber doors on both sides. Carry the eye toward the last doorway under a crescent. No people visible.

**Environment and light**  
Warm pools drop from oil lamps against cold blue cobbles and dark masonry.

**Edit and sound**  
Advance only a little. The next close-up picks one of the barriers.

Midpoint band averages, top to bottom · `#090d2a`  `#222133`  `#202339`

### 6-11 · Through the door · 29.458–31.542 s · f707–756

**Camera**  
Hard front insert on vertical boards and a horizontal iron latch.

**Action and expression**  
A spotted paw forces through a jagged hole high right. Bend the wrist downward. Leave fresh curved claw marks beside the bolt.

**Environment and light**  
Strip blue light between boards, orange lower spill and a pitch-black opening behind fur.

**Edit and sound**  
Start with the locked bolt clear. Bring claws past it with a short scrape.

Midpoint band averages, top to bottom · `#181416`  `#3a261e`  `#3b231b`

### 6-12 · The boy among the goats · 31.542–35.083 s · f757–841

**Camera**  
Cut to a wide interior with animals flanking an aisle. Push toward a tiny cot rear right.

**Action and expression**  
Separate overlapping horns and shaggy backs for parallax. A blanket covers the sleeping figure in the lit area, goats looking in different directions.

**Environment and light**  
Cool rough blocks and barred window. Small warm patch around the bed against blue fleece.

**Edit and sound**  
Float the count above the reveal. Preserve cot, window and goat placement for the morning reprise.

Midpoint band averages, top to bottom · `#191825`  `#2f2c3c`  `#1c1927`

### 6-13 · The same pen at dawn · 35.083–39.958 s · f842–958

**Camera**  
Time cut back wide on the same interior. Repeat the dolly toward the cot.

**Action and expression**  
The animals remain, but there is only a pale pillow and displaced blanket on the cot. Keep the still goats in the foreground.

**Environment and light**  
Cold gray diffuse daylight replaces the lantern, hard window square in the rear.

**Edit and sound**  
Reuse the camera path with one subtraction. Let the empty pillow answer before cutting.

Midpoint band averages, top to bottom · `#272a39`  `#4a4d5c`  `#404250`

### 6-14 · Story on a wall · 39.958–44.250 s · f959–1061

**Camera**  
Cut to a locked frontal view of firelit bricks.

**Action and expression**  
Crouched listeners frame the bottom corners. A staff-bearing human shadow stoops and becomes a four-legged cat shadow. Articulate spine, legs and tail against the wall.

**Environment and light**  
A small central flame is the projection source. Wobble the large soft shadow edges with that same light.

**Edit and sound**  
Change the silhouette on the wall while the real listeners stay still. This is hearsay in picture form.

Midpoint band averages, top to bottom · `#1b0d0c`  `#371a0f`  `#3f2419`

### 6-15 · At the doorway · 44.250–46.500 s · f1062–1115

**Camera**  
Hard cut medium frontal to an older ascetic in a deep opening.

**Action and expression**  
Bring in torches from both sides. Hands grip the robe and shoulders while the bearded man lifts frightened eyes and opens his mouth.

**Environment and light**  
Amber torches flank a nearly black interior. Pale beard strands and beads take the highlights.

**Edit and sound**  
Stagger the reaching hands so the crowd closes in around a fixed face.

Midpoint band averages, top to bottom · `#35221c`  `#34201e`  `#391c1a`

### 6-16 · Accusation · 46.500–48.500 s · f1116–1163

**Camera**  
Punch closer, still centered on the man's brow and eyes.

**Action and expression**  
Raise both eyebrows, make the whites visible and part the lower lip. Crop hands at the edges, with fists rising behind.

**Environment and light**  
Torches burn against the block wall, outlining sparse white hair and sweat lines.

**Edit and sound**  
Use the tighter crop for the accusation. Keep his reaction unspoken.

Midpoint band averages, top to bottom · `#32211e`  `#614035`  `#3b201b`

### 6-17 · Seven nights · 48.500–52.958 s · f1164–1270

**Camera**  
Cut to locked medium view through a barred window.

**Action and expression**  
The prisoner looks out while a guard lifts a lantern at the left. Add seven pale tally strokes across the lintel in sequence.

**Environment and light**  
Black vertical bars over saffron fabric, barred blue opening at back. Allow repeated warm and cool variations.

**Edit and sound**  
Pin the gold count high. Keep each new tally independent of subtitle changes.

Midpoint band averages, top to bottom · `#1b151b`  `#503734`  `#2e1c1e`

### 6-18 · Track in the dirt · 52.958–54.833 s · f1271–1315

**Camera**  
Hard cut, steep downward angle. Glide up a dark drag mark toward a broken opening.

**Action and expression**  
A tipped brass cup and rubble lie beside the track. Reveal the demolished wall and fallen timber. No people visible.

**Environment and light**  
Cold dusty ground with heavy scratches, dark hole, dim gold lip on the cup.

**Edit and sound**  
Lead with the track before widening enough to read the breach.

Midpoint band averages, top to bottom · `#423837`  `#463c3c`  `#544a49`

### 6-19 · Alibi · 54.833–56.083 s · f1316–1345

**Camera**  
Match the dark rectangular opening to a framed prison window.

**Action and expression**  
Place the same worried ascetic behind intact bars in the center. Keep his hands low against the sill.

**Environment and light**  
Purple-gray stone surrounds an amber rectangle. Preserve the robe and beard from the tally sequence.

**Edit and sound**  
Use the architectural match to explain simultaneous locations in one glance.

Midpoint band averages, top to bottom · `#332c37`  `#3d2c30`  `#211d29`

### 6-20 · A shot in the branches · 56.083–59.500 s · f1346–1427

**Camera**  
Hard cut along an empty road under a large spreading tree. Lock the horizon.

**Action and expression**  
Hide the shooter in leaves. Briefly illuminate the canopy, then raise a thin plume through it. No face resolves.

**Environment and light**  
Dark blue hills, crescent low on the right. A single amber flash picks out branches and the path.

**Edit and sound**  
Set the year high in gold. Sync a sharp report to the brief light and let the smoke decay.

Midpoint band averages, top to bottom · `#0f142a`  `#12182d`  `#1d2237`

### 6-21 · The fallen cat · 59.500–63.833 s · f1428–1531

**Camera**  
Cut down to a low close portrait resting on stony ground.

**Action and expression**  
Let the heavy head settle between forepaws with half-closed green eyes. Study the spotted brow, muzzle pads and flat whiskers.

**Environment and light**  
Gray daylight, hazy wooded ridges. Tactile broken ink on layered fur and tiny highlights on the nose.

**Edit and sound**  
Slow the pace before moving to the one remaining eye.

Midpoint band averages, top to bottom · `#505158`  `#524c47`  `#292626`

### 6-22 · Into the pupil · 63.833–66.333 s · f1532–1591

**Camera**  
Continuous rapid push through the half-closed eye. Align the dark pupil with frame center.

**Action and expression**  
Stretch the field of view from full head to patterned fur to iris. The eyelids stay heavy.

**Environment and light**  
Cool muted green, brown and ivory race to black. Thin radial detail disappears at the center.

**Edit and sound**  
Use a near-black iris bridge. The consecutive large image changes belong to one move.

Midpoint band averages, top to bottom · `#514b48`  `#2b2928`  `#47413f`

### 6-23 · The road of the dead · 66.333–71.292 s · f1592–1710

**Camera**  
Emerge from the dark into a foggy road. Pull high and back to expose its many bends.

**Action and expression**  
Small men carry a bier away from the viewer past pale wrapped forms along the roadside. Reduce stride amplitude as they recede.

**Environment and light**  
Gray hills, low drifting mist bands, ochre earth and sparse grass. No hard direct sun.

**Edit and sound**  
Use depth and a slow retreat to expand one event into a valley-wide memory.

Midpoint band averages, top to bottom · `#474d57`  `#565658`  `#2c2a2b`

### 6-24 · A single coal · 71.292–74.167 s · f1711–1779

**Camera**  
Cut close to a profile under a pale shroud. Hold a low horizontal ridge of cloth.

**Action and expression**  
A hand lowers tongs diagonally from upper right, carrying one ember toward the covered mouth. Pause just above contact.

**Environment and light**  
Night blue hills barely visible. Let localized gold light enlarge over the folds as the coal approaches.

**Edit and sound**  
Slow the last few centimeters. Carry the warm dot into the next shot.

Midpoint band averages, top to bottom · `#0e0f1f`  `#44363f`  `#24202d`

### 6-25 · Over the ravine · 74.167–76.667 s · f1780–1839

**Camera**  
Cut to a high distant view into a blue-black chasm.

**Action and expression**  
Track a tiny orange light dropping down between cliffs. Let it diminish into fog. No expressions visible.

**Environment and light**  
Black grass edges, indigo rock and several transparent strips of low mist.

**Edit and sound**  
Draw the eye with the only warm pixel cluster. Dip almost to black before the return.

Midpoint band averages, top to bottom · `#12182f`  `#0e1327`  `#060713`

### 6-26 · What was waiting · 76.667–80.000 s · f1840–1919

**Camera**  
Cut low to an ember near camera, then allow a face to appear beyond it.

**Action and expression**  
Lift a leopard's head out of near-black grass. The eyes catch, whiskers resolve and the nose hovers over the coal.

**Environment and light**  
Silver rim overhead, weak orange underlight, cold distant slopes. Keep most of the body invisible.

**Edit and sound**  
Pay off the same ember from the opening without another headline. End on direct eye contact.

Midpoint band averages, top to bottom · `#0d111d`  `#0b0a0e`  `#1e1115`

## 1000090887.mp4 · The ring and the false funeral

Build a daylight confidence trick with repeated camera marks. The ruby, closed eyes and abandoned sword each return with a changed meaning. Around 44–52 seconds leave room between short narrated clauses, hold the fingers, then cut quickly through the reactions.

### 7-01 · Pleading guard · 0.000–4.167 s · f0–99

**Camera**  
Open frontal, chest up. Frame the hands under the chin and hold both eyes high.

**Action and expression**  
An older uniformed man presses his palms together. Tears travel down weathered cheeks, his eyelids droop and his lips part. A covered body lies behind his shoulder.

**Environment and light**  
Blue-gray tunic, sand turban, misty plain, distant small mourners and faint yellow sun. Warm rim on the fingers.

**Edit and sound**  
Make the hands and tear tracks readable before the setup. Keep the opening pose for the loop.

Midpoint band averages, top to bottom · `#867673`  `#7a655c`  `#504c56`

### 7-02 · The open grave · 4.167–9.333 s · f100–223

**Camera**  
Hard cut to a high wide view looking down a dark pit toward a funeral party.

**Action and expression**  
Cluster six blue-clad men around a covered figure. Some kneel while others bow their heads. A shovel stands upright by spoil at right.

**Environment and light**  
Dry ochre soil, bare trees, pale fog and flattened low sun. A rectangular pit anchors the lower half.

**Edit and sound**  
Hold the group nearly still, then begin a measured sideways move past them.

Midpoint band averages, top to bottom · `#aba7b1`  `#7f685d`  `#8a6749`

### 7-03 · The other mounds · 9.333–11.292 s · f224–270

**Camera**  
Continue the lateral slide. Let the men, shovel and open hole leave left.

**Action and expression**  
Reveal repeating piles of soil receding into haze. No faces remain. Let the foreground bank pass faster than the far tree.

**Environment and light**  
Carry the warm sandy palette and pale sky across the entire move. Soft long cast shadows indicate uneven ground.

**Edit and sound**  
An in-shot reframe timed to a second discovery. Avoid a new angle mid-pan.

Midpoint band averages, top to bottom · `#b0acb7`  `#8d7563`  `#70523b`

### 7-04 · The rider · 11.292–13.292 s · f271–318

**Camera**  
Cut low to a medium frontal view above the horse's brow.

**Action and expression**  
A slender man in jeweled turban and green tunic rides into the center. The head inclines toward the ground and the horse turns toward the left.

**Environment and light**  
Gold sunrise behind the thin clouds, warm rim on the bridle and metallic buttons. Keep the field open.

**Edit and sound**  
Offset horse ears and loose turban tail from the torso movement.

Midpoint band averages, top to bottom · `#767c92`  `#716e5c`  `#55443c`

### 7-05 · First glimpse of the ruby · 13.292–17.208 s · f319–412

**Camera**  
Cut to a near-ground oblique macro. Ease down to the shrouded hand.

**Action and expression**  
Slightly curled fingers lie in dry grass. A gold band with a red oval stone catches attention. Hold the hand unnaturally still.

**Environment and light**  
Soft pasture and blurred dawn behind. Rake light across the tendons and send a single glint over the gem.

**Edit and sound**  
Put the red clue in the lower middle. Save the angle for the theft.

Midpoint band averages, top to bottom · `#8b8c96`  `#896853`  `#65564f`

### 7-06 · Calculation · 17.208–18.708 s · f413–448

**Camera**  
Cut up to the rider's frontal close-up.

**Action and expression**  
Narrow his eyes beneath the turban jewel. Hold a thin curled moustache and a taut, appraising mouth. The horse's ears barely reach the lower edge.

**Environment and light**  
Sun disc over his right shoulder, gold trim against dark emerald.

**Edit and sound**  
Pause before a short inventory of his costume. Do not talk through the reaction.

Midpoint band averages, top to bottom · `#7f777b`  `#a98f70`  `#26392e`

### 7-07 · The horse · 18.708–19.500 s · f449–467

**Camera**  
Fast side insert on the haunch, no head in frame.

**Action and expression**  
Show a circular brand next to a green saddle blanket. Allow a tiny shift of weight under the leather straps.

**Environment and light**  
Brown coat, amber threads and a hard gold rim against the pale plain.

**Edit and sound**  
First of three short visual clues. Align the round brand with the later seal.

Midpoint band averages, top to bottom · `#6c6f73`  `#59412a`  `#4a372a`

### 7-08 · The cuff · 19.500–20.042 s · f468–480

**Camera**  
Hard cut downward to a dangling hand.

**Action and expression**  
Show the loose fingers and ornate green sleeve with a gold-stitched cuff. Imply ownership through fine detail.

**Environment and light**  
A warm edge skims the knuckles over an out-of-focus brown field.

**Edit and sound**  
Second insert, barely over half a second. Keep the hand moving only a little.

Midpoint band averages, top to bottom · `#4b6c5a`  `#6b5746`  `#46372c`

### 7-09 · The sword · 20.042–22.208 s · f481–532

**Camera**  
Hard cut to an extreme detail across his waist.

**Action and expression**  
Tilt the lacquered scabbard against the dotted green coat. Isolate the round stamped guard and worn gold fittings.

**Environment and light**  
Bright glints against folds of dark fabric. Shadows give the belt physical thickness.

**Edit and sound**  
Let this third clue last longer. Finish the inventory with a visual rhyme to the ring.

Midpoint band averages, top to bottom · `#224734`  `#495a3e`  `#2e3424`

### 7-10 · A helpful offer · 22.208–25.708 s · f533–616

**Camera**  
Cut back up to a medium head-on portrait of the rider. Slight push.

**Action and expression**  
His smile forms as one finger points down toward the body. Tilt the head, raise the brows and feign concern.

**Environment and light**  
Backlit turban rim, green coat, dark horse ears and low sun to the left.

**Edit and sound**  
Anchor the pointing fingertip just above caption level. Cut along its direction.

Midpoint band averages, top to bottom · `#8b7a72`  `#a18b79`  `#2a372d`

### 7-11 · The refusal · 25.708–29.750 s · f617–713

**Camera**  
Return to the low ring close-up.

**Action and expression**  
A blue sleeve and an open palm slide across the dead hand without taking the ring. Pause in a protective gesture. The ruby flashes.

**Environment and light**  
Keep the same dusty ground and low warm grazing light. Soft shadow links the hovering hand to the one below.

**Edit and sound**  
Hold both hands apart, then leave the stone unobstructed.

Midpoint band averages, top to bottom · `#888a96`  `#6f5547`  `#675a55`

### 7-12 · Dismount · 29.750–32.542 s · f714–780

**Camera**  
Cut to ankle height. Horse legs and an empty stirrup frame the upper image.

**Action and expression**  
Red leather boots drop from above, take weight on the ground and raise a puff of dust. Keep the pale hand at the left edge.

**Environment and light**  
Amber boot studs, green trousers, ivory stockings and gray-brown earth.

**Edit and sound**  
Let the stirrup continue swinging after the feet plant. Add a soft low footfall.

Midpoint band averages, top to bottom · `#58625e`  `#826658`  `#6a5a4d`

### 7-13 · Setting it aside · 32.542–34.250 s · f781–821

**Camera**  
Hard top-down cut on bare soil.

**Action and expression**  
Two green-sleeved hands lower the sheathed sword diagonally across frame, release the grip and withdraw.

**Environment and light**  
Metal bands catch the sun. Thin grass and little stones show scale and contact shadow.

**Edit and sound**  
Leave the abandoned object in view after both hands exit.

Midpoint band averages, top to bottom · `#675544`  `#755a44`  `#5b5642`

### 7-14 · Close your eyes · 34.250–35.958 s · f822–862

**Camera**  
Cut frontal, waist up. Hold the palm beside the face.

**Action and expression**  
The rider raises an open hand like an instruction. Drop his own lids and draw the mouth into a line.

**Environment and light**  
Backlit blue sky, long turban tail and a warm rim on the raised fingers.

**Edit and sound**  
Keep the palm silhouette distinct from the face. Cut to the group on the instruction.

Midpoint band averages, top to bottom · `#777583`  `#88785d`  `#394339`

### 7-15 · The six men · 35.958–37.583 s · f863–901

**Camera**  
Cut to a compact double row of three faces each, lens level.

**Action and expression**  
The men appear to comply. Close eyelids in small offsets, one man still peeking. Keep the old guard in the lower middle.

**Environment and light**  
Quiet blue uniforms blend into cool haze. Tan turbans carry the warmer light.

**Edit and sound**  
Save this exact arrangement. The eye state will reverse on the next visit.

Midpoint band averages, top to bottom · `#8a838b`  `#725954`  `#505468`

### 7-16 · The cheat peeks · 37.583–39.833 s · f902–955

**Camera**  
Reverse to a tighter portrait, nearly centered on the turban jewel.

**Action and expression**  
Close both eyes, then slit one open while the other stays closed. Draw one side of the mouth up.

**Environment and light**  
Sun low on the left. Small iris highlight against a warm face over dark green clothing.

**Edit and sound**  
Use a pause between the prayer and the peek. Keep the face still enough to see the change.

Midpoint band averages, top to bottom · `#8c7d77`  `#8b7366`  `#1d3b31`

### 7-17 · The approach · 39.833–42.083 s · f956–1009

**Camera**  
Hard overhead cut. Place the ring hand across the upper third.

**Action and expression**  
A darker bare hand creeps up from the bottom below a strip of white shroud. Bend each knuckle in anticipation.

**Environment and light**  
Matte earth, tiny pebbles and a narrow glint on the ruby. Widen the advancing hand's cast shadow.

**Edit and sound**  
Do not touch yet. The gap creates the next cut.

Midpoint band averages, top to bottom · `#74604f`  `#756154`  `#5e5a4e`

### 7-18 · The stuck ring · 42.083–47.417 s · f1010–1137

**Camera**  
Cut back to the low macro of the gem. Hold this setup much longer than the costume inserts.

**Action and expression**  
A green-cuffed hand pinches the gold band with thumb and finger. Pull, stop against the bent knuckle, tighten and pull harder. Keep the stone registered.

**Environment and light**  
Low sun, dusty ground and narrow warm specular on the gold. Animate compression where fingers touch.

**Edit and sound**  
Reduce ambience as the tug stalls. Keep the fingertips clear of captions.

Midpoint band averages, top to bottom · `#716f71`  `#826652`  `#6a615c`

### 7-19 · The hand answers · 47.417–48.292 s · f1138–1158

**Camera**  
Same macro, continuing into a tighter hold.

**Action and expression**  
Straighten the apparently lifeless finger under the grip. Let a gap open between the thief's thumb and finger. Freeze the thief's wrist.

**Environment and light**  
Keep the warm skin, dry soil and gold highlight from the previous pose.

**Edit and sound**  
Hold in near-silence. This is a pose change in the same shot, not a new background.

Midpoint band averages, top to bottom · `#6b6261`  `#826654`  `#5f4b3d`

### 7-20 · Caught · 48.292–49.958 s · f1159–1198

**Camera**  
Hard snap to the thief's face.

**Action and expression**  
Lift his head. Open the narrowed lids to a round startled stare, raise the brows and lose the smile.

**Environment and light**  
Golden backlight and warm turban with the same green collar and blue horizon.

**Edit and sound**  
Stagger the eye pop just after the upward head movement.

Midpoint band averages, top to bottom · `#938073`  `#9c806e`  `#234234`

### 7-21 · They were watching · 49.958–52.958 s · f1199–1270

**Camera**  
Match back to the two rows, same lens and positions.

**Action and expression**  
All six pairs of eyes are now open and aimed directly at the viewer. The tight mouths ease into knowing smiles.

**Environment and light**  
Use the same cool uniforms, wrapped neutral turbans and diffuse peach light.

**Edit and sound**  
Delay the smiles. Let the eye-state reversal read first.

Midpoint band averages, top to bottom · `#8b838a`  `#735854`  `#52556a`

### 7-22 · His reflection · 52.958–55.750 s · f1271–1337

**Camera**  
Hard insert to a sword held upright in a blue sleeve. Ease toward the blade.

**Action and expression**  
A clenched hand grips the hilt. Place a narrow, stretched reflection of the shocked man inside the curved steel, sliding with its tilt.

**Environment and light**  
Cold vertical streaks on polished metal, a little warm brass below, empty sky behind.

**Edit and sound**  
Clip the face strictly inside the steel edge. Contrast the earlier abandoned sword.

Midpoint band averages, top to bottom · `#5e6982`  `#7b757b`  `#554a42`

### 7-23 · Under the sheet · 55.750–59.583 s · f1338–1429

**Camera**  
Cut overhead to a face embossed beneath white cloth.

**Action and expression**  
A hand pulls the sheet down, uncovering a smiling young accomplice. Let a standing figure's shadow cross him. Raise his ring hand toward his chin.

**Environment and light**  
Soft textile folds, ochre soil edge and a broad, sharper overlaid shadow. Light warms the uncovered skin.

**Edit and sound**  
Let the loose cloth lag its grip. Delay the smile until the mouth is exposed.

Midpoint band averages, top to bottom · `#7c655c`  `#786563`  `#7a757f`

### 7-24 · From the pit · 59.583–63.000 s · f1430–1511

**Camera**  
Abrupt reverse worm's-eye shot, looking straight upward.

**Action and expression**  
Arrange heads around all four edges looking in. Include the younger accomplice. Mouths and cheeks relax into a collective grin.

**Environment and light**  
Pale central sky acts as the hole. Let turbans and crossed chest straps form an irregular circular border.

**Edit and sound**  
Hold this inversion long enough to recognize familiar faces upside-down.

Midpoint band averages, top to bottom · `#5d4b51`  `#725b58`  `#564347`

### 7-25 · At sunset · 63.000–65.250 s · f1512–1565

**Camera**  
Hard wide on the same field, transformed by time.

**Action and expression**  
Leave a vertical shovel and a pattern of mounds. All people have gone.

**Environment and light**  
Low orange sun in a mauve sky, long violet shadows, dry thorn clusters in front.

**Edit and sound**  
Reduce movement to haze. Let the palette turn before showing the departing group.

Midpoint band averages, top to bottom · `#8d4a57`  `#69393f`  `#6f393e`

### 7-26 · The spoils · 65.250–68.292 s · f1566–1638

**Camera**  
Cut to side-on procession. Track across a massive setting sun.

**Action and expression**  
The group leads the horse away with clothing and weaponry. Separate their walking cycles. Keep the emerald garment conspicuous among the silhouettes.

**Environment and light**  
Purple ground, pink cloud streaks, orange disc and distant umbrella-shaped trees.

**Edit and sound**  
Rhythm follows the earlier inventory. Let the sword and tail move after each stride.

Midpoint band averages, top to bottom · `#3f2042`  `#86564c`  `#211023`

### 7-27 · Another morning · 68.292–70.833 s · f1639–1699

**Camera**  
Hard cut to a low cross-section from inside a fresh grave.

**Action and expression**  
A man in blue works a spade overhead. Lower his center of gravity as the shovel enters, then lift and tip the dirt.

**Environment and light**  
Ragged earth walls fill the lower two thirds. Deep brown shade contrasts with the new pale sky.

**Edit and sound**  
Use falling soil as a foreground wipe. Dry scrape on contact.

Midpoint band averages, top to bottom · `#74788f`  `#8e7468`  `#27150f`

### 7-28 · Reset the lure · 70.833–72.792 s · f1700–1746

**Camera**  
Cut to the young man's upright portrait in the same dawn light.

**Action and expression**  
He raises a fist, shows off the ruby and winks. His white wrap covers his torso. Keep the ring nearest the lens.

**Environment and light**  
Warm flare over a shoulder, distant trees soft and blue.

**Edit and sound**  
Flash the ruby once before the body drops back.

Midpoint band averages, top to bottom · `#827f88`  `#967a6c`  `#746e7d`

### 7-29 · Back under cover · 72.792–74.208 s · f1747–1780

**Camera**  
Match overhead to the smiling man lying down.

**Action and expression**  
Pull cloth up over the chin, eyes and forehead, leaving a readable facial contour beneath the material.

**Environment and light**  
Ivory folds on brown dirt, ring glint leaving the top of frame.

**Edit and sound**  
Reverse the earlier reveal and let cloth creases settle before the loop.

Midpoint band averages, top to bottom · `#7a655d`  `#aba1a1`  `#908b91`

### 7-30 · Start again · 74.208–76.333 s · f1781–1831

**Camera**  
Cut back to the original medium-close portrait.

**Action and expression**  
The older guard assumes a sorrowful face again. Raise his palms together as tears return. Keep mourners and body in their first positions.

**Environment and light**  
Restore fog, pale morning sun, cool tunic and warm turban edges.

**Edit and sound**  
Finish on the opening pose so replay supplies the next victim.

Midpoint band averages, top to bottom · `#897a78`  `#716562`  `#4e4e59`

## 1000090888.mp4 · The night visitor

Distinguish the two speakers by age, timbre and posture. Around 33–41 seconds the narrator gives way to the elder. Give him space before the group enters. Repeat the same hand-off, the same two-shot and the same crowd with the moral and lighting reversed.

### 8-01 · The late visitor · 0.000–3.417 s · f0–81

**Camera**  
Open medium two-shot from the foot of a cot. Place a seated elder left of center and a looming face in the doorway upper right.

**Action and expression**  
The turbaned elder rests his head on one hand. Behind him a broad moustached man in white grips the jamb, fixes pale eyes on him and waits.

**Environment and light**  
Amber clay light grazes the sleeve and turban, red blanket diagonal at lower right. Navy room, blue exterior and star points behind the visitor.

**Edit and sound**  
Withhold the elder's facial detail. Let the deeper figure appear brighter than the foreground one.

Midpoint band averages, top to bottom · `#18182d`  `#453a44`  `#684a3c`

### 8-02 · Unimpressed · 3.417–5.667 s · f82–135

**Camera**  
Punch in toward screen left, cropping out the visitor.

**Action and expression**  
Keep the old man slouched, muted, with fingers near his temple. Move the mouth only slightly in response.

**Environment and light**  
A narrow strip of starlit blue remains beside the vertical frame. Use flat dark shadow across brow to chin.

**Edit and sound**  
Keep the delivery dry. Run the short reply across the lighter shirt.

Midpoint band averages, top to bottom · `#241e35`  `#302434`  `#785e4b`

### 8-03 · Surprised intruder · 5.667–7.042 s · f136–168

**Camera**  
Reverse to an exaggerated frontal close-up of the visitor, tilted slightly upward.

**Action and expression**  
Eyes widen toward the lens. Show a short moustache twitch and sweat on the temples beneath separated wet hair strands.

**Environment and light**  
Unnatural pale cyan underlight, small white pupils, almost-black background and white garment edges.

**Edit and sound**  
Hold the disarmed expression before giving his history.

Midpoint band averages, top to bottom · `#141828`  `#2b2e36`  `#57494e`

### 8-04 · Reputation · 7.042–10.958 s · f169–262

**Camera**  
Hard cut wide to silhouette theatre against a huge moon.

**Action and expression**  
A dark observer extends a hand in foreground left. A file of villagers carrying pots, a child and a goat moves right along the ridge. Articulate each walk separately.

**Environment and light**  
Large cream moon centered in blue halo, dark grass and gently drifting thin clouds.

**Edit and sound**  
Keep faces as profiles with no eye detail. Leave air between moving people to preserve readability.

Midpoint band averages, top to bottom · `#121c41`  `#636676`  `#090b15`

### 8-05 · The exchange · 10.958–14.792 s · f263–354

**Camera**  
Cut straight down to hands entering from opposite ends of a wooden table.

**Action and expression**  
An upper hand gives silver coins to an upturned palm. A folded deed slides away on the right. Let the coins settle with small offsets.

**Environment and light**  
Warm central pool on dark timber, cold blue rim on the receiving fingers and a soft letter shadow.

**Edit and sound**  
Hold on what little is left. Record hand direction and document position for the return.

Midpoint band averages, top to bottom · `#482a1d`  `#55392c`  `#1a1415`

### 8-06 · The disguise · 14.792–19.167 s · f355–459

**Camera**  
Cut to a centered round brass mirror above a lamp. Push very gently toward the reflection.

**Action and expression**  
The moustached man raises coated fingers. Sweep pale powder across one side of his face and darken the eye socket. Keep the other cheek warm and human.

**Environment and light**  
Bowl at lower left and lit wick on the right. Brass ring catches a moving amber glint, powder flecks fall.

**Edit and sound**  
Tie the whitening mask to the path of the hand. Never tint the mirror frame.

Midpoint band averages, top to bottom · `#130e12`  `#523a30`  `#4d3523`

### 8-07 · A village emptied · 19.167–21.458 s · f460–514

**Camera**  
Hard cut to a wide elevated view down rows of shuttered cottages.

**Action and expression**  
Keep doors shut and lanes empty. Drift slowly past rows of padlocks, roofs and black trees. No faces seen.

**Environment and light**  
Clear moon above dark blue hills, warm window rectangles receding into the distance.

**Edit and sound**  
Repeat the same shape across terraces to imply scale, then return to one dwelling.

Midpoint band averages, top to bottom · `#161c3d`  `#332f44`  `#191a30`

### 8-08 · Back at the cot · 21.458–23.958 s · f515–574

**Camera**  
Cut to the opening angle with the intruder now directly behind the seated man.

**Action and expression**  
The visitor looms rigidly above. The old man turns a little but keeps a casual hand near his head, seemingly at ease.

**Environment and light**  
Cool skin and white garment against the blue opening. Gold thread and off-white cotton catch the low lamp.

**Edit and sound**  
Let the vertical reversal of head sizes suggest dominance. Preserve the elder's unreadable face.

Midpoint band averages, top to bottom · `#222539`  `#453741`  `#3b1f1a`

### 8-09 · A question · 23.958–26.500 s · f575–635

**Camera**  
Hard close-up to the visitor almost filling frame.

**Action and expression**  
Part the lips and expose a thin row of teeth. Lift the eyebrows as his intimidating expression turns uncertain. Add beads of sweat.

**Environment and light**  
Cold underlight in the nose shadows and pale iris highlights. Hair edge melts into dark sky.

**Edit and sound**  
Use a distinct dialogue beat. Cut to the reply before his mouth fully relaxes.

Midpoint band averages, top to bottom · `#16192b`  `#30323b`  `#69595e`

### 8-10 · Face in shade · 26.500–29.958 s · f636–718

**Camera**  
Reverse close-up on the elder. Hold at eye height.

**Action and expression**  
His cloth-wrapped head rises. The face starts deep in shadow, then turns chalky with very pale eyes beneath a lined brow. Keep the mouth calm.

**Environment and light**  
Warm turban ridges against navy. Increase the upward light under cheeks and chin, leaving the eye sockets modeled.

**Edit and sound**  
Make it a lighting reveal. Keep the facial geometry continuous, then show the apparent source.

Midpoint band averages, top to bottom · `#42323d`  `#5a5056`  `#82674f`

### 8-11 · The cold wick · 29.958–32.042 s · f719–768

**Camera**  
Hard floor-level detail, opening to negative space on the right.

**Action and expression**  
A terracotta lamp lies before the cot. Animate one translucent ribbon of smoke rising from the unlit wick. No characters visible.

**Environment and light**  
Low blue skim on the bowl, dark textured earth, a rolled blanket soft behind.

**Edit and sound**  
Hold for almost two seconds with no flame. Let a thin hiss lead the change.

Midpoint band averages, top to bottom · `#100f20`  `#19121d`  `#121019`

### 8-12 · Spontaneous ignition · 32.042–32.958 s · f769–790

**Camera**  
Same locked insert. Grow a thin spark into a tall tapered flame.

**Action and expression**  
Lean the tip back, expand the core and leave the clay fixed. The smoke vanishes in the new light.

**Environment and light**  
A round amber pool pushes out over the floor and cot. The bowl takes a sharp golden upper lip.

**Edit and sound**  
Land a small ignition transient on the flare. Keep light response tied to flame scale.

Midpoint band averages, top to bottom · `#4e2f2d`  `#804c31`  `#1e141b`

### 8-13 · Two pale faces · 32.958–36.542 s · f791–876

**Camera**  
Return to the original medium framing with both figures fully visible.

**Action and expression**  
The elder lifts and angles his even paler face toward the viewer. The visitor stiffens behind him, staring downward.

**Environment and light**  
Warm lamp at bottom fighting cool blue fill from the doorway. Maintain a maroon blanket and a narrow brass edge.

**Edit and sound**  
Use the repeated composition for comparison. The new brightness reverses the power relationship.

Midpoint band averages, top to bottom · `#1f1b2f`  `#514d57`  `#785642`

### 8-14 · A warning · 36.542–39.958 s · f877–958

**Camera**  
Cut tighter into the same two-shot and push toward the foreground eyes.

**Action and expression**  
Let the older face occupy most of the left half. Keep the second man's worried eyes just above the shoulder. Shape short dialogue with the jaw.

**Environment and light**  
Gray-white skin, muted gold cloth and blue shoulders. Darken the lower edge as a beam begins to cover it.

**Edit and sound**  
Allow a dry older voice to interrupt narration. Motivate the cut behind the listener.

Midpoint band averages, top to bottom · `#362e3e`  `#66666b`  `#6d5449`

### 8-15 · The first witness · 39.958–42.083 s · f959–1009

**Camera**  
Cut across the bed rail to a nearly black wall. Keep the tiny lamp near bottom center.

**Action and expression**  
Lift one veiled, pale-eyed figure out of darkness behind the rail. Keep the mouth neutral and shoulders still.

**Environment and light**  
Orange glow rises across a blue-gray chin. The surrounding background stays empty and very dark.

**Edit and sound**  
Hold the first figure alone. Make it possible to count the next entries.

Midpoint band averages, top to bottom · `#0a0b15`  `#211c1f`  `#372017`

### 8-16 · More behind her · 42.083–45.000 s · f1010–1079

**Camera**  
Stay on the same axis. Advance several planes of faces toward the lens.

**Action and expression**  
Bring a man with a wrapped head forward while women and other figures remain behind. Stagger vertical entries and scale them by depth. Keep their white-eyed stares fixed.

**Environment and light**  
Weak upward lamp and icy edge light pick out folds. Black gaps keep faces distinct.

**Edit and sound**  
Use small cloth swishes per group. Keep earlier faces visible behind each new entry.

Midpoint band averages, top to bottom · `#0e0f16`  `#34302e`  `#41281c`

### 8-17 · The crowd fills the frame · 45.000–48.208 s · f1080–1156

**Camera**  
Continue the layered reveal to a much tighter group portrait.

**Action and expression**  
Children come to the front with adults behind. Preserve a clear central face. Several mouths begin a collective demand.

**Environment and light**  
Reflect fire at the bottom of each pale chin. Tighten shadows between overlapping heads.

**Edit and sound**  
Conclude on a short red demand. Save the positions for the later daylight answer.

Midpoint band averages, top to bottom · `#16181e`  `#4c4c48`  `#482e20`

### 8-18 · Flight · 48.208–50.417 s · f1157–1209

**Camera**  
Hard cut back to the giant moon, low wide profile.

**Action and expression**  
Frame the elder from behind at lower left. Send the frightened visitor leaping toward the right, bare feet lifted and pale cloth streaming far behind.

**Environment and light**  
Ink silhouette against a cream disk, crisp navy horizon, slow clouds.

**Edit and sound**  
Trail the cloth several frames after the body. Make the escape the fast release after the crowd.

Midpoint band averages, top to bottom · `#121c40`  `#747a92`  `#11111b`

### 8-19 · Return of the papers · 50.417–55.500 s · f1210–1331

**Camera**  
Cut overhead, echoing the transaction with the direction reversed.

**Action and expression**  
Two palms reach up. A hand from above places the document between them and withdraws. Keep the packet flat and centered.

**Environment and light**  
Cool gray morning floor replaces the warm table, with white cuffs and blue edged hands.

**Edit and sound**  
Match the earlier sale by angle. Replace the loose coins with the intact deed.

Midpoint band averages, top to bottom · `#574755`  `#4c4151`  `#333148`

### 8-20 · Without paint · 55.500–58.167 s · f1332–1395

**Camera**  
Hard medium close on the moustached man in daylight.

**Action and expression**  
He clasps his hands together under his chin. Raise worried eyebrows and part his mouth. Tiny sweat streaks remain but the pallor is gone.

**Environment and light**  
Soft morning blue, warm natural skin, white wrap and dark hair. Put detail in the knuckles and brow.

**Edit and sound**  
Contrast his earlier towering posture with this lower, pleading pose.

Midpoint band averages, top to bottom · `#342d3d`  `#57424a`  `#665762`

### 8-21 · The cloth trick · 58.167–63.208 s · f1396–1516

**Camera**  
Cut to the elder frontally framed from the chest up.

**Action and expression**  
He lifts a mustard towel across the pale face. Slide it down to wipe away the makeup. Reveal ordinary skin first above the towel.

**Environment and light**  
Cool outdoor background, warm gold fabric with dark seams. Preserve the same turban and tunic.

**Edit and sound**  
Use the moving hem as the reveal matte. Hide the material switch under cloth.

Midpoint band averages, top to bottom · `#373344`  `#836752`  `#928174`

### 8-22 · Punch line · 63.208–67.542 s · f1517–1620

**Camera**  
Cut closer after the wipe. Leave his gaze at the same height.

**Action and expression**  
Return natural brown eyes and fine creases. The old man smiles with a hint of amusement while speaking. Slight head tilt.

**Environment and light**  
Apricot grazing light emphasizes wrinkles and a short white beard. Soft blue background keeps a clean head contour.

**Edit and sound**  
Let a change of delivery sell the joke. Delay the reverse to the group.

Midpoint band averages, top to bottom · `#6d5252`  `#7c6566`  `#917e70`

### 8-23 · The neighbors · 67.542–70.833 s · f1621–1699

**Camera**  
Pull back by cutting wide to the village group in daylight.

**Action and expression**  
The elder sits at the front with one hand across his chest. Familiar faces stand behind him, eyes normal, mouths relaxed or smiling.

**Environment and light**  
Restore full skin color, muted oranges and slate clothes. Keep the bed rail low.

**Edit and sound**  
Match the arrangement of the earlier false haunting. Give the viewer time to recognize the same people.

Midpoint band averages, top to bottom · `#685357`  `#816255`  `#6a544c`

### 8-24 · Elsewhere · 70.833–72.875 s · f1700–1748

**Camera**  
Cut wide to a symmetrical house above a dark approach.

**Action and expression**  
Center lit arches between two tree silhouettes. Hold the frame quiet and leave it unoccupied.

**Environment and light**  
Coral glow at horizon dissolves to indigo overhead. Pin a soft light in the upper architecture.

**Edit and sound**  
Use as a short geographic bridge into the repeated setup.

Midpoint band averages, top to bottom · `#121a46`  `#5b424d`  `#271b2c`

### 8-25 · Another night · 72.875–76.500 s · f1749–1835

**Camera**  
Cut back to the cot. Rebuild the opener within the shot.

**Action and expression**  
The old man settles his arm, lowers his head into his hand and falls into shadow. The pale visitor appears behind the frame again.

**Environment and light**  
Fade the warm facial key back to blue and let the turban keep a fine gold edge. Restore blanket diagonal and stars.

**Edit and sound**  
Match the last pose to the first. Keep the opening question for replay.

Midpoint band averages, top to bottom · `#211e38`  `#583c49`  `#6d4f45`

## Measurement limits

The CSV values come from all 7,498 decoded picture frames scaled to 72 × 128 using area sampling. Color chips are sRGB channel means, one per horizontal third. Luma is an approximate Rec.709 weighted code value. Delta is mean absolute per-channel change from the prior frame, including text and lighting. It measures visual change, not camera speed. No artificial rows are added for audio tails. Poses between the inspected images are direction for reconstruction, not tracked skeletons or individual human annotations.
