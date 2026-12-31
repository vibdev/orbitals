# Orbitals

A chill music toy made of spirographs. Every machine on the board is a ring with gears rolling inside it; the
pen draws the figure, and the pen’s outer turns play notes. Plant a few machines and they become a band.

**[▶ Play it](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/)** · **[GitHub Pages mirror](https://vibdev.github.io/orbitals/)** · **[Watch the 12-second demo with sound](https://vibdev.github.io/orbitals/demo.mp4)**

[![Orbitals: six spirograph machines playing together](demo.jpg)](https://vibdev.github.io/orbitals/demo.mp4)

## How it plays

Explore 101 gardens. Start with **Play with sound**. Tap the title in the player to open **Seed Garden**.
Search by name, description or section. Try `hexagon` for the five listening puzzles
or `Mobius` for Möbius. Enter opens an exact title or the only match. Escape clears the search.
The arrows on desktop step through the collection. Tap empty space to hide or restore the player.
Choose **Design** (D) to edit a playing instrument or add a new one. The **⋯** menu holds tempo, mixer,
history, sharing and drawing controls. Press G for pen paths alone.

Use **⋯ → Copy link** to share a garden. On the Orbitals site the link preview uses the
same drawing and caption as its card. Edits travel in the link and play when it opens.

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

### 100 · The Common Thread

Five instruments share a 72-tooth ring size. Their inner gears have 36, 24, 18, 12
and 9 teeth. Drag across the canvas to turn the line. Each dot is a moving pen’s
shadow. Listen in headphones for two bells to separate and come back together.
Try holding the line still while the pens move, then use Design to move a hub.

On each beat, sort the five projections. The two binary column lists
`(1,2,4,3,6)` and `(1,2,4,5,6)` assign each cut the sum of the two side ranks
minus three, using three-bit vectors over the binary field. Only the pairs
`{1,4}` and `{2,4}` and their complements differ, numbering from zero in gear
order. Their signed gap divided by the shorter board dimension gives the
right bell's offset in octaves. The line highlights that gap. The regular
instruments keep playing their own turns.

### The Borrowed Wheel

Move a ring by its hub. Pull its small white circle to resize it. Each pin
inside a ring counts as one read. Can you silence the extra bass pulse using
as few reads as possible? A short high tick means a required trio has lost
its reader. The fifth ring starts empty and can help anywhere.

The six pins stand for the edges of a tetrahedron. For each of the 64 ways
to light them, the target is half the number of vertices touching an odd
number of lit edges. Each ring can contribute a nonnegative whole number
based only on the pins it sees. The bass stops when a single set of local
tables can meet all 64 targets. The check runs whenever the sets of pins
change. The bass signals the result of the check, while the moving pens
play the accompaniment. Both gardens save edits in the shared link.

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

### Let the music move the gears

On a moving Living ring, enable **Spring axle**. At a crossing, the
striking tooth pushes along the tangent of its rim. Only the component
along the receiving centre’s path moves the axle. The small circle shows
where it would be without the push. The spring oscillates once per
receiving turn and loses energy as it moves.

The impulse uses the same strike strength as the synth, including mallet
recovery. Muting a channel leaves the mechanism running. The changed
crossings can change which teeth play on later turns. Restart clears the
springs. Run `node tools/feedback.js` to compare Vesper with and without
springs and check that the notes repeat across frame rates.

**Share finite energy** connects two or more spring axles into a closed
system. Each starts with one unit. Watch the area of the coloured disc
inside each hub. The outline marks one unit. With gears hidden the discs
disappear too.

Each ring divides its balance between the drive and the spring. Strike
amplitude scales with the square root of the drive balance. At a crossing,
the squared projection of the strike onto the other track determines the
transfer. All receivers of a simultaneous strike split one budget. Damping
returns spring energy to the receiving drive. Opposing pushes can cancel
motion while still delivering energy.

This conserves the simulation's balance for a fixed set of rings. The
synth reads that balance without consuming it. Speaker loudness and
electrical power are separate. Restart restores one unit per ring.

### Tune sympathetic gears

Enable **Sympathetic gears** and hover a machine to see each gear's
frequency. A 24-tooth gear inside a 72-tooth ring resonates at three
times the garden tonic. A 12-tooth gear inside that 24-tooth gear
resonates at twice the tonic. Each mesh uses its immediate parent.

When a nearby pitched instrument strikes, its fundamental and overtones
can excite these frequencies across a gap. The closer the match, the
stronger the response. The receiving gear glows and rings at its own
pitch. Move the machines apart to soften the response. Try changing
the receiving gear by one tooth to hear the difference.

This is a sound layer. It leaves the spring balances and pulse patterns
alone. Responses cannot trigger further responses. **Resonate** still
controls the separate strings between matching instruments. Run
`node tools/sympathy.js` to check tuning, distance and link settings.

### Play the garden as one instrument

Enable **Garden modes** and overlap two machines. Hover either one
with gears visible to see which frequencies its strikes excite. Drag
them closer and the upper pitch rises. Add a third in a straight line,
with equal spacing and sizes. Compare a strike at the middle with a
strike at either end. The middle is stationary in the mode where the
ends move in opposite directions, so a middle strike skips that pitch.
Choose **History → Garden modes** to hear the shared vibrations alone.

The model treats each machine as an equal mass anchored at the garden
tonic. The edge weight is `max(0, 1 − distance / (radius A + radius B))`.
With weighted graph Laplacian L, the stiffness matrix is I + 4L. The
factor four sets the strength of a fully overlapping spring relative to
the anchor. Each mode rings at the tonic times the square root of its
eigenvalue. A strike projects onto each distinct eigenspace once.

By default each strike samples the layout and the resulting tones keep
their pitches as they decay. An isolated machine adds no shared attack.
Run `node tools/modes.js` to check known spectra, nodal strikes, repeated
eigenvalues, and layer selection.

[Isospectral](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Isospectral)
plays a line and a triangle with the same three frequencies. The middle
of the line skips the second pitch. The apex of the triangle skips the
third. Listen for the answer four beats later.

### Bend a ringing pitch

[Afterimage](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Afterimage)
moves two centres in the same arrangement. With **Garden modes** and
**Carry vibration** enabled, the springs keep their displacement and
velocity as overlap changes. Drag a ringing machine or let its centre
path change the tuning. In History, choose **Garden modes** to isolate it.

An AudioWorklet integrates the coupled motion on the audio clock and
smooths changes in stiffness over 8 ms. Each machine's pickup blends
its displacement with the force from its connecting springs, so you
can hear opposing motion. Sound travels to a virtual listener at the lower
centre of the garden, with the shorter field dimension representing
1.5 metres. Adding or removing a machine, changing its voice, or
restarting resets the spring bank. Browsers without AudioWorklet
support fall back to fixed modes. Run `node tools/carry.js` to verify
that one impulse changes pitch when the springs are retuned.

### Play the 240 roots of E₈

[Desargues’ Bells](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Desargues%E2%80%99%20Bells)
turns the ten edges of a four-dimensional simplex into ten instruments.
Its ten triangular faces give ten exact three-wave resonances. The same
triples have even strike parity throughout the 75-pulse pattern.

[E₈](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=E%E2%82%88)
uses a different construction. Enable **E₈ roots** to assign the first
eight Living rings in planting order to the eight circles of the Coxeter
plane, from the inside out. Each circle contains 30 roots. The starting
bearing sets the first point and each passing tooth advances one point,
including rests. The seed lights one tooth per wheel per turn. Seven
and eleven teeth are both coprime to 30, so the eight wheels visit every
root exactly once in 30 turns, or 120 beats.

The height of each projected point selects a pentatonic scale step.
Its horizontal position sets the pan. The fine spokes join a struck root
to its 56 nearest neighbours in eight dimensions. When two roots struck
within a beat add to another root, that point flashes gold and answers
an octave above its mapped pitch. [Listen to the replies](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=E%E2%82%88&view=history&hear=roots).
The sums use exact doubled integer coordinates before projection.

[Twin Squares](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Twin%20Squares)
starts at the top and alternates between the two sides. The roots in
clockwise order form an affine A₇ cycle. Adding adjacent roots gives
eight replies. The even and odd replies form two orthogonal affine A₃
cycles. Each wheel advances eleven Coxeter steps per turn, so the direct
strikes and [the replies](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Twin%20Squares&view=history&hear=roots)
each visit all 240 roots in 120 beats. The pitches repeat because many
points share the same pentatonic band. Run `node tools/roots.js` for the
projection, inner products, scheduled sums and playback checks.

### Hear the order of two strikes

[Icosians](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Icosians)
projects the 240 roots into four dimensions using the first and eleventh
Coxeter harmonics. The result is two concentric regular 600-cells with
radii in the golden ratio. Their 120 directions coincide. A frame of four
perpendicular vertices identifies these directions with unit quaternions.

Enable **E₈ roots**, then **Icosians**. For strikes A then B up to a beat
apart, the mint outer shell plays AB and the gold inner shell plays BA.
Simultaneous strikes have no order and produce no such pair. The smaller
shell rings for less time. Both products sound at B, an octave above the
scale steps selected by their projected heights. Horizontal position
controls pan. The projection rotates through two planes over 30 turns of
the first Living ring. Even when AB and BA coincide as directions, the
different radii can put them in different pitch bands.

[Solo the products](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Icosians&view=history&hear=roots).
The projection uses floating point coordinates rounded to eight decimal
places for lookup. Run `node tools/icosians.js` to count the 600 tetrahedra
on each shell and check all 14,400 ordered products.

### Listen for a zero

Open **Critical Line** or **Broken Mirror**. Both play the same four
Living rings. Each ring drives one arm of a polygon. Its vertical component
selects a pentatonic note and its horizontal component sets pan. The gap
from the fourth tip back to the origin controls the strength of every
new attack. Previously struck notes decay naturally.

Over four turns of the first ring, σ sweeps from 0.95 to 0.05 and back.
The tick in the middle marks σ = ½. Critical Line passes a zero there
at t ≈ 6.183578195. Broken Mirror passes two off-centre zeros near
σ = 0.191483 and 0.808517 at t ≈ 85.699348485. Strikes sample the motion,
so a crossing between teeth produces a dip rather than an exact rest.

Under **More → Modulo 5**, change the height t or blend the coefficients
from the Dirichlet character χ to the Davenport–Heilbronn example. To
compare the two at the same height, move only the blend slider.
Modulo 5 and E₈ are alternative pitch sources for Living rings.

For s = σ + it, the arms are the four terms of
F(s) = 5⁻ˢ Σ aᵣ ζ(s,r/5), with coefficients (1,z,−z,−1) and zero on
multiples of five. Write κ = (√(10−2√5)−2)/(√5−1). At slider fraction
r the conjugate character has weight w = r exp(2i arctan κ), and
z = i(1−w)/(1+w). This takes z from i to κ while preserving reflection
of the completed function's magnitude across σ = ½. The raw |F| on
the screen omits the gamma and conductor factors and can be asymmetric.
The engine uses [Hurwitz zeta continuation](https://dlmf.nist.gov/25.11)
with 64 terms per arm and eight Euler–Maclaurin corrections.
See the [Dirichlet character formula](https://dlmf.nist.gov/25.15.E3).

The minor readout measures |1+z²|, the absolute determinant of the
coefficient matrix on 1, 2, 3 and 6 (prime exponents zero or one).
It vanishes for this character. A nonzero value witnesses failure of
multiplicativity. This finite test cannot predict zeros or establish GRH.
The Davenport–Heilbronn example lies outside the conjecture.
Run `node tools/arithmetic.js` to check the numerical values and share links.

### Play the Prime Triangle

Drag the three pens apart for a deeper bass note. Open **More** and move
the χ → D–H slider all the way left to release the string. In **History**,
select **Prime string** to hear it alone. The **Prime triangle** button
inside **Modulo 5** switches between the finite triangle and the residue
polygon at the same height and blend.

The first three Living rings represent primes 2, 3 and 7 in planting order.
The eight coefficients are indexed by 1, 2, 3, 6, 7, 14, 21 and 42.
Each pen carries a short vector for the sum of a(n)n⁻ˢ over the four
entries divisible by its prime. Its imaginary component sets the pitch,
its magnitude drives the strike and the pen position sets pan. The arrows
compress long vectors to fit. These finite sums do not locate L-function
zeros. Extra rings keep their ordinary tooth pitches.

At χ the coefficient tensor is a product of three independent vectors.
For every nonzero blend it is a sum of two products. Each prime's two
local vectors are independent, so changes of basis give the binary
diagonal tensor. Its Euclidean price is half the perimeter, measured in
units of the shorter field dimension. See [Euclidean geometry in the
asymptotic spectrum of tensors, Theorem 1.1 and Figure 1](https://raw.githubusercontent.com/openai/math/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=2).

The musical mapping is our choice. At each strike of the 2-ring the
string samples the three pen tips. Its frequency is the tonic one octave
down divided by the price. The coefficient minor scales the pluck.
The string rests at zero price or outside 25–4000 Hz. Moving a pen
retunes the next attack while previously struck notes decay.

### Hear a change of field

[The Middle Pen](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=The%20Middle%20Pen)
uses three sliding pens. In More, choose a modulus under Field strings.
In History, choose Field strings to isolate the plucks. Count from beat
zero. The low string (2) rests on 7 and 9, the middle string (3) on
1, 3, 13 and 15, and the high string (7) on 5 and 11. Modulo 5 gives
a silent control. The marimbas keep their own tooth patterns.

The integer tensor is the sum of the 000 basis tensor and the outer
product of (1,2), (1,3) and (1,7). Over the rationals or modulo 5 its
price is the semiperimeter s. Reducing modulo one of the three labels
collapses that leg and leaves the opposite side length d. Each beat
samples the first three Living rings. String gain scales as √((s−d)/s).
The three fractions sum to one unless all pens coincide, when all rest.
With distinct collinear pens only the middle one loses its pluck.

[Crossing Pairs](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Crossing%20Pairs)
joins the tips of each of the first two double-arm Living rings. Each
pair repeats one quaternion basis label. The coefficient is +1 if the
labels commute and −1 otherwise. The 4×4 sign matrix has rank four over
the rationals and one modulo 2. Other cuts keep their ranks.

For this fixed sign tensor, take the convex hull of the four differences
between endpoints of the two segments. Its perimeter gives the modulo-2
price. Including the origin in the hull gives the rational price. Their
relative difference drives bass energy. The difference vanishes precisely
when the segments meet. A segment counts twice and a point counts zero.

Both comparisons use ordinary field reductions. Neither computes an
adelic price or tests GRH. Run `node tools/fields.js` for the predicted
rests and degenerate configurations.

### Read a narrow opening

[Aperture](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Aperture)
uses the first 16-cell Living ring. Its sweep points in direction P.
The mint semicircles show where each of three dot products is positive.
Their common opening is gold. The three background voices sample the
positive projections onto unit directions on alternate teeth.

The high bell uses the original vectors (1,0), (−2046,1024), (3074,−1024).
Its profile is the positive part of the smallest dot product with P.
We integrate the profile over the angular cell centred on each tooth.
Half the integral over a revolution is about 0.02721676848. Each tooth
receives its fraction of this total as energy, so even a narrow opening
between two teeth registers. Change the bearing to split the bell between
two attacks. This is a finite fresh-bit example using the [three share
segments in the manuscript](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7146-L7173).

### Reveal a rhythm by increasing precision

[Prime Powers](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Prime%20Powers)
uses the Middle Pen tensor's cut at 2. The two Smith factors are 1 and 2.
Four tensor copies give 16 diagonal entries. At position j each set bit of
j selects a factor of 2. The number of set bits sets radius and pitch.
An entry survives modulo 2ᵐ exactly when that count is below m.

The five turns play 1, 5, 11, 15 and 16 plucks. These are counts of
nonzero Smith entries over rings. In More, use the Field strings
selector to hold one modulus or restore the cycle. In either seed,
History → Field strings isolates the mathematical part from the backing
instruments. Run `node tools/reads.js` to check the integral and scheduled notes.

### Listen to conditional information

[Parity Duet](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Parity%20Duet)
uses two independent bits X and Y. Z is their exclusive OR. In More,
change the read order. The last voice always rests because the first
two determine it. The gold, mint and violet tracks show Z, X and Y.
Their thickness shows the square root of the new information. Each
tooth starts a fresh calculation. Read order is logical, so voices at
the same tooth sound together.

The spoke sweeps slope t from 2 to 3 and back. At reach a the side
information for X and Y extends to depths a(t−2) and a(3−t), clipped
to the aperture profile divided by the horizontal projection. Within
each interval of constant side information, the engine counts how many
of the four bit assignments remain after each read. A halving contributes
one bit times the interval width. Reordering preserves the sum of these
contributions. The voices have different frequencies and stereo positions,
so equal mathematical energy need not sound equally loud.

Select **History → Field strings** to hear only the reads. Counting
from zero, Reach 2 removes teeth 4 and 12. Reach 4 leaves only 0, 1, 7,
8, 9 and 15. Change the bearing to move the pattern around the ring.

[Successive Reads](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Successive%20Reads)
takes one new binary digit from each of two independent Smith outputs
per surviving position. These digits supply X and Y. A wider slope sweep
from 1.875 to 3.125 samples the aperture at each tooth. The default
geometry gives 1, 4, 9, 13 and 14 sounding positions across five turns.
These are finite examples of conditional information. They do not
simulate the full arithmetic argument. Run `node tools/parity.js` for
order, reach, scheduled plucks and share-link checks.

### Hear the carry

[Carry](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Carry)
uses the first six-cell Living ring. Each revolution plays the information
gained from A+B, B+C, C+A, C+D, D+A and A for four independent uniform
m-bit words. Addition wraps modulo 2ᵐ. The fifth observation follows from
the fourth plus the first minus the second. The third reveals 2A given
the first two, leaving one bit for the sixth. The engine plays these
conditional bit counts directly, with squared gain proportional to bits/m.

Under More, switch Whole words to Low bits first. Each digit pass ends
with A, so previous passes supply the carry. The third observation becomes
free and the sixth gets all m bits. XOR gives the same rhythm. At one bit
all three agree. In History, select Field strings to remove the backing.

Answer later and Answer earlier play all six observations as a chord on
each tooth. A four-step pattern alternates two digit passes with two
whole-word passes. The fourth and fifth observations compete for D.
The fourth wins one step after or before the bright third voice. Both
settings play the same four chords in a different order.

### Listen for the last echo

[The Unfinished Read](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=The%20Unfinished%20Read)
uses the first 16-cell Living ring. Each available tooth reads the sum
Z, two partial observations X and Y, then X and Y at full depth. Each
track shows the newly covered depth. A label is known wherever it was
already observed or both other labels are known. Overlapping reads cover
the maximum of their reaches, so repeating one cannot earn extra energy.

Listen through five turns. Half sum produces 1, 4, 9, 13 and 14 final
echoes. Full sum removes them while preserving the two partial observations.
Under More, reverse the two partial reads to redistribute their energy.
This is a periodic score. The engine assumes previous lower digits are
complete, calculates the new digit locally, and starts fresh after five
turns. It does not store a history of arbitrary past garden edits.
Run `node tools/memory.js` for word enumeration, lag, echo and link tests.

### Eleven listening experiments

### Inverse Problems

The first four numbered chapters in the garden browser lead from predicting a
hexagon's melody to hearing primes, recovering hidden shapes and identifying
thirty groups. Use Continue in the browser to take the next step.

**The Eighth Question** plays A and B in turn. Gain stretches the first
seven intervals in both worlds. Ask the eighth to fill the pause, or
use Last notes to isolate the two endings. The dashed circle is the
threshold of 424. Only B has a pin that crosses it.

The first movement uses two eight-cell tables with total 3,078. Each nonzero
three-bit mask partitions the cells by parity. For each partition the
unordered pair of products agrees exactly across the two tables. The
rolling pen extends in proportion to the logarithm of the larger product
divided by the smaller one, and the pitch interval above G3 uses that same
logarithm in octaves. The eighth measurement uses a different rule.
At fixed k = 5 the address is ceil(11 × 3078 / 80) = 424. The maxima are
420 and 448, so the final tones are G3 and A3. Any function of just the
seven unordered pairs must give identical answers on these two inputs.
**211**, the second movement, moves one prime from cell 001 to 010 in a
window of 83 primes. The counts change from (8,9,11,11,11,11,11,11)
to (8,8,12,11,11,11,11,11). At spans 1 and 4, rounding each comparison
at 100 cents gives the same two bars in both worlds, 0000000 and 0101010.
Choose **Exact pitches** to hear the continuous values behind the rounding.
With **Ask the eighth**, the inner dotted ring marks the threshold of 12.
Only B reaches it. The outer dotted ring marks the 100-cent comparison.
Both movements have direct garden links and a selector to switch between
them. These finite examples do not test GRH.

**The Ninth Pulse** starts with 79. Compare 107 at seven beats, then 89
at eight. Each pair gives the same drum loop despite different pin paths.
At nine beats all eight primes give distinct loops even if the starting
point and direction are unknown.

**The Two Impostors** compares two number fields
on 83 primes between 169 and 676. Swap exchanges the labels of 359 and 631.
Count only gives identical cell totals. Weighting each prime by
(p−1) log(p)/p² moves a high note. At each of seven alignments of a 7:1
internal gear, the pen sounds A3 inside the dotted circle or B3 beyond it.
The second turn increases the comparison span from 1 to 4. Listen for
high notes at positions 3 and 7 in R, then 1 and 3 in S. Ear test rotates,
reverses and transposes the pattern, then repeats the second turn so you
can hear across the seam. This tests cyclic spacing in a finite example.
It cannot decide GRH.

**The Disappearing Tritone** uses two complementary hexagons. Both start
two semitones above home, leap to eight and return home. Closing the
switch cancels the odd parity half of the code. The last note then rises
one semitone on the short arc and falls one on the long arc. Predict
hides the partner dots until the third attack and withholds the fourth
until you answer. This uses exact cancellation
in a finite model. The quiz permits learning a visual rule.

**Sixty-Three** reads the same 30 groups as Thirty Worlds at rail positions
2.2 and 18.6. For rail price H the two indices are (5H(2.2) − 8199)/2
and 14 + (5H(18.6) − 8937)/2. Multiply both by 1 or 26 and wrap them
around a 63-step octave. The shorter distance identifies the group at
either gain. Twins alternates 32×4×4 and 64×4×2. Ear test uses gain 26
and transposes the pair together. Listen for a descent of 3 or 29 steps.
This tests one contrast, not recognition of all thirty groups.

**Singing Hexagon** plays three roles, then compares their next and previous partners.
Try Swap on the regular ring, then change to 8 · 12 · 13 teeth. The six permutations
now give six different leaps. Fine tuning moves two dots slightly to obtain
9, 10, 11, 13, 14 and 15 semitones. Ear test plays just the two replies at
a random transposition.

**One Reading** compares the closest two of the 30 groups in Thirty Worlds at
one synchronized instant. Change the pen reach or sampling beat to hear
the gap close. The error slider tests whether any two uncertainty intervals
touch or overlap. The 16× control magnifies the pitch difference for listening
without changing the measurement. This assumes a known phase and calibrated
scale. Distinct readings need not be distinguishable by ear.

[**The Sixth Ear**](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=The%20Sixth%20Ear)
starts with three notes, one per numbered pen. Pick the pose that will
sound higher or choose Same. After you commit, the instrument plays A,
then B, then repeats the opening. Use the buttons after a guess to switch
modes. Each mode shuffles its own balanced deck. The score resets on
switching modes, finishing a deck and starting a new one, or reloading.

- **Spacing** has 24 directional trials and 12 ties. The leftmost pen’s
  high or low note moves farther from the middle as the gap widens.
- **Mirror** has 72 trials. Half a revolution exchanges the endpoints.
  The side with two gold pins selects the pen whose opening pitch returns.
- **Delay** has 192 trials. Remember a 100-cent step, then three pen
  pitches. Two seconds after the last note’s slot, predict direction and
  a gap of 50, 100 or 200 cents. Half the gaps match the reference.
  Replay repeats the cue. Only the first direction choice is accepted.

The six-site model uses the 64 words
(a,b,c,a+b,a+c,b+c) modulo 4. The player computes projection sizes
on both sides of each cut and sums the log ranks weighted by physical
gaps. It maps the result relative to 19 into cents. The moving tips use
72/36 rim trajectories sampled at teeth 6, 30 and 54. The lower diagrams
align the leftmost tip and magnify moving gaps on a common scale. Gold
marks show the fixed contacts schematically. Trials test cue integration.
Pitch ranking and simple comparisons can also succeed.

Run `node tools/sixth.js` to check the 300 trials and the player flow.

### The Missing Downbeat

Under **Finding a hidden shape**, play **Together** and follow the highest
bell as A and B alternate. Each ring tests a rotating triple of points on a
seven-beat wheel. White marks sound in both patterns. Mint belongs to A
and gold to B. **Rotate** moves the common start without changing the puzzle.

Choose **Slip clocks** to align the rings independently. **Drop a hit**
removes a different strike from each pattern. The two loops now sound
identical. **5 echoes** and **7 echoes** repeat two of the rings, so you
can still tell the performances apart after those omissions.

The count above the wheel compares the two performances you hear.
The error guarantees apply across all six shapes before omissions.
In **The Conductor**, tap two clocks or use their numbered buttons to add
or remove a link. Linked chains share a start. The wheel plays the closest
pair among all six shapes for the wiring you chose. Try to correct three
errors with two links. **Clear links** resets the wiring. Sharing the
movement opens a fresh puzzle.

Run `node tools/downbeat.js` to check the first five movements at every
rotation and the sixth across all 1,024 wirings.

### A Fresh Start

[Play A Fresh Start](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=A%20Fresh%20Start).
Each light represents one of 373 abelian 2-groups of order at most 2¹³.
Try SW ×64, NE ×16, a repeat, then SW ×2. The opening puzzle leaves
12, 2, 2 and 1 possible groups at error ±0.00338. Change to ±0.00340
to see the two closest groups survive all three settings.

Each run commands frames 1144 and 594. Either landing can slip by one
frame in either direction. Subtracting cancels the unknown shared offset
at unit gain. A group remains possible if any of its nine differences
lies within twice the price error. Repeats reuse the same hidden slips
and errors to demonstrate why repeating may fail. The played interval
maps the measured difference through a bounded pitch scale.
Run Node on tools/fresh.js for the full pair check and player tests.

### The Broken Conductor

Open **Finding a hidden shape → The Broken Conductor** or follow the arrow
in **The Conductor**. Listen to the same five clocks under four conditions.
In **Reported**, both performances have the same broken wire. In **Hidden**,
each performance can explain the sound with a different break. **Show breaks**
marks the failed wire as each loop plays, without changing what you hear.

In **Repair**, tap two clocks to place your spare wire. Pick another pair
to move it. Aim to correct three added or missed hits after any single
unreported break. Shared links open the movement with a fresh puzzle.

Run `node tools/broken-conductor.js` to check all eight repairs and the
scheduled hits in each movement.

### Try a second movement

Open a garden and choose the control below. Copy link keeps the movement.
Opening that link starts a fresh performance, so your guesses and the hidden
answer stay private.

| Garden | Control | What to try |
| --- | --- | --- |
| The Right Question | II · The Price of Silence | Try 16 buds, then 17. At 17, start at depth 8. |
| The False Witness | Beyond Repair | Check a beat where the remaining triangles disagree. |
| Singing Hexagon | Spirograph | Tap the hub to hear the same pitches in gear order. Tap again to reverse the wheel. |
| The Staircase | Break the instrument | Two planes fit the surviving chords. Choose a recording that distinguishes them. |
| Counterweight | II · Six lines | Swap a lit line for a dim one. Lift the bell by lowering the score to 119/144. |

**The Price of Silence** counts one strike per measurement. A stem of height
h contributes the smaller of h and the chosen depth. An empty stem adds one
low drum hit to the final phrase and one point to the cost. The three totals
16, 17 and 18 allow 26, 27 and 28 shapes. Their optimal worst-case costs
are 4, 3 and 3. The extra bud can make the puzzle easier.

**Six lines** uses the nine points of the affine plane of order three.
The diagonals wrap around. The gold rings mark an optimal point set for the
six selected lines. The bell follows the finite incidence score
in (F1). The minimum is for that score alone.

**The Invisible Twins** has a Movement menu. Start with the identical
phrases, double pen 7 in The Intervention, then tap pairs in The Seven
That Remember. Restoration lets you move pen 6 to bring the endings together.
In The Last Witness, slide slowly and compare the smooth low voice with the
stepping bell. The menu keeps discovered triples during the performance.
Use `?garden=The%20Invisible%20Twins&movement=5` to open the last movement
directly. In **The Second Question**, switching between By ear and Show guide
preserves the object, candidate set and pitches.

**The False Witness** plays teeth 12, 16, 17, 22 and 32. One randomly
chosen contact shifts by ±200 or ±400 cents. After a guess, the player
fits an unknown positive pitch scale and transposition to every four-note
subset of every row in the finite bank.
A unique fit supplies the repair. Toggle the fault to hear the difference.
The decoder receives the five simulated frequencies. It assumes the four
honest pitches are exact and uses a numerical tolerance of 0.00001 cent.
In Seven beats, one flip identifies a unique Fano line. Beyond Repair flips
two beats, leaving two or three lines. Check beats individually to hear
their original pitches, then mark both errors and compare the repaired loop.

**Indistinguishable** alternates beats 3, 4 and 5 of two 16-beat paths,
with one beat of space after each excerpt. Both use the middle pen’s
energy and a dry 220 Hz pluck. The second triangle adds a common vertical
displacement of 0.04 sin(2πt/16) to the first. Turning only the middle
pen by 90° in each world sends its displacement sideways and breaks
the shared translation. The straight path stays silent on beat 4.

**Thirty Worlds** uses the 18-label integrated log cut rank model for
abelian groups of order 512. For each exponent e in a partition of 9,
sum max(x, m[j]) over 0 ≤ j < e, with m = (0,13,15,17,19,21,23,25,27).
Add 1620. The pen position is x = 20 + 20 cos(πt/8). Compare beats 4 and
7 with 4.5 and 7.5. The two featured groups tie at every integer beat.
The first measuring pitch uses 24 cents per unit above 1760, the second
7 cents per unit above 1650, both relative to 220 Hz.

**Hide phase** samples first at zero. The first value selects a second
delay from a 13-delay calibration policy. The browser inverts the first
value on each candidate half-rail and selects the phase with the smallest
second residual. The last two contacts follow the inferred right turn.
Calibration pitches use 4 cents per unit above 1800. Contact times are
shown in beats, then readings play at equal intervals. This numerical
simulation uses noiseless prices. It makes no claim to implement the
interval-certified noisy decoder or to infer a group from microphone input.

Run `node tools/worlds.js` for fault, trajectory and rail checks.

**Three Witnesses** and **Felt Ring** begin with a blind loop. Guess or
reveal to see the path. Replay keeps the trial, while opening a shared
seed starts a fresh trial. These are fixed experiments with their own
geometry and dry mono audio. Editing the background garden does not
change the probe design.

Three Witnesses plays the 72/36 rim pen at teeth 12, 17 and 22. The
pressure decoder supplies the
nine noncube triples via `values(x,j,[12,17,22])` at the 96%, 98% and
100% Full Bose optima in `optima.txt`. Each is measured on the critical
shell with a million cents per normalized unit and a random common tuning.
The answer uses the middle pitch's position in the span in cents.
Displayed stretch comes from the selected model, not a microphone.

Felt Ring plays every twelfth outward crossing at a random orientation.
At 80 BPM the three strikes are three seconds apart. The half-ring
tapers linearly from quarter to full amplitude over ten degrees at
each seam. A 72/30 wheel repeats one point. A 72/28 wheel visits a
triangle. With at most 20% independent amplitude error the valid peak
ratios are 1–1.5 and 8/3–6 respectively. Other ratios are inconclusive.
These bounds concern signal amplitudes. Human performance is untested.
Run `node tools/inverse.js` to exercise the players and model checks.

**Long Axis** alternates two six-strike turns. First hear the cube at
220 Hz, then the shape that maximizes normalized contrast, with X chosen
as the long axis by convention. In **More**, move **Shell** from 88% to
100%. Above about 88.48%, strikes 1 and 4 sink while the others rise.
Each pitch is 220 Hz times the inverse relative axis length to power 80.
The drawing magnifies the same length ratios by the same power.
The pitch ratio between a high and a low pluck recovers the stretch
by taking its 80th root. Without a phase reference the pair alone
cannot name the axis.

The player approximates the winning branch
by interpolating the square root of excess stretch from onset through
one-percent samples. To regenerate the samples run `optima.bracket(A(w)/100,i)`
in the certificate environment at 172-bit precision for both law indices
0 and 1 and integer w from 89 through 100. Intermediate slider values
are estimates.

**Reconstruction** runs for 16 seconds at 90 BPM. Listen on headphones.
The first two turns compare a cube with its X stretch (initially 1).
The third tilts three corners of one tetrahedron away from the fixed
body diagonal by 0.14° and reflects them into the other memory.
The next four turns read +++, +−−, −+− and −−+ from the same shape.
The last plays their signed mean. Right and left bass indicate positive
and negative contrast. The bass amplitude scales as the square root
of relative absolute contrast, capped at 1.5 times the reference.

In **More**, use **Try crossover** to compare the cube to 1.004×
stretch without tilt. Pitch magnifies the signed change in normalized
contrast. Sweep Shell from 100% down through 96.38% to hear the direction
reverse. The local curvature transition at 88.48% is a different limit.
Each law is normalized to its own unperturbed cube baseline before mixing.
Choose Full Bose or Four octaves to change the pressure calculation.
The latter refers to the model, not the number of instruments.
The four reads are recomputed together on an edit. Keep controls still
for a complete performance. Run `node tools/recovery.js` for regression
checks.

**The Tetrahedral Chord** scans six signed axes in the order the pen's
carrier reaches them. The two triangles show the outer vertices of two
tetrahedra viewed along a cube diagonal. Each ear represents one memory.
The four turns play +X, then +X and +Y, then all three positive axes,
then the same chord with X reversed. Listen for the answer on the right
and then the left. Tap the tips to choose a subset yourself.

Under **More**, Raw comparison plays the two four-layer residuals with
the cue notes. Reveal only isolates their difference, taking the square
root of each absolute energy gap and scaling by five. The default adds
the cue notes to that reveal. The full pressure difference on screen
includes the tail beyond the audible octaves. The probe directions are
fixed. The gear determines timing, and the selected tips determine the
measured geometry. Run `node tools/tetra.js` to compare all 64 subsets
with direct numerical integration.

**The Two Keys** plays two memories simultaneously, one in each ear.
At 90 BPM each pass takes four seconds. The first uses no probes, the
second adds tooth 26, the third uses 26 and 69 together, and the fourth
replaces them with 2 and 71. Listen for the chord moving right at eight
seconds. Under **More**, choose the last pair to hear a change on pass
two instead. **Difference only** subtracts the two channels and sends
the result to both ears. Matching signals give silence.

The count shows how many of the 82 ambiguous pairs in the original
72-tooth layout the selected probes separate. It assumes the stock
geometry and exact measurements. The stereo mix adds a common pulse
and scales both residuals against the same unqueried reference. Small
differences may still be hard to hear. Run `node tools/keys.js` to
check all 2,556 two-tooth choices against the gap model and test the
four passes against the pressure and sample calculations.

**The Fourth Pin** uses headphones to separate what the stored pins
already cover (left) from the remaining pressure (right). In **More**
switch between A and B with Tooth off. Drag the rim or use the slider.
Tooth 66 quiets the first right-hand note in A. Tooth 5 does the same in
B. Tooth 0 covers both. Mono sums the two contributions at equal gain.
Try **New challenge** to hide the pair until you guess. Shared challenge
links randomize the answer again on load.

The stock gear samples its rolling centre and pen arm one tooth past
each of twelve divisions. Together with tooth zero these bearings define
a mask. A table integrates the shortest covering arc at four thresholds
(ln 2 times 1, 2, 4 and 8). Inclusion-exclusion removes the portion
covered by stored bearings. This finite approximation omits less than
0.00001526 of total pressure. Mapping the layers to 110, 220, 440 and
880 Hz is a musical choice. Run `node tools/pins.js` for geometry, audio,
rim interaction, challenge and link checks.

**The Missing Trit** samples a 36-tooth gear inside a 72-tooth ring at
24 equal angles. Open **More** and switch between Clock + and Clock −.
Gold marks the slots where the answers differ. At 99% reach, listen to
slots 6 and 18. Drag Pen to 100% to collapse the ellipse to a line and
then to 101% to exchange the phrases. The clocks agree at 100% because
the stock pen stays on the horizontal diameter.

In half-ring units, the middle time is (2 + x)/(1 ± y) between fixed
times 0 and 4. At degree n the projection retains displacements at least
2n/3. The three signed terms sum to one. Subtract (10, −15, 6), divide
by 30 and reduce modulo three to obtain the rhythm. In each of the
220, 330 and 440 Hz voices, 0 rests, 1 plays early and 2 plays late.
The eight-second phrase has 18 attacks at 14 distinct times at 99%.

**The Unasked Question** samples the first 40 beats of three orbiting
centres at 64 samples per beat. Each of twelve alignments becomes a new
starting point for reading the same circuit. The two exterior rays give
the shears X and Y. Interior crossings mark cuts without adding a shear.
Append XXYY modulo five at each cut and use the real part of the resulting
binary icosahedral element to divide power between 220 and 330 Hz.

In **More**, compare the 18 and 24 tooth tracers. Six passes raises the
entire probed product to the sixth power. After four low taps listen for
two mixed taps or two high ones. One pass makes this subtler. Without the
probe the stock tracers sound alike. Blind test uses the stock paths,
randomizes the reference assignment and rotates each clip independently.
The moment identities concern the sequence of ideal powers, before audio
rendering. The test does not establish human perceptibility.

**Three Ways Home** reads the same orbit in three coordinate frames
P (ABC), Q (ACB) and R (CAB). Over 27 beats the transport product
drives two voices. Each group of nine triplet ticks represents a power
ℓ from 1 to 9. For the stock traces t divisible by three, ticks 4, 6
and 7 (counting from zero) rise an octave when 9 divides ℓt. Tick 6
rises a second octave when 27 divides ℓt. Listen on turns 3, 6 and 9
in PRQ and only on turn 9 in PQR. This is a
finite rule derived from the first nine Dwork coefficients. A cubic
y³ − 3y − t with no root at the selected prime gives a bell on the
first two powers of each group of three. Switch PRQ to PQR at 61 to lose the bells, then
try 13 to recover them in both orders. These are finite illustrations
of arithmetic operations and do not test ERH.

Both scores precompute a repeating phrase from the saved motion. Their
closed-loop interpretation assumes the stock 40-beat period and no
collisions. Custom paths may violate those assumptions. Run
`node tools/returns.js` for mobile playback controls, arithmetic,
reference matching, independent rotations and share links.

**The Silent Band** opens with four bass notes. Each of five turns reads
one more binary digit of a closed matrix walk. The two shears have entries
u = 3·2ᵛ and Y = 7·2ᵛ, where v counts the set bits of the tooth number.
Their commutator leaves ±uY in the lower left corner. Reverse the order
under **More** to change 12 of the 23 bell pitches without moving an
attack. A final turn repeats known information and adds no attacks.
The seven-turn score then resets.

The gold dot marks the first rolling centre at the start. The triangle
joins the origin, the quarter-turn centre and the chosen pen sample.
Bell energy scales with the increase in semiperimeter needed to include
the dot. Switch to tooth 14 on the stock 72/36 gear. At Pen 71–100%
the dot lies inside or on the triangle, so only the introduction plays.
At 25% and 125% the bells return. Geometry is sampled from the initial
turn. Edits recompute the score without retaining a history of past shapes.

**The Last Bit** asks what remains unknown after hearing a sum and a
difference. At 96 BPM the attacks stop at 25 seconds. At 35 seconds each
of the 16 cells still has one bit to give. Try **More → Keep memory** to
hear what happens on a second pass. **Pair · north** and **Pair · south**
swap the sides of 32 later attacks while conserving their combined energy.
The score computes a fixed history of overlapping observations. It does
not track arbitrary edits as new observations.

**Which Way Home?** carries a phase around the top of an icosahedron.
Reverse the pentagon and listen to the second return. **Real only** loses
the distinction. Under **More**, draw a walk of two to five edges, starting
and ending at 1. Follow the rim or go through the pole N. Try `121` for
zero enclosed area, `12N1` for one face and `123451` for five. The phase
is minus half the signed solid angle. Short walks leave rests before the
two return probes.

**The Third Ear** samples the pen eight times over two carrier turns.
At Pen 140, Ear A and Ear B have identical pair counts at every cyclic
lag. Listen for how the previous side and the next displaced sample
together predict the bell. The third-order score flips from −8 to +8.
At 125 a sample hits the dividing line and the ring falls silent. At
124 even the bell counts give the answer away.

**More → Blind test** pauses the garden. Compare A and B, then decide
which one matches X. Home always tests the original pentagon. Ear uses
the current pen. A, B and X each draw an independent starting tooth
that stays fixed until the next trial. The matched power
spectra apply to the stock periodic Ear clips with fixed mono plucks.
Whether you can hear the difference is an open listening question.
Run `node tools/frontiers.js` to check the scores, controls and audio.

### Wake a third gear

In [Third Voice](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Third%20Voice),
the glass ring has no lit teeth. The keys and marimba drive resonators
at twice and three times the tonic. Their sum matches the glass gear at
five times the tonic. [Listen to the resonators alone](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Third%20Voice&view=history&hear=waves).
Change the top gear from 24 teeth to 25 and listen for a weaker response.

Enable **Garden modes → Carry vibration → Three-wave coupling**. A tinted
triangle marks three machines that overlap pairwise. Each first gear
defines one resonator, tuned by its parent-to-child tooth ratio. Its
motion feeds the other two through a shared potential proportional to
f(x₁) f(x₂) f(x₃), where f(x) = x / √(1 + x²). At small displacements
this gives a cubic interaction. The force on each resonator depends
on the product of the other two displacements. Sum and difference
frequencies arise from that product.

The interaction scales with the square root of the product of all
three overlap weights. Dense clusters share a bounded coupling strength.
Breaking one edge removes that triangle's interaction. Existing motion
can still ring down. This layer runs alongside the linear garden modes.
Run `node tools/waves.js` to check the isolated glass output, tuning,
and the controls with a missing strike or missing edge.

### Hear a geometric phase

Play [Half Turn](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Half%20Turn&view=history&hear=phase)
and watch the moving centre complete a lap. The tone swells to a maximum
at five seconds and fades away at ten. Compare
[Outside](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Outside&view=history&hear=phase).
Moving the same ellipse up by 9% of the field height puts the equilateral
configuration outside its path. The tone returns to silence on every lap.

Enable **Garden modes → Phase probe** to try another layout. The probe
follows the highest mode. Each step takes the sign of the unit eigenvector
that aligns most closely with the previous sample. At each hub the faint
bar shows the original displacement and the bright bar shows the current
one. Restart sets a new reference.

The displayed overlap is the dot product of the two shapes. On a closed
loop, +1 means the mode came back aligned and −1 means a geometric phase
of π. While the path is open the value measures alignment only. The sound
is a measurement of this transport. A single oscillator at the current
mode frequency plays the difference between a reference and the projected
mode, with gain proportional to one minus the overlap. This removes the
ordinary oscillation phase from the comparison. It works independently
of **Carry vibration**.

The probe resets when the highest frequency is tied, the sampled mode
changes too abruptly to follow, or the set of machines changes. Run
`node tools/phase.js` to check both paths in both directions.

### Hear the order of two closed journeys

[A then B](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=A%20then%20B&view=history&hear=phase)
and [B then A](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=B%20then%20A&view=history&hear=phase)
play the same strikes. Each loop lasts four beats. From 5 to 7.5 seconds
the hub stays at the common starting point. Listen for the lower note
on the left or the higher one on the right. At 7.5 seconds the experiment
restarts from the same initial vector.

In **Garden modes**, enable **Phase probe** and cycle **Loops off**
to switch the order. Use one moving Living ring without spin, wobble,
clock modulation or spring feedback, plus at least four fixed machines.
Loop A follows its centre path. B turns that path by half a turn around
the starting point and runs it backwards. Keep the hub overlapping at
least one receiver along the whole path.

The probe models one shared spring. Its normal c is the vector of
hub overlaps divided by its length. The spring energy is proportional
to (c·x)², so its stiffness is the rank-one tensor c ⊗ c. All vectors
perpendicular to c are equally tuned. Four receivers give a space of
dimension three. The probe projects the first receiver into this space
and transports the pattern by the smallest rotation aligning each
successive pair of normals.

The two resulting rotations need not commute. Each hub strike sounds
the current signed components at the receivers’ first gear frequencies.
Disc areas show the squared components, which sum to one. These shares
describe the probe alone. The regular instrument mix and spring energy
budget are separate.

[Sixty](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Sixty)
and [Sixty Reversed](https://orbitals-resonance-vibdev.aerialoctet16.chatgpt.site/?garden=Sixty%20Reversed)
use six receivers. At the start, only the bottom receiver touches the
hub. On the five remaining axes, each trip cycles three coordinates,
up to a fixed choice of signs. The two cycles share the top axis and
generate the 60 elements of the alternating group A₅. Listen at ten
seconds for the fifth or sixth harmonic. Run `node tools/routes.js`
to check the endpoints, norm, resolution and group size.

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
- **Pair resonance** isolates the sustained notes exchanged by turning
  pairs and any sympathetic gear responses.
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
- **gear geometry**: `geometry(cfg, shape)` and `penXY(G, t, pen, rot)`. Ordinary machines use these coordinates for drawing and for strikes at radial extrema. Some research gardens schedule measured values or stored examples on a beat grid.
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
