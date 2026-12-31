const assert=require('node:assert/strict'),puppeteer=require('puppeteer-core');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewport({width:390,height:844});
  await page.goto('file://'+require('path').resolve(__dirname,'../index.html')+'?garden=The%20Forbidden%20Chord');
  await page.click('#intro');
  assert.ok(await page.evaluate(()=>fieldMode===45&&playing.hash===encodeGarden()));
  const click=n=>page.click('#invChoices button:nth-of-type('+n+')');
  assert.deepEqual(await page.evaluate(()=>inverse.prices),[3,2,2,3,2,3,2,3,2,3]);
  await click(2);
  assert.deepEqual(await page.evaluate(()=>inverse.prices),[2,3,2,3,2,3,2,3,2,3]);
  await page.evaluate(()=>{
    for(const code of [false,true]){
      for(let m=0;m<64;m++){
        const s=[...'ABCDEF'].filter((_,i)=>m>>i&1).join('');
        const price=chordPrice(code,s);
        if(s.length!==3&&price!==Math.min(s.length,6-s.length))throw Error('marginal');
        if(price!==chordPrice(code,[...'ABCDEF'].filter(a=>!s.includes(a)).join('')))throw Error('complement');
      }
      for(let j=0;j<10;j++)for(let dir of [-1,1]){
        const {hz}=chordScore(code,j,dir);
        if(hz.filter(h=>h===220).length!==5||hz.filter((h,i)=>hz[(i+1)%10]===h).length!==(code?0:2))throw Error('cue');
      }
    }
  });
  if(process.env.CAPTURE)await page.screenshot({path:'/tmp/chord.png'});
  for(const right of [true,false]){
    await click(3);
    assert.ok(await page.evaluate(()=>inverse.blind));
    await click(await page.evaluate(()=>inverse.code)===right?1:2);
    assert.equal(await page.$eval('#invTitle',e=>e.textContent.startsWith('Correct')),right);
  }
  assert.deepEqual(errors,[]);
  console.log('Forbidden Chord passed');
 }finally{await browser.close()}
})();
