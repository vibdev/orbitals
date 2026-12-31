const puppeteer=require('puppeteer-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.setViewport({width:390,height:844});
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=The%20Right%20Question');
    await page.click('#intro');
    await page.waitForSelector('#invChoices button',{visible:true});
    await page.click('#invChoices button:last-child');
    await page.waitForFunction(()=>inverse.total===16);
    if(process.env.SCREENSHOT)await page.screenshot({path:process.env.SCREENSHOT});
    const results=await page.evaluate(()=>{
      function press(label){
        const button=[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===String(label));
        if(!button||button.disabled)throw Error('Unavailable '+label);
        button.click();
      }
      press('17 buds');
      press('Hint');
      if(!document.querySelector('#invText').textContent.includes('depth 8.'))throw Error('Hint');
      press('By ear');
      press(8);
      if(document.querySelector('#invText').textContent.includes('→'))throw Error('Reply shown');
      press('Undo');
      if(!inverse.ear||inverse.pool.length!==27)throw Error('Undo');
      const report=[];
      for(const {total,shapes,best} of silenceBanks){
        let worst=0;
        for(const shape of shapes){
          silenceRound(total,shape,[],true);
          while(inverse.pool.length>1){
            if(inverse.drum||inverse.levels[20])throw Error('Early drum');
            const {k}=stemBest(inverse.pool);
            press(k);
            const answer=shape.flatMap(h=>Array(h).fill(1).slice(0,k)).length;
            if(inverse.levels.slice(0,20).filter(Boolean).length!==answer)throw Error('Sound');
          }
          if(inverse.pool[0]!==shape||!!inverse.levels[20]!==shape.includes(0))throw Error('Wrong ending');
          const cost=inverse.history.length+Number(shape.includes(0));
          if(cost!==inverse.cost)throw Error('Score');
          if(shape===shapes[0]){
            // Trace a full cycle through the live scheduler, including the drum.
            const saved=[ringMode,beatPos,nextFieldBeat];
            const hits=[];
            try{
              ringMode=(out,t,hz)=>{if(hz===66)hits.push(nextFieldBeat)};
              nextFieldBeat=0;
              for(beatPos=0;beatPos+.12/spb()<6.5;beatPos+=.05)listenInverse();
              if(hits.length!==1||hits[0]!==5.5)throw Error('Drum timing '+hits);
            }finally{[ringMode,beatPos,nextFieldBeat]=saved}
          }
          worst=Math.max(worst,cost);
        }
        report.push([total,shapes.length,best.cost,worst]);
      }
      press('I · 11 buds');
      if(inverse.pool.length!==16)throw Error('Return');
      return report;
    });
    assert.deepEqual(results,[[16,26,4,4],[17,27,3,3],[18,28,3,3]]);
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await browser.close()}
})();
