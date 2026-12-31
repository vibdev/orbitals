const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const url=process.env.ORBITALS_URL || pathToFileURL(path.resolve(__dirname,'../index.html')).href;
    await page.goto(url+'?garden=The%20Middle%20Pen&view=history&hear=fields');
    await page.click('#intro');
    const result=await page.evaluate(()=>{
      const check=(v,msg)=>{if(!v)throw Error(msg)};
      check(trace.layer==='fields' && monitor.fields.gain.value===1,'Monitor');
      restart();
      const missing=[[],[],[]];
      for(let i=0;i<16;i++) {
        const {energy}=fieldFrame(i);
        check(Math.abs(energy.reduce((a,b)=>a+b)-1)<1e-10,'Energy');
        energy.forEach((v,j)=>{if(v<1e-12) missing[j].push(i);else check(v>.04,'Weak contact')});
      }
      for(const mode of [2,3,7,5]) {
        setFields(mode);
        check(fieldFrame(0).energy.every((v,i)=>primeAxes[i]===mode?v>0:v===0),'Selector');
        const h=encodeGarden();
        decodeGarden(h);
        check(fieldMode===mode && encodeGarden()===h,'Link');
      }
      chooseGarden(GARDENS.find(g=>g.name==='Crossing Pairs'));
      const gaps=Array.from({length:7},(_,i)=>fieldFrame(i).energy[0]);
      const line=(...xs)=>crossingEnergy(xs.map(x=>({x,y:0})));
      check(line(0,1,1,2)===0 && line(0,4,1,2)===0 && line(0,0,0,0)===0,'Touch and overlap');
      check(Math.abs(line(0,1,2,3)-1/3)<1e-10,'Separated');
      return {missing,gaps};
    });
    console.log(result);
    assert.deepEqual(result.missing,[[7,9],[1,3,13,15],[5,11]]);
    assert.deepEqual(result.gaps.map(v=>v<1e-12),[false,false,false,false,false,true,false]);
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
