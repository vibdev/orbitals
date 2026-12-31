// Run beside a generated index.html, passing a player name and button labels.
const puppeteer=require('puppeteer-core');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
(async()=>{
  const [name,...actions]=process.argv.slice(2);
  if(!/^[a-z]+$/.test(name))throw Error('Use letters a-z for player name');
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try{
    const p=await browser.newPage();
    await p.setViewport({width:600,height:800});
    await p.goto(pathToFileURL(path.join(__dirname,'index.html')).href+'?garden=The%20Broken%20Conductor');
    await p.click('#intro');
    let i=0;
    for(const action of actions){
      if(action==='snap'){
        await new Promise(resolve=>setTimeout(resolve,350));
        const file=path.join(__dirname,name+'-'+(++i)+'.png');
        await p.screenshot({path:file});console.log(file);
      }else{
        const button=await p.evaluateHandle(a=>[...document.querySelectorAll('#invChoices button, #invReplay')].find(b=>!b.hidden&&(b.textContent===a||b.textContent.startsWith(a+' ·'))),action);
        await button.click();
      }
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
