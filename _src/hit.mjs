import puppeteer from 'puppeteer-core';
const file=process.argv[2], W=+process.argv[3], H=+process.argv[4];
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',
  args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox','--allow-file-access-from-files']});
const page=await browser.newPage();
await page.setViewport({width:W,height:H,isMobile:true,hasTouch:true,deviceScaleFactor:1});
await page.goto('file://'+file,{waitUntil:'load'});
await new Promise(r=>setTimeout(r,1000));
const out=await page.evaluate(()=>{
 document.getElementById('title').hidden=true;manual=true;paused=false;
 const pts=[[.82,.50],[.80,.25],[.85,.62],[.50,.50]];
 return pts.map(([fx,fy])=>{const x=innerWidth*fx,y=innerHeight*fy;const el=document.elementFromPoint(x,y);
  const chain=[];let n=el;while(n&&chain.length<4){chain.push(n.id?('#'+n.id):(n.tagName+(n.className?('.'+String(n.className).split(' ')[0]):'')));n=n.parentElement}
  const cs=el?getComputedStyle(el):null;
  return [Math.round(x),Math.round(y),chain.join(' < '),cs?cs.pointerEvents:'',cs?cs.touchAction:'']});
});
console.log(JSON.stringify(out,null,1));
await browser.close();
