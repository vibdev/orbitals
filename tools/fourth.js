const assert=require('node:assert/strict'),puppeteer=require('puppeteer-core');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewport({width:390,height:844});
  await page.goto('file://'+require('path').resolve(__dirname,'../index.html')+'?garden=The%20Fourth%20Note');
  await page.click('#intro');
  assert.ok(await page.evaluate(()=>fieldMode===44&&playing.hash===encodeGarden()));
  for(const [index,drive,min,up,down] of [
    [0,'Cam',292.193514],
    [1,'Gears',242.285701,245.201211,278.936574],
    [2,'Balanced',220.033177,256.311731,256.311731]
  ]){
    if(index)await page.select('#invChoices select',String(index));
    assert.equal(await page.evaluate(()=>inverse.drive),drive);
    const rows=await page.evaluate(()=>Array.from({length:101},(_,i)=>{
      const slider=document.querySelector('#invChoices input');
      slider.value=(i-50)/20;slider.dispatchEvent(new Event('input'));
      return inverse.hz.map(h=>1200*Math.log2(h/220));
    }));
    let least=Infinity;
    for(const row of rows){
      for(let j=0;j<3;j++)assert.ok(Math.abs(row[j]-row[j+5])<1e-5);
      least=Math.min(least,row[3]-row[2],row[7]-row[8]);
    }
    assert.ok(Math.abs(least-min)<1e-5);
    await page.$eval('#invChoices input',e=>e.dispatchEvent(new Event('change')));
    assert.ok(await page.evaluate(()=>!S.paused&&inverse.turn===2.5));
    await page.click('#invChoices button');
    assert.ok(await page.evaluate(()=>inverse.turn===0));
    const v=rows[50];
    if(drive==='Cam'){
      const thirds=rows.flatMap((r,i)=>r[3]-r[2]>=300&&r[7]-r[8]>=300?[(i-50)/20]:[]);
      assert.deepEqual(thirds,Array.from({length:48},(_,i)=>(i-21)/20));
      assert.ok(Math.abs(rows[100][7]-rows[100][8]-292.240205)<1e-5);
      const angles=await page.evaluate(()=>inverse.rows[0].angles.map(a=>a*360/TAU));
      assert.ok(Math.abs(angles[3]-127.916403592)<1e-7);
      assert.ok(Math.abs(angles[5]-289.75)<1e-7);
    }else{
      assert.ok(Math.abs(v[3]-v[2]-up)<1e-5);
      assert.ok(Math.abs(v[7]-v[8]-down)<1e-5);
    }
  }
  await page.select('#invChoices select','0');
  if(process.env.CAPTURE)await page.screenshot({path:'/tmp/fourth.png'});
  assert.deepEqual(errors,[]);
  console.log('Fourth Note passed · 303 settings');
 }finally{await browser.close()}
})();
