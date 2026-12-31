const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.setViewport({width:390,height:844});
    await page.goto(pathToFileURL(require('path').resolve(__dirname,'../index.html')).href+'?garden=The%20Two%20Impostors');
    await page.click('#intro');
    const read=()=>page.evaluate(()=>inverse.hz.map(v=>Number(v>230)).join('').match(/.{7}/g));
    assert.equal(await page.evaluate(()=>playing.hash===encodeGarden()),true);
    assert.deepEqual(await read(),['0000000','0010001','0000000','1010000']);
    if(process.env.CAPTURE){
      await page.evaluate(()=>{setPaused(true);beatPos=5.05;drawInverse()});
      await page.screenshot({path:'/tmp/imp.png'});
    }
    await page.click('#invChoices button:nth-of-type(2)');
    assert.deepEqual(await read(),['0000000','0010110','0000000','0010110']);
    await page.select('#invChoices select','1');
    await page.click('#invChoices button:nth-of-type(2)');
    await page.click('#invChoices button');
    assert.deepEqual(await read(),['0000000','1010000']);
    for(let n=0;n<6;n++){
      await page.click('#invChoices button:last-child');
      const gap=await page.evaluate(()=>{
        const a=inverse.hz.slice(7,14).flatMap((v,i)=>v>inverse.hz[0]?[i]:[]);
        if(a.length!==2)throw Error('accent count');
        return Math.min(a[1]-a[0],7-a[1]+a[0]);
      });
      assert.ok([2,3].includes(gap));
      await page.click('#invChoices button:nth-of-type('+(gap-1)+')');
      assert.match(await page.$eval('#invTitle',e=>e.textContent),/^Correct/);
    }
    assert.deepEqual(errors,[]);
    console.log('Two Impostors passed');
  }finally{await browser.close()}
})();
