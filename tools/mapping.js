// Run with node tools/mapping.js after npm ci in tools/.
const puppeteer = require('puppeteer-core');
const { pathToFileURL } = require('node:url');
const path = require('node:path');

async function checkMapping() {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    args: ['--mute-audio']
  });
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.resolve(__dirname, '../index.html')).href + '?seed=7');
    await page.evaluate(() => {
      const check = (ok, message) => { if (!ok) throw Error(message); };
      const e = ENG[0], played = [];
      for (const key of Object.keys(SYN)) SYN[key] = (time, f, vel) => played.push({ key, time, f, vel });
      for (let degrees = 1; degrees < 360; degrees += 2) {
        const a = degrees * Math.PI / 180;
        const hits = penHits([Math.cos(a), Math.sin(a)], 3);
        hits.forEach(({ x, y, sector }, i) => {
          const angle = (degrees + 120 * i) % 360;
          const edge = drumEdge(hits[i]);
          check(edge >= 0 && edge <= 1, 'Drum edge out of range');
          check(sector === Math.floor(angle / 36), 'Mirror lit the wrong arc');
          check(Math.abs(x - Math.cos(angle * Math.PI / 180)) < 1e-9 &&
            Math.abs(y - Math.sin(angle * Math.PI / 180)) < 1e-9, 'Mirror mark moved');
        });
      }
      // A unit circle and a sharp reversal at the same point have different attacks.
      const probe = Object.create(e);
      Object.assign(probe, { t: 0, lstep: 0.02, rate: 1, rMax: 1, arcLength: 1,
        penAt: t => [Math.cos(t), Math.sin(t)] });
      const slow = probe.motionAt([1, 0], 0);
      probe.rate *= 2;
      probe.arcLength *= 2;
      const fast = probe.motionAt([1, 0], 0);
      check(fast.speed > slow.speed && fast.arc > slow.arc, 'Motion lost speed or distance');
      check(fast.sharpness === slow.sharpness && fast.reach === 1, 'Tempo changed geometry');
      probe.penAt = t => [1 - Math.abs(t), 0];
      check(probe.motionAt([1, 0], 0).sharpness > fast.sharpness, 'Missed sharp reversal');
      check(drumEdge(penHits([1, 0], 1)[0]) === 0, 'Hat zone breaks across angle zero');
      const bow = Object.create(e);
      bow.rMax=1;
      bow.pointAtOffset = () => [0,0];
      bow.bowMotion();
      beatPos += .05;
      bow.pointAtOffset = () => [1,0];
      bow.bowMotion();
      check(bow.bowDrive[0] === 0 && bow.bowDrive[1] > 0, 'Bow ignored string direction');
      beatPos += .05;
      bow.bowMotion();
      check(bow.bowDrive.every(v => v === 0), 'Stationary bow held a chord');
      beatPos = 0;
      const stops = Array.from({length:101}, (_,i) => bassStop(1-i/50,0));
      check(stops[0] === 0 && stops[100] === 12 && new Set(stops).size === 4 &&
        stops.every((n,i) => !i || n >= stops[i-1]), 'Bass stops do not follow string length');
      const listed = Object.values(collections).flat();
      check(new Set(listed).size === listed.length && listed.length === GARDENS.length &&
        GARDENS.every(g => listed.includes(g.name)), 'Garden menu and presets disagree');
      const bass = { voice: 'bass', oct: 0 };
      const normal = pitchAt(bass, 2, true, 0, 0);
      bass.oct = octOf('bass', 0.32);
      check(pitchAt(bass, 2, true, 0, 0) === normal - 12, 'Large bass lost its low octave');
      e.voice = 'drums';
      for (const [point, sound] of [[[0, 1], 'kick'], [[0, -1], 'snare'], [[1, 0], 'hat'], [[-1, 0], 'shaker']]) {
        e.soundHits(penHits(point, 1), true, 0, 1, 42);
        check(played.pop().key === sound, 'Wrong drum at ' + point);
      }
      e.voice = 'keys';
      e.soundHits(penHits([1, 0], 3), false, 0, 1, 42);
      check(played.length === 1, 'Inner unison stacked');
      played.length = 0;
      e.voice = 'kalimba';
      const hits = penHits([1, 0], 3);
      e.soundHits(hits, true, 0, 1, 42);
      check(played.length === 3, 'Missing mirrored notes');
      played.forEach(({ time, f }, i) => {
        check(time === 42 && f === mtof(noteFor(e, hits[i].sector, true, 0) + e.oct), 'Wrong pitch or timing');
      });

      for (const [name, period, counts] of [['Five / Seven', 8, [5, 7]], ['One Tooth', 17, [17, 18]]]) {
        loadGarden(GARDENS.find(g => g.name === name));
        beatPos = 0;
        const pair = ENG.filter(m => !m.dying).slice(0, 2);
        const times = [[], []];
        pair.forEach((m, i) => {
          m.env = 1;
          m.soundHits = (_, outer, beat) => { if (outer) times[i].push(beat); return null; };
        });
        // Simulate the audio lookahead at two different frame rates.
        for (let i = 0; i < 2; i++) {
          const m = pair[i], fps = [30, 91][i];
          for (let tick = 0; tick <= period * fps; tick++) {
            beatPos = tick / fps;
            m.t = m.rate * beatPos;
            m.listen();
          }
          check(times[i].length === counts[i], name + ' lost a strike');
          times[i].forEach((t, j) => check(Math.abs(t - (j + 1) * period / counts[i]) < 0.0001,
            name + ' rounded a turn to the beat grid'));
        }
        beatPos = 0;
        const leader = conductor();
        const roots = Array.from({ length: 10 }, (_, i) => chordAt(i * leader.cycle));
        check(new Set(roots).size > 1, 'Harmony never changed');
        roots.forEach((root, i) => check(chordAt((i + 0.99) * leader.cycle) === root, 'Chord changed mid-turn'));
        const hash = encodeGarden();
        check(decodeGarden(hash) && encodeGarden() === hash, 'Share link changed the design');
        check(roots.every((root, i) => chordAt(i * conductor().cycle) === root), 'Share link changed the harmony');
        const truncated = hash.split('~').map(m => m.split('.').slice(0, 14).join('.')).join('~');
        check(!decodeGarden(truncated) && encodeGarden() === hash, 'Incomplete link replaced the garden');
      }

      for (const name of ['Swallowtail', 'Counterflight']) {
        loadGarden(GARDENS.find(g => g.name === name));
        const saved = encodeGarden();
        check(decodeGarden(saved) && encodeGarden() === saved, name + ' lost its roles');
        const [left, right] = ENG.filter(e => !e.dying);
        check(left.wing === -1 && right.wing === 1, 'Wing assignments changed');
        for (let b = 0; b < 160; b += 0.125) {
          beatPos = b;
          check(Math.abs(warpL(left,b) + warpL(right,b) - 2*b) < 1e-9, 'Clocks gained time');
          for (const e of [left, right]) {
            const off = aheadL(e, b + 0.19);
            check(off > 0 && Math.abs(strikeL(e,off) - b - 0.19) < 1e-6, 'Strike left the pen');
          }
        }
        beatPos = 0;
      }
      check(braid.length === 84, 'Braid orbit changed');
      for (let i = 0; i < braid.length; ++i) {
        const {lanes,edge} = crossing(i), next = crossing(i+1).lanes;
        check(lanes[edge].id === next[1].id && lanes[edge].tone === next[1].tone && lanes[1].id === next[edge].id &&
          next[edge].tone === mod(2*lanes[edge].tone - lanes[1].tone, 13), 'Bad braid crossing');
        check(crossing(i+6).lanes.every((s,j) => s.id === lanes[j].id), 'Strand left its lane');
      }
      const solo = ENG.find(m => !m.dying);
      check(solo.thread === 1 && new Set(Array.from({length: 10}, (_,i) =>
        noteFor(solo,i,true,3))).size === 10, 'Braid lost the ring sectors');

      loadGarden(GARDENS.find(g => g.name === 'Euclid in E'));
      manage();
      const hz = [...strings.values()].map(s => s.hz).sort((a, b) => a - b);
      check(hz.length === 3 && Math.abs(hz[1] / hz[0] - 5/4) < 0.002 &&
        Math.abs(hz[2] / hz[0] - 5/3) < 0.002, 'Pinned triangle changed tuning');
      const first = ENG.find(m => !m.dying);
      const modes = gearModes(first.G, 0.6, 0);
      check(modes[0].ratio === 3 && Math.abs(modes[0].weight - 0.2) < 1e-6, 'Gear mode changed');
      first.apply({ ...first.design(), phase: Math.PI, bearing: 1, period: 7 });
      const saved = encodeGarden();
      decodeGarden(saved);
      restart();
      const back = ENG.find(m => !m.dying);
      check(back.cycle === 7 && Math.abs(back.penPh - Math.PI) < 1e-6 && back.rot === 1 &&
        S.resonate && S.aspect && encodeGarden() === saved, 'Pinned score did not round-trip');
      loadGarden(GARDENS.find(g => g.name === 'Drum Lab'));
      const flower = ENG.find(m => !m.dying);
      check(flower.petals && !flower.pegs, 'Drum Lab needs the pen');
      const pattern = encodeGarden();
      check(decodeGarden(pattern) && encodeGarden() === pattern, 'Petals changed on reload');
      const pen = ENG.find(e => !e.dying);
      // At constant pace, halving the gear changes the number of real turns.
      for (const [teeth,count] of [[18,4],[9,8]]) {
        const design = pen.design();
        design.gears[0].teeth = teeth;
        pen.apply(design);
        const strikes = [];
        pen.soundHits = (hits,outer,beat) => {
          const {x,y} = hits[0];
          strikes.push({beat,key:outer ? KIT[+pen.petals[petalIndex(x,y)]] : 'hat'});
          return null;
        };
        for (let frame=0; frame<400; ++frame) {
          beatPos = frame/100;
          pen.t = beatPos * pen.rate;
          pen.listen();
        }
        check(strikes.length === 2*count+1,'Pen missed a radial turn');
        strikes.forEach(({beat,key},i) => {
          check(Math.abs(beat - 2*i/count)<1e-5,'Turn timing drifted');
          if (count===4) check(key===['kick','hat','snare','hat'][i%4], 'Wrong petal');
        });
      }
      beatPos = 0;

      // A triangle produces 16 qualifying outer tips here, regardless of pace.
      // Compare the actual strikes with an independent radial scan of one lap.
      const glass = new Machine(0, 0, { ...pen.design(), voice: 'bell', petals: null,
        pen: .85, wobble: 0, spin: 0, bearing: .15, ring: 72, sym: 1,
        gears: [18,8,4].map(teeth => ({teeth, out: false})) });
      const radius = t => Math.hypot(...glass.pointAtOffset(t));
      const turns = [], step = TAU / 24000;
      for (let n = 1; n <= 24000; n++) {
        const t = n * step, r = radius(t);
        if (r > .6*glass.rMax && r > radius(t-step) && r >= radius(t+step)) turns.push(t);
      }
      check(turns.length === 16, 'Glass test geometry changed');
      for (const period of [4,8]) {
        beatPos = 0;
        glass.apply({ ...glass.design(), period });
        glass.env = 1;
        const hits = [];
        glass.soundHits = (_,outer,b,vel,time,motion) => {
          if (b <= period+1e-6) hits.push({b,vel,recovery:motion.recovery});
          return null;
        };
        for (let frame = 0; frame < period*100; frame++) {
          beatPos = frame/100;
          glass.t = beatPos*glass.rate;
          glass.listen();
        }
        check(hits.length === turns.length, 'Lost a glass strike');
        hits.forEach(({b,vel,recovery},i) => check(vel > 0 && recovery > 0 && recovery <= 1 &&
          Math.abs(b*glass.rate-turns[i]) < glass.lstep, 'Moved or silenced a glass strike'));
        check(hits[0].recovery === 1 && hits.some(h => h.recovery < .9), 'No glass rebound');
      }
      delete glass.soundHits;
      played.length = 0;
      for (const [q,t] of [[[1,0],1],[[1,0],1.05],[[0,1],1.1],[[1,0],10]])
        glass.soundHits(penHits(q,1),true,0,1,t,{arc:.5});
      check(played.length === 4 && played[1].vel > 0 && played[1].vel < played[0].vel &&
        played[2].vel === played[0].vel && played[3].vel > .99, 'Glass resonance leaked across pitches');
      for (const voice of VOICE_ORDER) {
        glass.voice = voice;
        glass.measure();
        check(glass.rebound(0) === 1, 'First strike was damped');
        const quick = glass.rebound(.01), rested = glass.rebound(5);
        check(quick > 0 && quick < rested && rested > .99, voice + ' did not recover');
      }
      beatPos = 0;
      loadGarden(GARDENS.find(g => g.name === 'After Hours'));
      const kit = ENG.find(e => !e.dying && e.pegs);
      check(kit && kit.lean === 14, 'Missing swung kit');
      for (let row = 0; row < KIT.length; row++) for (let n = 0; n < 16; n++) {
        const angle = kit.rot + pegAngle(n,kit.lean), r = pegRadius(kit,row);
        const pin = pegAt(kit,kit.x+r*Math.cos(angle),kit.y+r*Math.sin(angle));
        check(pin.index === row*16+n, 'Peg changed position');
      }
      const score = encodeGarden();
      check(decodeGarden(score) && encodeGarden() === score, 'Drum pattern did not round-trip');
      const wheel = ENG.find(m => m.pegs && !m.dying);
      played.length = 0;
      AC = {currentTime: 0}; clockSrc = 1; T0 = 1;
      for (let i = 0; i < 800; i++) {
        beatPos = i/100;
        wheel.t = beatPos * wheel.rate;
        wheel.listen();
      }
      const expected = [];
      for (let i = 0; i <= 32; i++) KIT.forEach((key,row) => {
        if (+wheel.pegs[row*16+i%16]) expected.push({key,beat:(i+(i%2 ? .14 : 0))/4});
      });
      check(played.length === expected.length, 'Wheel missed or doubled a hit');
      expected.forEach(({key,beat},i) => check(played[i].key === key &&
        Math.abs(played[i].time - T0 - beat*spb()) < 1e-6, 'Wheel played off its spoke'));
      AC = null; clockSrc = 0; beatPos = 0; rebase();
    });
    console.log('Rebound, glass turns, bow release, bass stops, collections, motion, bass register, mirror angles, drum zones, petal turns, peg placement and swing, unisons, 5:7, 17:18, chord sampling, gear modes, string tuning, Lorenz timing, braid and share links passed.');
  } finally { await browser.close(); }
}
checkMapping().catch(error => { console.error(error); process.exitCode = 1; });
