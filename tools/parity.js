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
    for(const name of ['Parity Duet','Successive Reads']) {
      await page.goto(url+'?garden='+encodeURIComponent(name)+'&view=history&hear=fields');
      await page.click('#intro');
      console.log(await page.evaluate(name=>{
        const check=(v,msg)=>{if(!v)throw Error(msg)};
        const near=(a,b)=>Math.abs(a-b)<1e-10;
        check(playing.name===name && encodeGarden()===playing.hash,'Share');
        const combined=name==='Successive Reads';
        check(fieldMode===(combined?15:14) && trace.layer==='fields','Layer');
        const e=readLeader(),counts=[];
        for(let turn=0;turn<5;turn++) {
          let sounding=0;
          for(let slot=0;slot<16;slot++) {
            for(const reach of [1,2,4]) {
              for(let order=0;order<3;order++) {
                const f=parityRead(slot,turn,e.rot0,reach,order,combined);
                const u=f.slope-2, pos=x=>Math.max(0,x);
                const total=f.energy.reduce((a,b)=>a+b,0);
                const expected=f.active ? pos(f.width-reach*pos(u))+pos(f.width-reach*pos(1-u)) : 0;
                check(near(total,expected),'Conservation');
                check(f.energy[readOrders[order][2]]===0,'Third read');
                if(!order && !combined) {
                  check(near(f.energy[3],pos(1-reach*Math.min(u,1-u))),'Parity');
                  check(near(f.energy[1],pos(1-reach*Math.max(u,1-u))),'X');
                  if(reach===4)check((total>0)===[0,1,7,8,9,15].includes(slot),'Reach four');
                  if(reach===2)check((total===0)===[4,12].includes(slot),'Reach two');
                }
                if(!order && reach===1 && total>0) sounding++;
              }
            }
          }
          counts.push(sounding);
        }
        check(counts.join()===(combined?'1,4,9,13,14':'16,16,16,16,16'),'Sounding teeth '+counts);
        if(combined) {
          const audible=(i,t,b)=>parityRead(i,t,b,2,0,true).energy.some(x=>x>1e-12);
          const turns=Array.from({length:5},(_,t)=>smithOrders.filter((_,i)=>audible(i,t,e.rot0)).length);
          check(turns.join()==='0,2,7,11,12','Cardinal bearing after decode '+turns);
          check(audible(0,0,1.570797),'One microradian detuning');
          for(const slope of [2-3/2048,3+3/2048]) {
            const bearing=Math.PI*(slope-1.875)/1.25;
            const f=parityRead(0,0,bearing,1,2,true);
            check(near(f.width,.5) && near(f.energy[slope<2?3:2],.5),'Aperture shoulder');
          }
        } else {
          const answer=(i,order)=>parityRead(i,0,0,2,order,false).energy;
          check(answer(2,0)[3]===.5 && answer(2,2)[3]===.5,'Same first pluck');
          check(near(answer(6,0)[3],.5) && near(answer(6,2)[2],.5),'Different reply');
        }
        // Count distinct teeth reaching the synth, including coincident voices.
        restart();
        const oldRing=ringMode,oldChan=chan, heard=[];
        let tooth;
        chan=(strip,pan,layer)=>layer;
        ringMode=(layer,t,hz,v)=>{
          if(layer==='fields' && v>0) heard[Math.floor(tooth/16)].add(tooth%16);
        };
        for(const o of ENG) SYN[o.voice]=()=>{};
        for(tooth=0;tooth<80;tooth++) {
          if(!(tooth%16)) heard.push(new Set());
          beatPos=tooth*e.cycle/16;
          e.t=tooth*TAU/16;
          scanWheels(e);
        }
        ringMode=oldRing;chan=oldChan;
        check(heard.map(x=>x.size).join()===counts.join(),'Audio schedule');
        $('#reach').value=4;$('#readOrder').value=2;
        setArithmetic(true,43,12.345);
        const h=encodeGarden();
        decodeGarden(h);
        check(encodeGarden()===h && $('#reach').value==='4' && $('#readOrder').value==='2','Combined share');
        return {name,counts};
      },name));
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
