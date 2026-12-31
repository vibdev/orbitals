const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewport({width:390,height:844});
  for(const name of ['The False Witness','Indistinguishable','Thirty Worlds']){
   await page.goto((process.env.ORBITALS_URL||'file://'+require('path').resolve(__dirname,'../index.html'))+'?garden='+encodeURIComponent(name));
   await page.click('#intro');
   assert.equal(await page.evaluate(()=>playing.hash===encodeGarden()),true);
   if(name==='Thirty Worlds'){
    const initial=await page.evaluate(()=>inverse.hz);
    await page.click('#invChoices button');
    assert.deepEqual(await page.evaluate(()=>inverse.hz),initial);
    await page.click('#invChoices button:nth-of-type(2)');
   }else await page.click('#invChoices button');
   if(process.env.CAPTURE)await page.screenshot({path:'/tmp/'+name+'.png'});
   if(name==='The False Witness'){
    assert.equal(await page.evaluate(()=>inverse.hz===inverse.fit.hz),true);
    if(name==='Thirty Worlds'){
    const initial=await page.evaluate(()=>inverse.hz);
    await page.click('#invChoices button');
    assert.deepEqual(await page.evaluate(()=>inverse.hz),initial);
    await page.click('#invChoices button:nth-of-type(2)');
   }else await page.click('#invChoices button');
    assert.equal(await page.evaluate(()=>inverse.hz===inverse.heard),true);
    await page.click('#invAgain');
   }else if(name==='Indistinguishable'){
    assert.equal(await page.evaluate(()=>inverse.levels[1]===0&&Math.abs((inverse.levels[5]/2.9)**2-.0424052)<1e-6),true);
   }else{
    assert.equal(await page.evaluate(()=>railMatches(inverse.prices,.5).length),1);
    await page.click('#invChoices button:last-child');
    assert.equal(await page.evaluate(()=>inverse.hz.length),4);
    await page.select('#invChoices select','0');
   }
   await page.click('#invReplay');
   console.log(name,'passed');
  }
  console.log(await page.evaluate(()=>{
   function check(ok,msg){if(!ok)throw Error(msg)}
   let repairs=0,readings=0;
   for(const [name,row] of Object.entries(repairBank))for(let i=0;i<5;i++)for(const off of [-400,-200,200,400]){
    const ideal=row.map(x=>283*2**(1.07*x/1200)),heard=ideal.slice();
    heard[i]*=2**(off/1200);
    const fit=repairFive(heard);
    check(fit?.name===name&&fit.omit===i&&Math.abs(fit.hz[i]-ideal[i])<1e-6,name+' '+i);
    repairs++;
   }
   for(let k=0;k<160;k++){
    const a=middleEnergy(twinTips(false,k/10,0)),b=middleEnergy(twinTips(true,k/10,0));
    check(a.every((v,j)=>Math.abs(v-b[j])<1e-12),'twins');
   }
   check(worlds.length===30,'count');
   for(const g of worlds){
    const read=t=>railPrice(g,t);
    const half=railProbe(read,.5);
    check(railMatches(half.prices,.5)[0]===g&&railMatches(half.prices,.5).length===1,'half');
    for(let k=0;k<128;k++){
     const times=[],s=railProbe(t=>{times.push(t);return read(t+k/8)},null);
     const a=railMatches(s.prices,null);
     check(times.length===4&&a.length===1&&a[0]===g,'phase '+k+' '+g);
     readings++;
    }
   }
   return {repairs,readings};
  }));
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
