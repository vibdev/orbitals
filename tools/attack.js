const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewport({width:390,height:844});
  await page.goto('file://'+require('path').resolve(__dirname,'../index.html')+'?garden=The%20Third%20Attack');
  await page.click('#intro');
  assert.deepEqual(errors,[]);
  assert.ok(await page.evaluate(()=>playing.hash===encodeGarden()&&fieldMode===43));
  for(const n of [8,12]){
    const rows=await page.evaluate(n=>ninthPrimes.flatMap(p=>[1,-1].flatMap(d=>Array.from({length:n},(_,i)=>attackCam(p,n,i,d)))),n);
    assert.equal(rows.length,16*n);
    assert.equal(new Set(rows.map(f=>f.g)).size,8);
    const pairs=new Set();
    for(const f of rows){
      const b=f.hz.map(h=>Number(h===294));
      assert.equal(b.reduce((a,v)=>a+v),n/2);
      pairs.add(b.map((_,k)=>b.reduce((s,v,i)=>s+v*b[(i+k)%n],0)).join());
      if(n===8)assert.deepEqual(b.filter((v,i)=>v===b[(i+1)%n]&&v===b[(i+2)%n]),[+f.positive]);
      else for(let j=0;j<4;j++)assert.equal(b[j]^b[j+4]^b[j+8],+!f.positive);
    }
    assert.equal(pairs.size,1);
  }
  const click=async i=>page.click('#invChoices button:nth-of-type('+i+')');
  for(const n of [8,12]){
    assert.equal(await page.evaluate(()=>inverse.n),n);
    await click(await page.evaluate(()=>inverse.positive?1:2));
    assert.match(await page.$eval('#invTitle',e=>e.textContent),/^Correct/);
    await page.select('#invChoices select','3');
    assert.equal(await page.evaluate(()=>inverse.p),97);
    assert.ok(await page.$$eval('#invChoices > *',els=>els.every(e=>e.getBoundingClientRect().right<=innerWidth)));
    if(process.env.CAPTURE)await page.screenshot({path:'/tmp/attack'+n+'.png'});
    await click(1);
    await click(2);
    assert.ok(await page.evaluate(()=>!inverse.open));
  }
  assert.deepEqual(errors,[]);
  console.log('The Third Attack passed · 320 paths');
 }finally{await browser.close()}
})();
