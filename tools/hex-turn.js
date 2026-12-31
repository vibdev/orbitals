const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.setViewport({width:375,height:667,hasTouch:true});
    await page.goto((process.env.ORBITALS_URL||'file://'+require('path').resolve(__dirname,'../index.html'))+'?garden=Singing%20Hexagon');
    await page.click('#intro');
    await page.select('#invChoices select','2');
    await page.click('#invChoices button:nth-of-type(2)');
    await page.waitForFunction(()=>inverse.hub);
    const rows=()=>page.evaluate(()=>inverse.rows.map(row=>row.notes));
    const [a,b]=await rows();
    assert.deepEqual(a,b);
    assert.deepEqual(a,[-300,0,300,null,null]);
    const hub=await page.evaluate(()=>{
      const rect=art.getBoundingClientRect();
      return [rect.left+inverse.hub[0]*rect.width/W,rect.top+inverse.hub[1]*rect.height/H];
    });
    await page.touchscreen.tap(...hub);
    await page.waitForFunction(()=>inverse.dir===1&&inverse.hub);
    const [cwA,cwB]=await rows();
    assert.ok(cwA[3]>202&&cwB[3]<-202);
    assert.deepEqual(cwB.slice(0,3),[-300,300,0]);
    assert.deepEqual(await page.evaluate(()=>inverse.levels),[1,1,1,1,0,1,1,1,1,0]);
    if(process.env.CAPTURE)await page.screenshot({path:'/tmp/hex-turn.png'});
    await page.touchscreen.tap(...hub);
    const [ccwA,ccwB]=await rows();
    assert.deepEqual(ccwA.slice(0,3),cwB.slice(0,3));
    assert.ok(Math.abs(ccwA[3]-cwB[3])<1e-8&&Math.abs(ccwB[3]-cwA[3])<1e-8);
    await page.click('#invChoices button:last-child');
    assert.equal(await page.evaluate(()=>inverse.mode),2);
    assert.ok(await page.evaluate(()=>hexOrders.every(order=>{
      hexTurn(order,0,1);
      const [first,second]=inverse.rows;
      hexTurn(order,0,-1);
      return Math.abs(first.reply+second.reply)<1e-8&&
        Math.abs(first.reply-inverse.rows[1].reply)<1e-8&&
        first.notes.slice(0,3).every((v,i)=>v===inverse.rows[1].notes[i]);
    })));
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
