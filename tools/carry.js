// A single impulse, then retune the coupling without striking again.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage(), errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const url=process.env.ORBITALS_URL || pathToFileURL(path.resolve(__dirname,'../index.html')).href;
    await page.goto(url+'?garden=Afterimage&view=history&hear=modes');
    await page.click('#intro');
    await page.waitForFunction(()=>springGraph || springFailed,{timeout:5000});
    console.log(await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      check(!springFailed && springGraph.pans.length===6,'Audio worklet');
      check(trace.layer==='modes' && S.carry && S.eigen,'Layer settings');
      check(encodeGarden()===GARDENS.find(g=>g.name==='Afterimage').hash,'Share');
      const rate=48000, bank=new SpringBank(2,rate);
      bank.hits.push({index:0,impulse:1,frame:128});
      function run(w,start) {
        bank.tune({hz:150,matrix:[1+w,-w,-w,1+w]});
        const out=[new Float32Array(rate/2),new Float32Array(rate/2)];
        bank.render(out,start);
        if(!start) check(out.every(row=>row.slice(0,128).every(y=>y===0)),'Early impulse');
        // Difference cancels the common mode. Interpolate positive zero crossings.
        const times=[];
        let prev=0;
        for(let i=rate/10;i<out[0].length;i++) {
          const y=out[0][i]-out[1][i];
          if(prev<0 && y>=0) times.push(i-y/(y-prev));
          prev=y;
        }
        const hz=rate*(times.length-1)/(times.at(-1)-times[0]);
        check(Math.abs(hz-150*Math.sqrt(1+2*w))<.1,'Frequency '+hz);
        return hz;
      }
      const before=run(1.5,0),after=run(4,rate/2);
      check(bank.hits.length===0,'Unexpected retrigger');
      const pair=new SpringBank(2,rate);
      pair.tune({hz:150,matrix:[1,0,0,1]});
      pair.hits.push({index:0,frame:0,impulse:1});
      const channels=[new Float32Array(4096),new Float32Array(4096)];
      pair.render(channels,0);
      check(channels[1].every(y=>y===0),'Disconnected energy leak');
      pair.tune({hz:150,matrix:[2,-1,-1,2]});
      pair.render(channels,4096);
      check(channels[1].some(y=>Math.abs(y)>.1),'No transfer after contact');
      restart(); check(!springGraph && !pendingSprings.length,'Reset');
      $('#eigen').click(); check(!S.carry && $('#carry').hidden,'Switch off');
      return {before,after};
    }));
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})();
