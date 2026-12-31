const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  });
  try {
    const page = await browser.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const url = pathToFileURL(path.resolve(__dirname, '../index.html'));
    url.searchParams.set('garden', 'The Right Question');
    await page.goto(url.href);
    await page.click('#intro');
    await page.waitForFunction(() => fieldMode === 56 && beatPos > .6);
    const report = await page.evaluate(async () => {
      const rate = 48000, seconds = 4.5 * spb() + 2;
      async function render(shape, history) {
        const ctx = new OfflineAudioContext(1, Math.ceil(seconds * rate), rate);
        // Capture the signal entering the master. Restore the live transport
        // before yielding to the browser, so animation cannot schedule extra notes.
        const saved = [AC, master, inverseBus, inverse, clockSrc, T0, beatPos, nextFieldBeat];
        try {
          stemRound(shape, history, true);
          AC = ctx;
          master = ctx.destination;
          inverseBus = null;
          clockSrc = 1;
          T0 = nextFieldBeat = 0;
          // Walk the real scheduler up to, but excluding, the next downbeat.
          for (beatPos = 0; beatPos + .12 / spb() < 4.5; beatPos += .05) listenInverse();
          if (nextFieldBeat !== 4.5) throw Error('Incomplete loop');
        } finally {
          [AC, master, inverseBus, inverse, clockSrc, T0, beatPos, nextFieldBeat] = saved;
        }
        const samples = (await ctx.startRendering()).getChannelData(0);
        if (!samples.every(Number.isFinite) || !samples.some(x => Math.abs(x) > .01))
          throw Error('Invalid or silent render');
        if (samples.subarray(-rate / 4).some(x => x !== 0)) throw Error('Release cut short');
        return samples;
      }
      const refs = new Map(), byCount = new Map();
      let renders = 0, matched = 0;
      const stats = {sameShape: [0,0], sameReply: [0,0], sameCount: [0,0]};
      function peakDifference(a,b) {
        let max=0;
        for(let i=0;i<a.length;i++) max=Math.max(max,Math.abs(a[i]-b[i]));
        return max;
      }
      function compare(a,b,group) {
        const max=peakDifference(a,b);
        if(max) stats[group][0]++;
        stats[group][1]=Math.max(stats[group][1],max);
        if(max>1e-6) throw Error(group+' max '+max);
      }

      for (let k = 1; k <= 5; k++) {
        for (const shape of stemShapes) {
          const n = stemCount(shape, k), key = k + '/' + n;
          const data = await render(shape, [[k, n]]);
          renders++;
          if (refs.has(key)) {
            compare(data, refs.get(key), 'sameReply');
            matched++;
          } else refs.set(key, data);
          if (byCount.has(n)) compare(data, byCount.get(n), 'sameCount');
          else compare(data, await render(shape, [[k,n]]), 'sameShape');
          byCount.set(n, data);
        }
      }
      let smallestGap = Infinity;
      for (const [n, a] of byCount) for (const [m, b] of byCount)
        if (n < m) smallestGap = Math.min(smallestGap, peakDifference(a,b));
      if (smallestGap < .01) throw Error('Insufficient separation between counts');
      return {stats, smallestGap, rate, renders, groups: refs.size, matched, counts: [...byCount.keys()].sort((a,b) => a-b)};
    });
    assert.equal(report.renders, 80);
    assert.equal(report.groups, 20);
    assert.equal(report.counts.length, 10);
    assert.deepEqual(errors, []);
    console.log(report);
  } finally {
    await browser.close();
  }
})();
