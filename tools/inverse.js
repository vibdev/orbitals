const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try {
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  for(const name of ['Three Witnesses','Felt Ring']){
   await page.setViewport({width:390,height:844});
   await page.goto((process.env.ORBITALS_URL||'file://'+require('path').resolve(__dirname,'../index.html'))+'?garden='+encodeURIComponent(name));
   await page.click('#intro');
   assert.equal(await page.evaluate(()=>encodeGarden()===playing.hash && !inverse.open),true);
   await page.evaluate(()=>{
    for(const rows of witnessSamples)rows.forEach((row,i)=>{
     const pitches=row.map(x=>330*2**(x/1200));
     if(witnessDecode(pitches.reverse())!=='XYZ'[i])throw Error('pitch');
    });
    if(witnessDecode([300,300,300])!=='Cube'||feltDecode([1,1,2])!=='?')throw Error('controls');
    for(const n of [12,18])for(let angle=0;angle<3600;angle++){
     const start=angle*Math.PI/1800;
     const levels=[0,12,24].map(k=>feltLevel(feltPoint(n,start,k)));
     for(let mask=0;mask<8;mask++){
      const noisy=levels.map((v,i)=>v*((mask>>i)&1?1.2:.8));
      if(feltDecode(noisy)!==String(n))throw Error('felt '+[n,angle,mask,noisy]);
     }
    }
   });
   await page.click('#invChoices button');
   await page.waitForFunction(()=>inverse.open);
   if(process.env.CAPTURE)await page.screenshot({path:'/tmp/'+name+'.png'});
   await page.click('#invAgain');await page.click('#invReplay');await page.click('#invReveal');
   await page.setViewport({width:1440,height:900});
   await page.click('#browse');await page.click('[data-name="Long Axis"]');
   assert.equal(await page.evaluate(()=>$('#invPanel').hidden && fieldMode===28),true);
   console.log(name,'passed');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
