const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/#co');await p.waitForSelector('#s-kr');await p.click('#s-kr .kb');await p.waitForSelector('.kch');
console.log(w,await p.evaluate(()=>location.hash),await p.locator('.kch').count(),await p.evaluate(()=>document.documentElement.scrollWidth));
await p.screenshot({path:'kr-'+w+'.png',fullPage:false});console.log(errs);await p.close()}await b.close()})();
