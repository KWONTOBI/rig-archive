const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:700,height:900}});
for(const h of ['co/fender','mod/srv-number-one','mod/geomungo-factory-damhyeongeum','mod/cat/gtr']){await p.goto('http://localhost:8765/#'+h);await p.waitForTimeout(1200);
const r=await p.evaluate(()=>[document.body.scrollHeight,[...document.querySelectorAll('#view .sec')].map(s=>[(s.querySelector('h2,h3')||{}).textContent,Math.round(s.getBoundingClientRect().height)]).filter(x=>x[1]>800)]);console.log(h,JSON.stringify(r))}
await b.close()})();
