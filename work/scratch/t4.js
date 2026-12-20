const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8765/');await p.waitForTimeout(2000);console.log(await p.textContent('#alh'));
// open every artist and every era, every gear drawer for a sample
const ids=await p.$$eval('#al button',b=>b.map(x=>x.dataset.a));let bad=[];
for(const id of ids){await p.evaluate(i=>{location.hash=i},id);await p.waitForTimeout(30);const n=await p.$$eval('.era',x=>x.length);for(let i=0;i<n;i++){await p.click(`.era[data-e="${i}"]`)}const g=await p.$$('.gc');if(g.length){await g[0].click();await p.keyboard.press('Escape')} if(errs.length){bad.push(id);errs.length=0}}
console.log('artists',ids.length,'bad',bad);
await p.evaluate(()=>location.hash='bonham');await p.waitForTimeout(100);await p.screenshot({path:'f.png'});
await p.fill('#q','베이스');await p.waitForTimeout(100);console.log(await p.$$eval('#sug button',b=>b.length));
await p.fill('#q','');await p.click('[data-fc=jp]');await p.evaluate(()=>document.querySelector('#all').scrollIntoView());await p.screenshot({path:'g.png'});await b.close()})()
