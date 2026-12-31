const assert=require('node:assert/strict');
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.setViewport({width:390,height:844});
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=The%20Missing%20Clock');
    await page.click('#intro');
    const click=name=>page.evaluate(name=>[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===name).click(),name);
    await page.waitForFunction(()=>fieldMode===54&&beatPos>.6,{timeout:4000});
    for(let k=0;k<6;k++){
      const gaps=()=>page.evaluate(()=>[0,1].map(i=>Math.abs(inverse.hz[i]-inverse.hz[i+2])));
      assert((await gaps()).every(g=>g<1e-8));
      await click('Lock clocks');
      assert((await gaps()).every(g=>g>0.5));
      await click('Release clocks');
      await click('Pair '+((k+4)%6+1)+' / 6 →');
    }
    await page.goto(page.url().split('?')[0]+'?garden=Counterweight');
    await page.click('#intro');
    await page.waitForFunction(()=>fieldMode===55&&inverse.tones.size>0,{timeout:4000});
    await page.evaluate(()=>{
      const slider=document.querySelector('#invChoices input');
      for(let k=0;k<=32;k++){
        slider.value=k;slider.oninput();
        if(inverse.k!==k||2*inverse.low+inverse.bell!==4||inverse.bell!==k/16)throw Error('block '+k);
      }
    });
    await click('Low');await click('Bell');await click('Balance');
    assert.deepEqual(errors,[]);
    console.log('All six phase pairs and 33 filter positions passed.');
  }finally{await browser.close()}
})();
