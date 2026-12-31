// Compare the same performance with free and spring-loaded axles.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage();
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=Vesper');
    console.log(await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      const hash=GARDENS.find(g=>g.name==='Vesper').hash;
      check(encodeGarden()===hash,'Garden round trip');
      const rings=ENG.filter(e=>e.weave?.coupled && !e.dying);
      const moving=rings.find(e=>e.weave.orbit);
      for (const e of rings) e.loom+='zs';
      Object.assign(D,moving.design()); syncTop(); $('#loom').click();
      check(!$('#springControl').hidden && $('#cellSpring').checked,'Missing spring setting');
      $('#useLoom').click(); check(D.loom===moving.loom,'Lost spring');
      check(!readLoom('mc8z60z0z1z8zs') && !readLoom('mc8z60z4z1zs'),'Orphan spring');
      const w=makeWeave('mc8z60z4z1z2zs');
      w.kicks.push({beat:1,x:0,y:1,omega:TAU});
      check(springAt(w,.99).x===0 && springAt(w,1).x===0,'Premature displacement');
      check(springAt(w,1.25).x>.4 && Math.abs(springAt(w,6.25).x)<1e-6,'Spring response');
      ENG.splice(0,ENG.length,...rings);
      const heard=[];
      for(const e of rings) SYN[e.voice]=(time,f)=>heard.push([e.voice,+((time-T0)/spb()).toFixed(5),Math.round(69+12*Math.log2(f/440))]);
      let spread=0;
      function run(fps,finite=false) {
        restart(); heard.length=0; AC={currentTime:0}; clockSrc=1; T0=1; S.sound=true;
        for(let i=0;i<48*fps;i++) {
          beatPos=i/fps; dBeat=i ? 1/fps : 0;
          for(const e of ENG) {
            e.update(spb()/fps); e.t=beatPos*e.rate; e.rot=e.rot0+e.t*e.rotRate; e.penPh=e.phase0+e.t*e.penRate;
            const p=centreAt(e,beatPos);
            check(Math.hypot(p.x-e.x,p.y-e.y)<1e-6,'Display diverged from audio');
          }
          listenGarden(); vq.length=0;
          if (finite) {
            let total=0;
            for (const {weave:w} of ENG) {
              const k=w.kicks.at(-1);
              check(w.finite && w.energy>=0,'Negative balance');
              if(k) check(k.x*k.x+k.y*k.y<=w.energy+1e-10,'Overdrawn spring');
              total+=w.energy;
              spread=Math.max(spread,Math.abs(w.energy-1));
            }
            check(Math.abs(total-ENG.length)<1e-10,'Energy leak');
          }
        }
        AC=null; clockSrc=0;
        return JSON.stringify(heard.slice().sort());
      }
      const first=run(60);
      const count=heard.length;
      check(ENG.some(e=>e.weave.kicks.length),'No impact');
      ENG.reverse(); check(run(19)===first,'Frame or insertion order changed notes');
      for (const e of ENG) e.loom=e.loom.slice(0,-2);
      check(run(60)!==first,'Feedback failed to change the notes');
      const rigid=heard.length;
      for (const e of ENG) e.loom+='ze';
      Object.assign(D,moving.design()); syncTop(); $('#loom').click();
      check(!$('#energyControl').hidden && $('#cellEnergy').checked,'Missing budget');
      $('#useLoom').click(); check(D.loom===moving.loom,'Lost budget');
      const finite=run(60,true);
      check(spread>.1 && finite!==first,'No change from transfers');
      ENG.reverse(); check(run(19,true)===finite,'Energy depends on frame or insertion order');
      return {spring:count,rigid,finite:heard.length,spread};
    }));
  } finally {await browser.close();}
})();
