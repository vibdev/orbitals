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
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=The%20Staircase');
    await page.click('#intro');
    const click=name=>page.evaluate(name=>[...document.querySelectorAll('#invChoices button')].find(b=>b.textContent===name).click(),name);
    await page.waitForFunction(()=>fieldMode===53&&beatPos>.6,{timeout:4000});
    const score=()=>page.evaluate(()=>inverse.score);
    const words=await score();
    assert.equal(words.length,3);
    await click('4 copies');
    const [ref,...rows]=await score();
    const xor=(a,b)=>[0,1,2,3,4,5,6].filter(j=>a.includes(j)!==b.includes(j));
    assert.deepEqual(rows.map(s=>xor(s,ref)),words);
    await click('Subtract reference');
    assert.deepEqual(await score(),words);
    await click('5 copies');
    assert.deepEqual((await score()).map(s=>s.length),[3,3,3,3,1]);
    await click('6 copies');
    function fits(rows){
      const families=new Set();
      function permute(p){
        if(p.length<7){
          for(let i=1;i<=7;i++)if(!p.includes(i))permute([...p,i]);
          return;
        }
        if(!rows.every(s=>s.reduce((x,i)=>x^p[i],0)===0))return;
        families.add(p.flatMap((a,i)=>p.map(b=>p.indexOf(a^b))).join());
      }
      permute([]);
      return families.size;
    }
    assert.equal(fits(await score()),1);
    await click('Meet at one pen');
    assert.equal(fits(await score()),2);
    await click('Make a triangle');
    await page.waitForFunction(()=>beatPos>5.6,{timeout:8000});
    assert.deepEqual(errors,[]);
    console.log('Staircase passed. Six copies leave one or two planes as selected.');
  }finally{await browser.close()}
})();
