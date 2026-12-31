const assert=require('node:assert/strict'),puppeteer=require('puppeteer-core');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.setViewport({width:390,height:844});
    await page.goto('file://'+require('node:path').resolve(__dirname,'../index.html')+'?garden=Four%20in%20the%20Fold');
    await page.click('#intro');
    assert.ok(await page.evaluate(()=>fieldMode===46&&playing.hash===encodeGarden()));
    await page.evaluate(()=>{
      const word=n=>[n&3,(n>>2)&3,n>>4],xor=(a,b)=>a^b;
      for(let i=0;i<64;i++)for(let j=0;j<64;j++){
        const x=word(i),y=word(j),[a,b,c]=x.map((v,k)=>(v-y[k])&3);
        const target=((b>>1)*(((a+c)&3)>>1))^((a&1)*(c&1)*(c>>1));
        if(foldSigns(x,y).reduce(xor)!==target)throw Error('sign mismatch');
      }
      for(const bit of [0,1]){
        const rows=foldScore(bit);
        if(new Set(rows.map(String)).size!==8||rows.some(row=>row.reduce(xor)!==bit))throw Error('missing voicing');
      }
      if(foldTimes.some((t,i)=>t>=2||(i&&t<=foldTimes[i-1])))throw Error('tap order');
    });
    const click=n=>page.click('#invChoices button:nth-of-type('+n+')');
    await click(2);
    assert.ok(await page.evaluate(()=>inverse.odd));
    for(const correct of [true,false]){
      await page.click('#invChoices button:last-child');
      assert.ok(await page.evaluate(()=>inverse.quiz));
      await click(1+(await page.evaluate(()=>inverse.rows[0][3])^+!correct));
      assert.equal(await page.$eval('#invTitle',e=>e.textContent.startsWith('Correct')),correct);
    }
    await click(3);
    assert.equal(await page.evaluate(()=>inverse.rows.length),8);
    await click(1);
    await new Promise(resolve=>setTimeout(resolve,1100));
    if(process.env.CAPTURE)await page.screenshot({path:'/tmp/fold.png'});
    assert.deepEqual(errors,[]);
    console.log('Four in the Fold passed');
  }finally{await browser.close()}
})();
