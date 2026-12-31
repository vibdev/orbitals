const assert=require('node:assert/strict'),puppeteer=require('puppeteer-core');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewport({width:390,height:844});
  const url=require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'../index.html')).href;
  await page.goto(url+'?garden=The%20Missing%20Fourth');
  await page.click('#intro');
  assert.ok(await page.evaluate(()=>fieldMode===52&&playing.hash===encodeGarden()));
  const data=await page.evaluate(()=>{
    const pairs=new Set(),trios=new Set();
    for(const [j,{pens,omitted}] of ternaryPlane.entries()){
      if(new Set(omitted).size!==4||!pens.every(i=>omitted.includes(i)))throw Error('unbalanced');
      for(const i of pens)for(const k of pens)if(i<k)pairs.add(i+','+k);
      for(let d=0;d<4;d++)for(let r=0;r<3;r++){
        const p=missingPhrase(j,d,r);
        const trio=p.order.slice(4,7);
        if(trio.includes(omitted[d])||p.order[7]!==null||trio.some(i=>!pens.includes(i)))throw Error('wrong answer');
        trios.add(trio.sort().join(','));
      }
    }
    return [pairs.size,trios.size,inverse.hz.length];
  });
  assert.deepEqual(data,[78,52,104]);
  const click=name=>page.evaluate(name=>[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===name).click(),name);
  await page.waitForFunction(()=>beatPos>3.4);
  if(process.env.CAPTURE)await page.screenshot({path:'/tmp/missing.png'});
  await click('Hold line');
  await page.waitForFunction(()=>inverse.targets);
  await page.mouse.click(...await page.evaluate(()=>inverse.targets[7]));
  assert.equal(await page.evaluate(()=>inverse.phrases[0].j),7);
  await page.waitForFunction(()=>inverse.hub);
  await page.mouse.click(...await page.evaluate(()=>inverse.hub.slice(0,2)));
  assert.equal(await page.evaluate(()=>inverse.d),2);
  for(const k of 'ABCD')await click(k);
  await click('Next line');assert.equal(await page.evaluate(()=>inverse.phrases[0].j),8);
  await click('Orbit');
  for(const correct of [true,false]){
    await click('By ear');
    const answer=await page.evaluate(()=>{const p=inverse.phrases[0];return p.pens.indexOf(p.lost)});
    await click(['First','Second','Third','Fourth'][(answer+Number(!correct))%4]);
    assert.equal(await page.evaluate(()=>document.querySelector('#invTitle').textContent==='You found it'),correct);
    await click('Explore');
  }
  const result=await page.evaluate(async()=>{
    const sr=24000,ctx=new OfflineAudioContext(1,sr*17,sr);
    const old=AC,dt=.625*spb();AC=ctx;
    try{
      for(let d=0;d<4;d++)missingPhrase(0,d).order.forEach((id,i)=>{
        if(id===null)return;
        const out=ctx.createGain();out.gain.value=.84;out.connect(ctx.destination);
        soundMissing(out,.05+(8*d+i)*dt,36.708*(8+id));
      });
    }finally{AC=old}
    const data=(await ctx.startRendering()).getChannelData(0);
    const pcm=new Int16Array(data.length);
    let peak=0;
    for(let i=0;i<data.length;i++){
      peak=Math.max(peak,Math.abs(data[i]));
      pcm[i]=Math.round(32767*data[i]);
    }
    let bytes='';
    const u=new Uint8Array(pcm.buffer);
    for(let i=0;i<u.length;i+=8192)bytes+=String.fromCharCode(...u.subarray(i,i+8192));
    return {peak,bytes:btoa(bytes)};
  });
  console.log(data,result.peak);
  assert.ok(result.peak>.1&&result.peak<1);
  if(process.env.CAPTURE)require('node:fs').writeFileSync('/tmp/missing.pcm',Buffer.from(result.bytes,'base64'));
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
