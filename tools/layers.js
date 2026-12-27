// Verify independent audio taps, the Vesper crossing times and layer links.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage(), errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
    await page.goto(url+'?garden=Vesper&view=loop&span=16&hear=triples');
    await page.click('#intro');
    const order=await page.evaluate(()=>{
      if(trace.layer!=='triples'||monitor.triples.gain.value!==1) throw Error('Missing solo');
      const moving=ENG.filter(e=>e.weave?.orbit && !e.dying);
      restart(); trackWindings(moving);
      const openings=[];
      for(const e of moving) for(const trio of e.triangles) if(e===trio.a) {
        const copy={...trio};
        for(let i=1;i<=1024;i++) {
          const area=triangleAt(copy,i/64,true);
          if(area) { openings.push([i/64,area]); break; }
        }
      }
      return openings;
    });
    assert.deepEqual(order,[[6.25,1],[12.5,-1]]);
    for(const layer of ['pairs','pens','triples','full']) {
      await page.select('#hear',layer);
      await page.waitForFunction(key=>Object.entries(monitor).every(([k,node])=>Math.abs(node.gain.value-Number(k===key))<.001),{},layer);
      assert.equal(new URL(page.url()).searchParams.get('hear'),layer==='full'?null:layer);
    }
    await page.select('#hear','pairs');
    await page.click('#backGarden');
    assert.equal(await page.evaluate(()=>trace.layer),'full');
    await page.goto(url+'?garden=Firewheel&view=history&hear=triples');
    assert.equal(await page.evaluate(()=>trace.layer),'full');
    assert.deepEqual(errors,[]);
    console.log('Vesper, layer isolation, sharing and full mix restoration passed');
  } finally {await browser.close();}
})();
