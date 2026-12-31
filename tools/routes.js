// Confirm equal endpoints, invariant norm and order-dependent transport.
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
    for(const name of ['Möbius','A then B','B then A','Sixty','Sixty Reversed']) {
      await page.goto(url+'?garden='+encodeURIComponent(name)+'&view=history&hear=phase');
      await page.click('#intro');
      console.log(name,await page.evaluate(name=>{
        const check=(ok,msg)=>{if(!ok) throw Error(msg);};
        check(encodeGarden()===GARDENS.find(g=>g.name===name).hash,'Share');
        check(trace.layer==='phase' && monitor.phase.gain.value===1,'Probe solo');
        if(name==='Möbius') {
          let state;
          for(let i=0;i<=512;i++) state=transportMode(ENG.map(e=>centreAt(e,i/64)),state);
          check(state.overlap<-.99999,'Möbius sign'); return state.overlap;
        }
        const hub=routeHub(),L=loopLength(hub),start=loopPoint(hub,0);
        if(name.startsWith('Sixty')) {
          const end=routeAt(2*L),lane=S.route===1 ? 2 : 4;
          check(Math.abs(end.x[lane]+1)<1e-10,'Signed endpoint');
          const generators=[];
          for(const order of [1,2]) {
            setRoute(order);
            const axes=[0,2,3,4,5];
            let basis=axes.map(i=>end.x.map((_,j)=>+(i===j)));
            let {c}=routeAt(0);
            for(let i=1;i<=512;i++) {
              const next=routeAt(i*L/512).c;
              check(next.filter(x=>x>0).length<=2,'Three simultaneous contacts');
              basis=basis.map(v=>carryVector(v,c,next));
              c=next;
            }
            generators.push(basis.map(v=>{
              const i=axes.findIndex(j=>Math.abs(v[j])>1-1e-10);
              check(i>=0,'Expected signed permutation');
              return Math.sign(v[axes[i]])*(i+1);
            }));
          }
          const group=[[1,2,3,4,5]], seen=new Set([group[0].join()]);
          for(const p of group) for(const g of generators) {
            const q=p.map(i=>Math.sign(i)*g[Math.abs(i)-1]);
            if(!seen.has(q.join())) {group.push(q); seen.add(q.join());}
            check(group.length<=60,'Unexpected group');
          }
          check(group.length===60,'Missing rotations');
          return {order:group.length,hz:meshHz(end.fixed[lane],1)};
        }
        for(const t of [L,2*L,2.5*L,3*L]) {
          const p=centreAt(hub,t);
          check(Math.hypot(start.x-p.x,start.y-p.y)<1e-6,'Open path');
        }
        let {x,c}=routeAt(0);
        for(let i=1;i<=2048;i++) {
          const s=routeAt(i*L/1024);
          check(Math.abs(inner(s.c,s.x))<1e-10,'Escaped null space');
          check(Math.abs(inner(s.x,s.x)-1)<1e-10,'Norm drift');
          x=carryVector(x,c,s.c); c=s.c;
        }
        const end=routeAt(2*L), lane=name==='A then B'?2:3;
        check(Math.hypot(...x.map((v,i)=>v-end.x[i]))<.001,'Resolution');
        check(end.x[lane]**2>.99,'Dominant receiver');
        check(inner(end.x,routeAt(2.5*L).x)>.99999,'Changed at rest');
        const hz=meshHz(end.fixed[lane],1);
        if(S.route===1) {
          $('#route').click();
          check(encodeGarden()===GARDENS.find(g=>g.name==='B then A').hash,'Swap '+encodeGarden());
          check(Math.abs(inner(end.x,routeAt(2*L).x))<.1,'Order commuted');
        }
        return {hz,share:end.x[lane]**2};
      },name));
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})();
