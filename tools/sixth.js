const puppeteer=require('puppeteer-core'),assert=require('node:assert/strict');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewport({width:390,height:844});
  await page.goto((process.env.ORBITALS_URL||'file://'+require('path').resolve(__dirname,'../index.html'))+'?garden=The%20Sixth%20Ear');
  await page.click('#intro');
  console.log(await page.evaluate(()=>{
    function check(ok,msg){if(!ok)throw Error(msg)}
    check(playing.hash===encodeGarden()&&fieldMode===34,'seed');
    return [0,1,2].map(mode=>{
      const deck=earDeck(mode),counts={};
      check(deck.length===[36,72,192][mode],'size');
      for(const t of deck){
        const {notes,gain,poses,hand}=t;
        check(notes.slice(0,3).sort((a,b)=>a-b).join()===[-gain,0,gain].join(),'roles');
        poses.forEach((p,i)=>{
          const order=[0,1,2].sort((a,b)=>hand*(p[a]-p[b]));
          const gap=Math.abs(p[order[0]]-p[order[1]]);
          check(Math.abs(notes[i+3]-gap*notes[order[0]])<1e-5,'cut');
        });
        counts[t.answer]=(counts[t.answer]||0)+1;
        if(mode===2)counts[t.gap]=(counts[t.gap]||0)+1;
      }
      check(counts.A===counts.B&&(counts.Same||0)===(mode===0?12:0),'balance');
      if(mode===2)check(counts[50]===48&&counts[100]===96&&counts[200]===48,'intervals');
      return counts;
    });
  }));
  const snap=async n=>{if(process.env.CAPTURE)await page.screenshot({path:'/tmp/ear'+n+'.png'})};
  const choose=async s=>page.evaluate(s=>{
    const b=[...$('#invChoices').children].find(b=>b.textContent===(s||inverse.answer));
    if(!b||!b.offsetWidth)throw Error('missing choice '+s);
    b.click();
  },s);
  await snap(0);
  await choose('');await snap(1);
  await choose('Mirror');await choose('');
  await choose('Delay');
  assert.equal(await page.evaluate(()=>$('#invChoices').hidden),true);
  await page.waitForFunction(()=>!$('#invChoices').hidden,{timeout:15000});
  await snap(2);await choose('');
  assert.equal(await page.evaluate(()=>!inverse.open&&inverse.order.every(i=>i<3)),true);
  await choose(await page.evaluate(()=>({50:'Half',100:'Equal',200:'Double'})[inverse.gap]));
  assert.equal(await page.evaluate(()=>earSession.score===1&&inverse.order[0]===3&&inverse.order[1]===4),true);
  await page.setViewport({width:1440,height:900});
  await choose('Spacing');await snap(3);
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
