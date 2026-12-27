// Compare one unchanged mechanism under four metrics, including the audible
// orientation change after crossing the reversing seam of the strip.
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage();
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=Starwalk');
    console.log(await page.evaluate(()=>{
      function check(ok,msg) { if(!ok) throw Error(msg); }
      const near=(a,b)=>Math.abs(a-b)<1e-8;
      check(near(surfaceRoute('s',[0,0],[.5,0]).d,Math.PI/2),'Quarter meridian');
      check(near(surfaceRoute('s',[1,0],[0,1]).d,0),'South pole');
      check(near(surfaceRoute('t',[.9,.9],[-.9,-.9]).d,.08),'Double seam');
      check(near(surfaceRoute('m',[.9,.6],[-.9,-.6]).d,.04),'Twisted seam');
      check(near(surfaceRoute('m',[0,.9],[0,-.9]).d,3.24),'Open boundary');
      const parts=surfacePath('m',[.9,.6],[-.9,-.6]);
      check(parts.length===2 && near(parts[0][1][1],-parts[1][0][1]),'Seam endpoints');
      const hash=encodeGarden().replace('mw15z5z','mw15z6z'), results=[];
      for (const surface of ['','s','t','m']) {
        const url=hash.replace('.mw15','.mw'+surface+'15');
        check(decodeGarden(url) && encodeGarden()===url,'Round trip '+surface);
        const e=ENG.find(x=>!x.dying && x.weave?.walk);
        Object.assign(D,e.design()); syncTop(); $('#loom').click();
        check($('#surface').value===surface,'Editor lost surface');
        $('#useLoom').click(); check(D.loom===e.loom,'Editor changed graph');
        restart(); AC={currentTime:0}; clockSrc=1; T0=1; S.sound=true; e.env=1;
        const route=[], notes=[];
        let parity=false,flips=0;
        SYN.kalimba=(time,f)=>notes.push(Math.round(69+12*Math.log2(f/440)));
        const sound=e.soundHits.bind(e);
        e.soundHits=(hits,...rest)=>{
          const h=hits[0], [x,y]=e.weave.points[h.from], [u,v]=e.weave.points[h.to];
          if(surface==='m' && (2-Math.abs(x-u))**2+(y+v)**2 < (x-u)**2+(y-v)**2-1e-12) {
            parity=!parity; flips++;
          }
          check(h.reversed===parity,'Incorrect orientation');
          route.push(h.node);
          const midi=sound(hits,...rest);
          check(notes.at(-1)===loomPitch(e.weave,parity ? 14-h.node : h.node),'Wrong pitch');
          return midi;
        };
        for(let i=0;i<1280;i++) {
          beatPos=i/20; e.t=beatPos*e.rate;
          e.rot=e.rot0+e.t*e.rotRate; e.penPh=e.phase0+e.t*e.penRate;
          e.listen(); vq.length=0;
        }
        check(notes.length===128,'Missing strikes');
        if(surface==='m') check(flips>=2,'Never returned across seam');
        results.push({surface:surface || 'plane',flips,route:route.join(','),notes:notes.join(',')});
        AC=null; clockSrc=0;
      }
      check(new Set(results.map(x=>x.route)).size===4,'Identical routes');
      check(new Set(results.map(x=>x.notes)).size===4,'Identical audio');
      return results.map(x=>[x.surface,x.flips,x.notes.split(',').slice(0,12).join(' ')]);
    }));
  } finally {await browser.close();}
})();
