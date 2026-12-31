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
    const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=The%20Missing%20Downbeat';
    await page.goto(url);
    await page.click('#intro');
    const press=name=>page.evaluate(name=>[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===name).click(),name);
    for(const [n,label] of ['Together','Slip clocks','Drop a hit','5 echoes','7 echoes'].entries()){
      await press(label);
      await page.evaluate(()=>writeHash());
      const link=page.url();
      await page.goto(link.split('#')[0]);
      await page.click('#intro');
      assert.equal(await page.evaluate(()=>inverse.scene),n);
      for(let k=0;k<7;k++){
        const result=await page.evaluate(()=>{
          const f=inverse,old=ringMode,events=[];
          try{
            ringMode=(_,t,...args)=>events[t].push(args);
            for(let i=0;i<14;i++){events.push([]);soundDownbeat(f,null,i,i)}
          }finally{ringMode=old}
          const notes=events.map(e=>e.filter((_,i)=>i%3===0).map(([hz])=>hz));
          const diff=notes.slice(0,7).reduce((sum,row,i)=>sum+[...row,...notes[i+7]].filter(hz=>row.includes(hz)!==notes[i+7].includes(hz)).length,0);
          return [f.offset,f.diff,diff,JSON.stringify(events.slice(0,7))===JSON.stringify(events.slice(7)),document.querySelector('#invPanel').scrollWidth<=document.querySelector('#invPanel').clientWidth];
        });
        const d=[8,2,0,3,5][n];
        assert.deepEqual(result,[k,d,d,n===2,true]);
        await press('Rotate');
      }
      for(const [s,name] of ['A','B','A ↔ B'].entries()){
        await press(name);
        assert.equal(await page.evaluate(()=>inverse.solo),[0,1,-1][s]);
      }
    }
    await press('The Conductor');
    await page.evaluate(()=>writeHash());
    assert.equal(new URL(page.url()).searchParams.get('movement'),'conductor');
    await page.goto(url+'&movement=conductor');
    await page.click('#intro');
    await page.waitForFunction(()=>inverse.targets?.length===5);
    const clickClock=async j=>{
      const [x,y]=await page.evaluate(j=>inverse.targets[j],j);
      await page.mouse.click(x,y);
    };
    await clickClock(0);await clickClock(2);
    assert.equal(await page.evaluate(()=>inverse.diff),4);
    await press('014');await press('024');
    assert.equal(await page.evaluate(()=>inverse.diff),8);
    await press('Rotate');await press('B');
    assert.deepEqual(await page.evaluate(()=>[inverse.diff,inverse.edges.length,inverse.solo,inverse.offset]),[8,2,1,1]);
    await clickClock(2);await clickClock(4);
    assert.equal(await page.evaluate(()=>inverse.diff),4);
    await press('Clear links');
    assert.equal(await page.evaluate(()=>inverse.diff),2);
    const cases=await page.evaluate(()=>{
      const edges=clockNames.flatMap((_,i)=>clockNames.slice(i+1).map((_,j)=>[i,i+j+1]));
      const partitions=new Set();
      for(let m=0;m<1024;m++){
        const links=edges.filter((_,i)=>m&(1<<i));
        const components=clockNames.map((_,j)=>{
          const seen=new Set([j]);
          for(const v of seen)for(const pair of links)if(pair.includes(v))pair.forEach(t=>seen.add(t));
          return Math.min(...seen);
        });
        partitions.add(components.join());
        const n=new Set([components[0],components[2],components[4]]).size;
        const {diff,rows}=clockPerformance(links,m%7);
        const actual=rows[0].flat().filter((x,i)=>x!==rows[1].flat()[i]).length;
        if(diff!==[0,8,4,2][n]||diff!==actual)throw Error('Distance failed for graph '+m);
      }
      return partitions.size;
    });
    assert.equal(cases,52);
    await page.select('#invChoices select','0');
    assert.equal(await page.evaluate(()=>inverse.scene),0);
    assert.deepEqual(errors,[]);
    console.log('Six movements, 1024 graphs, seven rotations, strike schedules, links and solos passed.');
  }finally{await browser.close()}
})();
