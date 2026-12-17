import puppeteer from 'puppeteer-core';
import fs from 'fs';
const file=process.argv[2], outdir=process.argv[3]||'/workspace/ronin/shots';
const cfg=JSON.parse(fs.readFileSync(process.argv[4],'utf8'));
fs.mkdirSync(outdir,{recursive:true});
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',
  args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox','--allow-file-access-from-files']});
const page=await browser.newPage();
await page.setViewport({width:cfg.w||900,height:cfg.h||900,deviceScaleFactor:1});
const errs=[];page.on('pageerror',e=>errs.push('pageerror: '+e.message));
page.on('console',m=>{if(m.type()=='error')errs.push('console: '+m.text())});
await page.goto('file://'+file,{waitUntil:'load'});
await new Promise(r=>setTimeout(r,1500));
await page.evaluate(()=>{try{document.getElementById('title').hidden=true;document.getElementById('hud').style.display='none';document.getElementById('corner').style.display='none';document.getElementById('skills').style.display='none';document.getElementById('labels').style.display='none';}catch(e){}});
for(const s of cfg.shots){
  const r=await page.evaluate(s.js).catch(e=>'ERR '+e.message);
  await new Promise(r=>setTimeout(r,120));
  await page.screenshot({path:`${outdir}/${s.name}.png`});
  console.log(s.name, r===undefined?'':JSON.stringify(r).slice(0,200));
}
if(errs.length)console.log('ERRORS:\n'+errs.slice(0,10).join('\n'));
await browser.close();
