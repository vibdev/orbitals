// Compare synth attacks against independent string substitution.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const solo='#g=86.0.0.0.0.80.1777778~0.0.1.1.3.87.7.12.30.500.500.0.0.12i6i3i.0.0.30000.8.mr40z12z21';
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage();
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+solo);
    console.log(await page.evaluate(hash=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      check(encodeGarden()===hash,'Wheel link changed');
      const e=ENG.find(m=>m.weave?.recursive);
      Object.assign(D,e.design()); syncTop(); $('#loom').click();
      check($('#strikeMode').selectedIndex===3,'Missing editor');
      $('#inheritPitch').click(); $('#leaves').click(); $('#useLoom').click();
      check(D.loom==='mr43z12z21','Wheel options lost');
      check(!readLoom('mr60z111z222') && !readLoom('mr40z10z2') && !readLoom('mr31z22z00'),'Invalid rules accepted');
      let count=0;
      for(const code of ['mr40z12z21','mr43z12z21','mr32z102z201','mr61z12z21','mr30z1201z2020']) {
        e.apply({...e.design(),loom:code}); restart(); e.env=1;
        const w=e.weave, want=[], heard=[];
        let row=[{kind:1,rise:0}];
        for(let layer=0;layer<w.depth;layer++) {
          row=row.flatMap(({kind,rise})=>[...(kind ? w.patterns[kind-1] : '0'.repeat(w.radix))]
            .map(d=>({kind:+d,rise:rise+(kind===2)})));
          if(!w.leaves || layer===w.depth-1) row.forEach(({kind,rise},i)=>{
            if(kind) want.push([i/row.length,degMidi(pentDeg(2*layer+kind-1+(w.inherit?rise:0)))-12]);
          });
        }
        want.sort((a,b)=>a[0]-b[0]);
        AC={currentTime:0}; clockSrc=1; S.sound=true; T0=1;
        SYN.kalimba=(t,f,v)=>{
          check(v>0,'Silent attack');
          heard.push([(t-T0)/spb()/e.cycle,Math.round(69+12*Math.log2(f/440))]);
        };
        for(let i=0;i<2*e.cycle*30;i++) {
          beatPos=i/30; e.t=beatPos*e.rate; e.rot=e.rot0+e.t*e.rotRate;
          e.listen(); vq.length=0;
        }
        const actual=heard.filter(([t])=>t<2-1e-7);
        check(actual.length===2*want.length,code+' attack count '+actual.length);
        actual.forEach(([beat,key],i)=>{
          const [time,pitch]=want[i%want.length];
          check(Math.abs(beat-(time+Math.floor(i/want.length)))<1e-7 && key===pitch,code+' strike '+i);
        });
        count+=actual.length; AC=null; clockSrc=0;
      }
      return {count};
    },solo));
  } finally {await browser.close();}
})();
