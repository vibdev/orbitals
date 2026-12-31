const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try {
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.setViewport({width:390,height:844});
 await page.goto((process.env.ORBITALS_URL||'file://'+require('path').resolve(__dirname,'../index.html'))+'?garden=The%20Two%20Keys');
 await page.click('#intro');
 console.log(await page.evaluate(()=>{
   const e=readLeader(),check=(v,msg)=>{if(!v)throw Error(msg)};
   check(encodeGarden()===playing.hash && e.cycle===6,'Seed');
   check(keyPairs.length===82 && new Set(keyPairs.map(String)).size===82,'Distinct pairs');
   const winners=[];
   for(let i=0;i<72;i++)for(let j=i+1;j<72;j++)if(keyCoverage([i,j])===82)winners.push([i,j]);
   check(winners.length===1 && winners[0].join()==='26,69','Unique keys '+winners);
   const counts=[];
   for(let k=0;k<48;k+=12){
     const probes=keyProbes(k);
     let count=0;
     for(const [index,pair] of keyPairs.entries()){
       let split=false;
       for(let j=0;j<12;j++){
         const taps=pinTaps(e,j);
         const [a,b]=pair.map(p=>pinPressure(taps,p.concat(probes)));
         const different=a.some((v,i)=>Math.abs(v[1]-b[i][1])>1e-12);
         if(different)split=true;
         if(j===(index===81?4:0)){
           const [l,r]=keySamples(taps,pair,probes,48000,false);
           check(l.some((x,i)=>Math.abs(x-r[i])>1e-6)===different,'Stereo '+index);
           const [delta]=keySamples(taps,pair,probes,48000,true);
           check(delta.some(x=>Math.abs(x)>1e-6)===different,'Difference '+index);
         }
       }
       if(split)count++;
     }
     counts.push(count);
     check(count===keyCoverage(probes),'Incorrect count '+probes+' '+count);
   }
   check(counts.join()==='0,1,82,0','Sequence '+counts);
   return {winners,counts};
 }));
 await page.click('#more');
 await page.select('#keyPair','81');
 await page.select('#keyMix','1');
 await page.select('#keyStage','3');
 await page.select('#keyA','2');
 assert.equal(await page.evaluate(()=>$('#keyCount').textContent),'0 / 82 pairs');
 assert.equal(await page.evaluate(()=>{const h=encodeGarden();decodeGarden(h);return encodeGarden()===h}),true);
 assert.deepEqual(errors,[]);console.log('Keys passed');
 }finally{await browser.close()}
})();
