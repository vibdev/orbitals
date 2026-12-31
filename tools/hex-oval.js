const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewport({width:390,height:844});
  const open=async name=>{
    await page.goto((process.env.ORBITALS_URL||'file://'+require('path').resolve(__dirname,'../index.html'))+'?garden='+encodeURIComponent(name));
    await page.click('#intro');
    assert.equal(await page.evaluate(()=>playing.hash===encodeGarden()),true);
    if(process.env.CAPTURE)await page.screenshot({path:'/tmp/'+name+'.png'});
  };
  await open('Singing Hexagon');
  const data=await page.evaluate(()=>hexOrders.map(v=>[0,1,2].map(m=>hexReading(v,m).cents)));
  console.log(data);
  const pairs=[[7,-7],[-9,6],[-7,4],[4,-9],[6,-3],[-3,7]];
  data.forEach(([regular,grid,exact],i)=>{
    assert.ok(Math.abs(Math.abs(regular[0])-202.201)<.001);
    assert.ok(Math.abs(regular[0]+regular[1])<1e-7);
    assert.ok(Math.abs(Math.abs(grid[0]-grid[1])-Math.abs(pairs[i][0]-pairs[i][1])*100)<.396);
    exact.forEach((c,j)=>assert.ok(Math.abs(c-100*pairs[i][j])<.0001));
  });
  assert.equal(await page.$$eval('#invChoices select', els=>els.filter(e=>e.offsetWidth && e.getBoundingClientRect().right<=innerWidth).length),2);
  await page.select('#invChoices select','1');
  await page.click('#invChoices button:last-child');
  assert.equal(await page.evaluate(()=>inverse.blind),true);
  await page.click('#invChoices button');
  assert.equal(await page.evaluate(()=>inverse.blind),false);
  await open('One Reading');
  const gap=await page.evaluate(()=>inverse.gap);
  assert.ok(Math.abs(gap/2-.24543182094623717)<1e-9);
  await page.click('#invChoices button');
  assert.ok(await page.evaluate(()=>inverse.gap<1e-9));
  await page.click('#invChoices button:nth-of-type(2)');
  await page.click('#invChoices button:last-child');
  assert.ok(await page.evaluate(()=>inverse.zoom&&inverse.gap>.49));
  await page.evaluate(()=>{
    for(let t=0;t<=8;t+=.125){
      const a=ovalScan(1,t);
      for(const {v,g} of a.rows)if(Math.abs(v-railPrice(g,t))>1e-8)throw Error('rail');
    }
    const e=document.querySelectorAll('.ovalControl input')[2];
    e.value=.25;e.dispatchEvent(new Event('input'));
  });
  assert.equal(await page.$eval('#invTitle',e=>e.textContent),'Ambiguous reading');
  await open('The Disappearing Tritone');
  assert.deepEqual(await page.evaluate(()=>inverse.notes),[2,8,0,1]);
  await page.click('#invChoices button');
  assert.deepEqual(await page.evaluate(()=>inverse.notes),[2,8,0,-1]);
  await page.click('#invChoices button:last-child');
  assert.equal(await page.evaluate(()=>inverse.levels[3]),0);
  await page.click(await page.evaluate(()=>inverse.long?'#invChoices button:last-child':'#invChoices button'));
  assert.match(await page.$eval('#invTitle',e=>e.textContent),/^Correct/);
  await open('Sixty-Three');
  assert.deepEqual(await page.evaluate(()=>[inverse.a,inverse.delta]),[15,-3]);
  await page.click('#invChoices button:nth-of-type(2)');
  assert.deepEqual(await page.evaluate(()=>[inverse.a,inverse.delta]),[15,-29]);
  await page.click('#invChoices button');
  assert.equal(await page.evaluate(()=>inverse.delta),11);
  for(const gain of [1,26]){
    const widths=await page.evaluate(k=>worlds.map(g=>Math.abs(railPair(g,k).delta)),gain);
    assert.equal(new Set(widths).size,30);
    assert.ok(widths.every(d=>Number.isInteger(d)&&d<=31));
  }
  await page.click('#invChoices button:last-child');
  await page.click(await page.evaluate(()=>inverse.delta===-3?'#invChoices button':'#invChoices button:last-child'));
  assert.match(await page.$eval('#invTitle',e=>e.textContent),/^Correct/);
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
