// Compare closed paths around and outside the equal-coupling degeneracy.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage(), errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const url=process.env.ORBITALS_URL || pathToFileURL(path.resolve(__dirname,'../index.html')).href;
    for(const name of ['Half Turn','Outside']) {
      await page.goto(url+'?garden='+encodeURIComponent(name)+'&view=history&hear=phase');
      await page.click('#intro');
      await page.waitForFunction(()=>probeTone && probeState,{timeout:4000});
      console.log(name,await page.evaluate(name=>{
        const check=(ok,msg)=>{if(!ok) throw Error(msg);};
        check(encodeGarden()===GARDENS.find(g=>g.name===name).hash,'Share');
        check(trace.layer==='phase' && monitor.phase.gain.value===1,'Solo');
        const pt=(x,y)=>({x,y,size:1});
        check(!transportMode([pt(0,0),pt(1,0),pt(.5,Math.sqrt(.75))],null),'Degeneracy');
        const result=[];
        for(const fps of [19,60]) for(const direction of [1,-1]) {
          restart();
          let state=null,gap=Infinity;
          const initial=ENG.map(e=>centreAt(e,0));
          for(let i=0;i<=16*fps;i++) {
            const points=ENG.map(e=>centreAt(e,direction*i/fps));
            state=transportMode(points,state);
            check(state,'Unresolved mode');
            gap=Math.min(gap,state.gap);
            if(i && i%(8*fps)===0) {
              check(points.every((p,j)=>Math.hypot(p.x-initial[j].x,p.y-initial[j].y)<1e-6),'Open path');
              const expected=name==='Half Turn' && i===8*fps ? -1 : 1;
              check(Math.abs(state.overlap-expected)<1e-9,'Overlap '+state.overlap);
            }
          }
          result.push(gap);
        }
        $('#eigen').click(); check(!S.probe && !probeTone,'Off');
        return {minGap:Math.min(...result)};
      },name));
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})();
