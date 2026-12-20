const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:390,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(2000);
for(let i=0;i<5;i++){await p.click('#rand');await p.waitForTimeout(300);console.log('rand ->',await p.$eval('.head h2, .head h1, main h2',e=>e.textContent).catch(()=>'?'))}
await p.fill('input','Paul Gilbert');await p.keyboard.press('Enter');await p.waitForTimeout(600);
await p.fill('input','Jimi Hendrix');await p.keyboard.press('Enter');await p.waitForTimeout(600);await p.click('[data-g="marshall"]');await p.waitForTimeout(500);
const n=await p.$$eval('#dr [data-a]',x=>x.map(e=>e.textContent));console.log('others',n.length,n.slice(0,6));
await p.screenshot({path:'t6a.png'});
if(n.length){await p.click('#dr [data-a]');await p.waitForTimeout(500);console.log('open?',await p.evaluate(()=>document.querySelector('#ov').classList.contains('on')),await p.evaluate(()=>location.hash))}
await p.screenshot({path:'t6b.png'});console.log('errs',errs,'sw',await p.evaluate(()=>document.documentElement.scrollWidth));await b.close()})()
