const assert=require('node:assert/strict');
const puppeteer=require('puppeteer-core');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  for(const [width,height] of [[390,844],[1280,820],[320,568]]){
   const p=await browser.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.setViewport({width,height});
   await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?garden=A%20Fresh%20Start');
   await p.click('#intro');
   await new Promise(r=>setTimeout(r,350));
   const state=()=>p.evaluate(()=>[fieldMode,inverse?.alive?.size,document.querySelector('#invTitle').textContent,document.querySelector('#invPanel').getBoundingClientRect().top]);
   console.log(width,await state(),errors);
   assert.equal((await state())[1],373);
   const click=i=>p.click('#invChoices button:nth-of-type('+i+')');
   for(const i of [1,2,2,3]){
    await click(i);
    console.log(await state());
    assert.ok((await state())[1]>=(i===3?1:2));
   }
   assert.equal((await state())[1],1);
   await click(4);await click(3);await click(2);
   assert.equal((await state())[1],1);
   const light=await p.evaluate(()=>inverse.lights[0]);
   await p.mouse.click(light.x,light.y);
   assert.ok(await p.evaluate(()=>!document.body.classList.contains('covered')));
   await click(6);await click(7);
   assert.match(await p.$eval('#invText',e=>e.textContent),/unlimited/);
   await p.select('#invChoices select','2');
   for(const i of [1,2,3])await click(i);
   assert.ok((await state())[1]>=2);
   await p.select('#invChoices select','1');
   await click(5);
   for(const i of [1,2,3])await click(i);
   assert.equal((await state())[1],1);
   if(width===390){
    const result=await p.evaluate(()=>{
     let min=Infinity,total=0;
     for(let i=0;i<freshGroups.length;i++)for(let j=0;j<i;j++){
      const a=freshGroups[i],b=freshGroups[j];let best=0;
      for(let t=0;t<3;t++){
       let gap=Infinity;
       for(const x of a.gaps[t])for(const y of b.gaps[t])gap=Math.min(gap,Math.abs(x-y));
       best=Math.max(best,gap);
      }
      min=Math.min(min,best/4);total++;
     }
     return [total,min];
    });
    console.log(result);assert.equal(result[0],69378);assert.ok(Math.abs(result[1]-.00338693497612648)<1e-12);
   }
   assert.deepEqual(errors,[]);await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
