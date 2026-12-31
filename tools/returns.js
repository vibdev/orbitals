const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try {
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>{errors.push(e.message);if(errors.length<3)console.log(e.message)});
 await page.setViewport({width:390,height:844});
 for(const name of ['The Missing Trit','Three Ways Home','The Unasked Question']){
 await page.goto((process.env.ORBITALS_URL||'file://'+require('path').resolve(__dirname,'../index.html'))+'?garden='+encodeURIComponent(name));
 await page.click('#intro');
 assert.equal(await page.evaluate(()=>encodeGarden()===playing.hash),true);
 await page.click('#more');
 if(name==='The Missing Trit'){
   const score=async p=>page.$eval('#tritPen',(input,p)=>{
     input.value=p;input.dispatchEvent(new Event('input'));
     const e=readLeader();
     if(e.p0!==p/100 || e.cycle!==12)throw Error('Reach or cycle');
     return [1,-1].map(side=>Array.from({length:24},(_,j)=>{
       const {parts,digits}=tritAt(e,j,side);
       if(parts.reduce((a,b)=>a+b)!==1)throw Error('Endpoint');
       return digits.join('');
     }));
   },p);
   const diff=([a,b])=>a.flatMap((x,j)=>x===b[j]?[]:[j]);
   const ref=await score(99);
   assert.deepEqual(diff(ref),[6,18]);
   assert.equal(ref[0].filter(x=>x!=='000').join(),'222,021,012,012,012,021,021,222');
   assert.deepEqual(await score(98),ref);
   assert.deepEqual(diff(await score(97)),[3,6,18,21]);
   assert.deepEqual(diff(await score(100)),[]);
   assert.deepEqual(await score(101),[ref[1],ref[0]]);
   await page.select('#tritSide','1');
 }else if(name==='Three Ways Home'){
   const summary=()=>page.evaluate(()=>{
     const f=returnScore();
     return [f.nine,f.t,f.roots,f.steps.filter(s=>s.accent).length,f.steps.filter(s=>s.bell).length,f.steps.flatMap((s,i)=>s.extra?[i]:[])];
   });
   await page.select('#returnOrder','0');
   assert.deepEqual(await summary(),[3,44,3,9,0,[78]]);
   await page.select('#returnOrder','1');
   assert.deepEqual(await summary(),[0,4,0,27,6,[24,51,78]]);
   await page.select('#returnPrime','13');
   assert.equal((await summary())[2],0);
   await page.select('#returnOrder','0');
   assert.equal((await summary())[2],0);
 }else{
   const verify=async which=>page.evaluate(which=>{
     const refs=questionReferences(),score=returnScore();
     if(JSON.stringify(refs[which])!==JSON.stringify(score))throw Error('Reference mismatch');
     return score.map(v=>Math.round(v[0]*100));
   },which);
   assert.deepEqual(await verify(0),[65,65,10,10,10,10,0,0,100,100,100,100]);
   await page.select('#tracerChoice','1');
   assert.deepEqual(await verify(1),[0,10,10,10,10,65,65,100,100,100,100,0]);
   await page.click('#more');
   await page.select('#returnMode','2');
   assert.equal(new Set(await verify(1)).size,1);
   await page.select('#returnMode','1');
   assert.deepEqual(await verify(1),[50,10,10,10,10,35,35,75,75,75,75,50]);
   await page.click('#blindStart');
   await page.click('[data-clip="X"]');
   assert.equal(await page.evaluate(()=>{
     const {clips,answer}=trial,x=clips[2];
     const same=y=>Array.from({length:12},(_,i)=>i*x.length/12).some(k=>x.every((v,j)=>v===y[(j+k)%x.length]));
     return x.length===7.5*AC.sampleRate && same(clips[answer]) && !same(clips[1-answer]);
   }),true);
   await page.click('[data-guess="0"]');
   await page.click('#blind form button:last-child');
 }
 assert.equal(await page.evaluate(()=>{const h=encodeGarden();decodeGarden(h);return encodeGarden()===h}),true);
 console.log(name,'passed');
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
