const assert=require('node:assert/strict'),puppeteer=require('puppeteer-core');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.setViewport({width:360,height:740,hasTouch:true});
    await page.goto(require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'../index.html')).href+'?garden=Counterweight');
    await page.tap('#intro');
    await page.waitForFunction(()=>fieldMode===55&&inverse.tones.size);
    const result=await page.evaluate(()=>{
      const pairs=new Set(),all=Array.from({length:12},(_,i)=>i);
      for(const i of all){
        const pts=balancePoints(i);
        for(const v of pts)for(const w of pts)if(v<w)pairs.add(v+','+w);
      }
      let best=Infinity,winner,total=0,wins=0;
      for(let mask=0;mask<4096;mask++){
        const lines=all.filter(i=>mask>>i&1);
        if(lines.length!==6)continue;
        total++;
        const {counts,points,score}=balanceScore(lines);
        function cost(set){
          const g=set.map(v=>Math.max(0,counts[v]/4-.5));
          return Math.round(432*(1-4/3*g.reduce((s,x)=>s+x*x*(1-x),0)+set.length/27*g.reduce((s,x)=>s+x,0)));
        }
        if(cost(points)!==score)throw Error('wrong point set');
        for(let u=0;u<512;u++)if(cost(counts.map((_,i)=>i).filter(i=>u>>i&1))<score)throw Error('missed minimum');
        if(score<best){best=score;winner=lines;wins=0}
        if(score===best)wins++;
      }
      return {pairs:pairs.size,total,best,winner,wins};
    });
    assert.equal(result.pairs,36);assert.equal(result.total,924);assert.equal(result.best,357);assert.equal(result.wins,216);
    await page.tap('#invChoices button:last-child');
    const tap=i=>page.tap('#invChoices span button:nth-child('+(i+1)+')');
    const add=result.winner.filter(i=>i>=6);
    for(let i=0;i<6;i++)if(!result.winner.includes(i)){await tap(i);await tap(add.shift())}
    await page.waitForFunction(()=>inverse.plane?.score===357&&inverse.bell===2&&inverse.low===1,{timeout:2000});
    assert.equal(await page.evaluate(()=>document.querySelectorAll('#invChoices [aria-pressed=true]').length),6);
    assert(await page.evaluate(()=>document.querySelector('#invTitle').textContent.includes('119/144')&&document.querySelector('#invPanel').scrollWidth<=document.querySelector('#invPanel').clientWidth));
    await page.tap('#invChoices > button:first-of-type');
    assert.equal(await page.evaluate(()=>inverse.plane.score),432);
    await page.tap('#invChoices > button:last-child');
    assert(await page.evaluate(()=>!inverse.plane&&inverse.k===16));
    assert.deepEqual(errors,[]);
    console.log(result);
  }finally{await browser.close()}
})();
