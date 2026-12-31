// E8 root system, Coxeter projection, and one complete traversal in the player.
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
    await page.goto(url+'?garden='+encodeURIComponent('Desargues’ Bells'));
    assert.equal(await page.evaluate(()=>S.waves && ENG.length===10 && encodeGarden()===GARDENS.find(g=>g.name==='Desargues’ Bells').hash),true);
    await page.goto(url+'?garden=E%E2%82%88&view=history&hear=roots');
    await page.click('#intro');
    console.log(await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      check(encodeGarden()===GARDENS.find(g=>g.name==='E₈').hash,'Share');
      check(trace.layer==='roots' && monitor.roots.gain.value===1,'Solo');
      const {points,orbits,sum}=e8;
      check(new Set(points.map(p=>p.r.join())).size===240,'Distinct roots');
      check(orbits.length===8 && orbits.every(o=>o.length===30),'Coxeter orbits');
      let pairs=0;
      for(const o of orbits) for(const [i,p] of o.entries()) {
        check(inner(p.r,p.r)===8 && p.near.length===56,'Norm or neighbours');
        const next=o[(i+1)%30], a=TAU/30;
        check(Math.hypot(p.x*Math.cos(a)-p.y*Math.sin(a)-next.x,p.x*Math.sin(a)+p.y*Math.cos(a)-next.y)<1e-9,'Plane rotation');
        for(const q of points) {
          const s=sum(p,q);
          check(!!s===(inner(p.r,q.r)===-4),'Sum incidence');
          if(s) {
            pairs++;
            check(Math.hypot(s.x-p.x-q.x,s.y-p.y-q.y)<1e-9,'Projected sum');
          }
        }
      }
      function run(fps) {
        restart();
        const hits=[],replies=[];
        const previous=listenRoots;
        listenRoots=()=>{
          for(const {p,beat} of rootQueue) hits.push([beat.toFixed(5),points.indexOf(p)]);
          previous();
        };
        const old=ringMode;
        ringMode=(out,t,hz)=>replies.push(hz);
        for(const e of ENG) SYN[e.voice]=()=>{};
        for(let i=0;i<120*fps;i++) {
          beatPos=i/fps;dBeat=i?1/fps:0;
          for(const e of ENG) {
            e.update(spb()/fps);e.t=beatPos*e.rate;e.rot=e.rot0+e.t*e.rotRate;e.penPh=e.phase0+e.t*e.penRate;
          }
          listenGarden();vq.length=0;
        }
        ringMode=old;listenRoots=previous;
        const first=hits.filter(([b])=>+b<120);
        check(first.length===240 && new Set(first.map(h=>h[1])).size===240,'Coverage');
        check(replies.length>0,'No replies');
        return {first:first.sort(),replies};
      }
      const a=run(60),b=run(19);
      check(JSON.stringify(a.first)===JSON.stringify(b.first),'Attack timing');
      check(a.replies.every((f,i)=>f===b.replies[i]),'Reply timing');
      return {pairs:pairs/2,attacks:a.first.length,replies:a.replies.length};
    }));
    await page.goto(url+'?garden=Twin%20Squares');
    console.log(await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      check(encodeGarden()===GARDENS.find(g=>g.name==='Twin Squares').hash,'Delegate share');
      const clockwise=[0,3,5,4,7,6,2,1].map(i=>ENG[i]);
      const direct=new Set(),answers=new Set();
      restart();
      for(let t=0;t<30;t++) {
        const roots=clockwise.map(e=>{
          const w=e.weave;
          advanceCells(w,t);
          const slot=Math.log2(w.bits), p=toothRoot(e,t,slot);
          check(Number.isInteger(slot),'Expected one hit');
          if(t>=15) check(inner(p.r,toothRoot(e,t-15,slot).r)===-8,'Antipode');
          rootQueue.push({e,p,beat:4*(t+slot/w.slots),vel:1});
          direct.add(p);
          return p;
        });
        const sums=roots.map((p,i)=>e8.sum(p,roots[(i+1)%8]));
        for(let i=0;i<8;i++) for(let j=0;j<i;j++) {
          const d=Math.min(i-j,8-i+j);
          check(inner(roots[i].r,roots[j].r)===(d===1?-4:0),'Input cycle');
          check(inner(sums[i].r,sums[j].r)===(d===2?-4:0),'Reply squares');
        }
        listenRoots();
        for(const event of vq.splice(0)) event.fn();
        const replies=rootLights.splice(0).filter(x=>!x.e);
        check(replies.length===8 && sums.every(p=>replies.some(r=>r.p===p)),'Scheduled replies');
        for(const {p} of replies) answers.add(p);
      }
      check(direct.size===240 && answers.size===240,'Double coverage');
      return {direct:direct.size,answers:answers.size};
    }));
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})();
