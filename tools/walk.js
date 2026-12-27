// node tools/walk.js — verify the walk at the synth input, independently of the editor.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage();
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=Starwalk');
    console.log(await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      const hash=encodeGarden();
      check(decodeGarden(hash) && encodeGarden()===hash,'Garden round trip');
      const e=ENG.find(m=>!m.dying && m.weave?.walk);
      Object.assign(D,e.design()); syncTop(); $('#loom').click();
      check($('#strikeMode').selectedIndex===2 && $('#punch canvas'),'Missing preview');
      $('#punch button').click();
      check($('#useLoom').disabled,'Dangling edge');
      $('#exampleWalk').click(); $('#useLoom').click();
      check(D.loom===e.loom,'Lost junctions');
      check(!readLoom('mw4z0z1z1z2z2') && !readLoom('mw4z0z3z3'),'Disconnected or parallel edges');
      const line=makeWeave('mw3z0z1z3z2');
      for(const next of [1,2,1,0]) {
        check(walkHits(line,penHits([1,0],1),1)[0].to===next,'Dead end turnaround');
      }
      // Outer pentagon, five spokes and inner pentagram, in pitch order.
      const edges=Array.from({length:15},(_,i)=>i<5 ? [i,(i+1)%5] :
        i<10 ? [i-5,i] : [i-5,5+(i+2)%5]);
      const pitches=[40,42,44,47,49,52,54,56,59,61,64,66,68,71,73];
      let atVertex=0,last=-1;
      const heard=[];
      SYN.kalimba=(time,f)=>{
        const i=pitches.indexOf(Math.round(69+12*Math.log2(f/440)));
        check(i>=0 && edges[i].includes(atVertex) && i!==last,'Illegal transition at '+heard.length);
        atVertex=edges[i].find(v=>v!==atVertex); last=i; heard.push(i);
      };
      restart(); AC={currentTime:0}; clockSrc=1; S.sound=true; T0=1; e.env=1;
      for(let i=0;i<128*20;i++){
        beatPos=i/20; e.t=beatPos*e.rate;
        e.rot=e.rot0+e.t*e.rotRate; e.penPh=e.phase0+e.t*e.penRate;
        e.listen(); vq.length=0;
      }
      check(new Set(heard).size===15 && heard.length===256,'Incomplete walk');
      return {strikes:heard.length,edges:new Set(heard).size};
    }));
  } finally {await browser.close();}
})();
