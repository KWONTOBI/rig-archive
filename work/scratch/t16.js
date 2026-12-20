const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});
await p.goto('http://localhost:8765/#co');await p.waitForSelector('#s-eng');
await p.click('[data-jump2="s-circ"]');for(const t of [300,1000,2500]){await p.waitForTimeout(t);console.log(t,await p.evaluate(()=>[scrollY,Math.round(document.getElementById('s-circ').getBoundingClientRect().top)]))}
await p.evaluate(()=>scrollTo(0,0));await p.click('[data-jump2="s-map"]');await p.waitForTimeout(1500);console.log('map',await p.evaluate(()=>[scrollY,Math.round(document.getElementById('s-map').getBoundingClientRect().top)]));
await b.close()})();
