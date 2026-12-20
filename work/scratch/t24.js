const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const w of [420,560,760,1280]){const p=await b.newPage({viewport:{width:w,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/#mod');await p.waitForSelector('.mcard, .kb',{timeout:20000}).catch(()=>{});await p.waitForTimeout(800);
const chips=await p.$$eval('#chips .chip',l=>l.map(c=>c.textContent.trim()));
const out=[];
for(let i=0;i<chips.length;i++){await p.goto('http://localhost:8765/#mod');await p.waitForTimeout(500);
 const c=(await p.$$('#chips .chip'))[i];const bb=await c.boundingBox();
 const hit=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e?(e.closest('.chip')?e.closest('.chip').textContent.trim():e.tagName+'.'+e.className):null},[bb.x+bb.width/2,bb.y+bb.height/2]);
 const before=await p.evaluate(()=>location.hash+'|'+document.querySelector('#view').textContent.length+'|'+(document.querySelector('#ml')?document.querySelector('#ml').children.length:'-'));
 await c.click({timeout:3000}).catch(e=>out.push('clickfail '+chips[i]));await p.waitForTimeout(500);
 const after=await p.evaluate(()=>location.hash+'|'+document.querySelector('#view').textContent.length+'|'+(document.querySelector('#ml')?document.querySelector('#ml').children.length:'-')+'|y'+scrollY);
 out.push(chips[i]+' hit='+hit+' '+before+' -> '+after)}
console.log(w,JSON.stringify(out,null,1),errs);await p.close()}
await b.close()})();
