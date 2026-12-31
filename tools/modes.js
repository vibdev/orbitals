// Known spectra, nodal strikes, repeated eigenvalues and an actual audio tap.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage(), errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const hash='#g=84.0.0.0.0.86.1000000.4~4.0.1.1.3.86.0.10.20.400.500.0.0.24i12i6i.0.0.30000.4~3.0.1.1.3.86.0.10.20.600.500.0.1.36i12i6i.0.0.30000.4';
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?view=history&hear=modes'+hash);
    await page.click('#intro');
    console.log(await page.evaluate(hash=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      const close=(a,b)=>check(Math.abs(a-b)<1e-8,a+' != '+b);
      check(encodeGarden()===hash && S.eigen && !S.sympathy && !S.resonate,'Share');
      check(trace.layer==='modes' && monitor.modes.gain.value===1,'Solo');
      const pt=(x,y=0)=>({x,y,size:1});
      const line=[pt(0),pt(1),pt(2)];
      function test(points,s,expected) {
        const modes=gardenModes(points,s);
        check(modes.length===expected.length,'Mode count');
        modes.forEach(({ratio},i)=>close(ratio**2,expected[i]));
        if(modes.length) close(modes.reduce((a,m)=>a+m.weight**2,0),1);
        return modes;
      }
      test([pt(0),pt(2)],0,[]);
      test([pt(0),pt(1),pt(5)],0,[1,5]);
      test(line,0,[1,3,7]);
      test(line,1,[1,7]);
      const triangle=[pt(0),pt(1),pt(.5,Math.sqrt(.75))];
      close(test(triangle,0,[1,7])[1].weight**2,2/3);
      const dense=Array.from({length:10},(_,i)=>pt(Math.cos(i),Math.sin(2*i)));
      for(let s=0;s<dense.length;s++) {
        const modes=gardenModes(dense,s);
        for(const {ratio,shape} of modes) for(const [i,a] of dense.entries()) {
          const force=dense.reduce((sum,b,j)=>sum+4*coupling(a,b)*(shape[i]-shape[j]),shape[i]);
          close(force,ratio**2*shape[i]);
        }
        close(modes.reduce((sum,m)=>sum+m.weight**2,0),1);
      }
      const [a,b]=ENG;
      function strike() {
        a.soundHits([{key:M.key,x:0,y:0}],true,beatPos,1,AC.currentTime+.02,{});
        return a.attacks.at(-1).modes || [];
      }
      const heard=strike();
      close(heard[1],mtof(M.key)*Math.sqrt(5));
      b.x+=a.size;
      check(!strike().length,'Separated');
      $('#eigen').click(); b.x=a.x;
      check(!strike().length && !encodeGarden().includes('1000000.4~'),'Off');
      return heard;
    },hash));
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})();
