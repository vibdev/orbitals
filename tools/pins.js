const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try {
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.setViewport({width:390,height:844});
 await page.goto((process.env.ORBITALS_URL||'file://'+require('path').resolve(__dirname,'../index.html'))+'?garden=The%20Fourth%20Pin');
 await page.click('#intro');
 const [x,y,r]=await page.evaluate(()=>{
   const e=readLeader(),check=(ok,msg)=>{if(!ok)throw Error(msg)};
   check(encodeGarden()===playing.hash && e.cycle===6,'Seed');
   for(let i=0;i<12;i++){
     const taps=pinTaps(e,i);
     check(taps.join()===[6*i+1,mod(-12*i-2,72),0].join(),'Taps '+taps);
     const levels=(m,q)=>pinPressure(taps,pinHistories[m].concat(q));
     const total=(m,q)=>levels(m,q).reduce((s,p)=>s+p[1],0);
     const base=i?0:.104127970,quiet=i?0:.010390917;
     for(const [q,a,b] of [[[],base,base],[66,quiet,base],[5,base,quiet],[36,base,base],[0,0,0]]){
       check(Math.abs(total(0,q)-a)<1e-8 && Math.abs(total(1,q)-b)<1e-8,'Pressure '+i+' '+q+' '+total(0,q));
       const pcm=(m,mono)=>pinSamples(levels(m,q),16000,mono);
       const A=pcm(0,false),B=pcm(1,false),L=pcm(0,true),R=pcm(1,true);
       check(L[0].every((v,j)=>v===R[0][j] && v===L[1][j] && Math.abs(A[0][j]+A[1][j]-2*v)<1e-7),'Mono');
       check(A[1].every((v,j)=>v===B[1][j])===(a===b),'Stereo');
     }
   }
   return [e.x,e.y,1.2*e.size];
 });
 await page.mouse.move(x+r,y);await page.mouse.down();
 await page.mouse.move(x+r*Math.cos(Math.PI/6),y-r*.5,{steps:5});await page.mouse.up();
 assert.equal(await page.evaluate(()=>+$('#pinQuery').value),66);
 await page.click('#more');await page.select('#pinMix','1');
 await page.click('#pinAgain');
 const answer=await page.evaluate(()=>pinAnswer);
 await page.click('[data-memory="'+answer+'"]');
 assert.equal(await page.evaluate(()=>$('#pinResult').textContent.startsWith('Correct')),true);
 assert.equal(await page.evaluate(()=>{const h=encodeGarden();decodeGarden(h);return encodeGarden()===h}),true);
 assert.deepEqual(errors,[]);console.log('Fourth Pin passed');
 }finally{await browser.close()}
})();
