const pw=require('playwright');(async()=>{const b=await pw.chromium.launch();
for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/#vs/hendrix');await p.waitForTimeout(1200);
await p.click('[data-cbt="vb"]');await p.waitForTimeout(200);
const n=await p.$$eval('#vb-l li[data-i]',l=>l.length);const vis=await p.isVisible('#vb-l');
await p.click('#vb-l li[data-i="3"]');const v=await p.inputValue('#vb');const hid=await p.isHidden('#vb-l');
await p.click('.vsf .go');await p.waitForTimeout(800);const h=await p.evaluate(()=>location.hash);
// typing + keyboard on left
await p.fill('#va','길모');await p.waitForTimeout(150);const n2=await p.$$eval('#va-l li[data-i]',l=>l.length);await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');const v2=await p.inputValue('#va');
await p.click('[data-cbt="va"]');await p.waitForTimeout(100);const vis2=await p.isVisible('#va-l');await p.click('[data-cbt="va"]');const hid2=await p.isHidden('#va-l');
if(w===390){await p.click('[data-cbt="vb"]');await p.waitForTimeout(150);await p.screenshot({path:'/tmp/claude-0/s/355711483429/scratchpad/vs-cb-390.png'})}
console.log(w,{n,vis,v,hid,h,n2,v2,vis2,hid2,errs});await p.close()}
await b.close()})();
