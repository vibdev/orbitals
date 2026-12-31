// Exercise an actual felt-key strike with a nearby, non-touching receiver.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage(), errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const hash='#g=84.0.0.0.0.86.1000000.2~4.0.1.1.3.86.0.10.15.330.500.0.0.24i12i6i.0.0.30000.4~3.0.1.1.3.86.0.10.15.670.500.0.1.36i12i6i.0.0.30000.4';
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+hash);
    await page.click('#intro');
    console.log(await page.evaluate(hash=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      check(encodeGarden()===hash && S.sympathy && !S.resonate,'Sympathy share');
      const [a,b]=ENG;
      check(Math.hypot(a.x-b.x,a.y-b.y)>a.size+b.size,'Touching');
      const root=mtof(M.key);
      check(meshHz(b,1)===2*root,'Tooth ratio');
      const original=ringMode, channel=chan, pairBus=new WeakSet();
      chan=(voice,pan,layer)=>{
        const out=channel(voice,pan,layer);
        if(layer==='pairs') pairBus.add(out);
        return out;
      };
      const replies=[];
      ringMode=(out,t,hz,level,...rest)=>{
        if(pairBus.has(out)) replies.push({hz,level});
        original(out,t,hz,level,...rest);
      };
      function strike() {
        replies.length=0;
        a.soundHits([{key:M.key,x:0,y:0}],true,beatPos,1,AC.currentTime+.02,{});
        check(!strikeSpectrum,'Spectrum leaked');
        return replies[0]?.level || 0;
      }
      const tuned=strike();
      check(tuned>0 && replies.length===1 && replies[0].hz===2*root,'Missing or recursive reply');
      const x=b.x; b.x+=W;
      check(strike()<tuned,'Distance did not attenuate'); b.x=x;
      b.G.radii[1]++;
      const detuned=strike();
      check(detuned<tuned*.2,'One-tooth detuning');
      b.G.radii[1]--;
      $('#strings').click(); check(encodeGarden().includes('1000000.3~'),'Combined share');
      $('#sympathy').click(); check(!strike() && S.resonate,'Switch isolation');
      check(encodeGarden().includes('1000000.1~'),'Legacy share');
      ringMode=original; chan=channel;
      return {tuned,detuned};
    },hash));
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?view=history&hear=pairs'+hash);
    await page.click('#intro');
    assert.equal(await page.evaluate(()=>trace.layer==='pairs' && monitor.pairs.gain.value===1),true);
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})();
