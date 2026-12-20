const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:900}});
await p.goto('http://localhost:8765/#vs');await p.waitForSelector('#vsf');await p.fill('#va','지미 헨드릭스');await p.fill('#vb','스티비 레이 본');await p.click('#vsf .go');await p.waitForTimeout(300);
console.log(await p.evaluate(()=>location.hash),await p.evaluate(()=>document.querySelector('.tmn').textContent));
await p.screenshot({path:'vs2-'+w+'.png',fullPage:true});await p.close()}await b.close()})();
