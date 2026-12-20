const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const vp of [{width:1280,height:900},{width:390,height:844}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(vp.width+' '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(vp.width+' console '+m.text())});
await p.goto('http://localhost:8765/#co');await p.waitForTimeout(2000);
console.log(vp.width,'rows',await p.$$eval('.mrow',x=>x.length),'lines',await p.$$eval('.ln',x=>x.length),'fi',await p.$$eval('.fi',x=>x.length),'eng',await p.$$eval('#el .gc',x=>x.length),'sw',await p.evaluate(()=>document.documentElement.scrollWidth));
await p.evaluate(()=>document.getElementById('s-map').scrollIntoView());await p.screenshot({path:'real_map_'+vp.width+'.png'});
await p.evaluate(()=>document.getElementById('s-first').scrollIntoView());await p.screenshot({path:'real_first_'+vp.width+'.png'});
// visit every company and every person
const D=require('/home/user/rig-archive/data/companies.json');const cos=D.companies.map(c=>c.id);await p.evaluate(()=>{location.hash='co'});await p.waitForTimeout(300);for(const c of cos){await p.evaluate(h=>{location.hash=h},'co/'+c);await p.waitForTimeout(15)}
await p.evaluate(()=>{location.hash='co'});await p.waitForTimeout(300);const ps=await p.$$eval('#el .gc, [data-p]',x=>[...new Set(x.map(y=>y.dataset.p).filter(Boolean))]);for(const k of ps){await p.evaluate(h=>{location.hash=h},'eng/'+k);await p.waitForTimeout(10)}
console.log('visited',cos.length,ps.length,'sw',await p.evaluate(()=>document.documentElement.scrollWidth));
await p.evaluate(()=>{location.hash='co/roland'});await p.waitForTimeout(300);await p.screenshot({path:'real_roland_'+vp.width+'.png',fullPage:false});
await p.close()}
console.log('errs',errs.slice(0,10));await b.close()})()
