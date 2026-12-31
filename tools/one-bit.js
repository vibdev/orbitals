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
    await page.goto(url+'?garden=One%20Bit%20Left');
    await page.click('#intro');
    await page.waitForFunction(()=>fieldMode===59&&beatPos>.6,{timeout:5000});
    const click=name=>page.evaluate(name=>[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===name).click(),name);
    const state=()=>page.evaluate(()=>[inverse.links,inverse.marks,document.querySelector('#invTitle').textContent]);
    assert.deepEqual((await state())[0],[true,true,false]);
    await click('Count 4s mod 2');
    assert.match((await state())[2],/cleared/);
    await click('Next →');
    assert.deepEqual((await state())[0],[true,true,true]);
    for(let i=0;i<8;i++){
      const bits=[i&1,(i>>1)&1,i>>2];
      for(let j=0;j<3;j++){
        const old=(await state())[1][j];
        if(old!==bits[j])await click('ABC'[j]+' · '+old);
      }
      const [,marks,title]=await state();
      assert.deepEqual(marks,bits);
      assert.match(title,/still match/);
    }
    await click('Next →');
    await click('Rank parity');
    assert.deepEqual((await state())[0],[true,true,false]);
    assert.match((await state())[2],/cleared/);
    await click('Next →');
    await click('4s + 32s mod 3');
    assert.match((await state())[2],/cleared/);
    await page.goto(url+'?garden=One%20Bit%20Left&movement=last-pair');
    await page.click('#intro');
    for(const name of ['SW ×4 · 1S − 6O','SW ×8 · 1S − 6O','SW ×4 · 1S − 8S']){
      await click(name);
      assert.equal(await page.evaluate(()=>inverse.gap>0),name.endsWith('8S'));
    }
    assert.ok(Math.abs(await page.evaluate(()=>inverse.gap)-.0006374104715977)<1e-12);
    await page.goto(url+'?garden=The%20Broken%20Conductor');
    assert.equal(await page.evaluate(()=>fieldMode),58);
    assert.deepEqual(errors,[]);
    console.log('One Bit Left passed all five movements and both garden links');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
