const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const url=pathToFileURL(require('path').resolve(__dirname,'../index.html')).href;
    for(const [width,height] of [[390,844],[1440,900]]){
      await page.setViewport({width,height});
      await page.goto(url+'?garden=The%20Eighth%20Question');
      await page.click('#intro');
      const hash=await page.evaluate(()=>encodeGarden());
      const [a,b]=await page.evaluate(()=>inverse.turns);
      assert.deepEqual(a.pairs,b.pairs);
      assert.equal(new Set(a.pairs.flat()).size>1,true);
      assert.deepEqual([a,b].map(w=>[w.counts.reduce((x,y)=>x+y),w.threshold,w.peak,w.bit]),
        [[3078,424,420,0],[3078,424,448,1]]);
      await page.evaluate(()=>{
        for(let k=0;k<=50;k++){
          const {hz,levels}=eighthScore(k/20,false,false);
          if(levels[7]||levels[15]||hz.slice(0,7).some((x,i)=>x!==hz[i+8]))throw Error('prefix mismatch');
        }
      });
      await page.$eval('#invChoices input',el=>{el.value=2.5;el.dispatchEvent(new Event('input'));el.dispatchEvent(new Event('change'))});
      await page.click('#invChoices button');
      const hz=await page.evaluate(()=>inverse.hz);
      assert.deepEqual(hz.slice(0,7),hz.slice(8,15));
      assert.ok(Math.abs(1200*Math.log2(hz[15]/hz[7])-200)<1e-7);
      assert.equal(await page.evaluate(()=>inverse.gain),2.5);
      if(process.env.CAPTURE){
        await page.evaluate(()=>{setPaused(true);beatPos=8;drawInverse()});
        await page.screenshot({path:'/tmp/eighth-'+width+'.png'});
      }
      await page.click('#invChoices button:last-child');
      assert.deepEqual(await page.evaluate(()=>inverse.levels),[1,0,1,0]);
      await page.click('#invChoices button:last-child');
      await page.click('#invChoices button');
      assert.equal(await page.evaluate(()=>inverse.open),false);
      await page.select('#invChoices select','1');
      assert.equal(await page.evaluate(()=>playing.name),'211');
      const secondHash=await page.evaluate(()=>encodeGarden());
      const [before,after]=await page.evaluate(()=>inverse.turns);
      assert.deepEqual(before.counts.map((v,i)=>after.counts[i]-v),[0,-1,1,0,0,0,0,0]);
      for(const w of [before,after]){
        assert.equal(w.threshold,12);
        assert.deepEqual(w.bars.map(b=>b.cents.map(c=>Number(c>=100)).join('')),['0000000','0101010']);
      }
      await page.click('#invChoices button');
      const score=await page.evaluate(()=>inverse.hz);
      assert.deepEqual(score.slice(0,14),score.slice(16,30));
      assert.deepEqual([score[14],score[30]],[196,196*2**(1/6)]);
      if(process.env.CAPTURE){
        await page.evaluate(()=>{setPaused(true);beatPos=15.5;drawInverse()});
        await page.screenshot({path:'/tmp/prime211-'+width+'.png'});
      }
      await page.click('#invChoices button:nth-of-type(2)');
      const raw=await page.evaluate(()=>inverse.hz);
      assert.notDeepEqual(raw.slice(0,14),raw.slice(16,30));
      await page.click('#invChoices button:last-child');
      assert.deepEqual(await page.evaluate(()=>inverse.levels),[1,0,1,0]);
      await page.select('#invChoices select','0');
      assert.equal(await page.evaluate(()=>playing.name),'The Eighth Question');
      await page.goto(url+secondHash);
      await page.reload();
      assert.equal(await page.evaluate(()=>playing.name),'211');
      await page.goto(url+hash);
      await page.reload();
      assert.equal(await page.evaluate(()=>playing.name),'The Eighth Question');
    }
    assert.deepEqual(errors,[]);
    console.log('The Eighth Question passed');
  }finally{await browser.close()}
})();
