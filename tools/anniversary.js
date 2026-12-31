const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
  try {
    for(const [width,height] of [[1440,900],[390,844]]){
      const page=await browser.newPage(), errors=[];
      page.on('pageerror',err=>{errors.push(err.message);console.error(err)});
      await page.setViewport({width,height});
      async function drag(a,b){
        const points=await page.evaluate(coords=>{
          const f=field(),r=art.getBoundingClientRect();
          return coords.map(([x,y])=>[r.left+(f.left+x*f.w/1000)*r.width/W,r.top+(f.top+y*f.h/1000)*r.height/H]);
        },[a,b]);
        await page.mouse.move(...points[0]);await page.mouse.down();
        await page.mouse.move(...points[1],{steps:5});await page.mouse.up();
      }
      async function checkLink(){
        const hash=await page.evaluate(()=>encodeGarden());
        await page.reload();
        assert.equal(await page.evaluate(()=>encodeGarden()),hash);
        await page.click('#intro');
      }
      const capture=async id=>{
        if(process.env.CAPTURE)await page.screenshot({path:process.env.CAPTURE+width+id+'.png'});
      };
      const tones=()=>page.evaluate(()=>{
        const saved=readPluck,now=beatPos,next=nextFieldBeat,notes=[];
        try{
          readPluck=(...args)=>{notes.push(args[2]);saved(...args)};
          beatPos=nextFieldBeat=Math.ceil(now);
          listenAnniversary();
        }finally{readPluck=saved;beatPos=now;nextFieldBeat=next}
        return notes;
      });
      await page.goto(url+'?garden=The%20Common%20Thread');
      await page.click('#intro');
      await page.waitForFunction(()=>beatPos>2);
      await capture('thread');
      assert.equal(await page.evaluate(()=>fieldMode),61);
      await drag([800,500],[700,700]);
      assert.ok(Math.abs(await page.evaluate(()=>threadAngle)-Math.PI/4)<.02);
      assert.ok((await tones()).length>=2);
      await checkLink();
      await page.evaluate(()=>chooseGarden(GARDENS.find(g=>g.name==='The Borrowed Wheel')));
      await page.waitForFunction(()=>beatPos>2);
      await capture('wheel');
      const status=()=>page.evaluate(()=>{const {masks,state,reads}=loanState();return [state,reads,...masks]});
      assert.deepEqual(await status(),['debt',12,7,25,42,52,0]);
      assert.ok((await tones()).length);
      await drag([585,605],[613,613]);
      await drag([500,520],[455,495]);
      await drag([500,305],[445,350]);
      assert.deepEqual(await status(),['debt',14,15,27,42,52,0]);
      await drag([445,350],[555,350]);
      assert.deepEqual(await status(),['clear',14,15,29,42,52,0]);
      assert.deepEqual(await tones(),[]);
      await checkLink();
      assert.equal((await status())[0],'clear');
      assert.deepEqual(errors,[]);
      await page.close();
      console.log(width,'passed');
    }
  }finally{await browser.close()}
})();
