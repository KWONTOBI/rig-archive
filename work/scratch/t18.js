const {chromium}=require('playwright');const d=require('/home/user/rig-archive/data/companies.json');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const bad=[];
const pages=[...d.circuits.map(f=>'circ/'+f.id),...d.groups.map(g=>'grp/'+g.id),'kr','co/young-chang','co/rhodes','co/ludwig','co/premier','co/dod'];
for(const h of pages){await p.goto('http://localhost:8765/#'+h);await p.waitForTimeout(250);const t=await p.evaluate(()=>document.querySelector('main')?.innerText||document.body.innerText);const m=t.match(/.{30}\b(null|undefined|NaN)\b.{20}/g);if(m)bad.push(h+': '+m.join(' | '))}
console.log(pages.length,'pages',bad.length?bad:'clean');
await p.goto('http://localhost:8765/#grp/cortek');await p.waitForTimeout(300);console.log((await p.evaluate(()=>document.querySelector('.gx').innerText)).slice(0,600));
await b.close()})();
