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
    await page.goto(url+'?garden=Icosians&view=history&hear=roots');
    await page.click('#intro');
    console.log(await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      check(S.ico && S.roots && trace.layer==='roots','Solo');
      check(encodeGarden()===GARDENS.find(g=>g.name==='Icosians').hash,'Share');
      const phi=(1+Math.sqrt(5))/2, dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
      for(const outer of [false,true]) {
        const shell=e8.points.filter(p=>p.outer===outer);
        check(shell.length===120,'Shell size');
        let ordered=0;
        for(const p of shell) {
          check(Math.abs(Math.hypot(...p.u)-(outer ? 1 : 1/phi))<1e-9,'Radius');
          check(p.edges.length===12 && p.q.length===4,'Edges and frame');
          for(const a of p.edges) for(const b of p.edges) if(a.edges.includes(b))
            for(const c of p.edges) if(a.edges.includes(c) && b.edges.includes(c)) ordered++;
        }
        check(ordered/24===600,'Tetrahedra');
      }
      const vertices=e8.points.filter(p=>p.outer);
      let commuting=0, split=0;
      for(const a of vertices) for(const b of vertices) {
        const [ab,ba]=rootAnswers(a,b);
        check(ab.outer && !ba.outer,'Product shells');
        check(dist(ab.q,multiply(a.q,b.q))<1e-9 && dist(ba.q,multiply(b.q,a.q))<1e-9,'Closure');
        if(dist(ab.q,ba.q)<1e-9) commuting++;
        if(rootPitch(ab,17)!==rootPitch(ba,17)) split++;
      }
      check(commuting===1080 && split>7200,'Order and audible separation');
      const [a,b]=vertices, [ab,ba]=rootAnswers(a,b);
      clearRoots(); vq.length=0;
      rootQueue.push({p:a,beat:0,vel:1},{p:a,beat:2,vel:1},{p:b,beat:2.5,vel:1});
      listenRoots();
      for(const event of vq.splice(0)) event.fn();
      check(rootLights.length===5 && rootLights[2].p===ab && rootLights[3].p===ba,'Scheduled products');
      $('#ico').click();
      check(!S.ico && S.roots && !rootTail.length && rootView(a,0)===a,'Restore E8');
      return {commuting,split};
    }));
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})();
