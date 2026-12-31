const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try {
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.setViewport({width:390,height:844});
 await page.goto((process.env.ORBITALS_URL||'file://'+require('path').resolve(__dirname,'../index.html'))+'?garden=The%20Tetrahedral%20Chord');
 await page.click('#intro');
 const result=await page.evaluate(()=>{
   const e=readLeader(),check=(v,msg)=>{if(!v)throw Error(msg)};
   check(encodeGarden()===playing.hash && e.cycle===3,'Seed');
   let active=0,maxError=0;
   for(let m=0;m<64;m++){
     const [a,b]=tetraLevels(m);
     const probes=tetraAxes.filter((_,i)=>m&(1<<i));
     const direct=[1,-1].map(s=>spherePressure(tetraCube.filter(([x,y,z])=>s*x*y*z>0).concat(probes),2048));
     for(let j=0;j<5;j++)maxError=Math.max(maxError,Math.abs(a[j]-b[j]+direct[0][j]-direct[1][j]));
     if(Math.abs(a[4]-b[4])>1e-6)active++;
   }
   return {active,maxError,levels:tetraLevels(21),x:e.x+1.18*e.size,y:e.y};
 });
 console.log(result);
 assert.equal(result.active,8);
 assert(result.maxError<2e-6);
 assert(Math.abs(result.levels[0][4]-.52306117523)<1e-6);
 assert(Math.abs(result.levels[1][4]-.520315054449)<1e-6);
 await page.mouse.click(result.x,result.y);
 assert.equal(await page.evaluate(()=>$('#tetraPlay').value),'1');
 await page.click('#more');
 await page.select('#tetraMix','2');
 await page.click('#tetraPads button');
 assert.equal(await page.evaluate(()=>{const h=encodeGarden();decodeGarden(h);return encodeGarden()===h}),true);
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
