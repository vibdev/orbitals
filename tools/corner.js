const assert=require('node:assert/strict'),puppeteer=require('puppeteer-core');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.setViewport({width:390,height:844});
    await page.goto('file://'+require('path').resolve(__dirname,'../index.html')+'?garden=The%20Eighth%20Corner');
    await page.click('#intro');
    assert.ok(await page.evaluate(()=>fieldMode===48&&playing.hash===encodeGarden()));
    await page.evaluate(()=>{
      // A basis for the twelve additive local phase parameters, plus zero.
      for(let u=-1;u<12;u++)for(let value=0;value<8;value++){
        const tuning=Array.from({length:3},(_,i)=>Array.from({length:4},(_,j)=>4*i+j===u?value:0));
        for(let start=0;start<8;start++)for(const dir of [1,-1])for(const flip of [false,true]){
          const rows=cornerCycle(flip,tuning,start,dir);
          if(rows[7].phase!==4*flip||new Set(rows.map(r=>r.bits.join(''))).size!==8)throw Error('ratio');
          for(let i=0;i<8;i++){
            if(rows[i].bits.filter((b,k)=>b!==rows[(i+1)%8].bits[k]).length!==1)throw Error('edge');
          }
          for(let i=0;i<3;i++){
            // Four nonzero rows and disjoint column supports imply rank four.
            if(new Set(rows.map(r=>r.pairs[i])).size!==4||
               new Set(rows.map(r=>r.pairs.filter((_,j)=>j!==i).join(''))).size!==8)throw Error('cut');
          }
        }
      }
    });
    const click=n=>page.click('#invChoices button:nth-of-type('+n+')');
    await click(2);
    await click(3);
    assert.equal(await page.evaluate(()=>inverse.rows[7].phase),4);
    await new Promise(resolve=>setTimeout(resolve,1100));
    if(process.env.CAPTURE)await page.screenshot({path:'/tmp/corner.png'});
    for(const correct of [true,false]){
      await click(4);
      const flip=await page.evaluate(()=>inverse.flip);
      assert.ok(await page.evaluate(()=>inverse.blind));
      await click(flip===correct?2:1);
      assert.equal(await page.$eval('#invTitle',e=>e.textContent.startsWith('Correct')),correct);
    }
    assert.deepEqual(errors,[]);
    console.log('Eighth Corner passed');
  }finally{await browser.close()}
})();
