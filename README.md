# Orbitals

A chill music toy made of spirographs. Every machine on the board is a ring with gears rolling inside it; the
pen draws the figure, and the pen’s outer turns play notes. Plant a few machines and they become a band.

**[▶ Play it](https://vibdev.github.io/orbitals/)** · **[Watch the 12-second demo with sound](https://vibdev.github.io/orbitals/demo.mp4)**

[![Orbitals: six spirograph machines playing together](demo.jpg)](https://vibdev.github.io/orbitals/demo.mp4)

## How it plays

Each machine plays the path its pen draws.

| Spirograph part | What it does to the music |
| --- | --- |
| Gear shape | Round marimba, triangle glass, square felt keys, bar upright bass, oval strings, star drums |
| Ring size | The key and mood. The most common ring in the garden wins |
| Gear teeth, nested gears | The spacing of turns and which sectors the pen reaches |
| Pen, Wobble | How far the pen swings and how strongly it strikes |
| Spin | Turns the figure each beat, so the melody walks to new notes |
| Size | Octave: much bigger plays lower, much smaller plays higher |
| Mirror | Rotated pens play their own sectors together. Bass copies sound an octave higher |
| Pace | Speed multiplier or a fixed number of beats per carrier turn |
| Clock | Steady or one wing of a Lorenz attractor. Left and right trade local beats |
| Braid | Gold, teal and pink strands rotate the pitch map on marimba, felt keys and glass |
| Start | Opening angle of the figure, measured clockwise from the right |
| Phase | Where the pen begins in its wobble cycle |

Fast sweeps strike harder. A tight turn gives a sharper attack, and longer paths between
strikes let the sound ring longer. The strike pans with the pen across the screen. On drum wheels, taller pegs strike harder and closely spaced hats ring for less time.

Hover over a machine to see its outer notes or drums. Melodic machines have ten arcs reading clockwise from the right.
On a star in **Zones** mode, the lower arcs play kick, the upper arcs snare, the sides hat and shaker, and two diagonal arcs rim.
On bass, the pen’s height sets a string length. The bottom is an open string and the top
halves its length. The nearest stop gives the root, third, fifth or octave of the current
chord. Hover for the four note positions. On strings, each of the three lines brightens
as the pen moves across it. Travel parallel to a line leaves that string quiet. The pen’s
reach sets bow pressure and bends brighten the sound. Stopping the pen lets the chord decay.
Keys and marimba also respond to deep inward turns. A turn inside an overlapping machine can send it an echo.

### Build a beat

**Petals** is the default drum kit. Start with **Drum Lab** and watch one pen.
The 18-tooth gear rolls inside a 72-tooth ring. Each lap draws four tips. The
vertical tips play kick, the horizontal tips play snare and inward turns play
hats. A shallow inward turn produces a quiet hat. Each strike pans with the pen.

- Hover to see the drum names. Tap an arc to change its sound. An arc can stay
  silent for a whole lap if the pen never turns outward in that direction.
- Shift-click the centre, change the gear from 18 to 9 teeth and click the centre
  to apply. The pen now reaches the four diagonal regions too. Try changing
  **Spin** to let the tips walk between drums.
- **Petal Study** adds a second rolling gear. Its motion shifts the tips and the
  timing of the strikes. The app measures the turns directly from the curve.

### Optional drum wheel

**After Hours** uses the older **Breaks** wheel. **Pocket**, **Breaks** and **Empty**
use a rotating arm and editable pegs. Turn **Gears** on to see and edit the wheel.

- Read from the centre out for kick, snare, hat, rim and shaker. The white arm follows
  the first gear. All the pegs on one spoke sound together as the arm passes them.
- Tap a dot to cycle through hit, accent, ghost and rest. Right-click a dot to clear it.
  Drag the centre to move the wheel. **Copy link** saves every peg.
- To start from scratch, choose **Star · drums**, select **Empty** under Kit and plant
  on an empty spot. Try a kick at 12 and 6 o’clock, a snare at 3 and 9, then put a
  hat on every second dot. New wheels join the current turn.
- **Pace** defaults to four beats per turn. **Swing** rotates alternate spokes forward
  by up to a third of the distance between dots. **Mirror** adds evenly spaced arms.
  Shift-click the centre to copy a pattern into the designer, change a setting and
  click the centre again to apply it.
- **Zones** keeps the original pen-turn drum mapping.

### Listen for the geometry

The Seed Garden menu groups **Compositions**, **Studies** and **Experiments**.

- **[Three Bodies](https://vibdev.github.io/orbitals/?garden=Three%20Bodies)** pairs two
  mirrored drum figures. A marimba traces the same 80, 5 and 4 tooth gears as the
  second drum, taking 32 beats for a turn where the drum takes four.
- **Low Water** uses a 16-tooth gear inside a 72-tooth ring. Follow the bass between
  the four stops as the figure takes two turns to close with wobble disabled.
- **Afterglow** uses a triangular glass gear. The sixteen outward turns in each lap
  produce clusters of bright strikes and softer taps. Try eight beats per turn instead
  of four to hear the same turns with more time to recover.
- **Bow Lines** pairs two bowed machines with eight and twelve beats per turn.
  Watch which of the three lines lights up at each change of direction.
- **Parallax** pairs glass and felt keys on opposite Lorenz wings over a four-petal kit.

Select a garden from the bottom bar. The studies below also open with the corresponding
`?garden=` query string on the local page.

- **Swallowtail** pairs marimba and felt keys. Follow the dot on the butterfly above
  the bass. As it moves right, the right wing speeds up and the left slows down.
  At every instant their local clock rates sum to two. Pace is measured in local beats.
  The scheduler solves for the instant the pen reaches each turn on that clock.
- **Counterflight** adds a braid. Read the three numbers where the strands pass the
  centre. At a crossing the lower strand takes the value `(2 × upper − lower) mod 13`.
  Add the strand value to the struck sector, wrap at 13 and read that pentatonic degree.
  The lanes repeat after six crossings, the lanes and numbers together after 84.
  The gears and the Lorenz trajectory keep going throughout.
- **Breath** puts two ellipses on opposite sides of the field. Their minor axes shrink and
  grow in alternation. Headphones help you hear the low taps change sides.
- **Euclid in E** uses the ratio 3:4:5 for the marimba radii, petal counts, strikes per
  four beats and side lengths of a right triangle. Toggle Resonate to hear the difference.
- **The Return** stretches the same rhythm across eight beats. Listen for E in three
  octaves at each reunion. Gold lines join outer turns within 18 milliseconds of one another.
- **Five / Seven** uses 21- and 15-tooth gears inside 105-tooth rings. The two marimbas
  play five and seven outer turns in eight beats. Both strike together on the eighth beat.
- **One Tooth** uses 18- and 17-tooth gears inside 144-tooth rings. Both carriers take
  eight beats per turn. One pen strikes every beat and the other every 17/18 of a beat.
  Their strikes coincide every 17 beats, even though the pens can point in different directions.
- **Refractions** lets the shaped gears, wobble and spin disturb the regular spacing.

The carriers share a beat clock. At 1×, the app estimates the number of outer turns per
revolution and rounds that count up to a power of two to choose the revolution length in beats.
Each qualifying pen turn plays at its measured time. Each machine spends energy on a
stroke and recovers exponentially in seconds. Closely spaced strokes sound softer.
The mallet and felt hammer lose some attack, a new bass pluck damps the previous
vibration on that string, and glass taps add less energy while the same pitch rings.
Mirror pens share a stroke, and simultaneous unisons share an attack.

The largest machine leads the harmony. Its outer dot follows the first gear around the ring.
Whenever the carrier completes a revolution relative to the spinning ring, the diamond takes
the pen's bearing. The nearest of five pentatonic directions sets the chord root until the next
revolution. Hover over the leader with Gears on to see the five chords. A stationary pattern can
hold one chord indefinitely. Spin and nested gears can change the angle on successive returns.

### Compose a relationship

Shift-click a machine to copy its design. Change Start to rotate it without changing Spin,
or move Phase by 180° to make the pen extend while the original retracts. Plant the copy
and press Restart to hear both from the same downbeat. Select a fixed beats-per-turn value
under Pace to change the number of petals without changing the period.

Pin layout stops centre drift and fits the original rectangle uniformly when the window
changes shape. Resonate stretches virtual strings between separated machines of the same
pitched instrument. For each instrument the longest string plays the tonic, and shorter
ones vibrate at frequencies inversely proportional to their lengths. Aim an outer turn
along a string to excite it. Hover with Gears on to read its frequency.

The pitched instruments retain their individual bodies. Gear tooth ratios add short
overtones, with their strength set by the lever arm and its alignment at impact. For a
round gear half the ring size, the marimba uses the ellipse's minor-to-major axis ratio
to move a resonance between harmonics. Nonintegral gear overtones decay more quickly.

Design a machine in the top bar and click empty space to plant it. Click a machine to re-gear it, shift-click to
pick its design up, right-click to remove it, drag to move it. The bottom bar holds settings for the whole garden.
**Copy link** saves the garden and its starting angles and wobble phases. It restarts the piece from the beginning.

## For agents: forking and working on this repo

This section is written for coding agents (and people) who want their own copy.

### Fork and run

```
gh repo fork vibdev/orbitals --clone
cd orbitals
open index.html          # macOS; any browser works, no server or build step
```

The whole app is `index.html`: one file, plain JavaScript, Web Audio, two canvases, no dependencies.
Do not add a framework or a bundler. Edit the file and reload.

To publish your fork on GitHub Pages:

```
gh api -X POST repos/{owner}/{repo}/pages -f 'source[branch]=main' -f 'source[path]=/'
```

It will be served at `https://<your-user>.github.io/orbitals/`. Update the links at the top of this README to match.

### Where things are in `index.html`

The script is in sections marked `// ---------- name ----------`. The ones that matter most:

- **settings**: `S`, the garden-wide settings.
- **harmony**: `MOODS`, `RINGS`, `moodOfRing`, `chordAt`, `voteMood`.
- **transport**: the beat clock locked to the audio clock (`beatPos`, `slotBeat`, `when`, `at`).
- **audio**: the mixer (`MIX`, `LEVEL`, `RAIN`), reverb, delay, and `SYN`, the synth for every sound.
- **voices**: `VOICES` (per-instrument timing), `SHAPES` (gear outline per instrument), `noteFor` (angle to pitch).
- **gear geometry**: `geometry(cfg, shape)` and `penXY(G, t, pen, rot)`. All drawing and all music read the pen from here.
- **machines**: `class Machine`. `measure()` tunes the gears to the tempo, `listen()` looks ahead for pen swings, `trigger()` schedules a note at the estimated turning point, `draw()` inks it.
- **the next machine (top bar)**: the design object `D` and its controls. A planted machine is exactly `D`.
- **garden controls (bottom bar)**, **sharing** (`encodeGarden`, `decodeGarden`: the garden lives in the URL hash), and the custom dropdowns.

### Rules that keep it working

- Every knob must be audible. If you add a spirograph property, give it a musical meaning; if you add a musical feature, tie it to something visible on the board.
- Schedule pen strikes through `trigger()` using the audio clock. Preserve fractional beats. Only Journey chimes use sixteenth-note subdivisions.
- If you add a field to a machine's design, add it to `Machine.apply`, `Machine.design`, `encodeGarden` and `decodeGarden`, and keep old links loading.
- Dropdowns are drawn by the app, not the browser (native menus swallowed the next click). Add a `<select>` to the markup and it is converted automatically.

### Checking your work

You probably cannot hear the result, so measure it. `tools/` has a listening rig that plays a repeatable garden in
headless Chrome, records the mix and one stem per instrument, logs every note, and reports loudness, frequency
balance, note density and wrong-note clashes:

```
cd tools && npm install
node listen.js --preset "Parallax" --seconds 30
```

See [tools/README.md](tools/README.md) for the options. Useful URL hooks: `index.html?seed=7` (repeatable gardens)
and `index.html?dev` (every note is logged to `NOTELOG`). Run the rig before and after any change to sound,
and compare the numbers rather than trusting the code.

### Sending changes back

Work on a branch in your fork and open a pull request against `vibdev/orbitals`. Say what changed for the
player, and include the before and after numbers from the listening rig if you touched the sound.

## Licence

[MIT](LICENSE)
