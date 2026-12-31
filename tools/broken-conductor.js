const assert=require('node:assert/strict');
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.setViewport({width:390,height:844});
    const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
    await page.goto(url+'?garden=The%20Missing%20Downbeat&movement=conductor');
    await page.click('#intro');
    const press=name=>page.evaluate(name=>[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===name).click(),name);
    await press('The Broken Conductor →');
    assert.equal(await page.evaluate(()=>fieldMode),58);
    // Even with independent rotations, which pairs can reach distance two?
    const closest=await page.evaluate(()=>clockScores.flatMap((a,i)=>
      clockScores.slice(i+1).map((b,j)=>[i,i+j+1,a.map((word,v)=>
        Math.min(...Array.from({length:7},(_,k)=>
          [...word].filter((bit,t)=>bit!==b[v][(t+k)%7]).length)))])
    ).filter(([, ,cost])=>cost.reduce((x,y)=>x+y,0)<4));
    assert.deepEqual(closest,[[0,1,[0,1,0,1,0]]]);
    const read=()=>page.evaluate(()=>{
      const f=inverse,old=ringMode,hits=Array.from({length:14},()=>[]);
      try{
        ringMode=(_,t,hz)=>hits[t].push(hz);
        for(let i=0;i<14;i++)soundDownbeat(f,null,i,i);
      }finally{ringMode=old}
      let d=0;
      for(let i=0;i<7;i++)for(const hz of [98,147,196,247,294])
        if(hits[i].includes(hz)!==hits[i+7].includes(hz))d++;
      return [f.diff,d];
    });
    for(const [i,label] of ['I · Intact','II · Reported','III · Hidden','IV · Repair'].entries()){
      await press(label);
      const d=[8,4,2,2][i];
      assert.deepEqual(await read(),[d,d]);
      if(i===2){
        await press('Show breaks');
        const [a,b]=await page.evaluate(()=>inverse.breaks);
        assert.notEqual(a,b);
        assert.deepEqual(await read(),[2,2]);
      }
    }
    const link=page.url().split('#')[0];
    assert.equal(new URL(link).searchParams.get('movement'),'repair');
    await page.goto(link);
    await page.click('#intro');
    await page.waitForFunction(()=>inverse.targets?.length===5);
    const names=['012','013','014','015','024'];
    for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
      if((i===0&&j===2)||(i===2&&j===4))continue;
      await press(names[i]);await press(names[j]);
      const d=i===0&&j===4?8:2;
      assert.deepEqual(await read(),[d,d]);
    }
    for(const j of [0,4]){
      const [x,y]=await page.evaluate(j=>inverse.targets[j],j);
      await page.mouse.click(x,y);
    }
    assert.deepEqual(await read(),[8,8]);
    assert.deepEqual(errors,[]);
    console.log('Conductor link, four movements, reveal, replay link, eight repairs, canvas and audio passed');
  }finally{await browser.close()}
})();
