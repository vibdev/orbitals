const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
  try {
    for(const [width,height] of [[1440,900],[390,844]]) {
      const page=await browser.newPage(),errors=[];
      page.on('pageerror',err=>{errors.push(err.message);console.error(err)});
      await page.setViewport({width,height});
      await page.goto(url);
      const capture=async id=>{if(process.env.CAPTURE) await page.screenshot({path:process.env.CAPTURE+width+id+'.png'})};
      await capture('intro');
      await page.click('#intro');
      assert.equal(await page.evaluate(()=>playing.name),'Firewheel');
      await page.click('#pausePlay');
      await capture('play');
      await page.click('#browse');
      await capture('library');
      await page.click('[data-name="Octahedron"]');
      assert.equal(await page.evaluate(()=>S.paused),false);
      const hash=await page.evaluate(()=>encodeGarden());
      await page.mouse.click(width/2,height/2);
      assert.equal(await page.evaluate(()=>encodeGarden()),hash);
      await page.evaluate(()=>document.body.classList.remove('covered'));
      await page.click('#design');
      await capture('edit');
      await page.click('#design');
      await page.click('#more');
      await capture('more');
      await page.click('#gears');
      await page.click('#historyBtn');
      await page.click('#backGarden');
      assert.equal(await page.evaluate(()=>S.showGears),false);
      await page.evaluate(()=>{S.memory=42;writeHash()});
      await page.click('#browse');
      await page.click('[data-name="Lo Shu"]');
      await page.click('#restore');
      assert.equal(await page.evaluate(()=>S.memory),42);
      const cases=await page.evaluate(()=>playlist.map(g=>{
        chooseGarden(g);
        return [g.name,!!g.hash && encodeGarden()!==g.hash,ENG.filter(e=>!e.dying).length];
      }));
      assert.equal(cases.length,101);
      assert.equal(new Set(cases.map(([name])=>name)).size,cases.length);
      assert.deepEqual(cases.filter(([,changed,count])=>changed || !count),[]);
      await page.goto(url+'?garden=Cube'+hash);
      assert.equal(await page.evaluate(()=>playing.name),'Octahedron');
      assert.deepEqual(errors,[]);
      console.log(width,'passed');
      await page.close();
    }
  } finally {await browser.close();}
})();
