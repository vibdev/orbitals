const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try {
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.setViewport({width:390,height:844});
 await page.goto((process.env.ORBITALS_URL||'file://'+require('path').resolve(__dirname,'../index.html'))+'?garden=Reconstruction');
 await page.click('#intro');
 console.log(await page.evaluate(()=>{
   const check=(v,msg)=>{if(!v)throw Error(msg)};
   check(encodeGarden()===playing.hash && readLeader().cycle===3,'seed');
   const s=recoveryScore(),near=(x,y)=>Math.abs(x-y)<1e-11;
   const ratio=s.mean/s.ideal;
   check(near(s.ideal,.003647370856795) && near(s.box.answers[0][1],.000296102812014),'cube');
   check(Math.abs(ratio-1.000048594081)<1e-8 && s.reads[0]<0,'tilt');
   const ranks=[];
   for(const v of [[1.001,1,1],[1,1.001,1],[1,1,1.001]]){
     const vertices=tetraCube.map(p=>p.map((x,i)=>Math.sign(x)*v[i]/Math.hypot(...v)));
     function score(sign){
       const h=vertices.filter(([x,y,z])=>sign*x*y*z>0);
       return spherePressure(h.concat(tetraAxes.filter((_,i)=>i%2===0))).slice(0,4).reduce((a,b)=>a+b);
     }
     const diff=score(-1)-score(1)-s.box.answers[0][2];
     check(near(diff,-7.284e-9),'ranking '+diff);ranks.push(diff);
   }
   $('#recShape').value=1004;
   const compare=m=>{$('#recMix').value=m;const p=recoveryScore();return p.target-p.ideal};
   const comparisons=[0,9637,9639,10000].map(compare);
   check(comparisons[1]<0 && comparisons[2]>0,'transition '+comparisons);
   return {ranks,ratio,comparisons};
 }));
 await page.click('#more');await page.click('#recCompare');
 await page.click('#more');await page.select('#recLaw','2');
 assert.equal(await page.evaluate(()=>{const h=encodeGarden();decodeGarden(h);return encodeGarden()===h && +$('#recMode').value===1}),true);
 await page.evaluate(()=>{
   chooseGarden(playlist.find(g=>g.name==='Long Axis'));
   if(encodeGarden()!==playing.hash || !$('#recShape').disabled)throw Error('follow seed');
   for(const law of [0,2]){
     let prev=1;
     for(let tick=0;tick<=10000;tick++){
       const x=symmetryStretch(tick,law);
       if(!Number.isFinite(x)||x<prev||(x===1)!==(tick<=8847))throw Error('branch '+tick);
       prev=x;
     }
     if(Math.abs(prev-1.005016482861059)>1e-13)throw Error('endpoint');
   }
   for(let k=0;k<12;k++){
     const step=recoveryStep(k),hz=symmetryFrequency(step.stretch,k%6);
     if(!step.follow || (k<6?hz!==220:k%3===0?hz>=220:hz<=220))throw Error('pitch '+k);
   }
   $('#recReset').click();
   if($('#recShape').disabled||$('#recTilt').disabled)throw Error('reset');
 });
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
