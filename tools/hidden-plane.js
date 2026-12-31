const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
const url=require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'../prototypes/hidden-plane.html')).href;
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.setViewport({width:390,height:844});await page.goto(url);
 assert.equal(await page.evaluate(()=>planes.length),30);
 const results=await page.evaluate(()=>planes.map((lines,i)=>{
  const twins=matches(5,i), other=twins.find(j=>i!==j);
  const flipped=lines.map(t=>[...t].map(c=>c==='5'?'6':c==='6'?'5':c).sort().join('')).sort();
  return [twins.length,flipped.join()===planes[other]?.join(),matches(6,i).join()===String(i)]
 }));
 for(const row of results)assert.deepEqual(row,[2,true,true]);
 await page.click('#go');
 await page.waitForFunction(()=>n===5&&!playing);
 assert.equal(await page.$eval('#matches',e=>e.textContent),'2 matches');
 const audio=await page.evaluate(async()=>{
  const a=ctx.createAnalyser();bus.connect(a);
  await new Promise(r=>setTimeout(r,120));const wave=new Float32Array(a.fftSize);a.getFloatTimeDomainData(wave);
  return Math.max(...wave.map(Math.abs))
 });
 assert(audio>0&&audio<1);
 const meter=()=>page.$$eval('#meter i',nodes=>nodes.map(e=>e.style.height));
 const before=await meter();
 await page.click('#b');assert.deepEqual(await meter(),before);
 if(process.env.CAPTURE)await page.screenshot({path:'/tmp/hidden-five.png',fullPage:true});
 await page.click('#go');await page.waitForFunction(()=>n===6&&!playing);
 assert.equal(await page.$eval('#matches',e=>e.textContent),'1 match');
 await page.click(await page.evaluate(()=>view?'#a':'#b'));
 assert.equal((await page.$$('#meter em')).length,8);
 for(const width of [320,390,728,1280]){
  await page.setViewport({width,height:844});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 await page.click('#go');assert.deepEqual(await meter(),before);
 for(const slot of [22,23]){
  await page.click('#s'+slot);await page.waitForFunction(()=>n===6&&!playing);
  assert.equal(await page.evaluate(()=>slots[order[5]]),slot);
  assert(await page.evaluate(()=>planes.every((_,i)=>matches(6,i).length===1)));
  assert.equal((await page.$$('#meter em')).length,8);
  await page.click('#go');
 }
 await page.click('#reset');await page.click('#sound');await page.click('#go');await page.click('#reset');
 await new Promise(r=>setTimeout(r,420));assert.equal(await page.evaluate(()=>n),0);
 assert.deepEqual(errors,[]);console.log('30 twin swaps and separations, playback, comparison, sizing, undo and reset passed. Audio peak sample',audio);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
