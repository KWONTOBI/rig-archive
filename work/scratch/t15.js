const {chromium}=require('playwright');(async()=>{const d=JSON.parse(require('fs').readFileSync('/home/user/rig-archive/data/companies.json','utf8'));const b=await chromium.launch();
for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const sw=async t=>{const v=await p.evaluate(()=>document.documentElement.scrollWidth);if(v>w)errs.push(t+' overflow '+v)};
await p.goto('http://localhost:8765/#co');await p.waitForSelector('#s-first',{timeout:15000});
console.log(w,'home secs',await p.evaluate(()=>[...document.querySelectorAll('.sec')].map(s=>s.id).join(',')),'chips',await p.evaluate(()=>document.querySelector('#chips').textContent));
await p.click('[data-jump2="s-circ"]');await p.waitForTimeout(600);console.log('circ tab visible',await p.isVisible('#s-circ'),'first hidden',!(await p.isVisible('#s-first')));
for(const f of d.circuits){await p.goto('http://localhost:8765/#circ/'+f.id);await p.waitForSelector('.cd');await sw('circ '+f.id);}
await p.goto('http://localhost:8765/#circ/'+d.circuits[0].id);await p.waitForSelector('.cd');await p.screenshot({path:'circ-'+w+'.png',fullPage:false});
await p.locator('.cn').nth(2).click();await p.waitForTimeout(500);
for(const g of d.groups){await p.goto('http://localhost:8765/#grp/'+g.id);await p.waitForSelector('.gx');await sw('grp '+g.id)}
await p.screenshot({path:'grp-'+w+'.png',fullPage:true});
await p.goto('http://localhost:8765/#co/fender');await p.waitForSelector('.ctl');console.log('fender aside',await p.evaluate(()=>[...document.querySelectorAll('aside h4')].map(x=>x.textContent).join('|')));
await p.click('[data-go^="grp/"]');await p.waitForSelector('.gx');console.log('grp from co',await p.evaluate(()=>location.hash));
await p.click('[data-jump2="s-grp"]');await p.waitForTimeout(500);console.log('back to home',await p.evaluate(()=>location.hash));
console.log(w,'errs',errs);await p.close()}await b.close()})();
