// Anonymous samples for a blind alternation test. Answer key goes to stdout.
const fs=require('node:fs'),puppeteer=require('puppeteer-core');
(async()=>{
 const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 try{
  const page=await browser.newPage();
  await page.goto('file://'+require('path').resolve(__dirname,'../index.html'));
  const dir=fs.mkdtempSync('/tmp/chords-');
  console.log(dir);
  for(let i=1;i<=8;i++){
    const code=Math.random()<.5;
    const data=await page.evaluate(async code=>{
      AC=new OfflineAudioContext(1,160000,16000);
      const f=chordScore(code,Math.floor(Math.random()*10),pick([1,-1]),pick([98,110,123]));
      for(let j=0;j<20;j++)soundChord(.05+j*.45,AC.destination,f.hz[j%10]);
      const samples=(await AC.startRendering()).getChannelData(0);
      const pcm=Int16Array.from(samples,x=>Math.round(30000*x));
      const bytes=new Uint8Array(pcm.buffer);
      let raw='';
      for(let j=0;j<bytes.length;j+=8192)raw+=String.fromCharCode(...bytes.subarray(j,j+8192));
      return btoa(raw);
    },code);
    const pcm=Buffer.from(data,'base64'),header=Buffer.from('524946460000000057415645666d74201000000001000100803e0000007d0000020010006461746100000000','hex');
    header.writeUInt32LE(pcm.length+36,4);header.writeUInt32LE(pcm.length,40);
    fs.writeFileSync(dir+'/'+i+'.wav',Buffer.concat([header,pcm]));
    console.log(i,code?'alternates':'breaks');
  }
 }finally{await browser.close()}
})();
