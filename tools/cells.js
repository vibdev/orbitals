// node tools/cells.js — check cellular evolution and actual synth events.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const solo='#g=86.0.0.0.0.80.1777778~0.0.1.1.3.87.7.12.30.500.500.0.0.12i6i3i.0.0.30000.4.mc15z90z0z80';
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage();
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+solo);
    console.log(await page.evaluate(hash=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      check(encodeGarden()===hash,'Lost seed');
      const e=ENG.find(m=>m.weave?.cells);
      Object.assign(D,e.design()); syncTop(); $('#loom').click();
      check($('#cellPreview').children.length===180,'Preview');
      $('#cellMemory').click(); $('#cellPitch').selectedIndex=1;
      $('#cellPitch').dispatchEvent(new Event('change',{bubbles:true}));
      $('#useLoom').click();
      check(D.loom==='mc15z90z3z80','Lost flags');
      check(!readLoom('mc24z256z0z1') && !readLoom('mc4z90z0z10'),'Invalid link');
      for(let rule=0;rule<256;rule++) {
        const w={slots:3,rule,memory:false};
        for(let triple=0;triple<8;triple++) {
          const bits=parseInt(triple.toString(2).padStart(3,'0').split('').reverse().join(''),2);
          check((nextCells(w,bits,0)>>1&1)===(rule>>triple&1),'Rule numbering');
        }
      }
      let total=0;
      for(const code of ['mc15z90z0z80','mc9z110z3z111','mc7z1z0z0','mc24z170z2z800003']) {
        e.apply({...e.design(),loom:code});
        restart(); AC={currentTime:0}; clockSrc=1; S.sound=true; T0=1; e.env=1;
        const w=e.weave, n=w.slots, want=[], heard=[];
        const seed=Array.from({length:n},(_,i)=>w.seed>>i&1);
        let bits=seed, previous=Array(n).fill(0);
        for(let turn=0;turn<16;turn++) {
          const next=bits.map((b,i)=>{
            const address=4*bits[(i+n-1)%n]+2*b+bits[(i+1)%n];
            if(b) want.push([turn+i/n,degMidi(pentDeg(w.local?address:i))-12]);
            return (w.rule>>address&1)^(w.memory?previous[i]:0);
          });
          previous=bits; bits=next;
        }
        SYN.kalimba=(t,f,v)=>{
          const pos=(t-T0)/spb()/e.cycle;
          check(v>0,'Silent tooth');
          if(pos<16-1e-7) heard.push([pos,Math.round(69+12*Math.log2(f/440))]);
        };
        for(let i=0;i<16*e.cycle*30;i++) {
          beatPos=i/30; e.t=beatPos*e.rate; e.rot=e.rot0+e.t*e.rotRate;
          e.listen(); vq.length=0;
        }
        check(heard.length===want.length,code+' attack count');
        heard.forEach(([p,k],i)=>check(Math.abs(p-want[i][0])<1e-7 && k===want[i][1],code+' strike '+i));
        check(w.history.length===8,'History bound');
        total+=heard.length; AC=null; clockSrc=0; restart();
        check(e.weave.turn===0 && e.weave.bits===w.seed && !e.weave.prior,'Restart');
      }
      return {rules:256,attacks:total};
    },solo));
  } finally {await browser.close();}
})();
