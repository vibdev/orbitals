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
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=The%20False%20Witness');
    await page.click('#intro');
    const click=name=>page.evaluate(name=>[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===name).click(),name);
    await click('Seven beats');
    await click('Trace lines');
    await click('One line');
    for(let i=0;i<7;i++)await click('Next line');
    assert.equal(await page.evaluate(()=>inverse.candidate),0);
    await page.waitForFunction(()=>beatPos>.6);
    const wrong=await page.evaluate(()=>{
      const lines=faultLines();
      if(lines.length!==7)throw Error('line count');
      for(const line of lines)for(let i=0;i<7;i++)for(let j=i;j<7;j++){
        const bits=Array.from({length:7},(_,k)=>line.includes(k)!==(i===k||j===k));
        const fit=faultDecode(bits);
        if(i===j?fit?.wrong!==i||String(fit.line)!==String(line):fit!==null)throw Error('decode');
      }
      return faultDecode(inverse.bits).wrong;
    });
    await click(String(wrong+1));
    assert.match(await page.$eval('#invTitle',e=>e.textContent),/^Correct/);
    assert.equal(await page.evaluate(()=>inverse.hz.filter(v=>v>inverse.root).length),3);
    await click('Hear fault');
    assert(await page.evaluate(()=>inverse.hz.every((v,i)=>(v>inverse.root)===inverse.bits[i])));
    await page.click('#invAgain');
    await page.click('#invReveal');
    await click('Five pitches');
    assert.equal(await page.evaluate(()=>inverse.hz.length),5);
    assert.deepEqual(errors,[]);
    console.log('49 single flips repaired, 147 double flips rejected, playback controls passed');
  }finally{await browser.close()}
})();
