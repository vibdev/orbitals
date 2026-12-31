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
    for(const name of ['Aperture','Prime Powers']) {
      await page.goto(url+'?garden='+encodeURIComponent(name)+'&view=history&hear=fields');
      await page.click('#intro');
      console.log(await page.evaluate(name=>{
        const check=(ok,msg)=>{if(!ok)throw Error(msg)};
        const near=(a,b)=>Math.abs(a-b)<1e-11;
        check(playing.name===name && encodeGarden()===playing.hash,'Seed');
        check(trace.layer==='fields' && monitor.fields.gain.value===1,'Solo');
        check(near(fullRead,.02721676847580187),'Integrated profile');
        const q=Math.atan2(12,5);
        check(near(shareRead(q),5/13) && !shareRead(q+Math.PI),'Witness');
        for(const slope of [2-1.5/1024,3+1.5/1024]) {
          const a=Math.atan(slope);
          check(near(shareRead(a),Math.cos(a)/2),'Shoulders');
        }
        for(const start of [-9.8,0,.34,1.17,5.27]) {
          let sum=0;
          for(let j=0;j<16;j++) sum+=readMass(start+j*TAU/16,start+(j+1)*TAU/16);
          check(near(sum,fullRead),'Seam');
        }
        restart();
        const e=readLeader(), pitches=[],counts=[];
        const oldRing=ringMode,oldChan=chan;
        chan=(strip,pan,layer)=>layer;
        ringMode=(out,t,hz,level,attack)=>{if(out==='fields' && (attack===.005 || attack===.012)) pitches.push(hz)};
        for(const o of ENG) SYN[o.voice]=()=>{};
        for(let i=0;i<5;i++){
          const before=pitches.length;
          for(let j=0;j<16;j++){
            const k=16*i+j;
            beatPos=k*e.cycle/16;
            e.t=k*TAU/16;
            scanWheels(e);
          }
          counts.push(pitches.length-before);
        }
        ringMode=oldRing;chan=oldChan;
        check(counts.join()===(name==='Aperture'?'1,1,1,1,1':'1,5,11,15,16'),'Scheduled '+counts);
        for(let mode=9;mode<=13;mode++){
          setFields(mode);
          const hash=encodeGarden();
          decodeGarden(hash);
          check(fieldMode===mode && smithDepth(17)===mode-8,'Locked depth');
        }
        return {name,counts,fullRead};
      },name));
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
