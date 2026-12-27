const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage();
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=Cube');
    const result=await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      const run=fps=>{
        restart();
        const rings=ENG.filter(e=>e.weave?.orbit && !e.dying);
        for(let i=0;i<=32*fps;i++){
          beatPos=i/fps; dBeat=i ? 1/fps : 0;
          for(const e of rings) e.t=beatPos*e.rate;
          trackWindings(rings);
          for(const pair of rings[0].resonators) windingAt(pair,beatPos+.18);
        }
        const links=[];
        for(const [i,e] of rings.entries()) for(const pair of e.resonators) {
          if(e!==pair.a) continue;
          const j=rings.indexOf(pair.b);
          const expected=Number([1,2,4].includes(i^j));
          check(Math.abs(pair.turns-expected)<1e-6,'Incorrect winding '+i+' '+j);
          if(expected) links.push([i,j]);
        }
        return links.length;
      };
      const counts=[run(19),run(60)];
      const e=ENG[0]; e.env=1; e.draw(); e.mark([{x:0,y:0,sector:0}],true,1);
      const ink=art.toDataURL();
      $('#gears').click();
      check(getComputedStyle(marks).display==='none','Marks still visible');
      check(ink===art.toDataURL(),'Toggle destroyed pen strokes');
      $('#gears').click();
      check(getComputedStyle(marks).display!=='none','Marks missing');
      restart();trackWindings(ENG);
      check(ENG.every(e=>e.resonators.every(p=>p.turns===0)),'Restart retained winding');
      loadGarden(GARDENS.find(g=>g.name==='Borromean'));
      function braid(fps,reverse=false) {
        restart();
        const moving=ENG.filter(e=>!e.dying && e.weave?.orbit);
        for(let i=0;i<=32*fps;i++) {
          beatPos=i/fps; dBeat=i ? 1/fps : 0;
          for(const e of moving) e.t=e.rate*beatPos;
          trackWindings(reverse ? [...moving].reverse() : moving);
          const trio=moving[0].triangles[0];
          triangleAt(trio,beatPos+.18);
          if(i===24*fps) check(triangleAt(trio,beatPos)===0,'Premature resonance');
        }
        check(moving.every(e=>e.resonators.every(p=>Math.abs(p.turns)<1e-7)),'Pair winding remains');
        const trio=moving[0].triangles[0];
        check(triangleAt(trio,32)===1,'Lost commutator');
        check(triangleAt(trio,64)===2 && trio.twiceArea===2,'Lookahead mutated memory');
        // Traverse the very same samples backwards. Every crossing cancels.
        for(let i=2047;i>=0;i--) sampleTriangle(trio,...moving.map(e=>centreAt(e,i/64)));
        check(!trio.u && !trio.v && !trio.twiceArea,'Retracing left a tail');
      }
      braid(19); braid(60,true);
      const mirror={u:0,v:0,twiceArea:0,y:null};
      // Trace the same letters in reverse order to reverse the area.
      const path=[[2,-1],[2,1],[.5,1],[.5,-1],[-1,-1],[-1,1],[2,1],[2,-1],[.5,-1],[.5,1],[-1,1],[-1,-1]];
      for(const [x,y] of path) crossRay(mirror,x,y);
      check(!mirror.u && !mirror.v && mirror.twiceArea===2,'Ordered crossing sign');
      const backward={u:0,v:0,twiceArea:0,y:null};
      for(const [x,y] of path.reverse()) crossRay(backward,x,y);
      check(!backward.u && !backward.v && backward.twiceArea===-2,'Reversed sign');
      // A collision destroys the reference frame.
      sampleTriangle(mirror,{x:1,y:2},{x:1,y:2},{x:3,y:4});
      check(mirror.y===null && !mirror.twiceArea && !mirror.u && !mirror.v,'Collision');
      return counts;
    });
    assert.deepEqual(result,[12,12]);
    console.log('Cube, Borromean, reverse traversal, collision and gear visibility passed');
  } finally {await browser.close();}
})();
