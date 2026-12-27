# Orbitals

A chill music toy made of spirographs. Every machine on the board is a ring with gears rolling inside it; the
pen draws the figure, and the pen’s outer turns play notes. Plant a few machines and they become a band.

**[▶ Play it](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/)** · **[Watch the 12-second demo with sound](https://vibdev.github.io/orbitals/demo.mp4)**

[![Orbitals: six spirograph machines playing together](demo.jpg)](https://vibdev.github.io/orbitals/demo.mp4)

## How it plays

Start with **Play with sound**. Tap the title in the player to open **Seed Garden**.
The arrows on desktop step through the collection. Tap empty space to hide or restore the player.
Choose **Design** (D) to edit a playing instrument or add a new one. The **⋯** menu holds tempo, mixer,
history, sharing and drawing controls. Press G for pen paths alone.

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

### Shape an instrument

Open **Design** and choose a row or tap a centre. Tapping again cycles through
overlapping machines. The highlighted ring follows your selection. The editor
sits beside the garden on desktop and folds down with the chevron on a phone.

- **Shape** changes the voice, ring, gears, pen, size and mirror count. The
  preview shows the starting pen path at the current wobble phase. Use + or −
  beside a gear for one-tooth changes.
- **Motion** controls pace, spin and wobble. Timing details include the starting
  angle, wobble phase and Lorenz clock.
- **Pattern** opens the Loom for marimba, glass and keys, or the kit controls for
  drums. Bass and strings explain how their geometry drives the sound.

Changes play immediately. **Undo** steps back one edit at a time, including
moves, placements and removals. Switching gardens clears the instrument history.
Choose **Add instrument** or **Duplicate**, adjust the draft, then tap an open spot
to place it. Shift-clicking a centre also starts a duplicate. **Done** returns to Play.

### Weave a melody

Choose round marimba, square felt keys or triangular glass and open **Loom**.
Click numbered points to punch a plate. Point 1 sits at three o’clock and pitch
rises clockwise. **Copy +1** adds a copy rotated one point clockwise. Use the
arrows to edit individual plates. Apply to the selected instrument, or choose
**Use for new instrument** and tap the canvas to place the draft.

Choose **Outer turns** to pluck the closest unused lit point at each outward turn.
Choose **Spoke crossings** to stretch a radial string from the centre to each lit
point. The first pen to cross it in either direction plays its pitch. An inward
turn plays the optional centre. The last strike opens the next set immediately.
Wide gaps leave rests and mirrored pens can interleave two runs. If a path
misses a string, the set stays open. Try adding spin or shortening the pen
to make it sweep the whole ring.

A hollow point has already
sounded. Mirrored pens take turns choosing from the same set at that instant.
In Outer turns mode, the next outer turn after the last note starts a new set. Loom replaces
the ordinary sector pitches, inward strikes, braids and neighbour echoes for
that machine. Restart resets the plates and the pen.

- **Stack all** combines every plate. **Gray walk** visits the nonempty plate
  combinations in reflected Gray code order.
- **Odd** lights points covered an odd number of times, **Any** takes their
  union and **All** takes their intersection.
- The optional centre adds a low note whenever the result has odd size.
  **Keep sets of** filters by size after that addition. Zero accepts any nonempty set.

Try the large Witt design with 23 points. Remove the second default plate.
Light only 1, 2, 6, 7, 8, 10 and 12. Press **Copy +1** eleven times. Choose
Odd, Gray walk, centre on and a set size of 8. Use a round 72-tooth ring,
one 9-tooth inside gear, a single pen at 90%, zero wobble and four beats per turn.
The eight outward turns play one set every four beats. Run `node tools/loom.js`
to reconstruct the plates and check all 759 sets in both strike modes at the synth input.

### Evolve a rhythm

Choose **Loom → Living ring** on marimba, glass or felt keys. Tap the top
row to set the initial teeth. The editor previews 12 turns. Each revolution
updates all teeth together, using the previous left, centre and right bits.
The last tooth touches the first. Toggle any of the eight neighbourhoods
or enter a rule number from 0 to 255. Lit buttons produce a live tooth.
The arm plays the outside ring. Fainter rings preserve recent history.

Pitch follows clockwise position or the three-bit neighbourhood read as
a binary number. **XOR with two turns back** combines the rule output with
the older row, initially empty. Restart restores both rows. Empty turns
are audible rests and may be followed by new activity.

Try eight teeth, rule 90 and two-turn memory. Light only teeth 1 and 3.
Two pulses travel in opposite directions and cancel when they meet. Listen
for the silent fourth turn, then watch the pulses reappear on the fifth.
Run `node tools/cells.js` to check rule numbering, timing and restart.

### Exchange pulses between rings

Enable **Exchange pulses at ring crossings** on two or more Living rings.
Move them until the outer tracks cross. Each small outlined circle marks
a contact. When the arm strikes a live tooth whose sector contains that
contact, the other ring receives a pulse at its nearest tooth. Each pulse
toggles that tooth after the receiving ring computes its next generation.
Two pulses to the same tooth in one turn cancel. A strike exactly on a
turn boundary goes into the following turn. All simultaneous updates
read the previous state before any new signals are sent.

Try a silent seed on the receiver and rule 204 to hold incoming notes.
Spin rotates the teeth under the contacts. Drag the rings apart to stop
new pulses. Pending pulses still arrive and the current patterns continue.
Restart clears pending signals and restores the seeds. Pin the layout to
keep the contact geometry stable across screens. The editor preview
always shows the selected ring in isolation.

Run `node tools/exchange.js` to check transfer, cancellation and ordering.

### Move the crossings

Choose **Seed Garden → Tidepool**. The marimba carries its centre along
a scaled copy of its own pen path. The dotted curve shows the next slow
turn. Its glass neighbour starts empty and uses rule zero, so every glass
note comes from a crossing on the previous turn. Listen for D–C–A as
the rings meet and the long rest as they separate.

Enable **Exchange pulses** in Living ring and set **Centre path** to
half, quarter, eighth or sixteenth speed. The path uses the same gears,
pen, spin and wobble as the drawing at 65% scale. Drag the machine to move
its anchor. Pinning the layout preserves the anchor while the wheel moves.
Restart resets both motions. Run `node tools/orbit.js` to check playback
and compare the same garden with the centre fixed.

### See a braid in time

[Open Borromean in Loop view](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Borromean&view=loop).
Let it play for 32 beats, about 21 seconds. Pause and drag to see which
strand passes above each crossing. Toggle **Moving only** off to bring the
two fixed centres back into view.

**History** (V) records up to 64 beats while the garden plays. In Timeline,
time runs along one axis and the other two axes hold the centre's position.
Click **Timeline** to wrap time around a circle. Horizontal displacement
changes the radius and vertical displacement changes the height. The ends
only meet if the positions line up. Try 16 beats and watch which strand
closes first.

Bright points mark instrument attacks at the centre of each machine.
Simultaneous chord tones overlap. Continuous sound and garden effects have
no separate markers. A shared link starts the performance from the beginning
with the chosen view, duration and centre filter.

### Listen to the layers

[Open Vesper in History](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Vesper&view=loop&span=16).
The two marimba trios turn at different speeds. In the first 16 beats the left
trio closes its first ordered loop on beat 6¼ and the right answers on beat
12½ with the opposite sign. The other 18 combinations of three centres have
zero closed area throughout that window.

Use the **Full mix** selector to switch without restarting the clock.

- **Instruments** plays the dry instruments and garden effects.
- **Pair resonance** isolates the sustained notes exchanged by turning pairs.
- **Triple resonance** isolates the lower octave and fifth from ordered loops.
  [Hear Vesper’s two trios](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Vesper&view=loop&span=16&hear=triples).
  Expect a few seconds of silence before the first response.

The isolated layers bypass the shared reverb, delay and rain. Some pieces
never excite a triple. Bright markers in the pair and triple views show the
strikes that generated those layers. Lines and triangles join the contributing
centres at that moment. **Share** includes the selected layer. Returning to
the garden restores the full mix.

### Hear a winding

[Play Cube](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Cube&view=loop).
Each pair of moving centres tracks the angle of the line joining them.
As it turns, a strike on one ring excites a soft, sustained copy of its
pitch at the other ring. Clockwise winding adds the upper octave and
counterclockwise winding adds the lower octave. The send grows up to one
turn. Reversing the motion unwinds it. Restart clears the accumulated turns.

After 32 beats, each of Cube’s eight centres has wound once with three
others. The twelve pairings form the edges of a cube. The other sixteen
pairs have zero net winding. This is independent of the History window
and of the optional strings between overlapping instruments.

Back in the garden, switch **Gears** off (G) to isolate the pen strokes.
The note marks and construction guides return when you switch it back on.
Both views play the same music.

### Hear the order of three crossings

In [Borromean](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Borromean&view=loop),
listen around 16 seconds. The low marimba notes acquire a slowly swelling
fifth. After 32 beats each pair has zero net winding, but the triple
still remembers the order of its crossings.

For each triple in planting order, take A and B as 0 and 1 in a moving
complex plane. Follow C across the two rays outside that segment. Each
oriented crossing steps along one axis of a square lattice. A loop around A,
then B, then their inverses encloses a square. Retracing the steps cancels it.
When the lattice walk returns to its origin, its signed area determines
which octave carries the fifth. Larger areas lengthen the decay. The sound
comes from subsequent strikes and shares their tuning and timing.

The engine samples at 64 positions per beat. A sampled collision resets
the triple. Very close passes can escape detection. This measures crossing
order and cannot distinguish every braid.

### Long Orbit

Choose **Seed Garden → Long Orbit** for the original fixed duet with petal drums.

With eight teeth on rule 60 and six on rule 102, these two rings visit all
16,383 nonzero joint states. Each turn takes four beats. At 96 BPM the
cellular pattern returns after 11 hours, 22 minutes and 37.5 seconds.
Keep the centres, sizes and bearings fixed to preserve the two crossing
pairs. The bass and drum accompaniment have their own shorter cycles.

### Grow a rhythm

Choose **Loom → Recursive wheels** on a marimba, glass or felt keys machine.
Start with wheel A. Each tooth can engage A, engage B or leave a rest.
A child makes one turn in the time its parent travels one tooth. Rests
leave that entire branch silent. Click the letters to change either rule.

Read the rings from the centre outwards. The arm marks a strike at the dot
starting each coloured arc. The little dials show the active branch of the
first arm. Mirrored arms read the same tree from different starting angles.
Layer one uses the lowest two pentatonic pitches, A then B. Each smaller
wheel moves up two scale steps. **Carry B’s pitch rise** adds one more
step for each B ancestor. **Play only the outermost layer** isolates the
result of the final substitution.

Try two teeth, four layers, A → AB and B → BA. The outer ring gives the first
16 symbols of the Thue–Morse sequence. Change B to A followed by a rest
to hear gaps appear at several scales. A turn repeats the finite expansion.
There are at most 64 outer divisions. At steady speed the minimum turn
length is divisions × mirror count ÷ 8 beats, including silent positions.

Run `node tools/wheels.js` to check attacks against string substitution.

### Walk a graph

Open **Seed Garden → Studies → Starwalk**. The central marimba walks the
Petersen graph. The first five notes follow the outer pentagon. Listen for the
sixth note carrying the walk inside. Hover to see the junction numbers and
pitch names. The thick line is the last edge played, the large dot is the
current junction, and the dotted line connects the pen strike to its destination.

To build your own, choose **Loom → Graph walk** on marimba, felt keys or glass.
Select a junction in the centre and toggle pitches around the perimeter.
A pitch punched at two junctions joins them. Each outer turn chooses the
connected destination nearest the pen tip, excluding the previous edge
unless it is the only way out. Equal distances favour the lower pitch.
Each mirror starts its own walk at junction 1. Crossing lines only connect
at marked junctions. Changing the number of outer junctions moves the
others to an inner ring, which can change the route without changing the edges.

Use up to 12 junctions and 24 pitches in one connected graph. Leave unused
pitches blank. The editor rejects dangling ends and parallel edges. A walk
can revisit a loop indefinitely. It does not guarantee coverage of every edge.
Run `node tools/walk.js` to check the Starwalk pitches against the graph.

### Play on a surface

In **Loom → Graph walk**, choose **Surface**. The gear train still rolls in
the plane and its outer turns determine attack times. The pen tip and graph
are mapped onto a surface to choose the closest eligible destination. The
solid line traces the graph edge and the dotted line shows the distance
from pen to destination. Each mirror tracks its own position and orientation.

- **Plane** preserves the original straight paths.
- **Sphere** uses an azimuthal equidistant map. Distance from the centre
  gives colatitude from 0 to π. The entire rim is one point, the south pole.
  Great-circle distance selects the exit. A tip right on the rim is equally
  close to every junction on the same latitude. Try wobble to move off the pole.
- **Flat torus** identifies opposite sides of the square. A path can leave
  through the right side and continue from the left, or wrap vertically.
- **Möbius strip** identifies left and right with a vertical reflection.
  Top and bottom remain open. Following a graph edge through the seam flips
  the walker’s orientation, shown by an arrow. On that strike and until the
  next flip, pitch 1 plays as the highest slot, pitch 2 as the next highest,
  and so on. A dotted distance measurement alone never flips the walker.

Try Starwalk with **Outer junctions** set to 6. Switching surfaces keeps
the graph connections but changes the route. The sphere places the outer
ring at 72% of the map radius, and the square maps use 84% so junctions stay
away from the cuts. Run `node tools/surfaces.js` for the four-way comparison.

### Build a beat

**Petals** is the default drum kit. Start with **Drum Lab** and watch one pen.
The 18-tooth gear rolls inside a 72-tooth ring. Each lap draws four tips. The
vertical tips play kick, the horizontal tips play snare and inward turns play
hats. A shallow inward turn produces a quiet hat. Each strike pans with the pen.

- Hover to see the drum names. Tap an arc to change its sound. An arc can stay
  silent for a whole lap if the pen never turns outward in that direction.
- In Design, select the centre and change the gear from 18 to 9 teeth. The pen now reaches the four diagonal regions too. Try changing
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
  Select the drum and open **Pattern** to change the kit or swing.
- **Zones** keeps the original pen-turn drum mapping.

### Listen for the geometry

The first nine pieces in **Seed Garden** have miniature drawings made from their
gear settings. **Compositions**, **Studies** and **Experiments** follow below.

- [Firewheel](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Firewheel)
  opens at 104 BPM. Two levels of four-way subdivision drive the felt keys.
  Glass and marimba shift in opposite directions over petal drums and upright bass.
- [Octahedron](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Octahedron&view=loop)
  places six moving voices in three pairs. Choose one from each pair to get one of
  eight triangles with nonzero ordered area after 32 beats.
- [Lo Shu](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Lo%20Shu)
  encodes a magic square in active teeth and gear ratios. Each row, column and
  diagonal has 15 active teeth. The three rows realign every 128 beats.
- [Crown](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Crown&view=loop)
  places ten anchors on a decagon. Each centre winds around four others.
- [Glasshouse](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Glasshouse)
  leaves room between glass strikes for bowed strings and a quieter marimba pattern.
- [Undertow](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Undertow)
  gives the glass an empty wheel. Other rings must send it a pulse before it can sound.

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

In Design, drag a centre to move it. Right-click or use **Remove** to take it out of the garden. Open **⋯** for settings that affect the whole garden.
**Copy link** saves the garden and its starting angles and wobble phases. It restarts the piece from the beginning.

## For agents: forking and working on this repo

This section is written for coding agents (and people) who want their own copy.

### Fork and run

```
gh repo fork vibdev/orbitals --clone
cd orbitals
open index.html          # macOS; any browser works, no server or build step
```

The whole app is `index.html`: one file, plain JavaScript, Web Audio, layered canvases, no dependencies.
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
- **instrument editor** holds the selected machine, the placement draft and the edit history.
- **garden controls (bottom bar)**, **sharing** (`encodeGarden`, `decodeGarden`: the garden lives in the URL hash), and the custom dropdowns.

### Rules that keep it working

- Every knob must be audible. If you add a spirograph property, give it a musical meaning; if you add a musical feature, tie it to something visible on the board.
- Schedule pen strikes through `trigger()` using the audio clock. Preserve fractional beats. Only Journey chimes use sixteenth-note subdivisions.
- If you add a field to a machine's design, add it to `Machine.apply`, `Machine.design`, `encodeGarden` and `decodeGarden`, and keep old links loading.
- The editor, Loom and garden controls use native selects. The History view draws a custom dropdown.

### Checking your work

Run `node tools/editor.js` to test live editing and placement. Run `node tools/gardens.js` to exercise the player, seed links, editor and Undo at phone and desktop widths. `tools/` has a listening rig that plays a repeatable garden in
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
