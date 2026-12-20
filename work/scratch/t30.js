const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
for(const h of ['mod/dick-dale-showman-jbl','mod/clapton-blackie','mod/srv-lenny','mod/geomungo-factory-damhyeongeum']){await p.goto('http://localhost:8765/#'+h);await p.waitForTimeout(900);
console.log(h,JSON.stringify(await p.evaluate(()=>({cap:[...document.querySelectorAll('.mph figcaption')].map(x=>x.textContent.slice(0,110)),cv:(document.querySelector('.mcv p')||{}).textContent?.slice(0,90),sw:document.documentElement.scrollWidth}))))}
await p.screenshot({path:'chk/geo.png'});console.log(errs);await b.close()})();
