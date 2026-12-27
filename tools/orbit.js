// Verify the moving contacts against the audible glass part of Tidepool.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage();
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=Tidepool');
    console.log(await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg);};
      const hash=GARDENS.find(g=>g.name==='Tidepool').hash;
      check(encodeGarden()===hash,'Garden round trip');
      const rings=ENG.filter(e=>e.weave?.coupled && !e.dying);
      const moving=rings.find(e=>e.weave.orbit);
      Object.assign(D,moving.design()); syncTop(); $('#loom').click();
      check($('#cellOrbit').value==='8','Missing editor setting');
      $('#useLoom').click(); check(D.loom===moving.loom,'Lost path');
      check(!readLoom('mc8z60z0z1z8') && !readLoom('mc8z60z4z1z3'),'Invalid path');
      ENG.splice(0,ENG.length,...rings);
      const heard=[];
      for(const e of rings) SYN[e.voice]=(time,f)=>heard.push([e.voice,+((time-T0)/spb()).toFixed(5),Math.round(69+12*Math.log2(f/440))]);
      function run(fps) {
        restart(); heard.length=0; AC={currentTime:0}; clockSrc=1; T0=1; S.sound=true;
        for(let i=0;i<48*fps;i++) {
          beatPos=i/fps; dBeat=i ? 1/fps : 0;
          for(const e of ENG) {
            e.update(spb()/fps); e.t=beatPos*e.rate; e.rot=e.rot0+e.t*e.rotRate; e.penPh=e.phase0+e.t*e.penRate;
            const p=centreAt(e,beatPos);
            check(Math.hypot(p.x-e.x,p.y-e.y)<1e-6,'Display diverged from audio');
          }
          listenGarden(); vq.length=0;
        }
        AC=null; clockSrc=0;
        return JSON.stringify(heard.slice().sort());
      }
      const first=run(60);
      const glass=heard.filter(n=>n[0]==='bell').map(n=>n.slice(1));
      check(JSON.stringify(glass.slice(0,3))==='[[7.75,74],[11.5,72],[15.25,69]]','Opening phrase');
      ENG.reverse(); check(run(19)===first,'Frame or insertion order changed notes');
      moving.loom=moving.loom.replace(/z8$/,'');
      run(30); check(!heard.some(n=>n[0]==='bell'),'Static ring reached glass');
      return glass;
    }));
  } finally {await browser.close();}
})();
