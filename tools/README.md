# Orbitals dev tools

Tools for recording and measuring the music. Use Node.js 22.12.0 or newer and a local Chrome installation.

## Listening rig

```
cd tools && npm ci        # once
node listen.js                 # 45 s of a full six-voice garden, seed 7
```

Plays a repeatable garden in headless Chrome (muted on your speakers), records the master mix and one
stem per voice, logs every note, and writes to `tools/out/<name>/`:

- `report.png` / `report.html`: loudness per voice, frequency balance, harmony and density stats,
  a piano roll, a spectrogram, and a screenshot. Start here.
- `report.json`: the same numbers, for comparing runs.
- `mix.webm`, `<voice>.webm`: the recordings. `notes.json`: every note (time, beat, voice, pitch, velocity, mood).

Options:

| flag | meaning |
| --- | --- |
| `--name run1` | output folder name |
| `--garden '#g=…'` | play a saved fragment directly, without appending starter machines |
| `--seed 7` | which garden (same seed = same machines) |
| `--seconds 45` | recording length |
| `--preset "Low Water"` | load a garden by its name in the Seed Garden menu |
| `--band full\|trio` | all six voices, or just the starter marimba, bass and strings |
| `--ring 96` | force every machine's ring (sets the mood) |
| `--bpm 76` | tempo |
| `--journey` | leave seeds and blooms on (off by default so the key stays put) |
| `--mix "drums=150 bass=80"` | mixer levels in percent |
| `--js "D.sym = 3"` | run any JavaScript in the page before recording |
| `--file other.html` | measure a different copy of the app (for before/after) |

Needs Google Chrome (override the path with `CHROME=...`) and `ffmpeg` on the PATH.

The machines are identical for a given seed. Note timing still varies slightly between runs, because
the animation and audio clocks start at slightly different times, so compare runs by their statistics, not note by note.

Stem loudness is each voice's dry signal; reverb and delay are only in the master.

## Hooks in the app

- `index.html?seed=N`: repeatable gardens.
- `index.html?dev`: every note is pushed to `NOTELOG`.
- **Mixer** button (bottom bar): per-voice volume by ear. Levels that should stick get baked into `MIX` in the code.
- `index.html#g=...`: the whole garden (machines, positions, tempo, settings) lives in the address bar; "Copy link" copies it.

## Mapping checks

Run `node mapping.js` from this directory to check mirrored pen coordinates against the ten ring arcs,
drum placement, motion, bass register, simultaneous mirror timing and unison handling in Chrome. The tests also check 5:7 and 17:18 rhythms, chord changes at complete turns, gear ratios, pinned string tuning, and saved garden links. The checks use silent synth stubs.

For compatibility, the stem names `kalimba`, `bell` and `pad` refer to marimba, glass and strings.
Pen strikes in `notes.json` include normalized speed, sharpness, reach and arc length under `motion`.
Pen strikes log the rebound amplitude under `motion.recovery`. Glass also records
the estimated remaining amplitude of the same pitch under `motion.residual`.
Drums also log the distance from the centre of the struck zone under `motion.edge`.

## Blind listening

Run `node blind.js path/to/study/index.html 24` from this directory for a study that
supports `?simple=1` to turn off its experimental rule. Chrome records the same seed
with and without that flag. FFmpeg applies constant gain to match integrated loudness
while leaving at least 2 dB of estimated peak headroom. Listen to A.wav and B.wav
in `out/pairs/<study>/` before opening reveal.json. Each run replaces that pair.
