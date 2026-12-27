const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await puppeteer.launch({executablePath:process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    for(const [width,height] of [[1440,900],[390,844],[844,390]]) {
      const page=await browser.newPage(), errors=[];
      page.on('pageerror',e=>{errors.push(e.message); console.error(e)});
      await page.setViewport({width,height});
      await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=Cube');
      const capture=async id=>{if(process.env.CAPTURE) await page.screenshot({path:process.env.CAPTURE+width+id+'.png'})};
      const hash=()=>page.evaluate(()=>encodeGarden());
      await page.click('#intro');
      await page.click('#design');
      const initial=await hash();
      await page.click('#roster button');
      await capture('selection');
      assert.equal(await hash(),initial);
      await page.evaluate(()=>{
        const m=selected, w=m.weave, t=m.t, born=m.born;
        for(const n of [40,50,60]) {
          $('#dPen').value=n; $('#dPen').dispatchEvent(new Event('input',{bubbles:true}));
        }
        if(m.weave!==w || m.t!==t || born!==m.born || m.p0!==.6) throw Error('Live update reset carrier');
        if(edits.length!==1) throw Error('One drag must be one edit');
      });
      await page.click('#undoEdit');
      assert.equal(await hash(),initial);
      await page.click('[data-voice=drums]');
      await page.click('[data-page=pattern]');
      await capture('drum');
      await page.click('[data-voice=kalimba]');
      assert.equal(await hash(),initial);
      await page.click('#loom');
      await page.click('#cancelLoom');
      await page.click('#duplicateMachine');
      const pos=await page.evaluate(()=>{
        const r=art.getBoundingClientRect(),box=field();
        return [r.left+(box.left+box.w*.09)*r.width/W,r.top+(box.top+box.h*.08)*r.height/H];
      });
      await page.mouse.click(...pos);
      assert.equal(await page.evaluate(()=>liveMachines().length),9);
      await page.click('#removeMachine');
      assert.equal(await hash(),initial);
      await page.click('#undoEdit');
      assert.equal(await page.evaluate(()=>liveMachines().length),9);
      await page.click('#undoEdit');
      assert.equal(await hash(),initial);
      // Identical anchors should cycle on tap and keep the selected
      // instrument under the pointer during a drag.
      const anchor=await page.evaluate(()=>{
        chooseGarden(GARDENS.find(g=>g.name==='Firewheel'));
        const [first,second]=liveMachines();
        second.x=second.hx=first.hx;second.y=second.hy=first.hy;
        pickInstrument(first);
        const r=art.getBoundingClientRect();
        return [r.left+first.hx*r.width/W,r.top+first.hy*r.height/H];
      });
      await page.mouse.click(...anchor);
      assert.equal(await page.evaluate(()=>selected===liveMachines()[1]),true);
      const before=await hash();
      await page.mouse.move(...anchor); await page.mouse.down();
      await page.mouse.move(anchor[0]+28,anchor[1],{steps:4}); await page.mouse.up();
      assert.equal(await page.evaluate(()=>selected===liveMachines()[1] && selected.hx>liveMachines()[0].hx),true);
      await page.click('#undoEdit');
      assert.equal(await hash(),before);
      if(width===390) {
        await page.click('#foldEditor');
        assert.equal(await page.evaluate(()=>$('#top').offsetHeight<100),true);
      }
      if(width===1440) await page.evaluate(()=>{
        for(const g of playlist) {
          chooseGarden(g);
          const before=encodeGarden();
          for(const m of liveMachines()) {
            pickInstrument(m);
            if(encodeGarden()!==before) throw Error('Selection altered '+g.name);
          }
        }
      });
      assert.deepEqual(errors,[]);
      console.log(width,'passed');await page.close();
    }
  } finally {await browser.close();}
})();
