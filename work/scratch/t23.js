const {chromium}=require('playwright');const d=require('/home/user/rig-archive/data/mods.json');
(async()=>{const b=await chromium.launch();const errs=[];let bad=[];
for(const [w,h] of [[1280,900],[390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errs.push(w+' '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(w+' '+m.text())});
await p.goto('http://localhost:8765/#mod/tech');await p.waitForTimeout(2500);
const routes=w===1280?[...d.techs.map(t=>'mod/tech/'+t.id),'mod/line',...d.mods.map(m=>'mod/'+m.id)]:['mod/tech','mod/tech/cesar-diaz','mod/line','mod/srv-number-one','quiz/mod','year/1967'];
for(const h of routes){await p.evaluate(x=>{location.hash=x},h);await p.waitForTimeout(40);const r=await p.evaluate(()=>{const v=document.querySelector('#view');const t=v.innerText;return {t:t.slice(0,60),ov:document.documentElement.scrollWidth>innerWidth+1,und:/undefined|null|NaN|\[object/.test(t)}});if(r.ov||r.und||!r.t.trim())bad.push(w+' '+h+' '+JSON.stringify(r))}
if(w===1280){await p.evaluate(()=>{location.hash='mod/line'});await p.waitForTimeout(300);await p.screenshot({path:'t23-line.png'});await p.evaluate(()=>{location.hash='mod/tech/jose-arredondo'});await p.waitForTimeout(300);await p.screenshot({path:'t23-tech.png'});await p.evaluate(()=>{location.hash='mod/tech'});await p.waitForTimeout(300);await p.screenshot({path:'t23-techhome.png'});
 for(let i=0;i<15;i++){await p.evaluate(()=>{location.hash='quiz/mod'});await p.waitForTimeout(100);await p.click('[data-qn]');await p.waitForTimeout(60);const t=await p.evaluate(()=>document.querySelector('#view').innerText);if(/undefined/.test(t))bad.push('quiz undefined')}
 const yrs=[...new Set(d.m2p.flatMap(x=>[x.y_prod,x.y_mod]).filter(Boolean))];for(const y of yrs){await p.evaluate(x=>{location.hash='year/'+x},y);await p.waitForTimeout(60)}}
else{await p.evaluate(()=>{location.hash='mod/line'});await p.waitForTimeout(300);await p.screenshot({path:'t23-line-390.png'})}
await p.close()}
console.log('bad',bad.slice(0,20),bad.length);console.log('errs',errs.slice(0,10));await b.close()})();
