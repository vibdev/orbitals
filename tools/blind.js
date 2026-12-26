#!/usr/bin/env node
// Usage: node tools/blind.js path/to/index.html [seconds]
// The study implements ?simple=1. The answer lives in reveal.json.
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');
const { randomInt } = require('node:crypto');
const path = require('node:path');
const fs = require('node:fs');
const puppeteer = require('puppeteer-core');

if (!process.argv[2]) {
  console.error('Usage: node tools/blind.js path/to/index.html [seconds]');
  process.exit(1);
}
const file = path.resolve(process.argv[2]);
const seconds = Number(process.argv[3] || 24);
const out = path.join(__dirname, 'out', 'pairs', path.basename(path.dirname(file)));
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ff = (...args) => execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...args]);
const dest = name => path.join(out, name);
async function take(label, simple) {
  const browser = await puppeteer.launch({ executablePath: chrome, args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.setViewport({ width: 1280, height: 720 });
    const url = pathToFileURL(file);
    url.search = '?seed=7&dev' + (simple ? '&simple=1' : '');
    await page.goto(url.href);
    await page.click('#intro');
    const result = await page.evaluate(async duration => {
      const dest = AC.createMediaStreamDestination();
      master.connect(dest);
      const rec = new MediaRecorder(dest.stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 192000 });
      const chunks = [];
      rec.ondataavailable = e => chunks.push(e.data);
      const done = new Promise(resolve => rec.onstop = resolve);
      rec.start(500);
      await new Promise(resolve => setTimeout(resolve, duration * 1000));
      rec.stop();
      await done;
      const data = new Uint8Array(await new Blob(chunks).arrayBuffer());
      let binary = '';
      for (let i = 0; i < data.length; i += 8192) binary += String.fromCharCode(...data.subarray(i, i + 8192));
      return { mix: btoa(binary), notes: NOTELOG };
    }, seconds);
    if (errors.length) throw Error([...new Set(errors)].join(', '));
    await page.screenshot({ path: dest(label + '.png') });
    fs.writeFileSync(dest(label + '.json'), JSON.stringify(result.notes));
    const raw = dest(label + '.webm');
    fs.writeFileSync(raw, Buffer.from(result.mix, 'base64'));
  } finally { await browser.close(); }
}

function meter(file) {
  const { stderr, status } = require('node:child_process').spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], { encoding: 'utf8' });
  if (status !== 0) throw Error(stderr);
  const m = JSON.parse(stderr.slice(stderr.lastIndexOf('{'), stderr.lastIndexOf('}') + 1));
  if (!Number.isFinite(+m.input_i)) throw Error('Silent recording');
  return { lufs: +m.input_i, peak: +m.input_tp };
}

async function run() {
  if (!fs.existsSync(file) || !(seconds > 0 && seconds <= 120)) throw Error('Check file and duration');
  fs.mkdirSync(out, { recursive: true });
  fs.rmSync(dest('reveal.json'), { force: true });
  const study = randomInt(2) ? 'A' : 'B';
  const labels = ['A', 'B'];
  await Promise.all(labels.map(label => take(label, label !== study)));
  const stats = labels.map(label => meter(dest(label + '.webm')));
  // Use constant gain. Preserve dynamics and leave headroom for the louder peaks.
  const target = Math.min(-19, ...stats.map(m => m.lufs - m.peak - 2));
  for (const [i, label] of labels.entries()) {
    const wav = dest(label + '.wav');
    ff('-i', dest(label + '.webm'), '-af', 'volume=' + (target - stats[i].lufs) + 'dB', wav);
    stats[i].matched = meter(wav);
  }
  fs.writeFileSync(dest('reveal.json'), JSON.stringify({ study, stats }, null, 2));
  console.log(out, stats.map(m => m.matched.lufs));
}
run().catch(e => { console.error(e); process.exitCode = 1; });
