const assert=require('node:assert/strict'),puppeteer=require('puppeteer-core');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.setViewport({width:390,height:844});
    await page.goto('file://'+require('path').resolve(__dirname,'../index.html')+'?garden=The%20Vanishing%20Choir');
    await page.click('#intro');
    assert.ok(await page.evaluate(()=>fieldMode===49&&playing.hash===encodeGarden()));
    const click=n=>page.click('#invChoices button:nth-of-type('+n+')');
    const slider=value=>page.$eval('#invChoices input',(el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))},value);
    await slider(0);
    await click(2);
    assert.ok(await page.evaluate(()=>inverse.group===1&&inverse.spread===0));
    await slider(57);
    await new Promise(resolve=>setTimeout(resolve,1350));
    if(process.env.CAPTURE)await page.screenshot({path:'/tmp/choir.png'});
    for(const correct of [true,false]){
      await click(3);
      assert.ok(await page.evaluate(()=>inverse.blind&&inverse.spread===1));
      const group=await page.evaluate(()=>inverse.group);
      await click(1+(correct?group:1-group));
      assert.equal(await page.$eval('#invTitle',e=>e.textContent.startsWith('Correct')),correct);
    }
    const result=await page.evaluate(async capture=>{
      for(let n=0;n<80;n++){
        const row=g=>choirPulse(g,n,1).map(a=>a.high);
        if(row(0).sort().join()!==row(1).sort().join())throw Error('different counts');
        if((row(0).join()!==row(1).join())!==(Math.abs(starCam[(n+5)%80])===5))throw Error('wrong switch');
      }
      const sr=24000,tempo=spb();
      async function render(group,spread){
        const context=new OfflineAudioContext(1,Math.ceil(sr*(81*tempo+1)),sr);
        const old=[AC,inverseBus,beatPos,nextFieldBeat,T0,clockSrc,inverse];
        try{
          AC=context;inverseBus=context.createGain();inverseBus.connect(context.destination);
          inverse={group,spread,blind:false,offsets:new Map()};
          T0=0;clockSrc=1;nextFieldBeat=0;
          for(beatPos=0;beatPos<80.5-.12/tempo;beatPos+=.025)listenChoir();
        }finally{
          [AC,inverseBus,beatPos,nextFieldBeat,T0,clockSrc,inverse]=old;
        }
        return (await context.startRendering()).getChannelData(0);
      }
      const a=await render(0,0),b=await render(1,0),c=await render(0,1),d=await render(1,1);
      const first=c.findIndex((v,i)=>Math.abs(v-d[i])>1e-5);
      const error=a.reduce((m,v,i)=>Math.max(m,Math.abs(v-b[i])),0);
      if(capture){
        const buf=new Int16Array(Math.round(sr*tempo*5.5)*4);
        [c,d,a,b].forEach((wave,j)=>{
          const size=buf.length/4;
          for(let i=0;i<size;i++)buf[j*size+i]=Math.round(26000*wave[i]*Math.min(1,(size-i)/1200));
        });
        let bytes='';
        const u=new Uint8Array(buf.buffer);
        for(let i=0;i<u.length;i+=8192)bytes+=String.fromCharCode(...u.subarray(i,i+8192));
        window.choirPreview=btoa(bytes);
      }
      return {samples:a.length,error,same:error===0,signal:a.some(x=>Math.abs(x)>.1),firstBeat:first/(sr*tempo)};
    },!!process.env.CAPTURE);
    console.log(result);
    assert.ok(result.same&&result.signal&&Math.abs(result.firstBeat-4.5)<.001);
    if(process.env.CAPTURE)require('node:fs').writeFileSync('/tmp/choir.pcm',Buffer.from(await page.evaluate(()=>window.choirPreview),'base64'));
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
