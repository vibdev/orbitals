// Exercise the history renderer against a full braid period at uneven sample times.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage();
    await page.setViewport({width:1100,height:760});
    page.on('pageerror',err=>console.error(err));
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=Borromean&view=loop');
    console.log(await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      check(trace.on && trace.loop,'View link');
      $('#intro').remove();
      restart(); AC={currentTime:0}; clockSrc=1; T0=1; S.sound=true;
      let heard=0;
      for(const k of Object.keys(SYN)) SYN[k]=()=>heard++;
      for(let i=0;i<=32*23;i++) {
        beatPos=i/23; dBeat=i ? 1/23 : 0;
        for(const e of ENG) {
          e.update(spb()/23); e.t=beatPos*e.rate; e.rot=e.rot0+e.t*e.rotRate; e.penPh=e.phase0+e.t*e.penRate;
        }
        listenGarden(); sampleTrails(); vq.length=0;
      }
      AC=null;clockSrc=0; S.paused=true;
      const strands=ENG.filter(e=>e.weave?.orbit);
      check(strands.length===3,'Moving rings');
      for(const {trail} of strands) {
        const p=trail[0],q=trail.at(-1);
        check(trail.length===1025 && Math.hypot(p.x-q.x,p.y-q.y)<1e-6,'Closure');
      }
      const beads=ENG.flatMap(e=>e.beads);
      check(beads.length>0 && beads.every(p=>p.beat<=beatPos),'Premature attacks');
      check(beads.length+ENG.flatMap(e=>e.attacks).length===heard,'Attack count');
      drawTrace();
      return {heard,beads:beads.length};
    }));
    if(process.env.CAPTURE) await page.screenshot({path:process.env.CAPTURE});
    await page.evaluate(()=>{
      $('#traceMode').click(); $('#traceSpan').value='16'; $('#traceSpan').onchange({target:$('#traceSpan')});
      drawTrace();
      if(trace.loop || !location.search.includes('span=16')) throw Error('Timeline settings');
      $('#backGarden').click(); restart();
      if(trace.on || ENG.some(e=>e.beads.length || e.trail.length || e.attacks.length)) throw Error('Restart');
    });
  } finally { await browser.close(); }
})();
