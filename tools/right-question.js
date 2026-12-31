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
    await page.waitForSelector('#invChoices button',{visible:true,timeout:3000});
    const results=await page.evaluate(()=>{
      const press=label=>[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===String(label)).click();
      const hist=[0,0,0,0];
      for(const s of stemShapes){
        stemRound(s);
        press('By ear');
        press(4);
        const n=inverse.count;
        if(n!==8){
          press(n===9?2:3);
          const drop=n-inverse.count;
          if(n===9&&drop!==2)press(drop===3?1:5);
          if(n!==9&&drop!==0)press(drop===1?2:1);
        }
        if(inverse.pool.length!==1||inverse.pool[0]!==s)throw Error('Failed '+s);
        hist[inverse.history.length]++;
        press('Undo');
        if(inverse.pool.length<2)throw Error('Undo');
      }
      for(const shape of stemShapes)for(let k=1;k<=5;k++){
        const answer=shape.flatMap(h=>Array(h).fill(1).slice(0,k)).length;
        stemRound(shape,[[k,answer]]);
        if(inverse.levels.filter(Boolean).length!==answer)throw Error('Sound');
      }
      stemRound();
      press('Hint');
      return [fieldMode,hist,stemBest(stemShapes),document.querySelector('#invText').textContent];
    });
    assert.deepEqual(results.slice(0,3),[56,[0,1,2,13],{k:4,cost:3}]);
    assert.match(results[3],/depth 4/);
    await page.click('#invChoices button:nth-child(4)');
    await page.waitForFunction(()=>inverse.history.length===1&&beatPos>.6,{timeout:4000});
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await browser.close()}
})();
