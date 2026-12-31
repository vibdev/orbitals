const assert=require('node:assert/strict'),puppeteer=require('puppeteer-core');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const url=require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'../index.html')).href+'?garden=The%20Invisible%20Twins';
  await page.setViewport({width:390,height:844});
  await page.goto(url+'&movement=5');
  await page.click('#intro');
  const click=async name=>page.evaluate(name=>[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===name).click(),name);
  await page.waitForFunction(()=>inverse.witness&&inverse.tones.size>0,{timeout:4000});
  await page.screenshot({path:'/tmp/last.png'});
  await page.evaluate(()=>{
    const ranks=new Set();
    let last=-1;
    for(let i=0;i<=4096;i++){
      const x=i/32,g=witnessGaps(x);
      if(!(g.entropy>last&&g.entropy<=1&&g.rank===Math.log2(256/(256-Math.floor(x)))))throw Error('gap '+x);
      last=g.entropy;ranks.add(g.rank);
    }
    if(ranks.size!==129||last!==1)throw Error('endpoints');
  });
  for(const name of ['Entropy','Rank','Both']){
    await click(name);
    await page.$eval('#invChoices input',(s)=>{s.value=96.5;s.dispatchEvent(new Event('input'))});
    await page.waitForFunction(()=>[...inverse.tones].some(t=>inverse.solo==='Both'||t.kind===inverse.solo.toLowerCase()),{timeout:3000});
  }
  await click('Restoration');await click('Last Witness');await click('Start over');
  assert.equal(await page.evaluate(()=>inverse.extended),false);
  await page.goto(url);await page.click('#intro');
  for(const name of ['Double 7','Explore the seven','Restore','Last Witness'])await click(name);
  const result=await page.evaluate(async()=>{
    const sr=24000,ctx=new OfflineAudioContext(1,sr*14,sr);
    const previous=AC;AC=ctx;
    const f=inverse;
    for(let i=0;i<21;i++){
      Object.assign(f,witnessGaps([0,32,64,80,96,112,128][Math.floor(i/3)]));
      soundWitness(f,.05+i*.625,ctx.destination,f.hz[i%3]);
    }
    AC=previous;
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
  console.log('peak',result.peak);
  assert.ok(result.peak>.1&&result.peak<1);
  require('node:fs').writeFileSync('/tmp/last.pcm',Buffer.from(result.bytes,'base64'));
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
