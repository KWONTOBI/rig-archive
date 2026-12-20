const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [w,n] of [[1280,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:900}});
await p.goto('http://localhost:8765/');await p.waitForTimeout(1500);
await p.fill('input','Paul Gilbert');await p.waitForTimeout(400);await p.keyboard.press('Enter');await p.waitForTimeout(800);
await p.screenshot({path:'r4_'+n+'.png'});console.log(n,await p.evaluate(()=>document.documentElement.scrollWidth));await p.close()}
await b.close()})()
