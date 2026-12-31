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
    await page.evaluateOnNewDocument(()=>{
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async link=>window.copied=link}});
    });
    const load=async name=>{
      await page.goto(url+'?garden='+encodeURIComponent(name));
      await page.click('#intro');
    };
    const press=name=>page.evaluate(name=>[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===name).click(),name);
    const roundTrip=async movement=>{
      const link=await page.evaluate(()=>{document.querySelector('#share').click();return window.copied});
      assert.equal(new URL(link).searchParams.get('movement'),movement);
      assert.equal(new URL(link).hash,'');
      await page.goto(link);
      await page.click('#intro');
      assert.equal(await page.evaluate(()=>currentMovement()),movement);
      assert(await page.evaluate(()=>document.querySelector('#invPanel').scrollWidth<=document.querySelector('#invPanel').clientWidth));
    };
    await load('The Invisible Twins');
    await press('Double 7');
    await roundTrip('2');
    await page.select('#twinMovement','3');
    await roundTrip('3');
    await press('0');await press('1');
    await page.select('#twinMovement','5');
    await page.select('#twinMovement','3');
    assert.equal(await page.evaluate(()=>inverse.found.size),1);
    for(const n of ['4','5', '1']){
      await page.select('#twinMovement',n);
      await roundTrip(n==='1'?null:n);
    }
    for(const [name,label,slug] of [
      ['The Right Question','II · The Price of Silence','silence'],
      ['The False Witness','Beyond Repair','repair'],
      ['Singing Hexagon','Spirograph','gear'],
      ['The Staircase','Break the instrument','break'],
      ['Counterweight','II · Six lines','lines']
    ]){
      await load(name);await press(label);await roundTrip(slug);
      await page.evaluate(()=>chooseGarden(GARDENS.find(g=>g.name==='Firewheel')));
      assert.equal(new URL(page.url()).searchParams.get('movement'),null);
    }
    await load('The Second Question');
    await page.evaluate(()=>{window.puzzle=inverse});
    for(const button of ['By ear','Show guide']){
      await press(button);
      assert(await page.evaluate(()=>inverse.obj===puzzle.obj&&inverse.q===puzzle.q&&inverse.hz.join()===puzzle.hz.join()));
    }
    assert.deepEqual(errors,[]);
    console.log('All five Twins chapters and five new movement links passed. Guide preserves the same puzzle and pitches.');
  }finally{await browser.close()}
})();
