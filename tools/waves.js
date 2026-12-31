// Check the actual resonators and an isolated, unstruck third output.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const url=process.env.ORBITALS_URL || pathToFileURL(path.resolve(__dirname,'../index.html')).href;
    await page.goto(url+'?garden=Third%20Voice&view=history&hear=waves');
    await page.click('#intro');
    await page.waitForFunction(()=>springGraph || springFailed,{timeout:5000});
    console.log(await page.evaluate(async()=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      check(!springFailed && springGraph.pans.length===6,'Worklet');
      check(trace.layer==='waves' && monitor.waves.gain.value===1 && !S.route,'Solo');
      check(encodeGarden()===GARDENS.find(g=>g.name==='Third Voice').hash,'Share');
      const analyser=AC.createAnalyser();
      taps.waves.bell.connect(analyser);
      const cells=waveTriangles(ENG),frequencies=ENG.map(e=>meshHz(e,1));
      check(cells.length===1 && ENG[2].weave.seed===0,'Triangle or seed');
      function run(third,second=true,triangles=cells) {
        const w=new WaveBank(3,48000);
        w.tune({frequencies:[frequencies[0],frequencies[1],third],cells:triangles});
        const out=frequencies.map(()=>new Float32Array(24000));
        w.strike(0,.095); if(second) w.strike(1,.095);
        for(let t=0;t<out[0].length;t++) w.sample(out,t);
        return Math.sqrt(out[2].reduce((s,x)=>s+x*x,0)/out[2].length);
      }
      const tuned=run(frequencies[2]),detuned=run(frequencies[2]*24/25);
      check(tuned>.001 && tuned>detuned*3,'Tuning '+tuned+' '+detuned);
      check(run(frequencies[2],false)===0 && run(frequencies[2],true,[])===0,'Spurious response');
      const broken=ENG.map(e=>({x:e.x,y:e.y,size:e.size}));
      broken[2].x+=W; check(!waveTriangles(broken).length,'Missing edge');
      const samples=new Float32Array(analyser.fftSize);
      let peak=0;
      for(let i=0;i<30 && peak<.0001;i++){
        await new Promise(r=>setTimeout(r,50));analyser.getFloatTimeDomainData(samples);
        peak=Math.max(peak,...samples);
      }
      check(peak>.0001 && ENG[2].attacks.length===0,'Silent audio tap or stray strike');
      $('#carry').click(); check(!S.waves && $('#waves').hidden,'Switch off');
      return {frequencies,tuned,detuned,peak};
    }));
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})();
