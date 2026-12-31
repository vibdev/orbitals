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
    for(const name of ['The Silent Band','The Last Bit','Which Way Home?','The Third Ear']){
      await page.goto(url+'?garden='+encodeURIComponent(name));
      await page.click('#intro');
      console.log(await page.evaluate(name=>{
        const check=(ok,msg)=>{if(!ok)throw Error(msg)};
        const near=(a,b)=>Math.abs(a-b)<1e-10;
        check(playing.name===name && encodeGarden()===playing.hash,'Seed');
        restart();
        const e=readLeader();
        if(fieldMode===21){
          check(near(bandGeometry(e,0).price,.7043115012),'Left price');
          for(let i=5;i<=145;i++){
            e.p0=i/100;
            check((bandGeometry(e,1).price===0)===(i>=71&&i<=100),'Silent interval '+i);
          }
          e.p0=.75;
          const counts=Array(6).fill(0);
          let changed=0,high=0;
          for(let j=0;j<16;j++){
            let balance=0;
            for(let m=1;m<=6;m++){
              const a=bandBit(j,m,0),b=bandBit(j,m,1);
              check((a===null)===(b===null) && bandBit(j,m,2)===null,'Mask');
              if(a===null)continue;
              counts[m-1]++; high+=a; changed+=a!==b; balance+=a-b;
            }
            check(!balance,'Tooth '+j);
          }
          check(counts.join()==='1,1,5,5,11,0' && high===17 && changed===12,'Band counts');
          $('#bandSide').value=1;$('#bandOrder').value=1;
        } else if(fieldMode===18){
          const [single,north,south]=lastScores;
          const count=f=>f.filter(v=>v.some(Boolean)).length;
          check(single.map(count).join()==='1,5,11,15,16,1,5,11,15,16,0,0,0,0,16','Last bit timing');
          const total=score=>score.flat(2).reduce((a,b)=>a+b);
          check(near(total(single),96) && near(total(north),144) && near(total(south),144),'Integrated cost');
          let changes=0;
          for(let t=0;t<20;t++)for(let j=0;j<16;j++){
            const [a,b]=north[t][j],[x,y]=south[t][j];
            check(near(a+b,x+y),'Mirror energy');
            if(!near(a,x)){changes++;check(t>=10 && t<14 && near(a,y),'Side swap')}
          }
          check(changes===32,'Mirrored positions');
          $('#probeSide').value=2;$('#keepBits').value=1;
          check(!lastFrame(20) && !lastFrame(40),'Retained replay');
        } else if(fieldMode===19){
          for(let n=1;n<=4;n++){
            const a=homeLoop(1,n,false).notes,b=homeLoop(-1,n,false).notes;
            check(a.slice(0,6).join()===b.slice(0,6).join(),'Matched prefix');
            check(a[6][0]===[0,.5,1,.5][n-1] && b[6][0]===1-a[6][0],'Quadrature');
            check(homeLoop(1,n,true).notes.join()===homeLoop(-1,n,true).notes.join(),'Real null');
          }
          check(validHome('12N1') && !validHome('131') && near(homeLoop(1,1,false,'12N1').phase,-Math.PI/10)
            && near(homeLoop(1,1,false,'121').phase,0),'Custom paths');
          homePath='12N1';
          $('#homeWay').value=1;$('#homeProbe').value=2;
        } else {
          check(fieldMode===20 && e.G.L===2,'Native closure');
          for(const p of [110,124,125,126,140]){
            e.p0=p/100;
            const takes=[0,1].map(m=>{$('#earChoice').value=m;return earTrace(e,0)});
            check(takes[0].boundary===(p===125),'Boundary '+p);
            if(p===125)continue;
            const [a,b]=takes.map(t=>t.notes);
            const bells=x=>x.reduce((s,v)=>s+v[2],0);
            check(bells(a)===(p<125?6:4) && bells(b)===(p<125?2:4),'Bell counts');
            if(p>125) {
              const hist=(x,i,j,k)=>x.map((v,t)=>v[i]+','+x[(t+k)%8][j]).sort().join('|');
              for(let i=0;i<6;i++)for(let j=0;j<6;j++)for(let k=0;k<8;k++) check(hist(a,i,j,k)===hist(b,i,j,k),'Pair statistics');
              const stat=x=>x.reduce((s,v,t)=>s+(2*v[2]-1)*(x[(t+7)%8][0]-x[(t+7)%8][1])*(v[3]-v[4]),0);
              check(stat(a)===-8 && stat(b)===8,'Third order');
            }
          }
          $('#earChoice').value=2;
        }
        const hash=encodeGarden();decodeGarden(hash);
        check(encodeGarden()===hash,'Control link');
        return name+' passed';
      },name));
    }
    await page.setViewport({width:390,height:844});
    for(const name of ['Which Way Home?','The Third Ear']){
      await page.goto(url+'?garden='+encodeURIComponent(name));
      await page.click('#intro');
      await page.click('#more');
      if(name==='Which Way Home?'){
        await page.click('#homePath',{clickCount:3});
        await page.keyboard.type('12N1');
        await page.click('#homeApply');
        assert.equal(await page.evaluate(()=>homePath),'12N1');
        await page.click('#more');
      }
      await page.click('#blindStart');
      await page.click('[data-clip="0"]');
      await page.click('[data-clip="X"]');
      console.log(await page.evaluate(()=>{
        const [a,b]=trial.clips;
        if(!S.paused || !blind.open || a.length!==b.length) throw Error('Trial state');
        const diff=a.findIndex((x,i)=>x!==b[i]);
        if(fieldMode===19 && diff!==6*a.length/8+1) throw Error('Return at '+diff);
        if(fieldMode===20) {
          // Draw A as the answer, then start A, B and X at teeth 0, 2 and 5.
          const random=Math.random, draws=[.1,0,.25,.625];
          try {
            Math.random=()=>draws.shift()??random();
            blindTrial();
          } finally {Math.random=random}
          const x=trial.clips[2],ref=trial.clips[trial.answer];
          if(trial.answer!==0 || !x.every((v,i)=>v===ref[(i+5*a.length/8)%a.length])) throw Error('Independent start');
          if(!Array.from({length:8},(_,i)=>i*a.length/8).some(k=>x.every((v,i)=>v===ref[(i+k)%a.length]))) throw Error('X rotation');
          if(diff===-1) throw Error('Identical controls');
          // Equal circular autocorrelation witnesses equal spectral power.
          const corr=(x,l)=>x.reduce((sum,v,i)=>sum+v*x[(i+l)%x.length],0)/x.length;
          for(const lag of [0,1,97,131,Math.round(a.length/8)+23,a.length/2])
            if(Math.abs(corr(a,lag)-corr(b,lag))>1e-9) throw Error('Correlation '+lag);
        }
        return {diff,rate:AC.sampleRate};
      }));
      await page.click('[data-guess="0"]');
      await page.click('#blindAgain');
      await page.click('#blind form button:last-child');
      await page.waitForFunction(()=>!blind.open && !S.paused && !trial);
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close()}
})();
