import puppeteer from 'puppeteer-core';
const file=process.argv[2];
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',
  args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox','--allow-file-access-from-files']});
const page=await browser.newPage();
await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true,deviceScaleFactor:2});
const errs=[];page.on('pageerror',e=>errs.push('pageerror: '+e.message));
await page.goto('file://'+file,{waitUntil:'load'});
await new Promise(r=>setTimeout(r,1200));
const cdp=await page.createCDPSession();
const info=await page.evaluate(()=>{document.getElementById('title').hidden=true;document.getElementById('hud').style.display='none';paused=false;return {w:innerWidth,h:innerHeight,land:document.body.className,touch:document.body.className.includes('touch'),yaw:cam.yaw}});
console.log('env',JSON.stringify(info));
async function drag(x0,y0,x1,y1,label){
  const before=await page.evaluate(()=>cam.yaw);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x0,y:y0,id:1}]});
  const steps=8;
  for(let i=1;i<=steps;i++){
    const x=x0+(x1-x0)*i/steps,y=y0+(y1-y0)*i/steps;
    await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y,id:1}]});
    await new Promise(r=>setTimeout(r,16));
  }
  const mid=await page.evaluate(()=>cam.yaw);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await new Promise(r=>setTimeout(r,120));
  const after=await page.evaluate(()=>cam.yaw);
  const dragState=await page.evaluate(()=>drag);
  console.log(label,'before',before.toFixed(4),'mid',mid.toFixed(4),'after',after.toFixed(4),'dragLeft',JSON.stringify(dragState));
}
await drag(320,420,150,420,'RIGHT-HALF horizontal');
await drag(80,420,250,420,'LEFT-HALF horizontal');
await drag(300,300,180,300,'RIGHT-HALF upper');
// drag starting on the attack button then a normal drag
await drag(330,760,330,700,'ON-BUTTON');
await drag(300,420,170,420,'RIGHT-HALF again');
console.log(errs.slice(0,5).join('\n'));
await browser.close();
