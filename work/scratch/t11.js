const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});
await p.goto('http://localhost:8765/#co/mesa');await p.waitForTimeout(1500);
const t=await p.evaluate(()=>[...document.querySelectorAll('.ti,li,.ln')].filter(e=>/Mark I|Mark II/.test(e.textContent)).map(e=>e.textContent.replace(/\s+/g,' ').slice(0,220)));console.log(t.join('\n'));
await p.screenshot({path:'mesa.png',fullPage:false});await b.close()})();
