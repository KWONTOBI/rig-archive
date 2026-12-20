const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:850}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
const st=async()=>p.evaluate(()=>location.hash+' H'+document.documentElement.scrollHeight+' y'+Math.round(scrollY)+' cs='+document.querySelector('#view').dataset.cs+' vis='+[...document.querySelectorAll('#view section[id^="s-"]')].filter(s=>s.offsetHeight>0).map(s=>s.id).join(','));
await p.goto('http://localhost:8765/#co');await p.waitForTimeout(1500);console.log(w,await st());
for(const k of ['s-circ','s-grp','s-map','s-eng','s-first']){await p.click(`.cst [data-jump2="${k}"]`);await p.waitForTimeout(300);console.log(' ',k,await st())}
await p.click('#chips [data-jump2="s-map"]');await p.waitForTimeout(300);console.log(' chip map',await st());
await p.screenshot({path:`t27-map-${w}.png`});
await p.goto('http://localhost:8765/#circ/tube-screamer');await p.waitForTimeout(600);const bk=await p.$('[data-jump2="s-circ"]:not(#chips *)');if(bk){await bk.click();await p.waitForTimeout(500);console.log(' circ back',await st())}
await p.goto('http://localhost:8765/#co/fender');await p.waitForTimeout(600);console.log(' fender',await st());
await p.click('#chips [data-jump2="s-eng"]');await p.waitForTimeout(600);console.log(' chip from fender',await st());
await p.goto('http://localhost:8765/#mod/all');await p.waitForTimeout(600);console.log(' modall',await p.evaluate(()=>document.querySelectorAll('#ml .mc').length));
console.log('errs',errs);await p.close()}
await b.close()})();
