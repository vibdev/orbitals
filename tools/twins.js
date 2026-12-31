const assert=require('node:assert/strict'),puppeteer=require('puppeteer-core');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.setViewport({width:390,height:844});
    await page.goto('file://'+require('path').resolve(__dirname,'../index.html')+'?garden=The%20Invisible%20Twins');
    await page.click('#intro');
    assert.ok(await page.evaluate(()=>fieldMode===50&&playing.hash===encodeGarden()));
    const click=n=>page.click('#invChoices button:nth-of-type('+n+')');
    await page.evaluate(()=>{
      const omit=(a,i)=>a.filter((_,j)=>i!==j);
      for(const doubled of [false,true]){
        const rows=twinRows(doubled);
        for(const cut of [[0,1,2,3],[0,1,4,5],[0,1,6,7],[0,2,4,6]]){
          if(doubled&&cut[3]!==3)continue;
          for(const side of [false,true]){
            const m=rows.filter((_,i)=>cut.includes(i)===side);
            if(!m.some((_,i)=>m.some((_,j)=>twinDet(omit(m,i).map(r=>omit(r,j)))%2)))throw Error('missing odd minor');
          }
        }
      }
    });
    await click(2);
    await click(3);
    assert.deepEqual(await page.evaluate(()=>inverse.values),[10,30,32,30,34,28]);
    await click(1);
    assert.deepEqual(await page.evaluate(()=>inverse.values),[10,30,32,30,34,29]);
    await new Promise(resolve=>setTimeout(resolve,750));
    if(process.env.CAPTURE)await page.screenshot({path:'/tmp/twins.png'});
    await click(4);
    const answer=await page.evaluate(()=>inverse.group);
    await click(1+answer);
    assert.ok(await page.$eval('#invTitle',e=>e.textContent.startsWith('Correct')));
    await click(5);
    await page.waitForFunction(()=>inverse.targets);
    const points=await page.evaluate(()=>inverse.targets);
    await page.mouse.click(...points[0]);
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
    await page.mouse.click(...await page.evaluate(()=>inverse.targets[1]));
    assert.deepEqual(await page.evaluate(()=>inverse.notes),[0,1,6]);
    for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){
      await click(i+1);await click(j+1);
    }
    assert.deepEqual(await page.evaluate(()=>[...inverse.found].sort()),['016','025','034','124','135','236','456']);
    if(process.env.CAPTURE)await page.screenshot({path:'/tmp/seven.png'});
    await click(9);
    for(const group of [0,1]){
      await click(group+1);
      for(const v of [100,50,0]){
        const last=await page.$eval('#invChoices input',(el,v)=>{el.value=v;el.dispatchEvent(new Event('input'));return inverse.values[5]},v);
        assert.equal(last,30-(group+1)*v/100);
      }
    }
    if(process.env.CAPTURE)await page.screenshot({path:'/tmp/restore.png'});
    await click(3);assert.equal(await page.evaluate(()=>inverse.found.size),7);
    await click(8);
    const result=await page.evaluate(async ()=>{
      const sr=24000,tempo=spb();
      async function render(group,extended){
        const context=new OfflineAudioContext(1,Math.ceil(sr*(13*tempo+1)),sr);
        const old=[AC,inverseBus,beatPos,nextFieldBeat,T0,clockSrc,inverse];
        try{
          AC=context;inverseBus=context.createGain();inverseBus.connect(context.destination);
          invisibleRound(group,extended);
          T0=0;clockSrc=1;nextFieldBeat=0;
          for(beatPos=0;beatPos<12.5-.12/tempo;beatPos+=.025)listenInverse();
        }finally{
          [AC,inverseBus,beatPos,nextFieldBeat,T0,clockSrc,inverse]=old;
        }
        return (await context.startRendering()).getChannelData(0);
      }
      const a=await render(0,0),b=await render(1,0),c=await render(0,1),d=await render(1,1);
      const first=c.findIndex((v,i)=>Math.abs(v-d[i])>1e-5);
      const error=a.reduce((m,v,i)=>Math.max(m,Math.abs(v-b[i])),0);
      return {samples:a.length,error,same:error===0,signal:a.some(x=>Math.abs(x)>.1),firstBeat:first/(sr*tempo)};
    },!!process.env.CAPTURE);
    console.log(result);
    assert.ok(result.same&&result.signal&&Math.abs(result.firstBeat-5.5)<.001);
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
