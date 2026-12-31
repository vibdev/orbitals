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
    await page.goto(url+'?garden=Critical%20Line');
    await page.click('#intro');
    console.log(await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok) throw Error(msg)};
      // Independent mpmath.dirichlet values, including the high-frequency edge.
      for(const [sigma,t,mix,x,y] of [
        [.95,6.183578195,0,.370794441345138,-.120040273593758],
        [.5,85.699348485,100,-.346475530570597,.085492198671114],
        [.05,100,43,4.785501987013332,4.088574854782290],
        [.2,1,0,.817848945329307,.595959994180479]
      ]) {
        const f=arithmeticFrame(sigma,t,mix);
        check(Math.hypot(f.x-x,f.y-y)<1e-10,'Continuation at '+t);
      }
      check(arithmetic.on && !S.roots && arithmeticAt(4).minor===0,'Character');
      check(arithmeticAt(4).length<1e-8 && arithmeticAt(0).length>.3,'Central zero');
      check(arithmeticHit(ENG[0],4).force<1e-8,'Hammer at centre');
      chooseGarden(GARDENS.find(g=>g.name==='Broken Mirror'));
      check(arithmeticAt(4).minor>1 && arithmeticAt(4).length>.3,'Nonmultiplicative centre');
      for(const sigma of [.191482817543363,.808517182456637]) {
        const beat=16*Math.acos((sigma-.5)/.45)/TAU;
        check(arithmeticAt(beat).length<1e-8,'Mirror zero');
      }
      setArithmetic(true,47,23.45);
      const hash=encodeGarden();
      setRoots(true);check(!arithmetic.on,'Switch to E8');
      decodeGarden(hash);
      check(!S.roots && arithmetic.mix===47 && arithmetic.height===23.45 && encodeGarden()===hash,'Share');
      // Absolute completion factors |(5/pi)^((s+1)/2) Gamma((s+1)/2)| from mpmath.
      for(let mix=0;mix<=100;mix++) {
        const left=arithmeticFrame(.3,6,mix).length*.035891925076846607;
        const right=arithmeticFrame(.7,6,mix).length*.04905691089650643;
        check(Math.abs(left-right)<1e-12,'Reflection at blend '+mix);
      }
      const seed=GARDENS.find(g=>g.name==='Prime Triangle');
      chooseGarden(seed);
      check(arithmetic.prime && encodeGarden()===seed.hash,'Triangle share');
      const f=primeTriangle(0);
      check(f.rank===2 && f.hz>0 && f.minor>0,'Shared bit');
      const [p,q,r]=f.points, dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
      check(Math.abs(f.price-(dist(p,q)+dist(q,r)+dist(r,p))/(2*field().unit))<1e-12,'Half perimeter');
      const slide=m=>{
        $('#arithMix').value=m;
        $('#arithMix').dispatchEvent(new Event('input'));
        return primeTriangle(0);
      };
      const other=slide(90);
      check(other.hz===f.hz && other.minor!==f.minor,'Price independent of nonzero blend');
      const pure=slide(0);
      check(pure.price===0 && pure.hz===0 && pure.rank===1 && pure.minor===0,'Product tensor');
      // At s=0 sum the four coefficients on each exponent-one face directly.
      const faces=primeBox(0,0,0).faces;
      check(faces[0].x===0 && faces[0].y===2 && faces[1].x===2 && faces[1].y===0 &&
        faces[2].x===0 && faces[2].y===2,'Cube faces');
      slide(52);
      const lead=ENG.find(e=>!e.dying && e.weave?.cells);
      lead.y-=field().unit*.08;
      check(primeTriangle(0).hz<f.hz,'Stretch lowers frequency');
      lead.dying=true;
      check(!primeTriangle(0) && !primeHit(lead,0),'Incomplete triangle');
      return 'Arithmetic checks passed';
    }));
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})();
