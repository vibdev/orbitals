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
    for(const name of ['Carry','The Unfinished Read']) {
      await page.goto(url+'?garden='+encodeURIComponent(name)+'&view=history&hear=fields');
      await page.click('#intro');
      console.log(await page.evaluate(name=>{
        const check=(v,msg)=>{if(!v)throw Error(msg)};
        const near=(a,b)=>Math.abs(a-b)<1e-10;
        check(playing.name===name && encodeGarden()===playing.hash,'Seed');
        check(trace.layer==='fields' && monitor.fields.gain.value===1,'Solo');
        restart();
        const e=readLeader(),oldRing=ringMode,oldChan=chan;
        let notes=[];
        chan=(strip,pan,layer)=>layer;
        ringMode=(layer,t,f,v,attack)=>{if(layer==='fields' && attack===.005)notes.push({t,f,v})};
        for(const o of ENG) SYN[o.voice]=()=>{};
        let result;
        if(name==='Carry') {
          // Count distinct output prefixes of all 65,536 possible inputs.
          for(let method=0;method<3;method++){
            const prefixes=Array.from({length:method===1?24:6},()=>new Set());
            const plus=(a,b)=>method===2?a^b:(a+b)%16;
            for(let n=0;n<65536;n++){
              const [a,b,c,d]=[0,4,8,12].map(j=>n>>j&15);
              const reads=[plus(a,b),plus(b,c),plus(c,a),plus(c,d),plus(d,a),a];
              let code=0;
              prefixes.forEach((set,j)=>{
                code=method===1?2*code+((reads[j%6]>>(j/6|0))&1):16*code+reads[j];
                set.add(code);
              });
            }
            const bits=Array(6).fill(0);
            prefixes.forEach((set,j)=>bits[j%6]+=Math.log2(set.size/(j?prefixes[j-1].size:1)));
            check(bits.join()===carryBits(4,method).join(),'Prefix counts');
            $('#traversal').value=method;
            for(let i=0;i<6;i++){
              notes=[];soundRead(e,i,0,0);
              check(near(((notes[0]?.v||0)/.35)**2,bits[i]/4),'Carry energy');
            }
          }
          check(carryBits(1,0).join()===carryBits(1,1).join(),'One-bit control');
          const takes=[3,4].map(mode=>[0,1,2,3].map(i=>carryChord(i,4,mode)));
          const chords=take=>take.map(x=>x.join()).sort().join('|');
          check(chords(takes[0])===chords(takes[1]),'Same chords');
          const lag=take=>take.reduce((s,x,i)=>s+x[2]*take[(i+1)%4][3],0);
          check(lag(takes[0])===24 && lag(takes[1])===0,'Lag reversal');
          $('#traversal').value=4;
          result='Carry passed';
        } else {
          const counts=[];
          for(let turn=0;turn<5;turn++) {
            let count=0;
            for(let i=0;i<16;i++){
              const full=echoRead(i,turn,e.rot0,false,false).energy;
              const half=echoRead(i,turn,e.rot0,true,false).energy;
              check(!full[4] && near(full[1],half[1]) && near(full[2],half[2]),'Near invariance');
              const sum=a=>a.reduce((x,y)=>x+y,0);
              check(near(sum(full),sum(half)) && (near(sum(full),0)||near(sum(full),2)),'Energy');
              notes=[];soundRead(e,turn*16+i,0,0);
              check(notes.length===half.filter(v=>v>1e-12).length,'Scheduled voices');
              if(half[4]>0)count++;
            }
            counts.push(count);
          }
          check(counts.join()==='1,4,9,13,14','Echo counts');
          for(const [half,swap,expected] of [[false,false,[16,3,10,3,0]],[false,true,[16,0,13,3,0]],[true,false,[8,3,10,8,3]]]){
            check(echoRead(10,4,e.rot0,half,swap).energy.every((x,i)=>near(x*16,expected[i])),'Tooth ten');
          }
          $('#sumReach').value=0;$('#nearOrder').value=1;
          result=counts;
        }
        ringMode=oldRing;chan=oldChan;
        const hash=encodeGarden();
        decodeGarden(hash);
        check(encodeGarden()===hash,'Round trip');
        return result;
      },name));
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close()}
})();
