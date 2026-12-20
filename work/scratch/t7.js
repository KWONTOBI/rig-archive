const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:1000}});const fails=[];p.on('requestfailed',r=>fails.push(r.url()));
await p.goto('http://localhost:8765/');await p.waitForTimeout(1500);
await p.fill('input','Aphex Twin');await p.keyboard.press('Enter');await p.waitForTimeout(1200);
const g=await p.$('.gc .pic.ph');await g.scrollIntoViewIfNeeded();await p.waitForTimeout(800);
await p.screenshot({path:'t7.png'});console.log('fails',fails.length);await b.close()})()
