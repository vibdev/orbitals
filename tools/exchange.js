// node tools/exchange.js — two equal rings intersect at ±45° on the left wheel.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const duet='#g=92.0.0.0.0.86.1777778~4.0.1.1.3.95.6.10.20.420.500.0.1.18i9i4i.0.0.30000.2.mc8z204z4z2~0.0.1.1.3.91.8.10.20.571.500.0.0.9i6i3i.0.0.30000.2.mc8z204z4z0';
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage();
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+duet);
    console.log(await page.evaluate(hash=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      check(encodeGarden()===hash,'Lost exchange or silent seed');
      const [a,b]=ENG;
      Object.assign(D,b.design()); syncTop(); $('#loom').click();
      check($('#coupled').checked && !$('#useLoom').disabled,'Silent receiver not editable');
      $('#useLoom').click(); check(D.loom===b.loom,'Editor round trip');
      const contacts=ringContacts(a,b);
      check(contacts.length===2 && contacts.every(p=>contactSlot(a,p,0)===1 ? contactSlot(b,p,0)===3 :
        contactSlot(a,p,0)===7 && contactSlot(b,p,0)===5),'Wrong intersection');
      const heard=[];
      for(const e of ENG) SYN[e.voice]=(t,f)=>heard.push([e.voice,+((t-T0)/spb()).toFixed(4),Math.round(69+12*Math.log2(f/440))]);
      function run(fps) {
        restart(); heard.length=0; AC={currentTime:0}; clockSrc=1; T0=1; S.sound=true;
        for(let i=0;i<12*fps;i++) {
          beatPos=i/fps;
          for(const e of ENG) {e.env=1;e.t=beatPos*e.rate;e.rot=e.rot0+e.t*e.rotRate;}
          listenGarden();vq.length=0;
        }
        AC=null;clockSrc=0;
        return JSON.stringify(heard.slice().sort());
      }
      const first=run(30);
      // Rule 204 preserves each tooth. The two contact bits follow
      // (1,0) -> (1,1) -> (0,0), then stay silent.
      check(heard.map(x=>x[1]).join()==='0.25,2.25,2.75','Unexpected exchange '+first);
      ENG.reverse(); check(run(19)===first,'Frame rate or insertion order changed sound');
      b.hx=a.hx; check(run(30) && heard.length===6 && heard.every(x=>x[0]===a.voice),'Leak without crossings');
      b.hx=a.hx+1.9*a.size; restart();
      check(ringContacts(a,b).length===1,'Tangent');
      sendCells(a,[{tooth:{slot:0}}],0,[a,b]);
      check(b.weave.pending===16,'First pulse');
      sendCells(a,[{tooth:{slot:0}}],0,[a,b]);
      check(!b.weave.pending,'Pulses failed to cancel');
      return first;
    },duet));
  } finally {await browser.close();}
})();
