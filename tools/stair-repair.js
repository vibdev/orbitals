const assert=require('node:assert/strict');
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');

// Every labelling of the seven nonzero binary vectors gives a plane.
// Deduplicate by its table of third pens, independent of the chosen basis.
function completions(rows){
  const planes=new Map();
  function visit(p){
    if(p.length<7){
      for(let j=1;j<=7;j++)if(!p.includes(j))visit([...p,j]);
      return;
    }
    if(rows.some(row=>row.reduce((x,j)=>x^p[j],0)))return;
    const third=(a,b)=>1+p.indexOf(a^b);
    planes.set(p.flatMap(a=>p.map(b=>third(a,b))).join(),third(p[0],p[2]));
  }
  visit([]);
  return [...planes.values()].sort();
}

(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.setViewport({width:375,height:667,isMobile:true,hasTouch:true});
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=The%20Staircase');
    await page.tap('#intro');
    await page.waitForFunction(()=>fieldMode===53&&beatPos>.6,{timeout:5000});
    async function tap(name){
      for(const b of await page.$$('#invChoices button')){
        if(await b.evaluate(el=>el.textContent)===name)return b.tap();
      }
      assert.fail('Missing '+name);
    }
    const score=()=>page.evaluate(()=>inverse.score);
    const original=await score();
    await tap('Break the instrument');
    await page.waitForFunction(()=>inverse.repair&&beatPos>5.6,{timeout:9000});
    assert.deepEqual(await page.evaluate(()=>inverse.levels),[1,1,1,1,0,0]);
    assert.deepEqual((await score()).slice(4),[[],[]]);
    assert.deepEqual(completions(await score()),[4,5]);
    assert.ok(await page.$eval('#invPanel',el=>el.scrollWidth<=el.clientWidth));
    for(const [name,expected] of [['4·5·6',[4,5]],['1·6·7',[4,5]],['1·3·5',[5]]]){
      await tap(name);
      const rows=await score();
      assert.deepEqual(rows[4],rows[5]);
      assert.equal(rows[4].map(j=>j+1).join('·'),name);
      assert.deepEqual(completions(rows),expected);
      assert.ok((await page.$eval('#invTitle',el=>el.textContent)).includes(expected.length+' plane'));
    }
    await tap('Break again');
    assert.deepEqual(completions(await score()),[4,5]);
    await tap('Back to staircase');
    assert.deepEqual(await score(),original);
    await tap('6 copies');
    await tap('Meet at one pen');
    const alternate=await score();
    await tap('Break the instrument');
    await tap('Back to staircase');
    assert.deepEqual(await score(),alternate);
    assert.deepEqual(errors,[]);
    console.log('Staircase repair passed on mobile.');
  }finally{await browser.close()}
})();
