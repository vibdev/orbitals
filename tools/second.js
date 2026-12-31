const assert=require('node:assert/strict'),puppeteer=require('puppeteer-core');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewport({width:390,height:844});
  const url=require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'../index.html')).href;
  await page.goto(url+'?garden=The%20Second%20Question');
  await page.click('#intro');
  assert.ok(await page.evaluate(()=>fieldMode===51&&playing.hash===encodeGarden()));
  const data=await page.evaluate(()=>{
    const {groups,pairs}=questionBank;
    const types=[0,0,0,0];
    let total=0;
    for(const list of groups.values()){
      total+=list.length;
      const h=list[0].loss[3],branch=h>=10&&h%2===0?1:2;
      const complete=j=>new Set(list.map(x=>x.keys[j])).size===list.length;
      const summed=j=>new Set(list.map(x=>questionLines[j].reduce((s,i)=>s+x.loss[i],0))).size;
      if(list.length>1&&(!complete(1)||!complete(2))&&(Math.abs(questionTurn(h))<3?1:2)!==branch)throw Error('wheel');
      if(!complete(branch)||summed(branch)!==list.length)throw Error('adaptive failure');
      types[list.length===1?0:complete(1)&&complete(2)?3:branch]++;
    }
    for(const pair of pairs){
      const notes=new Set();
      for(const side of [1,2])for(const q of pair[side]){
        secondQuestion(q,q.candidates[0],true);
        notes.add(inverse.hz.slice(0,3).join());
        if(q.counts[side]!==q.candidates.length||q.counts[3-side]===q.candidates.length)throw Error('choice');
      }
      if(notes.size!==1)throw Error('unmatched opening');
    }
    const q=pairs[0][1][0];secondQuestion(q,q.candidates[0],false);playStudy();
    return {total,classes:groups.size,types,rounds:pairs.reduce((n,p)=>n+p[1].length+p[2].length,0),pairs:pairs.length};
  });
  console.log(data);
  assert.deepEqual(data,{total:792,classes:405,types:[212,19,165,9],rounds:47,pairs:6});
  const click=name=>page.evaluate(name=>[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===name).click(),name);
  await new Promise(r=>setTimeout(r,1800));
  if(process.env.CAPTURE)await page.screenshot({path:'/tmp/second.png'});
  await click('347');assert.ok(await page.evaluate(()=>document.querySelector('#invTitle').textContent.includes('tie')));
  await click('Compare 356');assert.equal(await page.evaluate(()=>inverse.remaining),1);
  await click('First phrase');await click('By ear');
  assert.ok(await page.evaluate(()=>inverse.blind));
  await click('347');await click('New round');await click('Show guide');
  await click('356');await click('Other ending');
  const proof=await page.evaluate(async()=>{
    const sr=24000,step=.8*60/88,length=Math.round(sr*(4*step+.65));
    async function render(q){
      secondQuestion(q,q.candidates[0],false);
      const f=inverse,old=AC,ctx=new OfflineAudioContext(1,length,sr);
      try{
        AC=ctx;
        f.hz.forEach((hz,i)=>{
          const out=ctx.createGain();out.gain.value=f.levels[i];out.connect(ctx.destination);
          soundQuestion(f,.05+i*step,out,hz,i);
        });
      }finally{AC=old}
      return (await ctx.startRendering()).getChannelData(0);
    }
    let matches=0,peak=0;
    const preview=[];
    for(const pair of questionBank.pairs){
      const a=await render(pair[1][0]),b=await render(pair[2][0]);
      const start=a.findIndex((v,i)=>Math.abs(v-b[i])>1e-6);
      if(Math.abs(start/sr-.05-3*step)>.001)throw Error('early or late cue '+start);
      if(matches<2)preview.push(a,b);
      matches++;
    }
    const pcm=new Int16Array(preview.length*length);
    preview.forEach((wave,j)=>wave.forEach((v,i)=>{
      peak=Math.max(peak,Math.abs(v));
      pcm[j*length+i]=Math.round(32767*v*Math.min(1,(length-i)/1200));
    }));
    let bytes='';
    const u=new Uint8Array(pcm.buffer);
    for(let i=0;i<u.length;i+=8192)bytes+=String.fromCharCode(...u.subarray(i,i+8192));
    return {matches,peak,bytes:btoa(bytes)};
  });
  assert.equal(proof.matches,6);assert.ok(proof.peak<1);
  if(process.env.CAPTURE)require('node:fs').writeFileSync('/tmp/second.pcm',Buffer.from(proof.bytes,'base64'));
  await page.goto(url+'?garden=The%20Invisible%20Twins');await page.click('#intro');await click('Last Witness');
  assert.ok(await page.evaluate(()=>inverse.witness));
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
