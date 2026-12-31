const assert=require('node:assert/strict'), puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage(), errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    await page.setViewport({width:390,height:844});
    await page.goto(pathToFileURL(require('path').resolve(__dirname,'../index.html')).href+'?garden=The%20Ninth%20Pulse');
    await page.click('#intro');
    assert.ok(await page.evaluate(()=>playing.hash===encodeGarden()));
    const states=await page.evaluate(()=>[7,8,9].map(n=>ninthPrimes.map(p=>ninthPattern(p,n))));
    for(const [i,bank] of states.entries()){
      assert.deepEqual(bank.map(f=>f.g),[1,6,2,7,0,4,5,3]);
      assert.equal(new Set(bank.map(f=>f.key)).size,[5,6,8][i]);
      for(const f of bank){
        assert.equal(f.key.split('1').length-1,f.g?4:0);
        assert.equal(f.path.length,7+i);
        assert.deepEqual(f.path.slice().sort(),[...Array(i).fill(0),1,2,3,4,5,6,7]);
      }
    }
    for(const [i,prime] of [[1,107],[2,89],[3,107]]){
      await page.select('#invChoices select','0');
      await page.click('#invChoices button:nth-of-type('+i+')');
      const hz=await page.evaluate(()=>inverse.hz);
      await page.click('#invChoices button:last-child');
      assert.equal(await page.evaluate(()=>inverse.p),prime);
      assert.equal(await page.evaluate(h=>inverse.hz.join()===h.join(),hz),i!==3);
    }
    if(process.env.CAPTURE)await page.screenshot({path:'/tmp/ninth.png'});
    await page.click('#browse');
    await page.click('#continueSeed');
    assert.equal(await page.evaluate(()=>playing.name),'The Two Impostors');
    assert.deepEqual(errors,[]);
    console.log('Ninth Pulse passed');
  }finally{await browser.close()}
})();
