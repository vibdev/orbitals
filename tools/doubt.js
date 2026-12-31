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
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=The%20False%20Witness');
    await page.click('#intro');
    const click=name=>page.evaluate(name=>[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===name).click(),name);
    await click('Beyond Repair');
    const counts=await page.evaluate(()=>{
      const counts={};
      for(const source of faultLines())for(let a=0;a<7;a++)for(let b=a+1;b<7;b++){
        const bits=Array.from({length:7},(_,j)=>source.includes(j)!==(j===a||j===b));
        let paths=doubtLines(bits,[]);
        counts[paths.length]=(counts[paths.length]||0)+1;
        const reads=[];
        while(paths.length>1){
          const i=paths[0].find(i=>!paths[1].includes(i));
          reads.push([i,source.includes(i)]);
          const remaining=doubtLines(bits,reads);
          if(remaining.length>=paths.length)throw Error('no progress');
          paths=remaining;
        }
        if(String(paths[0])!==String(source))throw Error('wrong line');
      }
      return counts;
    });
    assert.deepEqual(counts,{2:42,3:105});
    const state=()=>page.evaluate(()=>inverse);
    const original=await state();
    const agreed=original.bits.findIndex((_,i)=>original.paths.every(p=>p.includes(i)===original.paths[0].includes(i)));
    assert(agreed>=0);
    await click(String(agreed+1));
    await page.waitForFunction(()=>beatPos>.6);
    let f=await state();
    assert.deepEqual(f.paths,original.paths);
    while(f.paths.length>1){
      const i=f.paths[0].find(i=>!f.paths[1].includes(i));
      await click(String(i+1));
      const next=await state();
      assert.equal(next.solo,i);
      assert.deepEqual(next.levels,f.bits.map((_,j)=>+(i===j)));
      assert.deepEqual(next.paths,f.paths.filter(line=>line.includes(i)===(next.hz[i]>f.root)));
      f=next;
    }
    await click('Hear fault');
    assert.deepEqual((await state()).hz,original.hz);
    const wrong=f.bits.flatMap((v,i)=>v!==f.paths[0].includes(i)?[String(i+1)]:[]);
    await click(wrong[0]);
    await click(String(1+f.bits.findIndex((v,i)=>v===f.paths[0].includes(i))));
    assert.match(await page.$eval('#invText',e=>e.textContent),/Try again/);
    for(const label of wrong)await click(label);
    const clean=await state();
    assert.deepEqual(clean.hz.map(hz=>hz>clean.root),clean.bits.map((_,i)=>clean.answer.includes(i)));
    await click('Hear fault');
    assert.deepEqual((await state()).hz,original.hz);
    await click('Hear repair');
    assert.deepEqual((await state()).hz,clean.hz);
    await click('New pair');
    await click('Seven beats');
    await click('Beyond Repair');
    assert.deepEqual((await state()).reads,[]);
    assert.deepEqual(errors,[]);
    console.log('147 ambiguous phrases resolved, evidence and comparison controls passed');
  }finally{await browser.close()}
})();
