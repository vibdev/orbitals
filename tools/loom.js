// Exercise both strike modes and capture the pitches at the synth boundary.
const puppeteer = require('puppeteer-core');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const original = '#g=82.0.0.0.0.94.1600000~0.0.1.1.3.90.0.12.32.500.500.0.0.9i6i3i.0.0.30000.4.m23z0z1z1z8zae3z15c6z2b8cz5718zae30z15c60z2b8c0z57180zae300z15c600z2b8c00z571800';
(async () => {
  const browser = await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {

    const quartet='#g=88.0.0.0.0.89.1600000~0.0.1.2.3.69.8.11.28.500.427.0.0.12i6i3i.6050000.0.30000.8.ms23z0z1z1z8zae3z15c6z2b8cz5718zae30z15c60z2b8c0z57180zae300z15c600z2b8c00z571800~1.0.1.1.3.81.5.10.23.175.554.0.1.24i8i4i.1570796.0.30000.4~4.0.1.1.3.78.5.9.19.815.456.0.1.18i8i4i.0.0.30000.12.m23z0z0z0z4z2940~5.0.1.1.3.85.0.10.15.605.728.0.0.18i8i4i.0.0.30000.4.1.0.20000010100000000000200000032000102010201020102000000000000000000000000000000000.14';
    for (const garden of process.argv[2] ? [process.argv[2]] : [original,original.replace('.m23','.ms23'),quartet]) {
      const page = await browser.newPage();
      await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+garden);
      console.log(await page.evaluate(hash=>{
        function check(ok,msg) { if (!ok) throw Error(msg); }
        const e=ENG.find(x=>x.weave && !x.dying);
        check(encodeGarden()===hash,encodeGarden());
        Object.assign(D,e.design()); syncTop();
        $('#loom').click();
        check($('#punch').children.length===23,'Editor lost points');
        for (const id of ['#operation','#advance']) check($(id).offsetWidth>0,'Hidden menu '+id);
        $('#offLoom').click();
        $('#loom').click();
        $('#removePlate').click();
        $('#holes').value=23; $('#hub').click();
        $('#weight').value=8; $('#weight').dispatchEvent(new Event('change',{bubbles:true}));
        for(let i=0;i<23;i++) {
          const b=$('#punch').children[i];
          if ((b.getAttribute('aria-pressed')==='true')!==[0,1,5,6,7,9,11].includes(i)) b.click();
        }
        for(let i=1;i<12;i++) $('#copyPlate').click();
        $('#strikeMode').selectedIndex=+e.weave.spokes;
        $('#strikeMode').dispatchEvent(new Event('change',{bubbles:true}));
        $('#useLoom').click();
        check(D.loom===e.loom,'Editor changed plates');
        check(makeWeave('m4z0z0z0z0z3z6').mask===5,'XOR');
        check(makeWeave('m4z1z0z0z0z3z6').mask===7,'Union');
        check(makeWeave('m4z2z0z0z0z3z6').mask===2,'Intersection');
        check(makeWeave('m4z0z1z1z3z3z6').empty,'Impossible count');
        check(!readLoom('m4z0z1z0z0z10'),'Out of bounds');
        restart();
        const ref=makeWeave(e.loom);
        const pitches=[], seen=new Set(), times=[];
        const spokes=e.weave.spokes;
        if (spokes) {
          const trigger=e.trigger.bind(e);
          e.trigger=(q,off,outer,hits)=>{
            for(const hit of hits) {
              if(hit.node===e.weave.n) {
                const r=Math.hypot(...q);
                for(const d of [-.0001,.0001]) check(Math.hypot(...e.pointAtOffset(off+d))>=r,'Hub away from minimum');
              } else {
                const [x,y]=e.weave.points[hit.node];
                check(Math.abs(x*hit.y-y*hit.x)<e.rMax*1e-5 && x*hit.x+y*hit.y>0,'Missed ray');
              }
            }
            trigger(q,off,outer,hits);
          };
        }
        AC={currentTime:0}; clockSrc=1; T0=1; S.sound=true; e.env=1;
        SYN.kalimba=(t,f,v)=>{
          if(pitches.length===6072) return;
          const beat=(t-T0)/spb();
          check(v>0 && (spokes ? beat>=(times.at(-1) || 0) : Math.abs(beat-(pitches.length+1)/2)<.002),'Mistimed or silent strike '+pitches.length);
          times.push(beat);
          pitches.push(Math.round(69+12*Math.log2(f/440)));
        };
        for(let i=0;i<=759*16*20 && pitches.length<6072;i++) {
          beatPos=i/20; e.t=warpL(e,beatPos)*e.rate; e.penPh=e.phase0+e.t*e.penRate; e.rot=e.rot0+e.t*e.rotRate;
          e.listen(); vq.length=0;
        }
        check(pitches.length===759*8 && new Set(pitches).size===24,'Pitch count '+pitches.length);
        for(let i=0;i<pitches.length;i+=8) {
          const notes=pitches.slice(i,i+8).sort((a,b)=>a-b);
          const expected=ref.points.map((_,j)=>j).filter(j=>ref.mask & (1<<j))
            .map(j=>loomPitch(ref,j)).sort((a,b)=>a-b);
          check(expected.join()===notes.join(), 'Wrong set at strike '+i);
          nextWeave(ref);
          check(new Set(notes).size===8,'Duplicate note');
          for(let m=0;m<256;m++) {
            const subset=notes.filter((_,j)=>m & (1<<j));
            if(subset.length!==5) continue;
            const key=subset.join();
            check(!seen.has(key),'Repeated subset '+key);
            seen.add(key);
          }
        }
        check(seen.size===42504,'Missing subsets');
        // A half-size gear with the pen on its edge traces a diameter.
        // Passing through the axle cannot strike the perpendicular spoke.
        const line=new Machine(0,0,{...e.design(),ring:72,count:1,spin:0,sym:1,
          pen:1,wobble:0,bearing:0,gears:[{teeth:36,out:false}],loom:'ms4z0z0z0z0z2'});
        line.trigger=()=>{throw Error('Played unreachable spoke');};
        scanSpokes(line,TAU);
        check(line.weave.remaining===2,'Lost unreachable spoke');
        if(spokes) check(new Set(times.slice(1).map((t,i)=>Math.round(100*(t-times[i])))).size>8,'Uniform rhythm');
        return {spokes,beats:times.at(-1),notes:pitches.length,quintets:seen.size,first:pitches.slice(0,8)};
      },garden));
      await page.close();
    }
  } finally { await browser.close(); }
})();
